"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function OrderTicket({ symbol }: { symbol: string }) {
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [lots, setLots] = useState("0.10");
  const [tp, setTp] = useState("");
  const [sl, setSl] = useState("");

  return (
    <form
      className="rounded-lg border border-border-subtle bg-surface-raised p-4"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success(`${side === "buy" ? "Buy" : "Sell"} ${lots} lots ${symbol}`, {
          description: "Demo order filled at market.",
        });
      }}
    >
      <h2 className="text-h2 font-medium">New order</h2>
      <p className="text-caption text-text-secondary">{symbol} · Market execution</p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {(["buy", "sell"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSide(s)}
            aria-pressed={side === s}
            className={cn(
              "min-h-11 rounded-sm border text-body font-medium capitalize transition-colors",
              side === s
                ? s === "buy"
                  ? "border-action-primary-bg bg-action-primary-bg text-action-primary-fg"
                  : "border-feedback-danger-fg bg-feedback-danger-bg text-feedback-danger-fg"
                : "border-border-subtle text-text-secondary",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-3">
        <div>
          <Label htmlFor="lots">Volume (lots)</Label>
          <Input id="lots" inputMode="decimal" value={lots} onChange={(e) => setLots(e.target.value)} className="nums mt-1.5" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="tp">Take profit</Label>
            <Input id="tp" inputMode="decimal" placeholder="—" value={tp} onChange={(e) => setTp(e.target.value)} className="nums mt-1.5" />
          </div>
          <div>
            <Label htmlFor="sl">Stop loss</Label>
            <Input id="sl" inputMode="decimal" placeholder="—" value={sl} onChange={(e) => setSl(e.target.value)} className="nums mt-1.5" />
          </div>
        </div>
      </div>

      <Button type="submit" className="mt-3 w-full">
        Place {side} order
      </Button>
    </form>
  );
}
