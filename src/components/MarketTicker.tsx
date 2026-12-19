"use client";

import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Gauge, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { MarketIndexQuote, MarketRegion, TopStockQuote } from "@/app/api/market/route";
import { TiltCard } from "@/components/motion/TiltCard";
import { useYahooMarketStream, type YahooLiveTick } from "@/lib/yahooWebSocket";

interface MarketApiResponse {
  configured: boolean;
  indices: MarketIndexQuote[];
  mcxIndices?: MarketIndexQuote[];
  usIndices?: MarketIndexQuote[];
  stocks?: TopStockQuote[];
  mcxStocks?: TopStockQuote[];
  usStocks?: TopStockQuote[];
  message?: string;
  error?: string;
  updatedAt?: string;
}

type MarketFilter = "ALL" | "IN" | "MCX" | "US";

function formatIdxPrice(val: number, region: MarketRegion, existingPrice: string): string {
  const locale = region === "IN" ? "en-IN" : "en-US";
  const formatted = val.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return existingPrice.startsWith("$") ? `$${formatted}` : formatted;
}

function formatStockPrice(val: number, existingPrice: string, region: MarketRegion): string {
  const currency = existingPrice.startsWith("₹")
    ? "₹"
    : existingPrice.startsWith("$")
    ? "$"
    : region === "IN"
    ? "₹"
    : "$";
  const locale = currency === "₹" ? "en-IN" : "en-US";
  return `${currency}${val.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const MOVER_SPEEDS = [
  { label: "0.5x", durationSec: 140 },
  { label: "1x", durationSec: 96 },
  { label: "2x", durationSec: 48 },
] as const;

export function MarketTicker() {
  const [data, setData] = useState<MarketApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [regionFilter, setRegionFilter] = useState<MarketFilter>("ALL");
  const [speedIdx, setSpeedIdx] = useState(0);
  const currentSpeed = MOVER_SPEEDS[speedIdx];

  const loadMarket = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch("/api/market", { cache: "no-store" });
      const json: MarketApiResponse = await res.json();
      setData(json);
    } catch {
      if (!silent) {
        setData({
          configured: false,
          indices: [],
          mcxIndices: [],
          usIndices: [],
          stocks: [],
          mcxStocks: [],
          usStocks: [],
          error: "Unable to check market feed status.",
        });
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMarket(false);
    const interval = setInterval(() => loadMarket(true), 60_000);
    return () => clearInterval(interval);
  }, [loadMarket]);

  const subscribedSymbols = useMemo(() => {
    if (!data) return [];
    const list = [
      ...(data.indices ?? []),
      ...(data.mcxIndices ?? []),
      ...(data.usIndices ?? []),
      ...(data.stocks ?? []),
      ...(data.mcxStocks ?? []),
      ...(data.usStocks ?? []),
    ];
    return list.map((item) => item.yahooSymbol).filter((s): s is string => Boolean(s));
  }, [data]);

  const handleWsTick = useCallback((tick: YahooLiveTick) => {
    setData((prev) => {
      if (!prev || typeof tick.price !== "number") return prev;

      const updateIndexList = (arr?: MarketIndexQuote[]): MarketIndexQuote[] | undefined => {
        if (!arr) return arr;
        let touched = false;
        const next = arr.map((idx) => {
          if (idx.yahooSymbol !== tick.id) return idx;
          touched = true;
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
              : idx.direction;
          const locale = idx.region === "IN" ? "en-IN" : "en-US";
          return {
            ...idx,
            price: formatIdxPrice(tick.price!, idx.region, idx.price),
            change:
              typeof chg === "number"
                ? `${chg > 0 ? "+" : ""}${chg.toLocaleString(locale, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`
                : idx.change,
            changePercent:
              typeof pct === "number"
                ? `${pct > 0 ? "+" : ""}${pct.toFixed(2)}%`
                : idx.changePercent,
            direction,
          };
        });
        return touched ? next : arr;
      };

      const updateStockList = (arr?: TopStockQuote[]): TopStockQuote[] | undefined => {
        if (!arr) return arr;
        let touched = false;
        const next = arr.map((st) => {
          if (st.yahooSymbol !== tick.id) return st;
          touched = true;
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
              : st.direction;
          return {
            ...st,
            price: formatStockPrice(tick.price!, st.price, st.region),
            changePercent:
              typeof pct === "number"
                ? `${pct > 0 ? "+" : ""}${pct.toFixed(2)}%`
                : st.changePercent,
            direction,
          };
        });
        return touched ? next : arr;
      };

      const nextIndices = updateIndexList(prev.indices) ?? [];
      const nextMcxIndices = updateIndexList(prev.mcxIndices);
      const nextUsIndices = updateIndexList(prev.usIndices);
      const nextStocks = updateStockList(prev.stocks);
      const nextMcxStocks = updateStockList(prev.mcxStocks);
      const nextUsStocks = updateStockList(prev.usStocks);

      if (
        nextIndices === prev.indices &&
        nextMcxIndices === prev.mcxIndices &&
        nextUsIndices === prev.usIndices &&
        nextStocks === prev.stocks &&
        nextMcxStocks === prev.mcxStocks &&
        nextUsStocks === prev.usStocks
      ) {
        return prev;
      }

      return {
        ...prev,
        indices: nextIndices,
        mcxIndices: nextMcxIndices,
        usIndices: nextUsIndices,
        stocks: nextStocks,
        mcxStocks: nextMcxStocks,
        usStocks: nextUsStocks,
      };
    });
  }, []);

  const wsStatus = useYahooMarketStream(subscribedSymbols, handleWsTick);

  const dedupeByRegionSymbol = <T extends { region: MarketRegion; symbol: string }>(
    list: T[]
  ): T[] => {
    const seen = new Set<string>();
    const out: T[] = [];
    for (const item of list) {
      const k = `${item.region}-${item.symbol}`;
      if (!seen.has(k)) {
        seen.add(k);
        out.push(item);
      }
    }
    return out;
  };

  const inIndices = data?.indices ?? [];
  const mcxIndices = data?.mcxIndices ?? [];
  const usIndices = data?.usIndices ?? [];
  const visibleIndices = dedupeByRegionSymbol(
    regionFilter === "IN"
      ? inIndices
      : regionFilter === "MCX"
      ? mcxIndices
      : regionFilter === "US"
      ? usIndices
      : [...inIndices, ...mcxIndices.slice(0, 2), ...usIndices]
  );

  const inStocks = data?.stocks ?? [];
  const mcxStocks = data?.mcxStocks ?? [];
  const usStocks = data?.usStocks ?? [];
  const visibleStocks = dedupeByRegionSymbol(
    regionFilter === "IN"
      ? inStocks
      : regionFilter === "MCX"
      ? mcxStocks
      : regionFilter === "US"
      ? usStocks
      : [...inStocks.slice(0, 5), ...mcxStocks, ...usStocks, ...inStocks.slice(5)]
  );

  return (
    <div className="craft-shell">
      <div className="relative rounded-[20px] sm:rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-4 sm:p-6 md:p-8 shadow-[var(--shadow-xl)] space-y-5 sm:space-y-6 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#efefef]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#b8caf5]/45 px-3 py-1 text-[11px] sm:text-[12px] font-medium text-[#030302]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    wsStatus === "live" ? "bg-[#0b6e27]" : "bg-[#0087ff]"
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    wsStatus === "live" ? "bg-[#0b6e27]" : "bg-[#0087ff]"
                  }`}
                />
              </span>
              Live Markets — NSE • BSE • MCX • US
              {wsStatus === "live" && (
                <span className="ml-1 rounded-full bg-[#9bd8a9]/60 px-2 py-0.5 text-[10px] font-bold text-[#0b6e27]">
                  WS LIVE
                </span>
              )}
            </span>
            <h2 className="mt-2.5 craft-heading-sm text-[#030302]">
              Indian, MCX &amp; Global Benchmark Indices
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Market Region Filter"
              className="grid grid-cols-4 sm:inline-flex items-center gap-1 rounded-[16px] sm:rounded-full bg-[#f7f7f7] border border-[#e1e1e1] p-1 w-full sm:w-auto"
            >
              {(
                [
                  { id: "ALL", label: "All", fullLabel: "All Markets" },
                  { id: "IN", label: "India", fullLabel: "India (NSE/BSE)" },
                  { id: "MCX", label: "MCX", fullLabel: "MCX" },
                  { id: "US", label: "US", fullLabel: "US (NYSE/NASDAQ)" },
                ] as const
              ).map((tab) => {
                const active = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRegionFilter(tab.id)}
                    className={`relative rounded-[12px] sm:rounded-full px-2 sm:px-3 py-2 sm:py-1.5 text-xs font-semibold text-center craft-transition cursor-pointer ${
                      active ? "text-[#ffffff]" : "text-[#41413f] hover:text-[#030302]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="marketRegionPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#030302]"
                      />
                    )}
                    <span className="relative z-10 sm:hidden">{tab.label}</span>
                    <span className="relative z-10 hidden sm:inline">{tab.fullLabel}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => loadMarket(false)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2 text-xs font-semibold text-[#030302] hover:bg-[#efefef] hover:shadow-[var(--shadow-sm)] craft-transition cursor-pointer disabled:opacity-60 self-start sm:self-auto"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#0087ff] ${loading ? "animate-spin" : ""}`} />
              <span>{loading ? "Refreshing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* Benchmark Indices — Green/Red Background Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["BSE SENSEX", "NSE NIFTY 50", "MCX GOLD", "S&P 500"].map((label) => (
              <div
                key={label}
                className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] p-5 animate-pulse"
              >
                <div className="h-3 w-24 rounded-full bg-[#e1e1e1]" />
                <div className="mt-4 h-7 w-32 rounded-full bg-[#e1e1e1]" />
                <div className="mt-3 h-4 w-20 rounded-full bg-[#e1e1e1]" />
              </div>
            ))}
          </div>
        ) : data?.configured && visibleIndices.length > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={regionFilter}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {visibleIndices.map((idx, index) => {
                  const isDown = idx.direction === "down";
                  const isUp = idx.direction === "up";
                  const cardSurface = isDown
                    ? "border-[#f2a29d] bg-[#fdeaea] hover:bg-[#fbdcd9]"
                    : isUp
                    ? "border-[#82cfa0] bg-[#e6f6ec] hover:bg-[#daf2e3]"
                    : "border-[#e1e1e1] bg-[#f7f7f7] hover:bg-[#efefef]";

                  return (
                    <motion.div
                      key={`${idx.region}-${idx.symbol}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: index * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full"
                    >
                      <TiltCard
                        maxTilt={5}
                        cursorLabel={idx.region}
                        className={`rounded-[16px] border p-5 flex flex-col justify-between gap-3 hover:shadow-[var(--shadow-md-2)] transition-colors ${cardSurface}`}
                      >
                        <div className="flex items-start justify-between gap-2 relative z-10">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#41413f]">
                              {idx.region} • {idx.exchange}
                            </p>
                            <h3 className="mt-1 text-base font-bold text-[#030302]">{idx.name}</h3>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${
                              isDown
                                ? "bg-[#c92a2a]/15 text-[#c92a2a]"
                                : isUp
                                ? "bg-[#0b6e27]/15 text-[#0b6e27]"
                                : "bg-[#e1e1e1] text-[#41413f]"
                            }`}
                          >
                            {isDown ? (
                              <TrendingDown className="w-3 h-3" />
                            ) : (
                              <TrendingUp className="w-3 h-3" />
                            )}
                            <span>{idx.changePercent}</span>
                          </span>
                        </div>

                        <div className="relative z-10">
                          <div className="text-2xl font-bold tracking-tight text-[#030302] font-mono">
                            {idx.price}
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#41413f]">
                            <span
                              className={
                                isDown
                                  ? "text-[#c92a2a] font-semibold"
                                  : isUp
                                  ? "text-[#0b6e27] font-semibold"
                                  : "text-[#41413f] font-semibold"
                              }
                            >
                              {idx.change} pts
                            </span>
                            <span className="text-[11px] text-[#41413f] truncate">{idx.updatedAt}</span>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Integrated Scrolling Stock Price Marquee */}
            {visibleStocks.length > 0 && (
              <div className="pt-2">
                <div className="rounded-[16px] border border-[#e1e1e1] bg-[#030302] text-[#ffffff] p-3 overflow-hidden">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="rounded-full bg-[#fde99b] text-[#030302] px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shrink-0">
                      {regionFilter === "US"
                        ? "US"
                        : regionFilter === "MCX"
                        ? "MCX"
                        : regionFilter === "IN"
                        ? "India"
                        : "Movers"}
                    </span>
                    <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                      <div
                        className="craft-marquee-track items-center"
                        style={{ animationDuration: `${currentSpeed.durationSec}s` }}
                      >
                        {[0, 1].map((dup) => (
                          <div
                            key={dup}
                            aria-hidden={dup === 1}
                            className="flex items-center gap-3 shrink-0 pr-3"
                          >
                            {visibleStocks.map((st) => {
                              const isDown = st.direction === "down";
                              return (
                                <span
                                  key={`${dup}-${st.region}-${st.symbol}`}
                                  className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs whitespace-nowrap ${
                                    isDown
                                      ? "bg-[#c92a2a]/25 border-[#ff8459]/35"
                                      : "bg-[#0b6e27]/30 border-[#9bd8a9]/35"
                                  }`}
                                >
                                  <span
                                    className={`text-[10px] font-bold ${
                                      st.region === "US"
                                        ? "text-[#9ed4ef]"
                                        : st.region === "MCX"
                                        ? "text-[#9bd8a9]"
                                        : "text-[#fde99b]"
                                    }`}
                                  >
                                    {st.region}
                                  </span>
                                  <span className="font-semibold text-[#ffffff]">{st.symbol}</span>
                                  <span className="font-mono text-[#fff3e7]">{st.price}</span>
                                  <span
                                    className={`font-semibold ${
                                      isDown ? "text-[#ff8459]" : "text-[#9bd8a9]"
                                    }`}
                                  >
                                    {st.changePercent}
                                  </span>
                                </span>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSpeedIdx((prev) => (prev + 1) % MOVER_SPEEDS.length)}
                      title="Click to adjust movers marquee speed"
                      aria-label={`Movers marquee speed ${currentSpeed.label}. Click to change.`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#ffffff]/10 border border-[#ffffff]/15 px-2.5 py-1 text-[10px] font-semibold text-[#fde99b] hover:bg-[#ffffff]/20 transition-colors cursor-pointer shrink-0"
                    >
                      <Gauge className="w-3 h-3 text-[#9bd8a9]" aria-hidden="true" />
                      <span>{currentSpeed.label}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                exchange: "BSE India",
                name: "S&P BSE SENSEX",
                desc: "30-stock flagship benchmark of the Bombay Stock Exchange.",
                href: "https://www.bseindia.com/",
                linkLabel: "Official BSE Quote",
                accent: "bg-[#9bd8a9]/30",
              },
              {
                exchange: "NSE India",
                name: "NIFTY 50",
                desc: "50-stock diversified benchmark of the National Stock Exchange.",
                href: "https://www.nseindia.com/",
                linkLabel: "Official NSE Quote",
                accent: "bg-[#fde99b]/45",
              },
            ].map((index) => (
              <div
                key={index.name}
                className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] p-6 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block rounded-full ${index.accent} px-2.5 py-0.5 text-[11px] font-semibold text-[#030302]`}
                  >
                    {index.exchange}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-[#030302]">{index.name}</h3>
                  <p className="mt-1.5 text-sm text-[#41413f] leading-relaxed">{index.desc}</p>
                </div>
                <a
                  href={index.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087ff] hover:underline underline-offset-4"
                >
                  {index.linkLabel}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}

            <div className="rounded-[16px] bg-[#fff3e7] border border-[#e1e1e1] p-6 flex flex-col justify-between bg-paper-dots">
              <div>
                <span className="inline-block rounded-full bg-[#ff4500]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff4500]">
                  Market Data Feed
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#41413f]">
                  {data?.error ||
                    data?.message ||
                    "Live market feed temporarily unavailable. Click Refresh to retry."}
                </p>
              </div>
              <Link
                href="/contact?service=Equity+%26+Stock+Trading"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#030302] hover:text-[#0087ff] underline underline-offset-4"
              >
                Request market briefing →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
