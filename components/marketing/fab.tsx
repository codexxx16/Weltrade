"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SupportFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="w-72 animate-in-up rounded-md border border-border-subtle bg-surface-raised p-4 shadow-2xl">
          <p className="text-body font-medium">Chat with an account manager</p>
          <p className="mt-1 text-caption text-text-secondary">
            Median first reply today: 2m 41s. Open 24/5.
          </p>
          <Button asChild className="mt-3 w-full" size="sm">
            <Link href="/contact">Start chat</Link>
          </Button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close support" : "Open support chat"}
        className="grid size-14 place-items-center rounded-pill bg-action-primary-bg text-action-primary-fg shadow-xl transition-transform hover:scale-105"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  );
}
