import { Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import type { PesertaDidik } from "@/db/schema";

import type { ServerAksi } from "./form-komponen-nilai";

/** Existing nilai row for prefill. */
export interface NilaiExisting {
  readonly nilai: string | null;
  readonly catatan: string | null;
}

/**
 * Per-student Nilai entry for one Penilaian with 16px controls.
 */
export function FormNilai({
  action,
  penilaianId,
  peserta,
  nilaiMap,
}: {
  action: ServerAksi;
  penilaianId: string;
  peserta: readonly PesertaDidik[];
  nilaiMap: ReadonlyMap<string, NilaiExisting>;
}) {
  if (peserta.length === 0) {
    return (
      <StationEmptyState
        icon={<Users className="size-5" />}
        title="Belum ada Peserta Didik."
        description="Tambahkan siswa pada modul Akademik agar dapat dimasukkan skor penugasan."
      />
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {peserta.map((p) => {
        const existing = nilaiMap.get(p.id);
        return (
          <li key={p.id}>
            <StationPanel className="p-4 sm:p-5">
              <form
                action={action}
                className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1.25fr)_auto] md:items-end"
              >
                <input type="hidden" name="penilaianId" value={penilaianId} />
                <input type="hidden" name="pesertaDidikId" value={p.id} />

                <div className="flex flex-col gap-0.5 self-center">
                  <span className="font-display text-sm font-bold text-foreground sm:text-base">
                    {p.nama}
                  </span>
                  {p.nisn ? (
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      NISN {p.nisn}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`nilai-${p.id}`}
                    className="text-xs font-medium text-muted-foreground"
                  >
                    Nilai
                  </label>
                  <Input
                    id={`nilai-${p.id}`}
                    name="nilai"
                    type="number"
                    min="0"
                    max="100"
                    step="any"
                    inputMode="decimal"
                    defaultValue={existing?.nilai ?? ""}
                    aria-label="Nilai"
                    className="tabular-nums"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`catatan-${p.id}`}
                    className="text-xs font-medium text-muted-foreground"
                  >
                    Catatan
                  </label>
                  <Input
                    id={`catatan-${p.id}`}
                    name="catatan"
                    type="text"
                    defaultValue={existing?.catatan ?? ""}
                    aria-label="Catatan"
                    placeholder="Catatan umpan balik (opsional)"
                  />
                </div>

                <Button type="submit" size="sm" className="w-fit md:h-11">
                  Simpan Nilai
                </Button>
              </form>
            </StationPanel>
          </li>
        );
      })}
    </ul>
  );
}
