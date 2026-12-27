"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { BadanEraport } from "@/components/cetak/badan-eraport";
import { Button } from "@/components/ui/button";
import type { DrafEraport } from "@/db/schema";

import { FormRevisi } from "./form-revisi";
import type { ServerAksi } from "./form-draf";

// Module-scope formatter — Intl.DateTimeFormat is expensive to construct.
const formatterTanggalMedium = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

/** Compact revision-history row view (append-only, newest-first). */
function RiwayatRevisi({
  revisiList,
}: {
  revisiList: readonly {
    id: string;
    alasan: string;
    dibuatPada: Date;
    dibuatOleh: string | null;
  }[];
}) {
  if (revisiList.length === 0) return null;
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border bg-muted/30 p-3">
      <span className="eyebrow text-muted-foreground">
        Riwayat Revisi
      </span>
      <ul className="flex flex-col gap-1.5">
        {revisiList.map((r) => (
          <li key={r.id} className="flex flex-col gap-0.5 text-xs">
            <span className="font-medium text-foreground">Alasan Revisi: {r.alasan}</span>
            <span className="font-mono text-[0.7rem] text-muted-foreground">
              {formatterTanggalMedium.format(r.dibuatPada)}
              {r.dibuatOleh ? ` · ${r.dibuatOleh}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Expandable detail for a Draf E-Raport. Shows the konten JSON snapshot, the
 * optional Draf AI link, and — when `bolehRevisi` — the {@linkcode FormRevisi}
 * (posts `id` + `alasan` + optional `kontenPerubahan`). Revision history is
 * always visible (append-only, newest-first). The expand toggle is client-side
 * state; the actions re-check server-side (identity doc §12).
 */
export function DetailEraport({
  eraport,
  revisiList,
  bolehRevisi,
  revisiAction,
  metaSlot,
  extraActions,
  expandedActions,
  reviewCtaLabel,
}: {
  eraport: DrafEraport;
  revisiList: readonly {
    id: string;
    alasan: string;
    dibuatPada: Date;
    dibuatOleh: string | null;
  }[];
  bolehRevisi: boolean;
  revisiAction: ServerAksi;
  metaSlot?: React.ReactNode;
  extraActions?: React.ReactNode;
  expandedActions?: React.ReactNode;
  reviewCtaLabel?: string;
}) {
  const [terbuka, setTerbuka] = useState(false);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        {metaSlot ? <div className="min-w-0">{metaSlot}</div> : null}
        <div className="flex flex-wrap items-center gap-2">
          {extraActions}
          {!terbuka && reviewCtaLabel ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setTerbuka(true)}
              className="min-w-[7.5rem] justify-center border-warning/45 bg-warning-muted/60 text-xs font-semibold text-on-warning-muted hover:bg-warning-muted md:h-8 md:min-h-8"
            >
              {reviewCtaLabel}
            </Button>
          ) : null}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-w-[7.5rem] justify-center text-xs md:h-8 md:min-h-8"
            aria-expanded={terbuka}
            onClick={() => setTerbuka((v) => !v)}
          >
            {terbuka ? (
              <ChevronUp className="size-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="size-3.5" aria-hidden="true" />
            )}
            {terbuka ? "Sembunyikan Detail" : "Lihat Detail"}
          </Button>
        </div>
      </div>

      {terbuka ? (
        <div className="flex flex-col gap-4 rounded-[var(--radius-element)] border border-border bg-background p-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Konten
            </span>
            <BadanEraport konten={eraport.konten} varian="layar" />
          </div>

          {eraport.drafAiId ? (
            <p className="font-mono text-xs text-muted-foreground">
              Tautan Draf AI: {eraport.drafAiId}
            </p>
          ) : null}

          <RiwayatRevisi revisiList={revisiList} />
          {expandedActions}

          {bolehRevisi ? (
            <FormRevisi eraportId={eraport.id} action={revisiAction} />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
