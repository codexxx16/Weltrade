"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import { DepositModal } from "@/components/app/deposit-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const LEADERS = [
  { name: "M. Okafor", country: "NG", gain: 84.2, dd: 11.4, followers: 1284, risk: 3 },
  { name: "L. Bauer", country: "DE", gain: 41.9, dd: 6.1, followers: 902, risk: 2 },
  { name: "S. Haddad", country: "AE", gain: 127.6, dd: 19.8, followers: 2310, risk: 4 },
  { name: "R. Tanaka", country: "JP", gain: 22.4, dd: 3.2, followers: 517, risk: 1 },
];

export default function CopyTradingPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div>
        <h1 className="text-h1 font-semibold tracking-tight">Copy trading</h1>
        <p className="text-caption text-text-secondary">
          Verified track records only. Minimum allocation $50, stop any copy instantly.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-surface-raised">
        <table className="w-full min-w-[600px] text-caption">
          <thead>
            <tr className="border-b border-border-subtle text-left text-text-secondary">
              {["Trader", "Gain", "Max DD", "Followers", "Risk", ""].map((h) => (
                <th key={h} scope="col" className="px-3 py-2.5 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {LEADERS.map((l) => (
              <tr key={l.name}>
                <td className="px-3 py-3">
                  <span className="font-medium">{l.name}</span>{" "}
                  <span className="text-text-secondary">{l.country}</span>
                </td>
                <td className="nums px-3 py-3 text-feedback-info-fg">+{l.gain.toFixed(1)}%</td>
                <td className="nums px-3 py-3">{l.dd.toFixed(1)}%</td>
                <td className="nums px-3 py-3">{l.followers.toLocaleString()}</td>
                <td className="px-3 py-3">
                  <span className="flex gap-0.5" aria-label={`Risk ${l.risk} of 5`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={`size-3 ${i < l.risk ? "fill-action-marketing-bg text-action-marketing-bg" : "text-border-subtle"}`} />
                    ))}
                  </span>
                </td>
                <td className="px-3 py-3 text-right">
                  <Button size="sm" onClick={() => setOpen(true)}>Copy</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="rounded-sm bg-feedback-info-bg px-3 py-2.5 text-caption text-feedback-info-fg">
        <Badge tone="success" className="mr-2">Note</Badge>
        Past leader performance does not guarantee identical results on your account.
      </p>

      <DepositModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
