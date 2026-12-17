import { NextResponse } from "next/server";

export type MarketExchange = "BSE" | "NSE" | "MCX" | "NYSE" | "NASDAQ";
export type MarketRegion = "IN" | "MCX" | "US";

export interface MarketIndexQuote {
  symbol: string;
  yahooSymbol?: string;
  name: string;
  exchange: MarketExchange;
  region: MarketRegion;
  price: string;
  change: string;
  changePercent: string;
  direction: "up" | "down" | "flat";
  updatedAt: string;
}

export interface TopStockQuote {
  symbol: string;
  yahooSymbol?: string;
  name: string;
  exchange: MarketExchange;
  region: MarketRegion;
  price: string;
  change: string;
  changePercent: string;
  direction: "up" | "down" | "flat";
}

interface YahooChartMeta {
  regularMarketPrice?: number;
  fulldayChange?: number;
  fulldayChangePercent?: number;
  regularMarketChangePercent?: number;
  chartPreviousClose?: number;
  regularMarketTime?: number;
  shortName?: string;
}

interface CachedMarketPayload {
  timestamp: number;
  indices: MarketIndexQuote[];
  mcxIndices: MarketIndexQuote[];
  usIndices: MarketIndexQuote[];
  stocks: TopStockQuote[];
  mcxStocks: TopStockQuote[];
  usStocks: TopStockQuote[];
  updatedAt: string;
}

const CACHE_TTL_MS = 25_000;
let marketCache: CachedMarketPayload | null = null;

const INDIA_INDEX_SYMBOLS: Array<{
  yahoo: string;
  symbol: string;
  name: string;
  exchange: "BSE" | "NSE";
}> = [
  { yahoo: "^BSESN", symbol: "SENSEX", name: "S&P BSE SENSEX", exchange: "BSE" },
  { yahoo: "^NSEI", symbol: "NIFTY50", name: "NIFTY 50", exchange: "NSE" },
  { yahoo: "^NSEBANK", symbol: "BANKNIFTY", name: "NIFTY BANK", exchange: "NSE" },
  { yahoo: "^CNXIT", symbol: "NIFTYIT", name: "NIFTY IT", exchange: "NSE" },
];

const MCX_INDEX_SYMBOLS: Array<{
  yahoo: string;
  symbol: string;
  name: string;
  exchange: "MCX";
}> = [
  { yahoo: "GC=F", symbol: "GOLD", name: "MCX Gold Benchmark", exchange: "MCX" },
  { yahoo: "SI=F", symbol: "SILVER", name: "MCX Silver Benchmark", exchange: "MCX" },
  { yahoo: "CL=F", symbol: "CRUDEOIL", name: "MCX Crude Oil Benchmark", exchange: "MCX" },
  { yahoo: "NG=F", symbol: "NATURALGAS", name: "MCX Natural Gas", exchange: "MCX" },
];

const US_INDEX_SYMBOLS: Array<{
  yahoo: string;
  symbol: string;
  name: string;
  exchange: "NYSE" | "NASDAQ";
}> = [
  { yahoo: "^GSPC", symbol: "S&P 500", name: "S&P 500 Index", exchange: "NYSE" },
  { yahoo: "^IXIC", symbol: "NASDAQ", name: "NASDAQ Composite", exchange: "NASDAQ" },
  { yahoo: "^DJI", symbol: "DOW 30", name: "Dow Jones Industrial", exchange: "NYSE" },
];

const INDIA_STOCK_SYMBOLS: Array<{
  yahoo: string;
  symbol: string;
  name: string;
  exchange: "NSE" | "BSE";
}> = [
  { yahoo: "RELIANCE.NS", symbol: "RELIANCE", name: "Reliance Industries", exchange: "NSE" },
  { yahoo: "TCS.NS", symbol: "TCS", name: "Tata Consultancy", exchange: "NSE" },
  { yahoo: "HDFCBANK.NS", symbol: "HDFCBANK", name: "HDFC Bank", exchange: "NSE" },
  { yahoo: "INFY.NS", symbol: "INFY", name: "Infosys", exchange: "NSE" },
  { yahoo: "ICICIBANK.NS", symbol: "ICICIBANK", name: "ICICI Bank", exchange: "NSE" },
  { yahoo: "SBIN.NS", symbol: "SBIN", name: "State Bank of India", exchange: "NSE" },
  { yahoo: "BHARTIARTL.NS", symbol: "BHARTIARTL", name: "Bharti Airtel", exchange: "NSE" },
  { yahoo: "ITC.NS", symbol: "ITC", name: "ITC Limited", exchange: "NSE" },
  { yahoo: "LT.NS", symbol: "LT", name: "Larsen & Toubro", exchange: "NSE" },
  { yahoo: "HINDUNILVR.NS", symbol: "HINDUNILVR", name: "Hindustan Unilever", exchange: "NSE" },
  { yahoo: "AXISBANK.NS", symbol: "AXISBANK", name: "Axis Bank", exchange: "NSE" },
  { yahoo: "KOTAKBANK.NS", symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", exchange: "NSE" },
  { yahoo: "SUNPHARMA.NS", symbol: "SUNPHARMA", name: "Sun Pharma", exchange: "NSE" },
  { yahoo: "BAJFINANCE.NS", symbol: "BAJFINANCE", name: "Bajaj Finance", exchange: "NSE" },
];

const MCX_COMMODITY_SYMBOLS: Array<{
  yahoo: string;
  symbol: string;
  name: string;
  exchange: "MCX";
  currency: "$" | "₹";
}> = [
  { yahoo: "GC=F", symbol: "GOLD", name: "Gold Futures", exchange: "MCX", currency: "$" },
  { yahoo: "SI=F", symbol: "SILVER", name: "Silver Futures", exchange: "MCX", currency: "$" },
  { yahoo: "CL=F", symbol: "CRUDEOIL", name: "Crude Oil", exchange: "MCX", currency: "$" },
  { yahoo: "NG=F", symbol: "NATGAS", name: "Natural Gas", exchange: "MCX", currency: "$" },
  { yahoo: "HG=F", symbol: "COPPER", name: "Copper Futures", exchange: "MCX", currency: "$" },
  { yahoo: "MCX.NS", symbol: "MCX", name: "MCX India", exchange: "MCX", currency: "₹" },
];

const US_STOCK_SYMBOLS: Array<{
  yahoo: string;
  symbol: string;
  name: string;
  exchange: "NASDAQ" | "NYSE";
}> = [
  { yahoo: "AAPL", symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ" },
  { yahoo: "MSFT", symbol: "MSFT", name: "Microsoft Corp.", exchange: "NASDAQ" },
  { yahoo: "NVDA", symbol: "NVDA", name: "NVIDIA Corp.", exchange: "NASDAQ" },
  { yahoo: "GOOGL", symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ" },
  { yahoo: "AMZN", symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ" },
  { yahoo: "META", symbol: "META", name: "Meta Platforms", exchange: "NASDAQ" },
  { yahoo: "TSLA", symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ" },
];

function formatNumber(val: number, locale: "en-IN" | "en-US", decimals = 2): string {
  return val.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatMarketTime(unixSeconds: number | undefined, region: MarketRegion): string {
  const date = unixSeconds ? new Date(unixSeconds * 1000) : new Date();
  if (region === "US") {
    return (
      date.toLocaleString("en-US", {
        timeZone: "America/New_York",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }) + " ET"
    );
  }
  return (
    date.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }) + " IST"
  );
}

async function fetchYahooQuote(yahooSymbol: string): Promise<YahooChartMeta | null> {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?interval=1d&range=1d`;
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.chart?.result?.[0]?.meta as YahooChartMeta) ?? null;
  } catch {
    return null;
  }
}

function parseDirection(change: number): "up" | "down" | "flat" {
  if (change > 0.0001) return "up";
  if (change < -0.0001) return "down";
  return "flat";
}

function mapIndexQuote(
  item: { yahoo: string; symbol: string; name: string; exchange: MarketExchange },
  meta: YahooChartMeta | null,
  region: MarketRegion
): MarketIndexQuote | null {
  if (!meta || typeof meta.regularMarketPrice !== "number") return null;

  const locale = region === "IN" ? "en-IN" : "en-US";
  const price = meta.regularMarketPrice;
  const changePct =
    typeof meta.fulldayChangePercent === "number"
      ? meta.fulldayChangePercent
      : typeof meta.regularMarketChangePercent === "number"
      ? meta.regularMarketChangePercent
      : 0;
  const changeVal =
    typeof meta.fulldayChange === "number"
      ? meta.fulldayChange
      : meta.chartPreviousClose
      ? price - meta.chartPreviousClose
      : (price * changePct) / 100;

  const sign = changeVal > 0 ? "+" : "";
  return {
    symbol: item.symbol,
    yahooSymbol: item.yahoo,
    name: item.name,
    exchange: item.exchange,
    region,
    price: region === "MCX" ? `$${formatNumber(price, locale)}` : formatNumber(price, locale),
    change: `${sign}${formatNumber(changeVal, locale)}`,
    changePercent: `${sign}${changePct.toFixed(2)}%`,
    direction: parseDirection(changeVal),
    updatedAt: formatMarketTime(meta.regularMarketTime, region),
  };
}

function mapStockQuote(
  item: {
    yahoo: string;
    symbol: string;
    name: string;
    exchange: MarketExchange;
    currency?: "$" | "₹";
  },
  meta: YahooChartMeta | null,
  region: MarketRegion
): TopStockQuote | null {
  if (!meta || typeof meta.regularMarketPrice !== "number") return null;

  const currency = item.currency ?? (region === "IN" ? "₹" : "$");
  const locale = currency === "₹" ? "en-IN" : "en-US";
  const price = meta.regularMarketPrice;
  const changePct =
    typeof meta.fulldayChangePercent === "number"
      ? meta.fulldayChangePercent
      : typeof meta.regularMarketChangePercent === "number"
      ? meta.regularMarketChangePercent
      : 0;
  const changeVal =
    typeof meta.fulldayChange === "number"
      ? meta.fulldayChange
      : meta.chartPreviousClose
      ? price - meta.chartPreviousClose
      : (price * changePct) / 100;

  const sign = changeVal > 0 ? "+" : "";
  return {
    symbol: item.symbol,
    yahooSymbol: item.yahoo,
    name: item.name,
    exchange: item.exchange,
    region,
    price: `${currency}${formatNumber(price, locale)}`,
    change: `${sign}${formatNumber(changeVal, locale)}`,
    changePercent: `${sign}${changePct.toFixed(2)}%`,
    direction: parseDirection(changeVal),
  };
}

export async function GET() {
  const apiUrl = process.env.MARKET_API_URL;
  const apiKey = process.env.MARKET_API_KEY;

  if (apiUrl) {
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

      if (res.ok) {
        const payload = await res.json();
        const indices: MarketIndexQuote[] = Array.isArray(payload?.indices)
          ? payload.indices
          : Array.isArray(payload)
          ? payload
          : [];
        const mcxIndices: MarketIndexQuote[] = Array.isArray(payload?.mcxIndices)
          ? payload.mcxIndices
          : [];
        const usIndices: MarketIndexQuote[] = Array.isArray(payload?.usIndices)
          ? payload.usIndices
          : [];
        const stocks: TopStockQuote[] = Array.isArray(payload?.stocks) ? payload.stocks : [];
        const mcxStocks: TopStockQuote[] = Array.isArray(payload?.mcxStocks)
          ? payload.mcxStocks
          : [];
        const usStocks: TopStockQuote[] = Array.isArray(payload?.usStocks) ? payload.usStocks : [];

        return NextResponse.json({
          configured: true,
          source: "authorised-feed",
          indices,
          mcxIndices,
          usIndices,
          stocks,
          mcxStocks,
          usStocks,
          updatedAt: new Date().toISOString(),
        });
      }
    } catch {
      // Fall through to keyless public market feed
    }
  }

  if (marketCache && Date.now() - marketCache.timestamp < CACHE_TTL_MS) {
    return NextResponse.json({
      configured: true,
      source: "public-live-feed",
      indices: marketCache.indices,
      mcxIndices: marketCache.mcxIndices,
      usIndices: marketCache.usIndices,
      stocks: marketCache.stocks,
      mcxStocks: marketCache.mcxStocks,
      usStocks: marketCache.usStocks,
      updatedAt: marketCache.updatedAt,
    });
  }

  try {
    const [inIdxMeta, mcxIdxMeta, usIdxMeta, inStockMeta, mcxStockMeta, usStockMeta] =
      await Promise.all([
        Promise.all(INDIA_INDEX_SYMBOLS.map((item) => fetchYahooQuote(item.yahoo))),
        Promise.all(MCX_INDEX_SYMBOLS.map((item) => fetchYahooQuote(item.yahoo))),
        Promise.all(US_INDEX_SYMBOLS.map((item) => fetchYahooQuote(item.yahoo))),
        Promise.all(INDIA_STOCK_SYMBOLS.map((item) => fetchYahooQuote(item.yahoo))),
        Promise.all(MCX_COMMODITY_SYMBOLS.map((item) => fetchYahooQuote(item.yahoo))),
        Promise.all(US_STOCK_SYMBOLS.map((item) => fetchYahooQuote(item.yahoo))),
      ]);

    const indices = INDIA_INDEX_SYMBOLS.map((item, idx) =>
      mapIndexQuote(item, inIdxMeta[idx], "IN")
    ).filter((x): x is MarketIndexQuote => x !== null);

    const mcxIndices = MCX_INDEX_SYMBOLS.map((item, idx) =>
      mapIndexQuote(item, mcxIdxMeta[idx], "MCX")
    ).filter((x): x is MarketIndexQuote => x !== null);

    const usIndices = US_INDEX_SYMBOLS.map((item, idx) =>
      mapIndexQuote(item, usIdxMeta[idx], "US")
    ).filter((x): x is MarketIndexQuote => x !== null);

    const stocks = INDIA_STOCK_SYMBOLS.map((item, idx) =>
      mapStockQuote(item, inStockMeta[idx], "IN")
    ).filter((x): x is TopStockQuote => x !== null);

    const mcxStocks = MCX_COMMODITY_SYMBOLS.map((item, idx) =>
      mapStockQuote(item, mcxStockMeta[idx], "MCX")
    ).filter((x): x is TopStockQuote => x !== null);

    const usStocks = US_STOCK_SYMBOLS.map((item, idx) =>
      mapStockQuote(item, usStockMeta[idx], "US")
    ).filter((x): x is TopStockQuote => x !== null);

    const updatedAt = new Date().toISOString();
    if (indices.length > 0 && usIndices.length > 0) {
      marketCache = {
        timestamp: Date.now(),
        indices,
        mcxIndices,
        usIndices,
        stocks,
        mcxStocks,
        usStocks,
        updatedAt,
      };
    }

    const finalIndices = indices.length > 0 ? indices : marketCache?.indices ?? [];
    const finalMcxIndices = mcxIndices.length > 0 ? mcxIndices : marketCache?.mcxIndices ?? [];
    const finalUsIndices = usIndices.length > 0 ? usIndices : marketCache?.usIndices ?? [];
    const finalStocks = stocks.length > 0 ? stocks : marketCache?.stocks ?? [];
    const finalMcxStocks = mcxStocks.length > 0 ? mcxStocks : marketCache?.mcxStocks ?? [];
    const finalUsStocks = usStocks.length > 0 ? usStocks : marketCache?.usStocks ?? [];

    return NextResponse.json({
      configured:
        finalIndices.length > 0 ||
        finalMcxIndices.length > 0 ||
        finalUsIndices.length > 0 ||
        finalStocks.length > 0 ||
        finalMcxStocks.length > 0 ||
        finalUsStocks.length > 0,
      source: "public-live-feed",
      indices: finalIndices,
      mcxIndices: finalMcxIndices,
      usIndices: finalUsIndices,
      stocks: finalStocks,
      mcxStocks: finalMcxStocks,
      usStocks: finalUsStocks,
      updatedAt,
    });
  } catch {
    if (marketCache) {
      return NextResponse.json({
        configured: true,
        source: "public-live-feed-cached",
        indices: marketCache.indices,
        mcxIndices: marketCache.mcxIndices,
        usIndices: marketCache.usIndices,
        stocks: marketCache.stocks,
        mcxStocks: marketCache.mcxStocks,
        usStocks: marketCache.usStocks,
        updatedAt: marketCache.updatedAt,
      });
    }

    return NextResponse.json(
      {
        configured: false,
        error: "Unable to reach live market data feed right now.",
        indices: [] as MarketIndexQuote[],
        mcxIndices: [] as MarketIndexQuote[],
        usIndices: [] as MarketIndexQuote[],
        stocks: [] as TopStockQuote[],
        mcxStocks: [] as TopStockQuote[],
        usStocks: [] as TopStockQuote[],
      },
      { status: 502 }
    );
  }
}
