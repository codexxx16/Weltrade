"use client";
import Link from "next/link";
import { ArrowDownToLine, Eye, EyeOff, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { money } from "@/lib/utils";
import { useSessionStore } from "@/store/session";

export function WalletCard() {
  const accounts = useSessionStore((s) => s.accounts);
  const activeId = useSessionStore((s) => s.activeAccountId);
  const active = accounts.find((a) => a.id === activeId) ?? accounts[0];
  const [hidden, setHidden] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-lg bg-wallet p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-caption text-text-primary/70">Available balance</p>
          <p className="nums mt-1 text-display font-semibold">
            {hidden ? "••••••" : money(active?.balance ?? 0)}
          </p>
          <p className="mt-1 text-caption text-text-primary/60">
            {active?.label} · {active?.number}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setHidden((v) => !v)}
          aria-label={hidden ? "Show balance" : "Hide balance"}
          className="grid size-11 place-items-center rounded-pill bg-surface-base/25 text-text-primary"
        >
          {hidden ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <Button asChild size="sm" variant="subtle" className="bg-surface-base/25 hover:bg-surface-base/40">
          <Link href="/wallet"><ArrowDownToLine className="size-4" /> Deposit</Link>
        </Button>
        <Button asChild size="sm" variant="subtle" className="bg-surface-base/25 hover:bg-surface-base/40">
          <Link href="/withdraw"><Send className="size-4" /> Withdraw</Link>
        </Button>
        <Button asChild size="sm" variant="subtle" className="bg-surface-base/25 hover:bg-surface-base/40">
          <Link href="/terminal">Trade</Link>
        </Button>
      </div>
    </section>
  );
}
