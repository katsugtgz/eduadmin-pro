import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-element)] text-sm font-medium ring-offset-background transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:border-border disabled:bg-muted/70 disabled:text-muted-foreground/85 disabled:opacity-100 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:border-border aria-disabled:bg-muted/70 aria-disabled:text-muted-foreground/85 aria-disabled:opacity-100 aria-disabled:shadow-none dark:disabled:border-white/[0.18] dark:disabled:bg-white/[0.06] dark:disabled:text-white/65 dark:aria-disabled:border-white/[0.18] dark:aria-disabled:bg-white/[0.06] dark:aria-disabled:text-white/65 aria-busy:pointer-events-none aria-busy:opacity-75 disabled:aria-busy:opacity-55 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-warm hover:bg-primary/90 active:scale-[0.985] disabled:border aria-disabled:border dark:shadow-none",
        destructive:
          "bg-destructive text-destructive-foreground shadow-warm hover:bg-destructive/90 active:scale-[0.985] disabled:border aria-disabled:border dark:shadow-none",
        "destructive-outline":
          "border border-destructive/30 bg-transparent text-on-destructive-muted [&_svg]:text-current hover:border-destructive/65 hover:bg-destructive-muted hover:text-on-destructive-muted focus-visible:border-destructive/65 focus-visible:bg-destructive-muted focus-visible:text-on-destructive-muted active:bg-overlay-pressed active:scale-[0.985] dark:border-red-400/30 dark:text-red-300 dark:hover:border-red-400/60 dark:hover:bg-red-500/15 dark:hover:text-red-200 dark:focus-visible:border-red-400/60 dark:focus-visible:bg-red-500/15 dark:focus-visible:text-red-200",
        outline:
          "border border-border-emphasized bg-card text-foreground hover:border-foreground/55 hover:bg-overlay-hover active:bg-overlay-pressed active:scale-[0.985] disabled:bg-muted/70 aria-disabled:bg-muted/70 dark:disabled:bg-white/[0.04] dark:aria-disabled:bg-white/[0.04]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.985]",
        ghost:
          "text-foreground hover:bg-overlay-hover active:bg-overlay-pressed active:scale-[0.985]",
        link: "text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-9 rounded-[var(--radius-element)] px-3",
        lg: "h-12 rounded-[var(--radius-element)] px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    compoundVariants: [
      {
        variant: [
          "default",
          "destructive",
          "destructive-outline",
          "outline",
          "secondary",
          "ghost",
        ],
        className: "min-h-11 min-w-11",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
