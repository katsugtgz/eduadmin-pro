import * as React from "react";

import { cn } from "@/lib/utils";
import { badgeVariants, type BadgeVariantProps } from "./badge-variants";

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
