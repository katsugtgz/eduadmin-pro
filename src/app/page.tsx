import Link from "next/link";
import {
  ArrowUpRight,
  BookMarked,
  ClipboardCheck,
  Compass,
  FileQuestion,
  QrCode,
  Settings,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { KepalaBeranda } from "@/components/beranda/kepala-beranda";
import { CardHover, PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

type Modul = {
  id: string;
  nama: string;
  kategori: string;
  ringkas: string;
  deskripsi: string;
  href: string;
  icon: LucideIcon;
  tone?: "primary" | "tertiary";
};

const FEATURED_MODULES: Modul[] = [
  {
    id: "peserta-didik",
    nama: "Peserta Didik",
    kategori: "Data Induk",
    ringkas: "Biodata, rombongan belajar & mutasi",
    deskripsi:
      "Peserta Didik, Rombongan Belajar, dan mutasi. Kelola data demografi Peserta Didik secara terpusat.",
    href: "/dashboard/peserta-didik",
    icon: Users,
    tone: "primary",
  },
  {
    id: "penilaian-eraport",
    nama: "Input Nilai & E-Raport",
    kategori: "Evaluasi & Rapor",
    ringkas: "Komponen nilai akhir & cetak A4/F4",
    deskripsi:
      "Penilaian terstruktur, penelusuran Nilai Akhir, dan cetak E-Raport resmi format A4/F4.",
    href: "/dashboard/penilaian",
    icon: ClipboardCheck,
    tone: "tertiary",
  },
];

const OPERATIONAL_MODULES: Modul[] = [
  {
    id: "absensi-qr",
    nama: "Absensi QR",
    kategori: "Harian",
    ringkas: "Rekap kehadiran kelas harian",
    deskripsi: "Absensi Peserta Didik lewat pemindaian QR dan rekap harian.",
    href: "/dashboard/absensi",
    icon: QrCode,
  },
  {
    id: "bank-soal",
    nama: "Bank Soal",
    kategori: "Asesmen",
    ringkas: "Klasifikasi butir & paket ujian",
    deskripsi: "Bank soal terklasifikasi lengkap dengan komposisi paket ujian.",
    href: "/dashboard/bank-soal",
    icon: FileQuestion,
  },
  {
    id: "perangkat-ajar",
    nama: "Perangkat Ajar",
    kategori: "Kurikulum",
    ringkas: "Modul ajar terverifikasi guru",
    deskripsi:
      "Modul Ajar, ATP, dan bahan ajar terpadu dengan verifikasi guru.",
    href: "/dashboard/perangkat-ajar",
    icon: BookMarked,
  },
];

const CONFIG_MODULES: Modul[] = [
  {
    id: "profil-saya",
    nama: "Profil Saya",
    kategori: "Akun",
    ringkas: "Identitas & peran kepegawaian",
    deskripsi:
      "Data pengguna dan kepegawaian Anda di Satuan Pendidikan aktif.",
    href: "/dashboard/pengaturan",
    icon: UserCheck,
  },
  {
    id: "pengaturan-sekolah",
    nama: "Pengaturan Sekolah",
    kategori: "Konfigurasi",
    ringkas: "Identitas sekolah & preferensi cetak",
    deskripsi: "Identitas, preferensi cetak, dan konfigurasi Satuan Pendidikan.",
    href: "/dashboard/pengaturan",
    icon: Settings,
  },
];

const LANGKAH_RINGKAS = [
  { nomor: "01", judul: "Masuk Akun", keterangan: "Autentikasi aman" },
  { nomor: "02", judul: "Pilih Sekolah", keterangan: "Data per sekolah" },
  { nomor: "03", judul: "Kelola Data", keterangan: "Siap operasional" },
] as const;

function ModuleGroupList({
  groupId,
  judul,
  modules,
  tone,
}: {
  groupId: string;
  judul: string;
  modules: Modul[];
  tone: "primary" | "tertiary";
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <p
        id={groupId}
        className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant"
      >
        {judul}
      </p>
      <ul aria-labelledby={groupId} className="flex flex-col gap-[2px]">
        {modules.map((modul) => {
          const Icon = modul.icon;
          const descId = `modul-desc-${modul.id}`;
          return (
            <li
              key={modul.nama}
              className="m3-segmented-item overflow-hidden bg-surface-container-low ring-1 ring-inset ring-outline-variant/35 transition-colors hover:bg-surface-container dark:ring-white/[0.05]"
            >
              <Link
                href={modul.href}
                aria-label={`Buka ${modul.nama}`}
                aria-describedby={descId}
                className="group flex min-h-[76px] items-center gap-4 px-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] transition-[background-color,color,border-radius] duration-200 ease-[var(--spring-spatial-fast)] group-hover:rounded-full ${
                    tone === "tertiary"
                      ? "bg-tertiary-container text-on-tertiary-container group-hover:bg-tertiary group-hover:text-on-tertiary"
                      : "bg-primary-container text-on-primary-container group-hover:bg-primary group-hover:text-primary-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="font-display text-lg leading-snug tracking-[-0.015em] text-on-surface transition-colors group-hover:text-primary sm:text-xl">
                      {modul.nama}
                    </h3>
                    <span className="shrink-0 rounded-full bg-surface-container-high px-2.5 py-0.5 text-xs font-semibold text-on-surface-variant">
                      {modul.kategori}
                    </span>
                  </div>
                  <p
                    id={descId}
                    className="mt-0.5 text-sm leading-snug text-on-surface-variant"
                  >
                    {modul.deskripsi}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container transition-[background-color,color,transform] duration-200 ease-[var(--spring-spatial-fast)] group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function BerandaPage() {
  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      <KepalaBeranda />

      {/* DAFTAR MODUL — Material 3 Expressive Featured Pair + Balanced Grouped Lists */}
      <section aria-labelledby="modul-judul" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="eyebrow-accent">Ekosistem Kerja</p>
            <h2
              id="modul-judul"
              className="font-display text-3xl leading-[1.14] tracking-[-0.02em] text-on-surface sm:text-4xl"
            >
              Daftar Modul
            </h2>
          </div>
          <span className="inline-flex items-center rounded-full bg-secondary-container px-3.5 py-1.5 text-xs font-semibold text-on-secondary-container">
            <span className="mr-1.5 font-mono font-bold text-primary">7</span>
            modul aktif
          </span>
        </div>

        {/* Pasangan Unggulan */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {FEATURED_MODULES.map((modul) => {
            const Icon = modul.icon;
            const isTertiary = modul.tone === "tertiary";
            const descId = `modul-desc-${modul.id}`;
            return (
              <CardHover
                key={modul.nama}
                asChild
                className="group flex flex-col justify-start gap-5 rounded-[28px] bg-surface-container-low p-6 shadow-warm ring-1 ring-inset ring-outline-variant/35 hover:bg-surface-container hover:shadow-warm-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:ring-white/[0.06] sm:p-7"
              >
                <Link
                  href={modul.href}
                  aria-label={`Buka ${modul.nama}`}
                  aria-describedby={descId}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex h-13 w-13 items-center justify-center transition-transform duration-200 ease-[var(--spring-spatial-fast)] group-hover:scale-105 ${
                        isTertiary
                          ? "rounded-full bg-tertiary-container text-on-tertiary-container"
                          : "rounded-[20px] bg-primary-container text-on-primary-container"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-surface-container-high px-3 py-1 text-xs font-semibold text-on-surface-variant">
                      {modul.kategori}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl leading-snug tracking-[-0.018em] text-on-surface transition-colors group-hover:text-primary">
                      {modul.nama}
                    </h3>
                    <p
                      id={descId}
                      className="mt-2 text-pretty text-sm leading-relaxed text-on-surface-variant sm:text-base"
                    >
                      {modul.deskripsi}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-outline-variant/50 pt-4 text-xs font-semibold text-on-surface-variant">
                    <span>{modul.ringkas}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container transition-[background-color,color,transform] duration-200 ease-[var(--spring-spatial-fast)] group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </CardHover>
            );
          })}
        </div>

        {/* Dua Grup Tersegmentasi Android 17 (seimbang 50/50 sejajar dengan pasangan unggulan) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-4">
          <ModuleGroupList
            groupId="grup-operasional"
            judul="Operasional & Kurikulum"
            modules={OPERATIONAL_MODULES}
            tone="primary"
          />
          <ModuleGroupList
            groupId="grup-konfigurasi"
            judul="Akun & Konfigurasi"
            modules={CONFIG_MODULES}
            tone="tertiary"
          />
        </div>
      </section>

      {/* TUR AWAL — Pita Ajakan Panduan */}
      <PageReveal
        as="section"
        aria-labelledby="tur-awal-beranda-judul"
        className="rounded-[28px] bg-primary-container/45 p-6 shadow-warm ring-1 ring-inset ring-primary/15 dark:bg-primary-container/35 dark:ring-primary/25 sm:p-8 lg:p-10"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col items-start gap-3 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated px-3 py-1 text-xs font-semibold text-on-surface">
              <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Mulai Cepat
            </span>
            <h2
              id="tur-awal-beranda-judul"
              className="font-display text-2xl leading-[1.16] tracking-[-0.018em] text-on-surface sm:text-3xl"
            >
              Tur Awal
            </h2>
            <p className="max-w-prose text-pretty text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Baru mengenal EduAdmin Pro? Pelajari alur kerja tiga langkah agar
              siap mencatat data Satuan Pendidikan dengan tenang.
            </p>
            <Button asChild className="mt-1">
              <Link href="/panduan">Lihat Panduan Penggunaan</Link>
            </Button>
          </div>

          <ol className="grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-3 lg:col-span-5">
            {LANGKAH_RINGKAS.map((step) => (
              <li
                key={step.nomor}
                className="rounded-[20px] bg-surface-elevated p-4 shadow-warm ring-1 ring-inset ring-outline-variant/25 dark:ring-white/[0.06]"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-xs font-bold text-primary"
                >
                  {step.nomor}
                </span>
                <p className="mt-1.5 font-display text-base leading-snug tracking-[-0.01em] text-on-surface">
                  {step.judul}
                </p>
                <p className="mt-0.5 text-xs text-on-surface-variant">
                  {step.keterangan}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </PageReveal>
    </div>
  );
}
