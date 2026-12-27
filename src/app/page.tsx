import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { KepalaBeranda } from "@/components/beranda/kepala-beranda";
import { STASIUN_BERANDA } from "@/components/beranda/stasiun-beranda";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import {
  LinePill,
  SectionEyebrow,
  StationNode,
} from "@/components/ui/transit-line";
import {
  TRANSIT_LINES,
  type TransitLineId,
} from "@/components/ui/transit-line-meta";

const QUICK_ROUTE_STOPS: {
  step: string;
  label: string;
  line: TransitLineId;
}[] = [
  { step: "01", label: "Masuk Akun", line: "gov" },
  { step: "02", label: "Pilih Sekolah", line: "ops" },
  { step: "03", label: "Kelola Data", line: "academic" },
];

export default function BerandaPage() {
  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      <KepalaBeranda />

      {/* TUR AWAL — Connected 3-stop onboarding route stepper */}
      <PageReveal
        as="section"
        aria-labelledby="tur-awal-judul"
        className="rounded-[var(--radius-container)] border border-border bg-card p-6 shadow-warm sm:p-7"
      >
        <SectionEyebrow
          label="Jalur Mulai Cepat"
          line="academic"
          icon={<Compass className="h-3 w-3" aria-hidden="true" />}
        />

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-xl">
            <h2
              id="tur-awal-judul"
              className="font-display text-2xl tracking-tight text-foreground sm:text-3xl"
            >
              Tur Awal
            </h2>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Belum pernah memakai EduAdmin Pro Premium? Ikuti tur singkat untuk
              mengenali alur utama sebelum mulai mencatat data Satuan
              Pendidikan.
            </p>
          </div>

          {/* Connected stepper inside quiet inset tray: vertical spine on mobile, horizontal rail on sm+ */}
          <div className="rounded-[var(--radius-element)] border border-border bg-background/80 px-4 py-3.5 sm:px-5 lg:order-3 lg:col-span-2">
            <ol
              aria-label="Ringkasan tiga stasiun awal"
              className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 left-[5px] top-2.5 w-[2px] rounded-full bg-border-emphasized sm:hidden"
              />
              {QUICK_ROUTE_STOPS.map((stop, idx) => (
                <li
                  key={stop.step}
                  className="relative flex items-center sm:flex-1 last:sm:flex-none"
                >
                  <div className="relative z-10 inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-foreground">
                    <StationNode line={stop.line} size="sm" />
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {stop.step}
                    </span>
                    <span>{stop.label}</span>
                  </div>
                  {idx < QUICK_ROUTE_STOPS.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="mx-4 hidden h-[2px] flex-1 rounded-full bg-border-emphasized sm:block"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          <Button
            asChild
            variant="outline"
            className="group w-full sm:w-fit lg:order-2 lg:justify-self-end"
          >
            <Link href="/panduan">
              Lihat Panduan Penggunaan
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </PageReveal>

      {/* DAFTAR MODUL — Transit Station Directory */}
      <section aria-labelledby="modul-judul" className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <SectionEyebrow label="Direktori Stasiun" line="academic" />
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id="modul-judul"
              className="font-display text-3xl tracking-tight text-foreground sm:text-4xl"
            >
              Daftar Modul
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full border-2 border-foreground bg-card"
                >
                  <span className="h-1 w-1 rounded-full bg-foreground" />
                </span>
                Stasiun Transit Hub
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line-ops-border bg-line-ops-muted px-3 py-0.5 font-mono text-xs font-semibold text-line-ops-fg">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-line-ops"
                />
                {STASIUN_BERANDA.length} modul aktif
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          {/* Desktop table column header */}
          <div
            aria-hidden="true"
            className="hidden border-b border-border bg-muted/55 px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground lg:grid lg:grid-cols-[6.75rem_14.25rem_minmax(0,1fr)_11.25rem_2.25rem] lg:items-center lg:gap-5"
          >
            <span>Stasiun</span>
            <span>Modul</span>
            <span>Ringkasan</span>
            <span>Jalur</span>
            <span />
          </div>

          <ul className="divide-y divide-border">
            {STASIUN_BERANDA.map((modul) => {
              const lineMeta = TRANSIT_LINES[modul.line];
              const descId = `modul-desc-${modul.kode.toLowerCase()}`;
              return (
                <li key={modul.kode}>
                  <Link
                    href={modul.href}
                    aria-label={`Buka ${modul.nama}`}
                    aria-describedby={descId}
                    className="group relative flex flex-col gap-2.5 px-4 py-3.5 transition-colors duration-150 hover:bg-overlay-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6 lg:grid lg:grid-cols-[6.75rem_14.25rem_minmax(0,1fr)_11.25rem_2.25rem] lg:items-center lg:gap-5 lg:py-4"
                  >
                    {/* Desktop: station bar + code + hub marker | Mobile: top bar + LinePill */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`h-5 w-1 shrink-0 rounded-full ${lineMeta.barClass}`}
                        />
                        <span className="font-mono text-xs font-semibold text-foreground/80">
                          {modul.kode}
                        </span>
                        {modul.interchange ? (
                          <StationNode line={modul.line} interchange size="sm" />
                        ) : null}
                      </div>
                      <LinePill
                        line={modul.line}
                        showLabel
                        className="lg:hidden"
                      />
                    </div>

                    {/* Station title */}
                    <span className="font-display text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
                      {modul.nama}
                    </span>

                    {/* Station description + mobile arrow */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        id={descId}
                        className="line-clamp-2 text-sm text-muted-foreground lg:line-clamp-1"
                      >
                        {modul.deskripsi}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 lg:hidden"
                      />
                    </div>

                    {/* Desktop line category pill (aligned column) */}
                    <div className="hidden lg:flex lg:items-center">
                      <LinePill
                        line={modul.line}
                        showLabel
                        className="w-[10.25rem] justify-start"
                      />
                    </div>

                    {/* Desktop directional target chip */}
                    <span
                      aria-hidden="true"
                      className="hidden h-8 w-8 items-center justify-center rounded-[var(--radius-inner)] border border-border bg-background text-muted-foreground transition-colors duration-150 group-hover:border-border-control group-hover:bg-card group-hover:text-foreground lg:flex"
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
