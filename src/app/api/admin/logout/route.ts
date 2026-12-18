import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, logoutCurrentAdmin } from "@/lib/auth";
import { getClientIp, isSameOriginRequest } from "@/lib/sanitize";

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }

  const ip = getClientIp(req);
  await logoutCurrentAdmin(ip);

  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_SESSION_COOKIE);
  return res;
}
