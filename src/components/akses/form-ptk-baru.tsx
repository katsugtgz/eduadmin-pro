import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

/** Server action signature shared across Akses components. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to add a new PTK (Pendidik / Tenaga Kependidikan) with 16px controls.
 */
export function FormPtkBaru({ action }: { action: ServerAksi }) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-gov-fg uppercase">
            <UserPlus className="size-3.5" aria-hidden="true" />
            Personel Baru
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Tambah PTK
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tambah catatan personel baru untuk Satuan Pendidikan Aktif.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="ptk-nama" className="text-sm font-medium text-foreground">
              Nama
            </label>
            <Input
              id="ptk-nama"
              name="nama"
              type="text"
              placeholder="Contoh: Dra. Siti Aminah, M.Pd."
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ptk-nip" className="text-sm font-medium text-foreground">
              NIP
            </label>
            <Input
              id="ptk-nip"
              name="nip"
              type="text"
              inputMode="numeric"
              placeholder="18 digit NIP (opsional)"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ptk-jenis" className="text-sm font-medium text-foreground">
              Jenis
            </label>
            <Select id="ptk-jenis" name="jenis" defaultValue="pendidik">
              <option value="pendidik">Pendidik</option>
              <option value="tenaga_kependidikan">Tenaga Kependidikan</option>
            </Select>
          </div>
        </div>

        <Button type="submit" className="w-fit">
          Tambah PTK
        </Button>
      </form>
    </StationPanel>
  );
}
