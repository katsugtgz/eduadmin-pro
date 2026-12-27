import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useId } from "react";

import { PageReveal } from "@/components/motion";
import { cn } from "@/lib/utils";
import { StationJumpNav, type JumpLinkItem } from "./station-jump-nav";
import { LinePill } from "./transit-line";
import { TRANSIT_LINES, type TransitLineId } from "./transit-line-meta";

export type { JumpLinkItem };

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

function StationBreadcrumbs({
  line,
  code,
  stationLabel,
  breadcrumbs,
}: {
  line: TransitLineId;
  code: string;
  stationLabel: string;
  breadcrumbs: readonly BreadcrumbItem[];
}) {
  if (breadcrumbs.length === 0) {
    return <LinePill line={line} code={`${code} · ${stationLabel}`} />;
  }

  return (
    <nav
      aria-label="Jejak navigasi"
      className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs font-medium text-muted-foreground"
    >
      {breadcrumbs.map((crumb, idx) => (
        <span
          key={`${crumb.label}:${crumb.href ?? "static"}`}
          className="inline-flex items-center gap-1 whitespace-nowrap"
        >
          {idx > 0 ? (
            <ChevronRight
              className="size-3.5 shrink-0 opacity-60"
              aria-hidden="true"
            />
          ) : null}
          {crumb.href ? (
            <Link
              href={crumb.href}
              className="inline-flex min-h-7 items-center rounded-[var(--radius-inner)] px-1.5 py-0.5 text-muted-foreground transition-colors hover:bg-overlay-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {crumb.label}
            </Link>
          ) : (
            <span className="px-1 text-foreground">{crumb.label}</span>
          )}
        </span>
      ))}
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <ChevronRight
          className="size-3.5 shrink-0 opacity-60"
          aria-hidden="true"
        />
        <LinePill line={line} code={`${code} · ${stationLabel}`} />
      </span>
    </nav>
  );
}

/**
 * StationPageHeader — AstryX × Transit Map unified header for all dashboard
 * station modules. Eliminates legacy grain/glow/ghost-number boilerplate and
 * establishes consistent hierarchy, line color coding, and breadcrumb nav.
 */
export function StationPageHeader({
  line,
  code,
  stationLabel,
  title,
  description,
  breadcrumbs = [{ label: "Dashboard", href: "/dashboard" }],
  badges,
  jumpLinks,
  actions,
  aside,
  className,
}: {
  line: TransitLineId;
  code: string;
  stationLabel: string;
  title: string;
  description?: React.ReactNode;
  breadcrumbs?: readonly BreadcrumbItem[];
  badges?: React.ReactNode;
  jumpLinks?: readonly JumpLinkItem[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  const meta = TRANSIT_LINES[line];
  const patternId = `station-grid-${useId().replaceAll(":", "")}`;

  return (
    <PageReveal
      as="header"
      className={cn(
        "relative isolate overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm",
        className
      )}
    >
      <div className="px-3.5 pt-2 sm:px-5 sm:pt-2">
        <div
          aria-hidden="true"
          className={cn("h-1 w-full rounded-full opacity-90", meta.barClass)}
        />
      </div>

      {/* Subtle architectural coordinate grid confined to the right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 md:block"
        style={{
          maskImage: "linear-gradient(to left, black 25%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to left, black 25%, transparent 100%)",
        }}
      >
        <svg
          className="size-full text-foreground/[0.03]"
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          fill="none"
        >
          <defs>
            <pattern
              id={patternId}
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 20 H40 M20 0 V40"
                stroke="currentColor"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      <div className="relative flex flex-col gap-1.5 px-3.5 py-2 sm:gap-1.5 sm:px-5 sm:py-2">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <StationBreadcrumbs
            line={line}
            code={code}
            stationLabel={stationLabel}
            breadcrumbs={breadcrumbs}
          />
          {badges ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {badges}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <h1 className="font-display text-lg tracking-tight text-foreground sm:text-2xl sm:leading-tight">
              {title}
            </h1>
            {description ? (
              <p
                className={cn(
                  "text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-snug",
                  actions || aside ? "max-w-3xl" : "max-w-4xl"
                )}
              >
                {description}
              </p>
            ) : null}
          </div>

          {actions || aside ? (
            <div className="hidden shrink-0 flex-wrap items-center gap-2 sm:flex">
              {aside}
              {actions}
            </div>
          ) : null}
        </div>

        {aside ? (
          <div className="flex flex-wrap items-center gap-2 sm:hidden">{aside}</div>
        ) : null}

        {actions ? (
          <div className="flex flex-wrap items-center gap-2 pt-0.5 sm:hidden [&>a]:min-h-9 [&>a]:w-full [&>button]:min-h-9 [&>button]:w-full [&>div]:w-full">
            {actions}
          </div>
        ) : null}

        <StationJumpNav jumpLinks={jumpLinks} line={line} hasActions={Boolean(actions)} />
      </div>
    </PageReveal>
  );
}
