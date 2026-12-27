import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { StationNode } from "@/components/ui/transit-line";
import { TRANSIT_LINES, type TransitLineId } from "@/components/ui/transit-line-meta";
import { cn } from "@/lib/utils";

export type TampilanKartuModul = "utama" | "standar" | "ringkas";

function getStatusBadgeTone(statusTag: string): {
  pillClass: string;
  dotClass: string | null;
} {
  const lower = statusTag.toLowerCase();
  if (lower.startsWith("0/") || lower.includes("belum dibaca")) {
    return {
      pillClass:
        "border-amber-500/55 bg-amber-100/90 font-semibold text-amber-950 dark:border-warning/50 dark:bg-warning-muted dark:text-on-warning-muted",
      dotClass: "bg-amber-700 dark:bg-warning",
    };
  }
  if (
    lower === "siap sinkron" ||
    lower === "profil aktif" ||
    lower.includes("kurikulum")
  ) {
    return {
      pillClass: "border-success/35 bg-success-muted text-on-success-muted",
      dotClass: "bg-success",
    };
  }
  return {
    pillClass: "border-border-emphasized bg-background text-foreground/85",
    dotClass: null,
  };
}

function KartuStatusPill({
  statusTag,
  badgeTone,
}: {
  statusTag?: string;
  badgeTone: { pillClass: string; dotClass: string | null } | null;
}) {
  if (!statusTag || !badgeTone) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums whitespace-nowrap",
        badgeTone.pillClass
      )}
    >
      {badgeTone.dotClass ? (
        <span
          aria-hidden="true"
          className={cn("size-1.5 shrink-0 rounded-full", badgeTone.dotClass)}
        />
      ) : null}
      <span>{statusTag}</span>
    </span>
  );
}

/**
 * Satu baris stasiun modul pada papan direktori jalur dashboard — mengikuti
 * tata bahasa Swiss Station Board di halaman beranda (baris link utuh tanpa
 * kotak tombol outline yang berulang).
 */
export function KartuModul({
  icon: Ikon,
  judul,
  deskripsi,
  href,
  labelTombol,
  tampilan = "standar",
  line = "academic",
  kode,
  statusTag,
  isFirst = false,
  isLast = false,
  hasTrack = false,
}: {
  icon: LucideIcon;
  judul: string;
  deskripsi: string;
  href: string;
  labelTombol: string;
  tampilan?: TampilanKartuModul;
  line?: TransitLineId;
  kode?: string;
  statusTag?: string;
  isFirst?: boolean;
  isLast?: boolean;
  hasTrack?: boolean;
}) {
  const lineMeta = TRANSIT_LINES[line];
  const isUtama = tampilan === "utama";
  const descId = kode ? `dash-modul-desc-${kode.toLowerCase()}` : undefined;
  const badgeTone = statusTag ? getStatusBadgeTone(statusTag) : null;

  return (
    <Link
      href={href}
      aria-label={labelTombol}
      aria-describedby={descId}
      className={cn(
        "group relative flex flex-col gap-1.5 px-3.5 py-2.5 transition-colors duration-150 hover:bg-overlay-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:gap-2 sm:px-6 sm:py-4 lg:grid lg:grid-cols-[5.75rem_18rem_minmax(0,1fr)_13.5rem] lg:items-center lg:gap-4",
        isUtama && "bg-background/40"
      )}
    >
      {hasTrack ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-[2rem] hidden w-0.5 -translate-x-1/2 lg:block",
            lineMeta.barClass,
            isFirst ? "top-1/2 bottom-0" : isLast ? "top-0 bottom-1/2" : "inset-y-0"
          )}
        />
      ) : null}

      {/* Station node + code on continuous vertical line track */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative z-10 flex w-4 shrink-0 items-center justify-center">
            <StationNode line={line} size="sm" interchange={isUtama} />
          </span>
          {kode ? (
            <span className="font-mono text-xs font-semibold text-foreground/90">
              {kode}
            </span>
          ) : null}
        </div>
        <div className="lg:hidden">
          <KartuStatusPill statusTag={statusTag} badgeTone={badgeTone} />
        </div>
      </div>

      {/* Icon well + Station title */}
      <div className="flex min-w-0 items-center gap-3 lg:pr-3">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-element)] transition-colors",
            lineMeta.iconWellClass
          )}
          aria-hidden="true"
        >
          <Ikon className="size-4" />
        </span>
        <span className="min-w-0 flex-1 font-display text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-[17px]">
          {judul}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 lg:hidden"
        />
      </div>

      {/* Summary */}
      <p
        id={descId}
        className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
      >
        {deskripsi}
      </p>

      {/* Live telemetry tag + directional affordance */}
      <span className="hidden items-center justify-end gap-2 lg:flex">
        <KartuStatusPill statusTag={statusTag} badgeTone={badgeTone} />
        <span
          aria-hidden="true"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-inner)] border border-border-emphasized bg-background text-muted-foreground transition-colors duration-150 group-hover:border-border-control group-hover:bg-card group-hover:text-foreground"
        >
          <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
