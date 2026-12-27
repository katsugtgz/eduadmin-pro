"use client";

import { ArrowRight, BookOpenText, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { StationNode } from "@/components/ui/transit-line";
import type { StatusDokumenAi } from "@/db/queries/perangkat-ajar";
import type { PerangkatAjar } from "@/db/schema";

import type { ServerAksi } from "./form-perangkat-ajar";
import { LABEL_JENIS, PILIHAN_JENIS } from "./jenis-perangkat";
import { KontrolVerifikasiAi } from "./kontrol-verifikasi-ai";
import { cn } from "@/lib/utils";

const PERANGKAT_DOT_PALETTE = [
  "bg-amber-500",
  "bg-teal-600",
  "bg-slate-500",
  "bg-rose-500",
  "bg-cyan-600",
] as const;

const JENIS_SORT_INDEX: Record<string, number> = Object.fromEntries(
  PILIHAN_JENIS.map((item, idx) => [item.slug, idx])
);

const JENIS_DOT_CLASSES: Record<string, string> = Object.fromEntries(
  PILIHAN_JENIS.map((item, idx) => [
    item.slug,
    PERANGKAT_DOT_PALETTE[idx % PERANGKAT_DOT_PALETTE.length],
  ])
);

const formatterTanggalPendek = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeZone: "Asia/Jakarta",
});

function ekstrakRingkasanKonten(
  konten: unknown
): { label: string; value: string }[] {
  if (typeof konten !== "object" || konten === null) return [];
  const rec = konten as Record<string, unknown>;
  const fields: [string, string][] = [
    ["topik", "Topik"],
    ["tujuan", "Tujuan Pembelajaran"],
    ["alokasiWaktu", "Alokasi Waktu"],
    ["ringkasan", "Ringkasan"],
    ["kompetensi", "Kompetensi"],
  ];
  const out: { label: string; value: string }[] = [];
  for (const [k, label] of fields) {
    const v = rec[k];
    if (typeof v === "string" && v.trim()) {
      out.push({ label, value: v.trim() });
    }
  }
  return out;
}

function bersihJudul(judul: string): string {
  return judul
    .replace(/^MODUL_AJAR\b/i, "Modul Ajar")
    .replace(/^RPP\b/i, "RPP")
    .replace(/^SILABUS\b/i, "Silabus")
    .replace(/^PROTA\b/i, "Prota")
    .replace(/^PROMES\b/i, "Promes");
}

function formatPerangkatMeta(
  item: PerangkatAjar,
  mapelLabel: string,
  tingkatLabel?: string
) {
  const jenisLabel =
    LABEL_JENIS[item.jenis as keyof typeof LABEL_JENIS] ?? item.jenis;
  const semesterLabel =
    item.semester === "genap"
      ? "Semester Genap"
      : item.semester === "ganjil"
        ? "Semester Ganjil"
        : null;
  const scopeLabel =
    item.jenis === "prota" ? "Program Tahunan" : semesterLabel;
  const tanggalDibuat =
    item.dibuatPada instanceof Date
      ? formatterTanggalPendek.format(item.dibuatPada)
      : null;
  const subtitleParts = [
    mapelLabel,
    tingkatLabel,
    scopeLabel,
    tanggalDibuat ? `Dibuat ${tanggalDibuat}` : null,
  ].filter(Boolean);
  return {
    jenisLabel,
    subtitle: subtitleParts.join(" · "),
    detailKonten: ekstrakRingkasanKonten(item.konten),
  };
}

function PerangkatItemCard({
  item,
  bolehUbah,
  verifikasiAction,
  mapelLabel,
  tingkatLabel,
}: {
  item: PerangkatAjar;
  bolehUbah: boolean;
  verifikasiAction: ServerAksi;
  mapelLabel: string;
  tingkatLabel?: string;
}) {
  const [terbuka, setTerbuka] = useState(false);
  const { jenisLabel, subtitle, detailKonten } = formatPerangkatMeta(
    item,
    mapelLabel,
    tingkatLabel
  );

  return (
    <li className="flex flex-col gap-3 px-4 py-3 transition-colors hover:bg-overlay-hover sm:px-5 sm:py-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <StationNode line="docs" size="sm" className="mt-1.5" />
            <div className="flex min-w-0 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base font-bold text-foreground">
                  {bersihJudul(item.judul)}
                </span>
                <Badge variant="secondary" className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      JENIS_DOT_CLASSES[item.jenis] ?? "bg-muted-foreground"
                    )}
                  />
                  {jenisLabel}
                </Badge>
                {item.statusDokumenAi === null ? (
                  <Badge variant="success-muted">Terverifikasi</Badge>
                ) : null}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {subtitle}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pl-6 sm:shrink-0 sm:pl-0">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="text-xs md:h-8 md:min-h-8"
              aria-expanded={terbuka}
              onClick={() => setTerbuka((prev) => !prev)}
            >
              Lihat Ringkasan
              {terbuka ? (
                <ChevronDown className="size-3.5" aria-hidden="true" />
              ) : (
                <ArrowRight className="size-3.5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {terbuka ? (
          <div className="flex flex-col gap-2 rounded-[var(--radius-element)] border border-border bg-muted/30 p-3 text-xs text-muted-foreground sm:ml-6">
            <div className="flex flex-wrap items-center gap-3 font-mono">
              <span>{jenisLabel}</span>
              <span>{mapelLabel}</span>
              {tingkatLabel ? <span>{tingkatLabel}</span> : null}
            </div>
            {detailKonten.length > 0 ? (
              <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {detailKonten.map((d) => (
                  <div key={d.label} className="flex flex-col">
                    <dt className="font-semibold text-foreground">{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>
                Dokumen {jenisLabel} untuk {mapelLabel}
                {tingkatLabel ? ` (${tingkatLabel})` : ""} siap dipakai pada pembelajaran.
              </p>
            )}
          </div>
        ) : null}

        {item.statusDokumenAi !== null ? (
          <KontrolVerifikasiAi
            statusDokumenAi={item.statusDokumenAi as StatusDokumenAi}
            bolehUbah={bolehUbah}
            perangkatAjarId={item.id}
            action={verifikasiAction}
          />
        ) : null}
    </li>
  );
}

/**
 * Daftar Perangkat Ajar — AC#4 per-jenis list with unified search + filter bar.
 */
export function DaftarPerangkatAjar({
  daftar,
  bolehUbah,
  verifikasiAction,
  mapelById,
  tingkatById,
  filterSlot,
}: {
  daftar: readonly PerangkatAjar[];
  bolehUbah: boolean;
  verifikasiAction: ServerAksi;
  mapelById?: Readonly<Record<string, string>>;
  tingkatById?: Readonly<Record<string, string>>;
  filterSlot?: React.ReactNode;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? daftar.filter((p) => {
          const judul = bersihJudul(p.judul).toLowerCase();
          const mapel = (mapelById?.[p.mataPelajaranId] ?? "").toLowerCase();
          const jenis = (
            LABEL_JENIS[p.jenis as keyof typeof LABEL_JENIS] ?? p.jenis
          ).toLowerCase();
          return judul.includes(q) || mapel.includes(q) || jenis.includes(q);
        })
      : daftar;
    return [...matched].sort((a, b) => {
      const idxDiff =
        (JENIS_SORT_INDEX[a.jenis] ?? 99) - (JENIS_SORT_INDEX[b.jenis] ?? 99);
      if (idxDiff !== 0) return idxDiff;
      return bersihJudul(a.judul).localeCompare(bersihJudul(b.judul), "id");
    });
  }, [daftar, mapelById, query]);

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      {filterSlot || daftar.length > 0 ? (
        <div className="flex flex-col gap-2.5 border-b border-border bg-muted/25 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-3.5">
          <div className="relative min-w-0 flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul atau mata pelajaran..."
              aria-label="Cari Perangkat Ajar"
              className="h-10 min-h-10 pl-9 text-sm"
            />
          </div>
          {filterSlot}
        </div>
      ) : null}

      {daftar.length === 0 ? (
        <div className="p-4">
          <StationEmptyState
            icon={<BookOpenText className="size-5" />}
            title="Belum ada Perangkat Ajar."
            description="Buat dokumen baru di bawah atau pilih filter jenis lain untuk melihat arsip."
          />
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-4">
          <StationEmptyState
            icon={<Search className="size-5" />}
            title="Tidak ada dokumen yang cocok."
            description="Ubah kata kunci pencarian atau pilih jenis dokumen lain."
            className="py-5"
          />
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {filtered.map((p) => (
            <PerangkatItemCard
              key={p.id}
              item={p}
              bolehUbah={bolehUbah}
              verifikasiAction={verifikasiAction}
              mapelLabel={mapelById?.[p.mataPelajaranId] ?? "Mata Pelajaran Terkait"}
              tingkatLabel={p.tingkatId ? tingkatById?.[p.tingkatId] : undefined}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
