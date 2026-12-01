import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PromoBanner() {
  return (
    <section className="relative overflow-hidden rounded-lg border border-border-subtle bg-surface-raised p-5">
      <div className="relative z-10 max-w-xs">
        <p className="text-caption font-medium uppercase tracking-wider text-action-primary-bg">Start earning</p>
        <h2 className="mt-1 text-h1 font-semibold tracking-tight">Copy proven strategies</h2>
        <p className="mt-1 text-caption text-text-secondary">
          Follow verified traders with capped drawdown. Stop any copy in one tap.
        </p>
        <Button asChild size="sm" className="mt-4">
          <Link href="/copy-trading">Browse leaders</Link>
        </Button>
      </div>

      <div className="pointer-events-none absolute -right-2 bottom-0 flex items-end gap-1 sm:right-4" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="coin-float grid size-12 place-items-center rounded-pill border-2 border-action-primary-bg bg-feedback-info-bg text-caption font-bold text-feedback-info-fg shadow-lg"
            style={{ animationDelay: `${i * 0.6}s`, marginBottom: `${i * 10}px` }}
          >
            $
          </span>
        ))}
      </div>
    </section>
  );
}
