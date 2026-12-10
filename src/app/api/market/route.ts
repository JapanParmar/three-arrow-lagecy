import { NextResponse } from "next/server";

export interface MarketIndexQuote {
  symbol: string;
  name: string;
  exchange: "BSE" | "NSE";
  price: string;
  change: string;
  changePercent: string;
  direction: "up" | "down" | "flat";
  updatedAt: string;
}

export interface TopStockQuote {
  symbol: string;
  name?: string;
  exchange?: "BSE" | "NSE";
  price: string;
  changePercent: string;
  direction: "up" | "down" | "flat";
}

export async function GET() {
  const apiUrl = process.env.MARKET_API_URL;
  const apiKey = process.env.MARKET_API_KEY;

  if (!apiUrl) {
    return NextResponse.json({
      configured: false,
      source: "unconfigured",
      indices: [] as MarketIndexQuote[],
      stocks: [] as TopStockQuote[],
      message:
        "Live Sensex & Nifty 50 feed pending configuration. Set MARKET_API_URL to connect an authorised market data provider.",
    });
  }

  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const res = await fetch(apiUrl, {
      headers,
      next: { revalidate: 30 },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          configured: true,
          error: `Upstream market feed returned status ${res.status}`,
          indices: [] as MarketIndexQuote[],
          stocks: [] as TopStockQuote[],
        },
        { status: 502 }
      );
    }

    const payload = await res.json();
    const indices: MarketIndexQuote[] = Array.isArray(payload?.indices)
      ? payload.indices
      : Array.isArray(payload)
      ? payload
      : [];
    const stocks: TopStockQuote[] = Array.isArray(payload?.stocks) ? payload.stocks : [];

    return NextResponse.json({
      configured: true,
      source: "authorised-feed",
      indices,
      stocks,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        error: "Unable to reach configured market data feed at this moment.",
        indices: [] as MarketIndexQuote[],
        stocks: [] as TopStockQuote[],
      },
      { status: 502 }
    );
  }
}
