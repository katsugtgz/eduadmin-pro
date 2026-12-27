import { ArrowLeft, Building2, ShieldAlert, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { signOutAction } from "@/app/auth/actions";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { LinePill } from "@/components/ui/transit-line";

/**
 * Governance restriction checkpoint shown when an authenticated user either
 * has zero active Satuan Pendidikan memberships (`tanpa_keanggotaan`) or lacks
 * module-level permissions (`izin_terbatas`).
 */
export function KartuStatusAkses({
  mode,
}: {
  mode: "tanpa_keanggotaan" | "izin_terbatas";
}) {
  const isNoMembership = mode === "tanpa_keanggotaan";
  const badgeLabel = isNoMembership
    ? "Keanggotaan Belum Aktif"
    : "Izin Modul Terbatas";

  return (
    <PageReveal
      as="section"
      className="mx-auto my-auto flex w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
    >
      <div aria-hidden="true" className="h-[3px] w-full bg-destructive" />

      <div className="flex items-center justify-between gap-2 border-b border-border bg-background/80 px-5 py-3 sm:px-6">
        <LinePill line="gov" code="Pos Kontrol · Dashboard" />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive-muted px-3 py-0.5 font-mono text-xs font-semibold text-on-destructive-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-destructive" />
          {badgeLabel}
        </span>
      </div>

      <div className="flex flex-col items-center gap-5 p-6 text-center sm:p-9">
        <span
          className="flex size-14 items-center justify-center rounded-[var(--radius-container)] border border-destructive/25 bg-destructive-muted text-on-destructive-muted shadow-warm"
          aria-hidden="true"
        >
          <ShieldAlert className="size-7" />
        </span>

        <div className="flex flex-col items-center gap-2">
          <h1 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Pembatasan Akses
          </h1>
          <p
            className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
            role="alert"
          >
            {isNoMembership
              ? "Anda belum terdaftar sebagai anggota Satuan Pendidikan mana pun. Hubungi Admin Satuan Pendidikan Anda agar diberi Keanggotaan sebelum dapat mengelola data sekolah."
              : "Peran Anda pada Satuan Pendidikan ini tidak memiliki izin untuk membuka modul ini. Hubungi Admin Satuan Pendidikan Anda jika memerlukan akses."}
          </p>
        </div>

        <div className="flex w-full items-start gap-3 rounded-[var(--radius-element)] border border-border bg-background px-4 py-3 text-left text-sm text-muted-foreground">
          <ShieldCheck
            className="mt-0.5 size-4 shrink-0 text-on-destructive-muted"
            aria-hidden="true"
          />
          <span>
            Akses dibatasi demi menjaga keamanan data antar Satuan Pendidikan.
          </span>
        </div>

        <div className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row">
          {isNoMembership ? (
            <>
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/onboarding">
                  <Building2 aria-hidden="true" />
                  Buat Satuan Pendidikan
                </Link>
              </Button>
              <form
                action={signOutAction}
                aria-label="Keluar dari sesi"
                className="w-full sm:w-auto"
              >
                <Button
                  type="submit"
                  variant="outline"
                  size="lg"
                  className="w-full sm:min-w-[10rem]"
                >
                  Keluar
                </Button>
              </form>
            </>
          ) : (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group w-full sm:w-auto sm:min-w-[13rem]"
            >
              <Link href="/dashboard">
                <ArrowLeft
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:-translate-x-0.5"
                />
                Kembali ke Dashboard
              </Link>
            </Button>
          )}
        </div>
      </div>
    </PageReveal>
  );
}
