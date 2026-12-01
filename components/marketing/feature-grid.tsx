import { BarChart3, BookOpen, Clock3, Coins, Cpu, Headphones } from "lucide-react";

const FEATURES = [
  { icon: Coins, title: "From $5 to start", body: "Fund with a card, Skrill, USDT or bank wire. No minimum on Micro accounts." },
  { icon: Cpu, title: "Execution in 40ms", body: "Our bridge routes to 22 liquidity providers and fills at the top of book." },
  { icon: BarChart3, title: "1,000+ instruments", body: "FX majors and exotics, indices, energies, metals and 40 crypto pairs." },
  { icon: Clock3, title: "24/5 coverage", body: "Trade Sunday open through Friday close across all sessions, including Asia." },
  { icon: Headphones, title: "Support in 3 minutes", body: "Live chat, WhatsApp and phone in 14 languages, day and night." },
  { icon: BookOpen, title: "Learn as you go", body: "Free structured course, weekly webinars and a 30-day demo on request." },
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="max-w-xl text-h1 font-semibold tracking-tight">Built for traders who check the details</h2>
      <p className="mt-2 max-w-xl text-body text-text-secondary">
        No padded spreads, no fine print in the pricing table. Everything below is available on every account type.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <li key={title} className="rounded-md border border-border-subtle bg-surface-raised p-4">
            <Icon className="size-5 text-action-primary-bg" aria-hidden />
            <h3 className="mt-3 text-h2 font-medium">{title}</h3>
            <p className="mt-1 text-caption leading-relaxed text-text-secondary">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
