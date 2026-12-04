import Link from "next/link";
import { ArrowRight, CircleHelp, LifeBuoy, MessagesSquare } from "lucide-react";

import { BANTUAN_FAQ } from "@/components/bantuan/faq-data";
import { FaqInteraktif } from "@/components/bantuan/faq-interaktif";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { SectionEyebrow, TRANSIT_LINE_ORDER } from "@/components/ui/transit-line";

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
    <div className="flex flex-col gap-10 md:gap-12">
      {/* HERO — AstryX page header with inset transit stripe & directory summary */}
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
              <CircleHelp
                className="h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              <span className="eyebrow text-muted-foreground">
                Stasiun Bantuan · {BANTUAN_FAQ.length} Topik
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl leading-[1.04] tracking-tight text-foreground sm:text-5xl">
              Pusat Bantuan
            </h1>

            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Pertanyaan yang sering diajukan tentang penggunaan EduAdmin Pro
              Premium. Untuk panduan langkah demi langkah, lihat juga{" "}
              <Link
                href="/panduan"
                className="rounded-sm font-semibold text-foreground underline decoration-accent/60 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                Panduan Penggunaan
              </Link>
              .
            </p>
          </div>

          {/* Flat static reference summary (clearly non-clickable, vs interactive filters below) */}
          <div className="rounded-[var(--radius-container)] border border-border bg-background/90 p-5 shadow-warm">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="eyebrow text-muted-foreground">
                Cakupan Jalur Bantuan
              </span>
              <span className="font-mono text-[11px] font-semibold text-accent">
                {TRANSIT_LINE_ORDER.length} JALUR
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {TRANSIT_LINE_ORDER.map((line) => (
                <div key={line.id} className="flex items-center gap-2 py-1">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${line.dotClass}`}
                  />
                  <dt className="font-mono font-bold text-foreground">
                    {line.code}
                  </dt>
                  <dd className="truncate font-medium text-muted-foreground">
                    {line.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3.5 text-xs">
              <div className="flex flex-col gap-0.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                  Topik FAQ
                </p>
                <p className="font-display text-sm font-bold text-foreground">
                  {BANTUAN_FAQ.length} Pertanyaan
                </p>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                  Dukungan
                </p>
                <p className="font-display text-sm font-bold text-foreground">
                  Admin Sekolah
                </p>
              </div>
            </div>
          </div>
        </div>
      </PageReveal>

      {/* FAQ — Interactive line filters + 3x2 grid */}
      <section aria-labelledby="faq-judul" className="flex flex-col gap-5">
        <PageReveal className="flex flex-col gap-2" delay={2}>
          <SectionEyebrow
            label="Direktori FAQ"
            line="academic"
            icon={<MessagesSquare className="h-3 w-3" aria-hidden="true" />}
          />
          <h2
            id="faq-judul"
            className="mt-1 font-display text-3xl tracking-tight text-foreground sm:text-4xl"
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
        <SectionEyebrow label="Stasiun Layanan" line="academic" />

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
                className="font-display text-2xl tracking-tight text-foreground sm:text-3xl"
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
