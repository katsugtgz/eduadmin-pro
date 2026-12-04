"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { HelpCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "eapp_tur_selesai";
export const TUR_AWAL_BUKA_EVENT = "tur-awal:buka";

const STEP_TITLES = [
  "Selamat datang di EduAdmin Pro Premium",
  "Pilih Satuan Pendidikan dari Beranda",
  "Kelola Peserta Didik, PTK, dan data sekolah",
  "Gunakan menu di Beranda untuk mengakses modul",
] as const;

const STEP_DESCRIPTIONS = [
  "Portal administrasi sekolah untuk Guru dan Satuan Pendidikan di Indonesia.",
  "Pilih Satuan Pendidikan Aktif sebelum mengelola data sekolah.",
  "Setelah memilih, modul Peserta Didik, PTK, dan data sekolah akan aktif.",
  "Akses setiap modul melalui kartu di Beranda sesuai peran Anda.",
] as const;

type State = { mulai: boolean; langkah: number };

type Action = { type: "buka" } | { type: "tutup" } | { type: "selanjutnya" };

const initialState: State = { mulai: false, langkah: 0 };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "buka":
      return { mulai: true, langkah: 0 };
    case "tutup":
      return { mulai: false, langkah: 0 };
    case "selanjutnya": {
      if (state.langkah + 1 >= STEP_TITLES.length) {
        return { mulai: false, langkah: 0 };
      }
      return { mulai: true, langkah: state.langkah + 1 };
    }
  }
}

function tandaiSelesai(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // ignore — non-fatal when storage is unavailable
  }
}

/**
 * Tur Awal — first-visit guided walkthrough presented as a 4-station
 * transit rail inside an accessible modal dialog.
 */
export function TurAwal() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let selesai = false;
    try {
      selesai = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // localStorage unavailable — treat as first visit
    }
    if (!selesai) dispatch({ type: "buka" });

    const onBuka = () => dispatch({ type: "buka" });
    window.addEventListener(TUR_AWAL_BUKA_EVENT, onBuka);
    return () => window.removeEventListener(TUR_AWAL_BUKA_EVENT, onBuka);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (state.mulai && !dialog.open) dialog.showModal();
    else if (!state.mulai && dialog.open) dialog.close();
  }, [state.mulai]);

  const lewati = useCallback(() => {
    tandaiSelesai();
    dispatch({ type: "tutup" });
  }, []);

  const selanjutnya = useCallback(() => {
    if (state.langkah + 1 >= STEP_TITLES.length) {
      tandaiSelesai();
      dispatch({ type: "tutup" });
    } else {
      dispatch({ type: "selanjutnya" });
    }
  }, [state.langkah]);

  const isLast = state.langkah === STEP_TITLES.length - 1;

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby="tur-awal-judul"
      aria-describedby="tur-awal-deskripsi"
      onCancel={lewati}
      className="fixed inset-0 z-50 m-0 flex items-end justify-center border-0 bg-black/55 p-4 backdrop-blur-[2px] focus-visible:outline-none sm:items-center"
    >
      <div className="w-full max-w-md overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-astryx-high">
        <div aria-hidden="true" className="transit-stripe" />

        <div className="p-6">
          <p className="eyebrow-accent">
            {`Tur Awal · Langkah ${state.langkah + 1} dari ${STEP_TITLES.length}`}
          </p>
          <h2
            id="tur-awal-judul"
            className="mt-2 font-display text-xl font-bold tracking-tight text-foreground"
          >
            {STEP_TITLES[state.langkah]}
          </h2>
          <p
            id="tur-awal-deskripsi"
            className="mt-2 text-sm leading-relaxed text-muted-foreground"
          >
            {STEP_DESCRIPTIONS[state.langkah]}
          </p>

          {/* 4-station transit rail progress */}
          <div
            className="mt-5 flex items-center gap-1.5"
            aria-hidden="true"
          >
            {STEP_TITLES.map((_, i) => (
              <div key={i} className="flex flex-1 items-center gap-1.5">
                <span
                  className={cn(
                    "h-2.5 w-2.5 shrink-0 rounded-full border-2 transition-colors",
                    i <= state.langkah
                      ? "border-accent bg-accent"
                      : "border-border-emphasized bg-card"
                  )}
                />
                {i < STEP_TITLES.length - 1 ? (
                  <span
                    className={cn(
                      "h-[2px] flex-1 rounded-full transition-colors",
                      i < state.langkah ? "bg-accent" : "bg-border"
                    )}
                  />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={lewati}>
              Lewati
            </Button>
            <Button onClick={selanjutnya}>
              {isLast ? "Selesai" : "Selanjutnya"}
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/**
 * Tombol Tur Awal — clears the dismissal flag and dispatches the event that
 * `<TurAwal />` listens for.
 */
export function TombolTurAwal({
  className,
  variant = "outline",
}: {
  className?: string;
  variant?: "outline" | "ghost" | "secondary";
}) {
  const mulaiUlang = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore — non-fatal
    }
    window.dispatchEvent(new CustomEvent(TUR_AWAL_BUKA_EVENT));
  }, []);

  return (
    <Button
      type="button"
      variant={variant}
      onClick={mulaiUlang}
      className={className}
      aria-label="Mulai Tur Awal lagi"
    >
      <HelpCircle aria-hidden="true" />
      Mulai Tur Awal
    </Button>
  );
}
