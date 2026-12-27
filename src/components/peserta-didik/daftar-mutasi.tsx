import { Badge } from "@/components/ui/badge";
import { StationEmptyState } from "@/components/ui/data-table";
import type { MutasiPesertaDidik } from "@/db/schema";

function labelArah(arah: string): string {
  return arah === "masuk" ? "Masuk" : arah === "keluar" ? "Keluar" : arah;
}

export function DaftarMutasi({
  mutasi,
}: {
  mutasi: readonly MutasiPesertaDidik[];
}) {
  if (mutasi.length === 0) {
    return (
      <StationEmptyState
        title="Belum ada Mutasi."
        description="Riwayat perpindahan masuk atau keluar akan tercatat di sini."
      />
    );
  }

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      {mutasi.map((row) => (
        <li key={row.id} className="flex flex-col gap-1.5 p-4 text-card-foreground">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={row.arah === "masuk" ? "success-muted" : "warning-muted"}>
              {labelArah(row.arah)}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              Tanggal: {row.tanggal}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 text-sm">
            {row.asalSekolah && (
              <span className="text-muted-foreground">
                Asal Sekolah: {row.asalSekolah}
              </span>
            )}
            {row.tujuanSekolah && (
              <span className="text-muted-foreground">
                Tujuan Sekolah: {row.tujuanSekolah}
              </span>
            )}
            {row.alasan && <span className="text-foreground">{row.alasan}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
