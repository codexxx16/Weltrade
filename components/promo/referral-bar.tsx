"use client";
import { Gift } from "lucide-react";
import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ReferralBar({ dismissible = false }: { dismissible?: boolean }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className={cn("bg-action-marketing-bg text-action-marketing-fg")} role="region" aria-label="Referral offer">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 sm:px-6">
        <Gift className="size-4 shrink-0" aria-hidden />
        <p className="text-caption font-medium leading-snug">
          You were invited: log in and get <strong>$500</strong> credited to your account.
          <span className="ml-1 hidden font-semibold sm:inline">Offer expires soon.</span>
        </p>
        {dismissible && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Dismiss offer"
            className="ml-auto grid size-7 shrink-0 place-items-center rounded-pill hover:bg-action-marketing-fg/10"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
