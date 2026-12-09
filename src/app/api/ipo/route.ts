import { NextResponse } from "next/server";

export type IpoStatus = "open" | "upcoming" | "closed";

export interface IpoRecord {
  id: string;
  companyName: string;
  category: "Mainboard" | "SME";
  openDate: string;
  closeDate: string;
  priceBand: string;
  lotSize: string;
  issueSize: string;
  listingDate: string;
  status: IpoStatus;
  exchange: string;
  summary?: string;
}

export async function GET() {
  const apiUrl = process.env.IPO_API_URL;
  const apiKey = process.env.IPO_API_KEY;

  if (!apiUrl) {
    return NextResponse.json({
      configured: false,
      source: "unconfigured",
      ipos: [] as IpoRecord[],
      message:
        "Authorised live IPO feed is not configured yet. Configure IPO_API_URL to display live Open, Upcoming, and Recently Closed IPOs.",
    });
  }

  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const res = await fetch(apiUrl, {
      headers,
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          configured: true,
          error: `Upstream IPO feed returned status ${res.status}`,
          ipos: [] as IpoRecord[],
        },
        { status: 502 }
      );
    }

    const payload = await res.json();
    const ipos: IpoRecord[] = Array.isArray(payload?.ipos)
      ? payload.ipos
      : Array.isArray(payload)
      ? payload
      : [];

    return NextResponse.json({
      configured: true,
      source: "authorised-feed",
      ipos,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        error: "Unable to reach configured IPO data feed at this moment.",
        ipos: [] as IpoRecord[],
      },
      { status: 502 }
    );
  }
}
