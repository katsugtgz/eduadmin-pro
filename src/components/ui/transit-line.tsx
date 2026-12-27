import { cn } from "@/lib/utils";
import { TRANSIT_LINES, type TransitLineId } from "./transit-line-meta";

/** Canonical page-section eyebrow: tinted pill + extending hairline rule. */
export function SectionEyebrow({
  label,
  line = "academic",
  icon,
  className,
}: {
  label: string;
  line?: TransitLineId | "neutral";
  icon?: React.ReactNode;
  className?: string;
}) {
  const isNeutral = line === "neutral";
  const pillClass = isNeutral
    ? "border-border-emphasized bg-secondary text-foreground"
    : TRANSIT_LINES[line].pillClass;
  const dotClass = isNeutral ? "bg-foreground/75" : TRANSIT_LINES[line].dotClass;
  const railClass = isNeutral ? "bg-border" : "bg-border";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase",
          pillClass
        )}
      >
        {icon ?? (
          <span
            aria-hidden="true"
            className={cn("h-2 w-2 rounded-full", dotClass)}
          />
        )}
        {label}
      </span>
      <div
        aria-hidden="true"
        className={cn("h-[2px] flex-1 rounded-full", railClass)}
      />
    </div>
  );
}

/** Compact metro-line badge (e.g. `L2 · AK` or `L2 · Akademik`). */
export function LinePill({
  line,
  code,
  showLabel = false,
  className,
}: {
  line: TransitLineId;
  code?: string;
  showLabel?: boolean;
  className?: string;
}) {
  const meta = TRANSIT_LINES[line];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider uppercase",
        meta.pillClass,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-2 w-2 shrink-0 rounded-full", meta.dotClass)}
      />
      <span className="inline-flex items-center gap-1">
        <span>{code ?? meta.code}</span>
        {showLabel ? (
          <>
            <span aria-hidden="true" className="opacity-70">
              ·
            </span>
            <span className="font-sans text-[11px] font-semibold tracking-normal normal-case">
              {meta.label}
            </span>
          </>
        ) : null}
      </span>
    </span>
  );
}

/** Crisp circular transit-station ring (or standardized interchange hub). */
export function StationNode({
  line,
  interchange = false,
  size = "md",
  className,
}: {
  line: TransitLineId;
  interchange?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const meta = TRANSIT_LINES[line];
  const dims =
    size === "sm"
      ? "size-3.5 border-2"
      : size === "lg"
        ? "size-4.5 border-[2.5px]"
        : "size-4 border-2";
  const innerDotSize = size === "sm" ? "size-1.5" : "size-2";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full bg-card",
        dims,
        meta.ringClass,
        interchange && "ring-2 ring-foreground/15 ring-offset-1 ring-offset-card",
        className
      )}
    >
      {interchange ? (
        <span className={cn("rounded-full", innerDotSize, meta.dotClass)} />
      ) : null}
    </span>
  );
}

/**
 * Transit-line section header with horizontal route rail, line badge,
 * optional station count, and description.
 */
export function LineHeader({
  line,
  title,
  description,
  count,
  headingId,
  className,
}: {
  line: TransitLineId;
  title: string;
  description?: string;
  count?: string;
  headingId?: string;
  className?: string;
}) {
  const meta = TRANSIT_LINES[line];
  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2.5 gap-y-0.5 sm:flex-nowrap sm:justify-start sm:gap-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:contents">
          <LinePill
            line={line}
            code={`${meta.code} · ${meta.shortCode}`}
            className="shrink-0"
          />
          <h2
            id={headingId}
            className="min-w-0 truncate font-display text-base capitalize tracking-tight text-foreground sm:shrink sm:text-lg"
          >
            {title}
          </h2>
        </div>
        <div
          aria-hidden="true"
          className={cn("hidden h-[2px] min-w-4 flex-1 rounded-full sm:block", meta.railClass)}
        />
        {count ? (
          <span className="shrink-0 font-mono text-xs font-medium text-muted-foreground">
            {count}
          </span>
        ) : null}
      </div>
      {description ? (
        <p className="hidden max-w-2xl text-sm text-muted-foreground sm:block">
          {description}
        </p>
      ) : null}
    </div>
  );
}
