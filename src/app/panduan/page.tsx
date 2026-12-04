import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  LogIn,
  School,
  Users,
} from "lucide-react";

import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import {
  LinePill,
  SectionEyebrow,
  TRANSIT_LINES,
  type TransitLineId,
} from "@/components/ui/transit-line";

export const metadata: Metadata = {
  title: "Panduan Penggunaan",
  description:
    "Panduan Penggunaan dan Tur Awal untuk EduAdmin Pro Premium dalam Bahasa Indonesia.",
};

const LANGKAH: {
  kode: string;
  line: TransitLineId;
  judul: string;
  detail: string;
  ikon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    kode: "01",
    line: "gov",
    judul: "Masuk dengan akun Anda",
    detail:
      "Gunakan tombol Masuk di pojok kanan atas. Akun terdaftar diberi Keanggotaan Satuan Pendidikan oleh Admin sekolah.",
    ikon: LogIn,
  },
  {
    kode: "02",
    line: "ops",
    judul: "Pilih Satuan Pendidikan Aktif",
    detail:
      "Jika memiliki lebih dari satu Keanggotaan, pilih Satuan Pendidikan yang dikelola. Setiap data sekolah selalu terisolasi.",
    ikon: School,
  },
  {
    kode: "03",
    line: "academic",
    judul: "Kelola Peserta Didik dan Nilai",
    detail:
      "Buka modul Peserta Didik untuk mencatat data siswa, lalu catat nilai dan cetak rapor semester melalui E-Raport.",
    ikon: Users,
  },
];

const PERAN_AKSES = [
  {
    peran: "Admin Satuan Pendidikan",
    cakupan: "Profil sekolah, PTK, akses pengguna, dan seluruh modul.",
    dot: "bg-line-gov",
  },
  {
    peran: "Kepala Sekolah",
    cakupan: "Pemantauan operasional, laporan nilai, dan persetujuan rapor.",
    dot: "bg-line-ops",
  },
  {
    peran: "Wali Kelas",
    cakupan: "Pemantauan rombongan belajar, absensi harian, dan E-Raport.",
    dot: "bg-line-academic",
  },
  {
    peran: "Guru Mata Pelajaran",
    cakupan: "Penilaian harian, Bank Soal, dan penyusunan Perangkat Ajar.",
    dot: "bg-line-docs",
  },
] as const;

export default function PanduanPage() {
  return (
    <div className="flex flex-col gap-10 md:gap-12">
      {/* HERO — AstryX page header with inset 4-line stripe & role reference */}
      <PageReveal
        as="section"
        className="relative isolate overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm"
      >
        <div className="px-6 pt-5 sm:px-10 sm:pt-6 lg:px-12">
          <div
            aria-hidden="true"
            className="transit-stripe rounded-full opacity-90"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 px-6 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10 lg:px-12 lg:pb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-emphasized bg-background px-3 py-1">
              <BookOpen className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="eyebrow text-muted-foreground">
                Jalur Mulai · 3 Stasiun
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl leading-[1.04] tracking-tight text-foreground sm:text-5xl">
              Panduan Penggunaan
            </h1>

            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Tiga langkah untuk mulai mengelola Satuan Pendidikan Anda: masuk,
              pilih Satuan Pendidikan Aktif, lalu kelola Peserta Didik dan Nilai.
              Butuh jawaban lebih rinci? Lanjutkan ke{" "}
              <Link
                href="/bantuan"
                className="rounded-sm font-semibold text-foreground underline decoration-accent/60 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                Pusat Bantuan
              </Link>
              .
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild size="lg" className="group w-full sm:w-fit">
                <Link href="/dashboard">
                  Masuk ke Dashboard
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="group w-full sm:w-fit"
              >
                <Link href="/">
                  <ArrowLeft
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:-translate-x-0.5"
                  />
                  Kembali ke Beranda
                </Link>
              </Button>
            </div>
          </div>

          {/* Distinct role overview panel (no step duplication, uses divs so listitem count stays exact) */}
          <div className="rounded-[var(--radius-container)] border border-border bg-background/90 p-5 shadow-warm">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="eyebrow text-muted-foreground">
                Peran &amp; Akses Sekolah
              </span>
              <span className="font-mono text-[11px] font-semibold text-accent">
                {PERAN_AKSES.length} PERAN
              </span>
            </div>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {PERAN_AKSES.map((item) => (
                <div
                  key={item.peran}
                  className="flex items-start gap-3 rounded-[var(--radius-element)] border border-border bg-card px-3.5 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {item.peran}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.cakupan}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageReveal>

      {/* LANGKAH BERIKUTNYA — Un-occluded Transit Stepper + 3 Cards */}
      <section aria-labelledby="langkah-judul" className="flex flex-col gap-6">
        <PageReveal className="flex flex-col gap-2" delay={2}>
          <SectionEyebrow label="Rute Onboarding" line="academic" />
          <h2
            id="langkah-judul"
            className="mt-1 font-display text-3xl tracking-tight text-foreground sm:text-4xl"
          >
            Langkah berikutnya
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Ikuti rute berurutan di bawah ini untuk mengaktifkan alur kerja
            harian sekolah Anda.
          </p>
        </PageReveal>

        {/* Continuous horizontal route track centered directly over the 3 cards on lg+ */}
        <div
          aria-hidden="true"
          className="relative hidden lg:grid lg:grid-cols-3 lg:gap-5"
        >
          <div className="absolute left-[calc((100%-2.5rem)/6)] right-[calc((100%-2.5rem)/6)] top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-line-gov via-line-ops to-line-academic" />
          {LANGKAH.map((step) => {
            const meta = TRANSIT_LINES[step.line];
            return (
              <div key={step.kode} className="relative z-10 flex justify-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 bg-card font-mono text-xs font-bold text-foreground shadow-warm ${meta.ringClass}`}
                >
                  {step.kode}
                </span>
              </div>
            );
          })}
        </div>

        <ol className="grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-3">
          {LANGKAH.map((step) => {
            const Icon = step.ikon;
            const meta = TRANSIT_LINES[step.line];
            return (
              <li key={step.judul} className="list-none">
                <div className="flex h-full flex-col rounded-[var(--radius-container)] border border-border bg-card p-6 shadow-warm">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-muted-foreground lg:hidden">
                        {step.kode}
                      </span>
                      <LinePill line={step.line} showLabel />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-element)] ${meta.iconWellClass}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl tracking-tight text-foreground">
                    {step.judul}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* FOOTER NOTE */}
      <PageReveal
        as="aside"
        delay={4}
        aria-label="Catatan kaki"
        className="rounded-[var(--radius-container)] border border-border bg-card p-6 shadow-warm"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2.5 text-sm text-muted-foreground sm:text-base">
            <BookOpen
              className="h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>Butuh jawaban atas pertanyaan operasional sekolah?</span>
          </p>
          <Button
            asChild
            variant="outline"
            className="group w-full shrink-0 sm:w-fit"
          >
            <Link href="/bantuan">
              Buka Pusat Bantuan
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </PageReveal>
    </div>
  );
}
