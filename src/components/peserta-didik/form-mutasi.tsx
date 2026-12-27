import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import type { ServerAksi } from "./form-ubah-biodata";

export function FormMutasi({
  action,
  pesertaDidikId,
}: {
  action: ServerAksi;
  pesertaDidikId: string;
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-4">
        <input type="hidden" name="id" value={pesertaDidikId} />

        <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
          Catat Mutasi
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="mutasi-arah" className="text-sm font-medium text-foreground">
              Arah
            </label>
            <Select id="mutasi-arah" name="arah" defaultValue="masuk">
              <option value="masuk">Masuk</option>
              <option value="keluar">Keluar</option>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mutasi-tanggal" className="text-sm font-medium text-foreground">
              Tanggal
            </label>
            <Input
              id="mutasi-tanggal"
              name="tanggal"
              type="date"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="mutasi-asal" className="text-sm font-medium text-foreground">
              Asal Sekolah
            </label>
            <Input id="mutasi-asal" name="asalSekolah" type="text" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mutasi-tujuan" className="text-sm font-medium text-foreground">
              Tujuan Sekolah
            </label>
            <Input id="mutasi-tujuan" name="tujuanSekolah" type="text" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="mutasi-alasan" className="text-sm font-medium text-foreground">
            Alasan
          </label>
          <Textarea id="mutasi-alasan" name="alasan" rows={2} />
        </div>

        <Button type="submit" className="w-full sm:w-fit">
          Catat Mutasi
        </Button>
      </form>
    </StationPanel>
  );
}
