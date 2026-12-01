"use client";
import { useState } from "react";
import { DepositModal } from "@/components/app/deposit-modal";
import { TransactionList } from "@/components/app/transaction-list";
import { WalletCard } from "@/components/app/wallet-card";
import { Button } from "@/components/ui/button";

export default function WalletPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-h1 font-semibold tracking-tight">Wallet</h1>
          <p className="text-caption text-text-secondary">Deposits, withdrawals and transfers.</p>
        </div>
        <Button size="sm" onClick={() => setOpen(true)}>Deposit</Button>
      </div>

      <WalletCard />
      <TransactionList />
      <DepositModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
