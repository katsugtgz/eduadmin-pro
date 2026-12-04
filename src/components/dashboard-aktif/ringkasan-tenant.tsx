import Link from "next/link";
import { Settings } from "lucide-react";

import { CardHover, PageReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

/**
 * Ringkasan status Satuan Pendidikan aktif: tombol Pengaturan Sekolah
 * (hanya untuk peran admin / kepala_sekolah / dev), kartu hitung data contoh
 * hasil kueri tenant-scoped, dan kartu "Berikutnya" untuk modul lanjutan.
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
          <Button asChild variant="secondary">
            <Link href="/dashboard/pengaturan">
              <Settings className="h-4 w-4" aria-hidden="true" />
              Pengaturan Sekolah
            </Link>
          </Button>
        </PageReveal>
      )}

      <PageReveal delay={3} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CardHover className="rounded-[24px] border border-outline-variant/65 bg-surface-container-low p-6 text-on-surface shadow-warm hover:border-primary/40">
          <p className="eyebrow text-on-surface-variant">
            Data contoh (tenant)
          </p>
          <p className="mt-2 font-display text-3xl text-on-surface">
            {jumlahCatatan === null ? "—" : jumlahCatatan}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant">
            Jumlah catatan yang terisolasi per Satuan Pendidikan.
          </p>
        </CardHover>
        <div className="rounded-[24px] border border-dashed border-outline-variant bg-surface-container/60 p-6">
          <p className="eyebrow-accent">Berikutnya</p>
          <p className="mt-2 font-display text-lg text-on-surface">
            Modul tambahan
          </p>
          <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
            Arsip, laporan lanjutan, dan modul operasional lainnya akan
            bertahap aktif di dalam Satuan Pendidikan ini.
          </p>
        </div>
      </PageReveal>
    </>
  );
}
