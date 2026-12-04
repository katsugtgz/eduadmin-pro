import type { TransitLineId } from "@/components/ui/transit-line";

export type FaqItem = {
  readonly kode: string;
  readonly line: TransitLineId;
  readonly q: string;
  readonly a: string;
  readonly refDoc?: string;
};

export const BANTUAN_FAQ: readonly FaqItem[] = [
  {
    kode: "Q-01",
    line: "ops",
    q: "Bagaimana cara mencatat Absensi QR?",
    a: "Buka modul Absensi QR dari Beranda atau menu operasional harian, pilih Rombongan Belajar, lalu pindai kode QR siswa untuk mencatat status Hadir, Izin, Sakit, atau Alpa secara cepat dan siap sinkronisasi.",
  },
  {
    kode: "Q-02",
    line: "academic",
    q: "Bagaimana cara menambah Peserta Didik?",
    a: "Pada Beranda Satuan Pendidikan Aktif, pilih modul Peserta Didik. Admin dan Kepala Sekolah dapat menambah Peserta Didik baru lengkap dengan data Wali, Kontak Darurat, dan mutasi. Guru dan Wali Kelas dapat melihat data sesuai peran masing-masing.",
  },
  {
    kode: "Q-03",
    line: "docs",
    q: "Bagaimana cara mencatat nilai?",
    a: "Buka modul Penilaian. Buat Komponen Nilai (misalnya Formatif, Sumatif), kemudian catat Penilaian per Peserta Didik. Nilai Akhir dihitung otomatis dari komponen yang Anda tentukan. Modul Penilaian menerapkan perlindungan kepemilikan data: hanya pemilik catatan nilai yang dapat mengubahnya.",
  },
  {
    kode: "Q-04",
    line: "docs",
    q: "Bagaimana cara mencetak E-Raport?",
    a: "Pada versi awal, cetak E-Raport berfokus pada pratinjau cetak dengan dukungan pengaturan kertas A4 dan F4 langsung dari browser. Tombol cetak memunculkan dialog cetak browser untuk menyimpan PDF atau mencetak langsung.",
  },
  {
    kode: "Q-05",
    line: "gov",
    q: "Bagaimana cara memilih Satuan Pendidikan?",
    a: "Setelah masuk, buka Beranda. Jika Anda memiliki lebih dari satu Keanggotaan Satuan Pendidikan, Anda akan diminta memilih Satuan Pendidikan Aktif. Pilihan ini menentukan ruang data yang dikelola; data antar Satuan Pendidikan selalu terpisah aman.",
  },
  {
    kode: "Q-06",
    line: "gov",
    q: "Apa saja batasan versi awal aplikasi?",
    a: "Versi awal mencakup identitas, multi-Satuan Pendidikan, data Pokok, Penilaian, Permintaan AI dengan verifikasi, serta dasar E-Raport. Fitur lanjutan seperti portal wali murid, otomasi WhatsApp/email, tanda tangan digital legal, editor rapor visual, kolaborasi real-time, dan analitik lintas sekolah disiapkan pada tahap berikutnya.",
    refDoc: "docs/POST-MVP.md",
  },
];
