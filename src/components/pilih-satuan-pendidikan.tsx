import { Building2, ChevronRight } from "lucide-react";

import { pilihSatuanPendidikanAction } from "@/app/auth/actions";
import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import type { Membership } from "@/lib/auth/server";

/**
 * Chooser shown when a Pengguna has multiple Keanggotaan and has not yet picked
 * an active Satuan Pendidikan. Styled as an Android 17 segmented list.
 */
export function PilihSatuanPendidikan({
  memberships,
}: {
  memberships: Membership[];
}) {
  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-6 py-4">
      <PageReveal
        as="header"
        className="flex flex-col gap-2 rounded-[28px] border border-outline-variant/65 bg-surface-container-low p-6 shadow-warm"
      >
        <p className="eyebrow-accent">Keanggotaan</p>
        <h1 className="font-display text-2xl tracking-tight text-on-surface sm:text-3xl">
          Pilih Satuan Pendidikan
        </h1>
        <p className="text-sm leading-relaxed text-on-surface-variant">
          Anda memiliki lebih dari satu Keanggotaan. Pilih satu Satuan
          Pendidikan Aktif untuk mulai bekerja.
        </p>
      </PageReveal>

      <PageReveal delay={2}>
        <ul className="flex flex-col gap-[3px]">
          {memberships.map((membership) => (
            <li
              key={membership.orgId}
              className="m3-segmented-item overflow-hidden border border-outline-variant/60 bg-surface-container-low transition-colors hover:border-primary/40 hover:bg-surface-container"
            >
              <form
                action={pilihSatuanPendidikanAction}
                aria-label={`Pilih ${membership.orgName} sebagai Satuan Pendidikan aktif`}
              >
                <input type="hidden" name="orgId" value={membership.orgId} />
                <Button
                  type="submit"
                  variant="ghost"
                  className="group flex h-auto w-full items-center justify-between rounded-none bg-transparent px-4 py-4 hover:bg-transparent active:rounded-none active:scale-100 sm:px-5"
                  aria-label={`Pilih ${membership.orgName} (Peran: ${membership.roleSlug})`}
                >
                  <span className="flex items-center gap-3.5 text-left">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-primary-container text-on-primary-container transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                      aria-hidden="true"
                    >
                      <Building2 className="h-5 w-5" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="font-display text-base font-semibold text-on-surface">
                        {membership.orgName}
                      </span>
                      <span className="inline-flex w-fit rounded-full bg-secondary-container px-2.5 py-0.5 text-[11px] font-medium text-on-secondary-container">
                        Peran: {membership.roleSlug}
                      </span>
                    </span>
                  </span>
                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-on-surface-variant transition-transform duration-200 ease-[var(--spring-spatial-fast)] group-hover:translate-x-1 group-hover:text-primary"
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
