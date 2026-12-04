import Link from "next/link";
import { ArrowLeft, LockKeyhole, ShieldAlert, ShieldCheck } from "lucide-react";

import { signOutAction } from "@/app/auth/actions";
import { TombolMasuk } from "@/components/akses/tombol-masuk";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

/**
 * Reason for showing {@linkcode PembatasanAkses}:
 * - `"belum_masuk"`: visitor has no authenticated session.
 * - `"tanpa_keanggotaan"`: authenticated user has zero active Satuan Pendidikan memberships.
 * - `"izin_terbatas"`: active member lacks the required module permission.
 */
export type AlasanPembatasanAkses =
  | "belum_masuk"
  | "tanpa_keanggotaan"
  | "izin_terbatas";

/**
 * Pembatasan Akses — shown when the Pengguna cannot access the requested
 * surface. Uses calm cobalt checkpoint styling for unauthenticated visits and
 * semantic restricted styling for authenticated users lacking membership or
 * module permission.
 */
export function PembatasanAkses({
  authenticated = false,
  alasan,
}: {
  authenticated?: boolean;
  alasan?: AlasanPembatasanAkses;
}) {
  const mode: AlasanPembatasanAkses =
    alasan ?? (authenticated ? "tanpa_keanggotaan" : "belum_masuk");
  const isRestricted = mode !== "belum_masuk";

  const badgeLabel =
    mode === "tanpa_keanggotaan"
      ? "Keanggotaan Belum Aktif"
      : mode === "izin_terbatas"
        ? "Izin Modul Terbatas"
        : "Autentikasi Diperlukan";

  return (
    <PageReveal
      as="section"
      className="mx-auto my-auto flex w-full max-w-lg flex-col overflow-hidden rounded-[var(--radius-container)] border border-border bg-card text-card-foreground shadow-warm"
    >
      {/* Transit checkpoint track header */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-background/80 px-4 py-3 sm:px-6">
        <span className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground sm:tracking-[0.08em]">
          Pos Kontrol · Dashboard
        </span>
        <svg
          viewBox="0 0 88 16"
          className="h-4 w-16 shrink-0 sm:w-20"
          aria-hidden="true"
        >
          <line
            x1="4"
            y1="8"
            x2="72"
            y2="8"
            stroke={isRestricted ? "var(--destructive)" : "var(--accent)"}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx="14"
            cy="8"
            r="3.5"
            fill="var(--card)"
            stroke={isRestricted ? "var(--destructive)" : "var(--accent)"}
            strokeWidth="2.5"
          />
          <circle
            cx="74"
            cy="8"
            r="5.5"
            fill="var(--card)"
            stroke="var(--foreground)"
            strokeWidth="2.2"
          />
          <circle
            cx="74"
            cy="8"
            r="2.2"
            fill={isRestricted ? "var(--destructive)" : "var(--accent)"}
          />
        </svg>
      </div>

      <div className="flex flex-col items-center gap-5 p-8 text-center sm:p-10">
        <span
          className={
            isRestricted
              ? "flex h-14 w-14 items-center justify-center rounded-[var(--radius-container)] border border-destructive/20 bg-destructive-muted text-on-destructive-muted"
              : "flex h-14 w-14 items-center justify-center rounded-[var(--radius-container)] border border-info/20 bg-info-muted text-on-info-muted"
          }
          aria-hidden="true"
        >
          {isRestricted ? (
            <ShieldAlert className="h-7 w-7" />
          ) : (
            <LockKeyhole className="h-7 w-7" />
          )}
        </span>

        <div className="flex flex-col items-center gap-2">
          <span
            className={
              isRestricted
                ? "inline-flex items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive-muted px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-on-destructive-muted"
                : "inline-flex items-center gap-1.5 rounded-full border border-info/25 bg-info-muted px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-on-info-muted"
            }
          >
            {badgeLabel}
          </span>

          <h1 className="mt-1 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Pembatasan Akses
          </h1>
        </div>

        {mode === "tanpa_keanggotaan" ? (
          <p
            className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
            role="alert"
          >
            Anda belum terdaftar sebagai anggota Satuan Pendidikan mana pun.
            Hubungi Admin Satuan Pendidikan Anda agar diberi Keanggotaan sebelum
            dapat mengelola data sekolah.
          </p>
        ) : mode === "izin_terbatas" ? (
          <p
            className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
            role="alert"
          >
            Peran Anda pada Satuan Pendidikan ini tidak memiliki izin untuk
            membuka modul ini. Hubungi Admin Satuan Pendidikan Anda jika
            memerlukan akses.
          </p>
        ) : (
          <p
            className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
            role="alert"
          >
            Anda perlu masuk terlebih dahulu untuk mengelola data Satuan
            Pendidikan.
          </p>
        )}

        <div className="flex w-full items-start gap-3 rounded-[var(--radius-element)] border border-border bg-background px-4 py-3 text-left text-sm text-muted-foreground">
          <ShieldCheck
            className={
              isRestricted
                ? "mt-0.5 h-4 w-4 shrink-0 text-on-destructive-muted"
                : "mt-0.5 h-4 w-4 shrink-0 text-on-info-muted"
            }
            aria-hidden="true"
          />
          <span>
            Akses dibatasi demi menjaga keamanan data antar Satuan Pendidikan.
          </span>
        </div>

        <div className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row">
          {mode === "tanpa_keanggotaan" ? (
            <form
              action={signOutAction}
              aria-label="Keluar dari sesi"
              className="w-full sm:w-auto"
            >
              <Button
                type="submit"
                variant="outline"
                className="w-full sm:min-w-[12.5rem]"
              >
                Keluar
              </Button>
            </form>
          ) : mode === "izin_terbatas" ? (
            <Button
              asChild
              variant="outline"
              className="group w-full sm:w-auto sm:min-w-[12.5rem]"
            >
              <Link href="/dashboard">
                <ArrowLeft
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:-translate-x-0.5"
                />
                Kembali ke Dashboard
              </Link>
            </Button>
          ) : (
            <>
              <TombolMasuk className="w-full sm:w-auto sm:min-w-[12.5rem]" />
              <Button
                asChild
                variant="outline"
                className="group w-full sm:w-auto sm:min-w-[12.5rem]"
              >
                <Link href="/">
                  <ArrowLeft
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:-translate-x-0.5"
                  />
                  Kembali ke Beranda
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </PageReveal>
  );
}
