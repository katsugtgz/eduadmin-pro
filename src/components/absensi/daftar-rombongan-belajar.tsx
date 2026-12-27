import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { CardHover } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { StationNode } from "@/components/ui/transit-line";
import type { RombonganBelajar } from "@/db/schema";
import { cn } from "@/lib/utils";

export type RingkasanAbsensiRombel = {
  readonly siswaCount: number;
  readonly tercatatCount: number;
  readonly waliNama?: string;
};

/**
 * Drill-down selector for Rombongan Belajar on Absensi Harian.
 */
export function DaftarRombonganBelajarAbsensi({
  rombonganBelajar,
  selectedId,
  tanggal,
  ringkasanByRombel,
}: {
  rombonganBelajar: readonly RombonganBelajar[];
  selectedId?: string;
  tanggal?: string;
  ringkasanByRombel?: ReadonlyMap<string, RingkasanAbsensiRombel>;
}) {
  if (rombonganBelajar.length === 0) {
    return (
      <KosongDenganTautan
        pesan="Belum ada Rombongan Belajar."
        href="/dashboard/rombongan-belajar"
        labelTautan="Buat Rombongan Belajar"
      />
    );
  }

  const tanggalQuery = tanggal
    ? `&tanggal=${encodeURIComponent(tanggal)}`
    : "";

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rombonganBelajar.map((r) => {
        const selected = r.id === selectedId;
        const ringkasan = ringkasanByRombel?.get(r.id);
        const sudahDicatat = (ringkasan?.tercatatCount ?? 0) > 0;
        return (
          <CardHover
            as="li"
            key={r.id}
            aria-current={selected ? "true" : undefined}
            className={cn(
              "rounded-[var(--radius-container)] border bg-card text-card-foreground shadow-warm transition-colors",
              selected
                ? "border-line-ops ring-2 ring-line-ops/25"
                : "border-border hover:border-border-emphasized"
            )}
          >
            <Link
              href={`/dashboard/absensi?rombonganBelajarId=${encodeURIComponent(
                r.id
              )}${tanggalQuery}`}
              className="group flex min-h-14 items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex min-w-0 items-center gap-3">
                <StationNode
                  line="ops"
                  interchange={selected}
                  size="sm"
                  className={
                    !selected && !sudahDicatat
                      ? "border-muted-foreground/45"
                      : undefined
                  }
                />
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="truncate font-display text-base font-bold group-hover:text-accent">
                      {r.nama}
                    </span>
                    {ringkasan ? (
                      sudahDicatat ? (
                        <Badge variant="line-ops">
                          {ringkasan.tercatatCount}/{ringkasan.siswaCount} dicatat
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Belum Dicatat</Badge>
                      )
                    ) : null}
                  </span>
                  {ringkasan ? (
                    <>
                      <span className="font-mono text-xs font-normal text-muted-foreground">
                        {ringkasan.siswaCount} siswa aktif
                      </span>
                      {ringkasan.waliNama ? (
                        <span className="truncate font-sans text-xs font-normal text-muted-foreground">
                          Wali: {ringkasan.waliNama}
                        </span>
                      ) : null}
                    </>
                  ) : null}
                </span>
              </span>
              {selected ? (
                <Badge variant="line-ops">Terpilih</Badge>
              ) : (
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              )}
            </Link>
          </CardHover>
        );
      })}
    </ul>
  );
}
