import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Select } from "@/components/ui/select";
import type { PesertaDidik, RombonganBelajar } from "@/db/schema";

import type { ServerAksi } from "./form-tingkat-baru";

export function FormTempatkanPesertaDidik({
  action,
  peserta,
  rombel,
}: {
  action: ServerAksi;
  peserta: readonly PesertaDidik[];
  rombel: readonly RombonganBelajar[];
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Tempatkan Peserta Didik
          </h2>
          <p className="text-xs text-muted-foreground">
            Tempatkan peserta didik ke Rombongan Belajar untuk konteks aktif.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tempatkan-peserta" className="text-sm font-medium text-foreground">
              Peserta Didik
            </label>
            <Select
              id="tempatkan-peserta"
              name="pesertaDidikId"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih Peserta Didik
              </option>
              {peserta.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="tempatkan-rombel" className="text-sm font-medium text-foreground">
              Rombongan Belajar
            </label>
            <Select
              id="tempatkan-rombel"
              name="rombonganBelajarId"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih Rombongan Belajar
              </option>
              {rombel.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <Button type="submit" className="w-full sm:w-fit">
          Tempatkan Peserta Didik
        </Button>
      </form>
    </StationPanel>
  );
}
