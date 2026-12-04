import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  LifeBuoy,
  LogIn,
  School,
  ShieldCheck,
  Users,
} from "lucide-react";

import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Panduan Penggunaan",
  description:
    "Panduan Penggunaan dan Tur Awal untuk EduAdmin Pro Premium dalam Bahasa Indonesia.",
};

const LANGKAH: {
  judul: string;
  detail: string;
  ikon: React.ComponentType<{ className?: string }>;
  tone: "primary" | "secondary" | "tertiary";
}[] = [
  {
    judul: "Masuk dengan akun Anda",
    detail:
      "Gunakan tombol Masuk di pojok kanan atas. Akun terdaftar diberi Keanggotaan ke Satuan Pendidikan oleh Admin Anda.",
    ikon: LogIn,
    tone: "primary",
  },
  {
    judul: "Pilih Satuan Pendidikan Aktif",
    detail:
      "Jika Anda memiliki lebih dari satu Keanggotaan, pilih Satuan Pendidikan yang ingin Anda kelola. Data antar Satuan Pendidikan selalu terisolasi.",
    ikon: School,
    tone: "secondary",
  },
  {
    judul: "Kelola Peserta Didik dan Nilai",
    detail:
      "Buka modul Peserta Didik untuk mencatat data, lalu modul Penilaian untuk Komponen Nilai dan Nilai Akhir. Hasilnya dapat dicetak melalui E-Raport.",
    ikon: Users,
    tone: "tertiary",
  },
];

const KESIAPAN_MEMULAI = [
  {
    label: "Estimasi waktu",
    nilai: "± 5 menit hingga siap pakai",
    ikon: Clock,
  },
  {
    label: "Peran didukung",
    nilai: "Admin, Kepala Sekolah, Guru & Wali Kelas",
    ikon: Users,
  },
  {
    label: "Pemisahan data",
    nilai: "Terisolasi per Satuan Pendidikan",
    ikon: ShieldCheck,
  },
] as const;

export default function PanduanPage() {
  return (
    <div className="flex flex-col gap-12 md:gap-14">
      {/* HERO — Material 3 Expressive Asymmetric Sheet */}
      <section className="relative isolate overflow-hidden rounded-[32px] bg-surface-container-low p-5 shadow-warm ring-1 ring-inset ring-outline-variant/35 dark:ring-white/[0.06] sm:p-9 md:p-11">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl dark:opacity-55"
          style={
            {
              "--glow-color": "var(--primary)",
              "--glow-opacity": "0.18",
            } as React.CSSProperties
          }
        />
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full blur-3xl dark:opacity-55"
          style={
            {
              "--glow-color": "var(--tertiary)",
              "--glow-opacity": "0.14",
            } as React.CSSProperties
          }
        />

        <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="flex flex-col items-start lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary-container px-3.5 py-1.5 text-xs font-semibold text-on-primary-container">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Tur Awal · 3 Langkah Utama
            </p>

            <h1 className="mt-4 font-display text-4xl leading-[1.06] tracking-[-0.028em] text-on-surface sm:mt-5 sm:text-5xl md:text-[3.25rem]">
              Panduan Penggunaan
            </h1>

            <p className="mt-3 max-w-xl text-pretty text-sm font-normal leading-relaxed text-on-surface-variant sm:mt-4 sm:text-base sm:leading-relaxed">
              Ikuti tiga langkah berikut untuk mulai mengelola Satuan Pendidikan
              Anda: masuk akun, tentukan Satuan Pendidikan Aktif, lalu kelola
              Peserta Didik dan Nilai secara terstruktur.
            </p>

            <div className="mt-6 grid w-full grid-cols-1 gap-2.5 sm:mt-7 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <Link href="/dashboard">
                  Masuk ke Dashboard
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-[var(--spring-spatial-fast)] group-hover:translate-x-1"
                  />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <Link href="/bantuan">
                  <LifeBuoy aria-hidden="true" />
                  Pusat Bantuan
                </Link>
              </Button>
            </div>
          </div>

          {/* Kesiapan Memulai — tersedia pada mobile, desktop & screen reader */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">
              Kesiapan Memulai
            </p>
            <dl className="flex flex-col gap-[2px]">
              {KESIAPAN_MEMULAI.map((item) => {
                const Icon = item.ikon;
                return (
                  <div
                    key={item.label}
                    className="m3-segmented-static flex items-center gap-3.5 bg-surface-elevated px-4 py-3 shadow-warm ring-1 ring-inset ring-outline-variant/30 dark:ring-white/[0.05] sm:py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-primary-container text-on-primary-container"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-semibold text-on-surface-variant">
                        {item.label}
                      </dt>
                      <dd className="font-display text-sm leading-snug tracking-[-0.01em] text-on-surface">
                        {item.nilai}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      {/* LANGKAH BERIKUTNYA — 3 Expressive Step Cards (top-aligned, static) */}
      <section aria-labelledby="langkah-judul" className="flex flex-col gap-6">
        <PageReveal className="flex flex-col gap-2" delay={2}>
          <p className="eyebrow-accent">Alur Mulai</p>
          <h2
            id="langkah-judul"
            className="font-display text-3xl leading-[1.14] tracking-[-0.02em] text-on-surface sm:text-4xl"
          >
            Langkah berikutnya
          </h2>
        </PageReveal>

        <ol className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
          {LANGKAH.map((step, idx) => {
            const Icon = step.ikon;
            const iconBoxClass =
              step.tone === "tertiary"
                ? "rounded-full bg-tertiary-container text-on-tertiary-container"
                : step.tone === "secondary"
                  ? "rounded-[18px] bg-secondary-container text-on-secondary-container"
                  : "rounded-[18px] bg-primary-container text-on-primary-container";

            return (
              <li key={step.judul} className="list-none">
                <div className="flex h-full flex-col justify-start gap-5 rounded-[28px] bg-surface-container-low p-6 shadow-warm ring-1 ring-inset ring-outline-variant/35 dark:ring-white/[0.06] sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-12 w-12 items-center justify-center ${iconBoxClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-surface-container-high px-3 py-1 text-xs font-semibold text-on-surface-variant">
                      Langkah{" "}
                      <span className="ml-0.5 font-mono font-bold text-on-surface">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl leading-snug tracking-[-0.015em] text-on-surface">
                      {step.judul}
                    </h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-on-surface-variant sm:text-base">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* PITA AJAKAN PUSAT BANTUAN */}
      <PageReveal
        as="aside"
        delay={3}
        aria-label="Tautan Pusat Bantuan"
        className="rounded-[28px] bg-tertiary-container/50 p-6 shadow-warm ring-1 ring-inset ring-outline-variant/25 dark:bg-surface-container-low dark:ring-tertiary/25 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-tertiary shadow-warm"
            >
              <LifeBuoy className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg leading-snug tracking-[-0.015em] text-on-surface">
                Butuh jawaban atas pertanyaan tertentu?
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-on-surface-variant">
                Jelajahi tanya jawab seputar pemisahan data sekolah, penilaian,
                dan cetak E-Raport.
              </p>
            </div>
          </div>

          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/bantuan">
              Buka Pusat Bantuan
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </PageReveal>
    </div>
  );
}
