import { NextResponse } from "next/server";
import { listCustomerLeadsAdmin } from "@/db/repositories/leads";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const leads = await listCustomerLeadsAdmin(200);
  return NextResponse.json({ ok: true, leads });
}
