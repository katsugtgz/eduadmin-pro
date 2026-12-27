"use client";

import { ImageIcon } from "lucide-react";
import { useState } from "react";

import { simpanProfilSatuanPendidikanAction } from "@/app/dashboard/pengaturan/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MONO_CODE_INPUT_CLASS,
  OPTIONAL_FIELD_BADGE_CLASS,
  REQUIRED_FIELD_BADGE_CLASS,
} from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ProfilDanPengaturanRow } from "@/db/queries/satuan-pendidikan";
import { cn } from "@/lib/utils";

export interface FormProfilProps {
  values: ProfilDanPengaturanRow;
  readOnly?: boolean;
}

const JENJANG_OPTIONS = ["SD", "SMP", "SMA", "SMK", "MA"] as const;

export function FormProfil({ values, readOnly = false }: FormProfilProps) {
  const [isDirty, setIsDirty] = useState(false);

  return (
    <form
      action={simpanProfilSatuanPendidikanAction}
      onChange={() => setIsDirty(true)}
      className="space-y-3"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="space-y-1.5 sm:col-span-6">
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="profil-nama" className="text-sm font-medium text-foreground">
              Nama Satuan Pendidikan
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Input
            id="profil-nama"
            name="nama"
            type="text"
            required
            disabled={readOnly}
            defaultValue={values.nama}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-3">
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="profil-npsn" className="text-sm font-medium text-foreground">
              NPSN
            </label>
            <span className={OPTIONAL_FIELD_BADGE_CLASS}>
              Opsional · 8 digit
            </span>
          </div>
          <Input
            id="profil-npsn"
            name="npsn"
            type="text"
            inputMode="numeric"
            maxLength={8}
            disabled={readOnly}
            defaultValue={values.npsn ?? ""}
            className={MONO_CODE_INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-3">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="profil-jenjang"
              className="text-sm font-medium text-foreground"
            >
              Jenjang
            </label>
            <span className={REQUIRED_FIELD_BADGE_CLASS}>
              Wajib
            </span>
          </div>
          <Select
            id="profil-jenjang"
            name="jenjang"
            disabled={readOnly}
            defaultValue={values.jenjang ?? ""}
          >
            <option value="" disabled>
              Pilih Jenjang
            </option>
            {JENJANG_OPTIONS.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor="profil-alamat" className="text-sm font-medium text-foreground">
            Alamat
          </label>
          <span className={OPTIONAL_FIELD_BADGE_CLASS}>
            Opsional
          </span>
        </div>
        <Textarea
          id="profil-alamat"
          name="alamat"
          disabled={readOnly}
          defaultValue={values.alamat ?? ""}
          rows={2}
          className="min-h-12 resize-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="profil-namaKepala"
              className="text-sm font-medium text-foreground"
            >
              Nama Kepala Satuan Pendidikan
            </label>
            <span className={OPTIONAL_FIELD_BADGE_CLASS}>
              Opsional
            </span>
          </div>
          <Input
            id="profil-namaKepala"
            name="namaKepala"
            type="text"
            disabled={readOnly}
            defaultValue={values.namaKepala ?? ""}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor="profil-logoUrl"
              className="text-sm font-medium text-foreground"
            >
              URL Logo
            </label>
            <span className={OPTIONAL_FIELD_BADGE_CLASS}>
              Opsional
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-element)] border",
                values.logoUrl
                  ? "border-border-control bg-card text-foreground dark:bg-background/90"
                  : "border-dashed border-border-emphasized bg-muted/45 text-muted-foreground/75 dark:bg-white/[0.03]"
              )}
            >
              {values.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={values.logoUrl}
                  alt=""
                  className="size-full object-contain p-1"
                />
              ) : (
                <ImageIcon className="size-4" aria-hidden="true" />
              )}
            </span>
            <Input
              id="profil-logoUrl"
              name="logoUrl"
              type="url"
              placeholder="https://..."
              disabled={readOnly}
              defaultValue={values.logoUrl ?? ""}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Format PNG atau SVG berlatar transparan. Kosongkan jika tidak ada.
          </p>
        </div>
      </div>

      {readOnly ? (
        <p className="text-xs italic text-muted-foreground">
          Anda hanya dapat melihat (Peran Akses tidak mengizinkan ubah).
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-xs text-muted-foreground">
            {isDirty
              ? "Perubahan siap disimpan ke header dan kop dokumen sekolah."
              : "Belum ada perubahan untuk disimpan."}
          </span>
          <Button type="submit" disabled={!isDirty} className="w-full sm:w-fit">
            Simpan Profil
          </Button>
        </div>
      )}
    </form>
  );
}
