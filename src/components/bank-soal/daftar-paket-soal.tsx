import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { Button } from "@/components/ui/button";
import { StationNode } from "@/components/ui/transit-line";
import type { MataPelajaran, PaketSoal } from "@/db/schema";

/**
 * List of Paket Soal visible in the active tenant.
 */
export function DaftarPaketSoal({
  paket,
  mapelMap,
  bolehBuat,
  baseHref,
}: {
  paket: readonly PaketSoal[];
  mapelMap: ReadonlyMap<string, MataPelajaran>;
  bolehBuat: boolean;
  baseHref: string;
}) {
  if (paket.length === 0) {
    return (
      <KosongDenganTautan
        pesan="Belum ada Paket Soal."
        href={bolehBuat ? "#form-paket-soal" : undefined}
        labelTautan={bolehBuat ? "Tambah Paket" : undefined}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <ul className="divide-y divide-border">
        {paket.map((p) => {
          const mapel = mapelMap.get(p.mataPelajaranId);
          return (
            <li
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-overlay-hover"
            >
              <div className="flex items-center gap-3">
                <StationNode line="docs" size="sm" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-sm font-bold text-foreground sm:text-base">
                    {p.nama}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {mapel ? mapel.nama : "—"}
                    {p.semester ? ` · ${p.semester}` : ""}
                  </span>
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`${baseHref}${baseHref.includes("?") ? "&" : "?"}paketId=${p.id}`}>
                  Rakit / Lihat Butir
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
