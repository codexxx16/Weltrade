import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Account types" };

const ACCOUNTS = [
  {
    name: "Micro",
    from: "$5",
    spread: "1.6 pips",
    leverage: "1:1000",
    highlight: false,
    points: ["0.01 lot minimum", "Instant execution", "Best for first live trades"],
  },
  {
    name: "Pro",
    from: "$100",
    spread: "0.0 pips + $3.5",
    leverage: "1:500",
    highlight: true,
    points: ["Raw spread pricing", "Market execution", "Free VPS from $5k balance"],
  },
  {
    name: "SyntX",
    from: "$10",
    spread: "Synthetic",
    leverage: "1:1000",
    highlight: false,
    points: ["24/7 synthetic indices", "Fixed payout steps", "No weekend gaps"],
  },
];

export default function AccountsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-display font-semibold tracking-tight">Pick the account that fits your size</h1>
      <p className="mt-2 max-w-xl text-body text-text-secondary">
        All accounts share the same liquidity, the same 40ms routing and the same support desk. You can hold up to
        10 accounts at once and switch between them without re-verifying.
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {ACCOUNTS.map((a) => (
          <article
            key={a.name}
            className={`rounded-lg border p-5 ${a.highlight ? "border-action-primary-bg bg-surface-raised" : "border-border-subtle bg-surface-raised/60"}`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-h2 font-semibold">{a.name}</h2>
              {a.highlight && (
                <span className="rounded-pill bg-feedback-info-bg px-2 py-0.5 text-caption text-feedback-info-fg">
                  Most opened
                </span>
              )}
            </div>
            <p className="mt-3 text-caption text-text-secondary">Minimum deposit</p>
            <p className="nums text-h1 font-semibold">{a.from}</p>
            <dl className="mt-4 space-y-2 border-y border-border-subtle py-3 text-caption">
              <div className="flex justify-between">
                <dt className="text-text-secondary">Typical spread</dt>
                <dd className="nums">{a.spread}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-text-secondary">Max leverage</dt>
                <dd className="nums">{a.leverage}</dd>
              </div>
            </dl>
            <ul className="mt-4 space-y-2">
              {a.points.map((p) => (
                <li key={p} className="flex gap-2 text-caption text-text-secondary">
                  <Check className="mt-0.5 size-4 shrink-0 text-action-primary-bg" /> {p}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-5 w-full" variant={a.highlight ? "primary" : "outline"}>
              <Link href="/register">Open {a.name}</Link>
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
