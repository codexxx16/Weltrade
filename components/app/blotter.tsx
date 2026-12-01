"use client";
import { money } from "@/lib/utils";

const ROWS = [
  { id: "88121", symbol: "EUR/USD", side: "Buy", lots: 0.2, open: 1.0812, pnl: 41.8 },
  { id: "88134", symbol: "XAU/USD", side: "Sell", lots: 0.05, open: 2351.4, pnl: -18.35 },
  { id: "88157", symbol: "BTC/USD", side: "Buy", lots: 0.01, open: 67010, pnl: 27.55 },
];

export function Blotter() {
  return (
    <section className="rounded-lg border border-border-subtle bg-surface-raised">
      <h2 className="border-b border-border-subtle p-3 text-h2 font-medium">Open positions</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-caption">
          <thead>
            <tr className="border-b border-border-subtle text-left text-text-secondary">
              {["Ticket", "Symbol", "Side", "Lots", "Open", "P&L"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {ROWS.map((r) => (
              <tr key={r.id}>
                <td className="nums px-3 py-2.5 text-text-secondary">{r.id}</td>
                <td className="px-3 py-2.5">{r.symbol}</td>
                <td className="px-3 py-2.5">{r.side}</td>
                <td className="nums px-3 py-2.5">{r.lots.toFixed(2)}</td>
                <td className="nums px-3 py-2.5">{r.open}</td>
                <td className={`nums px-3 py-2.5 ${r.pnl >= 0 ? "text-feedback-info-fg" : "text-feedback-danger-fg"}`}>
                  {money(r.pnl, { sign: true })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
