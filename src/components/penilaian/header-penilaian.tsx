import { StationPageHeader } from "@/components/ui/station-header";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";

/**
 * Header modul Manajemen Penilaian — aligned to unified StationPageHeader.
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
  const labelPeran = LABEL_PERAN[roleSlug] ?? roleSlug;
  const description = `Kelola bobot komponen nilai, agenda penilaian, dan rekap nilai akhir pada ${orgName}${bolehTulis ? "." : " (hanya baca)."}`;

  return (
    <StationPageHeader
      line="docs"
      code={STASIUN_KODE.penilaian}
      stationLabel="Penilaian"
      title="Penilaian"
      description={description}
      badges={
        <>
          {taNama && semester ? (
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              TA {taNama} · {semester}
            </span>
          ) : null}
          <span className="sr-only">Peran: {labelPeran}</span>
        </>
      }
    />
  );
}
