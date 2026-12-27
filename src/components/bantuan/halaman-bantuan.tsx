import Link from "next/link";
import { ArrowRight, CircleHelp, LifeBuoy, MessagesSquare } from "lucide-react";

import { BANTUAN_FAQ } from "@/components/bantuan/faq-data";
import { FaqInteraktif } from "@/components/bantuan/faq-interaktif";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/ui/transit-line";
import { TRANSIT_LINE_ORDER } from "@/components/ui/transit-line-meta";

/**
 * Shared Pusat Bantuan page composition rendered by both `/bantuan` and
 * `/dashboard/bantuan`.
 */
export function HalamanBantuan({
  showTechnicalRef = false,
}: {
  showTechnicalRef?: boolean;
} = {}) {
  return (
    <div className="flex flex-col gap-3 sm:gap-6 md:gap-8">
      {/* HERO — AstryX page header with inset transit stripe & directory summary */}
      <PageReveal
        as="section"
        className="relative isolate overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm"
      >
        <div className="px-4 pt-2.5 sm:px-8 sm:pt-5 lg:px-10">
          <div
            aria-hidden="true"
            className="transit-stripe rounded-full opacity-90"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 px-4 pb-3.5 pt-2.5 sm:gap-6 sm:px-8 sm:pb-7 sm:pt-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-8 lg:px-10 lg:pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-emphasized bg-background px-3 py-1">
              <CircleHelp
                className="h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              <span className="eyebrow text-muted-foreground">
                Stasiun Bantuan · {BANTUAN_FAQ.length} Topik
              </span>
            </div>

            <h1 className="mt-2 font-display text-2xl leading-[1.08] tracking-tight text-foreground sm:mt-4 sm:text-5xl">
              Pusat Bantuan
            </h1>

            <p className="mt-1.5 max-w-xl text-pretty text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
              Pertanyaan yang sering diajukan tentang penggunaan EduAdmin Pro
              Premium.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3 sm:mt-4">
              <Button asChild variant="outline" size="default" className="group h-9 min-h-9 w-full text-xs sm:h-11 sm:min-h-11 sm:w-fit sm:text-sm">
                <Link href="/panduan">
                  Buka Panduan 3 Langkah
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border pt-2 text-[11px] sm:hidden">
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                Dukungan Sekolah
              </span>
              <span className="font-semibold text-foreground">
                Admin Satuan Pendidikan
              </span>
            </div>
            <div className="mt-3.5 hidden grid-cols-2 gap-3 border-t border-border pt-3 text-xs sm:grid lg:hidden">
              <div className="flex flex-col gap-0.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                  Cakupan
                </p>
                <p className="font-semibold text-foreground">
                  {TRANSIT_LINE_ORDER.length} Jalur Layanan
                </p>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                  Dukungan
                </p>
                <p className="font-semibold text-foreground">
                  Admin Satuan Pendidikan
                </p>
              </div>
            </div>
            <div className="mt-5 hidden w-fit items-center gap-3.5 rounded-[var(--radius-element)] border border-border bg-muted/35 px-3.5 py-2 font-mono text-xs font-medium text-foreground/85 lg:inline-flex">
              <span>{BANTUAN_FAQ.length} Topik FAQ</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-border-emphasized" />
              <span>{TRANSIT_LINE_ORDER.length} Jalur Layanan</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-border-emphasized" />
              <span>Admin Satuan Pendidikan</span>
            </div>
          </div>

          {/* Flat static reference summary (hidden on mobile so FAQ filters sit above the fold) */}
          <div className="hidden rounded-[var(--radius-container)] border border-border bg-background/90 p-5 lg:block">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="eyebrow text-muted-foreground">
                Cakupan Jalur Bantuan
              </span>
              <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] font-semibold text-foreground">
                {TRANSIT_LINE_ORDER.length} JALUR
              </span>
            </div>

            <div
              aria-hidden="true"
              className="mt-3 flex h-2 w-full gap-[2px] overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/80 dark:bg-white/[0.14] dark:ring-white/24"
            >
              {TRANSIT_LINE_ORDER.map((line) => {
                const count = BANTUAN_FAQ.filter((f) => f.line === line.id).length;
                if (count <= 0) return null;
                return (
                  <span
                    key={line.id}
                    style={{ width: `${(count / BANTUAN_FAQ.length) * 100}%` }}
                    className={`h-full ${line.barClass}`}
                  />
                );
              })}
            </div>

            <dl className="mt-2.5 divide-y divide-border text-xs">
              {TRANSIT_LINE_ORDER.map((line) => {
                const count = BANTUAN_FAQ.filter((f) => f.line === line.id).length;
                const pct = Math.round((count / BANTUAN_FAQ.length) * 100);
                return (
                  <div
                    key={line.id}
                    className="flex items-center gap-2.5 py-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${line.dotClass}`}
                    />
                    <dt className="w-16 shrink-0 font-mono text-[11px] font-bold text-foreground">
                      {line.code} · {line.shortCode}
                    </dt>
                    <dd className="min-w-0 flex-1 truncate font-medium text-muted-foreground">
                      {line.label}
                    </dd>
                    <dd className="shrink-0 font-mono text-[11px] font-semibold text-foreground tabular-nums">
                      {count} topik
                    </dd>
                    <dd className="w-9 shrink-0 text-right font-mono text-[11px] text-muted-foreground tabular-nums">
                      {pct}%
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </PageReveal>

      {/* FAQ — Interactive line filters + 3x2 grid */}
      <section aria-labelledby="faq-judul" className="flex flex-col gap-3 sm:gap-5">
        <PageReveal className="flex flex-col gap-2" delay={2}>
          <SectionEyebrow
            label="Direktori FAQ"
            line="neutral"
            icon={<MessagesSquare className="h-3 w-3" aria-hidden="true" />}
          />
          <h2
            id="faq-judul"
            className="mt-1 font-display text-xl tracking-tight text-foreground sm:text-2xl"
          >
            Pertanyaan yang sering diajukan
          </h2>
        </PageReveal>

        <FaqInteraktif showTechnicalRef={showTechnicalRef} />
      </section>

      {/* KONTAK — Clean AstryX support card with unified SectionEyebrow */}
      <PageReveal
        as="section"
        delay={3}
        aria-labelledby="bantuan-kontak-judul"
        className="rounded-[var(--radius-container)] border border-border bg-card p-6 shadow-warm sm:p-8"
      >
        <SectionEyebrow label="Stasiun Layanan" line="neutral" />

        <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4 sm:items-center">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-element)] bg-accent-muted text-on-accent-muted"
            >
              <LifeBuoy className="h-6 w-6" />
            </span>
            <div className="flex flex-col gap-1">
              <h2
                id="bantuan-kontak-judul"
                className="font-display text-xl tracking-tight text-foreground sm:text-2xl"
              >
                Masih butuh bantuan?
              </h2>
              <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                Sudah memiliki akun sekolah? Masuk ke Dashboard atau hubungi
                Admin Satuan Pendidikan untuk mengatur Keanggotaan dan Izin.
              </p>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="group w-full shrink-0 sm:w-fit"
          >
            <Link href="/dashboard">
              Masuk ke Dashboard
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </PageReveal>
    </div>
  );
}
