import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { ButirSoal } from "@/db/schema";

import type { ServerAksi } from "./form-butir-soal";

/**
 * Form to add an existing Butir Soal into the active Paket.
 */
export function FormTambahButir({
  action,
  paketSoalId,
  candidates,
  nextUrutan,
}: {
  action: ServerAksi;
  paketSoalId: string;
  candidates: readonly ButirSoal[];
  nextUrutan: number;
}) {
  if (candidates.length === 0) {
    return (
      <StationPanel>
        <p className="text-center text-xs text-muted-foreground">
          Semua Butir Soal yang aktif sudah ada di paket ini.
        </p>
      </StationPanel>
    );
  }

  return (
    <StationPanel>
      <form
        action={action}
        className="flex flex-wrap items-end gap-3"
      >
        <input type="hidden" name="paketSoalId" value={paketSoalId} />

        <div className="flex min-w-[14rem] flex-1 flex-col gap-1.5">
          <label
            htmlFor={`tambah-butir-${paketSoalId}`}
            className="text-xs font-medium text-muted-foreground"
          >
            Tambah ke Paket
          </label>
          <Select
            id={`tambah-butir-${paketSoalId}`}
            name="butirSoalId"
            defaultValue=""
          >
            <option value="" disabled>
              Pilih Butir Soal
            </option>
            {candidates.map((b) => (
              <option key={b.id} value={b.id}>
                {b.pertanyaan.slice(0, 60)}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`tambah-urutan-${paketSoalId}`}
            className="text-xs font-medium text-muted-foreground"
          >
            Urutan
          </label>
          <Input
            id={`tambah-urutan-${paketSoalId}`}
            name="urutan"
            type="number"
            min={1}
            defaultValue={nextUrutan}
            aria-label="Urutan"
            className="w-24 tabular-nums"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`tambah-bobot-${paketSoalId}`}
            className="text-xs font-medium text-muted-foreground"
          >
            Bobot
          </label>
          <Input
            id={`tambah-bobot-${paketSoalId}`}
            name="bobot"
            type="text"
            inputMode="decimal"
            placeholder="1"
            aria-label="Bobot"
            className="w-24 tabular-nums"
          />
        </div>

        <Button type="submit" size="sm" className="h-11">
          Tambah ke Paket
        </Button>
      </form>
    </StationPanel>
  );
}
