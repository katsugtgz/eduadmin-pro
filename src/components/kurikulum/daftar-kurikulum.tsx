import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { BadgeVariantProps } from "@/components/ui/badge-variants";
import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import type { Kurikulum } from "@/db/schema";
import { cn } from "@/lib/utils";

const LABEL_STATUS: Record<Kurikulum["statusPersetujuan"], string> = {
  disetujui: "Disetujui",
  memerlukan_tinjauan: "Memerlukan Tinjauan",
  ditolak: "Ditolak",
};

const VARIANT_STATUS: Record<
  Kurikulum["statusPersetujuan"],
  NonNullable<BadgeVariantProps["variant"]>
> = {
  disetujui: "success-muted",
  memerlukan_tinjauan: "warning-muted",
  ditolak: "destructive-muted",
};

/**
 * Kurikulum reference-data browser — Level 0 of the progressive drill-down.
 */
export function DaftarKurikulum({
  items,
  selectedId,
}: {
  items: readonly Kurikulum[];
  selectedId?: string;
}) {
  const sortedItems = [...items].sort((a, b) => {
    const aAdopted = Number(a.nama.toLowerCase().includes("merdeka"));
    const bAdopted = Number(b.nama.toLowerCase().includes("merdeka"));
    return bAdopted - aAdopted;
  });

  return (
    <section className="flex flex-col gap-3">
      <LineHeader
        line="academic"
        title="Pilih Kurikulum"
        count={`${items.length} referensi`}
      />
      {items.length === 0 ? (
        <StationEmptyState
          icon={<BookOpen className="size-5" />}
          title="Belum ada Kurikulum."
          description="Referensi kurikulum nasional belum tersedia pada basis data."
        />
      ) : (
        <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          <ul className="divide-y divide-border">
            {sortedItems.map((k, idx) => {
              const selected = k.id === selectedId;
              const href = `/dashboard/kurikulum?kurikulumId=${encodeURIComponent(k.id)}`;
              const isAdopted = k.nama.toLowerCase().includes("merdeka");
              return (
                <li key={k.id}>
                  <Link
                    href={href}
                    aria-current={selected ? "true" : undefined}
                    className={cn(
                      "group flex items-center justify-between gap-4 px-5 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6",
                      selected
                        ? "bg-line-academic-muted/70 ring-1 ring-inset ring-line-academic-border/70"
                        : isAdopted
                          ? "bg-line-academic-muted/45 hover:bg-line-academic-muted/65"
                          : "hover:bg-overlay-hover"
                    )}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex shrink-0 items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <StationNode
                          line="academic"
                          size="sm"
                          interchange={selected || isAdopted}
                          className={
                            selected || isAdopted
                              ? undefined
                              : "border-muted-foreground/45"
                          }
                        />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span className="flex min-w-0 flex-col gap-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-display text-base font-bold tracking-tight text-foreground group-hover:text-accent sm:text-lg">
                              {k.nama}
                            </span>
                            <span className="hidden text-muted-foreground sm:inline" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                              Versi {k.versi}
                            </span>
                            <Badge variant="secondary" className="w-fit font-normal">
                              {isAdopted ? "Fase D (Kelas 7–9) · CP & ATP" : "Kelas 7–9 · Standar KI & KD"}
                            </Badge>
                          </span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {isAdopted
                              ? "5 lapisan · Mapel → Fase → CP → TP → ATP"
                              : "3 lapisan · Mapel → KI → KD"}
                          </span>
                        </span>
                        <span className="inline-flex shrink-0 flex-wrap items-center gap-1.5">
                          {isAdopted ? (
                            <Badge variant="line-academic">Digunakan Sekolah</Badge>
                          ) : (
                            <Badge variant="secondary">Referensi Tambahan</Badge>
                          )}
                          <Badge variant={VARIANT_STATUS[k.statusPersetujuan]}>
                            {LABEL_STATUS[k.statusPersetujuan]}
                          </Badge>
                        </span>
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {items.length > 0 && !selectedId ? (
        <div className="flex flex-col gap-2 rounded-[var(--radius-container)] border border-border bg-card px-4 py-3 shadow-warm sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-line-docs" />
              Jalur Terkait · L3 Dokumen &amp; AI
            </span>
            <span aria-hidden="true" className="hidden text-border-emphasized sm:inline">|</span>
            <span className="font-medium text-foreground">
              Susun soal &amp; perangkat ajar selaras Kurikulum Merdeka (Fase D · Kelas 7–9)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/bank-soal"
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line-docs-border bg-line-docs-muted px-3 py-1 text-xs text-line-docs-fg transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-110"
            >
              <span className="font-mono font-semibold">DK-04</span>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-sans font-semibold">Bank Soal</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard/perangkat-ajar"
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line-docs-border bg-line-docs-muted px-3 py-1 text-xs text-line-docs-fg transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-110"
            >
              <span className="font-mono font-semibold">DK-05</span>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-sans font-semibold">Perangkat Ajar</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}
