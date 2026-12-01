import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-caption font-medium nums",
  {
    variants: {
      tone: {
        neutral: "bg-surface-raised text-text-secondary",
        success: "bg-feedback-info-bg text-feedback-info-fg",
        danger: "bg-feedback-danger-bg text-feedback-danger-fg",
        marketing: "bg-action-marketing-bg text-action-marketing-fg",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export function Badge({
  className,
  tone,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
