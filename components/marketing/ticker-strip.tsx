"use client";
import { useEffect } from "react";
import { useTickerStore } from "@/store/ticker";
import { cn } from "@/lib/utils";

export function TickerStrip() {
  const quotes = useTickerStore((s) => s.quotes);
  const tick = useTickerStore((s) => s.tick);

  useEffect(() => {
    const id = setInterval(tick, 2200);
    return () => clearInterval(id);
  }, [tick]);

  const row = [...quotes, ...quotes];

  return (
    <div className="overflow-hidden border-y border-border-subtle bg-surface-base/60 py-2" aria-hidden>
      <div className="ticker-scroll flex w-max gap-3">
        {row.map((q, i) => (
          <div
            key={`${q.symbol}-${i}`}
            className="glass flex items-center gap-2 rounded-pill border border-border-subtle px-3 py-1.5"
          >
            <span className="text-caption font-medium text-text-secondary">{q.symbol}</span>
            <span className="nums text-caption text-text-primary">{q.price.toFixed(q.price > 1000 ? 1 : 4)}</span>
            <span
              className={cn(
                "nums text-caption",
                q.change >= 0 ? "text-feedback-info-fg" : "text-feedback-danger-fg",
              )}
            >
              {q.change >= 0 ? "+" : ""}
              {q.change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
