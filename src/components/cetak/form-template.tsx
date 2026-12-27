import { FileCog } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

/** Server action signature for Cetak components. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to create a Template Cetak with accessible 16px controls.
 */
export function FormTemplateCetak({ action }: { action: ServerAksi }) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
            <FileCog className="size-3.5" aria-hidden="true" />
            Tata Letak Halaman
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Buat Template
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Template berisi konfigurasi cetak yang dapat digunakan ulang.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="cetak-nama" className="text-sm font-medium text-foreground">
            Nama Template
          </label>
          <Input
            id="cetak-nama"
            name="nama"
            type="text"
            required
            placeholder="Contoh: Template Rapor Standar"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cetak-margin" className="text-sm font-medium text-foreground">
              Margin (mm)
            </label>
            <Input
              id="cetak-margin"
              name="marginMm"
              type="number"
              min={0}
              defaultValue={15}
              placeholder="15"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cetak-font" className="text-sm font-medium text-foreground">
              Ukuran Font (pt)
            </label>
            <Input
              id="cetak-font"
              name="fontSize"
              type="number"
              min={6}
              defaultValue={12}
              placeholder="12"
            />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Ukuran kertas default (A4 / F4) mengikuti konfigurasi pada Pengaturan
          Sekolah dan dapat dipilih ulang saat mencetak dokumen.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cetak-header-text"
              className="text-sm font-medium text-foreground"
            >
              Teks Header
            </label>
            <Input
              id="cetak-header-text"
              name="headerText"
              type="text"
              placeholder="LAPORAN HASIL BELAJAR"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cetak-footer-text"
              className="text-sm font-medium text-foreground"
            >
              Teks Footer
            </label>
            <Input
              id="cetak-footer-text"
              name="footerText"
              type="text"
              placeholder="Dokumen ini dicetak secara elektronik."
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              name="showLogo"
              defaultChecked
              className="size-4 accent-accent"
            />
            Tampilkan Logo
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              name="showHeader"
              defaultChecked
              className="size-4 accent-accent"
            />
            Tampilkan Header
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              name="isDefault"
              className="size-4 accent-accent"
            />
            Jadikan Template Default
          </label>
        </div>

        <Button type="submit" className="w-fit">
          Buat Template
        </Button>
      </form>
    </StationPanel>
  );
}
