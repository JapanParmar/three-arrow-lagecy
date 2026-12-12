"use client";

import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { MarketIndexQuote, TopStockQuote } from "@/app/api/market/route";

interface MarketApiResponse {
  configured: boolean;
  indices: MarketIndexQuote[];
  usIndices?: MarketIndexQuote[];
  stocks?: TopStockQuote[];
  usStocks?: TopStockQuote[];
  message?: string;
  error?: string;
  updatedAt?: string;
}

type MarketFilter = "ALL" | "IN" | "US";

export function MarketTicker() {
  const [data, setData] = useState<MarketApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [regionFilter, setRegionFilter] = useState<MarketFilter>("ALL");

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
          usIndices: [],
          stocks: [],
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
    const interval = setInterval(() => loadMarket(true), 45_000);
    return () => clearInterval(interval);
  }, [loadMarket]);

  const inIndices = data?.indices ?? [];
  const usIndices = data?.usIndices ?? [];
  const visibleIndices =
    regionFilter === "IN"
      ? inIndices
      : regionFilter === "US"
      ? usIndices
      : [...inIndices, ...usIndices];

  const inStocks = data?.stocks ?? [];
  const usStocks = data?.usStocks ?? [];
  const visibleStocks =
    regionFilter === "IN"
      ? inStocks
      : regionFilter === "US"
      ? usStocks
      : [...inStocks.slice(0, 6), ...usStocks, ...inStocks.slice(6)];

  return (
    <div className="craft-shell">
      <div className="relative rounded-[20px] sm:rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-4 sm:p-6 md:p-8 shadow-[var(--shadow-xl)] space-y-5 sm:space-y-6 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#efefef]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#b8caf5]/45 px-3 py-1 text-[11px] sm:text-[12px] font-medium text-[#030302]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0087ff] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0087ff]" />
              </span>
              Live Markets — India &amp; US
            </span>
            <h2 className="mt-2.5 craft-heading-sm text-[#030302]">
              Indian &amp; Global Benchmark Indices
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Market Region Filter"
              className="grid grid-cols-3 sm:inline-flex items-center gap-1 rounded-[16px] sm:rounded-full bg-[#f7f7f7] border border-[#e1e1e1] p-1 w-full sm:w-auto"
            >
              {(
                [
                  { id: "ALL", label: "All", fullLabel: "All Markets" },
                  { id: "IN", label: "India", fullLabel: "India (NSE/BSE)" },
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
                    className={`relative rounded-[12px] sm:rounded-full px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-semibold text-center craft-transition cursor-pointer ${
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

        {/* Benchmark Indices */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["BSE SENSEX", "NSE NIFTY 50", "S&P 500", "NASDAQ"].map((label) => (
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
                {visibleIndices.map((idx, index) => (
                  <motion.div
                    key={idx.symbol}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -3 }}
                    className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] p-5 flex flex-col justify-between gap-3 hover:bg-[#fff3e7]/50 hover:shadow-[var(--shadow-md-2)] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#41413f]">
                          {idx.region === "US" ? "US" : "IN"} • {idx.exchange}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-[#030302]">{idx.name}</h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${
                          idx.direction === "down"
                            ? "bg-[#ff4500]/12 text-[#ff4500]"
                            : "bg-[#9bd8a9]/45 text-[#030302]"
                        }`}
                      >
                        {idx.direction === "down" ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : (
                          <TrendingUp className="w-3 h-3" />
                        )}
                        <span>{idx.changePercent}</span>
                      </span>
                    </div>

                    <div>
                      <div className="text-2xl font-bold tracking-tight text-[#030302] font-mono">
                        {idx.price}
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#41413f]">
                        <span
                          className={
                            idx.direction === "down"
                              ? "text-[#ff4500] font-semibold"
                              : "text-[#0b6e27] font-semibold"
                          }
                        >
                          {idx.change} pts
                        </span>
                        <span className="text-[11px] text-[#41413f] truncate">{idx.updatedAt}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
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
                        : regionFilter === "IN"
                        ? "India"
                        : "Movers"}
                    </span>
                    <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                      <div className="craft-marquee-track items-center">
                        {[0, 1].map((dup) => (
                          <div
                            key={dup}
                            aria-hidden={dup === 1}
                            className="flex items-center gap-5 shrink-0 pr-5"
                          >
                            {visibleStocks.map((st) => {
                              const isDown = st.direction === "down";
                              return (
                                <span
                                  key={`${dup}-${st.region}-${st.symbol}`}
                                  className="inline-flex items-center gap-2 text-xs whitespace-nowrap"
                                >
                                  <span
                                    className={`text-[10px] font-bold ${
                                      st.region === "US" ? "text-[#9ed4ef]" : "text-[#fde99b]"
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
                                  <span className="text-[#ffffff]/25" aria-hidden="true">
                                    •
                                  </span>
                                </span>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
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
