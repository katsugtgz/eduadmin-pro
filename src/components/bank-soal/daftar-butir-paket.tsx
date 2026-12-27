import { ListChecks, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationEmptyState } from "@/components/ui/data-table";
import type { JenisButirSoal } from "@/db/queries/bank-soal";
import type { ButirSoal, PaketSoalButir } from "@/db/schema";

import type { ServerAksi } from "./form-butir-soal";
import { LABEL_JENIS_BUTIR } from "./jenis-butir";

/**
 * Ordered list of Butir Soal in a Paket.
 */
export function DaftarButirPaket({
  paketSoalId,
  members,
  butirMap,
  bolehUbah,
  hapusAction,
}: {
  paketSoalId: string;
  members: readonly PaketSoalButir[];
  butirMap: ReadonlyMap<string, ButirSoal>;
  bolehUbah: boolean;
  hapusAction: ServerAksi;
}) {
  if (members.length === 0) {
    return (
      <StationEmptyState
        icon={<ListChecks className="size-5" />}
        title="Belum ada Butir Soal dalam Paket ini."
        description="Pilih soal aktif dari formulir di atas untuk disusun berurutan."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <ol className="divide-y divide-border">
        {members.map((m) => {
          const butir = butirMap.get(m.butirSoalId);
          const jenis = butir?.jenis as JenisButirSoal | undefined;
          return (
            <li
              key={m.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-inner)] border border-line-docs-border bg-line-docs-muted font-mono text-xs font-bold text-line-docs-fg tabular-nums">
                  {m.urutan}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">
                    {butir ? butir.pertanyaan : "(Butir hilang)"}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {jenis ? LABEL_JENIS_BUTIR[jenis] : ""}
                    {butir ? ` · Kunci: ${butir.kunciJawaban}` : ""}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  Bobot: {m.bobot}
                </span>
                {bolehUbah ? (
                  <form action={hapusAction}>
                    <input type="hidden" name="paketSoalId" value={paketSoalId} />
                    <input
                      type="hidden"
                      name="butirSoalId"
                      value={m.butirSoalId}
                    />
                    <Button type="submit" size="sm" variant="outline">
                      <Trash2 className="size-4" aria-hidden="true" />
                      Hapus dari Paket
                    </Button>
                  </form>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
