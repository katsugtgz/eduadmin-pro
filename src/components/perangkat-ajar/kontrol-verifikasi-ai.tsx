import { AlertTriangle, Check, X } from "lucide-react";

import { ShimmerText } from "@/components/motion";
import { Button } from "@/components/ui/button";
import type { StatusDokumenAi } from "@/db/queries/perangkat-ajar";

import type { ServerAksi } from "./form-perangkat-ajar";

const LABEL_STATUS: Record<NonNullable<StatusDokumenAi>, string> = {
  menunggu: "Menunggu Verifikasi",
  disetujui: "Disetujui",
  ditolak: "Ditolak",
};

const BADGE_STATUS: Record<NonNullable<StatusDokumenAi>, string> = {
  menunggu: "bg-warning-muted text-on-warning-muted border border-warning/35",
  disetujui: "bg-success-muted text-on-success-muted border border-success/35",
  ditolak: "bg-destructive-muted text-on-destructive-muted border border-destructive/35",
};

/**
 * Kontrol Verifikasi AI — AC#3 verification gate inline strip.
 */
export function KontrolVerifikasiAi({
  statusDokumenAi,
  bolehUbah,
  perangkatAjarId,
  action,
}: {
  statusDokumenAi: StatusDokumenAi | null;
  bolehUbah: boolean;
  perangkatAjarId: string;
  action: ServerAksi;
}) {
  if (statusDokumenAi === null) return null;

  return (
    <div className="flex flex-col gap-2.5 border-t border-border pt-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Dokumen AI Belum Diverifikasi
        </span>
        {statusDokumenAi === "menunggu" ? (
          <ShimmerText
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE_STATUS.menunggu}`}
          >
            {LABEL_STATUS.menunggu}
          </ShimmerText>
        ) : (
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE_STATUS[statusDokumenAi]}`}
          >
            {LABEL_STATUS[statusDokumenAi]}
          </span>
        )}
      </div>

      {statusDokumenAi === "menunggu" ? (
        <>
          <p className="flex items-start gap-1.5 text-xs text-warning-text">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning-text" aria-hidden="true" />
            Konten AI belum diverifikasi tidak dapat digunakan sebagai dokumen
            resmi.
          </p>
          {bolehUbah ? (
            <div className="flex flex-wrap gap-2">
              <form action={action}>
                <input type="hidden" name="id" value={perangkatAjarId} />
                <input type="hidden" name="keputusan" value="disetujui" />
                <Button type="submit" size="sm" variant="outline">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Disetujui
                </Button>
              </form>
              <form action={action}>
                <input type="hidden" name="id" value={perangkatAjarId} />
                <input type="hidden" name="keputusan" value="ditolak" />
                <Button type="submit" size="sm" variant="outline">
                  <X className="h-4 w-4" aria-hidden="true" />
                  Ditolak
                </Button>
              </form>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
