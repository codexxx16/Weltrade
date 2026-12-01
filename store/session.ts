"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SEED_ACCOUNTS, SEED_TOTAL, SEED_TRANSACTIONS, type SubAccount, type Transaction } from "@/lib/seed";

type SessionState = {
  email: string | null;
  displayName: string;
  confirmed: boolean;
  accounts: SubAccount[];
  transactions: Transaction[];
  activeAccountId: string;
  hydrate: (input: { email: string; displayName?: string; confirmed: boolean }) => void;
  setActiveAccount: (id: string) => void;
  totalBalance: () => number;
  activeAccount: () => SubAccount | undefined;
  logout: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      email: null,
      displayName: "",
      confirmed: false,
      accounts: [],
      transactions: [],
      activeAccountId: "",
      hydrate: ({ email, displayName, confirmed }) =>
        set({
          email,
          displayName: displayName ?? email.split("@")[0] ?? "Trader",
          confirmed,
          accounts: SEED_ACCOUNTS.map((a) => ({ ...a })),
          transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
          activeAccountId: SEED_ACCOUNTS[0]?.id ?? "",
        }),
      setActiveAccount: (activeAccountId) => set({ activeAccountId }),
      totalBalance: () => get().accounts.reduce((s, a) => s + a.balance, 0) || SEED_TOTAL,
      activeAccount: () => get().accounts.find((a) => a.id === get().activeAccountId),
      logout: () =>
        set({ email: null, displayName: "", confirmed: false, accounts: [], transactions: [], activeAccountId: "" }),
    }),
    { name: "wt.session", storage: createJSONStorage(() => localStorage) },
  ),
);
