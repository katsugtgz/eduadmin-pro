"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  TRANSIT_LINE_ORDER,
  type TransitLineId,
} from "@/components/ui/transit-line-meta";
import { cn } from "@/lib/utils";

export type TransitLineFilterValue = "semua" | TransitLineId;

/**
 * Shared responsive transit-line filter bar + search input.
 * Renders a compact 2-row flex chip layout on mobile (zero clipping) and a
 * single horizontal row on `sm+` viewports.
 */
export function TransitLineFilterBar({
  value,
  onChange,
  counts,
  totalCount,
  groupLabel,
  query,
  onQueryChange,
  searchPlaceholder,
  searchAriaLabel,
  showProportionBar = false,
  proportionUnit = "stasiun",
  compact = false,
  searchFirst = false,
}: {
  value: TransitLineFilterValue;
  onChange: (next: TransitLineFilterValue) => void;
  counts: Readonly<Record<TransitLineId, number>>;
  totalCount: number;
  groupLabel: string;
  query: string;
  onQueryChange: (next: string) => void;
  searchPlaceholder: string;
  searchAriaLabel: string;
  showProportionBar?: boolean;
  proportionUnit?: string;
  compact?: boolean;
  searchFirst?: boolean;
}) {
  const activeLines = TRANSIT_LINE_ORDER.filter(
    (line) => (counts[line.id] ?? 0) > 0
  );

  const lineMobileClass = "shrink-0 px-2 sm:px-3";

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[var(--radius-container)] border border-border bg-card p-2.5 shadow-warm sm:flex-row sm:items-center sm:justify-between sm:gap-2.5",
        compact ? "sm:p-3" : "sm:p-3.5"
      )}
    >
      {showProportionBar && totalCount > 0 ? (
        <div className="order-1 flex flex-col gap-1 border-b border-border pb-2 sm:hidden">
          <div className="flex items-baseline justify-between gap-2 text-[11px] leading-tight">
            <span className="font-semibold text-foreground">Distribusi Jalur</span>
            <span className="font-mono text-[10.5px] font-medium text-muted-foreground tabular-nums">
              {totalCount} {proportionUnit}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="flex h-1.5 w-full gap-[2px] overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/80 dark:bg-white/[0.14] dark:ring-white/24"
          >
            {TRANSIT_LINE_ORDER.map((line) => {
              const count = counts[line.id] ?? 0;
              if (count <= 0) return null;
              return (
                <span
                  key={line.id}
                  style={{ width: `${(count / totalCount) * 100}%` }}
                  className={cn("h-full", line.barClass)}
                />
              );
            })}
          </div>
          <div className="grid grid-cols-4 gap-1 font-mono text-[10.5px] leading-tight text-muted-foreground tabular-nums">
            {activeLines.map((line) => (
              <span key={line.id} className="inline-flex items-center gap-1 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className={cn("size-1.5 shrink-0 rounded-full", line.dotClass)}
                />
                <span>{`${line.code} ${Math.round(((counts[line.id] ?? 0) / totalCount) * 100)}%`}</span>
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div
        role="group"
        aria-label={groupLabel}
        className={cn(
          "order-3 flex flex-nowrap items-center gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:gap-1.5",
          searchFirst ? "sm:order-3 sm:ml-auto" : "sm:order-2 sm:mr-auto"
        )}
      >
        <button
          type="button"
          aria-pressed={value === "semua"}
          onClick={() => onChange("semua")}
          className={cn(
            "inline-flex min-h-8 shrink-0 items-center justify-center gap-1 rounded-full border px-2 py-1 text-[10.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-9 sm:w-auto sm:gap-1.5 sm:px-3 sm:text-xs",
            value === "semua"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border-emphasized bg-background/70 text-foreground hover:bg-overlay-hover"
          )}
        >
          <span>
            Semua{" "}
            <span className="font-mono text-[10px] tabular-nums sm:text-[11px]">
              ({totalCount})
            </span>
          </span>
        </button>

        {activeLines.map((line) => {
          const count = counts[line.id] ?? 0;
          const active = value === line.id;
          return (
            <button
              key={line.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(line.id)}
              className={cn(
                "inline-flex min-h-8 items-center justify-center gap-1 rounded-full border py-1 text-[10.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-9 sm:w-auto sm:shrink-0 sm:gap-1.5 sm:text-xs",
                lineMobileClass,
                active
                  ? `${line.pillClass} ${line.ringClass} border-2`
                  : "border-border-emphasized bg-background/70 text-foreground hover:bg-overlay-hover"
              )}
            >
              <span
                aria-hidden="true"
                className={cn("h-1.5 w-1.5 shrink-0 rounded-full", line.dotClass)}
              />
              <span>
                <span className="font-mono">{line.code}</span>
                <span className="font-mono sm:hidden">·{line.shortCode}</span>
                <span className="hidden font-mono sm:inline lg:hidden">
                  {" "}
                  · {line.shortCode}
                </span>
                <span className="hidden lg:inline">
                  {" "}
                  <span aria-hidden="true" className="opacity-50">
                    ·
                  </span>{" "}
                  <span>{line.label}</span>
                </span>{" "}
                <span className="hidden font-mono text-[10px] tabular-nums sm:inline sm:text-[11px]">
                  ({count})
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          "relative order-2 min-w-0 w-full sm:w-64 sm:shrink-0",
          searchFirst ? "sm:order-2" : "sm:order-3"
        )}
      >
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-foreground/65 dark:text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchAriaLabel}
          className="h-9 min-h-9 pl-9 text-sm"
        />
      </div>
    </div>
  );
}
