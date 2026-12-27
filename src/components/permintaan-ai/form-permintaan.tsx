import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { PILIHAN_JENIS } from "./jenis-permintaan";

/** Server action reference shared across Permintaan AI components. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to submit a Permintaan AI with accessible 16px controls.
 */
export function FormPermintaan({ action }: { action: ServerAksi }) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Sistem menyiapkan draf contoh secara lokal tanpa mengirim data ke
          pihak ketiga. Setiap draf wajib diverifikasi sebelum digunakan.
        </p>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="permintaan-jenis"
              className="text-sm font-medium text-foreground"
            >
              Jenis
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Select
            id="permintaan-jenis"
            name="jenis"
            defaultValue="deskripsi_cp"
          >
            {PILIHAN_JENIS.map(({ slug, label }) => (
              <option key={slug} value={slug}>
                {label}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="permintaan-konteks"
              className="text-sm font-medium text-foreground"
            >
              Konteks
            </label>
            <span className="font-mono text-[11px] text-muted-foreground">
              Opsional
            </span>
          </div>
          <Textarea
            id="permintaan-konteks"
            name="konteks"
            rows={4}
            placeholder='Contoh: {"mata_pelajaran": "Matematika", "fase": "C", "topik": "Bilangan"}'
            className="font-mono text-sm"
          />
          <span className="text-xs text-muted-foreground">
            Opsional — detail mata pelajaran, fase, atau catatan tambahan.
          </span>
        </div>

        <div className="flex justify-end border-t border-border pt-3.5">
          <Button type="submit" className="w-full sm:w-fit">
            Kirim Permintaan AI
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
