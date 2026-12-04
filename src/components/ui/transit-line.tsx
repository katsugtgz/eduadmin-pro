import { cn } from "@/lib/utils";

export type TransitLineId = "ops" | "academic" | "docs" | "gov";

export type TransitLineMeta = {
  readonly id: TransitLineId;
  readonly code: string;
  readonly shortCode: string;
  readonly label: string;
  readonly dotClass: string;
  readonly ringClass: string;
  readonly railClass: string;
  readonly pillClass: string;
  readonly iconWellClass: string;
  readonly barClass: string;
};

export const TRANSIT_LINES: Record<TransitLineId, TransitLineMeta> = {
  ops: {
    id: "ops",
    code: "L1",
    shortCode: "OP",
    label: "Operasional",
    dotClass: "bg-line-ops",
    ringClass: "border-line-ops",
    railClass: "bg-line-ops/35",
    pillClass: "border-line-ops-border bg-line-ops-muted text-line-ops-fg",
    iconWellClass:
      "bg-line-ops-muted text-line-ops-fg border border-line-ops-border/70",
    barClass: "bg-line-ops",
  },
  academic: {
    id: "academic",
    code: "L2",
    shortCode: "AK",
    label: "Akademik",
    dotClass: "bg-line-academic",
    ringClass: "border-line-academic",
    railClass: "bg-line-academic/35",
    pillClass:
      "border-line-academic-border bg-line-academic-muted text-line-academic-fg",
    iconWellClass:
      "bg-line-academic-muted text-line-academic-fg border border-line-academic-border/70",
    barClass: "bg-line-academic",
  },
  docs: {
    id: "docs",
    code: "L3",
    shortCode: "DK",
    label: "Dokumen & AI",
    dotClass: "bg-line-docs",
    ringClass: "border-line-docs",
    railClass: "bg-line-docs/35",
    pillClass: "border-line-docs-border bg-line-docs-muted text-line-docs-fg",
    iconWellClass:
      "bg-line-docs-muted text-line-docs-fg border border-line-docs-border/70",
    barClass: "bg-line-docs",
  },
  gov: {
    id: "gov",
    code: "L4",
    shortCode: "TK",
    label: "Tata Kelola",
    dotClass: "bg-line-gov",
    ringClass: "border-line-gov",
    railClass: "bg-line-gov/35",
    pillClass: "border-line-gov-border bg-line-gov-muted text-line-gov-fg",
    iconWellClass:
      "bg-line-gov-muted text-line-gov-fg border border-line-gov-border/70",
    barClass: "bg-line-gov",
  },
};

export const TRANSIT_LINE_ORDER: readonly TransitLineMeta[] = [
  TRANSIT_LINES.ops,
  TRANSIT_LINES.academic,
  TRANSIT_LINES.docs,
  TRANSIT_LINES.gov,
];

/**
 * Canonical station codes shared across landing and dashboard registries so
 * module identifiers stay unique across all 4 transit lines.
 */
export const STASIUN_KODE = {
  // L1 Operasional
  sinkronisasi: "OP-01",
  absensi: "OP-02",
  notifikasi: "OP-03",
  // L2 Akademik
  pesertaDidik: "AK-01",
  rombonganBelajar: "AK-02",
  tahunAjaran: "AK-03",
  bebanMengajar: "AK-04",
  kurikulum: "AK-05",
  // L3 Dokumen & AI
  penilaian: "DK-01",
  eraport: "DK-02",
  cetak: "DK-03",
  bankSoal: "DK-04",
  perangkatAjar: "DK-05",
  permintaanAi: "DK-06",
  // L4 Tata Kelola
  akses: "TK-01",
  imporPesertaDidik: "TK-02",
  arsip: "TK-03",
  profilSekolah: "TK-04",
  pengaturanSekolah: "TK-05",
} as const;

/** Canonical page-section eyebrow: tinted pill + extending hairline rule. */
export function SectionEyebrow({
  label,
  line = "academic",
  icon,
  className,
}: {
  label: string;
  line?: TransitLineId;
  icon?: React.ReactNode;
  className?: string;
}) {
  const meta = TRANSIT_LINES[line];
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase",
          meta.pillClass
        )}
      >
        {icon ?? (
          <span
            aria-hidden="true"
            className={cn("h-2 w-2 rounded-full", meta.dotClass)}
          />
        )}
        {label}
      </span>
      <div
        aria-hidden="true"
        className="h-[2px] flex-1 rounded-full bg-border"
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
      <span>{code ?? meta.code}</span>
      {showLabel ? (
        <>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span className="font-sans text-[11px] font-semibold tracking-normal normal-case">
            {meta.label}
          </span>
        </>
      ) : null}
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
      ? "h-3 w-3 border-2"
      : size === "lg"
        ? "h-4.5 w-4.5 border-[3px]"
        : "h-3.5 w-3.5 border-[2.5px]";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full bg-card",
        dims,
        interchange
          ? "border-foreground ring-2 ring-foreground/25 ring-offset-2 ring-offset-card"
          : meta.ringClass,
        className
      )}
    >
      {interchange ? (
        <span className={cn("h-1.5 w-1.5 rounded-full", meta.dotClass)} />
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
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center gap-3">
        <LinePill line={line} code={`${meta.code} · ${meta.shortCode}`} />
        <div
          aria-hidden="true"
          className={cn("h-[2px] flex-1 rounded-full", meta.railClass)}
        />
        {count ? (
          <span className="font-mono text-xs font-medium text-muted-foreground">
            {count}
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-0.5 pt-1">
        <h2
          id={headingId}
          className="font-display text-xl tracking-tight text-foreground sm:text-2xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
