import type { ReactNode } from "react";

import {
  formatNilaiEraport,
  parseBadanEraport,
  type KehadiranEraport,
  type MataPelajaranEraport,
  type PesertaDidikEraport,
} from "./badan-eraport-helpers";

type Varian = "cetak" | "layar";

interface KelasBadan {
  readonly bingkai: string;
  readonly judulBagian: string;
  readonly pasanganLabel: string;
  readonly label: string;
  readonly nilai: string;
  readonly bingkaiCatatan: string;
  readonly tabel: string;
  readonly th: string;
  readonly td: string;
  readonly kehadiranBungkus: string;
  readonly kehadiranItem: string;
  readonly fallback: string;
}

const KELAS_CETAK: KelasBadan = {
  bingkai: "flex flex-col gap-4",
  judulBagian:
    "text-[0.7rem] font-semibold uppercase tracking-wide text-slate-700",
  pasanganLabel: "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6",
  label: "text-slate-600",
  nilai: "font-medium text-slate-900",
  bingkaiCatatan: "rounded-sm border border-slate-200 bg-slate-50 p-3",
  tabel: "w-full border-collapse text-sm",
  th: "border border-slate-400 bg-slate-100 px-2 py-1 text-left font-semibold text-slate-800",
  td: "border border-slate-400 px-2 py-1 align-top text-slate-900",
  kehadiranBungkus: "flex flex-wrap gap-x-6 gap-y-1",
  kehadiranItem: "text-slate-900",
  fallback:
    "rounded-sm border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600",
};

const KELAS_LAYAR: KelasBadan = {
  bingkai: "flex flex-col gap-3",
  judulBagian: "eyebrow text-muted-foreground",
  pasanganLabel: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6",
  label: "text-muted-foreground",
  nilai: "font-medium text-foreground",
  bingkaiCatatan: "rounded-lg bg-muted/40 p-3",
  tabel: "w-full border-collapse text-sm",
  th: "border border-border bg-muted/40 px-2 py-1 text-left font-semibold text-foreground",
  td: "border border-border px-2 py-1 align-top text-foreground",
  kehadiranBungkus: "flex flex-wrap gap-x-6 gap-y-1",
  kehadiranItem: "text-foreground",
  fallback:
    "rounded-lg border border-dashed border-border bg-muted/30 p-4 text-sm text-muted-foreground",
};

function kelasUntuk(varian: Varian): KelasBadan {
  return varian === "cetak" ? KELAS_CETAK : KELAS_LAYAR;
}

function PasanganLabel({
  label,
  nilai,
  k,
}: {
  label: string;
  nilai: ReactNode;
  k: KelasBadan;
}) {
  if (nilai === null || nilai === "") return null;
  return (
    <div className="flex flex-col gap-0.5">
      <span className={k.label}>{label}</span>
      <span className={k.nilai}>{nilai}</span>
    </div>
  );
}

function BagianIdentitas({
  pd,
  k,
}: {
  pd: PesertaDidikEraport;
  k: KelasBadan;
}) {
  if (pd.nama === null && pd.nisn === null && pd.kelas === null) return null;
  return (
    <div className="flex flex-col gap-2">
      <span className={k.judulBagian}>Identitas Peserta Didik</span>
      <div className={k.pasanganLabel}>
        <PasanganLabel label="Nama" nilai={pd.nama} k={k} />
        <PasanganLabel label="NISN" nilai={pd.nisn} k={k} />
        <PasanganLabel label="Kelas" nilai={pd.kelas} k={k} />
      </div>
    </div>
  );
}

function BagianMataPelajaran({
  daftar,
  k,
}: {
  daftar: readonly MataPelajaranEraport[];
  k: KelasBadan;
}) {
  if (daftar.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      <span className={k.judulBagian}>Mata Pelajaran</span>
      <table className={k.tabel}>
        <thead>
          <tr>
            <th scope="col" className={`${k.th} w-8 text-center`}>
              No
            </th>
            <th scope="col" className={k.th}>
              Mata Pelajaran
            </th>
            <th scope="col" className={`${k.th} text-center`}>
              Nilai
            </th>
            <th scope="col" className={`${k.th} text-center`}>
              Predikat
            </th>
            <th scope="col" className={k.th}>
              Catatan
            </th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((mp, i) => (
            <tr key={mp.nama ?? `baris-${i + 1}`}>
              <td className={`${k.td} text-center`}>{i + 1}</td>
              <td className={k.td}>{mp.nama ?? "—"}</td>
              <td className={`${k.td} text-center tabular-nums`}>
                {mp.nilai !== null ? formatNilaiEraport(mp.nilai) : "—"}
              </td>
              <td className={`${k.td} text-center`}>
                {mp.predikat ?? "—"}
              </td>
              <td className={k.td}>{mp.catatan ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BagianKehadiran({
  kh,
  k,
}: {
  kh: KehadiranEraport;
  k: KelasBadan;
}) {
  if (kh.sakit === null && kh.izin === null && kh.alpa === null) return null;
  return (
    <div className="flex flex-col gap-2">
      <span className={k.judulBagian}>Kehadiran</span>
      <div className={k.kehadiranBungkus}>
        <span className={k.kehadiranItem}>
          <span className={k.label}>Sakit: </span>
          {kh.sakit ?? "—"}
        </span>
        <span className={k.kehadiranItem}>
          <span className={k.label}>Izin: </span>
          {kh.izin ?? "—"}
        </span>
        <span className={k.kehadiranItem}>
          <span className={k.label}>Alpa: </span>
          {kh.alpa ?? "—"}
        </span>
      </div>
    </div>
  );
}

function BagianEkstrakurikuler({
  nilai,
  k,
}: {
  nilai: string | null;
  k: KelasBadan;
}) {
  if (nilai === null) return null;
  return (
    <div className="flex flex-col gap-2">
      <span className={k.judulBagian}>Ekstrakurikuler</span>
      <p className={k.nilai}>{nilai}</p>
    </div>
  );
}

function BagianCatatanWali({
  nilai,
  k,
}: {
  nilai: string | null;
  k: KelasBadan;
}) {
  if (nilai === null) return null;
  return (
    <div className="flex flex-col gap-2">
      <span className={k.judulBagian}>Catatan Wali Kelas</span>
      <p className={`${k.bingkaiCatatan} text-sm leading-relaxed`}>{nilai}</p>
    </div>
  );
}

/**
 * Render the E-Raport `konten` payload as a structured Bahasa-Indonesia
 * report body. Resilient to missing fields and unknown shapes.
 */
export function BadanEraport({
  konten,
  varian,
}: {
  konten: unknown;
  varian: Varian;
}) {
  const badan = parseBadanEraport(konten);
  const k = kelasUntuk(varian);

  if (badan.tidakDikenali) {
    return (
      <div className={k.bingkai}>
        <p className={k.fallback}>
          Konten laporan ini tidak menggunakan struktur E-Raport yang dikenali,
          sehingga tidak dapat ditampilkan dalam format baku.
        </p>
      </div>
    );
  }

  return (
    <div className={k.bingkai}>
      <BagianIdentitas pd={badan.pesertaDidik} k={k} />
      <BagianMataPelajaran daftar={badan.mataPelajaran} k={k} />
      <BagianKehadiran kh={badan.kehadiran} k={k} />
      <BagianEkstrakurikuler nilai={badan.ekstrakurikuler} k={k} />
      <BagianCatatanWali nilai={badan.catatanWaliKelas} k={k} />
    </div>
  );
}
