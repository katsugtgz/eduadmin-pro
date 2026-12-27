"use client";

import { ArrowRight, FileSpreadsheet, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import type { BadgeVariantProps } from "@/components/ui/badge-variants";
import { Button } from "@/components/ui/button";
import { StationEmptyState, TelemetryBar } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StationNode } from "@/components/ui/transit-line";
import type { StatusEraport } from "@/db/queries/eraport";
import type { DrafEraport, PesertaDidik } from "@/db/schema";
import { cn } from "@/lib/utils";

import { DetailEraport } from "./detail-eraport";
import type { ServerAksi } from "./form-draf";

const LABEL_STATUS: Record<StatusEraport, string> = {
  draf: "Draf",
  terbit: "Terbit",
  revisi: "Revisi",
};

const VARIANT_STATUS: Record<
  StatusEraport,
  NonNullable<BadgeVariantProps["variant"]>
> = {
  draf: "secondary",
  terbit: "success-muted",
  revisi: "warning-muted",
};

const FILTER_OPTIONS: readonly { value: "semua" | StatusEraport; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "draf", label: "Draf" },
  { value: "terbit", label: "Terbit" },
  { value: "revisi", label: "Revisi" },
];

const formatterTanggalMedium = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function formatTanggal(d: Date): string {
  return formatterTanggalMedium.format(d);
}

function namaPeserta(
  pdId: string,
  map: ReadonlyMap<string, PesertaDidik>
): string {
  return map.get(pdId)?.nama ?? pdId;
}

function EraportToolbar({
  query,
  onQueryChange,
  rombelFilter,
  onRombelChange,
  rombelOptions,
  statusFilter,
  onStatusChange,
  totalCount,
  counts,
}: {
  query: string;
  onQueryChange: (val: string) => void;
  rombelFilter: string;
  onRombelChange: (val: string) => void;
  rombelOptions: readonly string[];
  statusFilter: "semua" | StatusEraport;
  onStatusChange: (val: "semua" | StatusEraport) => void;
  totalCount: number;
  counts: Record<StatusEraport, number>;
}) {
  return (
    <div className="flex flex-col gap-2.5 border-b border-border bg-muted/25 p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-3.5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1 sm:w-72 sm:flex-none">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Cari nama siswa atau NISN..."
            aria-label="Cari E-Raport"
            className="h-10 min-h-10 pl-9 text-sm"
          />
        </div>
        {rombelOptions.length > 1 ? (
          <div className="w-full sm:w-40">
            <Select
              aria-label="Filter rombel E-Raport"
              value={rombelFilter}
              onChange={(e) => onRombelChange(e.target.value)}
              className="h-10 min-h-10 text-sm"
            >
              <option value="semua">Semua Rombel</option>
              {rombelOptions.map((rb) => (
                <option key={rb} value={rb}>
                  Kelas {rb}
                </option>
              ))}
            </Select>
          </div>
        ) : null}
      </div>
      <div
        role="group"
        aria-label="Filter status E-Raport"
        className="flex flex-wrap items-center gap-1.5"
      >
        {FILTER_OPTIONS.map((opt) => {
          const count = opt.value === "semua" ? totalCount : counts[opt.value];
          if (opt.value !== "semua" && count === 0) return null;
          const active = statusFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onStatusChange(opt.value)}
              className={cn(
                "inline-flex min-h-9 items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
              )}
            >
              {opt.label} ({count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EraportItemRow({
  eraport,
  pesertaMap,
  rombelNama,
  revisiList,
  bolehTerbit,
  bolehRevisi,
  terbitAction,
  revisiAction,
}: {
  eraport: DrafEraport;
  pesertaMap: ReadonlyMap<string, PesertaDidik>;
  rombelNama?: string;
  revisiList: { id: string; alasan: string; dibuatPada: Date; dibuatOleh: string | null }[];
  bolehTerbit: boolean;
  bolehRevisi: boolean;
  terbitAction: ServerAksi;
  revisiAction: ServerAksi;
}) {
  const status = eraport.status as StatusEraport;
  const bisaTerbitLangsung = bolehTerbit && status === "draf";
  const bisaTerbitRevisi = bolehTerbit && status === "revisi";
  const siswa = pesertaMap.get(eraport.pesertaDidikId);

  return (
    <li className="flex flex-col gap-1.5 px-4 py-3 transition-colors hover:bg-overlay-hover sm:px-5 sm:py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span className="flex flex-wrap items-center gap-2">
          <StationNode line="docs" size="sm" />
          <span className="font-display text-base font-bold text-foreground">
            {namaPeserta(eraport.pesertaDidikId, pesertaMap)}
          </span>
          <Badge variant={VARIANT_STATUS[status]}>{LABEL_STATUS[status]}</Badge>
          {rombelNama ? (
            <Badge variant="line-academic">Kelas {rombelNama}</Badge>
          ) : null}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {siswa?.nisn ? `NISN ${siswa.nisn} · ` : ""}Semester{" "}
          {eraport.semester === "genap" ? "Genap" : "Ganjil"}
        </span>
      </div>

      <div className="sm:pl-5.5">
        <DetailEraport
          eraport={eraport}
          revisiList={revisiList}
          bolehRevisi={bolehRevisi}
          revisiAction={revisiAction}
          reviewCtaLabel={status === "revisi" ? "Tinjau Revisi" : undefined}
          metaSlot={
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {`Dibuat ${formatTanggal(eraport.dibuatPada)} WIB`}
              {eraport.diterbitkanPada
                ? ` · Diterbitkan ${formatTanggal(eraport.diterbitkanPada)} WIB`
                : ""}
            </span>
          }
          extraActions={
            bisaTerbitLangsung ? (
              <form action={terbitAction}>
                <input type="hidden" name="id" value={eraport.id} />
                <Button
                  type="submit"
                  size="sm"
                  variant="outline"
                  className="min-w-[7.5rem] justify-center border-success/40 bg-success-muted/75 text-xs font-semibold text-on-success-muted hover:bg-success-muted md:h-8 md:min-h-8"
                >
                  Terbitkan
                </Button>
              </form>
            ) : status === "terbit" ? (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="min-w-[7.5rem] justify-center text-xs md:h-8 md:min-h-8"
              >
                <Link href={`/dashboard/cetak/pratinjau/${eraport.id}`}>
                  Buka Cetak
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Button>
            ) : undefined
          }
          expandedActions={
            bisaTerbitRevisi ? (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                <span className="text-xs text-muted-foreground">
                  Pastikan catatan revisi di atas telah selesai ditindaklanjuti sebelum menerbitkan.
                </span>
                <form action={terbitAction}>
                  <input type="hidden" name="id" value={eraport.id} />
                  <Button type="submit" size="sm" variant="outline">
                    Terbitkan Setelah Revisi
                  </Button>
                </form>
              </div>
            ) : undefined
          }
        />
      </div>
    </li>
  );
}

/**
 * AC#1 visible-status unified list of Draf E-Raport with telemetry summary, filters, and search.
 */
export function DaftarEraport({
  eraport,
  pesertaMap,
  revisiMap,
  rombelByPeserta,
  bolehTerbit,
  bolehRevisi,
  terbitAction,
  revisiAction,
  sectionHeader,
}: {
  eraport: readonly DrafEraport[];
  pesertaMap: ReadonlyMap<string, PesertaDidik>;
  revisiMap: ReadonlyMap<
    string,
    { id: string; alasan: string; dibuatPada: Date; dibuatOleh: string | null }[]
  >;
  rombelByPeserta?: Readonly<Record<string, string>>;
  bolehTerbit: boolean;
  bolehRevisi: boolean;
  terbitAction: ServerAksi;
  revisiAction: ServerAksi;
  sectionHeader?: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"semua" | StatusEraport>("semua");
  const [rombelFilter, setRombelFilter] = useState("semua");

  const rombelOptions = useMemo(() => {
    if (!rombelByPeserta) return [];
    const seen = new Set<string>();
    for (const row of eraport) {
      const rb = rombelByPeserta[row.pesertaDidikId];
      if (rb) seen.add(rb);
    }
    return Array.from(seen).sort((a, b) => a.localeCompare(b, "id", { numeric: true }));
  }, [eraport, rombelByPeserta]);

  const counts = useMemo(() => {
    let draf = 0;
    let terbit = 0;
    let revisi = 0;
    for (const row of eraport) {
      if (row.status === "terbit") terbit += 1;
      else if (row.status === "revisi") revisi += 1;
      else draf += 1;
    }
    return { draf, terbit, revisi };
  }, [eraport]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return eraport.filter((row) => {
      if (statusFilter !== "semua" && row.status !== statusFilter) return false;
      if (rombelFilter !== "semua") {
        if (rombelByPeserta?.[row.pesertaDidikId] !== rombelFilter) return false;
      }
      if (!q) return true;
      const siswa = pesertaMap.get(row.pesertaDidikId);
      const nama = (siswa?.nama ?? row.pesertaDidikId).toLowerCase();
      const nisn = (siswa?.nisn ?? "").toLowerCase();
      return nama.includes(q) || nisn.includes(q);
    });
  }, [eraport, pesertaMap, query, rombelByPeserta, rombelFilter, statusFilter]);

  if (eraport.length === 0) {
    return (
      <StationEmptyState
        icon={<FileSpreadsheet className="size-5" />}
        title="Belum ada E-Raport."
        description="Buat draf laporan rapor baru melalui formulir di atas saat periode aktif berjalan."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <TelemetryBar
        title="Distribusi Status Penerbitan"
        totalLabel={`${eraport.length} E-Raport`}
        ariaLabel={`Status E-Raport: ${counts.draf} draf, ${counts.terbit} terbit, ${counts.revisi} revisi`}
        segments={[
          { id: "draf", label: "Draf", value: counts.draf, barClass: "bg-slate-400 dark:bg-slate-400" },
          { id: "terbit", label: "Terbit", value: counts.terbit, barClass: "bg-success" },
          { id: "revisi", label: "Revisi", value: counts.revisi, barClass: "bg-warning" },
        ]}
      />

      {sectionHeader}

      <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
        {eraport.length > 1 ? (
          <EraportToolbar
            query={query}
            onQueryChange={setQuery}
            rombelFilter={rombelFilter}
            onRombelChange={setRombelFilter}
            rombelOptions={rombelOptions}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            totalCount={eraport.length}
            counts={counts}
          />
        ) : null}

        {filtered.length === 0 ? (
          <div className="p-4">
            <StationEmptyState
              icon={<Search className="size-5" />}
              title="Tidak ada E-Raport yang cocok."
              description="Ubah kata kunci pencarian atau pilih filter status lain."
              className="py-5"
            />
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((e) => (
              <EraportItemRow
                key={e.id}
                eraport={e}
                pesertaMap={pesertaMap}
                rombelNama={rombelByPeserta?.[e.pesertaDidikId]}
                revisiList={revisiMap.get(e.id) ?? []}
                bolehTerbit={bolehTerbit}
                bolehRevisi={bolehRevisi}
                terbitAction={terbitAction}
                revisiAction={revisiAction}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
