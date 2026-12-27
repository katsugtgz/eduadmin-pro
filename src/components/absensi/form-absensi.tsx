import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { PesertaDidik } from "@/db/schema";

import type { AbsensiExisting, ServerAksi } from "./types";

/**
 * Per-student Absensi entry for one (rombonganBelajar, tanggal).
 * Uses accessible 16px Select and Input primitives (`min-h-11`).
 */
export function FormAbsensi({
  action,
  actionUbah,
  rombonganBelajarId,
  tanggal,
  peserta,
  existing,
}: {
  action: ServerAksi;
  actionUbah: ServerAksi;
  rombonganBelajarId: string;
  tanggal: string;
  peserta: readonly PesertaDidik[];
  existing: ReadonlyMap<string, AbsensiExisting>;
}) {
  if (peserta.length === 0) {
    return (
      <StationEmptyState
        title="Belum ada Peserta Didik"
        description="Belum ada Peserta Didik yang terdaftar pada Rombongan Belajar ini."
      />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      {peserta.map((p) => {
        const row = existing.get(p.id);
        const aksi = row ? actionUbah : action;
        return (
          <li key={p.id}>
            <StationPanel className="h-full">
              <form action={aksi} className="flex h-full flex-col justify-between gap-4">
                <input type="hidden" name="rombonganBelajarId" value={rombonganBelajarId} />
                <input type="hidden" name="tanggal" value={tanggal} />
                <input type="hidden" name="pesertaDidikId" value={p.id} />
                {row && <input type="hidden" name="id" value={row.id} />}

                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <span className="font-display text-base font-bold text-foreground">
                      {p.nama}
                    </span>
                    {row ? (
                      <Badge variant={row.metodeInput === "qr" ? "line-ops" : "secondary"}>
                        Metode Input: {row.metodeInput === "qr" ? "QR" : "Manual"}
                        {row.sumberQr ? " (koreksi)" : ""}
                      </Badge>
                    ) : (
                      <Badge variant="outline">Belum dicatat</Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`status-${p.id}`}
                        className="text-xs font-medium text-muted-foreground"
                      >
                        Status Kehadiran
                      </label>
                      <Select
                        id={`status-${p.id}`}
                        name="statusKehadiran"
                        defaultValue={row?.statusKehadiran ?? "hadir"}
                      >
                        <option value="hadir">Hadir</option>
                        <option value="izin">Izin</option>
                        <option value="sakit">Sakit</option>
                        <option value="alpa">Alpa</option>
                      </Select>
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
                        defaultValue={row?.catatan ?? ""}
                        aria-label="Catatan"
                        placeholder="Opsional (mis. keterangan surat)"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant={row ? "outline" : "default"}
                  className="w-full sm:w-fit"
                >
                  {row ? "Ubah Absensi" : "Catat Absensi"}
                </Button>
              </form>
            </StationPanel>
          </li>
        );
      })}
    </ul>
  );
}
