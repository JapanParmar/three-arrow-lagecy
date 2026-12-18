import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getLeadRuntimeConfig,
  SETTING_DEMAT_URL,
  SETTING_LEAD_EMAIL,
  upsertSetting,
} from "@/db/repositories/settings";
import { logAdminActivity } from "@/lib/activity-log";
import { requireAdminApi } from "@/lib/auth";
import { getClientIp, isSameOriginRequest, sanitizeUrl } from "@/lib/sanitize";

const settingsSchema = z.object({
  dematAccountUrl: z.string().trim().max(500),
  leadNotificationEmail: z.string().trim().max(191),
});

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const config = await getLeadRuntimeConfig();
  return NextResponse.json({ ok: true, settings: config });
}

export async function PUT(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }
  const { admin, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid settings input." }, { status: 400 });
  }

  const rawUrl = parsed.data.dematAccountUrl;
  const cleanUrl = rawUrl ? sanitizeUrl(rawUrl, 500) : "";
  if (rawUrl && !cleanUrl) {
    return NextResponse.json(
      { ok: false, error: "Demat URL must be a valid https://, http://, or / path." },
      { status: 400 }
    );
  }

  const rawEmail = parsed.data.leadNotificationEmail;
  if (rawEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
    return NextResponse.json(
      { ok: false, error: "Lead notification email must be a valid email address." },
      { status: 400 }
    );
  }

  await upsertSetting(SETTING_DEMAT_URL, cleanUrl || "");
  await upsertSetting(SETTING_LEAD_EMAIL, rawEmail);

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "SETTINGS_UPDATE",
    entityType: "settings",
    entityId: null,
    description: `Updated lead settings (demat URL & notification email)`,
    ipAddress: getClientIp(req),
  });

  const updated = await getLeadRuntimeConfig();
  return NextResponse.json({ ok: true, settings: updated });
}
