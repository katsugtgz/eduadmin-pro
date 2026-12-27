import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { CardHover } from "@/components/motion";
import type { RombonganBelajar } from "@/db/schema";

export function DaftarRombonganBelajar({
  rombel,
  bolehBuat: _bolehBuat,
  tingkatNames,
  ringkasanByRombel,
}: {
  rombel: readonly RombonganBelajar[];
  bolehBuat: boolean;
  tingkatNames?: Readonly<Record<string, string>>;
  ringkasanByRombel?: Readonly<
    Record<string, { readonly siswaCount: number; readonly waliNama?: string | null }>
  >;
}) {
  if (rombel.length === 0) {
    return (
      <KosongDenganTautan
        pesan="Belum ada Rombongan Belajar."
        href={_bolehBuat ? "#form-rombongan-belajar" : "/dashboard/akses"}
        labelTautan={_bolehBuat ? "Buat Rombongan Belajar" : "Buka Akses"}
      />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rombel.map((r) => {
        const tingkatLabel = tingkatNames?.[r.tingkatId];
        const meta = ringkasanByRombel?.[r.id];
        return (
          <CardHover
            as="li"
            key={r.id}
            className="rounded-[var(--radius-container)] border border-border bg-card shadow-warm transition-colors hover:border-border-emphasized"
          >
            <Link
              href={`/dashboard/absensi?rombonganBelajarId=${encodeURIComponent(r.id)}`}
              className="group flex items-center justify-between gap-3 px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden="true"
                  data-monogram={r.nama}
                  className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-line-academic-border/70 bg-line-academic-muted font-mono text-xs font-bold text-line-academic-fg tabular-nums before:content-[attr(data-monogram)]"
                />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate font-display text-base font-bold text-foreground group-hover:text-accent">
                    <span className="sr-only">{r.nama}</span>
                    <span aria-hidden="true">Kelas {r.nama}</span>
                  </span>
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    {tingkatLabel ?? "Kelas"}{" "}
                    {meta ? `· ${meta.siswaCount} siswa` : "· Rombel Aktif"}
                  </span>
                  {meta?.waliNama ? (
                    <span className="text-xs leading-snug text-muted-foreground">
                      Wali: {meta.waliNama}
                    </span>
                  ) : null}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
              />
            </Link>
          </CardHover>
        );
      })}
    </ul>
  );
}
