import Link from "next/link";
import { ArrowRight, BookMarked } from "lucide-react";

import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import type { MataPelajaran } from "@/db/schema";
import { cn } from "@/lib/utils";

/**
 * Level 1 of the Kurikulum drill-down: Mata Pelajaran under the selected kurikulum.
 */
export function DaftarMataPelajaran({
  items,
  selectedId,
  kurikulumId,
}: {
  items: readonly MataPelajaran[];
  selectedId?: string;
  kurikulumId: string;
}) {
  return (
    <section className="flex flex-col gap-4">
      <LineHeader
        line="academic"
        title="Mata Pelajaran"
        count={`${items.length} mapel`}
      />
      {items.length === 0 ? (
        <StationEmptyState
          icon={<BookMarked className="size-5" />}
          title="Belum ada Mata Pelajaran."
          description="Pilih referensi lain di atas untuk melihat daftar bidang studi."
        />
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((mp, idx) => {
            const selected = mp.id === selectedId;
            const qs = new URLSearchParams({
              kurikulumId,
              mapelId: mp.id,
            }).toString();
            return (
              <li key={mp.id}>
                <Link
                  href={`/dashboard/kurikulum?${qs}`}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "group flex h-full items-center justify-between gap-3 rounded-[var(--radius-container)] border bg-card p-4 shadow-warm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-line-academic-border bg-line-academic-muted/45"
                      : "border-border hover:bg-overlay-hover"
                  )}
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                      <StationNode line="academic" size="sm" interchange={selected} />
                      <span>02.{String(idx + 1).padStart(2, "0")}</span>
                      {mp.kode ? (
                        <span className="rounded-[var(--radius-inner)] border border-border bg-background px-1.5 py-0.5 text-[11px] font-semibold text-foreground">
                          Kode: {mp.kode}
                        </span>
                      ) : null}
                    </span>
                    <span className="truncate font-display text-base font-bold text-foreground group-hover:text-accent">
                      {mp.nama}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
