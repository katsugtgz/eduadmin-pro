"use client";

import { useSyncExternalStore } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";

import { useWorkspaceStatus } from "@/components/main-nav";
import { IndikatorOffline } from "@/components/offline/indikator-offline";
import { DaftarPerubahanTertunda } from "@/components/offline/daftar-perubahan-tertunda";
import { PageReveal } from "@/components/motion";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { listSemuaItem } from "@/lib/offline/store";

function subscribeOfflineQueue(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getPendingCountSnapshot(): number {
  return listSemuaItem().filter((i) => i.status === "menunggu").length;
}

function getPendingCountServerSnapshot(): number {
  return 0;
}

/**
 * Mode Offline (#21) — Sinkronisasi Data surface.
 */
export default function SinkronisasiPage() {
  const { user } = useAuth();
  const { roleLabel } = useWorkspaceStatus(Boolean(user));
  const pendingCount = useSyncExternalStore(
    subscribeOfflineQueue,
    getPendingCountSnapshot,
    getPendingCountServerSnapshot
  );

  return (
    <section className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="ops"
        code={STASIUN_KODE.sinkronisasi}
        stationLabel="Sinkronisasi Data"
        title="Sinkronisasi Data"
        description="Kelola draf Nilai dan Absensi yang tertunda saat Mode Offline. Sinkronkan saat tersambung kembali ke internet."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }]}
        badges={
          <>
            <IndikatorOffline />
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              Penyimpanan Lokal Aktif
            </span>
            {roleLabel ? (
              <span className="sr-only">Peran: {roleLabel}</span>
            ) : null}
          </>
        }
      />

      <PageReveal delay={2} className="flex flex-col gap-3">
        <LineHeader
          line="ops"
          title="Antrean Sinkronisasi Lokal"
          count={`${pendingCount} draf tertunda`}
        />
        <DaftarPerubahanTertunda />
      </PageReveal>
    </section>
  );
}
