"use client";

import { CalendarPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";

/** Server action signature for Tahun Ajaran forms. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to add a new Tahun Ajaran (e.g. "2025/2026") for the active Satuan Pendidikan.
 */
export function FormTahunAjaranBaru({ action }: { action: ServerAksi }) {
  const [nama, setNama] = useState("");
  const canSubmit = nama.trim().length > 0;

  return (
    <StationPanel className="flex flex-col justify-between gap-4">
      <form action={action} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex size-6 items-center justify-center rounded-md border border-line-academic-border bg-line-academic-muted text-line-academic-fg">
              <CalendarPlus className="size-3.5" aria-hidden="true" />
            </span>
            <span className="eyebrow text-muted-foreground">
              Tahun Baru
            </span>
          </div>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Tambah Tahun Ajaran
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tambah Tahun Ajaran baru untuk satuan pendidikan aktif.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="ta-nama" className="text-sm font-medium text-foreground">
              Tahun Ajaran
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib · YYYY/YYYY
            </span>
          </div>
          <Input
            id="ta-nama"
            name="nama"
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: 2027/2028"
            className="font-mono tabular-nums"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-xs text-muted-foreground">
            {canSubmit
              ? "Siap ditambahkan ke daftar periode."
              : "Isi nama tahun ajaran (YYYY/YYYY)."}
          </span>
          <Button
            type="submit"
            disabled={!canSubmit}
            className="w-full sm:w-fit"
          >
            Tambah Tahun Ajaran
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
