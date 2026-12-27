import { History } from "lucide-react";

import { DataTableShell, StationEmptyState } from "@/components/ui/data-table";
import type { CatatanAudit } from "@/db/schema";

const formatterWaktu = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function formatWaktu(d: Date): string {
  return `${formatterWaktu.format(d)} WIB`;
}

const LABEL_AKSI_AUDIT: Record<string, string> = {
  seed_tenant: "Inisialisasi Satuan Pendidikan",
  arsipkan_record: "Pengarsipan Rekaman",
  pulihkan_record: "Pemulihan Rekaman",
  atur_retensi: "Pembaruan Retensi Data",
};

function labelAksiAudit(aksi: string): string {
  const known = LABEL_AKSI_AUDIT[aksi];
  if (known) return known;
  const spaced = aksi.replaceAll("_", " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

const LABEL_ENTITAS_AUDIT: Record<string, string> = {
  satuan_pendidikan: "Satuan Pendidikan",
  ptk: "PTK",
  penilaian: "Penilaian",
  beban_mengajar: "Beban Mengajar",
  wali_kelas: "Wali Kelas",
};

function shortenId(raw: string): string {
  if (raw.length <= 16) return raw;
  return `${raw.slice(0, 8)}…${raw.slice(-5)}`;
}

function formatTargetAudit(target: string): string {
  const idx = target.indexOf(":");
  if (idx <= 0) return target;
  const entity = target.slice(0, idx);
  const id = target.slice(idx + 1);
  if (entity === "satuan_pendidikan") return "Satuan Pendidikan";
  const label = LABEL_ENTITAS_AUDIT[entity] ?? entity.replaceAll("_", " ");
  return `${label} (${shortenId(id)})`;
}

/**
 * Riwayat Perubahan — append-only audit log table with localized labels.
 */
export function DaftarRiwayatPerubahan({
  riwayat,
}: {
  riwayat: readonly CatatanAudit[];
}) {
  if (riwayat.length === 0) {
    return (
      <StationEmptyState
        icon={<History className="size-5" />}
        title="Belum ada riwayat perubahan."
        description="Log aktivitas pembaruan data akan tercatat secara otomatis di sini."
      />
    );
  }

  return (
    <DataTableShell label="Riwayat Perubahan">
      <thead className="sticky top-0 z-10 border-b border-border bg-muted/60 text-xs font-semibold text-muted-foreground">
        <tr>
          <th scope="col" className="px-4 py-3">
            Aksi
          </th>
          <th scope="col" className="px-4 py-3">
            Aktor &amp; Target
          </th>
          <th scope="col" className="px-4 py-3 text-right">
            Waktu
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {riwayat.map((r) => {
          const aktorLabel =
            r.aktor === "seed-dev" ? "Sistem (Inisialisasi)" : r.aktor;
          return (
            <tr
              key={r.id}
              className="align-middle transition-colors hover:bg-overlay-hover"
            >
              <td className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-sans text-xs font-semibold text-foreground">
                    {labelAksiAudit(r.aksi)}
                  </span>
                  <span className="sr-only">{r.aksi}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-xs text-muted-foreground">
                {`Aktor: ${aktorLabel}`}
                {r.target ? ` · Target: ${formatTargetAudit(r.target)}` : ""}
              </td>
              <td className="px-4 py-3 text-right font-mono text-xs text-muted-foreground tabular-nums">
                {formatWaktu(r.dibuatPada)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </DataTableShell>
  );
}
