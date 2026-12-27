import { ArrowLeft, ArrowRight, Compass, LockKeyhole, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useId } from "react";

import { TombolMasuk } from "@/components/akses/tombol-masuk";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { LinePill, StationNode } from "@/components/ui/transit-line";
import { TRANSIT_LINE_ORDER, type TransitLineId } from "@/components/ui/transit-line-meta";

const BOARDING_STOPS: readonly {
  readonly step: string;
  readonly label: string;
  readonly numClass: string;
}[] = [
  { step: "01", label: "Masuk Akun", numClass: "text-line-gov-fg" },
  { step: "02", label: "Pilih Sekolah", numClass: "text-line-ops-fg" },
  { step: "03", label: "Kelola Data", numClass: "text-line-academic-fg" },
];

const LINE_CAPABILITIES: Record<TransitLineId, string> = {
  ops: "Absensi harian, mode offline, dan notifikasi",
  academic: "Peserta didik, rombel, beban ajar, kurikulum",
  docs: "Penilaian, E-Raport, cetak A4/F4, bank soal",
  gov: "Akses PTK, impor CSV, arsip, profil sekolah",
};

/**
 * AstryX-inspired Split-Pane Transit Boarding Portal for unauthenticated
 * `/dashboard` visits. Preserves all required auth/smoke assertions
 * (`Pembatasan Akses` heading, `Anda perlu masuk...` alert, `TombolMasuk`).
 */
export function PortalMasukSplit() {
  const patternId = `login-grid-${useId().replaceAll(":", "")}`;

  return (
    <PageReveal
      as="section"
      className="mx-auto my-auto w-full max-w-5xl overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
    >
      <div className="px-4 pt-3 sm:px-8 sm:pt-4 lg:px-10">
        <div aria-hidden="true" className="transit-stripe rounded-full opacity-90" />
      </div>

      <div className="grid grid-cols-1 gap-5 px-4 pb-5 pt-3 sm:gap-6 sm:px-8 sm:pb-7 sm:pt-5 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-8 lg:px-10 lg:pb-8">
        {/* Left pane: sign-in terminal */}
        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="flex flex-col gap-3.5 sm:gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <LinePill line="gov" code="Gerbang Sekolah" />
              <h2 className="inline-flex items-center gap-1.5 rounded-full border border-border-emphasized bg-muted/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-foreground uppercase">
                <span aria-hidden="true" className="size-2 rounded-full bg-foreground/65" />
                Pembatasan Akses
              </h2>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-container)] border border-line-gov-border bg-line-gov-muted text-line-gov-fg shadow-warm sm:size-12"
                aria-hidden="true"
              >
                <LockKeyhole className="size-5 sm:size-6" />
              </span>
              <h1 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                Portal Masuk Satuan Pendidikan
              </h1>
            </div>

            <p
              className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
              role="alert"
            >
              Anda perlu masuk terlebih dahulu untuk mengelola data Satuan
              Pendidikan.
            </p>

            <div className="flex flex-col gap-2.5 sm:grid sm:grid-cols-[1fr_auto] sm:items-center sm:gap-x-2.5 sm:gap-y-2">
              <div className="order-1 sm:col-start-1 sm:row-start-1">
                <TombolMasuk size="lg" className="w-full" />
              </div>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group order-2 w-full sm:col-start-2 sm:row-start-1 sm:w-auto"
              >
                <Link href="/">
                  <ArrowLeft
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:-translate-x-0.5"
                  />
                  Kembali ke Beranda
                </Link>
              </Button>
              <p className="order-3 text-xs leading-relaxed text-muted-foreground sm:col-span-2 sm:row-start-2">
                Diarahkan ke portal autentikasi akun sekolah WorkOS AuthKit (SSO
                &amp; sandi).
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-3.5 sm:pt-4">
            <div className="flex items-start gap-3 rounded-[var(--radius-element)] border border-border bg-muted/45 px-4 py-3 text-sm text-foreground/90">
              <ShieldCheck
                className="mt-0.5 size-4 shrink-0 text-line-gov-fg"
                aria-hidden="true"
              />
              <span>
                Akses dibatasi demi menjaga keamanan data antar Satuan
                Pendidikan.
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-foreground/80">
              <span>Baru pertama kali mengakses portal sekolah?</span>
              <Link
                href="/panduan"
                className="-mx-1.5 inline-flex min-h-9 items-center gap-1.5 rounded-[var(--radius-inner)] px-1.5 font-semibold text-accent underline decoration-accent/45 underline-offset-4 transition-colors hover:bg-overlay-hover hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Compass className="size-4" aria-hidden="true" />
                Lihat Panduan & Tur Awal
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-element)] border border-border bg-muted/35 px-3 py-2 font-mono text-[10.5px] font-medium text-foreground/85">
              <span>Isolasi Sekolah</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-border-emphasized" />
              <span>4 Peran Akses</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-border-emphasized" />
              <span>Audit Aktif</span>
            </div>
          </div>
        </div>

        {/* Right pane: inset rounded sub-card with connected mini transit schematic */}
        <div className="relative isolate flex flex-col justify-between gap-2.5 overflow-hidden rounded-[var(--radius-container)] border border-border bg-background/75 p-3 sm:gap-2.5 sm:p-3.5">
          <svg
            className="pointer-events-none absolute inset-0 size-full text-foreground/[0.035]"
            viewBox="0 0 360 360"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            fill="none"
          >
            <defs>
              <pattern
                id={patternId}
                x="0"
                y="0"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 18 H36 M18 0 V36"
                  stroke="currentColor"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>

          <div className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground sm:text-xs sm:tracking-[0.06em]">
                Peta Layanan Sekolah
              </p>
              <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-muted-foreground sm:px-2.5 sm:text-[11px]">
                4 Jalur · 18 Stasiun
              </span>
            </div>

            {/* Octilinear Vignelli 4-line interchange schematic */}
            <div className="rounded-[var(--radius-element)] border border-border bg-card px-3 py-2.5 shadow-warm">
              <svg
                viewBox="0 0 360 104"
                className="h-auto w-full"
                role="img"
                aria-label="Skema koneksi 4 jalur layanan EduAdmin"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Corridor labels */}
                <text x="10" y="21.5" fill="var(--line-ops-fg)" fontSize="11" fontFamily="monospace" fontWeight="700">L1</text>
                <text x="10" y="45.5" fill="var(--line-academic-fg)" fontSize="11" fontFamily="monospace" fontWeight="700">L2</text>
                <text x="10" y="69.5" fill="var(--line-docs-fg)" fontSize="11" fontFamily="monospace" fontWeight="700">L3</text>
                <text x="10" y="93.5" fill="var(--line-gov-fg)" fontSize="11" fontFamily="monospace" fontWeight="700">L4</text>

                {/* Octilinear transit trunk lines */}
                <path d="M36 18 H274" stroke="var(--line-ops)" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M36 42 H316" stroke="var(--line-academic)" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M36 66 H328" stroke="var(--line-docs)" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M36 90 H264" stroke="var(--line-gov)" strokeWidth="3.2" strokeLinecap="round" />

                {/* Clean 90-deg interchange spines matching Swiss transit grid */}
                <path
                  d="M210 18 V90 M134 42 V66"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* L1 (3 stops) */}
                <circle cx="96" cy="18" r="4" fill="var(--card)" stroke="var(--line-ops)" strokeWidth="2.2" />
                <circle cx="210" cy="18" r="5.5" fill="var(--card)" stroke="var(--line-ops)" strokeWidth="2.6" />
                <circle cx="274" cy="18" r="4" fill="var(--card)" stroke="var(--line-ops)" strokeWidth="2.2" />
                {/* L2 (5 stops) */}
                <circle cx="72" cy="42" r="3.8" fill="var(--card)" stroke="var(--line-academic)" strokeWidth="2.2" />
                <circle cx="134" cy="42" r="5.2" fill="var(--card)" stroke="var(--line-academic)" strokeWidth="2.5" />
                <circle cx="210" cy="42" r="5.5" fill="var(--card)" stroke="var(--line-academic)" strokeWidth="2.6" />
                <circle cx="264" cy="42" r="3.8" fill="var(--card)" stroke="var(--line-academic)" strokeWidth="2.2" />
                <circle cx="316" cy="42" r="3.8" fill="var(--card)" stroke="var(--line-academic)" strokeWidth="2.2" />
                {/* L3 (6 stops) */}
                <circle cx="68" cy="66" r="3.6" fill="var(--card)" stroke="var(--line-docs)" strokeWidth="2.2" />
                <circle cx="134" cy="66" r="5.2" fill="var(--card)" stroke="var(--line-docs)" strokeWidth="2.5" />
                <circle cx="172" cy="66" r="3.6" fill="var(--card)" stroke="var(--line-docs)" strokeWidth="2.2" />
                <circle cx="210" cy="66" r="5.5" fill="var(--card)" stroke="var(--line-docs)" strokeWidth="2.6" />
                <circle cx="272" cy="66" r="3.6" fill="var(--card)" stroke="var(--line-docs)" strokeWidth="2.2" />
                <circle cx="328" cy="66" r="3.6" fill="var(--card)" stroke="var(--line-docs)" strokeWidth="2.2" />
                {/* L4 (4 stops) */}
                <circle cx="72" cy="90" r="4" fill="var(--card)" stroke="var(--line-gov)" strokeWidth="2.2" />
                <circle cx="148" cy="90" r="4" fill="var(--card)" stroke="var(--line-gov)" strokeWidth="2.2" />
                <circle cx="210" cy="90" r="5.5" fill="var(--card)" stroke="var(--line-gov)" strokeWidth="2.6" />
                <circle cx="264" cy="90" r="4" fill="var(--card)" stroke="var(--line-gov)" strokeWidth="2.2" />
              </svg>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 font-mono text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2 rounded-full border-2 border-foreground/55 bg-card" />
                  Stasiun modul (18)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2.5 rounded-full border-2 border-foreground/75 bg-card ring-2 ring-foreground/20" />
                  Transit lintas jalur L1–L4
                </span>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {TRANSIT_LINE_ORDER.map((line) => (
                <li
                  key={line.id}
                  className="flex items-center gap-3 rounded-[var(--radius-element)] border border-border bg-card px-3 py-1.5 shadow-warm"
                >
                  <StationNode line={line.id} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-foreground">
                        {line.code} · {line.shortCode}
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        {line.label}
                      </span>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {LINE_CAPABILITIES[line.id]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-[var(--radius-element)] border border-border bg-card px-3 py-2.5 shadow-warm">
            <p className="mb-2 font-mono text-xs font-semibold text-muted-foreground">
              Alur Masuk 3 Langkah
            </p>
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center sm:gap-2">
              {BOARDING_STOPS.map((stop, idx) => (
                <li
                  key={stop.step}
                  className="flex items-center justify-between gap-1.5"
                >
                  <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border-emphasized bg-background px-2.5 py-1 text-xs font-medium text-foreground whitespace-nowrap dark:border-white/25">
                    <span className={`font-mono font-semibold ${stop.numClass}`}>
                      {stop.step}
                    </span>
                    <span>{stop.label}</span>
                  </span>
                  {idx < BOARDING_STOPS.length - 1 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden size-3.5 shrink-0 text-foreground/75 sm:block"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </PageReveal>
  );
}
