import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { useId } from "react";

import { PetaJalurSvg } from "@/components/beranda/peta-jalur-svg";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

/**
 * KepalaBeranda — AstryX-framed hero with schematic Transit Map network.
 * Preserves the uniquely-scoped SVG <pattern> coordinate grid test invariant
 * scoped to the map side so body typography stays crisp and grid-free.
 */
export function KepalaBeranda() {
  const patternId = `papan-grid-${useId().replaceAll(":", "")}`;

  return (
    <PageReveal
      as="section"
      className="relative isolate overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm"
    >
      {/* Inset 4-line transit accent bar (clean square ends, zero corner pinch) */}
      <div className="px-6 pt-5 sm:px-10 sm:pt-6 lg:px-12">
        <div
          aria-hidden="true"
          className="transit-stripe rounded-full opacity-90"
        />
      </div>

      {/* Coordinate grid confined to right map backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block"
      >
        <svg
          className="h-full w-full text-foreground/[0.03]"
          viewBox="0 0 400 300"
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
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 24 H48 M24 0 V48"
                stroke="currentColor"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      <div className="relative grid grid-cols-1 gap-7 px-6 pb-7 pt-5 sm:px-10 sm:pb-9 sm:pt-7 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-10 lg:px-12 lg:pb-10">
        <div className="flex flex-col">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-emphasized bg-background px-3 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            <span className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Administrasi Sekolah · 4 Jalur
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl leading-[1.03] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            EduAdmin Pro Premium
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Peta jalur terpadu untuk operasional Satuan Pendidikan Indonesia:
            Peserta Didik, Penilaian,{" "}
            <span className="whitespace-nowrap">E-Raport</span>, Bank Soal,
            Perangkat Ajar, hingga{" "}
            <span className="whitespace-nowrap">Absensi QR</span> dalam satu
            sistem sekolah.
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
            <Button asChild size="lg" variant="outline" className="w-full sm:w-fit">
              <Link href="/panduan">
                <Compass aria-hidden="true" />
                Tur Awal
              </Link>
            </Button>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-5">
            {[
              { k: "Stasiun", v: "7 Modul" },
              { k: "Layanan", v: "4 Jalur" },
              { k: "Data", v: "Per Sekolah" },
            ].map((s) => (
              <div key={s.k} className="flex flex-col justify-between gap-1">
                <dt className="whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                  {s.k}
                </dt>
                <dd className="font-display text-sm font-bold text-foreground sm:text-base">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <PetaJalurSvg />
      </div>
    </PageReveal>
  );
}
