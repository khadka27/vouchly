import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary-tint text-primary dark:text-indigo-300",
        success: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
        warning: "bg-amber-400/15 text-amber-800 dark:text-amber-300",
        danger: "bg-rose-500/12 text-rose-700 dark:text-rose-300",
        outline: "border border-border text-muted",
        gradient: "gradient-primary text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
