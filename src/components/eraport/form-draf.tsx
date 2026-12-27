import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { PesertaDidik } from "@/db/schema";

/** Server action reference shared across E-Raport components. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

export type OpsiPickerEraport = {
  readonly id: string;
  readonly label: string;
};

/**
 * Form to create a Draf E-Raport with accessible 16px controls.
 */
export function FormDrafEraport({
  daftarPesertaDidik,
  bebanOptions = [],
  drafAiOptions = [],
  action,
}: {
  daftarPesertaDidik: readonly PesertaDidik[];
  bebanOptions?: readonly OpsiPickerEraport[];
  drafAiOptions?: readonly OpsiPickerEraport[];
  action: ServerAksi;
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Draf dibuat dari Nilai Akhir untuk Tahun Ajaran dan Semester aktif.
        </p>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="eraport-peserta-didik"
              className="text-sm font-medium text-foreground"
            >
              Peserta Didik
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Select
            id="eraport-peserta-didik"
            name="pesertaDidikId"
            defaultValue=""
          >
            <option value="" disabled>
              Pilih Peserta Didik
            </option>
            {daftarPesertaDidik.map((pd) => (
              <option key={pd.id} value={pd.id}>
                {pd.nama}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="eraport-beban" className="text-sm font-medium text-foreground">
              Beban Mengajar untuk Snapshot Nilai Akhir (opsional)
            </label>
            <Select
              id="eraport-beban"
              name="bebanMengajarId"
              defaultValue=""
            >
              <option value="">
                {bebanOptions.length > 0
                  ? "Tanpa snapshot Nilai Akhir (opsional)"
                  : "Belum ada Beban Mengajar aktif"}
              </option>
              {bebanOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </Select>
            <span className="text-xs text-muted-foreground">
              Kosongkan jika tidak ingin menyertakan snapshot Nilai Akhir.
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="eraport-draf-ai" className="text-sm font-medium text-foreground">
              Draf Catatan AI Disetujui (opsional)
            </label>
            <Select
              id="eraport-draf-ai"
              name="drafAiId"
              defaultValue=""
            >
              <option value="">
                {drafAiOptions.length > 0
                  ? "Tanpa Draf AI (tulis catatan manual)"
                  : "Belum ada Draf AI yang disetujui"}
              </option>
              {drafAiOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </Select>
            <span className="text-xs text-muted-foreground">
              Hanya Draf AI berstatus Disetujui yang dapat dipilih.
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="eraport-catatan" className="text-sm font-medium text-foreground">
            Catatan
          </label>
          <Textarea id="eraport-catatan" name="catatan" rows={3} />
        </div>

        <div className="flex justify-end border-t border-border pt-3.5">
          <Button type="submit" className="w-full sm:w-fit">
            Buat Draf
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
