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
} from "@/components/ui/transit-line";
import {
  TRANSIT_LINES,
  type TransitLineId,
} from "@/components/ui/transit-line-meta";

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
      "Gunakan tombol Masuk ke Dashboard atau Masuk di pojok kanan atas. Akun terdaftar diberi Keanggotaan Satuan Pendidikan oleh Admin sekolah.",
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
    cakupanSingkat: "Profil, PTK & semua modul",
    dot: "bg-line-gov",
  },
  {
    peran: "Kepala Sekolah",
    cakupan: "Pemantauan operasional, laporan nilai, dan persetujuan rapor.",
    cakupanSingkat: "Pantau operasi, nilai & rapor",
    dot: "bg-line-ops",
  },
  {
    peran: "Wali Kelas",
    cakupan: "Pemantauan rombongan belajar, absensi harian, dan E\u2011Raport.",
    cakupanSingkat: "Rombel, Absensi & E\u2011Raport",
    dot: "bg-line-academic",
  },
  {
    peran: "Guru Mata Pelajaran",
    cakupan: "Penilaian harian, Bank Soal, dan penyusunan Perangkat Ajar.",
    cakupanSingkat: "Nilai, Bank Soal & Perangkat Ajar",
    dot: "bg-line-docs",
  },
] as const;

const STEP_ICON_CIRCLE_CLASS: Record<TransitLineId, string> = {
  ops: "bg-line-ops-muted text-line-ops-fg",
  academic: "bg-line-academic-muted text-line-academic-fg",
  docs: "bg-line-docs-muted text-line-docs-fg",
  gov: "bg-line-gov-muted text-line-gov-fg",
};

function PanelPeranAkses({ className }: { className?: string }) {
  return (
    <div
      className={`rounded-[var(--radius-container)] border border-border bg-background/90 p-3.5 sm:p-5 ${className ?? ""}`}
    >
      <div className="flex items-center justify-between border-b border-border pb-2 sm:pb-2.5">
        <span className="eyebrow text-muted-foreground">
          Peran &amp; Akses Sekolah
        </span>
        <span className="font-mono text-[11px] font-semibold text-foreground/80">
          {PERAN_AKSES.length} PERAN
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:mt-3 sm:grid-cols-2">
        {PERAN_AKSES.map((item) => (
          <div
            key={item.peran}
            className="flex items-start gap-2.5 rounded-[var(--radius-element)] border border-border bg-card px-3 py-2.5"
          >
            <span
              aria-hidden="true"
              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.dot}`}
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold leading-snug text-foreground sm:text-sm">
                {item.peran}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                {item.cakupan}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PanduanPage() {
  return (
    <div className="flex flex-col gap-4 sm:gap-10 md:gap-12">
      {/* HERO — AstryX page header with inset 4-line stripe & role reference */}
      <PageReveal
        as="section"
        className="relative isolate overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm"
      >
        <div className="px-4 pt-3.5 sm:px-8 sm:pt-5">
          <div
            aria-hidden="true"
            className="transit-stripe rounded-full opacity-90"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 px-4 pb-3 pt-2.5 sm:gap-6 sm:px-8 sm:pb-8 sm:pt-6 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-emphasized bg-background px-3 py-1">
              <BookOpen className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
              <span className="eyebrow text-muted-foreground">
                Jalur Mulai · 3 Langkah
              </span>
            </div>

            <h1 className="mt-2.5 font-display text-2xl leading-[1.08] tracking-tight text-foreground sm:mt-4 sm:text-5xl">
              Panduan Penggunaan
            </h1>

            <p className="mt-2 max-w-[20.5rem] text-pretty text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:max-w-xl sm:text-base">
              Tiga langkah untuk mulai mengelola Satuan Pendidikan Anda: masuk,
              pilih Satuan Pendidikan Aktif, lalu kelola Peserta Didik dan Nilai.
              Butuh jawaban lebih rinci? Lanjutkan ke{" "}
              <Link
                href="/bantuan"
                className="rounded-sm font-semibold text-foreground underline decoration-foreground/45 decoration-2 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                Pusat Bantuan
              </Link>
              .
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-5 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Button asChild size="default" className="group h-10 min-h-10 w-full px-3 text-xs sm:h-11 sm:min-h-11 sm:w-fit sm:px-4 sm:text-sm">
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
                size="default"
                variant="outline"
                className="group h-10 min-h-10 w-full px-3 text-xs sm:h-11 sm:min-h-11 sm:w-fit sm:px-4 sm:text-sm"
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

            <div className="mt-3 grid grid-cols-3 divide-x divide-border rounded-[var(--radius-element)] border border-border bg-muted/35 py-1.5 text-center font-mono text-[10.5px] font-medium text-foreground/85 lg:hidden">
              <span>03 Langkah</span>
              <span>04 Peran</span>
              <span>Isolasi Data</span>
            </div>
            <div className="mt-5 hidden items-center justify-between gap-3 rounded-[var(--radius-element)] border border-border bg-muted/35 px-3.5 py-2 font-mono text-xs font-medium text-foreground/85 lg:flex">
              <span>03 Langkah Mulai</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-border-emphasized" />
              <span>04 Peran Sekolah</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-border-emphasized" />
              <span>Isolasi Data per Sekolah</span>
            </div>
          </div>

          <div
            aria-label="Ringkasan peran dan akses sekolah"
            className="rounded-[var(--radius-element)] border border-border bg-background/90 p-2.5 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border pb-1.5">
              <span className="eyebrow text-[10px] text-muted-foreground">
                Peran &amp; Akses Sekolah
              </span>
              <span className="font-mono text-[10px] font-semibold text-foreground/80">
                {PERAN_AKSES.length} PERAN
              </span>
            </div>
            <ul className="mt-1.5 divide-y divide-border">
              {PERAN_AKSES.map((item) => (
                <li
                  key={item.peran}
                  className="flex flex-col gap-0.5 py-2 leading-tight first:pt-1 last:pb-0.5"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`}
                    />
                    <span>{item.peran}</span>
                  </span>
                  <span className="pl-3.5 text-[11px] leading-snug text-muted-foreground">
                    {item.cakupanSingkat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <PanelPeranAkses className="hidden lg:block" />
        </div>
      </PageReveal>

      {/* LANGKAH BERIKUTNYA — Un-occluded Transit Stepper + 3 Cards */}
      <section aria-labelledby="langkah-judul" className="flex flex-col gap-6">
        <PageReveal className="flex flex-col gap-2" delay={2}>
          <SectionEyebrow label="Rute Onboarding" line="neutral" />
          <h2
            id="langkah-judul"
            className="mt-1 font-display text-xl tracking-tight text-foreground sm:text-3xl"
          >
            Langkah berikutnya
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Ikuti rute berurutan di bawah ini untuk mengaktifkan alur kerja
            harian sekolah Anda.
          </p>
        </PageReveal>

        {/* Discrete solid Vignelli route segments centered directly over the 3 cards on lg+ */}
        <div
          aria-hidden="true"
          className="relative hidden lg:grid lg:grid-cols-3 lg:gap-5"
        >
          <div className="absolute left-[calc((100%-2.5rem)/6)] top-1/2 grid h-[3px] w-[calc((100%-2.5rem)/3+1.25rem)] -translate-y-1/2 grid-cols-2 overflow-hidden">
            <span className="h-full bg-line-gov" />
            <span className="h-full bg-line-ops" />
          </div>
          <div className="absolute right-[calc((100%-2.5rem)/6)] top-1/2 grid h-[3px] w-[calc((100%-2.5rem)/3+1.25rem)] -translate-y-1/2 grid-cols-2 overflow-hidden">
            <span className="h-full bg-line-ops" />
            <span className="h-full bg-line-academic" />
          </div>
          {LANGKAH.map((step) => {
            const meta = TRANSIT_LINES[step.line];
            return (
              <div key={step.kode} className="relative z-10 flex justify-center">
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 bg-card font-mono text-xs font-bold text-foreground shadow-warm ${meta.ringClass}${step.kode === "03" ? " ring-2 ring-line-docs ring-offset-2 ring-offset-card" : ""}`}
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
                  <div className="flex min-h-9 items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full border-2 bg-background font-mono text-[11px] font-bold text-foreground lg:hidden ${meta.ringClass}`}
                      >
                        {step.kode}
                      </span>
                      {step.kode === "03" ? (
                        <>
                          <LinePill line="academic" showLabel className="gap-1 px-2 text-[10.5px]" />
                          <LinePill line="docs" showLabel className="gap-1 px-2 text-[10.5px]" />
                        </>
                      ) : (
                        <LinePill line={step.line} showLabel />
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${STEP_ICON_CIRCLE_CLASS[step.line]}`}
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
