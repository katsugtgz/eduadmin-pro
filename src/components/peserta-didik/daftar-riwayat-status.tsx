import { Badge } from "@/components/ui/badge";
import { StationEmptyState } from "@/components/ui/data-table";
import { StationNode } from "@/components/ui/transit-line";
import type { RiwayatStatusPesertaDidik } from "@/db/schema";

const formatterRiwayat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function labelStatus(status: string): string {
  switch (status) {
    case "aktif":
      return "Aktif";
    case "pindah":
      return "Pindah";
    case "lulus":
      return "Lulus";
    case "keluar":
      return "Keluar";
    default:
      return status;
  }
}

function variantStatus(
  status: string
): "success-muted" | "warning-muted" | "info-muted" | "secondary" {
  switch (status) {
    case "aktif":
      return "success-muted";
    case "pindah":
      return "warning-muted";
    case "lulus":
      return "info-muted";
    default:
      return "secondary";
  }
}

function formatCatatanRiwayat(catatan: string): string {
  return catatan.replace(/\s*\(seed dev\)/gi, "").trim();
}

function formatAktorRiwayat(oleh: string): string {
  return oleh === "seed-dev" ? "Sistem (Registrasi Awal)" : oleh;
}

export function DaftarRiwayatStatus({
  riwayat,
}: {
  riwayat: readonly RiwayatStatusPesertaDidik[];
}) {
  if (riwayat.length === 0) {
    return (
      <StationEmptyState
        title="Belum ada Riwayat Status."
        description="Perubahan status keaktifan Peserta Didik dicatat otomatis secara kronologis."
      />
    );
  }

  return (
    <ol className="divide-y divide-border overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      {riwayat.map((row, idx) => (
        <li key={row.id} className="relative flex items-start gap-3 p-4 text-card-foreground">
          <div className="relative flex shrink-0 flex-col items-center pt-1">
            {idx > 0 ? (
              <span
                aria-hidden="true"
                className="absolute -top-4 bottom-1/2 w-[2px] bg-line-academic/35"
              />
            ) : null}
            {idx < riwayat.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-1/2 -bottom-4 w-[2px] bg-line-academic/35"
              />
            ) : null}
            <StationNode line="academic" size="sm" interchange={idx === 0} className="relative z-10" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={variantStatus(row.status)}>
                {labelStatus(row.status)}
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {row.dibuatPada instanceof Date
                  ? `${formatterRiwayat.format(row.dibuatPada)} WIB`
                  : row.dibuatPada}
              </span>
            </div>
            {row.catatan && (
              <span className="text-sm text-foreground">
                {formatCatatanRiwayat(row.catatan)}
              </span>
            )}
            {row.dibuatOleh && (
              <span className="font-mono text-xs text-muted-foreground">
                oleh: {formatAktorRiwayat(row.dibuatOleh)}
              </span>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
