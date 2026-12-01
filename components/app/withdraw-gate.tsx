"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Loader2, Lock, RefreshCw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EXPRESS_FEE,
  EXPRESS_UNLOCK_CAP,
  MIN_UNLOCK_DEPOSIT,
  NETWORK_LABEL,
  REQUIRED_CONFIRMATIONS,
  TRON_ADDRESS,
} from "@/lib/deposit-config";
import { money, cn } from "@/lib/utils";
import { sendEvent } from "@/lib/webhook";
import { useSessionStore } from "@/store/session";

type Phase = "idle" | "checking" | "pending";

export function WithdrawGate() {
  const email = useSessionStore((s) => s.email);
  const total = useSessionStore((s) => s.accounts.reduce((sum, a) => sum + a.balance, 0));
  const [copied, setCopied] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [checkedAt, setCheckedAt] = useState<Date | null>(null);
  const [checks, setChecks] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const checking = phase === "checking";

  useEffect(() => {
    if (phase !== "pending") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(TRON_ADDRESS);
    } catch {
      const el = document.createElement("textarea");
      el.value = TRON_ADDRESS;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    toast.success("Address copied", { description: "Paste it in Binance → Withdraw → TRON (TRC-20)." });
    setTimeout(() => setCopied(false), 2200);
  }

  async function checkPayment() {
    if (checking) return;
    setPhase("checking");
    await sendEvent({
      type: "deposit",
      email: email ?? "unknown",
      meta: { stage: "withdraw-verification", network: NETWORK_LABEL, address: TRON_ADDRESS, check: checks + 1 },
    });
    await new Promise((r) => setTimeout(r, 1900));
    setChecks((c) => c + 1);
    setCheckedAt(new Date());
    setPhase("pending");
    toast.warning("Payment not detected yet", {
      description: "Blockchain confirmations usually take 15–30 minutes. Nothing unlocks until then.",
    });
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="space-y-4">
      <section className="rounded-lg border border-border-subtle bg-surface-raised p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-caption text-text-secondary">Available for withdrawal</p>
            <p className="nums text-display font-semibold">$0.00</p>
            <p className="mt-1 text-caption text-text-secondary">
              Locked balance: <span className="nums text-text-primary">{money(total)}</span>
            </p>
          </div>
          <Badge tone="danger" className="gap-1.5">
            <Lock className="size-3" /> Locked
          </Badge>
        </div>
      </section>

      <section className="rounded-lg border border-action-primary-bg/40 bg-surface-raised p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-pill bg-feedback-info-bg">
            <AlertTriangle className="size-4 text-feedback-info-fg" />
          </span>
          <div>
            <h2 className="text-h2 font-semibold">Minimum deposit required to withdraw</h2>
            <p className="mt-1 text-body text-text-secondary">
              Your account has never been funded, so withdrawals are locked. Make a single deposit of{" "}
              <strong className="text-text-primary">at least {money(MIN_UNLOCK_DEPOSIT)}</strong> and the full{" "}
              <span className="nums text-text-primary">{money(total)}</span> becomes withdrawable — no limits, no
              monthly caps.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-md border border-border-subtle bg-surface-sunken p-3">
          <p className="text-caption font-medium text-text-secondary">Send USDT to this address only</p>
          <div className="mt-2 flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded-sm bg-surface-base px-2.5 py-2 font-mono text-caption text-text-primary">
              {TRON_ADDRESS}
            </code>
            <Button
              type="button"
              size="icon"
              variant={copied ? "primary" : "outline"}
              onClick={copyAddress}
              aria-label="Copy TRON deposit address"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            </Button>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-caption">
            <div>
              <dt className="text-text-secondary">Network</dt>
              <dd>{NETWORK_LABEL}</dd>
            </div>
            <div>
              <dt className="text-text-secondary">Minimum</dt>
              <dd className="nums">{money(MIN_UNLOCK_DEPOSIT)}</dd>
            </div>
          </dl>
          <p className="mt-2 text-caption text-text-secondary">
            Wrong network (TRC-10, ERC-20) means the funds cannot be recovered. Copy-paste, do not retype.
          </p>
        </div>

        <ol className="mt-4 space-y-2">
          {[
            "Open Binance → Wallet → Withdraw → USDT.",
            "Select TRON (TRC-20) and paste the address above.",
            `Send at least ${money(MIN_UNLOCK_DEPOSIT)} and come back here.`,
            "Confirmations are matched automatically, then withdrawals unlock.",
          ].map((step, i) => (
            <li key={step} className="flex gap-2.5 text-caption text-text-secondary">
              <span className="grid size-5 shrink-0 place-items-center rounded-pill bg-surface-sunken text-[11px] font-semibold text-text-primary">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <Button className="mt-4 w-full" onClick={checkPayment} disabled={checking}>
          {checking ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Checking the blockchain
            </>
          ) : (
            "I've made the payment"
          )}
        </Button>

        {checkedAt && (
          <div className="mt-3 rounded-sm border border-border-subtle bg-feedback-danger-bg/60 p-3">
            <p className="flex items-center gap-2 text-caption font-medium text-feedback-danger-fg">
              <AlertTriangle className="size-4 shrink-0" /> Still pending — deposit not detected
            </p>
            <p className="mt-1 text-caption text-text-secondary">
              Checked {checks} time{checks === 1 ? "" : "s"} · last at{" "}
              {checkedAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} · elapsed{" "}
              <span className="nums">
                {mm}:{ss}
              </span>
            </p>
            <div className="mt-2">
              <div className="h-1 w-full overflow-hidden rounded-pill bg-surface-sunken">
                <div
                  className="h-full rounded-pill bg-action-marketing-bg transition-all duration-500"
                  style={{ width: `${Math.min((seconds / 1200) * 100, 96)}%` }}
                />
              </div>
              <p className="mt-1.5 text-caption text-text-secondary">
                Confirmations 0 / {REQUIRED_CONFIRMATIONS} — the balance stays locked until the transfer is matched.
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="mt-2 w-full"
              onClick={checkPayment}
              disabled={checking}
            >
              {checking ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
              Check again
            </Button>
          </div>
        )}
      </section>

      <section className="rounded-lg border border-border-subtle bg-surface-raised p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-pill bg-surface-sunken">
            <ShieldCheck className="size-4 text-text-secondary" />
          </span>
          <div>
            <h2 className="text-h2 font-semibold">Express unlock — skip the minimum</h2>
            <p className="mt-1 text-caption text-text-secondary">
              Don't want to deposit {money(MIN_UNLOCK_DEPOSIT)}? Pay a flat{" "}
              <strong className="text-text-primary">{money(EXPRESS_FEE)}</strong> verification fee and withdraw up to{" "}
              <span className="nums text-text-primary">{money(EXPRESS_UNLOCK_CAP)}</span> immediately. The rest stays
              available once the fee tier is upgraded.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-caption">
              <div className="rounded-sm bg-surface-sunken p-2.5">
                <p className="text-text-secondary">Fee</p>
                <p className="nums text-body">{money(EXPRESS_FEE)}</p>
              </div>
              <div className="rounded-sm bg-surface-sunken p-2.5">
                <p className="text-text-secondary">Unlocks</p>
                <p className="nums text-body">{money(EXPRESS_UNLOCK_CAP)}</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="mt-3 w-full"
              onClick={() =>
                toast.info("Express unlock selected", {
                  description: `Send ${money(EXPRESS_FEE)} USDT to the same address, then re-check.`,
                })
              }
            >
              Pay {money(EXPRESS_FEE)} instead
            </Button>
          </div>
        </div>
      </section>

      <p className={cn("rounded-sm bg-feedback-info-bg px-3 py-2.5 text-caption text-feedback-info-fg")}>
        Withdrawals are processed to the source of funds. First payout leaves within 24 hours of the deposit being
        matched.
      </p>
    </div>
  );
}
