"use client";

import { Check, Shield } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { MONO_CODE_INPUT_CLASS } from "@/components/ui/input-variants";
import { StationNode } from "@/components/ui/transit-line";
import type { RetensiData } from "@/db/schema";

import type { ServerAksi } from "./form-retensi";

const TABEL_OPTS = ["ptk", "penilaian", "beban_mengajar", "wali_kelas"] as const;

function labelTabel(tabel: string): string {
  switch (tabel) {
    case "ptk":
      return "PTK";
    case "penilaian":
      return "Penilaian";
    case "beban_mengajar":
      return "Beban Mengajar";
    case "wali_kelas":
      return "Wali Kelas";
    default:
      return tabel;
  }
}

function BarisFormRetensi({
  tabel,
  row,
  aturRetensiAction,
}: {
  tabel: string;
  row?: RetensiData;
  aturRetensiAction: ServerAksi;
}) {
  const defaultPeriode = String(row?.periodeBulan ?? 84);
  const defaultKet = row?.keterangan ?? "";
  const [periode, setPeriode] = useState(defaultPeriode);
  const [ket, setKet] = useState(defaultKet);
  const isDirty = periode !== defaultPeriode || ket !== defaultKet;

  return (
    <li className="px-4 py-3 transition-colors hover:bg-overlay-hover sm:px-5">
      <form
        action={aturRetensiAction}
        className="grid grid-cols-1 gap-2.5 lg:grid-cols-[13rem_5.5rem_minmax(0,1fr)_12rem] lg:items-center lg:gap-3"
        aria-label={`Retensi ${tabel}`}
      >
        <input type="hidden" name="tabel" value={tabel} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-foreground">
            <StationNode line="gov" size="sm" />
            {labelTabel(tabel)}
          </span>
          {row ? (
            <span className="pl-5 font-mono text-[11px] text-muted-foreground tabular-nums">
              Periode saat ini: {row.periodeBulan} bulan
              {row.periodeBulan % 12 === 0
                ? ` (${row.periodeBulan / 12} thn)`
                : ""}
            </span>
          ) : (
            <span className="pl-5 text-[11px] text-muted-foreground">
              Bawaan: 84 bulan (7 thn)
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`periode-${tabel}`}
            className="text-[11px] font-medium text-muted-foreground lg:sr-only"
          >
            Periode (bln) · Wajib
          </label>
          <div className="relative">
            <Input
              id={`periode-${tabel}`}
              name="periodeBulan"
              type="number"
              min="1"
              value={periode}
              onChange={(e) => setPeriode(e.target.value)}
              aria-label="Periode (Bulan)"
              className={`h-9 min-h-9 w-full pr-10 text-right ${MONO_CODE_INPUT_CLASS}`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-xs text-muted-foreground"
            >
              bln
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label
            htmlFor={`ket-${tabel}`}
            className="text-[11px] font-medium text-muted-foreground lg:sr-only"
          >
            Keterangan (Opsional)
          </label>
          <Input
            id={`ket-${tabel}`}
            name="keterangan"
            type="text"
            value={ket}
            onChange={(e) => setKet(e.target.value)}
            placeholder="Catatan retensi (opsional)..."
            aria-label="Keterangan"
            className="h-9 min-h-9 text-sm"
          />
        </div>
        <div className="flex items-center justify-between gap-2 lg:justify-end">
          {isDirty ? (
            <span className="inline-flex items-center rounded-full border border-warning/45 bg-warning-muted px-2 py-0.5 font-sans text-[11px] font-semibold text-on-warning-muted whitespace-nowrap">
              Belum disimpan
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success-muted/75 px-2 py-0.5 font-sans text-[11px] font-semibold text-on-success-muted whitespace-nowrap">
              <Check className="size-3 shrink-0" aria-hidden="true" />
              Tersimpan
            </span>
          )}
          <Button
            type="submit"
            size="sm"
            variant="default"
            disabled={!isDirty}
            className="h-8 min-h-8 shrink-0 px-3 text-xs"
          >
            Simpan
          </Button>
        </div>
      </form>
    </li>
  );
}

/**
 * Retensi Data display + management form with dirty-state Simpan gating.
 */
export function DaftarRetensi({
  retensi,
  bolehKelola,
  aturRetensiAction,
}: {
  retensi: readonly RetensiData[];
  bolehKelola: boolean;
  aturRetensiAction: ServerAksi;
}) {
  const existing = new Map(retensi.map((r) => [r.tabel, r]));

  return (
    <div className="flex flex-col gap-3">
      {retensi.length === 0 && !bolehKelola && (
        <StationEmptyState
          icon={<Shield className="size-5" />}
          title="Belum ada kebijakan retensi."
          description="Admin belum menetapkan jangka waktu penyimpanan khusus per kategori."
        />
      )}

      {bolehKelola && (
        <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          <div
            aria-hidden="true"
            className="hidden border-b border-border bg-muted/45 px-5 py-2 text-xs font-semibold text-muted-foreground lg:grid lg:grid-cols-[13rem_5.5rem_minmax(0,1fr)_12rem] lg:gap-3"
          >
            <span>Kategori Data</span>
            <span>Masa Retensi</span>
            <span>Catatan Kebijakan</span>
            <span className="text-right">Status &amp; Aksi</span>
          </div>
          <ul className="divide-y divide-border">
            {TABEL_OPTS.map((tabel) => (
              <BarisFormRetensi
                key={tabel}
                tabel={tabel}
                row={existing.get(tabel)}
                aturRetensiAction={aturRetensiAction}
              />
            ))}
          </ul>
          <p className="border-t border-border bg-muted/25 px-4 py-2 text-xs text-muted-foreground sm:px-5">
            Ubah masa retensi atau catatan pada baris terkait untuk mengaktifkan tombol Simpan.
          </p>
        </div>
      )}

      {!bolehKelola && retensi.length > 0 && (
        <ul className="flex flex-col gap-2">
          {retensi.map((r) => (
            <li key={r.id}>
              <StationPanel className="flex flex-wrap items-center justify-between gap-2 p-4">
                <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-foreground">
                  <StationNode line="gov" size="sm" />
                  {labelTabel(r.tabel)}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  Periode (Bulan): {r.periodeBulan}
                  {r.keterangan ? ` · ${r.keterangan}` : ""}
                </span>
              </StationPanel>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
