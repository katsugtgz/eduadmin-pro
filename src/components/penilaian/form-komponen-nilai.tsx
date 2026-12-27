import { Layers } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

/** Server action reference for Penilaian forms. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to add a Komponen Nilai (UTS / UAS / Tugas Harian) with 16px controls.
 */
export function FormKomponenNilai({
  action,
  bebanMengajarId,
}: {
  action: ServerAksi;
  bebanMengajarId: string;
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-4">
        <input type="hidden" name="bebanMengajarId" value={bebanMengajarId} />

        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
            <Layers className="size-3.5" aria-hidden="true" />
            Struktur Bobot
          </p>
          <h3 className="font-display text-lg tracking-tight text-foreground">
            Tambah Komponen Nilai
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Komponen (mis. UTS, UAS, Tugas Harian) dengan bobot untuk perhitungan
            Nilai Akhir.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="kn-nama" className="text-sm font-medium text-foreground">
              Nama
            </label>
            <Input id="kn-nama" name="nama" type="text" required placeholder="Misal: UTS" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="kn-bobot" className="text-sm font-medium text-foreground">
              Bobot
            </label>
            <Input
              id="kn-bobot"
              name="bobot"
              type="number"
              step="any"
              min="0"
              inputMode="decimal"
              required
              placeholder="30"
            />
          </div>
        </div>

        <Button type="submit" className="w-fit">
          Tambah Komponen Nilai
        </Button>
      </form>
    </StationPanel>
  );
}
