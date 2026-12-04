import Link from "next/link";

import { Badge, type BadgeVariantProps } from "@/components/ui/badge";
import type { PesertaDidik } from "@/db/schema";

import { FormUbahStatus } from "./form-ubah-status";
import type { ServerAksi } from "./form-tambah";

/** Bahasa Indonesia month names (deterministic — no Intl ICU dependency). */
const BULAN_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

function formatTanggalLahir(value: string | Date): string {
  let d: Date;
  if (value instanceof Date) {
    d = value;
  } else {
    const parts = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    d = parts
      ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
      : new Date(value);
  }
  return `${d.getDate()} ${BULAN_ID[d.getMonth()]} ${d.getFullYear()}`;
}

function labelJenisKelamin(slug: string): string {
  return slug === "P" ? "Perempuan" : "Laki-laki";
}

function labelStatus(slug: string): string {
  switch (slug) {
    case "aktif":
      return "Aktif";
    case "pindah":
      return "Pindah";
    case "lulus":
      return "Lulus";
    case "keluar":
      return "Keluar";
    default:
      return slug;
  }
}

/** AstryX INV11 muted status badge variant for a status slug. */
function variantStatus(
  status: string
): NonNullable<BadgeVariantProps["variant"]> {
  switch (status) {
    case "aktif":
      return "success-muted";
    case "lulus":
      return "info-muted";
    case "pindah":
      return "warning-muted";
    case "keluar":
      return "destructive-muted";
    default:
      return "secondary";
  }
}

/**
 * Read-only or manageable list of Peserta Didik in the active Satuan
 * Pendidikan.
 */
export function DaftarPesertaDidik({
  peserta,
  bolehTulis,
  ubahStatusAction,
}: {
  peserta: readonly PesertaDidik[];
  bolehTulis: boolean;
  ubahStatusAction: ServerAksi;
}) {
  if (peserta.length === 0) {
    return (
      <p className="rounded-[var(--radius-container)] border border-dashed border-border-emphasized bg-card/60 p-6 text-center text-sm text-muted-foreground">
        Belum ada Peserta Didik.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[var(--radius-container)] border border-border bg-card text-card-foreground shadow-warm">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-muted/60 text-left eyebrow text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3.5 font-semibold">
              Nama
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold">
              NISN
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold">
              NIS
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold">
              Tanggal Lahir
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold">
              Jenis Kelamin
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold">
              Status
            </th>
            {bolehTulis && (
              <th scope="col" className="px-4 py-3.5 font-semibold">
                Aksi
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {peserta.map((pd) => (
            <tr
              key={pd.id}
              className="align-top transition-colors hover:bg-overlay-hover"
            >
              <td className="px-4 py-3.5 font-medium">
                <Link
                  href={`/dashboard/peserta-didik/${pd.id}`}
                  className="font-semibold text-foreground underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {pd.nama}
                </Link>
              </td>
              <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                {pd.nisn ?? "—"}
              </td>
              <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                {pd.nis ?? "—"}
              </td>
              <td className="px-4 py-3.5 text-muted-foreground">
                {formatTanggalLahir(pd.tanggalLahir)}
              </td>
              <td className="px-4 py-3.5">{labelJenisKelamin(pd.jenisKelamin)}</td>
              <td className="px-4 py-3.5">
                <Badge variant={variantStatus(pd.status)}>
                  {labelStatus(pd.status)}
                </Badge>
              </td>
              {bolehTulis && (
                <td className="px-4 py-3.5">
                  <FormUbahStatus
                    action={ubahStatusAction}
                    pesertaId={pd.id}
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
