import Link from "next/link";
import { ArrowLeft, Ban, Lock, ShieldAlert, ShieldCheck } from "lucide-react";

import { signOutAction } from "@/app/auth/actions";
import { TombolMasuk } from "@/components/akses/tombol-masuk";
import { Button } from "@/components/ui/button";

/**
 * Pembatasan Akses — ditampilkan ketika pengguna belum masuk atau belum
 * memiliki Keanggotaan ke Satuan Pendidikan aktif (`status: "denied"` dari
 * `getActiveTenantContext`).
 *
 *  - `authenticated === false`: nuansa tenang untuk mengajak pengguna masuk.
 *  - `authenticated === true`: penanda status keanggotaan & tombol Keluar.
 */
export function PembatasanAkses({
  authenticated = false,
}: {
  authenticated?: boolean;
}) {
  return (
    <div className="flex min-h-[calc(100dvh-16rem)] items-center justify-center py-4">
      <section className="relative mx-auto flex w-full max-w-lg flex-col items-center gap-5 overflow-hidden rounded-[32px] bg-surface-container-low p-7 text-center text-on-surface shadow-warm ring-1 ring-inset ring-outline-variant/35 dark:ring-white/[0.06] sm:p-10">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl dark:opacity-55"
          style={
            {
              "--glow-color": authenticated
                ? "var(--destructive)"
                : "var(--primary)",
              "--glow-opacity": "0.18",
            } as React.CSSProperties
          }
        />

        {authenticated ? (
          <span
            className="relative flex h-16 w-16 items-center justify-center rounded-[22px] bg-error-container text-on-error-container shadow-warm"
            aria-hidden="true"
          >
            <ShieldAlert className="h-7 w-7" />
          </span>
        ) : (
          <span
            className="relative flex h-16 w-16 items-center justify-center rounded-[22px] bg-primary-container text-on-primary-container shadow-warm"
            aria-hidden="true"
          >
            <Lock className="h-7 w-7" />
          </span>
        )}

        <div className="relative flex flex-col items-center gap-2">
          <p
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              authenticated
                ? "bg-error-container text-on-error-container"
                : "bg-primary-container text-on-primary-container"
            }`}
          >
            {authenticated ? "Keanggotaan Belum Aktif" : "Sesi Diperlukan"}
          </p>
          <h1 className="mt-1 font-display text-2xl leading-tight tracking-[-0.02em] text-on-surface sm:text-3xl">
            Pembatasan Akses
          </h1>
        </div>

        {authenticated ? (
          <p
            className="relative max-w-md text-pretty text-sm font-normal leading-relaxed text-on-surface-variant sm:text-base"
            role="alert"
          >
            Anda belum terdaftar sebagai anggota Satuan Pendidikan mana pun.
            Hubungi Admin Satuan Pendidikan Anda agar diberi Keanggotaan
            sebelum dapat mengelola data sekolah.
          </p>
        ) : (
          <p className="relative max-w-md text-pretty text-sm font-normal leading-relaxed text-on-surface-variant sm:text-base">
            Anda perlu masuk terlebih dahulu untuk mengelola data Satuan
            Pendidikan.
          </p>
        )}

        <div className="relative flex w-full items-start gap-2.5 rounded-2xl bg-surface-container px-4 py-3 text-left text-xs font-medium leading-relaxed text-on-surface-variant">
          {authenticated ? (
            <Ban
              className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
              aria-hidden="true"
            />
          ) : (
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
          )}
          <span>
            {authenticated
              ? "Akses ditolak demi menjaga keamanan data antar Satuan Pendidikan."
              : "Data setiap Satuan Pendidikan terpisah secara aman. Masuk dengan akun terdaftar untuk melanjutkan."}
          </span>
        </div>

        <div className="relative mt-1 flex flex-wrap items-center justify-center gap-3">
          {authenticated ? (
            <form action={signOutAction} aria-label="Keluar dari sesi">
              <Button type="submit" variant="outline">
                Keluar
              </Button>
            </form>
          ) : (
            <TombolMasuk />
          )}
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Beranda
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
