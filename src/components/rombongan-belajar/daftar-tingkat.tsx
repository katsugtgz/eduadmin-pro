import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { Badge } from "@/components/ui/badge";
import { StationNode } from "@/components/ui/transit-line";
import type { Tingkat } from "@/db/schema";

export function DaftarTingkat({
  tingkat,
  bolehBuat: _bolehBuat,
  ringkasanByTingkat,
}: {
  tingkat: readonly Tingkat[];
  bolehBuat: boolean;
  ringkasanByTingkat?: Readonly<
    Record<string, { readonly rombelCount: number; readonly siswaCount: number }>
  >;
}) {
  if (tingkat.length === 0) {
    return (
      <KosongDenganTautan
        pesan="Belum ada Tingkat."
        href="/dashboard/kurikulum"
        labelTautan="Buka Kurikulum"
      />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tingkat.map((t) => {
        const stats = ringkasanByTingkat?.[t.id];
        return (
          <li
            key={t.id}
            className="flex items-center justify-between gap-3 rounded-[var(--radius-container)] border border-border bg-muted/35 px-4 py-3 shadow-none"
          >
            <div className="flex min-w-0 items-center gap-3">
              <StationNode
                line="academic"
                size="sm"
                interchange={Boolean(stats && stats.rombelCount > 0)}
              />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate font-display text-base font-bold text-foreground">
                  {t.nama}
                </span>
                <span className="truncate font-mono text-xs text-muted-foreground">
                  {stats
                    ? `Tingkat ${t.urutan} · ${stats.siswaCount} siswa`
                    : `Urutan: ${t.urutan}`}
                </span>
              </span>
            </div>
            <Badge variant="line-academic" className="shrink-0 font-mono text-[11px]">
              {stats ? `${stats.rombelCount} rombel` : `Tingkat ${t.urutan}`}
            </Badge>
          </li>
        );
      })}
    </ul>
  );
}
