"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, RefreshCw } from "lucide-react";

import { ShimmerText } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { hapusDraft, listSemuaItem } from "@/lib/offline/store";
import { syncSekarang } from "@/lib/offline/sync";
import type {
  HasilSinkronisasi,
  ItemSinkronisasi,
  TipeDraft,
} from "@/lib/offline/types";

import { PeringatanKonflik } from "./peringatan-konflik";

function ringkasanDraft(item: ItemSinkronisasi): string {
  if ("penilaianId" in item.draft) {
    return `Nilai — Penilaian ${item.draft.penilaianId.slice(0, 8)}… (Peserta Didik ${item.draft.pesertaDidikId.slice(0, 8)}…)`;
  }
  return `Absensi ${item.draft.tanggal} — Peserta Didik ${item.draft.pesertaDidikId.slice(0, 8)}…`;
}

function LencanaStatus({
  status,
}: {
  status: ItemSinkronisasi["status"];
}) {
  if (status === "menunggu") {
    return (
      <Badge variant="warning-muted">
        <Clock className="size-3" aria-hidden="true" />
        Menunggu
      </Badge>
    );
  }
  if (status === "tersinkron") {
    return (
      <Badge variant="success-muted">
        <CheckCircle2 className="size-3" aria-hidden="true" />
        Tersinkron
      </Badge>
    );
  }
  return (
    <Badge variant="destructive-muted">
      <AlertTriangle className="size-3" aria-hidden="true" />
      Konflik
    </Badge>
  );
}

const formatterWaktuCek = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

function RingkasanAntreanKpi({
  menungguCount,
  konflikCount,
  totalCount,
  terakhirDicek,
}: {
  menungguCount: number;
  konflikCount: number;
  totalCount: number;
  terakhirDicek: string | null;
}) {
  const dotClass =
    totalCount === 0
      ? "size-2.5 shrink-0 rounded-full bg-success"
      : konflikCount > 0
        ? "size-2.5 shrink-0 rounded-full bg-destructive"
        : "size-2.5 shrink-0 rounded-full bg-warning";
  const statusLabel =
    totalCount === 0
      ? "Tersinkron"
      : konflikCount > 0
        ? "Perlu Tinjau"
        : "Siap Kirim";

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      <div className="flex flex-col justify-between gap-0.5 rounded-[var(--radius-element)] border border-border bg-muted/45 px-3 py-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
          Draf Lokal
        </span>
        <span className="flex min-h-8 items-center font-mono text-xl font-bold text-foreground tabular-nums sm:text-2xl">
          {menungguCount}
        </span>
        <span className="text-xs text-muted-foreground">
          {menungguCount > 0 ? "Siap disinkronkan" : "Tidak ada draf tertunda"}
        </span>
      </div>
      <div className="flex flex-col justify-between gap-0.5 rounded-[var(--radius-element)] border border-border bg-muted/45 px-3 py-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
          Konflik
        </span>
        <span className="flex min-h-8 items-center font-mono text-xl font-bold text-foreground tabular-nums sm:text-2xl">
          {konflikCount}
        </span>
        <span className="text-xs text-muted-foreground">
          {konflikCount > 0 ? "Perlu tinjauan versi" : "Tidak ada konflik"}
        </span>
      </div>
      <div className="col-span-2 flex flex-col justify-between gap-0.5 rounded-[var(--radius-element)] border border-border bg-muted/45 px-3 py-2 sm:col-span-1">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
          Status Antrean
        </span>
        <span className="inline-flex min-h-8 items-center gap-1.5 font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
          <span aria-hidden="true" className={dotClass} />
          {statusLabel}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {terakhirDicek ? (
            <>
              Terakhir dicek{" "}
              <span className="font-mono">{`${terakhirDicek} WIB`}</span>
            </>
          ) : (
            "Belum dicek"
          )}
        </span>
      </div>
    </div>
  );
}

/**
 * Mode Offline (#21) — Perubahan Tertunda surface.
 */
export function DaftarPerubahanTertunda() {
  const [items, setItems] = useState<ItemSinkronisasi[]>([]);
  const [sedangSinkron, setSedangSinkron] = useState(false);
  const [hasil, setHasil] = useState<HasilSinkronisasi | null>(null);
  const [online, setOnline] = useState<boolean>(true);
  const [terakhirDicek, setTerakhirDicek] = useState<string | null>(null);

  const refresh = useCallback(() => {
    setItems(listSemuaItem());
    setTerakhirDicek(formatterWaktuCek.format(new Date()).replace(":", "."));
  }, []);

  useEffect(() => {
    refresh();
    const updateOnline = () => setOnline(navigator.onLine);
    const handleOnline = () => {
      updateOnline();
      refresh();
    };
    updateOnline();
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, [refresh]);

  const handleSync = useCallback(async () => {
    setSedangSinkron(true);
    try {
      const h = await syncSekarang();
      setHasil(h);
      refresh();
    } finally {
      setSedangSinkron(false);
    }
  }, [refresh]);

  const handleBuangKonflik = useCallback(
    (tipe: TipeDraft, id: string) => {
      hapusDraft(tipe, id);
      refresh();
    },
    [refresh]
  );

  const menunggu = items.filter((i) => i.status === "menunggu");
  const konflik = items.filter((i) => i.status === "konflik");

  return (
    <StationPanel as="section" className="flex flex-col gap-3.5 p-3.5 sm:gap-4 sm:p-5">
      <header className="flex flex-col gap-2.5 border-b border-border pb-3 sm:flex-row sm:items-center sm:justify-between sm:pb-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-lg tracking-tight text-foreground sm:text-xl">
            Perubahan Tertunda
          </h2>
          <p className="text-sm text-muted-foreground">
            {items.length === 0
              ? online
                ? "Koneksi aktif — antrean penyimpanan lokal siap digunakan."
                : "Sedang offline — perubahan baru akan disimpan di antrean lokal."
              : `Data lokal belum disinkronkan${!online ? " — sedang offline" : " — siap dikirim ke server"}.`}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={refresh}
              disabled={sedangSinkron}
            >
              Periksa Ulang
            </Button>
            <Button
              type="button"
              variant={items.length === 0 || !online ? "outline" : "default"}
              onClick={handleSync}
              disabled={sedangSinkron || !online || items.length === 0}
            >
              <RefreshCw
                className={sedangSinkron ? "animate-spin" : ""}
                aria-hidden="true"
              />
              Sinkronkan Sekarang
            </Button>
          </div>
          {sedangSinkron && (
            <ShimmerText className="text-xs">
              Memproses sinkronisasi...
            </ShimmerText>
          )}
        </div>
      </header>

      <RingkasanAntreanKpi
        menungguCount={menunggu.length}
        konflikCount={konflik.length}
        totalCount={items.length}
        terakhirDicek={terakhirDicek}
      />

      {hasil && (
        <p
          role="status"
          className="inline-flex items-center gap-2 rounded-[var(--radius-element)] border border-success/30 bg-success-muted px-3.5 py-2.5 text-xs font-medium text-on-success-muted"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          Sinkronisasi selesai — {hasil.berhasil} berhasil, {hasil.konflik}{" "}
          konflik, {hasil.gagal} gagal.
        </p>
      )}

      {items.length === 0 ? (
        <StationEmptyState
          icon={<CheckCircle2 className="size-5" />}
          title="Antrean Bersih"
          description="Belum ada perubahan tertunda. Semua draf lokal sudah tersinkron."
          className="px-4 py-5 sm:px-6 sm:py-6"
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/dashboard/absensi"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line-ops-border bg-line-ops-muted px-3 py-1 text-xs text-line-ops-fg transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-110"
              >
                <span className="font-mono font-semibold">OP-02</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className="font-sans font-semibold">Absensi Harian</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/dashboard/penilaian"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line-docs-border bg-line-docs-muted px-3 py-1 text-xs text-line-docs-fg transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-110"
              >
                <span className="font-mono font-semibold">DK-01</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className="font-sans font-semibold">Penilaian</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          }
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {menunggu.map((item) => (
            <li
              key={item.draft.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-container)] border border-border bg-background/70 px-4 py-3.5 text-card-foreground"
            >
              <span className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                <Clock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                {ringkasanDraft(item)}
              </span>
              <LencanaStatus status={item.status} />
            </li>
          ))}

          {konflik.map((item) => (
            <li key={item.draft.id}>
              <PeringatanKonflik
                item={item}
                onBuang={() =>
                  handleBuangKonflik(
                    "penilaianId" in item.draft ? "nilai" : "absensi",
                    item.draft.id
                  )
                }
              />
            </li>
          ))}
        </ul>
      )}
    </StationPanel>
  );
}
