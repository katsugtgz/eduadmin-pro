import { Route } from "lucide-react";

import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import type { AlurTujuanPembelajaran } from "@/db/schema";

/**
 * Level 5 (LEAF) of the Kurikulum drill-down: Alur Tujuan Pembelajaran.
 */
export function DaftarAlurTujuanPembelajaran({
  items,
}: {
  items: readonly AlurTujuanPembelajaran[];
}) {
  return (
    <section className="flex flex-col gap-4">
      <LineHeader
        line="academic"
        title="Alur Tujuan Pembelajaran"
        count={`${items.length} alur`}
      />
      {items.length === 0 ? (
        <StationEmptyState
          icon={<Route className="size-5" />}
          title="Belum ada Alur Tujuan Pembelajaran."
          description="Pilih indikator lain di atas untuk melihat urutan materi."
        />
      ) : (
        <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          <ol className="divide-y divide-border">
            {items.map((a) => (
              <li key={a.id} className="flex flex-col gap-2 p-5">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-inner)] border border-border bg-muted font-mono text-xs font-bold text-foreground tabular-nums"
                  >
                    {a.urutan}
                  </span>
                  <StationNode line="academic" size="sm" className="mt-2 shrink-0" />
                  <span className="flex-1 text-sm leading-relaxed text-foreground">
                    {a.deskripsi}
                  </span>
                </div>
                {a.sumber ? (
                  <span className="pl-11 font-mono text-xs text-muted-foreground">
                    Sumber: {a.sumber}
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
