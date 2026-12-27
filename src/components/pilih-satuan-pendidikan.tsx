import { ArrowRight, Building2, ShieldCheck } from "lucide-react";
import { useId } from "react";

import { pilihSatuanPendidikanAction, signOutAction } from "@/app/auth/actions";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { LinePill, StationNode } from "@/components/ui/transit-line";
import { LABEL_PERAN } from "@/components/ui/transit-line-meta";
import type { Membership } from "@/lib/auth/server";

/**
 * Chooser shown when a Pengguna has multiple Keanggotaan and has not yet picked
 * an active Satuan Pendidikan. Each choice posts to a server action that
 * re-validates membership before binding the tenant.
 */
export function PilihSatuanPendidikan({
  memberships,
}: {
  memberships: Membership[];
}) {
  const patternId = `interchange-grid-${useId().replaceAll(":", "")}`;

  return (
    <section className="mx-auto my-auto flex w-full max-w-2xl flex-col gap-6">
      <PageReveal
        as="header"
        className="relative isolate overflow-hidden rounded-[var(--radius-page)] border border-border bg-card shadow-warm"
      >
        <div className="px-6 pt-5 sm:px-8">
          <div aria-hidden="true" className="transit-stripe rounded-full opacity-90" />
        </div>

        <svg
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 text-foreground/[0.03] sm:block"
          viewBox="0 0 240 160"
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
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 16 H32 M16 0 V32"
                stroke="currentColor"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>

        <div className="relative flex flex-col gap-3 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <LinePill line="gov" code="Interchange · Keanggotaan" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line-gov-border bg-line-gov-muted px-3 py-0.5 font-mono text-xs font-semibold text-line-gov-fg">
              <span aria-hidden="true" className="size-2 rounded-full bg-line-gov" />
              {memberships.length} sekolah tersedia
            </span>
          </div>
          <h1 className="font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Pilih Satuan Pendidikan
          </h1>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Anda memiliki lebih dari satu Keanggotaan. Pilih satu Satuan
            Pendidikan Aktif untuk membuka ruang kerja sekolah Anda.
          </p>
        </div>
      </PageReveal>

      <PageReveal delay={2} className="flex flex-col gap-3">
        <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          {memberships.map((membership) => {
            const roleLabel =
              LABEL_PERAN[membership.roleSlug] ?? membership.roleSlug;
            return (
              <li key={membership.orgId}>
                <form
                  action={pilihSatuanPendidikanAction}
                  aria-label={`Pilih ${membership.orgName} sebagai Satuan Pendidikan aktif`}
                >
                  <input type="hidden" name="orgId" value={membership.orgId} />
                  <Button
                    type="submit"
                    variant="ghost"
                    className="group flex h-auto w-full items-center justify-between gap-4 whitespace-normal rounded-none px-5 py-4 hover:bg-overlay-hover sm:px-6 sm:py-5"
                    aria-label={`Pilih ${membership.orgName} (Peran: ${membership.roleSlug})`}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-3.5 text-left">
                      <StationNode line="gov" interchange />
                      <span
                        className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-line-gov-border/70 bg-line-gov-muted text-line-gov-fg"
                        aria-hidden="true"
                      >
                        <Building2 className="size-5" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="break-words font-display text-base font-bold text-foreground sm:text-lg">
                          {membership.orgName}
                        </span>
                        <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="font-medium text-foreground/85">
                            {roleLabel}
                          </span>
                          <span aria-hidden="true" className="opacity-45">
                            ·
                          </span>
                          <span className="break-words font-mono">
                            Peran: {membership.roleSlug}
                          </span>
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-border bg-background text-muted-foreground transition-colors duration-150 group-hover:border-border-control group-hover:bg-card group-hover:text-foreground"
                    >
                      <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </Button>
                </form>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-element)] border border-border bg-card/80 px-4 py-3 text-xs text-muted-foreground shadow-warm">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="size-4 shrink-0 text-accent" aria-hidden="true" />
            Setiap Satuan Pendidikan terisolasi terpisah.
          </span>
          <form action={signOutAction} aria-label="Keluar dari sesi">
            <Button type="submit" variant="ghost" size="sm">
              Ganti akun
            </Button>
          </form>
        </div>
      </PageReveal>
    </section>
  );
}
