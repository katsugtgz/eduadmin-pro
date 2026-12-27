import type { TransitLineId } from "@/components/ui/transit-line-meta";

export type FaqItem = {
  readonly kode: string;
  readonly line: TransitLineId;
  readonly q: string;
  readonly a: string;
  readonly refDoc?: string;
  readonly stationHref?: string;
  readonly stationCta?: string;
};

export const BANTUAN_FAQ: readonly FaqItem[] = [
  {
    kode: "Q-01",
    line: "ops",
    q: "Bagaimana cara mencatat Absensi Harian?",
    a: "Buka modul Absensi Harian (OP-02) dari Dashboard atau navigasi jalur Operasional, pilih Rombongan Belajar serta tanggal kehadiran, lalu catat status Hadir, Izin, Sakit, atau Alpa secara manual. Pemindai QR belum tersedia pada versi awal dan segera hadir pada pembaruan berikutnya.",
    stationHref: "/dashboard/absensi",
    stationCta: "Buka OP-02 · Absensi Harian",
  },
  {
    kode: "Q-02",
    line: "academic",
    q: "Bagaimana cara menambah Peserta Didik?",
    a: "Pada Dashboard Satuan Pendidikan Aktif, pilih modul Peserta Didik (AK-01). Admin dapat menambah Peserta Didik baru lalu melengkapi data Wali, Kontak Darurat, dan mutasi pada halaman detail siswa. Kepala Sekolah, Wali Kelas, dan Guru Mata Pelajaran dapat melihat data sesuai peran masing-masing.",
    stationHref: "/dashboard/peserta-didik",
    stationCta: "Buka AK-01 · Peserta Didik",
  },
  {
    kode: "Q-03",
    line: "docs",
    q: "Bagaimana cara mencatat nilai?",
    a: "Buka modul Penilaian (DK-01). Buat Komponen Nilai (misalnya Formatif, Sumatif), kemudian catat Penilaian per Peserta Didik. Nilai Akhir dihitung otomatis dari komponen yang Anda tentukan. Modul Penilaian melindungi kepemilikan data: pemilik catatan nilai dapat mengubahnya, dan Admin dapat mengelola catatan nilai di tingkat Satuan Pendidikan.",
    stationHref: "/dashboard/penilaian",
    stationCta: "Buka DK-01 · Penilaian",
  },
  {
    kode: "Q-04",
    line: "docs",
    q: "Bagaimana cara mencetak E-Raport?",
    a: "Pada versi awal, cetak E-Raport melalui E-Raport (DK-02) dan Cetak Dokumen (DK-03) berfokus pada pratinjau cetak dengan dukungan pengaturan kertas A4 dan F4 langsung dari browser. Tombol cetak memunculkan dialog cetak browser untuk menyimpan PDF atau mencetak langsung.",
    stationHref: "/dashboard/cetak",
    stationCta: "Buka DK-03 · Cetak Dokumen",
  },
  {
    kode: "Q-05",
    line: "gov",
    q: "Bagaimana cara memilih Satuan Pendidikan?",
    a: "Setelah masuk, buka Dashboard. Jika Anda memiliki lebih dari satu Keanggotaan Satuan Pendidikan, Anda akan diminta memilih Satuan Pendidikan Aktif. Pilihan ini menentukan ruang data yang dikelola; data antar Satuan Pendidikan selalu terpisah aman.",
    stationHref: "/dashboard",
    stationCta: "Buka Dashboard Sekolah",
  },
  {
    kode: "Q-06",
    line: "gov",
    q: "Apa saja batasan versi awal aplikasi?",
    a: "Versi awal mencakup identitas, multi-Satuan Pendidikan, data Pokok, Penilaian, Permintaan AI dengan verifikasi, serta dasar E-Raport. Fitur lanjutan seperti portal wali murid, otomasi WhatsApp/email, tanda tangan digital legal, editor rapor visual, kolaborasi real-time, dan analitik lintas sekolah disiapkan pada tahap berikutnya.",
    refDoc: "docs/POST-MVP.md",
  },
];
