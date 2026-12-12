"use client";

import { Activity, TrendingDown, TrendingUp } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { MarketIndexQuote, TopStockQuote } from "@/app/api/market/route";

interface MarketMarqueeResponse {
  configured: boolean;
  indices: MarketIndexQuote[];
  usIndices?: MarketIndexQuote[];
  stocks: TopStockQuote[];
  usStocks?: TopStockQuote[];
  updatedAt?: string;
}

interface TickerItem {
  symbol: string;
  price: string;
  changePercent: string;
  direction: "up" | "down" | "flat";
  region: "IN" | "US";
}

export function LiveStockMarquee() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFeed = useCallback(async () => {
    try {
      const res = await fetch("/api/market", { cache: "no-store" });
      const data: MarketMarqueeResponse = await res.json();

      const indiaItems: TickerItem[] = [];
      const usItems: TickerItem[] = [];

      if (Array.isArray(data.indices)) {
        for (const idx of data.indices) {
          indiaItems.push({
            symbol: idx.symbol,
            price: idx.price,
            changePercent: idx.changePercent,
            direction: idx.direction,
            region: "IN",
          });
        }
      }
      if (Array.isArray(data.stocks)) {
        for (const st of data.stocks) {
          indiaItems.push({
            symbol: st.symbol,
            price: st.price,
            changePercent: st.changePercent,
            direction: st.direction,
            region: "IN",
          });
        }
      }

      if (Array.isArray(data.usIndices)) {
        for (const idx of data.usIndices) {
          usItems.push({
            symbol: idx.symbol,
            price: idx.price,
            changePercent: idx.changePercent,
            direction: idx.direction,
            region: "US",
          });
        }
      }
      if (Array.isArray(data.usStocks)) {
        for (const st of data.usStocks) {
          usItems.push({
            symbol: st.symbol,
            price: st.price,
            changePercent: st.changePercent,
            direction: st.direction,
            region: "US",
          });
        }
      }

      // Interleave US highlights near the front so both India and US stocks are immediately visible
      const combined: TickerItem[] = [
        ...indiaItems.slice(0, 4),
        ...usItems.slice(0, 5),
        ...indiaItems.slice(4),
        ...usItems.slice(5),
      ];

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
    const timer = setInterval(loadFeed, 45_000);
    return () => clearInterval(timer);
  }, [loadFeed]);

  if (loading && items.length === 0) {
    return (
      <div className="sticky top-0 z-[220] h-9 border-b border-[#ffffff]/10 bg-[#030302] text-[#ffffff] flex items-center">
        <div className="craft-shell flex items-center gap-4 overflow-hidden">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9bd8a9] shrink-0">
            <Activity className="w-3 h-3 animate-pulse" />
            NSE • BSE • US LIVE
          </span>
          <div className="flex items-center gap-5 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-3.5 w-28 rounded-full bg-[#ffffff]/15" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <div
      aria-label="Live Indian and US Stock Market Price Ticker"
      className="sticky top-0 z-[220] h-9 border-b border-[#ffffff]/10 bg-[#030302] text-[#ffffff] flex items-center overflow-hidden"
    >
      <div className="flex items-center w-full">
        {/* Sticky Left Live Badge */}
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 bg-[#030302] pl-2.5 sm:pl-5 pr-2.5 sm:pr-3.5 py-1 border-r border-[#ffffff]/15 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9bd8a9] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9bd8a9]" />
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#fde99b] whitespace-nowrap">
            NSE • BSE • US
          </span>
        </div>

        {/* Seamless Scrolling Track */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)]">
          <div className="craft-marquee-track items-center">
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
      </div>
    </div>
  );
}
