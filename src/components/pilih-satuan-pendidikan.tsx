import { Building2, ChevronRight } from "lucide-react";

import { pilihSatuanPendidikanAction } from "@/app/auth/actions";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { StationNode } from "@/components/ui/transit-line";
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
  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <PageReveal
        as="header"
        className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm"
      >
        <div aria-hidden="true" className="transit-stripe" />
        <div className="flex flex-col gap-2 p-6">
          <p className="eyebrow-accent">Interchange · Keanggotaan</p>
          <h1 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Pilih Satuan Pendidikan
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Anda memiliki lebih dari satu Keanggotaan. Pilih satu Satuan
            Pendidikan Aktif untuk mulai bekerja.
          </p>
        </div>
      </PageReveal>

      <PageReveal delay={2} className="flex flex-col gap-3">
        <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          {memberships.map((membership) => (
            <li key={membership.orgId}>
              <form
                action={pilihSatuanPendidikanAction}
                aria-label={`Pilih ${membership.orgName} sebagai Satuan Pendidikan aktif`}
              >
                <input type="hidden" name="orgId" value={membership.orgId} />
                <Button
                  type="submit"
                  variant="ghost"
                  className="group flex h-auto w-full items-center justify-between gap-3 whitespace-normal rounded-none px-5 py-4 hover:bg-overlay-hover"
                  aria-label={`Pilih ${membership.orgName} (Peran: ${membership.roleSlug})`}
                >
                  <span className="flex min-w-0 flex-1 items-center gap-3.5 text-left">
                    <StationNode line="gov" interchange />
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-line-gov-border/70 bg-line-gov-muted text-line-gov-fg"
                      aria-hidden="true"
                    >
                      <Building2 className="h-5 w-5" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="break-words font-display text-base font-bold text-foreground">
                        {membership.orgName}
                      </span>
                      <span className="break-words font-mono text-xs font-normal text-muted-foreground">
                        Peran: {membership.roleSlug}
                      </span>
                    </span>
                  </span>
                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Button>
              </form>
            </li>
          ))}
        </ul>
      </PageReveal>
    </section>
  );
}
