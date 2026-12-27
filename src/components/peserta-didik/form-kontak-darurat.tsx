import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

import type { ServerAksi } from "./form-ubah-biodata";

export function FormKontakDarurat({
  action,
  pesertaDidikId,
}: {
  action: ServerAksi;
  pesertaDidikId: string;
}) {
  return (
    <StationPanel className="overflow-hidden p-0 sm:p-0">
      <div className="flex items-baseline justify-between gap-2 border-b border-border bg-muted/30 px-4 py-3 sm:px-5">
        <h3 className="font-display text-base font-bold tracking-tight text-foreground">
          Tambah Kontak Darurat
        </h3>
        <span className="font-mono text-xs text-muted-foreground">Formulir</span>
      </div>
      <form action={action} className="flex flex-col gap-4 p-4 sm:p-5">
        <input type="hidden" name="pesertaDidikId" value={pesertaDidikId} />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="kontak-nama" className="text-sm font-medium text-foreground">
            Nama
          </label>
          <Input id="kontak-nama" name="nama" type="text" required />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="kontak-hubungan" className="text-sm font-medium text-foreground">
              Hubungan
            </label>
            <Input id="kontak-hubungan" name="hubungan" type="text" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="kontak-telepon" className="text-sm font-medium text-foreground">
              Telepon
            </label>
            <Input
              id="kontak-telepon"
              name="telepon"
              type="text"
              inputMode="tel"
            />
          </div>
        </div>

        <Button type="submit" className="w-full sm:w-fit">
          Tambah Kontak Darurat
        </Button>
      </form>
    </StationPanel>
  );
}
