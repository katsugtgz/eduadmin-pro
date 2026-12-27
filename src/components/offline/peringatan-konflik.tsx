"use client";

import { AlertTriangle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ItemSinkronisasi } from "@/lib/offline/types";

/**
 * Mode Offline (#21) — conflict card (AC#4).
 */
export function PeringatanKonflik({
  item,
  onBuang,
}: {
  item: ItemSinkronisasi;
  onBuang: () => void;
}) {
  const label =
    "penilaianId" in item.draft
      ? `Nilai — Penilaian ${item.draft.penilaianId.slice(0, 8)}…`
      : `Absensi ${item.draft.tanggal}`;

  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-[var(--radius-container)] border border-destructive/30 bg-destructive-muted p-4 text-on-destructive-muted shadow-warm sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-destructive/25 bg-card text-on-destructive-muted"
        >
          <AlertTriangle className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-base tracking-tight text-on-destructive-muted">
            Konflik Sinkronisasi
          </h3>
          <p className="font-mono text-xs font-medium text-on-destructive-muted/85">{label}</p>
          <p className="text-sm text-foreground">
            {item.error ?? "Terjadi konflik — data server lebih baru."}
          </p>
          <p className="text-xs text-muted-foreground">
            Data server lebih baru dari draf lokal Anda. Buang draf lokal dan
            ulangi perubahan terhadap data terkini.
          </p>
        </div>
      </div>
      <div className="flex justify-end">
        <Button type="button" variant="outline" size="sm" onClick={onBuang}>
          <Trash2 className="size-3.5" aria-hidden="true" />
          Buang draft lokal
        </Button>
      </div>
    </div>
  );
}
