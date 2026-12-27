import Link from "next/link";
import { ArrowRight, BookOpenCheck, Quote } from "lucide-react";

import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import type { CapaianPembelajaran } from "@/db/schema";
import { cn } from "@/lib/utils";

/**
 * Level 3 of the Kurikulum drill-down: Capaian Pembelajaran.
 */
export function DaftarCapaianPembelajaran({
  items,
  selectedId,
  kurikulumId,
  mapelId,
  faseId,
}: {
  items: readonly CapaianPembelajaran[];
  selectedId?: string;
  kurikulumId: string;
  mapelId: string;
  faseId?: string;
}) {
  return (
    <section className="flex flex-col gap-4">
      <LineHeader
        line="academic"
        title="Capaian Pembelajaran"
        count={`${items.length} capaian`}
      />
      {items.length === 0 ? (
        <StationEmptyState
          icon={<BookOpenCheck className="size-5" />}
          title="Belum ada Capaian Pembelajaran."
          description="Pilih jenjang atau bidang studi lain di atas."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((c) => {
            const selected = c.id === selectedId;
            const params = new URLSearchParams({
              kurikulumId,
              mapelId,
              cpId: c.id,
            });
            if (faseId) params.set("faseId", faseId);
            return (
              <li key={c.id}>
                <Link
                  href={`/dashboard/kurikulum?${params.toString()}`}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "group flex flex-col gap-3 rounded-[var(--radius-container)] border bg-card p-5 shadow-warm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-line-academic-border bg-line-academic-muted/45"
                      : "border-border hover:bg-overlay-hover"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex flex-wrap items-center gap-2.5">
                      <StationNode line="academic" size="sm" interchange={selected} />
                      {c.kode ? (
                        <span className="rounded-[var(--radius-inner)] border border-line-academic-border bg-line-academic-muted px-2 py-0.5 font-mono text-xs font-semibold text-line-academic-fg">
                          {c.kode}
                        </span>
                      ) : null}
                      {c.elemen ? (
                        <span className="font-display text-sm font-bold text-foreground">
                          {c.elemen}
                        </span>
                      ) : null}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </div>
                  <p className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                    <Quote
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span className="text-pretty">{c.deskripsi}</span>
                  </p>
                  {c.sumber ? (
                    <span className="font-mono text-xs text-muted-foreground">
                      Sumber: {c.sumber}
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
