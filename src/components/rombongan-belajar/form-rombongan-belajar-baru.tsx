"use client";

import { GraduationCap } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import type { Tingkat } from "@/db/schema";

import type { ServerAksi } from "./form-tingkat-baru";

export function FormRombonganBelajarBaru({
  action,
  tingkat,
}: {
  action: ServerAksi;
  tingkat: readonly Tingkat[];
}) {
  const [tingkatId, setTingkatId] = useState("");

  return (
    <StationPanel className="h-full">
      <form action={action} className="flex h-full flex-col justify-between gap-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex size-6 items-center justify-center rounded-md border border-line-academic-border bg-line-academic-muted text-line-academic-fg">
                <GraduationCap className="size-3.5" aria-hidden="true" />
              </span>
              <span className="eyebrow text-muted-foreground">
                ROMBEL BARU
              </span>
            </div>
            <h2 className="font-display text-xl tracking-tight text-foreground">
              Tambah Rombongan Belajar
            </h2>
            <p className="text-xs text-muted-foreground">
              Tambah kelas baru untuk Tahun Ajaran Aktif.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="rombel-nama" className="text-sm font-medium text-foreground">
                Nama
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Input
              id="rombel-nama"
              name="nama"
              type="text"
              placeholder="Contoh: 7A"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="rombel-tingkat" className="text-sm font-medium text-foreground">
                Tingkat
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Select
              id="rombel-tingkat"
              name="tingkatId"
              value={tingkatId}
              data-placeholder={!tingkatId ? "true" : undefined}
              onChange={(e) => setTingkatId(e.target.value)}
              required
            >
              <option value="" disabled>
                Pilih Tingkat
              </option>
              {tingkat.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex justify-end border-t border-border pt-3">
          <Button type="submit" className="w-full sm:w-fit">
            Tambah Rombongan Belajar
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
