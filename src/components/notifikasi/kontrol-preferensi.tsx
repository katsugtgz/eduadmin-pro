"use client";

import type { ServerAksi } from "@/components/akses/form-ptk-baru";
import { StationPanel } from "@/components/ui/data-table";
import { TIPE_NOTIFIKASI, type TipeNotifikasi } from "@/db/queries/notifikasi";
import type { PreferensiNotifikasi } from "@/db/schema";

function labelTipe(tipe: TipeNotifikasi): string {
  switch (tipe) {
    case "tugas_nilai":
      return "Tugas Nilai";
    case "tugas_absensi":
      return "Tugas Absensi";
    case "tugas_eraport":
      return "Tugas E-Raport";
    case "umum":
      return "Umum";
  }
}

/**
 * Kontrol Preferensi Notifikasi — self-service per-tipe toggles with automatic save on change.
 */
export function KontrolPreferensi({
  preferensi,
  aturPreferensiAction,
}: {
  preferensi: readonly PreferensiNotifikasi[];
  aturPreferensiAction: ServerAksi;
}) {
  const prefByTipe = new Map(preferensi.map((p) => [p.tipe, p.aktif]));

  return (
    <StationPanel as="section" className="flex flex-col gap-3.5 p-3.5 sm:p-5">
      <div className="flex flex-col gap-1 pb-0.5">
        <h2
          id="pref-notif-heading"
          className="font-display text-lg tracking-tight text-foreground"
        >
          Preferensi Notifikasi
        </h2>
        <p className="text-pretty text-xs leading-relaxed text-muted-foreground">
          Aktifkan atau nonaktifkan kategori pengingat{" "}
          <span className="whitespace-nowrap">(tersimpan otomatis).</span>
        </p>
      </div>
      <div className="divide-y divide-border overflow-hidden rounded-[var(--radius-element)] border border-border bg-muted/35 dark:bg-white/[0.025]">
        {TIPE_NOTIFIKASI.map((tipe) => {
          const hasRow = prefByTipe.has(tipe);
          const aktif = hasRow ? (prefByTipe.get(tipe) ?? true) : true;
          return (
            <form
              key={tipe}
              action={aturPreferensiAction}
              className="group flex min-h-12 items-center justify-between gap-3 px-3.5 py-2.5"
              aria-label={`Preferensi ${tipe}`}
            >
              <input type="hidden" name="tipe" value={tipe} />
              <label className="flex flex-1 cursor-pointer items-center justify-between gap-3 text-sm font-medium text-foreground">
                <span className="flex items-center gap-2">
                  <span>{labelTipe(tipe)}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2.5">
                  <span
                    className={
                      aktif
                        ? "font-mono text-xs font-semibold text-line-ops-fg"
                        : "font-mono text-xs text-muted-foreground"
                    }
                  >
                    {aktif ? "Aktif" : "Nonaktif"}
                  </span>
                  <input
                    type="checkbox"
                    name="aktif"
                    defaultChecked={aktif}
                    aria-label={`preferensi-${tipe}`}
                    onChange={(e) => e.currentTarget.form?.requestSubmit()}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-border-control bg-muted transition-colors peer-checked:border-line-ops peer-checked:bg-line-ops peer-focus-visible:ring-2 peer-focus-visible:ring-ring after:absolute after:left-0.5 after:size-3.5 after:rounded-full after:bg-white after:shadow-2xs after:transition-transform peer-checked:after:translate-x-4 dark:peer-checked:border-emerald-500 dark:peer-checked:bg-emerald-600"
                  />
                </span>
              </label>
              <button type="submit" className="sr-only" tabIndex={-1}>
                Simpan
              </button>
            </form>
          );
        })}
      </div>
    </StationPanel>
  );
}
