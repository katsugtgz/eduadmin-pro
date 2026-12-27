import Link from "next/link";
import { ArrowRight, ClipboardList, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import { StationNode } from "@/components/ui/transit-line";
import type { Penilaian } from "@/db/schema";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-komponen-nilai";

/**
 * Read-only or manageable list of Penilaian within one Komponen Nilai.
 */
export function DaftarPenilaian({
  penilaian,
  bolehTulis,
  selectedId,
  bebanId,
  komponenId,
  hapusAction,
}: {
  penilaian: readonly Penilaian[];
  bolehTulis: boolean;
  selectedId?: string;
  bebanId: string;
  komponenId: string;
  hapusAction: ServerAksi;
}) {
  if (penilaian.length === 0) {
    return (
      <StationEmptyState
        icon={<ClipboardList className="size-5" />}
        title="Belum ada Penilaian."
        description="Buat daftar tugas atau ujian pada formulir di atas untuk mulai mengisi angka nilai."
      />
    );
  }

  const baseHref = `/dashboard/penilaian?bebanId=${encodeURIComponent(bebanId)}&komponenId=${encodeURIComponent(komponenId)}`;

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <ul className="divide-y divide-border">
        {penilaian.map((p) => {
          const selected = p.id === selectedId;
          return (
            <li
              key={p.id}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors",
                selected
                  ? "bg-line-docs-muted/45"
                  : "hover:bg-overlay-hover"
              )}
            >
              <Link
                href={`${baseHref}&penilaianId=${encodeURIComponent(p.id)}`}
                className="group flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-inner)]"
              >
                <StationNode line="docs" size="sm" interchange={selected} />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-display text-sm font-bold text-foreground group-hover:text-accent sm:text-base">
                    {p.nama}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    Tanggal: {p.tanggal}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-1 size-4 shrink-0 text-muted-foreground opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </Link>

              {bolehTulis && (
                <form action={hapusAction}>
                  <input type="hidden" name="id" value={p.id} />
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
