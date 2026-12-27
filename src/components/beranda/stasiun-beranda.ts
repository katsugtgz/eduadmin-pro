import { STASIUN_KODE, type TransitLineId } from "@/components/ui/transit-line-meta";

export type StasiunBeranda = {
  readonly kode: string;
  readonly nama: string;
  readonly mapNama: string;
  readonly deskripsi: string;
  readonly href: string;
  readonly line: TransitLineId;
  readonly interchange?: boolean;
};

/**
 * Canonical 7-station directory shared 1:1 by PetaJalurSvg and Daftar Modul
 * on the landing page, ordered cleanly L1 -> L2 -> L3 -> L4.
 */
export const STASIUN_BERANDA: readonly StasiunBeranda[] = [
  {
    kode: STASIUN_KODE.absensi,
    nama: "Absensi QR",
    mapNama: "Absensi QR",
    deskripsi:
      "Pencatatan kehadiran harian Peserta Didik (dukungan pemindai QR pasca-MVP).",
    href: "/dashboard/absensi",
    line: "ops",
    interchange: true,
  },
  {
    kode: STASIUN_KODE.pesertaDidik,
    nama: "Peserta Didik",
    mapNama: "Peserta Didik",
    deskripsi: "Data Peserta Didik, Rombongan Belajar, dan mutasi terpusat.",
    href: "/dashboard/peserta-didik",
    line: "academic",
    interchange: true,
  },
  {
    kode: STASIUN_KODE.penilaian,
    nama: "Input Nilai & E-Raport",
    mapNama: "Input Nilai & E-Raport",
    deskripsi: "Penilaian, Nilai Akhir, dan pratinjau cetak E-Raport.",
    href: "/dashboard/penilaian",
    line: "docs",
    interchange: true,
  },
  {
    kode: STASIUN_KODE.bankSoal,
    nama: "Bank Soal",
    mapNama: "Bank Soal",
    deskripsi: "Bank soal terstruktur dengan komposisi dan taksonomi.",
    href: "/dashboard/bank-soal",
    line: "docs",
  },
  {
    kode: STASIUN_KODE.perangkatAjar,
    nama: "Perangkat Ajar",
    mapNama: "Perangkat Ajar",
    deskripsi: "Modul Ajar, ATP, dan bahan ajar terpadu.",
    href: "/dashboard/perangkat-ajar",
    line: "docs",
  },
  {
    kode: STASIUN_KODE.profilSekolah,
    nama: "Profil Sekolah",
    mapNama: "Profil Sekolah",
    deskripsi: "Identitas Satuan Pendidikan, NPSN, alamat, dan peran aktif Anda.",
    href: "/dashboard/pengaturan",
    line: "gov",
  },
  {
    kode: STASIUN_KODE.pengaturanSekolah,
    nama: "Pengaturan Sekolah",
    mapNama: "Pengaturan Sekolah",
    deskripsi: "Identitas, jenjang, dan konfigurasi utama Satuan Pendidikan.",
    href: "/dashboard/pengaturan",
    line: "gov",
    interchange: true,
  },
];
