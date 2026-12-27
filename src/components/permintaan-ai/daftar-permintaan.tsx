"use client";

import { RotateCcw, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";

import { ShimmerText } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import type { BadgeVariantProps } from "@/components/ui/badge-variants";
import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { StationNode } from "@/components/ui/transit-line";
import type { StatusPermintaanAi } from "@/db/queries/permintaan-ai";
import type { DrafAi, PermintaanAi } from "@/db/schema";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-permintaan";
import { LABEL_JENIS } from "./jenis-permintaan";
import { KartuDraf } from "./kartu-draf";

const LABEL_STATUS: Record<StatusPermintaanAi, string> = {
  dibuat: "Dibuat",
  diproses: "Diproses",
  selesai: "Selesai",
  gagal: "Gagal",
  dibatalkan: "Dibatalkan",
};

const VARIANT_STATUS: Record<
  Exclude<StatusPermintaanAi, "diproses">,
  NonNullable<BadgeVariantProps["variant"]>
> = {
  dibuat: "secondary",
  selesai: "info-muted",
  gagal: "destructive-muted",
  dibatalkan: "secondary",
};

const STATUS_FILTER_ORDER: readonly ("semua" | StatusPermintaanAi)[] = [
  "semua",
  "dibuat",
  "diproses",
  "selesai",
  "gagal",
  "dibatalkan",
];

// Module-scope formatter — Intl.DateTimeFormat is expensive to construct.
const formatterTanggalMedium = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function formatTanggal(d: Date): string {
  return formatterTanggalMedium.format(d);
}

function formatKonteksRingkas(konteks: unknown): string | null {
  if (!konteks || typeof konteks !== "object") return null;
  const rec = konteks as Record<string, unknown>;
  const parts: string[] = [];
  for (const key of ["mata_pelajaran", "kelas", "topik", "fase"] as const) {
    const val = rec[key];
    if (typeof val === "string" && val.trim()) {
      parts.push(key === "fase" ? `Fase ${val.trim()}` : val.trim());
    }
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}

function PermintaanToolbar({
  query,
  onQueryChange,
  statusFilter,
  onStatusChange,
  totalCount,
  counts,
}: {
  query: string;
  onQueryChange: (val: string) => void;
  statusFilter: "semua" | StatusPermintaanAi;
  onStatusChange: (val: "semua" | StatusPermintaanAi) => void;
  totalCount: number;
  counts: Record<StatusPermintaanAi, number>;
}) {
  return (
    <div className="flex flex-col gap-2.5 border-b border-border bg-muted/25 p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-3.5">
      <div className="relative min-w-0 flex-1 sm:max-w-xs">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Cari jenis atau topik permintaan..."
          aria-label="Cari Permintaan AI"
          className="h-9 min-h-9 pl-9 text-sm"
        />
      </div>
      <div
        role="group"
        aria-label="Filter status Permintaan AI"
        className="flex flex-wrap items-center gap-1.5"
      >
        {STATUS_FILTER_ORDER.map((opt) => {
          const count = opt === "semua" ? totalCount : counts[opt];
          if (opt === "dibatalkan" && count === 0) return null;
          const active = statusFilter === opt;
          const label = opt === "semua" ? "Semua" : LABEL_STATUS[opt];
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onStatusChange(opt)}
              className={cn(
                "inline-flex min-h-8 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
              )}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * AC#1 visible-status list of Permintaan AI inside a unified hairline card
 * with live search, status filters, target metadata, and verifier timestamp.
 */
export function DaftarPermintaan({
  permintaan,
  drafMap,
  drafEntries,
  bolehBuat,
  bolehVerifikasi,
  batalkanAction,
  retryAction,
  verifikasiAction,
}: {
  permintaan: readonly PermintaanAi[];
  drafMap?: ReadonlyMap<string, DrafAi>;
  drafEntries?: readonly (readonly [string, DrafAi])[];
  bolehBuat: boolean;
  bolehVerifikasi: boolean;
  batalkanAction: ServerAksi;
  retryAction: ServerAksi;
  verifikasiAction: ServerAksi;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"semua" | StatusPermintaanAi>(
    "semua"
  );

  const resolvedDrafMap = useMemo(() => {
    if (drafMap) return drafMap;
    return new Map<string, DrafAi>(drafEntries ?? []);
  }, [drafEntries, drafMap]);

  const counts = useMemo(() => {
    const out: Record<StatusPermintaanAi, number> = {
      dibuat: 0,
      diproses: 0,
      selesai: 0,
      gagal: 0,
      dibatalkan: 0,
    };
    for (const p of permintaan) {
      const s = p.status as StatusPermintaanAi;
      out[s] = (out[s] ?? 0) + 1;
    }
    return out;
  }, [permintaan]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return permintaan.filter((p) => {
      if (statusFilter !== "semua" && p.status !== statusFilter) return false;
      if (!q) return true;
      const jenisLabel = (
        LABEL_JENIS[p.jenis as keyof typeof LABEL_JENIS] ?? p.jenis
      ).toLowerCase();
      const konteks = (formatKonteksRingkas(p.konteks) ?? "").toLowerCase();
      const drafKonten = (resolvedDrafMap.get(p.id)?.konten ?? "").toLowerCase();
      return (
        jenisLabel.includes(q) || konteks.includes(q) || drafKonten.includes(q)
      );
    });
  }, [permintaan, query, resolvedDrafMap, statusFilter]);

  if (permintaan.length === 0) {
    return (
      <StationEmptyState
        icon={<Sparkles className="size-5" />}
        title="Belum ada Permintaan AI."
        description="Kirim permintaan asistensi baru melalui formulir di atas untuk membuat draf."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      {permintaan.length >= 1 ? (
        <PermintaanToolbar
          query={query}
          onQueryChange={setQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          totalCount={permintaan.length}
          counts={counts}
        />
      ) : null}

      {filtered.length === 0 ? (
        <div className="p-4">
          <StationEmptyState
            icon={<Search className="size-5" />}
            title="Permintaan AI tidak ditemukan."
            description="Ubah kata kunci pencarian atau pilih filter status lain."
            className="py-5"
          />
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {filtered.map((p) => {
            const status = p.status as StatusPermintaanAi;
            const bisaBatalkan =
              bolehBuat && (status === "dibuat" || status === "diproses");
            const bisaRetry = bolehBuat && status === "gagal";
            const draf = resolvedDrafMap.get(p.id);
            const konteksRingkas = formatKonteksRingkas(p.konteks);
            const rawVerif =
              draf?.diverifikasiPada instanceof Date
                ? draf.diverifikasiPada
                : null;
            const floorTime = Math.max(
              p.dibuatPada.getTime(),
              p.selesaiPada instanceof Date ? p.selesaiPada.getTime() : 0
            );
            const verifAt = rawVerif
              ? formatTanggal(new Date(Math.max(rawVerif.getTime(), floorTime)))
              : null;

            return (
              <li
                key={p.id}
                className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-overlay-hover sm:px-5 sm:py-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <StationNode line="docs" size="sm" />
                      <span className="font-display text-sm font-bold text-foreground sm:text-base">
                        {LABEL_JENIS[p.jenis as keyof typeof LABEL_JENIS]}
                      </span>
                      {status === "diproses" ? (
                        <ShimmerText className="inline-flex items-center rounded-full border border-line-docs-border bg-line-docs-muted px-2.5 py-0.5 font-mono text-xs font-semibold text-line-docs-fg">
                          {LABEL_STATUS.diproses}
                        </ShimmerText>
                      ) : (
                        <Badge variant={VARIANT_STATUS[status]}>
                          {LABEL_STATUS[status]}
                        </Badge>
                      )}
                    </span>
                    {konteksRingkas ? (
                      <span className="pl-5 text-xs text-muted-foreground">
                        Target: {konteksRingkas}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-col items-start gap-0.5 pl-5 font-mono text-xs text-muted-foreground tabular-nums sm:items-end sm:pl-0">
                    <span>{`Dibuat ${formatTanggal(p.dibuatPada)} WIB`}</span>
                    {verifAt ? (
                      <span className="text-[11px]">
                        {`Diverifikasi ${verifAt} WIB`}
                      </span>
                    ) : null}
                  </div>
                </div>

                {status === "gagal" && p.pesanError ? (
                  <p className="text-xs text-on-destructive-muted">
                    {p.pesanError}
                  </p>
                ) : null}

                {bisaBatalkan || bisaRetry ? (
                  <div className="flex flex-wrap gap-2">
                    {bisaBatalkan ? (
                      <form action={batalkanAction}>
                        <input type="hidden" name="id" value={p.id} />
                        <Button type="submit" size="sm" variant="outline">
                          <X className="size-4" aria-hidden="true" />
                          Batalkan
                        </Button>
                      </form>
                    ) : null}

                    {bisaRetry ? (
                      <form action={retryAction}>
                        <input type="hidden" name="id" value={p.id} />
                        <Button type="submit" size="sm" variant="outline">
                          <RotateCcw className="size-4" aria-hidden="true" />
                          Coba Lagi
                        </Button>
                      </form>
                    ) : null}
                  </div>
                ) : null}

                {status === "selesai" && draf ? (
                  <KartuDraf
                    draf={draf}
                    bolehVerifikasi={bolehVerifikasi}
                    action={verifikasiAction}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
