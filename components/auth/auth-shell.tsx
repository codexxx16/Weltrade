import Link from "next/link";
import { ReferralBar } from "@/components/promo/referral-bar";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-wallet p-10 lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="flex items-center gap-2 text-text-primary">
          <span className="grid size-8 place-items-center rounded-[10px] bg-action-primary-bg text-[15px] font-bold">W</span>
          <span className="text-h2 font-semibold">Weltrade</span>
        </Link>
        <div>
          <p className="max-w-sm text-display font-semibold leading-tight">
            One login. Ten accounts. Every market you asked for.
          </p>
          <p className="mt-3 max-w-sm text-body text-text-primary/75">
            Spreads from 0.0 pips, 40ms median fill, and a desk that picks up in under three minutes.
          </p>
        </div>
        <p className="text-caption text-text-primary/60">
          CFDs carry a high risk of rapid loss. 74–89% of retail accounts lose money.
        </p>
      </aside>

      <main className="flex flex-col">
        <ReferralBar dismissible />
        <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-sm">
            <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
              <span className="grid size-8 place-items-center rounded-[10px] bg-action-primary-bg text-[15px] font-bold text-action-primary-fg">W</span>
              <span className="text-h2 font-semibold">Weltrade</span>
            </Link>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
