import { getDbIpoState } from "@/db/repositories/ipos";
import type { IpoRecord } from "./ipo-types";

interface NseCurrentOrUpcomingIpo {
  companyName?: string;
  symbol?: string;
  series?: string;
  issueStartDate?: string;
  issueEndDate?: string;
  issuePrice?: string;
  issueSize?: string;
  issueType?: string;
  status?: string;
  noOfTime?: string;
}

interface NsePastIpo {
  company?: string;
  symbol?: string;
  ipoStartDate?: string;
  ipoEndDate?: string;
  priceRange?: string;
  issuePrice?: string;
  issueType?: string;
  listingDate?: string;
  securityType?: string;
}

interface CachedIpoPayload {
  timestamp: number;
  ipos: IpoRecord[];
  updatedAt: string;
}

const IPO_CACHE_TTL_MS = 120_000;
let ipoCache: CachedIpoPayload | null = null;

const NSE_BASE_HEADERS: Record<string, string> = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9",
  Referer: "https://www.nseindia.com/market-data/all-upcoming-issues-ipo",
};

function formatSharesCount(raw?: string): string {
  if (!raw || raw === "-" || raw.trim() === "") return "Refer RHP";
  const cleaned = raw.replace(/,/g, "").trim();
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0) return raw;
  if (num >= 1e7) return `${(num / 1e7).toFixed(2)} Cr Shares`;
  if (num >= 1e5) return `${(num / 1e5).toFixed(2)} L Shares`;
  return `${num.toLocaleString("en-IN")} Shares`;
}

function cleanPriceBand(raw?: string): string {
  if (!raw || raw === "-" || raw.trim() === "") return "To be announced";
  return raw.replace(/Rs\.?\s*/gi, "₹").replace(/\s+to\s+/i, " – ");
}

async function fetchNseJson<T>(url: string, cookieHeader?: string): Promise<T | null> {
  const headers: Record<string, string> = { ...NSE_BASE_HEADERS };
  if (cookieHeader) {
    headers["Cookie"] = cookieHeader;
  }

  const res = await fetch(url, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(6500),
  });
  if (!res.ok) return null;
  return (await res.json()) as T;
}

async function getNseSessionCookie(): Promise<string> {
  try {
    const res = await fetch("https://www.nseindia.com/", {
      headers: {
        "User-Agent": NSE_BASE_HEADERS["User-Agent"],
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const setCookies =
      typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
    return setCookies.map((c) => c.split(";")[0]).join("; ");
  } catch {
    return "";
  }
}

export interface IpoFeedResult {
  configured: boolean;
  source: string;
  ipos: IpoRecord[];
  updatedAt?: string;
  error?: string;
}

export async function resolveIpoFeed(options?: { bypassDb?: boolean }): Promise<IpoFeedResult> {
  if (!options?.bypassDb) {
    const dbState = await getDbIpoState();
    if (dbState.hasAdminRows) {
      return {
        configured: true,
        source: "admin-database",
        ipos: dbState.publishedIpos,
        updatedAt: new Date().toISOString(),
      };
    }
  }

  const apiUrl = process.env.IPO_API_URL;
  const apiKey = process.env.IPO_API_KEY;

  if (apiUrl) {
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

      if (res.ok) {
        const payload = await res.json();
        const ipos: IpoRecord[] = Array.isArray(payload?.ipos)
          ? payload.ipos
          : Array.isArray(payload)
          ? payload
          : [];

        return {
          configured: true,
          source: "authorised-feed",
          ipos,
          updatedAt: new Date().toISOString(),
        };
      }
    } catch {
      // Fall through to keyless NSE public IPO feed
    }
  }

  if (ipoCache && Date.now() - ipoCache.timestamp < IPO_CACHE_TTL_MS) {
    return {
      configured: true,
      source: "nse-public-feed",
      ipos: ipoCache.ipos,
      updatedAt: ipoCache.updatedAt,
    };
  }

  try {
    let [currentRaw, upcomingRaw, pastRaw] = await Promise.all([
      fetchNseJson<NseCurrentOrUpcomingIpo[]>("https://www.nseindia.com/api/ipo-current-issue"),
      fetchNseJson<NseCurrentOrUpcomingIpo[]>(
        "https://www.nseindia.com/api/all-upcoming-issues?category=ipo"
      ),
      fetchNseJson<NsePastIpo[]>("https://www.nseindia.com/api/public-past-issues"),
    ]);

    if (!currentRaw && !upcomingRaw && !pastRaw) {
      const cookie = await getNseSessionCookie();
      if (cookie) {
        [currentRaw, upcomingRaw, pastRaw] = await Promise.all([
          fetchNseJson<NseCurrentOrUpcomingIpo[]>(
            "https://www.nseindia.com/api/ipo-current-issue",
            cookie
          ),
          fetchNseJson<NseCurrentOrUpcomingIpo[]>(
            "https://www.nseindia.com/api/all-upcoming-issues?category=ipo",
            cookie
          ),
          fetchNseJson<NsePastIpo[]>("https://www.nseindia.com/api/public-past-issues", cookie),
        ]);
      }
    }

    const ipos: IpoRecord[] = [];
    const seenIds = new Set<string>();

    if (Array.isArray(currentRaw)) {
      for (const item of currentRaw) {
        const name = item.companyName?.trim();
        if (!name) continue;
        const id = `open-${item.symbol || name}`;
        if (seenIds.has(id)) continue;
        seenIds.add(id);

        const isSme = item.series?.toUpperCase() === "SME";
        const subTimes = item.noOfTime ? Number(item.noOfTime) : NaN;
        const subNote =
          Number.isFinite(subTimes) && subTimes > 0
            ? `Subscribed ${subTimes.toFixed(2)}x on NSE.`
            : undefined;

        ipos.push({
          id,
          companyName: name,
          category: isSme ? "SME" : "Mainboard",
          openDate: item.issueStartDate || "TBA",
          closeDate: item.issueEndDate || "TBA",
          priceBand: cleanPriceBand(item.issuePrice),
          lotSize: "Refer NSE / RHP",
          issueSize: formatSharesCount(item.issueSize),
          listingDate: "Post-allotment (T+3)",
          status: "open",
          exchange: isSme ? "NSE Emerge" : "NSE / BSE",
          summary: [item.issueType, subNote].filter(Boolean).join(" • ") || undefined,
        });
      }
    }

    if (Array.isArray(upcomingRaw)) {
      for (const item of upcomingRaw) {
        const name = item.companyName?.trim();
        if (!name) continue;
        const id = `upcoming-${item.symbol || name}`;
        if (seenIds.has(id)) continue;
        seenIds.add(id);

        const isSme = item.series?.toUpperCase() === "SME";
        ipos.push({
          id,
          companyName: name,
          category: isSme ? "SME" : "Mainboard",
          openDate: item.issueStartDate || "TBA",
          closeDate: item.issueEndDate || "TBA",
          priceBand: cleanPriceBand(item.issuePrice),
          lotSize: "Refer NSE / RHP",
          issueSize: formatSharesCount(item.issueSize),
          listingDate: "To be announced",
          status: "upcoming",
          exchange: isSme ? "NSE Emerge" : "NSE / BSE",
          summary: item.issueType || "Forthcoming Public Issue",
        });
      }
    }

    if (Array.isArray(pastRaw)) {
      for (const item of pastRaw.slice(0, 12)) {
        const name = item.company?.trim();
        if (!name) continue;
        const id = `closed-${item.symbol || name}`;
        if (seenIds.has(id)) continue;
        seenIds.add(id);

        const isSme = item.securityType?.toUpperCase().includes("SME");
        ipos.push({
          id,
          companyName: name,
          category: isSme ? "SME" : "Mainboard",
          openDate: item.ipoStartDate || "—",
          closeDate: item.ipoEndDate || "—",
          priceBand: cleanPriceBand(item.priceRange || item.issuePrice),
          lotSize: "Closed",
          issueSize: "Refer Exchange",
          listingDate:
            item.listingDate && item.listingDate !== "-" ? item.listingDate : "Pending / Listed",
          status: "closed",
          exchange: isSme ? "NSE Emerge" : "NSE / BSE",
          summary: item.issueType || "Recently Closed Public Issue",
        });
      }
    }

    const updatedAt = new Date().toISOString();
    if (ipos.length > 0) {
      ipoCache = { timestamp: Date.now(), ipos, updatedAt };
    }

    return {
      configured: ipos.length > 0,
      source: "nse-public-feed",
      ipos,
      updatedAt,
    };
  } catch {
    if (ipoCache) {
      return {
        configured: true,
        source: "nse-public-feed-cached",
        ipos: ipoCache.ipos,
        updatedAt: ipoCache.updatedAt,
      };
    }

    return {
      configured: false,
      source: "unavailable",
      error: "Unable to reach NSE public IPO feed at this moment.",
      ipos: [],
    };
  }
}
