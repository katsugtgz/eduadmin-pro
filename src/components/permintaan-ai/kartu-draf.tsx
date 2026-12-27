import { BadgeCheck, ChevronDown } from "lucide-react";

import { ShimmerText } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { StatusVerifikasi } from "@/db/queries/draf-ai";
import type { DrafAi } from "@/db/schema";

import type { ServerAksi } from "./form-permintaan";
import { TombolSalinDraf } from "./tombol-salin-draf";

const LABEL_VERIFIKASI: Record<StatusVerifikasi, string> = {
  menunggu: "Menunggu Verifikasi",
  disetujui: "Disetujui",
  ditolak: "Ditolak",
};

/**
 * AC#2/AC#3 Draf AI inline panel — rendered with divider separation so it never
 * nests card-within-card or uses side tab borders.
 */
export function KartuDraf({
  draf,
  bolehVerifikasi,
  action,
}: {
  draf: DrafAi;
  bolehVerifikasi: boolean;
  action: ServerAksi;
}) {
  const status = draf.statusVerifikasi as StatusVerifikasi;
  const menunggu = status === "menunggu";
  const cleanKonten = draf.konten.replace(/^\[draf ai\]\s*/i, "");

  return (
    <div className="mt-0.5 flex flex-col gap-2.5 pl-5 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="line-docs" className="font-mono text-[11px]">
            <span className="sr-only">[DRAF AI]</span>
            <span aria-hidden="true">Draf AI</span>
          </Badge>
          {menunggu ? (
            <ShimmerText className="inline-flex items-center rounded-full border border-warning/35 bg-warning-muted px-2.5 py-0.5 text-xs font-medium text-on-warning-muted">
              {LABEL_VERIFIKASI.menunggu}
            </ShimmerText>
          ) : status === "disetujui" ? (
            <Badge variant="success-muted" className="gap-1.5">
              <BadgeCheck className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Draf AI Terverifikasi</span>
              <span>Terverifikasi · Disetujui</span>
            </Badge>
          ) : (
            <Badge variant="destructive-muted">
              {LABEL_VERIFIKASI[status]}
            </Badge>
          )}
        </div>
        <TombolSalinDraf teks={cleanKonten} />
      </div>

      {/* AC#3: AI content is unmistakably marked so it is never treated as final. */}
      <div className="rounded-[var(--radius-inner)] border border-border bg-muted/50 p-3.5 text-sm leading-relaxed dark:bg-background/80">
        <span className="whitespace-pre-wrap text-foreground">
          {cleanKonten}
        </span>
      </div>

      {/* AC#2 provenance — traceable output tucked cleanly inside styled disclosure. */}
      <details className="group text-xs text-muted-foreground">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 select-none font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
          <ChevronDown
            className="size-3.5 transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
          Jejak Audit Model AI
        </summary>
        <p className="mt-1.5 font-mono text-[11px] break-all text-muted-foreground">
          Provenance: {draf.provenance}
        </p>
      </details>

      {menunggu && bolehVerifikasi ? (
        <div className="flex flex-wrap gap-2">
          <form action={action}>
            <input type="hidden" name="drafId" value={draf.id} />
            <input type="hidden" name="status" value="disetujui" />
            <Button type="submit" size="sm">
              Setujui
            </Button>
          </form>
          <form action={action}>
            <input type="hidden" name="drafId" value={draf.id} />
            <input type="hidden" name="status" value="ditolak" />
            <Button type="submit" size="sm" variant="destructive">
              Tolak
            </Button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
