import * as React from "react";

import { cn } from "@/lib/utils";
import { selectVariants } from "./input-variants";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  ref?: React.Ref<HTMLSelectElement>;
}

/** Accessible native `<select>` primitive aligned to AstryX `16px` / `44px` control geometry. */
export function Select({ className, children, ref, ...props }: SelectProps) {
  return (
    <select className={cn(selectVariants(), className)} ref={ref} {...props}>
      {children}
    </select>
  );
}
