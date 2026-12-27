import {
  STASIUN_KODE,
  type TransitLineId,
} from "@/components/ui/transit-line-meta";
import {
  DaftarModulClient,
  type GrupModulData,
  type ModulIconKey,
} from "./daftar-modul-client";
import type { IzinReachability } from "./izin-reachability";
import type { TampilanKartuModul } from "./kartu-modul";

type ModulDashboard = {
  readonly visible: boolean;
  readonly iconKey: ModulIconKey;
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

function buildGrupModul(reachability: IzinReachability): readonly GrupModul[] {
  const {
    bolehAtur,
    bolehLihatPesertaDidik,
    bolehLihatRombonganBelajar,
    bolehLihatTahunAjaran,
    bolehLihatKurikulum,
    bolehLihatBebanMengajar,
    bolehLihatPenilaian,
    bolehLihatEraport,
    bolehLihatCetak,
    bolehLihatBankSoal,
    bolehLihatPerangkatAjar,
    bolehLihatPermintaanAi,
    bolehLihatAbsensi,
    bolehLihatSinkronisasi,
    bolehLihatNotifikasi,
    bolehLihatAkses,
    bolehLihatImporPesertaDidik,
    bolehLihatArsip,
  } = reachability;

  return [
    {
      line: "ops",
      judul: "Operasional harian",
      deskripsi:
        "Sinkronisasi mode offline, kehadiran harian, dan kotak notifikasi.",
      modules: [
        {
          visible: bolehLihatSinkronisasi,
          iconKey: "refreshCw",
          kode: STASIUN_KODE.sinkronisasi,
          judul: "Sinkronisasi Data",
          deskripsi:
            "Kelola draf nilai & absensi tertunda saat mode offline.",
          href: "/dashboard/sinkronisasi",
          labelTombol: "Buka Sinkronisasi Data",
        },
        {
          visible: bolehLihatAbsensi,
          iconKey: "calendarCheck",
          kode: STASIUN_KODE.absensi,
          judul: "Absensi Harian",
          deskripsi:
            "Catat kehadiran harian siswa per rombel & tanggal.",
          href: "/dashboard/absensi",
          labelTombol: "Buka Absensi Harian",
        },
        {
          visible: bolehLihatNotifikasi,
          iconKey: "bell",
          kode: STASIUN_KODE.notifikasi,
          judul: "Notifikasi",
          deskripsi: "Pesan, pengingat tugas, dan preferensi pengingat Anda.",
          href: "/dashboard/notifikasi",
          labelTombol: "Buka Notifikasi",
        },
      ],
    },
    {
      line: "academic",
      judul: "Akademik",
      deskripsi:
        "Data Peserta Didik, penempatan kelas, beban ajar guru, dan referensi kurikulum.",
      modules: [
        {
          visible: bolehLihatPesertaDidik,
          iconKey: "users",
          kode: STASIUN_KODE.pesertaDidik,
          judul: "Peserta Didik",
          deskripsi:
            "Kelola daftar Peserta Didik, biodata, wali, dan mutasi.",
          href: "/dashboard/peserta-didik",
          labelTombol: "Buka Peserta Didik",
        },
        {
          visible: bolehLihatRombonganBelajar,
          iconKey: "graduationCap",
          kode: STASIUN_KODE.rombonganBelajar,
          judul: "Rombongan Belajar",
          deskripsi:
            "Kelola tingkat, kelas, penempatan, dan kenaikan tingkat.",
          href: "/dashboard/rombongan-belajar",
          labelTombol: "Buka Rombongan Belajar",
        },
        {
          visible: bolehLihatTahunAjaran,
          iconKey: "calendar",
          kode: STASIUN_KODE.tahunAjaran,
          judul: "Tahun Ajaran",
          deskripsi: "Kelola Tahun Ajaran dan Semester Aktif sekolah.",
          href: "/dashboard/tahun-ajaran",
          labelTombol: "Buka Tahun Ajaran",
        },
        {
          visible: bolehLihatBebanMengajar,
          iconKey: "briefcase",
          kode: STASIUN_KODE.bebanMengajar,
          judul: "Beban Mengajar",
          deskripsi:
            "Penugasan guru per mapel dan penetapan wali kelas.",
          href: "/dashboard/beban-mengajar",
          labelTombol: "Buka Beban Mengajar",
        },
        {
          visible: bolehLihatKurikulum,
          iconKey: "bookOpen",
          kode: STASIUN_KODE.kurikulum,
          judul: "Kurikulum",
          deskripsi:
            "Struktur kurikulum nasional, mapel, dan capaian belajar.",
          href: "/dashboard/kurikulum",
          labelTombol: "Buka Kurikulum",
        },
      ],
    },
    {
      line: "docs",
      judul: "Dokumen & AI",
      deskripsi:
        "Penilaian, penyusunan & cetak E-Raport, Bank Soal, dan bantuan AI.",
      modules: [
        {
          visible: bolehLihatPenilaian,
          iconKey: "clipboardList",
          kode: STASIUN_KODE.penilaian,
          judul: "Penilaian",
          deskripsi:
            "Komponen nilai, agenda penilaian, dan rekap nilai akhir.",
          href: "/dashboard/penilaian",
          labelTombol: "Buka Penilaian",
        },
        {
          visible: bolehLihatEraport,
          iconKey: "fileText",
          kode: STASIUN_KODE.eraport,
          judul: "E-Raport",
          deskripsi:
            "Susun draf, terbitkan rapor, dan kelola riwayat revisi.",
          href: "/dashboard/eraport",
          labelTombol: "Buka E-Raport",
        },
        {
          visible: bolehLihatCetak,
          iconKey: "printer",
          kode: STASIUN_KODE.cetak,
          judul: "Cetak Dokumen",
          deskripsi:
            "Susun template A4/F4 dan cetak E-Raport berstatus Terbit.",
          href: "/dashboard/cetak",
          labelTombol: "Buka Cetak",
        },
        {
          visible: bolehLihatBankSoal,
          iconKey: "fileQuestion",
          kode: STASIUN_KODE.bankSoal,
          judul: "Bank Soal",
          deskripsi:
            "Kelola butir soal, rakit paket soal, dan tempel JSON dari AI.",
          href: "/dashboard/bank-soal",
          labelTombol: "Buka Bank Soal",
        },
        {
          visible: bolehLihatPerangkatAjar,
          iconKey: "bookMarked",
          kode: STASIUN_KODE.perangkatAjar,
          judul: "Perangkat Ajar",
          deskripsi:
            "Kelola Modul Ajar, RPP, Silabus, Prota, dan Promes sekolah.",
          href: "/dashboard/perangkat-ajar",
          labelTombol: "Buka Perangkat Ajar",
        },
        {
          visible: bolehLihatPermintaanAi,
          iconKey: "bot",
          kode: STASIUN_KODE.permintaanAi,
          judul: "Permintaan AI",
          deskripsi:
            "Buat draf AI teraudit dan pantau kuota sekolah.",
          href: "/dashboard/permintaan-ai",
          labelTombol: "Buka Permintaan AI",
        },
      ],
    },
    {
      line: "gov",
      judul: "Akses & tata kelola",
      deskripsi:
        "Manajemen PTK & peran pengguna, impor CSV massal, dan arsip data.",
      modules: [
        {
          visible: bolehLihatAkses,
          iconKey: "keyRound",
          kode: STASIUN_KODE.akses,
          judul: "Manajemen Akses",
          deskripsi: "Kelola data PTK, akun pengguna, dan pembatasan izin.",
          href: "/dashboard/akses",
          labelTombol: "Buka Manajemen Akses",
        },
        {
          visible: bolehLihatImporPesertaDidik,
          iconKey: "upload",
          kode: STASIUN_KODE.imporPesertaDidik,
          judul: "Impor/Ekspor Peserta Didik",
          deskripsi: "Impor data massal dan ekspor CSV Peserta Didik.",
          href: "/dashboard/impor-peserta-didik",
          labelTombol: "Buka Impor/Ekspor",
        },
        {
          visible: bolehLihatArsip,
          iconKey: "archive",
          kode: STASIUN_KODE.arsip,
          judul: "Arsip Data",
          deskripsi:
            "Kelola arsip, pemulihan data, retensi, dan riwayat perubahan.",
          href: "/dashboard/arsip",
          labelTombol: "Buka Arsip Data",
        },
        {
          visible: bolehAtur,
          iconKey: "settings",
          kode: STASIUN_KODE.profilSekolah,
          judul: "Pengaturan Sekolah",
          deskripsi:
            "Identitas sekolah, NPSN, kepala sekolah, dan profil.",
          href: "/dashboard/pengaturan",
          labelTombol: "Buka Konfigurasi Satuan",
        },
      ],
    },
  ];
}

const EMPTY_STATION_BADGES: Readonly<Record<string, string>> = {};

/**
 * Daftar semua modul pada dashboard Satuan Pendidikan aktif — dikelompokkan
 * ke dalam 4 papan stasiun transit (L1–L4) dengan filter cepat lintas jalur.
 */
export function DaftarModul({
  reachability,
  stationBadges = EMPTY_STATION_BADGES,
}: {
  reachability: IzinReachability;
  stationBadges?: Readonly<Record<string, string>>;
}) {
  const grupModul: readonly GrupModulData[] = buildGrupModul(reachability)
    .map((grup) => ({
      line: grup.line,
      judul: grup.judul,
      deskripsi: grup.deskripsi,
      modules: grup.modules
        .filter((modul) => modul.visible)
        .map(({ visible: _visible, ...rest }) => rest),
    }))
    .filter((grup) => grup.modules.length > 0);

  return (
    <DaftarModulClient
      grupModul={grupModul}
      stationBadges={stationBadges}
    />
  );
}
