import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Badge variants — Material 3 Expressive tonal pill containers.
 * Every status variant pairs its tonal container fill with its calibrated
 * `on-*-container` foreground so contrast holds across all Material You seeds
 * in both light and dark mode.
 *
 * Convention for Peserta Didik status:
 *   aktif → success · pindah → warning · keluar → destructive ·
 *   lulus → accent (tertiary container). Unknown → secondary.
 */
export const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-normal transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary-container text-on-primary-container",
        secondary:
          "border-transparent bg-secondary-container text-on-secondary-container",
        destructive:
          "border-transparent bg-error-container text-on-error-container",
        outline:
          "border-outline-variant bg-surface-elevated/85 text-on-surface-variant",
        success:
          "border-transparent bg-success-container text-on-success-container",
        warning:
          "border-transparent bg-warning-container text-on-warning-container",
        accent:
          "border-transparent bg-tertiary-container text-on-tertiary-container",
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

/** Material 3 Expressive tonal pill badge. */
export function Badge({ className, variant, ref, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant }), className)}
      ref={ref}
      {...props}
    />
  );
}
