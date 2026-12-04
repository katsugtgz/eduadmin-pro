import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold ring-offset-background transition-[border-radius,background-color,border-color,color,box-shadow,transform,filter] duration-200 ease-[var(--spring-spatial-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:opacity-45 aria-disabled:shadow-none aria-busy:pointer-events-none aria-busy:opacity-75 disabled:aria-busy:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-warm hover:brightness-105 active:rounded-[14px] active:scale-[0.98]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-warm hover:brightness-105 active:rounded-[14px] active:scale-[0.98]",
        outline:
          "border border-outline bg-surface-elevated text-on-surface hover:border-primary/65 hover:bg-secondary-container/70 hover:text-on-secondary-container active:rounded-[14px] active:scale-[0.98]",
        secondary:
          "bg-secondary-container text-on-secondary-container hover:brightness-95 dark:hover:brightness-110 active:rounded-[14px] active:scale-[0.98]",
        ghost:
          "text-on-surface hover:bg-on-surface/[0.08] active:rounded-[14px] active:scale-[0.98]",
        link: "rounded-md text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-11 px-4 text-xs sm:text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    compoundVariants: [
      // Mobile-first A11Y: every interactive variant gets a 44x44 CSS-pixel
      // tap target (WCAG 2.5.8 AAA). `link` is exempt because it renders inline.
      {
        variant: ["default", "destructive", "outline", "secondary", "ghost"],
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
