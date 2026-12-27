"use client";

import { Archive, ArrowRight, KeyRound, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { StationNode } from "@/components/ui/transit-line";
import type { JenisButirSoal } from "@/db/queries/bank-soal";
import type { ButirSoal } from "@/db/schema";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-butir-soal";
import { LABEL_JENIS_BUTIR } from "./jenis-butir";

const LABEL_STATUS: Record<string, string> = {
  aktif: "Aktif",
  arsip: "Arsip",
};

const MAPEL_DOT_CLASSES = [
  "bg-amber-500",
  "bg-teal-600",
  "bg-slate-500",
  "bg-rose-500",
  "bg-cyan-600",
] as const;

function ButirItemCard({
  butir,
  mapelNama,
  tingkatNama,
  bolehUbah,
  arsipkanAction,
  baseHref,
}: {
  butir: ButirSoal;
  mapelNama?: string;
  tingkatNama?: string;
  bolehUbah: boolean;
  arsipkanAction: ServerAksi;
  baseHref: string;
}) {
  const jenis = butir.jenis as JenisButirSoal;
  const metaTail = [mapelNama, tingkatNama, LABEL_JENIS_BUTIR[jenis]]
    .filter(Boolean)
    .join(" · ");
  return (
    <li className="flex flex-col gap-2 px-4 py-2.5 transition-colors hover:bg-overlay-hover sm:px-5 sm:py-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <StationNode line="docs" size="sm" className="mt-1.5" />
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="font-display text-sm font-bold text-foreground sm:text-base">
                {butir.pertanyaan}
              </span>
              <span className="flex flex-wrap items-center gap-2">
                {metaTail ? (
                  <span className="font-mono text-xs text-muted-foreground">
                    {metaTail}
                  </span>
                ) : null}
                <Badge variant={butir.status === "aktif" ? "success-muted" : "secondary"}>
                  {LABEL_STATUS[butir.status]}
                </Badge>
                {butir.drafAiId ? (
                  <Badge variant="outline" className="font-mono text-[11px] text-muted-foreground">
                    Sumber: AI
                  </Badge>
                ) : null}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pl-6 sm:shrink-0 sm:pl-0">
            <details className="group inline-flex items-center">
              <summary className="inline-flex min-h-9 cursor-pointer list-none items-center gap-1 rounded-[var(--radius-element)] border border-border-control bg-card px-2.5 py-1 text-xs font-medium text-foreground shadow-2xs transition-colors hover:border-foreground/50 hover:bg-overlay-hover md:h-8 md:min-h-8 [&::-webkit-details-marker]:hidden">
                <KeyRound className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="group-open:hidden">Lihat Kunci</span>
                <span className="hidden text-foreground group-open:inline">
                  Kunci: {butir.kunciJawaban}
                </span>
              </summary>
            </details>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="px-2.5 text-xs md:h-8 md:min-h-8"
            >
              <Link href={`${baseHref}${baseHref.includes("?") ? "&" : "?"}butirId=${butir.id}`}>
                Lihat Detail
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
            {bolehUbah ? (
              <>
                <span
                  aria-hidden="true"
                  className="mx-0.5 hidden h-5 w-px bg-foreground/20 dark:bg-white/25 sm:inline-block"
                />
                <form action={arsipkanAction} className="inline-block">
                  <input type="hidden" name="id" value={butir.id} />
                  <Button
                    type="submit"
                    size="sm"
                    variant="ghost"
                    className="border border-transparent px-2 text-xs text-muted-foreground hover:border-warning/45 hover:bg-warning-muted hover:text-on-warning-muted md:h-8 md:min-h-8"
                  >
                    <Archive className="size-3.5" aria-hidden="true" />
                    Arsipkan
                  </Button>
                </form>
              </>
            ) : null}
          </div>
        </div>
    </li>
  );
}

/**
 * List of Butir Soal visible in the active tenant with live search & subject facets.
 */
export function DaftarButirSoal({
  butir,
  mapelNames,
  tingkatNames,
  bolehBuat,
  bolehUbah,
  arsipkanAction,
  baseHref,
  initialQuery = "",
  resetHref,
}: {
  butir: readonly ButirSoal[];
  mapelNames?: Readonly<Record<string, string>>;
  tingkatNames?: Readonly<Record<string, string>>;
  bolehBuat: boolean;
  bolehUbah: boolean;
  arsipkanAction: ServerAksi;
  baseHref: string;
  initialQuery?: string;
  resetHref?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [mapelFilter, setMapelFilter] = useState<string>("semua");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const mapelOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of butir) {
      counts.set(b.mataPelajaranId, (counts.get(b.mataPelajaranId) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([id, count]) => ({
        id,
        label: mapelNames?.[id] ?? "Lainnya",
        count,
      }))
      .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
  }, [butir, mapelNames]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return butir.filter((b) => {
      if (mapelFilter !== "semua" && b.mataPelajaranId !== mapelFilter) {
        return false;
      }
      if (!q) return true;
      const mapelLabel = (mapelNames?.[b.mataPelajaranId] ?? "").toLowerCase();
      const tingkatLabel = b.tingkatId
        ? (tingkatNames?.[b.tingkatId] ?? "").toLowerCase()
        : "";
      return (
        b.pertanyaan.toLowerCase().includes(q) ||
        mapelLabel.includes(q) ||
        tingkatLabel.includes(q)
      );
    });
  }, [butir, mapelFilter, mapelNames, query, tingkatNames]);

  if (butir.length === 0) {
    return (
      <KosongDenganTautan
        pesan="Belum ada Butir Soal."
        href={bolehBuat ? "#form-butir-soal" : undefined}
        labelTautan={bolehBuat ? "Tambah Soal" : undefined}
      />
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * pageSize;
  const pageRows = filtered.slice(pageStart, pageStart + pageSize);

  const hasLocalFilter = query.trim().length > 0 || mapelFilter !== "semua";

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <div className="flex flex-col gap-2.5 border-b border-border bg-muted/25 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-3.5">
        <div className="relative min-w-0 flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Cari soal atau topik..."
            aria-label="Cari Butir Soal"
            className="h-10 min-h-10 pl-9 text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Saring berdasarkan mata pelajaran">
          <button
            type="button"
            onClick={() => {
              setMapelFilter("semua");
              setPage(1);
            }}
            className={cn(
              "inline-flex min-h-9 items-center rounded-full border px-3 text-xs font-semibold transition-colors",
              mapelFilter === "semua"
                ? "border-primary bg-primary text-primary-foreground shadow-warm"
                : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
            )}
          >
            Semua ({butir.length})
          </button>
          {mapelOptions.map((opt, idx) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setMapelFilter(opt.id);
                setPage(1);
              }}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors",
                mapelFilter === opt.id
                  ? "border-primary bg-primary text-primary-foreground shadow-warm"
                  : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  MAPEL_DOT_CLASSES[idx % MAPEL_DOT_CLASSES.length]
                )}
              />
              {opt.label} ({opt.count})
            </button>
          ))}
          {resetHref ? (
            <Button asChild variant="outline" size="sm" className="h-9 min-h-9 px-2.5 text-xs">
              <Link href={resetHref}>Reset</Link>
            </Button>
          ) : hasLocalFilter ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 min-h-9 px-2.5 text-xs"
              onClick={() => {
                setQuery("");
                setMapelFilter("semua");
                setPage(1);
              }}
            >
              Reset
            </Button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-4">
          <StationEmptyState
            icon={<Search className="size-5" />}
            title="Tidak ada butir soal yang cocok."
            description="Ubah kata kunci pencarian atau pilih mata pelajaran lain."
            className="py-5"
          />
        </div>
      ) : (
        <>
          <ul className="divide-y divide-border">
            {pageRows.map((b) => (
              <ButirItemCard
                key={b.id}
                butir={b}
                mapelNama={mapelNames?.[b.mataPelajaranId]}
                tingkatNama={b.tingkatId ? tingkatNames?.[b.tingkatId] : undefined}
                bolehUbah={bolehUbah}
                arsipkanAction={arsipkanAction}
                baseHref={baseHref}
              />
            ))}
          </ul>
          {filtered.length > pageSize ? (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/25 px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
              <span className="font-mono tabular-nums">
                {`Menampilkan ${pageStart + 1}–${Math.min(filtered.length, pageStart + pageRows.length)} dari ${filtered.length} butir soal`}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="h-8 min-h-8 px-2.5 text-xs"
                >
                  Sebelumnya
                </Button>
                <span className="px-1 font-mono text-xs font-medium text-foreground tabular-nums">
                  {safePage} / {totalPages}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="h-8 min-h-8 px-2.5 text-xs"
                >
                  Berikutnya
                </Button>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
