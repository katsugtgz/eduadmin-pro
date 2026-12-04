import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  StationNode,
  TRANSIT_LINES,
  type TransitLineId,
} from "@/components/ui/transit-line";
import { cn } from "@/lib/utils";

export type TampilanKartuModul = "utama" | "standar" | "ringkas";

const GAYA_KARTU: Record<TampilanKartuModul, string> = {
  utama: "p-5 md:p-6 lg:col-span-2",
  standar: "p-4 md:p-5",
  ringkas: "p-4",
};

const GAYA_IKON: Record<TampilanKartuModul, string> = {
  utama: "h-11 w-11 rounded-[var(--radius-element)]",
  standar: "h-9 w-9 rounded-[var(--radius-element)]",
  ringkas: "h-8 w-8 rounded-[var(--radius-inner)]",
};

/**
 * Satu kartu nav-link modul pada dashboard Satuan Pendidikan aktif.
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
}: {
  icon: LucideIcon;
  judul: string;
  deskripsi: string;
  href: string;
  labelTombol: string;
  tampilan?: TampilanKartuModul;
  line?: TransitLineId;
  kode?: string;
}) {
  const lineMeta = TRANSIT_LINES[line];

  return (
    <div
      className={cn(
        "group flex h-full flex-col justify-between gap-4 rounded-[var(--radius-container)] border border-border bg-card text-card-foreground shadow-warm transition-colors hover:border-border-emphasized hover:shadow-warm-lg t-lift",
        GAYA_KARTU[tampilan]
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StationNode line={line} size="sm" interchange={tampilan === "utama"} />
            {kode ? (
              <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                {kode}
              </span>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className={cn("h-1.5 w-8 rounded-full opacity-70", lineMeta.barClass)}
          />
        </div>

        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex shrink-0 items-center justify-center transition-colors",
              lineMeta.iconWellClass,
              GAYA_IKON[tampilan]
            )}
            aria-hidden="true"
          >
            <Ikon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-base font-bold text-foreground">
              {judul}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {deskripsi}
            </p>
          </div>
        </div>
      </div>

      <Button asChild variant="outline" className="w-full justify-center sm:w-fit">
        <Link href={href}>{labelTombol}</Link>
      </Button>
    </div>
  );
}
