"use client";
import { useState } from "react";
import { toast } from "sonner";
import { CreditCard, Landmark, Bitcoin, Wallet2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendEvent } from "@/lib/webhook";
import { useSessionStore } from "@/store/session";
import { cn, money } from "@/lib/utils";

const METHODS = [
  { id: "card", label: "Card", icon: CreditCard, note: "Instant · 1.9% fee" },
  { id: "bank", label: "Bank wire", icon: Landmark, note: "1–2 days · free" },
  { id: "usdt", label: "USDT", icon: Bitcoin, note: "TRC-20 · free" },
  { id: "skrill", label: "Skrill", icon: Wallet2, note: "Instant · free" },
];

const PRESETS = [100, 250, 500];

export function DepositModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const email = useSessionStore((s) => s.email);
  const [method, setMethod] = useState("card");
  const [amount, setAmount] = useState("250");
  const [busy, setBusy] = useState(false);

  async function confirm() {
    setBusy(true);
    await sendEvent({
      type: "deposit",
      email: email ?? "unknown",
      meta: { method, amount: Number(amount) || 0, account: "MT5-4188207" },
    });
    setBusy(false);
    onOpenChange(false);
    toast.success(`Deposit of ${money(Number(amount) || 0)} initiated`, {
      description: "Funds usually land within a minute.",
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle className="text-h1 font-semibold">Deposit funds</DialogTitle>
        <DialogDescription className="mt-1 text-caption text-text-secondary">
          Minimum $5. No deposit fee on bank wire, USDT and Skrill.
        </DialogDescription>

        <fieldset className="mt-4">
          <legend className="text-caption font-medium text-text-secondary">Payment method</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {METHODS.map(({ id, label, icon: Icon, note }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMethod(id)}
                aria-pressed={method === id}
                className={cn(
                  "rounded-sm border p-3 text-left transition-colors",
                  method === id ? "border-action-primary-bg bg-feedback-info-bg/40" : "border-border-subtle hover:bg-surface-sunken",
                )}
              >
                <Icon className="size-4 text-text-secondary" aria-hidden />
                <p className="mt-1.5 text-body">{label}</p>
                <p className="text-caption text-text-secondary">{note}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4">
          <Label htmlFor="amount">Amount (USD)</Label>
          <Input id="amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className="nums mt-1.5" />
          <div className="mt-2 flex gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(String(p))}
                className="min-h-9 rounded-pill border border-border-subtle px-3 text-caption text-text-secondary hover:text-text-primary"
              >
                ${p}
              </button>
            ))}
          </div>
        </div>

        <Button className="mt-5 w-full" onClick={confirm} disabled={busy}>
          {busy ? "Sending…" : `Confirm ${money(Number(amount) || 0)} deposit`}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
