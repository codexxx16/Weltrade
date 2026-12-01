import type { Metadata } from "next";
import { WithdrawGate } from "@/components/app/withdraw-gate";

export const metadata: Metadata = { title: "Withdraw funds" };

export default function WithdrawPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div>
        <h1 className="text-h1 font-semibold tracking-tight">Withdraw funds</h1>
        <p className="text-caption text-text-secondary">
          Bank, card or crypto. Reviewed in under 24 hours once your account is funded.
        </p>
      </div>
      <WithdrawGate />
    </div>
  );
}
