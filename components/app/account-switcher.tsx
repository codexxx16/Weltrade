"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSessionStore } from "@/store/session";

export function AccountSwitcher() {
  const accounts = useSessionStore((s) => s.accounts);
  const activeId = useSessionStore((s) => s.activeAccountId);
  const setActive = useSessionStore((s) => s.setActiveAccount);

  return (
    <Tabs value={activeId} onValueChange={setActive}>
      <TabsList aria-label="Sub-accounts">
        {accounts.map((a) => (
          <TabsTrigger key={a.id} value={a.id}>
            {a.label}
            {a.demo && <span className="ml-1.5 rounded-pill bg-surface-raised px-1.5 text-[10px] text-text-secondary">DEMO</span>}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
