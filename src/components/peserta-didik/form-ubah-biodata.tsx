"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { DateInput } from "@/components/ui/date-input";
import { Input } from "@/components/ui/input";
import {
  MONO_CODE_INPUT_CLASS,
  OPTIONAL_FIELD_BADGE_CLASS,
  REQUIRED_FIELD_BADGE_CLASS,
} from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import type { PesertaDidik } from "@/db/schema";

export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to edit a Peserta Didik's biodata ONLY.
 */
export function FormUbahBiodata({
  action,
  values,
}: {
  action: ServerAksi;
  values: PesertaDidik;
}) {
  const initialNama = values.nama;
  const initialNisn = values.nisn ?? "";
  const initialNis = values.nis ?? "";
  const initialTanggalLahir = values.tanggalLahir;
  const initialJenisKelamin = values.jenisKelamin;

  const [nama, setNama] = useState(initialNama);
  const [nisn, setNisn] = useState(initialNisn);
  const [nis, setNis] = useState(initialNis);
  const [tanggalLahir, setTanggalLahir] = useState(initialTanggalLahir);
  const [jenisKelamin, setJenisKelamin] = useState(initialJenisKelamin);

  const isDirty =
    nama !== initialNama ||
    nisn !== initialNisn ||
    nis !== initialNis ||
    tanggalLahir !== initialTanggalLahir ||
    jenisKelamin !== initialJenisKelamin;
  const canSubmit = isDirty && nama.trim().length > 0 && tanggalLahir.length > 0;

  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-4">
        <input type="hidden" name="id" value={values.id} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="flex flex-col gap-1.5 sm:col-span-12 lg:col-span-6">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pd-nama" className="text-sm font-medium text-foreground">
                Nama
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Input
              id="pd-nama"
              name="nama"
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-6 lg:col-span-3">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pd-nisn" className="text-sm font-medium text-foreground">
                NISN
              </label>
              <span className={OPTIONAL_FIELD_BADGE_CLASS}>
                Opsional · 8 digit
              </span>
            </div>
            <Input
              id="pd-nisn"
              name="nisn"
              type="text"
              inputMode="numeric"
              maxLength={8}
              placeholder="Contoh: 12345678"
              value={nisn}
              onChange={(e) => setNisn(e.target.value)}
              className={MONO_CODE_INPUT_CLASS}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-6 lg:col-span-3">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pd-nis" className="text-sm font-medium text-foreground">
                NIS
              </label>
              <span className={OPTIONAL_FIELD_BADGE_CLASS}>
                Opsional
              </span>
            </div>
            <Input
              id="pd-nis"
              name="nis"
              type="text"
              placeholder="Contoh: 1025"
              value={nis}
              onChange={(e) => setNis(e.target.value)}
              className={MONO_CODE_INPUT_CLASS}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-6">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pd-tanggal-lahir" className="text-sm font-medium text-foreground">
                Tanggal Lahir
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <DateInput
              id="pd-tanggal-lahir"
              name="tanggalLahir"
              required
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-6">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pd-jenis-kelamin" className="text-sm font-medium text-foreground">
                Jenis Kelamin
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Select
              id="pd-jenis-kelamin"
              name="jenisKelamin"
              value={jenisKelamin}
              onChange={(e) => setJenisKelamin(e.target.value)}
            >
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
          <span className="text-xs text-muted-foreground">
            {isDirty
              ? "Perubahan biodata siap disimpan."
              : "Ubah kolom di atas untuk menyimpan pembaruan."}
          </span>
          <Button
            type="submit"
            disabled={!canSubmit}
            className="w-full sm:w-fit"
          >
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
