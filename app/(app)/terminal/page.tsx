import { Blotter } from "@/components/app/blotter";
import { OrderTicket } from "@/components/app/order-ticket";
import { PriceChart } from "@/components/app/price-chart";

export default function TerminalPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-h1 font-semibold tracking-tight">Terminal</h1>
          <p className="text-caption text-text-secondary">EUR/USD · M15 · market execution</p>
        </div>
        <p className="nums text-h2 font-semibold">1.08421 <span className="text-caption text-feedback-info-fg">+0.14%</span></p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <section className="rounded-lg border border-border-subtle bg-surface-raised p-2">
          <PriceChart />
        </section>
        <OrderTicket symbol="EUR/USD" />
      </div>

      <Blotter />
    </div>
  );
}
