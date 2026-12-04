import {
  Archive,
  Bell,
  BookMarked,
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  CalendarCheck,
  ClipboardList,
  CloudOff,
  FileQuestion,
  FileText,
  GraduationCap,
  KeyRound,
  Printer,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";

import { LineHeader, type TransitLineId } from "@/components/ui/transit-line";
import { KartuModul, type TampilanKartuModul } from "./kartu-modul";
import type { IzinReachability } from "./izin-reachability";

type ModulDashboard = {
  readonly visible: boolean;
  readonly icon: LucideIcon;
  readonly kode: string;
  readonly judul: string;
  readonly deskripsi: string;
  readonly href: string;
  readonly labelTombol: string;
  readonly tampilan?: TampilanKartuModul;
};

type GrupModul = {
  readonly line: TransitLineId;
  readonly judul: string;
  readonly deskripsi: string;
  readonly modules: readonly ModulDashboard[];
};

/**
 * Daftar (nav) kartu modul pada dashboard Satuan Pendidikan aktif.
 */
export function DaftarModul({
  reachability,
}: {
  reachability: IzinReachability;
}) {
  const {
    bolehLihatSinkronisasi,
    bolehLihatCetak,
    bolehLihatAbsensi,
    bolehLihatPermintaanAi,
    bolehLihatNotifikasi,
    bolehLihatEraport,
    bolehLihatBankSoal,
    bolehLihatPerangkatAjar,
    bolehLihatPesertaDidik,
    bolehLihatImporPesertaDidik,
    bolehLihatRombonganBelajar,
    bolehLihatTahunAjaran,
    bolehLihatAkses,
    bolehLihatBebanMengajar,
    bolehLihatPenilaian,
    bolehLihatArsip,
    bolehLihatKurikulum,
  } = reachability;

  const grupModul: readonly GrupModul[] = [
    {
      line: "ops",
      judul: "Operasional harian",
      deskripsi: "Alur kerja yang paling sering dibuka saat hari sekolah.",
      modules: [
        {
          visible: bolehLihatSinkronisasi,
          icon: CloudOff,
          kode: "OP-01",
          judul: "Sinkronisasi Data (Mode Offline)",
          deskripsi:
            "Lihat draf tertunda dan sinkronkan saat tersambung kembali.",
          href: "/dashboard/sinkronisasi",
          labelTombol: "Buka Sinkronisasi Data",
          tampilan: "utama",
        },
        {
          visible: bolehLihatAbsensi,
          icon: CalendarCheck,
          kode: "OP-02",
          judul: "Absensi Harian",
          deskripsi: "Catat kehadiran harian Peserta Didik.",
          href: "/dashboard/absensi",
          labelTombol: "Buka Absensi Harian",
        },
        {
          visible: bolehLihatNotifikasi,
          icon: Bell,
          kode: "OP-03",
          judul: "Notifikasi",
          deskripsi:
            "Lihat pengingat tugas tertunda dan kelola preferensi notifikasi.",
          href: "/dashboard/notifikasi",
          labelTombol: "Buka Notifikasi",
          tampilan: "ringkas",
        },
      ],
    },
    {
      line: "academic",
      judul: "Akademik",
      deskripsi: "Data pembelajaran, rombongan, dan periode akademik.",
      modules: [
        {
          visible: bolehLihatPesertaDidik,
          icon: Users,
          kode: "AK-01",
          judul: "Peserta Didik",
          deskripsi:
            "Kelola data Peserta Didik, Wali, Kontak Darurat, dan Mutasi.",
          href: "/dashboard/peserta-didik",
          labelTombol: "Buka Peserta Didik",
          tampilan: "utama",
        },
        {
          visible: bolehLihatRombonganBelajar,
          icon: GraduationCap,
          kode: "AK-02",
          judul: "Rombongan Belajar",
          deskripsi:
            "Kelola Tingkat, Rombongan Belajar, Penempatan, dan Kenaikan Tingkat.",
          href: "/dashboard/rombongan-belajar",
          labelTombol: "Buka Rombongan Belajar",
        },
        {
          visible: bolehLihatTahunAjaran,
          icon: Calendar,
          kode: "AK-03",
          judul: "Tahun Ajaran",
          deskripsi: "Kelola Tahun Ajaran aktif dan riwayat.",
          href: "/dashboard/tahun-ajaran",
          labelTombol: "Buka Tahun Ajaran",
        },
        {
          visible: bolehLihatBebanMengajar,
          icon: Briefcase,
          kode: "AK-04",
          judul: "Beban Mengajar",
          deskripsi: "Lihat Beban Mengajar dan Wali Kelas untuk periode aktif.",
          href: "/dashboard/beban-mengajar",
          labelTombol: "Buka Beban Mengajar",
        },
        {
          visible: bolehLihatKurikulum,
          icon: BookOpen,
          kode: "AK-05",
          judul: "Kurikulum",
          deskripsi:
            "Jelajahi Kurikulum Merdeka: Mata Pelajaran, Fase, Capaian, dan Tujuan Pembelajaran.",
          href: "/dashboard/kurikulum",
          labelTombol: "Buka Kurikulum",
          tampilan: "ringkas",
        },
      ],
    },
    {
      line: "docs",
      judul: "Dokumen & AI",
      deskripsi: "Penilaian, dokumen ajar, E-Raport, cetak, dan bantuan AI.",
      modules: [
        {
          visible: bolehLihatPenilaian,
          icon: ClipboardList,
          kode: "DK-01",
          judul: "Penilaian",
          deskripsi: "Kelola Komponen Nilai, Penilaian, dan lihat Nilai Akhir.",
          href: "/dashboard/penilaian",
          labelTombol: "Buka Penilaian",
          tampilan: "utama",
        },
        {
          visible: bolehLihatEraport,
          icon: FileText,
          kode: "DK-02",
          judul: "E-Raport",
          deskripsi: "Kelola Draf, Terbit, dan Revisi E-Raport.",
          href: "/dashboard/eraport",
          labelTombol: "Buka E-Raport",
        },
        {
          visible: bolehLihatCetak,
          icon: Printer,
          kode: "DK-03",
          judul: "Cetak E-Raport",
          deskripsi: "Pratinjau dan cetak E-Raport dengan Template Cetak.",
          href: "/dashboard/cetak",
          labelTombol: "Buka Cetak",
        },
        {
          visible: bolehLihatBankSoal,
          icon: FileQuestion,
          kode: "DK-04",
          judul: "Bank Soal",
          deskripsi: "Kelola Butir Soal dan rakit Paket Soal.",
          href: "/dashboard/bank-soal",
          labelTombol: "Buka Bank Soal",
        },
        {
          visible: bolehLihatPerangkatAjar,
          icon: BookMarked,
          kode: "DK-05",
          judul: "Perangkat Ajar",
          deskripsi:
            "Buat dan kelola Modul Ajar, RPP, Silabus, dan dokumen ajar lainnya.",
          href: "/dashboard/perangkat-ajar",
          labelTombol: "Buka Perangkat Ajar",
        },
        {
          visible: bolehLihatPermintaanAi,
          icon: Bot,
          kode: "DK-06",
          judul: "Permintaan AI",
          deskripsi: "Buat permintaan AI dan verifikasi draf.",
          href: "/dashboard/permintaan-ai",
          labelTombol: "Buka Permintaan AI",
          tampilan: "ringkas",
        },
      ],
    },
    {
      line: "gov",
      judul: "Akses & tata kelola",
      deskripsi: "Peran, impor data, retensi, dan pemulihan arsip.",
      modules: [
        {
          visible: bolehLihatAkses,
          icon: KeyRound,
          kode: "TK-01",
          judul: "Manajemen Akses",
          deskripsi:
            "Kelola PTK, Pengguna, Izin, dan Pembatasan untuk Satuan Pendidikan ini.",
          href: "/dashboard/akses",
          labelTombol: "Buka Manajemen Akses",
          tampilan: "utama",
        },
        {
          visible: bolehLihatImporPesertaDidik,
          icon: Upload,
          kode: "TK-02",
          judul: "Impor/Ekspor Peserta Didik",
          deskripsi: "Impor dan ekspor data Peserta Didik.",
          href: "/dashboard/impor-peserta-didik",
          labelTombol: "Buka Impor/Ekspor",
        },
        {
          visible: bolehLihatArsip,
          icon: Archive,
          kode: "TK-03",
          judul: "Arsip Data",
          deskripsi:
            "Kelola arsip, pemulihan data, retensi, dan riwayat perubahan.",
          href: "/dashboard/arsip",
          labelTombol: "Buka Arsip Data",
        },
      ],
    },
  ];

  return (
    <nav aria-label="Modul Satuan Pendidikan" className="flex flex-col gap-8">
      {grupModul.map((grup) => {
        const modules = grup.modules.filter((modul) => modul.visible);
        if (modules.length === 0) return null;
        const headingId = `modul-${grup.judul
          .toLowerCase()
          .replaceAll(" & ", "-")
          .replaceAll(" ", "-")}`;

        return (
          <section
            key={grup.judul}
            aria-labelledby={headingId}
            className="flex flex-col gap-4"
          >
            <LineHeader
              line={grup.line}
              title={grup.judul}
              description={grup.deskripsi}
              count={`${modules.length} modul`}
              headingId={headingId}
            />

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {modules.map((modul) => (
                <KartuModul
                  key={modul.href}
                  icon={modul.icon}
                  kode={modul.kode}
                  line={grup.line}
                  judul={modul.judul}
                  deskripsi={modul.deskripsi}
                  href={modul.href}
                  labelTombol={modul.labelTombol}
                  tampilan={modul.tampilan}
                />
              ))}
            </div>
          </section>
        );
      })}
    </nav>
  );
}
