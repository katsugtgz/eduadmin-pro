import { CalendarDays, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import { StationNode } from "@/components/ui/transit-line";
import type { TahunAjaran } from "@/db/schema";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-tahun-ajaran-baru";

/**
 * Read-only or manageable Swiss Station list of Tahun Ajaran in the active
 * Satuan Pendidikan.
 */
export function DaftarTahunAjaran({
  tahunAjaran,
  bolehKelola,
  action,
}: {
  tahunAjaran: readonly TahunAjaran[];
  bolehKelola: boolean;
  action: ServerAksi;
}) {
  if (tahunAjaran.length === 0) {
    return (
      <StationEmptyState
        icon={<CalendarDays className="size-5" />}
        title="Belum ada Tahun Ajaran."
        description="Tambahkan tahun ajaran baru melalui formulir di atas untuk mulai menjadwalkan rombel dan penilaian."
      />
    );
  }

  const sorted = [...tahunAjaran].sort(
    (a, b) => Number(b.aktif) - Number(a.aktif)
  );

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <ul className="divide-y divide-border">
        {sorted.map((ta, idx) => {
          const aktif = ta.aktif;
          return (
            <li
              key={ta.id}
              className={cn(
                "flex min-h-16 flex-wrap items-center justify-between gap-4 px-5 py-3.5 transition-colors sm:px-6",
                aktif ? "bg-line-academic-muted/40" : "hover:bg-overlay-hover"
              )}
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <StationNode
                  line="academic"
                  size="md"
                  interchange={aktif}
                  className={aktif ? undefined : "border-muted-foreground/45"}
                />
                <span className="font-mono text-lg font-bold tracking-tight text-foreground tabular-nums">
                  {ta.nama}
                </span>
                {aktif ? (
                  <Badge variant="success-muted">
                    <Check className="size-3" aria-hidden="true" />
                    Sedang Aktif
                  </Badge>
                ) : null}
              </div>

              {aktif ? (
                <span className="inline-flex h-9 items-center font-mono text-xs text-muted-foreground">
                  Periode Berjalan
                </span>
              ) : bolehKelola ? (
                <form action={action}>
                  <input type="hidden" name="id" value={ta.id} />
                  <Button type="submit" size="sm" variant="outline">
                    Aktifkan
                  </Button>
                </form>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
