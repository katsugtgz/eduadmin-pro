import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpDown, CalendarDays } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";
import { StationNode } from "./transit-line";
import type { TransitLineId } from "./transit-line-meta";

export const NEUTRAL_TELEMETRY_DOT_CLASS =
  "bg-foreground/[0.16] ring-1 ring-inset ring-border-emphasized dark:bg-white/35 dark:ring-white/45";

export interface TelemetrySegment {
  readonly id: string;
  readonly label: string;
  readonly mobileShortLabel?: string;
  readonly value: number;
  readonly barClass: string;
  readonly dotClass?: string;
}

/**
 * Keyboard-scrollable, sticky-header data table container adhering to
 * AstryX edge-to-edge density and Modern Web Guidance (`tabIndex={0}`,
 * `role="region"`, `tabular-nums`).
 */
export function DataTableShell({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={label}
      className={cn(
        "w-full max-w-full min-w-0 overflow-x-auto rounded-[var(--radius-container)] border border-border bg-card shadow-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <table className="w-full border-collapse text-left text-sm tabular-nums">
        {children}
      </table>
    </div>
  );
}

function computePercentageLabels(
  segments: readonly TelemetrySegment[],
  total: number
): Map<string, string> {
  const labels = new Map<string, string>();
  if (total <= 0) return labels;

  for (const seg of segments) {
    const value = Math.max(0, seg.value);
    if (value <= 0) {
      labels.set(seg.id, "0%");
    } else if ((value * 100) % total === 0) {
      labels.set(seg.id, `${(value * 100) / total}%`);
    } else {
      const pct = ((value / total) * 100).toFixed(1).replace(".", ",");
      labels.set(seg.id, `${pct}%`);
    }
  }
  return labels;
}

/**
 * OpenDota / Tremor-inspired multi-segment horizontal distribution bar
 * paired with a tabular legend.
 */
export function TelemetryBar({
  title,
  totalLabel,
  segments,
  ariaLabel,
  legendClassName,
  legendItemClassName,
  hideLegendColonOnMobile = false,
  className,
}: {
  title?: React.ReactNode;
  totalLabel?: string;
  segments: readonly TelemetrySegment[];
  ariaLabel: string;
  legendClassName?: string;
  legendItemClassName?: string;
  hideLegendColonOnMobile?: boolean;
  className?: string;
}) {
  const total = segments.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  const pctLabels = computePercentageLabels(segments, total);

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[var(--radius-container)] border border-border bg-card px-3.5 py-2 text-card-foreground shadow-warm sm:px-4 sm:py-2.5",
        className
      )}
    >
      {title || totalLabel ? (
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          {title ? (
            <p className="text-sm font-semibold text-foreground">{title}</p>
          ) : (
            <span />
          )}
          {totalLabel ? (
            <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
              {totalLabel}
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        role="img"
        aria-label={ariaLabel}
        className="flex h-2.5 w-full gap-[2px] overflow-hidden rounded-full bg-foreground/[0.10] ring-1 ring-inset ring-border/80 dark:bg-white/[0.18] dark:ring-white/30"
      >
        {total === 0 ? (
          <span className="h-full w-full bg-border/75 dark:bg-white/15" />
        ) : (
          segments.map((seg) => {
            if (seg.value <= 0) return null;
            const pct = (seg.value / total) * 100;
            return (
              <span
                key={seg.id}
                style={{ width: `${pct}%` }}
                className={cn(
                  "h-full min-w-2 transition-[width] duration-300",
                  seg.barClass
                )}
                title={`${seg.label}: ${seg.value}`}
              />
            );
          })
        )}
      </div>

      <ul
        className={cn(
          "flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs",
          legendClassName
        )}
      >
        {segments.map((seg) => {
          const pctLabel =
            total <= 0 ? "0%" : (pctLabels.get(seg.id) ?? "0%");
          return (
            <li
              key={seg.id}
              className={cn("inline-flex items-center gap-2", legendItemClassName)}
            >
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn("size-2.5 shrink-0 rounded-full", seg.dotClass ?? seg.barClass)}
                />
                <span className="text-muted-foreground">
                  {seg.mobileShortLabel ? (
                    <>
                      <span className="sm:hidden">{seg.mobileShortLabel}</span>
                      <span className="hidden sm:inline">{seg.label}</span>
                    </>
                  ) : (
                    seg.label
                  )}
                  {hideLegendColonOnMobile ? (
                    <span className="hidden sm:inline">:</span>
                  ) : (
                    ":"
                  )}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="font-mono font-semibold text-foreground tabular-nums">
                  {seg.value}
                </span>
                {total > 0 ? (
                  <span className="font-mono text-muted-foreground tabular-nums">
                    ({pctLabel})
                  </span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MetricProgressBar({
  progressRatio,
  progressBarClass,
  progressTrackClass,
  progressSegments,
}: {
  progressRatio?: number;
  progressBarClass?: string;
  progressTrackClass?: string;
  progressSegments?: readonly { id: string; value: number; barClass: string }[];
}) {
  const segmentTotal = progressSegments
    ? progressSegments.reduce((acc, seg) => acc + Math.max(0, seg.value), 0)
    : 0;
  if (progressSegments && segmentTotal > 0) {
    return (
      <div
        aria-hidden="true"
        className="flex h-1.5 w-full gap-[2px] overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/80 dark:bg-white/[0.14] dark:ring-white/24"
      >
        {progressSegments.map((seg) =>
          seg.value > 0 ? (
            <span
              key={seg.id}
              style={{ width: `${(seg.value / segmentTotal) * 100}%` }}
              className={cn("h-full", seg.barClass)}
            />
          ) : null
        )}
      </div>
    );
  }
  if (progressRatio === undefined) return null;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-1.5 w-full overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/80 dark:bg-white/[0.14] dark:ring-white/24",
        progressTrackClass
      )}
    >
      {progressRatio > 0 ? (
        <span
          style={{
            width: `${Math.min(100, Math.max(4, Math.round(progressRatio * 100)))}%`,
          }}
          className={cn("h-full rounded-full", progressBarClass ?? "bg-primary")}
        />
      ) : null}
    </div>
  );
}

/**
 * Static AstryX KPI scorecard — never applies hover-lift so static telemetry
 * is never mistaken for a clickable link.
 */
export function MetricTile({
  label,
  value,
  unit,
  hint,
  hintClassName,
  line = "academic",
  icon,
  badge,
  progressRatio,
  progressLabel,
  progressMeta,
  progressBarClass,
  progressTrackClass,
  progressSegments,
  className,
}: {
  label: string;
  value: React.ReactNode;
  unit?: string;
  hint?: string;
  hintClassName?: string;
  line?: TransitLineId;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  progressRatio?: number;
  progressLabel?: React.ReactNode;
  progressMeta?: React.ReactNode;
  progressBarClass?: string;
  progressTrackClass?: string;
  progressSegments?: readonly { id: string; value: number; barClass: string }[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded-[var(--radius-container)] border border-border bg-card p-2 text-card-foreground shadow-warm sm:gap-1.5 sm:p-5",
        className
      )}
    >
      <div className="flex min-h-5 items-start justify-between gap-2 sm:min-h-8">
        <div className="flex items-start gap-2">
          <StationNode line={line} size="sm" className="mt-0.5" />
          <p className="text-xs leading-snug font-medium text-muted-foreground">{label}</p>
        </div>
        {icon ? (
          <span className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true">
            {icon}
          </span>
        ) : null}
      </div>
      <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-2 sm:mt-1">
        <p className="inline-flex items-baseline gap-1.5 font-display text-xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">
          <span>{value}</span>
          {unit ? (
            <span className="font-mono text-xs font-medium tracking-normal text-muted-foreground sm:text-sm">
              {unit}
            </span>
          ) : null}
        </p>
        {badge}
      </div>
      <div className="mt-auto flex flex-col gap-1 pt-1 sm:gap-1.5 sm:pt-1">
        {progressLabel || progressMeta ? (
          <div
            className={cn(
              "flex min-h-5 items-center gap-1 sm:gap-2",
              progressMeta ? "justify-between" : "justify-end"
            )}
          >
            {progressMeta ? (
              <div className="min-w-0 truncate">{progressMeta}</div>
            ) : null}
            {progressLabel ? (
              <span className="shrink-0 font-mono text-[10.5px] font-semibold text-foreground/80 tabular-nums sm:text-[11px]">
                {progressLabel}
              </span>
            ) : null}
          </div>
        ) : null}
        <MetricProgressBar
          progressRatio={progressRatio}
          progressBarClass={progressBarClass}
          progressTrackClass={progressTrackClass}
          progressSegments={progressSegments}
        />
        {hint ? (
          <p className={cn("text-xs leading-relaxed text-muted-foreground", hintClassName)}>
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Concentric AstryX surface panel for forms, controls, and structured sections. */
export function StationPanel({
  children,
  className,
  as: Comp = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "aside";
}) {
  return (
    <Comp
      className={cn(
        "rounded-[var(--radius-container)] border border-border bg-card p-5 sm:p-6 text-card-foreground shadow-warm",
        className
      )}
    >
      {children}
    </Comp>
  );
}

/** Structured empty state that points users to the next meaningful action. */
export function StationEmptyState({
  title,
  description,
  icon,
  action,
  className,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-[var(--radius-container)] border border-dashed border-border-emphasized bg-card/75 px-6 py-7 text-center shadow-warm dark:border-white/25",
        className
      )}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-[var(--radius-element)] border border-border bg-background text-muted-foreground"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex max-w-md flex-col gap-1">
        <p className="font-display text-base font-bold text-foreground">
          {title}
        </p>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}

export type TableColumn = {
  readonly label: string;
  readonly className?: string;
  readonly sortDirection?: "asc" | "desc" | "none";
  readonly onSort?: () => void;
};

function SortGlyph({ direction }: { direction?: "asc" | "desc" | "none" }) {
  if (direction === "asc") {
    return <ArrowUp className="size-3.5 shrink-0 text-foreground" aria-hidden="true" />;
  }
  if (direction === "desc") {
    return <ArrowDown className="size-3.5 shrink-0 text-foreground" aria-hidden="true" />;
  }
  return <ArrowUpDown className="size-3.5 shrink-0 text-foreground/65 dark:text-muted-foreground" aria-hidden="true" />;
}

/**
 * Sticky table header row with standardized transit-era column styling.
 */
export function TableColumns({
  columns,
  className,
}: {
  columns: readonly TableColumn[];
  className?: string;
}) {
  const hasSortable = columns.some((c) => Boolean(c.onSort));
  return (
    <thead
      className={cn(
        "sticky top-0 z-10 border-b border-border bg-muted/35 text-xs font-semibold text-muted-foreground dark:bg-muted/25",
        className
      )}
    >
      <tr>
        {columns.map((col) => {
          const ariaSort =
            col.onSort && col.sortDirection === "asc"
              ? "ascending"
              : col.onSort && col.sortDirection === "desc"
                ? "descending"
                : undefined;
          return (
            <th
              key={col.label}
              scope="col"
              aria-sort={ariaSort}
              className={cn(
                "px-4 py-2.5",
                hasSortable
                  ? "font-medium text-muted-foreground"
                  : "font-semibold text-muted-foreground",
                col.className
              )}
            >
              {col.onSort ? (
                <button
                  type="button"
                  onClick={col.onSort}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-xs transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    col.sortDirection === "asc" || col.sortDirection === "desc"
                      ? "font-bold text-foreground"
                      : "font-medium text-muted-foreground"
                  )}
                >
                  <span>{col.label}</span>
                  <SortGlyph direction={col.sortDirection} />
                </button>
              ) : (
                col.label
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}

/**
 * Shared prompt panel shown when a module requires an active Tahun Ajaran.
 */
export function PanelTahunAjaranKosong({
  message,
  line = "docs",
}: {
  message: string;
  line?: "academic" | "docs";
}) {
  return (
    <StationPanel className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <CalendarDays
          className={cn(
            "mt-0.5 size-5 shrink-0",
            line === "academic" ? "text-line-academic-fg" : "text-line-docs-fg"
          )}
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      <Button asChild size="sm">
        <Link href="/dashboard/tahun-ajaran">Buka Pengaturan Tahun Ajaran</Link>
      </Button>
    </StationPanel>
  );
}
