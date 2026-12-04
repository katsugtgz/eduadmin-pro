import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Shared input field styling aligned with Material 3 Expressive:
 * high-readability `surface-elevated` container, clean outline contrast,
 * 14px expressive corner radius, and 48px/44px accessible tap height.
 */
export const inputVariants = cva(
  "h-11 rounded-[14px] border border-outline-variant bg-surface-elevated px-3.5 text-sm text-on-surface ring-offset-background transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-on-surface-variant/75 hover:border-outline focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50"
);

export type InputVariantProps = VariantProps<typeof inputVariants>;

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    InputVariantProps {
  ref?: React.Ref<HTMLInputElement>;
}

/** shadcn-style text input. Forwards all native `<input>` props. */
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
