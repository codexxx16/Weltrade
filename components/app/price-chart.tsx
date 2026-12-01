"use client";
import { useEffect, useRef } from "react";
import { createChart, type IChartApi, type ISeriesApi } from "lightweight-charts";

function buildData() {
  const now = Math.floor(Date.now() / 1000);
  let price = 1.084;
  return Array.from({ length: 160 }, (_, i) => {
    const open = price;
    price += (Math.random() - 0.48) * 0.0012;
    const close = price;
    const high = Math.max(open, close) + Math.random() * 0.0006;
    const low = Math.min(open, close) - Math.random() * 0.0006;
    return { time: (now - (160 - i) * 900) as never, open, high, low, close };
  });
}

export function PriceChart() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart: IChartApi = createChart(ref.current, {
      layout: { background: { color: "transparent" }, textColor: "#9ca3af", fontSize: 11 },
      grid: { vertLines: { color: "#1e2120" }, horzLines: { color: "#1e2120" } },
      rightPriceScale: { borderColor: "#333735" },
      timeScale: { borderColor: "#333735", timeVisible: true },
      crosshair: { mode: 1 },
      autoSize: true,
    });
    const series: ISeriesApi<"Candlestick"> = chart.addCandlestickSeries({
      upColor: "#1ba967",
      downColor: "#f87171",
      borderVisible: false,
      wickUpColor: "#1ba967",
      wickDownColor: "#f87171",
    });
    series.setData(buildData());
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, []);

  return <div ref={ref} className="h-72 w-full sm:h-80" role="img" aria-label="EUR/USD candlestick chart" />;
}
