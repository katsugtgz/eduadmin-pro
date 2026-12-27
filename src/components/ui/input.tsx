import * as React from "react";

import { cn } from "@/lib/utils";
import { inputVariants, type InputVariantProps } from "./input-variants";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    InputVariantProps {
  ref?: React.Ref<HTMLInputElement>;
}

/** Text input primitive (`min-h-11`, `16px` floor). Forwards native `<input>` props. */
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
