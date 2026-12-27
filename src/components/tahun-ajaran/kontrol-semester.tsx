"use client";

import { CalendarRange } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { REQUIRED_FIELD_BADGE_CLASS } from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import type { Semester } from "@/db/queries/tahun-ajaran";

import type { ServerAksi } from "./form-tahun-ajaran-baru";

/**
 * Kontrol Semester — server-rendered form to switch the active semester
 * (`ganjil` / `genap`) on the active Satuan Pendidikan.
 */
export function KontrolSemester({
  action,
  semesterAktif,
}: {
  action: ServerAksi;
  semesterAktif: Semester | null;
}) {
  const initialSemester: Semester = semesterAktif ?? "ganjil";
  const [selected, setSelected] = useState<Semester>(initialSemester);
  const isChanged = selected !== initialSemester;

  return (
    <StationPanel className="flex flex-col justify-between gap-4">
      <form action={action} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex size-6 items-center justify-center rounded-md border border-line-academic-border bg-line-academic-muted text-line-academic-fg">
              <CalendarRange className="size-3.5" aria-hidden="true" />
            </span>
            <span className="eyebrow text-muted-foreground">
              Periode
            </span>
          </div>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Pengaturan Semester
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Pilih semester yang berlaku untuk satuan pendidikan aktif.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="semester-aktif"
              className="text-sm font-medium text-foreground"
            >
              Semester Aktif
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Select
            id="semester-aktif"
            name="semester"
            value={selected}
            onChange={(e) => setSelected(e.target.value as Semester)}
          >
            <option value="ganjil">Ganjil</option>
            <option value="genap">Genap</option>
          </Select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-xs text-muted-foreground">
            {isChanged
              ? "Simpan perubahan semester aktif."
              : `Semester ${initialSemester === "genap" ? "Genap" : "Ganjil"} sedang aktif.`}
          </span>
          <Button
            type="submit"
            variant={isChanged ? "default" : "outline"}
            disabled={!isChanged}
            className="w-full sm:w-fit"
          >
            Ubah Semester Aktif
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
