import type { Metadata } from "next";

export const metadata: Metadata = { title: "About us" };

const STATS = [
  ["2006", "Founded"],
  ["40+", "Countries served"],
  ["184k", "Funded traders"],
  ["22", "Liquidity providers"],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-display font-semibold tracking-tight">Eighteen years of quoting, not marketing</h1>
      <p className="mt-4 text-body leading-relaxed text-text-secondary">
        Weltrade started in 2006 as a three-desk operation serving clients who wanted direct market access without
        a private-bank relationship. We still run our own bridge, still publish execution statistics monthly, and
        still let every client see the same depth of book our dealers see.
      </p>
      <p className="mt-4 text-body leading-relaxed text-text-secondary">
        Today we hold licences across six jurisdictions, settle in nine currencies and clear through 22 liquidity
        providers. Growth has not changed the model: revenue comes from spread and commission, never from the
        other side of your trade.
      </p>
      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATS.map(([value, label]) => (
          <div key={label} className="rounded-md border border-border-subtle bg-surface-raised p-4">
            <dt className="text-caption text-text-secondary">{label}</dt>
            <dd className="nums text-h1 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
