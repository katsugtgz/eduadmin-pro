import Link from "next/link";

import { PageReveal } from "@/components/motion";
import { HeaderPenilaian } from "@/components/penilaian/header-penilaian";

/**
 * Empty-state Manajemen Penilaian saat belum ada Tahun Ajaran Aktif atau
 * Semester Aktif. Menampilkan header modul Penilaian dan ajakan
 * mengaktifkan Tahun Ajaran sebelum pekerjaan grading dapat dimulai.
 *
 * Tidak ada data tenant yang dimuat ketika kondisi ini terjadi (identity doc
 * §12 — PembatasanAkses sudah ditangani di parent; di sini hanya masalah
 * periode belum disiapkan).
 */
export function KosongTahunAjaran({
  orgName,
  roleSlug,
}: {
  orgName: string;
  roleSlug: string;
}) {
  return (
    <div className="flex flex-col gap-8">
      <HeaderPenilaian orgName={orgName} roleSlug={roleSlug} />
      <PageReveal delay={2}>
        <p className="rounded-[var(--radius-container)] border border-dashed border-accent/30 bg-accent/[0.03] p-6 text-center text-sm text-muted-foreground">
          Aktifkan Tahun Ajaran terlebih dahulu.{" "}
          <Link
            href="/dashboard/tahun-ajaran"
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            Buka Pengaturan Tahun Ajaran
          </Link>
        </p>
      </PageReveal>
    </div>
  );
}
