import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId, toBool } from "@/db/helpers";
import { logAdminActivity } from "./activity-log";
import { verifyPassword } from "./password";

export const ADMIN_SESSION_COOKIE = "tal_admin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export interface AuthenticatedAdmin {
  id: number;
  email: string;
  name: string;
  role: string;
  sessionId: number;
}

function hashSessionToken(token: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  return crypto.createHash("sha256").update(`${token}:${secret}`).digest("hex");
}

export function getSessionCookieOptions(expiresAt: Date) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  };
}

export async function authenticateAdmin(params: {
  email: string;
  password: string;
  ipAddress: string;
  userAgent: string;
}): Promise<
  | { ok: true; admin: AuthenticatedAdmin; rawToken: string; expiresAt: Date }
  | { ok: false; reason: string }
> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const { db, provider } = getDb();

  const user = await db
    .selectFrom("admin_users")
    .selectAll()
    .where("email", "=", normalizedEmail)
    .executeTakeFirst();

  if (!user || !toBool(user.is_active) || !verifyPassword(params.password, user.password_hash)) {
    await logAdminActivity({
      adminUserId: user?.id ?? null,
      adminIdentifier: normalizedEmail,
      action: "LOGIN_FAILED",
      entityType: "auth",
      entityId: user?.id ?? null,
      description: `Failed admin login attempt for "${normalizedEmail}"`,
      ipAddress: params.ipAddress,
    });
    return { ok: false, reason: "Invalid email or password." };
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

  // Clean up expired sessions opportunistically
  await db.deleteFrom("admin_sessions").where("expires_at", "<", now).execute().catch(() => undefined);

  const sessionId = await insertAndGetId(db, provider, "admin_sessions", {
    admin_user_id: user.id,
    token_hash: tokenHash,
    ip_address: params.ipAddress.slice(0, 64),
    user_agent: params.userAgent.slice(0, 255),
    expires_at: expiresAt,
    created_at: now,
  });

  await db
    .updateTable("admin_users")
    .set({ last_login_at: now, updated_at: now })
    .where("id", "=", user.id)
    .execute();

  await logAdminActivity({
    adminUserId: user.id,
    adminIdentifier: user.email,
    action: "LOGIN_SUCCESS",
    entityType: "auth",
    entityId: user.id,
    description: `Admin "${user.email}" signed in`,
    ipAddress: params.ipAddress,
  });

  return {
    ok: true,
    admin: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      sessionId,
    },
    rawToken,
    expiresAt,
  };
}

export async function getCurrentAdmin(): Promise<AuthenticatedAdmin | null> {
  if (!isDatabaseConfigured()) return null;

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!rawToken || rawToken.length < 32) return null;

  try {
    const { db } = getDb();
    const tokenHash = hashSessionToken(rawToken);
    const now = new Date();

    const row = await db
      .selectFrom("admin_sessions")
      .innerJoin("admin_users", "admin_users.id", "admin_sessions.admin_user_id")
      .select([
        "admin_sessions.id as session_id",
        "admin_sessions.expires_at as expires_at",
        "admin_users.id as user_id",
        "admin_users.email as email",
        "admin_users.name as name",
        "admin_users.role as role",
        "admin_users.is_active as is_active",
      ])
      .where("admin_sessions.token_hash", "=", tokenHash)
      .executeTakeFirst();

    if (!row || !toBool(row.is_active)) {
      return null;
    }

    const expiresAt = row.expires_at instanceof Date ? row.expires_at : new Date(row.expires_at);
    if (expiresAt.getTime() <= now.getTime()) {
      await db.deleteFrom("admin_sessions").where("id", "=", row.session_id).execute().catch(() => undefined);
      return null;
    }

    return {
      id: row.user_id,
      email: row.email,
      name: row.name,
      role: row.role,
      sessionId: row.session_id,
    };
  } catch {
    return null;
  }
}

export async function requireAdminApi(): Promise<
  | { admin: AuthenticatedAdmin; errorResponse: null }
  | { admin: null; errorResponse: NextResponse }
> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return {
      admin: null,
      errorResponse: NextResponse.json(
        { ok: false, error: "Authentication required." },
        { status: 401 }
      ),
    };
  }
  return { admin, errorResponse: null };
}

export async function requireAdminPage(): Promise<AuthenticatedAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}

export async function logoutCurrentAdmin(ipAddress: string): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!rawToken) return;

  try {
    if (isDatabaseConfigured()) {
      const admin = await getCurrentAdmin();
      const { db } = getDb();
      const tokenHash = hashSessionToken(rawToken);
      await db.deleteFrom("admin_sessions").where("token_hash", "=", tokenHash).execute();

      if (admin) {
        await logAdminActivity({
          adminUserId: admin.id,
          adminIdentifier: admin.email,
          action: "LOGOUT",
          entityType: "auth",
          entityId: admin.id,
          description: `Admin "${admin.email}" signed out`,
          ipAddress,
        });
      }
    }
  } finally {
    cookieStore.delete(ADMIN_SESSION_COOKIE);
  }
}
