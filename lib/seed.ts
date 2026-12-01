export type AccountKind = "Micro" | "Pro" | "SyntX" | "Demo";

export type SubAccount = {
  id: string;
  kind: AccountKind;
  label: string;
  number: string;
  balance: number;
  currency: "USD";
  demo: boolean;
};

export type Transaction = {
  id: string;
  type: "deposit" | "withdrawal" | "trade";
  title: string;
  detail: string;
  amount: number;
  createdAt: string;
};

/**
 * Fixed seed. Arithmetic must total exactly 17643.00:
 * 4120.40 + 8640.60 + 3882.00 + 1000.00 = 17643.00
 */
export const SEED_ACCOUNTS: SubAccount[] = [
  { id: "acc_micro", kind: "Micro", label: "Micro", number: "MT5-4188207", balance: 4120.4, currency: "USD", demo: false },
  { id: "acc_pro", kind: "Pro", label: "Pro", number: "MT5-4188219", balance: 8640.6, currency: "USD", demo: false },
  { id: "acc_syntx", kind: "SyntX", label: "SyntX", number: "SX-90334", balance: 3882.0, currency: "USD", demo: false },
  { id: "acc_demo", kind: "Demo", label: "Demo", number: "MT5-D-77120", balance: 1000.0, currency: "USD", demo: true },
];

export const SEED_TOTAL = SEED_ACCOUNTS.reduce((sum, a) => sum + a.balance, 0); // 17643

const dayAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();

export const SEED_TRANSACTIONS: Transaction[] = [
  { id: "tx_1", type: "deposit", title: "Deposit", detail: "Visa •••• 4417", amount: 6500, createdAt: dayAgo(1) },
  { id: "tx_2", type: "trade", title: "XAU/USD", detail: "Buy 0.80 lots · closed", amount: 1204.15, createdAt: dayAgo(2) },
  { id: "tx_3", type: "trade", title: "NAS100", detail: "Sell 0.40 lots · closed", amount: -318.55, createdAt: dayAgo(3) },
  { id: "tx_4", type: "deposit", title: "Deposit", detail: "Bank wire", amount: 8500, createdAt: dayAgo(5) },
  { id: "tx_5", type: "trade", title: "EUR/USD", detail: "Buy 2.00 lots · closed", amount: 842.3, createdAt: dayAgo(6) },
  { id: "tx_6", type: "withdrawal", title: "Withdrawal", detail: "USDT (TRC-20)", amount: -1500, createdAt: dayAgo(9) },
];
