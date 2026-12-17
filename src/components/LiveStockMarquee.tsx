"use client";

import { Activity, Gauge, TrendingDown, TrendingUp } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { MarketIndexQuote, MarketRegion, TopStockQuote } from "@/app/api/market/route";
import { useYahooMarketStream, type YahooLiveTick } from "@/lib/yahooWebSocket";

interface MarketMarqueeResponse {
  configured: boolean;
  indices: MarketIndexQuote[];
  mcxIndices?: MarketIndexQuote[];
  usIndices?: MarketIndexQuote[];
  stocks: TopStockQuote[];
  mcxStocks?: TopStockQuote[];
  usStocks?: TopStockQuote[];
  updatedAt?: string;
}

interface TickerItem {
  symbol: string;
  yahooSymbol?: string;
  price: string;
  changePercent: string;
  direction: "up" | "down" | "flat";
  region: MarketRegion;
  hasCurrencyPrefix: boolean;
  currencySymbol: string;
}

function formatTickPrice(
  tickPrice: number,
  region: MarketRegion,
  hasCurrencyPrefix: boolean,
  currencySymbol: string
): string {
  const locale = currencySymbol === "₹" || (region === "IN" && !hasCurrencyPrefix) ? "en-IN" : "en-US";
  const formatted = tickPrice.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return hasCurrencyPrefix ? `${currencySymbol}${formatted}` : formatted;
}

const MARQUEE_SPEEDS = [
  { id: "slow", label: "0.5x", durationSec: 150 },
  { id: "normal", label: "1x", durationSec: 96 },
  { id: "fast", label: "2x", durationSec: 48 },
] as const;

export function LiveStockMarquee() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(0);
  const currentSpeed = MARQUEE_SPEEDS[speedIdx];

  const loadFeed = useCallback(async () => {
    try {
      const res = await fetch("/api/market", { cache: "no-store" });
      const data: MarketMarqueeResponse = await res.json();

      const indiaItems: TickerItem[] = [];
      const mcxItems: TickerItem[] = [];
      const usItems: TickerItem[] = [];

      if (Array.isArray(data.indices)) {
        for (const idx of data.indices) {
          indiaItems.push({
            symbol: idx.symbol,
            yahooSymbol: idx.yahooSymbol,
            price: idx.price,
            changePercent: idx.changePercent,
            direction: idx.direction,
            region: "IN",
            hasCurrencyPrefix: false,
            currencySymbol: "",
          });
        }
      }
      if (Array.isArray(data.stocks)) {
        for (const st of data.stocks) {
          indiaItems.push({
            symbol: st.symbol,
            yahooSymbol: st.yahooSymbol,
            price: st.price,
            changePercent: st.changePercent,
            direction: st.direction,
            region: "IN",
            hasCurrencyPrefix: true,
            currencySymbol: "₹",
          });
        }
      }

      if (Array.isArray(data.mcxIndices)) {
        for (const idx of data.mcxIndices) {
          mcxItems.push({
            symbol: idx.symbol,
            yahooSymbol: idx.yahooSymbol,
            price: idx.price,
            changePercent: idx.changePercent,
            direction: idx.direction,
            region: "MCX",
            hasCurrencyPrefix: idx.price.startsWith("$"),
            currencySymbol: idx.price.startsWith("$") ? "$" : "",
          });
        }
      }
      if (Array.isArray(data.mcxStocks)) {
        for (const st of data.mcxStocks) {
          const curr = st.price.startsWith("₹") ? "₹" : "$";
          mcxItems.push({
            symbol: st.symbol,
            yahooSymbol: st.yahooSymbol,
            price: st.price,
            changePercent: st.changePercent,
            direction: st.direction,
            region: "MCX",
            hasCurrencyPrefix: true,
            currencySymbol: curr,
          });
        }
      }

      if (Array.isArray(data.usIndices)) {
        for (const idx of data.usIndices) {
          usItems.push({
            symbol: idx.symbol,
            yahooSymbol: idx.yahooSymbol,
            price: idx.price,
            changePercent: idx.changePercent,
            direction: idx.direction,
            region: "US",
            hasCurrencyPrefix: false,
            currencySymbol: "",
          });
        }
      }
      if (Array.isArray(data.usStocks)) {
        for (const st of data.usStocks) {
          usItems.push({
            symbol: st.symbol,
            yahooSymbol: st.yahooSymbol,
            price: st.price,
            changePercent: st.changePercent,
            direction: st.direction,
            region: "US",
            hasCurrencyPrefix: true,
            currencySymbol: "$",
          });
        }
      }

      // Interleave IN, MCX, and US highlights near the front (NSE • BSE • MCX • US)
      // and deduplicate by region + symbol so React keys remain strictly unique.
      const rawCombined: TickerItem[] = [
        ...indiaItems.slice(0, 4),
        ...mcxItems.slice(0, 4),
        ...usItems.slice(0, 4),
        ...indiaItems.slice(4),
        ...mcxItems.slice(4),
        ...usItems.slice(4),
      ];

      const seen = new Set<string>();
      const combined: TickerItem[] = [];
      for (const item of rawCombined) {
        const key = `${item.region}-${item.symbol}`;
        if (!seen.has(key)) {
          seen.add(key);
          combined.push(item);
        }
      }

      if (combined.length > 0) {
        setItems(combined);
      }
    } catch {
      // Keep previous quotes if a background refresh fails
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
    const timer = setInterval(loadFeed, 60_000);
    return () => clearInterval(timer);
  }, [loadFeed]);

  const yahooSymbols = useMemo(
    () => items.map((i) => i.yahooSymbol).filter((s): s is string => Boolean(s)),
    [items]
  );

  const handleWsTick = useCallback((tick: YahooLiveTick) => {
    setItems((prev) => {
      let changed = false;
      const next = prev.map((item) => {
        if (item.yahooSymbol !== tick.id || typeof tick.price !== "number") {
          return item;
        }
        changed = true;
        const pct = typeof tick.changePercent === "number" ? tick.changePercent : undefined;
        const chg = typeof tick.change === "number" ? tick.change : undefined;
        const refDelta = chg ?? pct;
        const direction: "up" | "down" | "flat" =
          typeof refDelta === "number"
            ? refDelta > 0.0001
              ? "up"
              : refDelta < -0.0001
              ? "down"
              : "flat"
            : item.direction;

        return {
          ...item,
          price: formatTickPrice(
            tick.price,
            item.region,
            item.hasCurrencyPrefix,
            item.currencySymbol
          ),
          changePercent:
            typeof pct === "number"
              ? `${pct > 0 ? "+" : ""}${pct.toFixed(2)}%`
              : item.changePercent,
          direction,
        };
      });
      return changed ? next : prev;
    });
  }, []);

  const wsStatus = useYahooMarketStream(yahooSymbols, handleWsTick);

  if (loading && items.length === 0) {
    return (
      <div className="sticky top-0 z-[220] h-9 border-b border-[#ffffff]/10 bg-[#030302] text-[#ffffff] flex items-center">
        <div className="craft-shell flex items-center gap-4 overflow-hidden">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9bd8a9] shrink-0">
            <Activity className="w-3 h-3 animate-pulse" />
            NSE • BSE • MCX • US LIVE
          </span>
          <div className="flex items-center gap-5 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-3.5 w-28 rounded-full bg-[#ffffff]/15" />
            ))}
          </div>
        </div>

        {/* Marquee Speed Indicator & Toggle */}
        <div className="relative z-10 flex items-center bg-[#030302] pl-2 pr-2.5 sm:pr-4 py-1 border-l border-[#ffffff]/15 shrink-0">
          <button
            type="button"
            onClick={() => setSpeedIdx((prev) => (prev + 1) % MARQUEE_SPEEDS.length)}
            title="Click to adjust marquee scroll speed"
            aria-label={`Marquee speed ${currentSpeed.label} (${currentSpeed.durationSec}s). Click to change.`}
            className="inline-flex items-center gap-1 rounded-full bg-[#ffffff]/[0.08] border border-[#ffffff]/15 px-2 py-0.5 text-[10px] font-semibold text-[#fde99b] hover:bg-[#ffffff]/15 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Gauge className="w-3 h-3 text-[#9bd8a9]" aria-hidden="true" />
            <span>{currentSpeed.label}</span>
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <div
      aria-label="Live Indian, MCX and US Stock Market Price Ticker"
      className="sticky top-0 z-[220] h-9 border-b border-[#ffffff]/10 bg-[#030302] text-[#ffffff] flex items-center overflow-hidden"
    >
      <div className="flex items-center w-full">
        {/* Sticky Left Live Badge */}
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 bg-[#030302] pl-2.5 sm:pl-5 pr-2.5 sm:pr-3.5 py-1 border-r border-[#ffffff]/15 shrink-0">
          <span className="relative flex h-2 w-2">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                wsStatus === "live" ? "bg-[#34d399]" : "bg-[#9bd8a9]"
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                wsStatus === "live" ? "bg-[#34d399]" : "bg-[#9bd8a9]"
              }`}
            />
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#fde99b] whitespace-nowrap">
            NSE • BSE • MCX • US
          </span>
        </div>

        {/* Seamless Scrolling Track */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)]">
          <div
            className="craft-marquee-track items-center"
            style={{ animationDuration: `${currentSpeed.durationSec}s` }}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex items-center gap-4 shrink-0 pr-4"
              >
                {items.map((item) => {
                  const isDown = item.direction === "down";
                  return (
                    <div
                      key={`${dup}-${item.region}-${item.symbol}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/[0.06] border border-[#ffffff]/10 px-2.5 py-0.5 text-[11px] whitespace-nowrap hover:bg-[#ffffff]/12 transition-colors"
                    >
                      <span
                        className={`rounded px-1 py-px text-[9px] font-bold uppercase ${
                          item.region === "US"
                            ? "bg-[#9ed4ef]/20 text-[#9ed4ef]"
                            : item.region === "MCX"
                            ? "bg-[#9bd8a9]/25 text-[#9bd8a9]"
                            : "bg-[#fde99b]/20 text-[#fde99b]"
                        }`}
                      >
                        {item.region}
                      </span>
                      <span className="font-bold tracking-tight text-[#ffffff]">
                        {item.symbol}
                      </span>
                      <span className="font-mono font-semibold text-[#fff3e7]">
                        {item.price}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 font-semibold ${
                          isDown ? "text-[#ff8459]" : "text-[#9bd8a9]"
                        }`}
                      >
                        {isDown ? (
                          <TrendingDown className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <TrendingUp className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{item.changePercent}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Speed Indicator & Toggle */}
        <div className="relative z-10 flex items-center bg-[#030302] pl-2 pr-2.5 sm:pr-4 py-1 border-l border-[#ffffff]/15 shrink-0">
          <button
            type="button"
            onClick={() => setSpeedIdx((prev) => (prev + 1) % MARQUEE_SPEEDS.length)}
            title="Click to adjust marquee scroll speed"
            aria-label={`Marquee speed ${currentSpeed.label} (${currentSpeed.durationSec}s). Click to change.`}
            className="inline-flex items-center gap-1 rounded-full bg-[#ffffff]/[0.08] border border-[#ffffff]/15 px-2 py-0.5 text-[10px] font-semibold text-[#fde99b] hover:bg-[#ffffff]/15 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Gauge className="w-3 h-3 text-[#9bd8a9]" aria-hidden="true" />
            <span>{currentSpeed.label}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
