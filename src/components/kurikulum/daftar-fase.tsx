import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import type { Fase } from "@/db/schema";
import { cn } from "@/lib/utils";

/**
 * Level 2 of the Kurikulum drill-down: Fase available for the selected kurikulum + mapel.
 */
export function DaftarFase({
  items,
  selectedId,
  kurikulumId,
  mapelId,
}: {
  items: readonly Fase[];
  selectedId?: string;
  kurikulumId: string;
  mapelId: string;
}) {
  return (
    <section className="flex flex-col gap-4">
      <LineHeader
        line="academic"
        title="Fase"
        count={`${items.length} fase`}
      />
      {items.length === 0 ? (
        <StationEmptyState
          icon={<Layers className="size-5" />}
          title="Belum ada Fase."
          description="Tidak ada fase yang terdaftar pada kombinasi kurikulum dan mata pelajaran ini."
        />
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => {
            const selected = f.id === selectedId;
            const qs = new URLSearchParams({
              kurikulumId,
              mapelId,
              faseId: f.id,
            }).toString();
            return (
              <li key={f.id}>
                <Link
                  href={`/dashboard/kurikulum?${qs}`}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "group flex h-full flex-col gap-2 rounded-[var(--radius-container)] border bg-card p-4 shadow-warm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-line-academic-border bg-line-academic-muted/45"
                      : "border-border hover:bg-overlay-hover"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-[var(--radius-inner)] border border-line-academic-border bg-line-academic-muted px-2.5 py-0.5 font-mono text-xs font-semibold text-line-academic-fg">
                      <StationNode line="academic" size="sm" interchange={selected} />
                      {f.kode}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </div>
                  <span className="font-display text-base font-bold text-foreground group-hover:text-accent">
                    {f.nama}
                  </span>
                  {f.rentangKelas ? (
                    <span className="font-mono text-xs text-muted-foreground">
                      {f.rentangKelas}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
