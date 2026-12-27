import Link from "next/link";
import { ArrowRight, Target } from "lucide-react";

import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader } from "@/components/ui/transit-line";
import type { TujuanPembelajaran } from "@/db/schema";
import { cn } from "@/lib/utils";

/**
 * Level 4 of the Kurikulum drill-down: Tujuan Pembelajaran for the selected CP.
 */
export function DaftarTujuanPembelajaran({
  items,
  selectedId,
  kurikulumId,
  mapelId,
  faseId,
  cpId,
}: {
  items: readonly TujuanPembelajaran[];
  selectedId?: string;
  kurikulumId: string;
  mapelId: string;
  faseId?: string;
  cpId: string;
}) {
  return (
    <section className="flex flex-col gap-4">
      <LineHeader
        line="academic"
        title="Tujuan Pembelajaran"
        count={`${items.length} tujuan`}
      />
      {items.length === 0 ? (
        <StationEmptyState
          icon={<Target className="size-5" />}
          title="Belum ada Tujuan Pembelajaran."
          description="Pilih capaian lain di atas untuk menelusuri indikator berikutnya."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((t) => {
            const selected = t.id === selectedId;
            const params = new URLSearchParams({
              kurikulumId,
              mapelId,
              cpId,
              tpId: t.id,
            });
            if (faseId) params.set("faseId", faseId);
            return (
              <li key={t.id}>
                <Link
                  href={`/dashboard/kurikulum?${params.toString()}`}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "group flex items-start gap-3 rounded-[var(--radius-container)] border bg-card p-4 shadow-warm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5",
                    selected
                      ? "border-line-academic-border bg-line-academic-muted/45"
                      : "border-border hover:bg-overlay-hover"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-inner)] font-mono text-sm font-bold tabular-nums",
                      selected
                        ? "bg-accent text-accent-foreground"
                        : "border border-line-academic-border bg-line-academic-muted text-line-academic-fg"
                    )}
                  >
                    {t.urutan}
                  </span>
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="text-sm leading-relaxed text-foreground">
                      {t.deskripsi}
                    </span>
                    {t.sumber ? (
                      <span className="font-mono text-xs text-muted-foreground">
                        Sumber: {t.sumber}
                      </span>
                    ) : null}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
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
