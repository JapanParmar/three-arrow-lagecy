import { NextResponse } from "next/server";
import { listPublishedTestimonials } from "@/db/repositories/testimonials";

export const dynamic = "force-dynamic";

export async function GET() {
  const testimonials = await listPublishedTestimonials();
  return NextResponse.json(
    { ok: true, testimonials },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
