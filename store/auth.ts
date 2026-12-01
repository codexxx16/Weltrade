"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type PendingAuth = {
  email: string;
  password: string;
  flow: "login" | "register";
};

type AuthState = {
  pending: PendingAuth | null;
  startPending: (p: PendingAuth) => void;
  clearPending: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      pending: null,
      startPending: (pending) => set({ pending }),
      clearPending: () => set({ pending: null }),
    }),
    {
      name: "wt.pending",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
