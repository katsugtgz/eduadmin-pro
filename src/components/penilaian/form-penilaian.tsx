import { ClipboardPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

import type { ServerAksi } from "./form-komponen-nilai";

/**
 * Form to add a Penilaian (individual assessment) within a Komponen Nilai.
 */
export function FormPenilaian({
  action,
  komponenNilaiId,
}: {
  action: ServerAksi;
  komponenNilaiId: string;
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-4">
        <input type="hidden" name="komponenNilaiId" value={komponenNilaiId} />

        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
            <ClipboardPlus className="size-3.5" aria-hidden="true" />
            Penilaian Baru
          </p>
          <h3 className="font-display text-lg tracking-tight text-foreground">
            Tambah Penilaian
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Penilaian individu (mis. Tugas 1, Ujian Tengah Semester) di dalam
            Komponen Nilai terpilih.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pen-nama" className="text-sm font-medium text-foreground">
              Nama
            </label>
            <Input
              id="pen-nama"
              name="nama"
              type="text"
              required
              placeholder="Misal: Tugas 1"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="pen-tanggal"
              className="text-sm font-medium text-foreground"
            >
              Tanggal
            </label>
            <Input id="pen-tanggal" name="tanggal" type="date" required />
          </div>
        </div>

        <Button type="submit" className="w-fit">
          Tambah Penilaian
        </Button>
      </form>
    </StationPanel>
  );
}
