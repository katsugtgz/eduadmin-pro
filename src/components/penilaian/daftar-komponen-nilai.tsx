import Link from "next/link";
import { ArrowRight, Layers, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import { StationNode } from "@/components/ui/transit-line";
import type { KomponenNilai } from "@/db/schema";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-komponen-nilai";

/**
 * Read-only or manageable list of Komponen Nilai for one Beban Mengajar.
 */
export function DaftarKomponenNilai({
  komponen,
  bolehTulis,
  selectedId,
  bebanId,
  hapusAction,
}: {
  komponen: readonly KomponenNilai[];
  bolehTulis: boolean;
  selectedId?: string;
  bebanId: string;
  hapusAction: ServerAksi;
}) {
  if (komponen.length === 0) {
    return (
      <StationEmptyState
        icon={<Layers className="size-5" />}
        title="Belum ada Komponen Nilai."
        description="Tambahkan struktur bobot seperti UTS, UAS, atau Tugas untuk mulai menilai."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <ul className="divide-y divide-border">
        {komponen.map((k) => {
          const selected = k.id === selectedId;
          return (
            <li
              key={k.id}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors",
                selected
                  ? "bg-line-docs-muted/45"
                  : "hover:bg-overlay-hover"
              )}
            >
              <Link
                href={`/dashboard/penilaian?bebanId=${encodeURIComponent(bebanId)}&komponenId=${encodeURIComponent(k.id)}`}
                className="group flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-inner)]"
              >
                <StationNode line="docs" size="sm" interchange={selected} />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-display text-sm font-bold text-foreground group-hover:text-accent sm:text-base">
                    {k.nama}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    Bobot: {k.bobot}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-1 size-4 shrink-0 text-muted-foreground opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </Link>

              {bolehTulis && (
                <form action={hapusAction}>
                  <input type="hidden" name="id" value={k.id} />
                  <Button type="submit" variant="destructive" size="sm">
                    <Trash2 className="size-4" aria-hidden="true" />
                    Hapus
                  </Button>
                </form>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
