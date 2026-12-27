import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

import type { ServerAksi } from "./form-ubah-biodata";

export function FormWali({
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
          Tambah Wali
        </h3>
        <span className="font-mono text-xs text-muted-foreground">Formulir</span>
      </div>
      <form action={action} className="flex flex-col gap-4 p-4 sm:p-5">
        <input type="hidden" name="pesertaDidikId" value={pesertaDidikId} />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="wali-nama" className="text-sm font-medium text-foreground">
            Nama
          </label>
          <Input id="wali-nama" name="nama" type="text" required />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wali-hubungan" className="text-sm font-medium text-foreground">
              Hubungan
            </label>
            <Input id="wali-hubungan" name="hubungan" type="text" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="wali-telepon" className="text-sm font-medium text-foreground">
              Telepon
            </label>
            <Input
              id="wali-telepon"
              name="telepon"
              type="text"
              inputMode="tel"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="wali-email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <Input
            id="wali-email"
            name="email"
            type="email"
            inputMode="email"
          />
        </div>

        <Button type="submit" className="w-full sm:w-fit">
          Tambah Wali
        </Button>
      </form>
    </StationPanel>
  );
}
