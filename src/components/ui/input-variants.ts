import { cva, type VariantProps } from "class-variance-authority";

/**
 * Shared input/select/textarea variants following AstryX control rhythm and
 * Modern Web Guidance (`h-11` >= 44px tap target, `text-base` 16px floor to
 * prevent iOS auto-zoom, `--border-control` >= 3:1 edge contrast, and non-
 * transitioned focus ring for instant keyboard clarity).
 */
export const inputVariants = cva(
  "min-h-11 w-full rounded-[var(--radius-element)] border border-border-control bg-card px-3.5 py-2 text-base text-foreground ring-offset-background transition-[border-color,background-color] duration-150 placeholder:text-muted-foreground/82 dark:placeholder:text-muted-foreground/88 hover:border-foreground/60 disabled:hover:border-border-control focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-background/90"
);

export const selectVariants = cva(
  "select-chevron min-h-11 w-full truncate appearance-none rounded-[var(--radius-element)] border border-border-control bg-card py-2 pl-3.5 pr-10 text-base text-foreground data-[placeholder=true]:text-muted-foreground/82 dark:data-[placeholder=true]:text-muted-foreground/88 ring-offset-background transition-[border-color,background-color] duration-150 hover:border-foreground/60 disabled:hover:border-border-control focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-background/90"
);

export const textareaVariants = cva(
  "min-h-[5.5rem] w-full rounded-[var(--radius-element)] border border-border-control bg-card px-3.5 py-2.5 text-base leading-relaxed text-foreground ring-offset-background transition-[border-color,background-color] duration-150 placeholder:text-muted-foreground/82 dark:placeholder:text-muted-foreground/88 hover:border-foreground/60 disabled:hover:border-border-control focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-background/90"
);

export const REQUIRED_FIELD_BADGE_CLASS =
  "inline-flex items-center rounded-[var(--radius-inner)] border border-border-emphasized bg-muted/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-tight text-foreground dark:bg-white/[0.08]";

export const OPTIONAL_FIELD_BADGE_CLASS =
  "inline-flex items-center rounded-[var(--radius-inner)] border border-border-emphasized/75 bg-muted/55 px-1.5 py-0.5 font-mono text-[10px] font-medium leading-tight text-foreground/75 dark:border-white/20 dark:bg-white/[0.06] dark:text-foreground/80";

export const MONO_CODE_INPUT_CLASS =
  "font-mono text-base font-medium tracking-[0.025em] tabular-nums sm:text-sm";

export type InputVariantProps = VariantProps<typeof inputVariants>;
