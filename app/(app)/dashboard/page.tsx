"use client";
import { Info } from "lucide-react";
import { AccountSwitcher } from "@/components/app/account-switcher";
import { PromoBanner } from "@/components/app/promo-banner";
import { TransactionList } from "@/components/app/transaction-list";
import { WalletCard } from "@/components/app/wallet-card";
import { Badge } from "@/components/ui/badge";
import { money } from "@/lib/utils";
import { useSessionStore } from "@/store/session";

export default function DashboardPage() {
  const accounts = useSessionStore((s) => s.accounts);
  const total = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div>
        <h1 className="text-h1 font-semibold tracking-tight">Overview</h1>
        <p className="text-caption text-text-secondary">
          Total across {accounts.length} accounts: <span className="nums text-text-primary">{money(total)}</span>
        </p>
      </div>

      <PromoBanner />

      <div className="grid gap-4 md:grid-cols-2">
        <WalletCard />
        <section className="rounded-lg border border-border-subtle bg-surface-raised p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-h2 font-medium">Accounts</h2>
            <Badge tone="neutral">3/10</Badge>
          </div>
          <div className="mt-3">
            <AccountSwitcher />
          </div>
          <ul className="mt-3 space-y-2">
            {accounts.map((a) => (
              <li key={a.id} className="flex items-center justify-between text-caption">
                <span className="text-text-secondary">
                  {a.label} · {a.number}
                </span>
                <span className="nums">{money(a.balance)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="flex items-center gap-2 rounded-sm bg-feedback-info-bg px-3 py-2.5 text-caption text-feedback-info-fg">
        <Info className="size-4 shrink-0" aria-hidden />
        You can open no more than 10 accounts.
      </p>

      <TransactionList />
    </div>
  );
}
