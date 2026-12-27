import { Trash2, UserCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { StationNode } from "@/components/ui/transit-line";

import type { ServerAksi } from "./form-beban-mengajar-baru";

/**
 * An enriched "view" row for a Wali Kelas assignment.
 */
export interface BarisWaliKelas {
  readonly id: string;
  readonly ptkNama: string;
  readonly rombonganBelajarNama: string;
}

/**
 * Read-only or manageable list of Wali Kelas assignments.
 */
export function DaftarWaliKelas({
  wali,
  bolehKelola,
  hapusAction,
  mapelCountByRombel,
  tingkatByRombel,
}: {
  wali: readonly BarisWaliKelas[];
  bolehKelola: boolean;
  hapusAction: ServerAksi;
  mapelCountByRombel?: Readonly<Record<string, number>>;
  tingkatByRombel?: Readonly<Record<string, string>>;
}) {
  if (wali.length === 0) {
    return (
      <StationEmptyState
        icon={<UserCheck className="size-5" />}
        title="Belum ada Wali Kelas."
        description="Tetapkan guru wali untuk setiap rombongan belajar pada formulir di atas."
      />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {wali.map((row) => {
        const mapelCount = mapelCountByRombel?.[row.rombonganBelajarNama] ?? 0;
        return (
          <li key={row.id}>
            <StationPanel className="flex h-full flex-col justify-between gap-3 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex flex-wrap items-center gap-1.5">
                  <StationNode
                    line="academic"
                    size="sm"
                    interchange={mapelCount > 0}
                    className={
                      mapelCount === 0
                        ? "border-warning bg-warning-muted"
                        : undefined
                    }
                  />
                  <Badge variant="line-academic">
                    Wali {row.rombonganBelajarNama}
                  </Badge>
                  {mapelCount > 0 ? (
                    <Badge variant="secondary" className="font-mono text-[11px]">
                      {mapelCount} mapel kelas
                    </Badge>
                  ) : (
                    <Badge variant="warning-muted" className="font-mono text-[11px]">
                      0 mapel kelas
                    </Badge>
                  )}
                </span>
                {bolehKelola && (
                  <form action={hapusAction}>
                    <input type="hidden" name="id" value={row.id} />
                    <Button
                      type="submit"
                      variant="destructive-outline"
                      size="sm"
                      className="h-8 min-h-8 min-w-0 shrink-0 px-2.5 text-xs font-medium"
                      aria-label={`Hapus Wali ${row.rombonganBelajarNama} (${row.ptkNama})`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Hapus
                    </Button>
                  </form>
                )}
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-display text-base font-bold text-foreground">
                  {row.ptkNama}
                </span>
                <span className="text-xs text-muted-foreground">
                  {tingkatByRombel?.[row.rombonganBelajarNama]
                    ? `${tingkatByRombel[row.rombonganBelajarNama]} · Wali kelas aktif`
                    : "Wali kelas aktif"}
                </span>
              </div>
            </StationPanel>
          </li>
        );
      })}
    </ul>
  );
}
