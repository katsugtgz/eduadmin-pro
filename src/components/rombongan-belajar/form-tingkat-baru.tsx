import { Layers } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";

export type ServerAksi = (formData: FormData) => Promise<void> | void;

export function FormTingkatBaru({ action }: { action: ServerAksi }) {
  return (
    <StationPanel className="h-full">
      <form action={action} className="flex h-full flex-col justify-between gap-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex size-6 items-center justify-center rounded-md border border-line-academic-border bg-line-academic-muted text-line-academic-fg">
                <Layers className="size-3.5" aria-hidden="true" />
              </span>
              <span className="eyebrow text-muted-foreground">
                JENJANG BARU
              </span>
            </div>
            <h2 className="font-display text-xl tracking-tight text-foreground">
              Tambah Tingkat
            </h2>
            <p className="text-xs text-muted-foreground">
              Tambah jenjang tingkat baru untuk satuan pendidikan aktif.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="tingkat-nama" className="text-sm font-medium text-foreground">
                Nama
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Input
              id="tingkat-nama"
              name="nama"
              type="text"
              placeholder="Contoh: Kelas 7"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="tingkat-urutan" className="text-sm font-medium text-foreground">
                Urutan
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Input
              id="tingkat-urutan"
              name="urutan"
              type="number"
              inputMode="numeric"
              placeholder="Contoh: 7"
              className="font-mono tabular-nums"
              required
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-border pt-3">
          <Button type="submit" className="w-full sm:w-fit">
            Tambah Tingkat
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
