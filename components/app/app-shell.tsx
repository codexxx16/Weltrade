"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowDownToLine, BarChart3, ChevronRight, LayoutDashboard, LogOut, Menu, Settings, Users, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, cn } from "@/lib/utils";
import { clearSessionCookie } from "@/lib/session";
import { useSessionStore } from "@/store/session";
import { Skeleton } from "@/components/ui/skeleton";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/terminal", label: "Terminal", icon: BarChart3 },
  { href: "/copy-trading", label: "Copy trading", icon: Users },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/withdraw", label: "Withdraw", icon: ArrowDownToLine },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const email = useSessionStore((s) => s.email);
  const displayName = useSessionStore((s) => s.displayName);
  const accounts = useSessionStore((s) => s.accounts);
  const logout = useSessionStore((s) => s.logout);
  const total = accounts.reduce((s, a) => s + a.balance, 0);

  useEffect(() => {
    const unsub = useSessionStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useSessionStore.persist.hasHydrated());
    return unsub;
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (hydrated && !email) router.replace("/login");
  }, [hydrated, email, router]);

  async function handleLogout() {
    logout();
    await clearSessionCookie();
    router.replace("/login");
  }

  if (!hydrated) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <Skeleton className="h-24 w-64" />
      </div>
    );
  }

  if (!email) return null;

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_1fr]">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border-subtle bg-surface-sunken transition-transform duration-200 lg:static lg:w-auto lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Sidebar"
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-[10px] bg-action-primary-bg text-[15px] font-bold text-action-primary-fg">W</span>
            <span className="text-h2 font-semibold">Weltrade</span>
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center lg:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>

        <nav className="space-y-1 px-2">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-sm px-3 text-body transition-colors",
                  active ? "bg-surface-raised text-text-primary" : "text-text-secondary hover:bg-surface-raised hover:text-text-primary",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
                {active && <ChevronRight className="ml-auto size-4" aria-hidden />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 p-3">
          <div className="rounded-md border border-border-subtle bg-surface-raised p-3">
            <p className="text-caption text-text-secondary">Total balance</p>
            <p className="nums text-h2 font-semibold">{money(total)}</p>
            <Button asChild size="sm" className="mt-2 w-full">
              <Link href="/wallet">Deposit</Link>
            </Button>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-body text-text-secondary hover:bg-surface-raised hover:text-text-primary"
          >
            <LogOut className="size-4" aria-hidden /> Log out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border-subtle bg-surface-base/90 px-4 backdrop-blur">
          <button type="button" onClick={() => setOpen(true)} className="grid size-11 place-items-center lg:hidden" aria-label="Open menu">
            <Menu className="size-5" />
          </button>

          <div className="min-w-0">
            <p className="truncate text-caption text-text-secondary">Signed in as</p>
            <p className="truncate text-body font-medium">{displayName || email}</p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden text-right sm:block">
              <p className="text-caption text-text-secondary">Total balance</p>
              <p className="nums text-body font-semibold">{money(total)}</p>
            </div>
            <Button asChild size="sm" className="rounded-pill">
              <Link href="/wallet">Deposit</Link>
            </Button>
            <span className="grid size-9 shrink-0 place-items-center rounded-pill bg-surface-raised text-caption font-semibold uppercase">
              {(displayName || email).slice(0, 2)}
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 sm:px-6">{children}</main>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 bg-surface-base/70 lg:hidden" onClick={() => setOpen(false)} aria-hidden />
      )}
    </div>
  );
}
