import Link from "next/link";
import { Building2, CheckCircle2, Settings, ShieldCheck } from "lucide-react";
import { useId } from "react";

import { PageReveal } from "@/components/motion";
import { IndikatorOffline } from "@/components/offline/indikator-offline";
import { Button } from "@/components/ui/button";
import { LinePill } from "@/components/ui/transit-line";
import { LABEL_PERAN } from "@/components/ui/transit-line-meta";

const ROLE_ICON_FG_CLASS: Record<string, string> = {
  admin_satuan_pendidikan: "text-line-gov-fg",
  dev: "text-line-gov-fg",
  kepala_sekolah: "text-line-ops-fg",
  wali_kelas: "text-line-academic-fg",
  guru: "text-line-docs-fg",
};

/**
 * Kepala (header) dashboard Satuan Pendidikan aktif — aligned visually with
 * KepalaBeranda on the landing page (inset transit stripe, coordinate grid
 * backdrop, obsidian emblem, role status pills, and header action cluster).
 */
export function KepalaDashboard({
  orgName,
  roleSlug,
  bolehAtur = false,
  tahunAjaranAktif = null,
}: {
  orgName: string;
  roleSlug: string;
  bolehAtur?: boolean;
  tahunAjaranAktif?: string | null;
}) {
  const labelPeran = LABEL_PERAN[roleSlug] ?? roleSlug;
  const patternId = `dash-grid-${useId().replaceAll(":", "")}`;

  return (
    <PageReveal
      as="header"
      className="relative isolate overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
    >
      <div className="px-3 pt-1.5 sm:px-8 sm:pt-5">
        <div aria-hidden="true" className="transit-stripe rounded-full opacity-90" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 lg:block"
        style={{
          maskImage: "linear-gradient(to left, black 25%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to left, black 25%, transparent 100%)",
        }}
      >
        <svg
          className="size-full text-foreground/[0.03]"
          viewBox="0 0 360 220"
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
              width="44"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 22 H44 M22 0 V44"
                stroke="currentColor"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      <div className="relative flex flex-col gap-2 px-3 py-2 sm:gap-4 sm:p-6 md:p-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="hidden flex-wrap items-center gap-1.5 sm:flex sm:gap-2">
            <LinePill line="gov" code="Satuan Pendidikan Aktif" />
            {tahunAjaranAktif ? (
              <span className="inline-flex items-center rounded-full border border-border-emphasized bg-background px-2.5 py-0.5 font-mono text-xs font-medium text-foreground">
                TA {tahunAjaranAktif}
              </span>
            ) : null}
          </div>
          <div className="sr-only sm:not-sr-only sm:mt-2.5 sm:flex sm:items-center sm:gap-3">
            <span
              className="hidden size-11 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-line-gov-border bg-line-gov-muted text-line-gov-fg shadow-warm sm:flex"
              aria-hidden="true"
            >
              <Building2 className="size-5" />
            </span>
            <h1 className="min-w-0 flex-1 font-display text-4xl leading-tight tracking-tight text-foreground">
              {orgName}
            </h1>
          </div>
          <div className="flex flex-nowrap items-center justify-between gap-2 sm:mt-2.5 sm:flex-wrap sm:justify-start sm:gap-2">
            <div className="flex min-w-0 items-center gap-2 sm:flex-wrap sm:gap-2">
              <span className="font-display text-xs font-bold tracking-tight text-foreground sm:hidden">
                Dashboard
              </span>
              <span
                aria-hidden="true"
                className="h-3.5 w-px shrink-0 bg-border sm:hidden"
              />
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground sm:inline-flex">
                <CheckCircle2
                  className={`size-3.5 ${ROLE_ICON_FG_CLASS[roleSlug] ?? "text-accent"}`}
                  aria-hidden="true"
                />
                <span>{`Peran: ${labelPeran}`}</span>
              </span>
              {tahunAjaranAktif ? (
                <span className="inline-flex h-8 shrink-0 items-center rounded-full border border-border-emphasized bg-background px-2.5 font-mono text-[10.5px] font-medium text-foreground sm:hidden">
                  TA {tahunAjaranAktif}
                </span>
              ) : null}
              <div className="sm:hidden">
                <IndikatorOffline className="h-8 px-2.5 py-0 text-[11px]" />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-2">
              <div className="hidden sm:block">
                <IndikatorOffline />
              </div>
              <span className="hidden items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline-flex sm:px-3 sm:py-1 sm:text-xs">
                <ShieldCheck className="size-3.5 text-line-ops-fg" aria-hidden="true" />
                Isolasi Data Sekolah
              </span>
              {bolehAtur ? (
                <Link
                  href="/dashboard/pengaturan"
                  aria-label="Pengaturan Sekolah"
                  title="Pengaturan Sekolah"
                  className="relative inline-flex h-8 min-w-11 shrink-0 items-center justify-center gap-1 rounded-full border border-border-emphasized bg-background px-2.5 text-[11px] font-semibold text-foreground shadow-2xs transition-colors hover:bg-overlay-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:-inset-y-1.5 after:inset-x-0 sm:hidden"
                >
                  <Settings className="size-3.5 text-line-gov-fg" aria-hidden="true" />
                  <span>Atur</span>
                </Link>
              ) : null}
            </div>
          </div>
        </div>

        {bolehAtur ? (
          <div className="hidden flex-wrap items-center gap-2.5 sm:flex lg:shrink-0">
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/dashboard/pengaturan">
                <Settings className="size-4" aria-hidden="true" />
                Pengaturan Sekolah
              </Link>
            </Button>
          </div>
        ) : null}
      </div>
    </PageReveal>
  );
}
