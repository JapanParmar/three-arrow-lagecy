"use client";

import { useEffect, useRef, useState } from "react";

export interface YahooLiveTick {
  id: string;
  price?: number;
  time?: number;
  currency?: string;
  exchange?: string;
  changePercent?: number;
  change?: number;
  dayVolume?: number;
}

export type YahooWsStatus = "connecting" | "live" | "offline";

const YAHOO_WS_URL = "wss://streamer.finance.yahoo.com/";

/**
 * Decodes a base64-encoded Yahoo Finance `yaticker` / `PricingData` protobuf frame.
 */
export function decodeYahooPricingData(base64: string): YahooLiveTick | null {
  try {
    const raw = atob(base64);
    const bytes = new Uint8Array(raw.length);
    for (let k = 0; k < raw.length; k++) {
      bytes[k] = raw.charCodeAt(k);
    }

    const view = new DataView(bytes.buffer);
    const decoder = new TextDecoder("utf-8");
    let offset = 0;
    const out: Partial<YahooLiveTick> = {};

    const readVarint = (): bigint => {
      let result = BigInt(0);
      let shift = BigInt(0);
      while (offset < bytes.length) {
        const b = BigInt(bytes[offset++]);
        result |= (b & BigInt(0x7f)) << shift;
        if ((b & BigInt(0x80)) === BigInt(0)) break;
        shift += BigInt(7);
      }
      return result;
    };

    const zigzagDecode = (n: bigint): number => {
      const signed = (n >> BigInt(1)) ^ -(n & BigInt(1));
      return Number(signed);
    };

    while (offset < bytes.length) {
      const tag = Number(readVarint());
      const field = tag >>> 3;
      const wireType = tag & 0x07;

      if (wireType === 0) {
        const val = readVarint();
        if (field === 3) out.time = zigzagDecode(val);
        else if (field === 9) out.dayVolume = zigzagDecode(val);
      } else if (wireType === 1) {
        offset += 8;
      } else if (wireType === 2) {
        const len = Number(readVarint());
        if (offset + len > bytes.length) break;
        const str = decoder.decode(bytes.subarray(offset, offset + len));
        offset += len;
        if (field === 1) out.id = str;
        else if (field === 4) out.currency = str;
        else if (field === 5) out.exchange = str;
      } else if (wireType === 5) {
        if (offset + 4 > bytes.length) break;
        const val = view.getFloat32(offset, true);
        offset += 4;
        if (field === 2) out.price = val;
        else if (field === 8) out.changePercent = val;
        else if (field === 12) out.change = val;
      } else {
        break;
      }
    }

    if (!out.id || typeof out.price !== "number" || Number.isNaN(out.price)) {
      return null;
    }

    return out as YahooLiveTick;
  } catch {
    return null;
  }
}

/**
 * Subscribes to Yahoo Finance's real-time WebSocket stream (`wss://streamer.finance.yahoo.com/`)
 * with automatic reconnection and clean teardown.
 */
export function useYahooMarketStream(
  symbols: string[],
  onTick: (tick: YahooLiveTick) => void
): YahooWsStatus {
  const [status, setStatus] = useState<YahooWsStatus>("connecting");
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  const symbolsKey = Array.from(new Set(symbols.filter(Boolean))).sort().join(",");

  useEffect(() => {
    const uniqueSymbols = symbolsKey ? symbolsKey.split(",") : [];
    if (uniqueSymbols.length === 0 || typeof window === "undefined") {
      setStatus("offline");
      return;
    }

    let ws: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let closedByEffect = false;
    let attempt = 0;

    const connect = () => {
      if (closedByEffect) return;
      setStatus("connecting");

      try {
        ws = new WebSocket(YAHOO_WS_URL);
      } catch {
        setStatus("offline");
        return;
      }

      ws.onopen = () => {
        if (closedByEffect) {
          try {
            ws?.close();
          } catch {
            // Ignore close errors
          }
          return;
        }
        attempt = 0;
        setStatus("live");
        try {
          ws?.send(JSON.stringify({ subscribe: uniqueSymbols }));
        } catch {
          // Ignore send failure on closing socket
        }
      };

      ws.onmessage = (event) => {
        if (typeof event.data !== "string") return;
        const tick = decodeYahooPricingData(event.data);
        if (tick) {
          onTickRef.current(tick);
        }
      };

      ws.onerror = () => {
        if (!closedByEffect) setStatus("offline");
      };

      ws.onclose = () => {
        if (closedByEffect) return;
        setStatus("offline");
        const delay = Math.min(1000 * Math.pow(2, attempt), 20_000);
        attempt += 1;
        reconnectTimer = setTimeout(connect, delay);
      };
    };

    connect();

    return () => {
      closedByEffect = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (ws && ws.readyState === WebSocket.OPEN) {
        try {
          ws.close();
        } catch {
          // Ignore close errors
        }
      }
    };
  }, [symbolsKey]);

  return status;
}
