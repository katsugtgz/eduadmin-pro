import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Badge variants following AstryX INV11 paired semantic roles plus the 4
 * canonical Transit Map line families (`line-ops`, `line-academic`,
 * `line-docs`, `line-gov`).
 */
export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary:
          "border-border bg-secondary text-secondary-foreground",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        "destructive-muted":
          "border-destructive/25 bg-destructive-muted text-on-destructive-muted",
        outline: "border-border-emphasized text-foreground",
        success: "border-transparent bg-success text-success-foreground",
        "success-muted":
          "border-success/25 bg-success-muted text-on-success-muted",
        warning: "border-transparent bg-warning text-warning-foreground",
        "warning-muted":
          "border-warning/30 bg-warning-muted text-on-warning-muted",
        info: "border-transparent bg-info text-info-foreground",
        "info-muted": "border-info/25 bg-info-muted text-on-info-muted",
        accent: "border-transparent bg-accent text-accent-foreground",
        "line-ops":
          "border-line-ops-border bg-line-ops-muted text-line-ops-fg",
        "line-academic":
          "border-line-academic-border bg-line-academic-muted text-line-academic-fg",
        "line-docs":
          "border-line-docs-border bg-line-docs-muted text-line-docs-fg",
        "line-gov":
          "border-line-gov-border bg-line-gov-muted text-line-gov-fg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    BadgeVariantProps {
  ref?: React.Ref<HTMLSpanElement>;
}

/** AstryX-styled badge pill. Renders a `<span>`; set `variant` for semantics. */
export function Badge({ className, variant, ref, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant }), className)}
      ref={ref}
      {...props}
    />
  );
}
