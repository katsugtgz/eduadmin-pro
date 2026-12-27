import Link from "next/link";
import { ChevronRight, ClipboardCheck } from "lucide-react";

import { PageReveal } from "@/components/motion";
import type { KomponenNilai, Penilaian } from "@/db/schema";

import type { BarisBeban } from "./lookup";

/**
 * Breadcrumb drill-down Manajemen Penilaian.
 */
export function BreadcrumbPenilaian({
  bebanTerpilih,
  komponenTerpilih,
  penilaianTerpilih,
  bebanId,
  isAdmin,
}: {
  bebanTerpilih: BarisBeban | undefined;
  komponenTerpilih: KomponenNilai | undefined;
  penilaianTerpilih: Penilaian | undefined;
  bebanId: string | undefined;
  isAdmin: boolean;
}) {
  return (
    <PageReveal delay={2}>
      <nav
        aria-label="Jejak navigasi penilaian"
        className="flex flex-wrap items-center gap-1.5 rounded-[var(--radius-container)] border border-border bg-card px-4 py-3 text-sm text-muted-foreground shadow-warm"
      >
        <ClipboardCheck
          className="mr-1 size-4 shrink-0 text-line-docs-fg"
          aria-hidden="true"
        />
        <Link
          href="/dashboard/penilaian"
          className="font-semibold text-foreground underline-offset-4 hover:text-accent hover:underline"
        >
          Penilaian
        </Link>
        {bebanTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <Link
              href={`/dashboard/penilaian?bebanId=${encodeURIComponent(bebanTerpilih.id)}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              {isAdmin
                ? `${bebanTerpilih.ptkNama} · ${bebanTerpilih.mataPelajaranNama}`
                : bebanTerpilih.mataPelajaranNama}
            </Link>
          </>
        )}
        {komponenTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <Link
              href={`/dashboard/penilaian?bebanId=${encodeURIComponent(bebanId!)}&komponenId=${encodeURIComponent(komponenTerpilih.id)}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              {komponenTerpilih.nama}
            </Link>
          </>
        )}
        {penilaianTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <span
              className="font-semibold text-foreground"
              aria-current="page"
            >
              {penilaianTerpilih.nama}
            </span>
          </>
        )}
      </nav>
    </PageReveal>
  );
}
