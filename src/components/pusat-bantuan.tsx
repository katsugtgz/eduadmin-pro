import Link from "next/link";
import { ArrowUpRight, CircleHelp, LifeBuoy } from "lucide-react";

import { Button } from "@/components/ui/button";

const FAQ: {
  id: string;
  topik: string;
  q: string;
  a: string;
  tag?: string;
  footnote?: string;
}[] = [
  {
    id: "faq-tenancy",
    topik: "Satuan Pendidikan",
    q: "Bagaimana cara memilih Satuan Pendidikan?",
    a: "Setelah masuk, buka Dashboard atau Beranda. Jika Anda memiliki lebih dari satu Keanggotaan Satuan Pendidikan, Anda akan diminta memilih Satuan Pendidikan Aktif. Pilihan ini menentukan ruang data yang dapat Anda kelola; data antar Satuan Pendidikan selalu terisolasi.",
  },
  {
    id: "faq-peserta-didik",
    topik: "Peserta Didik",
    q: "Bagaimana cara menambah Peserta Didik?",
    a: "Pada Beranda Satuan Pendidikan Aktif, pilih modul Peserta Didik. Admin dan Kepala Sekolah dapat menambah Peserta Didik baru lengkap dengan data Wali, Kontak Darurat, dan mutasi. Guru dan Wali Kelas dapat melihat data sesuai peran masing-masing.",
  },
  {
    id: "faq-penilaian",
    topik: "Penilaian",
    q: "Bagaimana cara mencatat nilai?",
    a: "Buka modul Penilaian. Buat Komponen Nilai (misalnya Formatif, Sumatif), kemudian catat Penilaian per Peserta Didik. Nilai Akhir dihitung otomatis dari komponen yang Anda tentukan. Perubahan catatan menerapkan otorisasi ganda sehingga hanya pemilik data yang dapat mengubah nilai.",
  },
  {
    id: "faq-eraport",
    topik: "Cetak E-Raport",
    q: "Bagaimana cara mencetak E-Raport?",
    a: "Cetak E-Raport berfokus pada pratinjau cetak dengan dukungan kertas ukuran A4 dan F4 melalui dialog cetak peramban. Anda dapat menyimpan hasil sebagai PDF atau mencetak langsung ke perangkat cetak.",
  },
  {
    id: "faq-mvp",
    topik: "Cakupan Fitur",
    q: "Apa saja batasan fitur saat ini?",
    a: "Rilis awal mencakup identitas, pemisahan data antar Satuan Pendidikan, data pokok, penilaian, bantuan AI dengan verifikasi guru, serta cetak dasar E-Raport. Fitur lanjutan seperti portal wali murid, otomasi WhatsApp atau email, tanda tangan digital legal, editor tata letak rapor, dashboard lintas Satuan Pendidikan, kolaborasi waktu nyata, dan analitik lanjutan dijadwalkan pada tahap pengembangan berikutnya.",
    tag: "Cakupan saat ini",
    footnote: "Rujukan implementasi: docs/POST-MVP.md",
  },
];

export function PusatBantuan() {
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
              <CircleHelp className="h-3.5 w-3.5" aria-hidden="true" />
              Bantuan &amp; Tanya Jawab
            </p>

            <h1 className="mt-4 font-display text-4xl leading-[1.06] tracking-[-0.028em] text-on-surface sm:mt-5 sm:text-5xl md:text-[3.25rem]">
              Pusat Bantuan
            </h1>

            <p className="mt-3 max-w-xl text-pretty text-sm font-normal leading-relaxed text-on-surface-variant sm:mt-4 sm:text-base sm:leading-relaxed">
              Pertanyaan yang sering diajukan tentang penggunaan EduAdmin Pro.
              Untuk panduan langkah demi langkah, baca juga{" "}
              <Link
                href="/panduan"
                className="font-semibold text-primary underline decoration-primary/45 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Panduan Penggunaan
              </Link>
              .
            </p>
          </div>

          <nav
            aria-labelledby="topik-bantuan-judul"
            className="lg:col-span-5"
          >
            <p
              id="topik-bantuan-judul"
              className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant"
            >
              Lompat ke Topik
            </p>
            <ul className="mt-2.5 grid list-none grid-cols-2 gap-2 p-0">
              {FAQ.map((item, idx) => (
                <li
                  key={item.id}
                  className={idx === FAQ.length - 1 ? "col-span-2" : ""}
                >
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-11 w-full items-center gap-2 rounded-[16px] bg-surface-elevated px-3 py-2 text-xs font-semibold text-on-surface shadow-warm ring-1 ring-inset ring-outline-variant/30 transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:ring-white/[0.06] sm:px-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono font-bold text-primary"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{item.topik}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* FAQ + KONTAK STICKY — Judul di atas grid agar FAQ 01 sejajar kartu kontak */}
      <section aria-labelledby="faq-judul" className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <p className="eyebrow-accent">Tanya Jawab</p>
          <h2
            id="faq-judul"
            className="font-display text-3xl leading-[1.18] tracking-[-0.018em] text-on-surface sm:text-4xl"
          >
            Pertanyaan yang sering diajukan
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <ul className="flex list-none flex-col gap-[2px] p-0 lg:col-span-8">
            {FAQ.map((item, idx) => (
              <li
                key={item.q}
                id={item.id}
                className="m3-segmented-static scroll-mt-24 list-none bg-surface-container-low p-5 ring-1 ring-inset ring-outline-variant/35 dark:ring-white/[0.05] sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-primary-container font-mono text-xs font-bold text-on-primary-container"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg leading-snug tracking-[-0.015em] text-on-surface sm:text-xl">
                        {item.q}
                      </h3>
                      {item.tag && (
                        <span className="rounded-full bg-secondary-container px-2.5 py-0.5 text-xs font-semibold text-on-secondary-container">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-prose text-pretty text-sm leading-relaxed text-on-surface-variant sm:text-base">
                      {item.a}
                    </p>
                    {item.footnote && (
                      <p className="mt-2.5 text-xs font-medium text-on-surface-variant/85">
                        {item.footnote}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* KONTAK — Dukungan Admin */}
          <aside
            aria-labelledby="bantuan-kontak-judul"
            className="rounded-[28px] bg-secondary-container/55 p-6 shadow-warm ring-1 ring-inset ring-outline-variant/25 dark:bg-surface-container-low dark:ring-white/[0.06] sm:p-7 lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="flex flex-col items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-warm"
              >
                <LifeBuoy className="h-5 w-5" />
              </span>
              <div>
                <p className="eyebrow-accent">Dukungan Admin</p>
                <h2
                  id="bantuan-kontak-judul"
                  className="mt-1 font-display text-2xl leading-snug tracking-[-0.018em] text-on-surface"
                >
                  Masih butuh bantuan?
                </h2>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-on-surface-variant">
                  Hubungi Admin Satuan Pendidikan Anda. Admin dapat mengelola
                  Keanggotaan dan Izin melalui modul Manajemen Akses.
                </p>
              </div>

              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/panduan">
                  Lihat Panduan
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
