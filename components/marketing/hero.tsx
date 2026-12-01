"use client";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Timer, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TickerStrip } from "./ticker-strip";

const PROOF = [
  { initials: "AK", tone: "bg-action-primary-bg" },
  { initials: "MD", tone: "bg-surface-raised" },
  { initials: "JS", tone: "bg-action-marketing-bg text-action-marketing-fg" },
  { initials: "RT", tone: "bg-surface-raised" },
];

export function Hero() {
  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-pill border border-border-subtle bg-surface-raised px-3 py-1 text-caption text-text-secondary">
              <span className="size-1.5 rounded-pill bg-action-primary-bg" />
              Regulated in 6 jurisdictions
            </span>

            <h1 className="mt-5 text-display font-semibold leading-[1.1] tracking-tight sm:text-[44px]">
              Trade global markets on spreads from 0.0 pips
            </h1>
            <p className="mt-4 max-w-lg text-h2 font-normal leading-relaxed text-text-secondary">
              1,000+ instruments across forex, indices, metals and crypto. Average execution under 40ms, no
              requotes, and a support desk that answers in under 3 minutes.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="marketing" size="lg" className="rounded-pill">
                <Link href="/register">
                  Open a live account <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-pill">
                <Link href="/login">Try the platform</Link>
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {PROOF.map((p) => (
                  <span
                    key={p.initials}
                    className={`grid size-9 place-items-center rounded-pill border-2 border-surface-base text-caption font-semibold ${p.tone}`}
                  >
                    {p.initials}
                  </span>
                ))}
              </div>
              <p className="text-caption text-text-secondary">
                <span className="font-semibold text-text-primary">184,000+</span> traders funded this quarter
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="glass rounded-lg border border-border-subtle p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-caption text-text-secondary">EUR/USD · M15</p>
                  <p className="nums text-h1 font-semibold">1.08421</p>
                </div>
                <span className="rounded-pill bg-feedback-info-bg px-2 py-1 text-caption text-feedback-info-fg">
                  +0.14%
                </span>
              </div>
              <svg viewBox="0 0 320 120" className="mt-3 h-28 w-full" role="img" aria-label="EUR/USD rising chart">
                <defs>
                  <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--semantic-action-primary-bg)" stopOpacity=".35" />
                    <stop offset="100%" stopColor="var(--semantic-action-primary-bg)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 96 L40 88 L80 92 L120 66 L160 72 L200 48 L240 56 L280 30 L320 22" fill="none" stroke="var(--semantic-action-primary-bg)" strokeWidth="2" />
                <path d="M0 96 L40 88 L80 92 L120 66 L160 72 L200 48 L240 56 L280 30 L320 22 L320 120 L0 120 Z" fill="url(#heroFill)" />
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border-subtle pt-3">
                {[
                  ["Spread", "0.1"],
                  ["Leverage", "1:500"],
                  ["Swap", "−0.42"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-caption text-text-secondary">{k}</p>
                    <p className="nums text-body">{v}</p>
                  </div>
                ))}
              </div>
            </div>

            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {[
                { icon: Timer, label: "40ms fill" },
                { icon: ShieldCheck, label: "Segregated funds" },
                { icon: TrendingUp, label: "0.0 pip raw" },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-sm border border-border-subtle bg-surface-raised/70 px-3 py-2 text-caption text-text-secondary"
                >
                  <Icon className="size-4 text-action-primary-bg" /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <TickerStrip />
    </section>
  );
}
