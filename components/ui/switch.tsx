"use client";
import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 items-center rounded-pill border border-border-subtle bg-surface-sunken transition-colors data-[state=checked]:border-action-primary-bg data-[state=checked]:bg-action-primary-bg",
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb className="block size-4.5 translate-x-1 rounded-pill bg-text-primary transition-transform data-[state=checked]:translate-x-5.5" />
  </SwitchPrimitive.Root>
));
Switch.displayName = "Switch";
