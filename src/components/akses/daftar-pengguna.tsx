import { Link2, ShieldAlert, ShieldCheck, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StationNode } from "@/components/ui/transit-line";
import { LABEL_PERAN } from "@/components/ui/transit-line-meta";
import type { PenggunaDenganPtk } from "@/db/queries/akses";
import type { Ptk } from "@/db/schema";
import type { IzinSlug } from "@/lib/auth/types";

import type { ServerAksi } from "./form-ptk-baru";

const DAFTAR_IZIN: readonly IzinSlug[] = [
  "ptk:baca",
  "ptk:buat",
  "ptk:hapus",
  "akses:baca",
  "akses:kelola",
  "peserta_didik:baca",
  "peserta_didik:buat",
  "peserta_didik:ubah",
  "tahun_ajaran:baca",
  "tahun_ajaran:kelola",
  "rombongan_belajar:baca",
  "rombongan_belajar:buat",
  "rombongan_belajar:ubah",
  "rombongan_belajar:kelola_penempatan",
  "kurikulum:baca",
  "beban_mengajar:baca",
  "beban_mengajar:buat",
  "beban_mengajar:ubah",
  "wali_kelas:baca",
  "wali_kelas:buat",
  "wali_kelas:ubah",
  "penilaian:baca",
  "penilaian:buat",
  "penilaian:ubah",
  "permintaan_ai:baca",
  "permintaan_ai:buat",
  "draf_ai:baca",
  "draf_ai:verifikasi",
  "absensi:baca",
  "absensi:buat",
  "absensi:ubah",
  "impor_peserta_didik:baca",
  "impor_peserta_didik:kelola",
  "ekspor_peserta_didik:baca",
  "notifikasi:baca",
  "notifikasi:kelola",
  "eraport:baca",
  "eraport:buat",
  "eraport:terbit",
  "eraport:revisi",
  "bank_soal:baca",
  "bank_soal:buat",
  "bank_soal:ubah",
  "paket_soal:baca",
  "paket_soal:buat",
  "paket_soal:ubah",
  "perangkat_ajar:baca",
  "perangkat_ajar:buat",
  "perangkat_ajar:ubah",
  "arsip:baca",
  "arsip:kelola",
  "cetak:baca",
  "cetak:buat",
  "cetak:ubah",
  "offline:baca",
];

const LABEL_IZIN: Record<IzinSlug, string> = {
  "ptk:baca": "Baca PTK",
  "ptk:buat": "Buat PTK",
  "ptk:hapus": "Hapus PTK",
  "akses:baca": "Baca Akses",
  "akses:kelola": "Kelola Akses",
  "peserta_didik:baca": "Baca Peserta Didik",
  "peserta_didik:buat": "Buat Peserta Didik",
  "peserta_didik:ubah": "Ubah Peserta Didik",
  "tahun_ajaran:baca": "Baca Tahun Ajaran",
  "tahun_ajaran:kelola": "Kelola Tahun Ajaran",
  "rombongan_belajar:baca": "Baca Rombongan Belajar",
  "rombongan_belajar:buat": "Buat Rombongan Belajar",
  "rombongan_belajar:ubah": "Ubah Rombongan Belajar",
  "rombongan_belajar:kelola_penempatan": "Kelola Penempatan Rombongan Belajar",
  "kurikulum:baca": "Baca Kurikulum",
  "beban_mengajar:baca": "Baca Beban Mengajar",
  "beban_mengajar:buat": "Buat Beban Mengajar",
  "beban_mengajar:ubah": "Ubah Beban Mengajar",
  "wali_kelas:baca": "Baca Wali Kelas",
  "wali_kelas:buat": "Buat Wali Kelas",
  "wali_kelas:ubah": "Ubah Wali Kelas",
  "penilaian:baca": "Baca Penilaian",
  "penilaian:buat": "Buat Penilaian",
  "penilaian:ubah": "Ubah Penilaian",
  "permintaan_ai:baca": "Baca Permintaan AI",
  "permintaan_ai:buat": "Buat Permintaan AI",
  "draf_ai:baca": "Baca Draf AI",
  "draf_ai:verifikasi": "Verifikasi Draf AI",
  "absensi:baca": "Baca Absensi",
  "absensi:buat": "Buat Absensi",
  "absensi:ubah": "Ubah Absensi",
  "impor_peserta_didik:baca": "Baca Impor Peserta Didik",
  "impor_peserta_didik:kelola": "Kelola Impor Peserta Didik",
  "ekspor_peserta_didik:baca": "Baca Ekspor Peserta Didik",
  "notifikasi:baca": "Baca Notifikasi",
  "notifikasi:kelola": "Kelola Notifikasi",
  "eraport:baca": "Baca E-Raport",
  "eraport:buat": "Buat Draf E-Raport",
  "eraport:terbit": "Terbitkan E-Raport",
  "eraport:revisi": "Catat Revisi E-Raport",
  "bank_soal:baca": "Baca Bank Soal",
  "bank_soal:buat": "Buat Butir Soal",
  "bank_soal:ubah": "Ubah Butir Soal",
  "paket_soal:baca": "Baca Paket Soal",
  "paket_soal:buat": "Buat Paket Soal",
  "paket_soal:ubah": "Ubah Paket Soal",
  "perangkat_ajar:baca": "Baca Perangkat Ajar",
  "perangkat_ajar:buat": "Buat Perangkat Ajar",
  "perangkat_ajar:ubah": "Ubah Perangkat Ajar",
  "arsip:baca": "Baca Arsip",
  "arsip:kelola": "Kelola Arsip",
  "cetak:baca": "Baca Cetak",
  "cetak:buat": "Buat Cetak",
  "cetak:ubah": "Ubah Cetak",
  "offline:baca": "Baca Mode Offline",
};

/** Snapshot of a pengguna's izin + pembatasan slugs for display. */
export interface AksesPenggunaView {
  readonly izin: readonly string[];
  readonly pembatasan: readonly string[];
}

export function FormLinkPtk({
  penggunaId,
  ptks,
  currentPtkId,
  action,
}: {
  penggunaId: string;
  ptks: readonly Ptk[];
  currentPtkId: string | null;
  action: ServerAksi;
}) {
  return (
    <form
      action={action}
      aria-label="Tautan PTK"
      className="flex flex-wrap items-end gap-3"
    >
      <input type="hidden" name="penggunaId" value={penggunaId} />
      <div className="flex min-w-[14rem] flex-1 flex-col gap-1.5 sm:max-w-xs">
        <label
          htmlFor={`link-${penggunaId}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
        >
          <Link2 className="size-3.5" aria-hidden="true" />
          Tautan PTK
        </label>
        <Select
          id={`link-${penggunaId}`}
          name="ptkId"
          defaultValue={currentPtkId ?? ""}
        >
          <option value="">Tidak terhubung</option>
          {ptks.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nama}
            </option>
          ))}
        </Select>
      </div>
      <Button type="submit" size="sm" variant="outline" className="h-11">
        Simpan
      </Button>
    </form>
  );
}

export function FormAturIzin({
  penggunaId,
  izin,
  action,
}: {
  penggunaId: string;
  izin: readonly string[];
  action: ServerAksi;
}) {
  return (
    <fieldset className="flex max-h-80 flex-col gap-2 overflow-y-auto rounded-[var(--radius-element)] border border-border bg-background p-4">
      <legend className="inline-flex items-center gap-1.5 px-1 font-mono text-xs font-semibold tracking-wider text-line-gov-fg uppercase">
        <ShieldCheck className="size-3.5" aria-hidden="true" />
        Izin Akses
      </legend>
      <div className="flex flex-col gap-1.5">
        {DAFTAR_IZIN.map((slug) => (
          <form
            key={slug}
            action={action}
            className="flex items-center justify-between gap-2 rounded-[var(--radius-inner)] px-2 py-1 hover:bg-overlay-hover"
            aria-label={`Izin ${slug}`}
          >
            <input type="hidden" name="penggunaId" value={penggunaId} />
            <input type="hidden" name="slug" value={slug} />
            <label className="flex min-h-9 flex-1 items-center gap-2 text-xs text-foreground sm:text-sm">
              <input
                type="checkbox"
                name="aktif"
                defaultChecked={izin.includes(slug)}
                aria-label={`izin-${slug}`}
                className="size-4 accent-accent"
              />
              <span>{LABEL_IZIN[slug]}</span>
            </label>
            <Button type="submit" size="sm" variant="ghost">
              Simpan
            </Button>
          </form>
        ))}
      </div>
    </fieldset>
  );
}

export function FormAturPembatasan({
  penggunaId,
  pembatasan,
  action,
}: {
  penggunaId: string;
  pembatasan: readonly string[];
  action: ServerAksi;
}) {
  return (
    <fieldset className="flex max-h-80 flex-col gap-2 overflow-y-auto rounded-[var(--radius-element)] border border-border bg-background p-4">
      <legend className="inline-flex items-center gap-1.5 px-1 font-mono text-xs font-semibold tracking-wider text-on-destructive-muted uppercase">
        <ShieldAlert className="size-3.5" aria-hidden="true" />
        Pembatasan Akses
      </legend>
      <div className="flex flex-col gap-1.5">
        {DAFTAR_IZIN.map((slug) => (
          <form
            key={slug}
            action={action}
            className="flex flex-wrap items-center gap-2 rounded-[var(--radius-inner)] px-2 py-1 hover:bg-overlay-hover"
            aria-label={`Pembatasan ${slug}`}
          >
            <input type="hidden" name="penggunaId" value={penggunaId} />
            <input type="hidden" name="slug" value={slug} />
            <label className="flex min-h-9 min-w-[11rem] flex-1 items-center gap-2 text-xs text-foreground sm:text-sm">
              <input
                type="checkbox"
                name="aktif"
                defaultChecked={pembatasan.includes(slug)}
                aria-label={`pembatasan-${slug}`}
                className="size-4 accent-destructive"
              />
              <span>{LABEL_IZIN[slug]}</span>
            </label>
            <Input
              type="text"
              name="alasan"
              placeholder="Alasan"
              aria-label="Alasan"
              className="h-9 min-h-9 w-36"
            />
            <Button type="submit" size="sm" variant="ghost">
              Simpan
            </Button>
          </form>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Read-only or manageable list of Pengguna in the active Satuan Pendidikan.
 */
export function DaftarPengguna({
  penggunas,
  bolehKelola,
  linkAction,
  ptks,
  aksesMap,
  aturIzinAction,
  aturPembatasanAction,
}: {
  penggunas: readonly PenggunaDenganPtk[];
  bolehKelola: boolean;
  linkAction: ServerAksi;
  ptks: readonly Ptk[];
  aksesMap: ReadonlyMap<string, AksesPenggunaView>;
  aturIzinAction: ServerAksi;
  aturPembatasanAction: ServerAksi;
}) {
  if (penggunas.length === 0) {
    return (
      <StationEmptyState
        icon={<Users className="size-5" />}
        title="Belum ada Pengguna."
        description="Akun pengguna akan muncul setelah anggota masuk dan bergabung ke Satuan Pendidikan."
      />
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {penggunas.map((pengguna) => {
        const akses = aksesMap.get(pengguna.id) ?? { izin: [], pembatasan: [] };
        const labelPeran =
          LABEL_PERAN[pengguna.peranAkses] ?? pengguna.peranAkses;
        return (
          <li key={pengguna.id}>
            <StationPanel className="flex flex-col gap-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <StationNode line="gov" size="sm" interchange className="mt-1.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-display text-base font-bold text-foreground">
                      {pengguna.nama ? pengguna.nama : pengguna.userId}
                    </span>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="secondary">
                        Peran Akses: {pengguna.peranAkses}
                      </Badge>
                      <span>({labelPeran})</span>
                      <span>
                        Tautan PTK:{" "}
                        {pengguna.ptk ? (
                          pengguna.ptk.nama
                        ) : (
                          <span className="italic">Tidak terhubung</span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {bolehKelola && (
                <div className="flex flex-col gap-4 border-t border-border pt-4">
                  <FormLinkPtk
                    penggunaId={pengguna.id}
                    ptks={ptks}
                    currentPtkId={pengguna.ptkId}
                    action={linkAction}
                  />
                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                    <FormAturIzin
                      penggunaId={pengguna.id}
                      izin={akses.izin}
                      action={aturIzinAction}
                    />
                    <FormAturPembatasan
                      penggunaId={pengguna.id}
                      pembatasan={akses.pembatasan}
                      action={aturPembatasanAction}
                    />
                  </div>
                </div>
              )}
            </StationPanel>
          </li>
        );
      })}
    </ul>
  );
}
