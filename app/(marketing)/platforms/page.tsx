import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = { title: "Trading platforms" };

const PLATFORMS = [
  { name: "MetaTrader 5", body: "Full-depth market book, 21 timeframes, expert advisors and the strategy tester.", tags: ["Windows", "macOS", "iOS", "Android"] },
  { name: "Weltrade Web", body: "Nothing to install. The same order ticket, charting and blotter in the browser.", tags: ["Chrome", "Safari", "Edge"] },
  { name: "Copy Trading app", body: "Follow verified strategies with capped drawdown and one-tap stop.", tags: ["iOS", "Android"] },
];

export default function PlatformsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-display font-semibold tracking-tight">Three ways to trade the same book</h1>
      <p className="mt-2 max-w-xl text-body text-text-secondary">
        Every platform routes to identical liquidity with identical pricing. Pick by device, not by features.
      </p>
      <div className="mt-8 space-y-3">
        {PLATFORMS.map((p) => (
          <article key={p.name} className="rounded-lg border border-border-subtle bg-surface-raised p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h2 className="text-h2 font-semibold">{p.name}</h2>
              <p className="mt-1 max-w-xl text-caption text-text-secondary">{p.body}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-pill border border-border-subtle px-2 py-0.5 text-caption text-text-secondary">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Button asChild variant="outline" className="mt-4 shrink-0 sm:mt-0">
              <Link href="/login">Launch</Link>
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
