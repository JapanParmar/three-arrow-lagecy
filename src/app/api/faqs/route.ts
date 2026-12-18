import { NextResponse } from "next/server";
import { listPublishedFaqs } from "@/db/repositories/faqs";

export const dynamic = "force-dynamic";

export async function GET() {
  const faqs = await listPublishedFaqs();
  return NextResponse.json(
    { ok: true, faqs },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
