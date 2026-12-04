import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-element)] text-sm font-medium ring-offset-background transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:opacity-45 aria-disabled:shadow-none aria-busy:pointer-events-none aria-busy:opacity-75 disabled:aria-busy:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-warm hover:bg-primary/90 active:scale-[0.985]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-warm hover:bg-destructive/90 active:scale-[0.985]",
        outline:
          "border border-border-control bg-card text-foreground hover:border-foreground/60 hover:bg-overlay-hover active:bg-overlay-pressed active:scale-[0.985]",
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
