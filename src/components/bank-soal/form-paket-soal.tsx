import { FolderPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

import type { ServerAksi } from "./form-butir-soal";

/**
 * Form to create a Paket Soal with accessible 16px controls.
 */
export function FormPaketSoal({
  action,
  mataPelajaran,
  tingkat,
  tahunAjaran,
}: {
  action: ServerAksi;
  mataPelajaran: readonly { id: string; nama: string }[];
  tingkat: readonly { id: string; nama: string }[];
  tahunAjaran: readonly { id: string; nama: string }[];
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
            <FolderPlus className="size-3.5" aria-hidden="true" />
            Kompilasi Paket
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Buat Paket Soal
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Rakit Butir Soal menjadi satu Paket untuk satu periode penilaian.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="paket-nama" className="text-sm font-medium text-foreground">
              Nama Paket
            </label>
            <Input id="paket-nama" name="nama" type="text" required />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="paket-mapel" className="text-sm font-medium text-foreground">
              Mata Pelajaran
            </label>
            <Select id="paket-mapel" name="mataPelajaranId" defaultValue="">
              <option value="" disabled>
                Pilih Mata Pelajaran
              </option>
              {mataPelajaran.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="paket-tingkat" className="text-sm font-medium text-foreground">
              Tingkat (opsional)
            </label>
            <Select id="paket-tingkat" name="tingkatId" defaultValue="">
              <option value="">Tanpa Tingkat</option>
              {tingkat.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="paket-ta" className="text-sm font-medium text-foreground">
              Tahun Ajaran
            </label>
            <Select id="paket-ta" name="tahunAjaranId" defaultValue="">
              <option value="" disabled>
                Pilih Tahun Ajaran
              </option>
              {tahunAjaran.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="paket-semester"
              className="text-sm font-medium text-foreground"
            >
              Semester (opsional)
            </label>
            <Select id="paket-semester" name="semester" defaultValue="">
              <option value="">Tanpa Semester</option>
              <option value="ganjil">Ganjil</option>
              <option value="genap">Genap</option>
            </Select>
          </div>
        </div>

        <Button type="submit" className="w-fit">
          Simpan Paket Soal
        </Button>
      </form>
    </StationPanel>
  );
}
