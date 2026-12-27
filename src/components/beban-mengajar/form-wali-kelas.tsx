import { UserCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Select } from "@/components/ui/select";
import type { Ptk, RombonganBelajar } from "@/db/schema";

import type { ServerAksi } from "./form-beban-mengajar-baru";

/**
 * Form to assign or reassign a Wali Kelas for a Rombongan Belajar.
 */
export function FormWaliKelas({
  action,
  ptks,
  rombels,
}: {
  action: ServerAksi;
  ptks: readonly Ptk[];
  rombels: readonly RombonganBelajar[];
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-academic-fg uppercase">
            <UserCheck className="size-3.5" aria-hidden="true" />
            Wali Kelas
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Tetapkan Wali Kelas
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tetapkan Wali Kelas untuk sebuah Rombongan Belajar pada periode
            aktif.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wali-ptk" className="text-sm font-medium text-foreground">
              Guru/PTK
            </label>
            <Select id="wali-ptk" name="ptkId" required defaultValue="">
              <option value="" disabled>
                — Pilih Guru/PTK —
              </option>
              {ptks.map((ptk) => (
                <option key={ptk.id} value={ptk.id}>
                  {ptk.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="wali-rombel" className="text-sm font-medium text-foreground">
              Rombongan Belajar
            </label>
            <Select
              id="wali-rombel"
              name="rombonganBelajarId"
              required
              defaultValue=""
            >
              <option value="" disabled>
                — Pilih Rombongan Belajar —
              </option>
              {rombels.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <Button type="submit" className="w-fit">
          Tetapkan Wali Kelas
        </Button>
      </form>
    </StationPanel>
  );
}
