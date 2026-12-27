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

export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to add a new Peserta Didik (student). Uses 16px Input, DateInput & Select
 * primitives (`min-h-11`).
 */
export function FormTambah({ action }: { action: ServerAksi }) {
  const [nama, setNama] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("");
  const canSubmit =
    nama.trim().length > 0 &&
    tanggalLahir.length > 0 &&
    jenisKelamin.length > 0;

  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <p className="border-b border-border pb-3 text-xs text-muted-foreground sm:text-sm">
          Tambah catatan Peserta Didik baru untuk satuan pendidikan aktif.
        </p>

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
              placeholder="Contoh: Aisyah Putri"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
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
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              required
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
              data-placeholder={!jenisKelamin ? "true" : undefined}
              onChange={(e) => setJenisKelamin(e.target.value)}
              required
            >
              <option value="" disabled>
                Pilih jenis kelamin
              </option>
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
          <span className="text-xs text-muted-foreground">
            {canSubmit
              ? "Data siswa siap ditambahkan."
              : "Lengkapi kolom wajib (Nama, Tanggal Lahir, Jenis Kelamin)."}
          </span>
          <Button
            type="submit"
            disabled={!canSubmit}
            className="w-full sm:w-fit"
          >
            Tambah Peserta Didik
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
