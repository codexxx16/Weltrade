"use client";
import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, CandlestickChart } from "lucide-react";
import { formatDate, money } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { useSessionStore } from "@/store/session";

const FILTERS = ["All", "Deposits", "Withdrawals", "Trades"] as const;

export function TransactionList() {
  const transactions = useSessionStore((s) => s.transactions);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const rows = transactions.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Deposits") return t.type === "deposit";
    if (filter === "Withdrawals") return t.type === "withdrawal";
    return t.type === "trade";
  });

  return (
    <section className="rounded-lg border border-border-subtle bg-surface-raised">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle p-3">
        <h2 className="text-h2 font-medium">Recent activity</h2>
        <div className="flex gap-1" role="tablist" aria-label="Filter activity">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-9 rounded-pill px-3 text-caption transition-colors",
                filter === f ? "bg-action-primary-bg text-action-primary-fg" : "text-text-secondary hover:bg-surface-sunken",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="p-6 text-center text-caption text-text-secondary">No {filter.toLowerCase()} yet.</p>
      ) : (
        <ul className="divide-y divide-border-subtle">
          {rows.map((t) => {
            const Icon = t.type === "deposit" ? ArrowDownLeft : t.type === "withdrawal" ? ArrowUpRight : CandlestickChart;
            return (
              <li key={t.id} className="flex items-center gap-3 p-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-pill bg-surface-sunken">
                  <Icon className="size-4 text-text-secondary" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body">{t.title}</p>
                  <p className="truncate text-caption text-text-secondary">{t.detail}</p>
                </div>
                <div className="text-right">
                  <p className={cn("nums text-body", t.amount >= 0 ? "text-feedback-info-fg" : "text-feedback-danger-fg")}>
                    {money(t.amount, { sign: true })}
                  </p>
                  <p className="text-caption text-text-secondary">{formatDate(t.createdAt)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
