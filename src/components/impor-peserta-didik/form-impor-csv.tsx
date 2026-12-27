"use client";

import { Upload } from "lucide-react";
import { useState } from "react";

import type { ServerAksi } from "@/components/akses/form-ptk-baru";
import { InputBerkasCsv } from "@/components/impor-peserta-didik/input-berkas-csv";
import { Button } from "@/components/ui/button";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";

/**
 * CSV upload form for Peserta Didik bulk import that keeps Impor disabled until
 * a CSV file is chosen.
 */
export function FormImporCsv({ action }: { action: ServerAksi }) {
  const [hasFile, setHasFile] = useState(false);

  return (
    <form
      action={action}
      aria-label="Impor Data"
      className="flex flex-1 flex-col gap-4"
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor="impor-file"
            className="text-sm font-medium text-foreground"
          >
            Berkas CSV
          </label>
          <span className={REQUIRED_FIELD_BADGE_CLASS}>
            Wajib · .csv
          </span>
        </div>
        <InputBerkasCsv
          id="impor-file"
          name="file"
          accept=".csv,text/csv"
          required
          className="flex-1 content-center justify-center py-5"
          onFileChange={(fileName) => setHasFile(Boolean(fileName))}
        />
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        {!hasFile ? (
          <span className="text-xs text-muted-foreground">
            Pilih berkas .csv terlebih dahulu untuk mengimpor.
          </span>
        ) : (
          <span />
        )}
        <Button type="submit" className="w-full sm:w-fit" disabled={!hasFile}>
          <Upload className="size-4" aria-hidden="true" />
          Impor
        </Button>
      </div>
    </form>
  );
}
