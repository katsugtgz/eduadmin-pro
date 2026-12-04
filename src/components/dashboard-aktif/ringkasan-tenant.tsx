import Link from "next/link";
import { Settings } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { StationNode } from "@/components/ui/transit-line";

/**
 * Ringkasan status Satuan Pendidikan aktif: tombol Pengaturan Sekolah
 * (hanya untuk peran admin / kepala_sekolah / dev), kartu hitung data contoh
 * hasil kueri tenant-scoped, dan kartu status jalur lanjutan.
 */
export function RingkasanTenant({
  bolehAtur,
  jumlahCatatan,
}: {
  bolehAtur: boolean;
  jumlahCatatan: number | null;
}) {
  return (
    <>
      {bolehAtur && (
        <PageReveal delay={2}>
          <Button asChild variant="outline">
            <Link href="/dashboard/pengaturan">
              <Settings className="h-4 w-4" aria-hidden="true" />
              Pengaturan Sekolah
            </Link>
          </Button>
        </PageReveal>
      )}

      <PageReveal delay={3} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[var(--radius-container)] border border-border bg-card p-5 text-card-foreground shadow-warm">
          <div className="flex items-center gap-2">
            <StationNode line="academic" size="sm" />
            <p className="eyebrow text-muted-foreground">
              Data contoh (tenant)
            </p>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-foreground">
            {jumlahCatatan === null ? "—" : jumlahCatatan}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Jumlah catatan yang terisolasi per Satuan Pendidikan.
          </p>
        </div>

        <div className="rounded-[var(--radius-container)] border border-dashed border-border-emphasized bg-card/60 p-5">
          <div className="flex items-center gap-2">
            <StationNode line="ops" size="sm" />
            <p className="eyebrow-accent">Berikutnya</p>
          </div>
          <p className="mt-2 font-display text-base font-bold text-foreground">
            Modul tambahan
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Arsip, laporan lanjutan, dan modul operasional lainnya akan
            bertahap aktif di dalam Satuan Pendidikan ini.
          </p>
        </div>
      </PageReveal>
    </>
  );
}
