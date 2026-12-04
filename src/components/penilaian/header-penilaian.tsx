import { PageReveal } from "@/components/motion";
import { LinePill, STASIUN_KODE } from "@/components/ui/transit-line";

/**
 * Header modul Manajemen Penilaian.
 */
export function HeaderPenilaian({
  orgName,
  taNama,
  semester,
  roleSlug,
  bolehTulis = true,
}: {
  orgName: string;
  taNama?: string;
  semester?: string;
  roleSlug: string;
  bolehTulis?: boolean;
}) {
  return (
    <PageReveal
      as="header"
      className="relative overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
    >
      <div aria-hidden="true" className="h-[3px] w-full bg-line-docs" />
      <div className="p-6 md:p-8">
        <LinePill line="docs" code={`${STASIUN_KODE.penilaian} · Penilaian`} />
        <h1 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
          Penilaian
        </h1>
        <p className="mt-2.5 text-sm text-muted-foreground">
          {taNama && semester
            ? `Satuan Pendidikan Aktif: ${orgName} · Periode Aktif: ${taNama} · Semester ${semester} · Peran Anda: ${roleSlug}${bolehTulis ? "" : " (hanya baca)"}`
            : `Satuan Pendidikan Aktif: ${orgName} · Peran Anda: ${roleSlug}`}
        </p>
      </div>
    </PageReveal>
  );
}
