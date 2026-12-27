import { BarChart3 } from "lucide-react";

import { DataTableShell, StationEmptyState } from "@/components/ui/data-table";
import type { NilaiAkhirPesertaDidik } from "@/db/queries/nilai-peserta-didik";
import { cn } from "@/lib/utils";

function warnaBarNilai(skor: number): string {
  if (skor >= 80) return "bg-success";
  if (skor >= 60) return "bg-info";
  return "bg-warning";
}

/**
 * AC#3 — Nilai Akhir derivation table with OpenDota-inspired tabular score meter
 * and expandable auditable component breakdown.
 */
export function DaftarNilaiAkhir({
  nilaiAkhir,
  pesertaNama,
}: {
  nilaiAkhir: readonly NilaiAkhirPesertaDidik[];
  pesertaNama: ReadonlyMap<string, string>;
}) {
  if (nilaiAkhir.length === 0) {
    return (
      <StationEmptyState
        icon={<BarChart3 className="size-5" />}
        title="Belum ada Nilai Akhir."
        description="Masukkan skor pada salah satu komponen di atas agar rata-rata tertimbang otomatis dihitung."
      />
    );
  }

  return (
    <DataTableShell label="Daftar Nilai Akhir">
      <thead className="sticky top-0 z-10 border-b border-border bg-muted/60 text-xs font-semibold text-muted-foreground">
        <tr>
          <th scope="col" className="px-4 py-3.5">
            Nama
          </th>
          <th scope="col" className="w-56 px-4 py-3.5">
            Nilai Akhir
          </th>
          <th scope="col" className="px-4 py-3.5">
            Rincian
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {nilaiAkhir.map((n) => {
          const pct = Math.max(0, Math.min(100, Number(n.nilaiAkhir) || 0));
          return (
            <tr
              key={n.pesertaDidikId}
              className="align-top transition-colors hover:bg-overlay-hover"
            >
              <td className="px-4 py-3.5 font-semibold text-foreground">
                {pesertaNama.get(n.pesertaDidikId) ?? "—"}
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="min-w-[2.5rem] font-display text-base font-bold text-foreground tabular-nums">
                    {n.nilaiAkhir}
                  </span>
                  <div
                    aria-hidden="true"
                    className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
                  >
                    <div
                      style={{ width: `${pct}%` }}
                      className={cn(
                        "h-full rounded-full transition-[width] duration-300",
                        warnaBarNilai(pct)
                      )}
                    />
                  </div>
                </div>
              </td>
              <td className="px-4 py-3.5">
                <details>
                  <summary className="cursor-pointer font-mono text-xs font-medium text-accent underline-offset-4 hover:underline">
                    Rincian ({n.rincian.length} komponen)
                  </summary>
                  <ul className="mt-2 flex flex-col gap-1 border-t border-border/60 pt-2">
                    {n.rincian.map((r) => (
                      <li
                        key={r.komponenNilaiId}
                        className="font-mono text-xs text-muted-foreground tabular-nums"
                      >
                        {r.nama} · Bobot: {r.bobot} · Rata-rata:{" "}
                        {r.rataRata ?? "—"}
                      </li>
                    ))}
                  </ul>
                </details>
              </td>
            </tr>
          );
        })}
      </tbody>
    </DataTableShell>
  );
}
