import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isDatabaseConfigured } from "@/db";
import {
  ADMIN_SESSION_COOKIE,
  authenticateAdmin,
  getSessionCookieOptions,
} from "@/lib/auth";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  recordFailedLoginAttempt,
} from "@/lib/rate-limit";
import { getClientIp, isSameOriginRequest } from "@/lib/sanitize";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid admin email address.").max(191),
  password: z.string().min(6, "Password must be at least 6 characters.").max(128),
});

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Database is not configured on the server." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid credentials format." },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  const email = parsed.data.email.toLowerCase();
  const limit = checkLoginRateLimit(ip, email);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many failed login attempts. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minute(s).`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  try {
    const userAgent = req.headers.get("user-agent") || "unknown";
    const result = await authenticateAdmin({
      email,
      password: parsed.data.password,
      ipAddress: ip,
      userAgent,
    });

    if (!result.ok) {
      recordFailedLoginAttempt(ip, email);
      return NextResponse.json({ ok: false, error: result.reason }, { status: 401 });
    }

    clearLoginRateLimit(ip, email);

    const res = NextResponse.json({
      ok: true,
      admin: {
        id: result.admin.id,
        email: result.admin.email,
        name: result.admin.name,
        role: result.admin.role,
      },
    });

    res.cookies.set(
      ADMIN_SESSION_COOKIE,
      result.rawToken,
      getSessionCookieOptions(result.expiresAt)
    );
    return res;
  } catch (err) {
    console.error("[api/admin/login] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Authentication service error. Verify database migrations." },
      { status: 500 }
    );
  }
}
