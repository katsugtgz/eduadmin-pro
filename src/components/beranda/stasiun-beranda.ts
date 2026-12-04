import type { TransitLineId } from "@/components/ui/transit-line";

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
    kode: "OP-01",
    nama: "Absensi QR",
    mapNama: "Absensi QR",
    deskripsi: "Pencatatan kehadiran Peserta Didik dengan pindai QR.",
    href: "/dashboard/absensi",
    line: "ops",
    interchange: true,
  },
  {
    kode: "AK-01",
    nama: "Peserta Didik",
    mapNama: "Peserta Didik",
    deskripsi: "Data Peserta Didik, Rombongan Belajar, dan mutasi terpusat.",
    href: "/dashboard/peserta-didik",
    line: "academic",
    interchange: true,
  },
  {
    kode: "DK-01",
    nama: "Input Nilai & E-Raport",
    mapNama: "Input Nilai & E-Raport",
    deskripsi: "Penilaian, Nilai Akhir, dan pratinjau cetak E-Raport.",
    href: "/dashboard/penilaian",
    line: "docs",
    interchange: true,
  },
  {
    kode: "DK-02",
    nama: "Bank Soal",
    mapNama: "Bank Soal",
    deskripsi: "Bank soal terstruktur dengan komposisi dan taksonomi.",
    href: "/dashboard/bank-soal",
    line: "docs",
  },
  {
    kode: "DK-03",
    nama: "Perangkat Ajar",
    mapNama: "Perangkat Ajar",
    deskripsi: "Modul Ajar, ATP, dan bahan ajar terpadu.",
    href: "/dashboard/perangkat-ajar",
    line: "docs",
  },
  {
    kode: "TK-01",
    nama: "Profil Saya",
    mapNama: "Profil Saya",
    deskripsi: "Data akun pengguna, peran aktif, dan informasi kepegawaian.",
    href: "/dashboard/pengaturan",
    line: "gov",
  },
  {
    kode: "TK-02",
    nama: "Pengaturan Sekolah",
    mapNama: "Pengaturan Sekolah",
    deskripsi: "Identitas, jenjang, dan konfigurasi utama Satuan Pendidikan.",
    href: "/dashboard/pengaturan",
    line: "gov",
    interchange: true,
  },
];
