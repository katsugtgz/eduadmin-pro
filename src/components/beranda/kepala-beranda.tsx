import Link from "next/link";
import { useId } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const RINGKASAN_KEHADIRAN = [
  { label: "Hadir", nilai: 28, warna: "bg-success" },
  { label: "Izin", nilai: 2, warna: "bg-info" },
  { label: "Sakit", nilai: 1, warna: "bg-warning" },
  { label: "Alpa", nilai: 1, warna: "bg-destructive" },
] as const;

/**
 * KepalaBeranda — Hero Material 3 Expressive dengan tata letak asimetris
 * (narasi utama + pratinjau ruang kerja bento) dan latar matriks titik halus.
 *
 * Catatan test contract (`kepala-beranda.test.tsx`): seluruh `<svg rect>`
 * di dalam komponen ini harus merujuk `patternId` dari `<pattern>`, sehingga
 * ikon di dalam hero tidak menggunakan ikon Lucide berbasis `<rect>`.
 */
export function KepalaBeranda() {
  const patternId = `papan-grid-${useId().replaceAll(":", "")}`;

  return (
    <section className="relative isolate overflow-hidden rounded-[32px] bg-surface-container-low p-4 shadow-warm ring-1 ring-inset ring-outline-variant/35 dark:ring-white/[0.06] sm:p-9 lg:p-11">
      {/* Lapisan ambient tonal lembut */}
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

      {/* Matriks titik 1:1 CSS pixels, dipudarkan radial agar tidak menumpuk teks */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-on-surface/[0.06]"
        style={{
          maskImage:
            "radial-gradient(ellipse 68% 72% at 78% 38%, black 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 72% at 78% 38%, black 0%, transparent 78%)",
        }}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        fill="none"
      >
        <defs>
          <pattern
            id={patternId}
            x="0"
            y="0"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.15" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      <div className="relative grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Kolom Narasi Utama */}
        <div className="flex flex-col items-start lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary-container px-3.5 py-1.5 text-xs font-semibold text-on-primary-container">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            Administrasi Sekolah Indonesia
          </p>

          <h1 className="mt-3.5 max-w-2xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.028em] text-on-surface sm:mt-5 sm:text-5xl lg:text-[3.4rem]">
            EduAdmin <span className="text-primary">Pro</span>
          </h1>

          <p className="mt-2.5 max-w-xl text-pretty text-sm font-normal leading-relaxed text-on-surface-variant sm:mt-4 sm:text-base sm:leading-relaxed">
            Kelola Peserta Didik, Penilaian, E-Raport, Bank Soal, Perangkat
            Ajar, hingga Absensi QR dalam satu ruang kerja tenang per Satuan
            Pendidikan.
          </p>

          <div className="mt-4 grid w-full grid-cols-1 gap-2.5 sm:mt-7 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
            <Button asChild size="lg" className="group w-full sm:w-auto">
              <Link href="/dashboard">
                Masuk ke Dashboard
                <ArrowRight
                  className="transition-transform duration-200 ease-[var(--spring-spatial-fast)] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <Link href="/panduan">
                <Compass aria-hidden="true" />
                Tur Awal
              </Link>
            </Button>
          </div>

          <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-outline-variant/60 pt-3.5 text-xs font-medium text-on-surface-variant sm:mt-7 sm:pt-4">
            <li>Bahasa Indonesia</li>
            <li className="inline-flex items-center gap-1.5">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              Data antar sekolah terpisah
            </li>
            <li>Cetak E-Raport A4 &amp; F4</li>
          </ul>
        </div>

        {/* Kolom Pratinjau Ruang Kerja — Tonal Bento Material 3 Expressive */}
        <div
          aria-hidden="true"
          className="flex flex-col gap-3 lg:col-span-5"
        >
          {/* Kartu Absensi */}
          <div className="rounded-[24px] bg-surface-elevated p-4 shadow-warm ring-1 ring-inset ring-outline-variant/30 dark:ring-white/[0.06] sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                  Ringkasan Harian
                </p>
                <p className="mt-1 whitespace-nowrap font-display text-base leading-snug tracking-[-0.015em] text-on-surface sm:text-lg">
                  Absensi Kelas 7A
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full bg-secondary-container px-2.5 py-1 text-xs font-semibold text-on-secondary-container">
                Contoh Tampilan
              </span>
            </div>

            <div className="mt-3.5 flex items-baseline justify-between gap-2">
              <p className="font-display text-3xl leading-none tracking-[-0.025em] text-on-surface">
                87,5%
              </p>
              <p className="text-xs font-medium text-on-surface-variant">
                28 dari 32 Peserta Didik hadir
              </p>
            </div>

            {/* Segmented indicator bar — proporsional sesuai data */}
            <div className="mt-3 flex h-3 w-full gap-0.5 overflow-hidden">
              {RINGKASAN_KEHADIRAN.map((item) => (
                <span
                  key={item.label}
                  className={`h-full rounded-full ${item.warna}`}
                  style={{ flexGrow: item.nilai, flexBasis: 0 }}
                />
              ))}
            </div>

            <div className="mt-3.5 flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs font-medium text-on-surface-variant">
              {RINGKASAN_KEHADIRAN.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <span className={`h-2 w-2 rounded-full ${item.warna}`} />
                  {item.label}{" "}
                  <strong className="font-mono font-semibold text-on-surface">
                    {item.nilai}
                  </strong>
                </span>
              ))}
            </div>
          </div>

          {/* Kartu Mini Bento */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col justify-between gap-3 rounded-[22px] bg-primary-container p-4 text-on-primary-container">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-elevated text-primary shadow-warm dark:bg-surface-container-highest">
                  <BookOpen className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-xs font-semibold text-on-surface dark:bg-surface-container-highest">
                  A4 · F4
                </span>
              </div>
              <div>
                <p className="font-display text-base leading-snug tracking-[-0.01em]">
                  E-Raport
                </p>
                <p className="mt-0.5 text-xs text-on-primary-container">
                  Terbit &amp; revisi tercatat
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-[22px] bg-tertiary-container p-4 text-on-tertiary-container">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-[14px] bg-surface-elevated text-tertiary shadow-warm dark:bg-surface-container-highest">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-xs font-semibold text-on-surface dark:bg-surface-container-highest">
                  Tinjau AI
                </span>
              </div>
              <div>
                <p className="font-display text-base leading-snug tracking-[-0.01em]">
                  Perangkat Ajar
                </p>
                <p className="mt-0.5 text-xs text-on-tertiary-container">
                  Wajib verifikasi guru
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
