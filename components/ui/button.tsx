import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-body font-medium transition-all duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 min-h-11",
  {
    variants: {
      variant: {
        primary: "bg-action-primary-bg text-action-primary-fg hover:bg-action-primary-bg-hover",
        marketing: "bg-action-marketing-bg text-action-marketing-fg hover:brightness-105",
        outline: "border border-border-subtle bg-transparent text-text-primary hover:bg-surface-raised",
        ghost: "text-text-secondary hover:bg-surface-raised hover:text-text-primary",
        subtle: "bg-surface-raised text-text-primary hover:bg-surface-sunken",
        danger: "bg-feedback-danger-bg text-feedback-danger-fg hover:brightness-110",
      },
      size: {
        sm: "h-9 min-h-9 px-3 text-caption",
        md: "px-4",
        lg: "px-6 text-h2 min-h-12",
        pill: "rounded-pill px-6",
        icon: "size-11 min-h-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";
export { buttonVariants };
