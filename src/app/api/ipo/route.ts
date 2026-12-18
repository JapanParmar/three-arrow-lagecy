import { NextResponse } from "next/server";
import { resolveIpoFeed } from "@/lib/ipo-feed";
import type { IpoRecord, IpoStatus } from "@/lib/ipo-types";

export type { IpoRecord, IpoStatus };

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await resolveIpoFeed();
  if (!result.configured && result.error) {
    return NextResponse.json(result, {
      status: 502,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  }

  return NextResponse.json(result, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
