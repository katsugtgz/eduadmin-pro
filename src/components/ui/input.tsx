import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Shared input field styling following AstryX control rhythm (`h-11` = 44px
 * tap target, `--border-control` >= 3:1 edge contrast, crisp focus ring).
 */
export const inputVariants = cva(
  "h-11 rounded-[var(--radius-element)] border border-border-control bg-card px-3 text-sm text-foreground ring-offset-background transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground hover:border-foreground/60 disabled:hover:border-border-control focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50"
);

export type InputVariantProps = VariantProps<typeof inputVariants>;

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    InputVariantProps {
  ref?: React.Ref<HTMLInputElement>;
}

/** Text input primitive. Forwards all native `<input>` props. */
export function Input({ className, type, ref, ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(inputVariants(), className)}
      ref={ref}
      {...props}
    />
  );
}
