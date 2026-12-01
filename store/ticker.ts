"use client";

import { create } from "zustand";

export type Quote = { symbol: string; price: number; change: number };

const BASE: Quote[] = [
  { symbol: "EUR/USD", price: 1.0842, change: 0.14 },
  { symbol: "GBP/USD", price: 1.2715, change: -0.22 },
  { symbol: "XAU/USD", price: 2348.6, change: 0.51 },
  { symbol: "BTC/USD", price: 67412.0, change: 1.83 },
  { symbol: "ETH/USD", price: 3512.4, change: -0.64 },
  { symbol: "US30", price: 39412.0, change: 0.09 },
  { symbol: "NAS100", price: 18244.5, change: 0.36 },
  { symbol: "USD/JPY", price: 151.28, change: -0.11 },
];

type TickerState = { quotes: Quote[]; tick: () => void };

export const useTickerStore = create<TickerState>((set) => ({
  quotes: BASE,
  tick: () =>
    set((s) => ({
      quotes: s.quotes.map((q) => {
        const drift = q.price * (Math.random() - 0.5) * 0.0009;
        return { ...q, price: +(q.price + drift).toFixed(q.price > 1000 ? 1 : 4) };
      }),
    })),
}));
