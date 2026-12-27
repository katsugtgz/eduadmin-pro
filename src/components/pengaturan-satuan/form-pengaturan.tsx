"use client";

import { useState } from "react";

import { simpanPengaturanSatuanPendidikanAction } from "@/app/dashboard/pengaturan/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MONO_CODE_INPUT_CLASS,
  REQUIRED_FIELD_BADGE_CLASS,
} from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import type { ProfilDanPengaturanRow } from "@/db/queries/satuan-pendidikan";

export interface FormPengaturanProps {
  values: ProfilDanPengaturanRow;
  readOnly?: boolean;
}

const SEMESTER_OPTIONS = [
  { value: "ganjil", label: "Ganjil" },
  { value: "genap", label: "Genap" },
] as const;
const PAPER_SIZE_OPTIONS = ["a4", "f4"] as const;

export function FormPengaturan({
  values,
  readOnly = false,
}: FormPengaturanProps) {
  const [isDirty, setIsDirty] = useState(false);

  return (
    <form
      action={simpanPengaturanSatuanPendidikanAction}
      onChange={() => setIsDirty(true)}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="pengaturan-tahunAjaran"
              className="text-sm font-medium text-foreground"
            >
              Tahun Ajaran Aktif
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Input
            id="pengaturan-tahunAjaran"
            name="tahunAjaran"
            type="text"
            required
            placeholder="2026/2027"
            disabled={readOnly}
            defaultValue={values.tahunAjaranAktif ?? ""}
            className={MONO_CODE_INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="pengaturan-semester"
              className="text-sm font-medium text-foreground"
            >
              Semester Aktif
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Select
            id="pengaturan-semester"
            name="semester"
            disabled={readOnly}
            defaultValue={values.semesterAktif ?? "ganjil"}
          >
            {SEMESTER_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="pengaturan-zonaWaktu"
              className="text-sm font-medium text-foreground"
            >
              Zona Waktu
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Input
            id="pengaturan-zonaWaktu"
            name="zonaWaktu"
            type="text"
            disabled={readOnly}
            defaultValue={values.zonaWaktu || "Asia/Jakarta"}
            className={MONO_CODE_INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="pengaturan-cetakPaperSize"
              className="text-sm font-medium text-foreground"
            >
              Ukuran Kertas Cetak
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Select
            id="pengaturan-cetakPaperSize"
            name="cetakPaperSize"
            disabled={readOnly}
            defaultValue={values.cetakPaperSize || "a4"}
          >
            {PAPER_SIZE_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p.toUpperCase()}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex min-h-11 items-center gap-2">
          <input
            id="pengaturan-cetakTampilkanLogo"
            name="cetakTampilkanLogo"
            type="checkbox"
            disabled={readOnly}
            defaultChecked={values.cetakTampilkanLogo}
            className="size-4 accent-accent disabled:cursor-not-allowed disabled:opacity-60"
          />
          <label
            htmlFor="pengaturan-cetakTampilkanLogo"
            className="text-sm font-medium text-foreground"
          >
            Tampilkan Logo di Cetak
          </label>
        </div>

        <div className="flex min-h-11 items-center gap-2">
          <input
            id="pengaturan-cetakTampilkanHeader"
            name="cetakTampilkanHeader"
            type="checkbox"
            disabled={readOnly}
            defaultChecked={values.cetakTampilkanHeader}
            className="size-4 accent-accent disabled:cursor-not-allowed disabled:opacity-60"
          />
          <label
            htmlFor="pengaturan-cetakTampilkanHeader"
            className="text-sm font-medium text-foreground"
          >
            Tampilkan Kop Surat di Cetak
          </label>
        </div>
      </div>

      {readOnly ? (
        <p className="text-xs italic text-muted-foreground">
          Anda hanya dapat melihat (Peran Akses tidak mengizinkan ubah).
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
          <span className="text-xs text-muted-foreground">
            {isDirty
              ? "Perubahan pengaturan operasional siap disimpan."
              : "Belum ada perubahan untuk disimpan."}
          </span>
          <Button type="submit" disabled={!isDirty} className="w-full sm:w-fit">
            Simpan Pengaturan
          </Button>
        </div>
      )}
    </form>
  );
}
