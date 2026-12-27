import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import type { WaliPesertaDidik } from "@/db/schema";

import type { ServerAksi } from "./form-ubah-biodata";

export function DaftarWali({
  wali,
  bolehTulis,
  hapusAction,
}: {
  wali: readonly WaliPesertaDidik[];
  bolehTulis: boolean;
  hapusAction: ServerAksi;
}) {
  if (wali.length === 0) {
    return (
      <StationEmptyState
        title="Belum ada Wali."
        description="Belum ada Wali yang terhubung dengan Peserta Didik ini."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <div className="flex items-baseline justify-between gap-2 border-b border-border bg-muted/30 px-4 py-3 sm:px-5">
        <span className="font-display text-base font-bold tracking-tight text-foreground">
          Wali Terdaftar
        </span>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {wali.length} tercatat
        </span>
      </div>
      <ul className="divide-y divide-border">
        {wali.map((row) => (
          <li
            key={row.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-card-foreground sm:px-5 sm:py-4"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">{row.nama}</span>
              <span className="text-xs text-muted-foreground">
                Hubungan: {row.hubungan ? row.hubungan : "—"} · Telepon:{" "}
                {row.telepon ? row.telepon : "—"} · Email:{" "}
                {row.email ? row.email : "—"}
              </span>
            </div>

            {bolehTulis && (
              <form action={hapusAction}>
                <input type="hidden" name="id" value={row.id} />
                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  className="h-8 min-h-8 border-border-emphasized bg-background/50 px-2.5 text-xs font-medium text-foreground/80 [&_svg]:text-destructive/80 hover:border-destructive/60 hover:bg-destructive-muted hover:text-on-destructive-muted hover:[&_svg]:text-current focus-visible:border-destructive/60 focus-visible:bg-destructive-muted focus-visible:text-on-destructive-muted focus-visible:[&_svg]:text-current dark:[&_svg]:text-red-400/85 dark:hover:border-red-400/50 dark:hover:bg-red-500/15 dark:hover:text-red-200 dark:hover:[&_svg]:text-current dark:focus-visible:[&_svg]:text-current"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Hapus
                </Button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
