import * as React from "react";

/**
 * PageReveal — SSR-visible staggered entrance wrapper for page sections.
 * Uses CSS `@keyframes t-rise-in` under `prefers-reduced-motion: no-preference`
 * so initial paint never stalls at `opacity: 0` during SSR or Lighthouse LCP.
 */
export type PageRevealProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  "className"
> & {
  children?: React.ReactNode;
  /** 1-6; staggers entrance delay */
  delay?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Element type to render (default div) */
  as?: React.ElementType;
  className?: string;
};

export function PageReveal({
  children,
  delay = 1,
  as: Comp = "div",
  className,
  ...rest
}: PageRevealProps) {
  const delayClass = delay > 1 ? ` t-rise--${delay}` : "";
  return (
    <Comp
      className={`min-w-0 t-rise is-shown${delayClass}${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
    </Comp>
  );
}
