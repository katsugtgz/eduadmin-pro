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

function variantStatus(status: string): NonNullable<BadgeVariantProps["variant"]> {
  switch (status) {
    case "aktif":
      return "success";
    case "lulus":
      return "accent";
    case "pindah":
      return "warning";
    case "keluar":
      return "destructive";
    default:
      return "secondary";
  }
}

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
      <p className="rounded-[24px] border border-dashed border-outline-variant bg-surface-container-low/70 p-8 text-center text-sm text-on-surface-variant">
        Belum ada Peserta Didik.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[24px] border border-outline-variant/65 bg-surface-elevated text-on-surface shadow-warm">
      <table className="w-full text-sm">
        <thead className="border-b border-outline-variant/65 bg-surface-container-low text-left text-xs uppercase tracking-wide text-on-surface-variant">
          <tr>
            <th scope="col" className="px-4 py-3.5 font-semibold">Nama</th>
            <th scope="col" className="px-4 py-3.5 font-semibold">NISN</th>
            <th scope="col" className="px-4 py-3.5 font-semibold">NIS</th>
            <th scope="col" className="px-4 py-3.5 font-semibold">Tanggal Lahir</th>
            <th scope="col" className="px-4 py-3.5 font-semibold">Jenis Kelamin</th>
            <th scope="col" className="px-4 py-3.5 font-semibold">Status</th>
            {bolehTulis && (
              <th scope="col" className="px-4 py-3.5 font-semibold">Aksi</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/50">
          {peserta.map((pd) => (
            <tr
              key={pd.id}
              className="align-top transition-colors hover:bg-surface-container-low/60"
            >
              <td className="px-4 py-3.5 font-semibold">
                <Link
                  href={`/dashboard/peserta-didik/${pd.id}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {pd.nama}
                </Link>
              </td>
              <td className="px-4 py-3.5 font-mono text-xs text-on-surface-variant">
                {pd.nisn ?? "—"}
              </td>
              <td className="px-4 py-3.5 font-mono text-xs text-on-surface-variant">
                {pd.nis ?? "—"}
              </td>
              <td className="px-4 py-3.5 text-on-surface-variant">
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
