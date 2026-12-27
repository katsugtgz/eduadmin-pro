import { ClipboardPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Select } from "@/components/ui/select";
import type { MataPelajaran, Ptk, RombonganBelajar, Tingkat } from "@/db/schema";

/** Server action reference for Beban Mengajar forms. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to add a new Beban Mengajar (teaching load) with accessible 16px controls.
 */
export function FormBebanMengajarBaru({
  action,
  ptks,
  mapel,
  rombels,
  tingkats,
}: {
  action: ServerAksi;
  ptks: readonly Ptk[];
  mapel: readonly MataPelajaran[];
  rombels: readonly RombonganBelajar[];
  tingkats: readonly Tingkat[];
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-academic-fg uppercase">
            <ClipboardPlus className="size-3.5" aria-hidden="true" />
            Penugasan Guru
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Tambah Beban Mengajar
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tambah Beban Mengajar untuk periode Tahun Ajaran dan Semester aktif.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="beban-ptk" className="text-sm font-medium text-foreground">
              Guru/PTK
            </label>
            <Select id="beban-ptk" name="ptkId" required defaultValue="">
              <option value="" disabled>
                Pilih Guru / PTK
              </option>
              {ptks.map((ptk) => (
                <option key={ptk.id} value={ptk.id}>
                  {ptk.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="beban-mapel" className="text-sm font-medium text-foreground">
              Mata Pelajaran
            </label>
            <Select
              id="beban-mapel"
              name="mataPelajaranId"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih Mata Pelajaran
              </option>
              {mapel.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="beban-rombel" className="text-sm font-medium text-foreground">
              Rombongan Belajar
            </label>
            <Select
              id="beban-rombel"
              name="rombonganBelajarId"
              defaultValue=""
            >
              <option value="">Semua / Tanpa Rombel</option>
              {rombels.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="beban-tingkat" className="text-sm font-medium text-foreground">
              Tingkat
            </label>
            <Select id="beban-tingkat" name="tingkatId" defaultValue="">
              <option value="">Semua / Tanpa Tingkat</option>
              {tingkats.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Pilih salah satu: Rombongan Belajar atau Tingkat.
        </p>

        <Button type="submit" className="w-fit">
          Tambah Beban Mengajar
        </Button>
      </form>
    </StationPanel>
  );
}
