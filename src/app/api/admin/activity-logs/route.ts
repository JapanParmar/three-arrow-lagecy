import { NextRequest, NextResponse } from "next/server";
import { listActivityLogsAdmin } from "@/db/repositories/activity-logs";
import { requireAdminApi } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(req.url);
  const entityType = searchParams.get("entityType") || "all";
  const action = searchParams.get("action") || "all";

  const logs = await listActivityLogsAdmin({ entityType, action, limit: 200 });
  return NextResponse.json({ ok: true, logs });
}
