"use client";

import { ExternalLink, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { MarketIndexQuote } from "@/app/api/market/route";

interface MarketApiResponse {
  configured: boolean;
  indices: MarketIndexQuote[];
  message?: string;
  error?: string;
  updatedAt?: string;
}

export function MarketTicker() {
  const [data, setData] = useState<MarketApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMarket = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/market", { cache: "no-store" });
      const json: MarketApiResponse = await res.json();
      setData(json);
    } catch {
      setData({
        configured: false,
        indices: [],
        error: "Unable to check market feed status.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMarket();
  }, [loadMarket]);

  return (
    <div className="craft-shell">
      <div className="relative rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#efefef]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b8caf5]/45 px-3 py-1 text-[12px] font-medium text-[#030302]">
              <span className="w-2 h-2 rounded-full bg-[#0087ff]" aria-hidden="true" />
              Live Stock Market Ticker — Sensex &amp; Nifty 50
            </span>
            <h2 className="mt-2.5 craft-heading-sm text-[#030302]">
              Indian Benchmark Indices
            </h2>
          </div>

          <button
            type="button"
            onClick={loadMarket}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-5 py-2.5 text-xs font-semibold text-[#030302] hover:bg-[#efefef] hover:shadow-[var(--shadow-sm)] craft-transition cursor-pointer disabled:opacity-60 self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#0087ff] ${loading ? "animate-spin" : ""}`} />
            <span>{loading ? "Checking..." : "Refresh Feed"}</span>
          </button>
        </div>

        {/* Benchmark Indices */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["BSE SENSEX", "NSE NIFTY 50"].map((label) => (
              <div
                key={label}
                className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] p-6 animate-pulse"
              >
                <div className="h-3 w-24 rounded-full bg-[#e1e1e1]" />
                <div className="mt-4 h-7 w-40 rounded-full bg-[#e1e1e1]" />
              </div>
            ))}
          </div>
        ) : data?.configured && data.indices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.indices.map((idx) => (
              <div
                key={idx.symbol}
                className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-medium text-[#41413f]">{idx.exchange} Benchmark</p>
                  <h3 className="mt-1 text-xl font-bold text-[#030302]">{idx.name}</h3>
                  <p className="mt-1 text-xs text-[#41413f]">Updated: {idx.updatedAt}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl md:text-3xl font-bold tracking-tight text-[#030302]">
                    {idx.price}
                  </div>
                  <div
                    className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      idx.direction === "down"
                        ? "bg-[#ff4500]/12 text-[#ff4500]"
                        : "bg-[#9bd8a9]/45 text-[#030302]"
                    }`}
                  >
                    {idx.direction === "down" ? (
                      <TrendingDown className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingUp className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {idx.change} ({idx.changePercent})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                    "Configure MARKET_API_URL to display live Sensex & Nifty 50 quotes directly on this desk."}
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
