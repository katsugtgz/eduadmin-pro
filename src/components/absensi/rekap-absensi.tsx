import { CalendarCheck } from "lucide-react";

import {
  DataTableShell,
  StationEmptyState,
  TelemetryBar,
} from "@/components/ui/data-table";
import type { RekapAbsensi } from "@/db/queries/absensi";

/**
 * AC#4 — Rekap Absensi display with OpenDota-inspired stacked attendance
 * breakdown bar above a sticky-header DataTableShell.
 */
export function RekapAbsensiTable({
  rekap,
  pesertaNama,
}: {
  rekap: ReadonlyMap<string, RekapAbsensi>;
  pesertaNama: ReadonlyMap<string, string>;
}) {
  if (rekap.size === 0) {
    return (
      <StationEmptyState
        icon={<CalendarCheck className="size-5" />}
        title="Belum ada Absensi"
        description="Catat kehadiran hari pertama pada Rombongan Belajar ini untuk melihat rekapitulasi siswa."
      />
    );
  }

  const rows = Array.from(rekap.entries()).toSorted(([aId], [bId]) => {
    const aNama = pesertaNama.get(aId) ?? "—";
    const bNama = pesertaNama.get(bId) ?? "—";
    return aNama < bNama ? -1 : aNama > bNama ? 1 : 0;
  });

  const totals = rows.reduce(
    (acc, [, r]) => ({
      hadir: acc.hadir + r.hadir,
      izin: acc.izin + r.izin,
      sakit: acc.sakit + r.sakit,
      alpa: acc.alpa + r.alpa,
      total: acc.total + r.total,
    }),
    { hadir: 0, izin: 0, sakit: 0, alpa: 0, total: 0 }
  );

  return (
    <div className="flex flex-col gap-4">
      <TelemetryBar
        title="Distribusi Kehadiran Rombongan Belajar"
        totalLabel={`${totals.total} catatan`}
        ariaLabel={`Distribusi absensi: ${totals.hadir} Hadir, ${totals.izin} Izin, ${totals.sakit} Sakit, ${totals.alpa} Alpa`}
        segments={[
          { id: "hadir", label: "Hadir", value: totals.hadir, barClass: "bg-success" },
          { id: "izin", label: "Izin", value: totals.izin, barClass: "bg-info" },
          { id: "sakit", label: "Sakit", value: totals.sakit, barClass: "bg-warning" },
          { id: "alpa", label: "Alpa", value: totals.alpa, barClass: "bg-destructive" },
        ]}
      />

      <DataTableShell label="Rekap absensi per Peserta Didik">
        <thead className="sticky top-0 z-10 border-b border-border bg-muted/60 text-xs font-semibold text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3">
              Nama
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Hadir
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Izin
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Sakit
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Alpa
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Total
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(([pdId, r]) => {
            const pctHadir = r.total > 0 ? Math.round((r.hadir / r.total) * 100) : 0;
            return (
              <tr
                key={pdId}
                className="transition-colors hover:bg-overlay-hover"
              >
                <td className="px-4 py-3.5 font-medium text-foreground">
                  <div className="flex flex-col gap-1">
                    <span>{pesertaNama.get(pdId) ?? "—"}</span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-24 overflow-hidden rounded-full bg-muted"
                    >
                      <span
                        className="block h-full rounded-full bg-line-ops"
                        style={{ width: `${pctHadir}%` }}
                      />
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums text-on-success-muted">
                  {r.hadir}
                </td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                  {r.izin}
                </td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                  {r.sakit}
                </td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums text-on-destructive-muted">
                  {r.alpa}
                </td>
                <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-accent">
                  {r.total}
                </td>
              </tr>
            );
          })}
        </tbody>
      </DataTableShell>
    </div>
  );
}
