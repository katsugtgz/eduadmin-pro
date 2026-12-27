import { Archive, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DataTableShell,
  TableColumns,
  type TableColumn,
} from "@/components/ui/data-table";
import type { BarisArsip, TabelArsip } from "@/db/queries/arsip";
import { labelTabelArsip } from "@/db/queries/arsip";

import type { ServerAksi } from "./form-retensi";

const formatterWaktu = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

/** Format a Date as a readable Bahasa WIB timestamp. */
function formatWaktu(d: Date): string {
  return formatterWaktu.format(d);
}

/**
 * Arsip Data table — archived records with recovery action.
 */
export function DaftarArsip({
  baris,
  bolehKelola,
  pulihkanAction,
}: {
  baris: readonly BarisArsip[];
  bolehKelola: boolean;
  pulihkanAction: ServerAksi;
}) {
  if (baris.length === 0) {
    return (
      <div className="flex items-center gap-3.5 rounded-[var(--radius-container)] border border-dashed border-border-emphasized bg-card/75 px-4 py-3 text-left shadow-warm dark:border-white/25">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-border bg-background text-muted-foreground"
        >
          <Archive className="size-4" />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
          <p className="font-display text-sm font-bold text-foreground">
            Belum ada arsip.
          </p>
          <p className="text-xs text-muted-foreground">
            Rekaman yang dinonaktifkan atau dipindahkan ke gudang data akan muncul di sini.
          </p>
        </div>
      </div>
    );
  }

  const columns: TableColumn[] = [
    { label: "Rekaman" },
    { label: "Kategori" },
    { label: "Waktu & Pelaku" },
    ...(bolehKelola ? [{ label: "Aksi", className: "text-right" }] : []),
  ];

  return (
    <DataTableShell label="Arsip Data">
      <TableColumns columns={columns} />
      <tbody className="divide-y divide-border">
        {baris.map((b) => (
          <tr
            key={`${b.tabel}:${b.id}`}
            className="align-middle transition-colors hover:bg-overlay-hover"
          >
            <td className="px-4 py-3.5 font-semibold text-foreground">
              {b.label}
            </td>
            <td className="px-4 py-3.5">
              <Badge variant="secondary">
                {labelTabelArsip(b.tabel as TabelArsip)}
              </Badge>
            </td>
            <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
              Diarsipkan: {formatWaktu(b.arsipPada)}
              {b.arsipOleh ? ` oleh ${b.arsipOleh}` : ""}
            </td>
            {bolehKelola ? (
              <td className="px-4 py-3.5 text-right">
                <form action={pulihkanAction} className="inline-block">
                  <input type="hidden" name="tabel" value={b.tabel} />
                  <input type="hidden" name="id" value={b.id} />
                  <Button type="submit" variant="outline" size="sm">
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Pulihkan
                  </Button>
                </form>
              </td>
            ) : null}
          </tr>
        ))}
      </tbody>
    </DataTableShell>
  );
}
