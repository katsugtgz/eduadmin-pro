import Link from "next/link";
import { LifeBuoy } from "lucide-react";

import { BANTUAN_FAQ } from "@/components/bantuan/faq-data";
import { LinePill, StationNode } from "@/components/ui/transit-line";

export function PusatBantuan() {
  return (
    <article className="flex max-w-none flex-col gap-6">
      <header className="flex flex-col gap-2 rounded-[var(--radius-container)] border border-border bg-card p-6 shadow-warm">
        <p className="eyebrow-accent">Stasiun Bantuan</p>
        <h1 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
          Pusat Bantuan
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Pertanyaan yang sering diajukan tentang penggunaan EduAdmin Pro
          Premium. Untuk panduan langkah demi langkah, lihat juga{" "}
          <Link
            href="/panduan"
            className="font-semibold text-foreground underline decoration-accent/50 decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Panduan Penggunaan
          </Link>
          .
        </p>
      </header>

      <section aria-labelledby="faq-judul" className="flex flex-col gap-4">
        <h2
          id="faq-judul"
          className="font-display text-xl tracking-tight text-foreground"
        >
          Pertanyaan yang sering diajukan
        </h2>
        <ul className="flex flex-col gap-3">
          {BANTUAN_FAQ.map((item) => (
            <li
              key={item.q}
              className="rounded-[var(--radius-container)] border border-border bg-card p-5 text-card-foreground shadow-warm"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <StationNode line={item.line} size="sm" />
                  {item.kode}
                </span>
                <LinePill line={item.line} showLabel />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground">
                {item.q}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="bantuan-kontak-judul"
        className="flex items-start gap-3 rounded-[var(--radius-container)] border border-border bg-card p-5 shadow-warm"
      >
        <LifeBuoy
          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <div>
          <h2
            id="bantuan-kontak-judul"
            className="font-display text-base font-semibold tracking-tight text-foreground"
          >
            Masih butuh bantuan?
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Hubungi Admin Satuan Pendidikan Anda. Admin dapat mengelola
            Keanggotaan dan Izin melalui modul Manajemen Akses.
          </p>
        </div>
      </section>
    </article>
  );
}
