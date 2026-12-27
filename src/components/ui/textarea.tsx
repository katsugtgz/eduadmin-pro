import * as React from "react";

import { cn } from "@/lib/utils";
import { textareaVariants } from "./input-variants";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: React.Ref<HTMLTextAreaElement>;
}

/** Accessible `<textarea>` primitive aligned to AstryX `16px` font floor & crisp control edge. */
export function Textarea({ className, ref, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(textareaVariants(), className)}
      ref={ref}
      {...props}
    />
  );
}
