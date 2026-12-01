"use client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const PROVIDERS = ["Google", "Apple", "Facebook"] as const;

export function OAuthButtons() {
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border-subtle" />
        <span className="text-caption text-text-secondary">or continue with</span>
        <span className="h-px flex-1 bg-border-subtle" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {PROVIDERS.map((p) => (
          <Button
            key={p}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => toast.info(`${p} sign-in`, { description: "Demo build — email sign-in is active." })}
          >
            {p}
          </Button>
        ))}
      </div>
    </div>
  );
}
