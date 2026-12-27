"use client";

import {
  ArrowRight,
  Bell,
  CalendarCheck,
  Check,
  CheckCheck,
  ClipboardList,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import type { Notifikasi } from "@/db/schema";
import { cn } from "@/lib/utils";

export type TandaiDibacaAksi = (notifikasiId: string) => Promise<void>;
export type TandaiSemuaDibacaAksi = () => Promise<void>;

const formatterTanggalNotif = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function labelTipe(tipe: string): string {
  switch (tipe) {
    case "tugas_nilai":
      return "Tugas Nilai";
    case "tugas_absensi":
      return "Tugas Absensi";
    case "tugas_eraport":
      return "Tugas E-Raport";
    case "umum":
      return "Umum";
    default:
      return tipe;
  }
}

function tautanTujuan(tipe: string): { href: string; code: string; label: string } | null {
  switch (tipe) {
    case "tugas_nilai":
      return { href: "/dashboard/penilaian", code: "DK-01", label: "Buka Penilaian" };
    case "tugas_absensi":
      return { href: "/dashboard/absensi", code: "OP-02", label: "Buka Absensi" };
    case "tugas_eraport":
      return { href: "/dashboard/eraport", code: "DK-02", label: "Buka E-Raport" };
    default:
      return null;
  }
}

function iconBoxClass(tipe: string, dibaca: boolean): string {
  if (dibaca) return "border-border bg-card text-muted-foreground";
  if (tipe === "tugas_nilai" || tipe === "tugas_eraport") {
    return "border-line-docs-border bg-line-docs-muted text-line-docs-fg";
  }
  return "border-line-ops-border bg-line-ops-muted text-line-ops-fg";
}

function ctaClassForTipe(tipe: string): string {
  if (tipe === "tugas_nilai" || tipe === "tugas_eraport") {
    return "border-line-docs-border bg-line-docs-muted/75 text-line-docs-fg hover:bg-line-docs-muted";
  }
  return "border-line-ops-border bg-line-ops-muted/75 text-line-ops-fg hover:bg-line-ops-muted";
}

function renderNotifIcon(tipe: string) {
  switch (tipe) {
    case "tugas_nilai":
      return <ClipboardList className="size-3.5 sm:size-4" />;
    case "tugas_absensi":
      return <CalendarCheck className="size-3.5 sm:size-4" />;
    case "tugas_eraport":
      return <FileText className="size-3.5 sm:size-4" />;
    default:
      return <Bell className="size-3.5 sm:size-4" />;
  }
}

function NotifikasiItemCard({
  item,
  tandaiDibacaAction,
}: {
  item: Notifikasi;
  tandaiDibacaAction: TandaiDibacaAksi;
}) {
  const tandai = tandaiDibacaAction.bind(null, item.id);
  const tujuan = tautanTujuan(item.tipe);
  const boxStyle = iconBoxClass(item.tipe, item.dibaca);

  return (
    <li
      className={cn(
        "relative flex flex-col gap-2.5 overflow-hidden rounded-[var(--radius-element)] border border-border p-3.5 transition-colors",
        item.dibaca
          ? "bg-muted/30 opacity-85 dark:bg-white/[0.015]"
          : "bg-warning-muted/15 pl-5 shadow-warm dark:border-amber-400/30 dark:bg-white/[0.03]"
      )}
    >
      {!item.dibaca ? (
        <span
          aria-hidden="true"
          className="absolute top-2.5 bottom-2.5 left-1.5 w-1 rounded-full bg-amber-500"
        />
      ) : null}
      <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-inner)] border sm:size-9 sm:rounded-[var(--radius-element)]",
            boxStyle
          )}
          aria-hidden="true"
        >
          {renderNotifIcon(item.tipe)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            <span className="text-sm font-semibold text-foreground">
              {item.judul === "Selamat datang" ? "Selamat Datang" : item.judul}
            </span>
            {!item.dibaca && (
              <Badge variant="warning-muted">Belum Dibaca</Badge>
            )}
            <Badge variant="outline">{labelTipe(item.tipe)}</Badge>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item.pesan}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pl-9.5 sm:pl-12">
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {`${formatterTanggalNotif.format(item.dibuatPada)} WIB`}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {tujuan ? (
            <Link
              href={tujuan.href}
              className={cn(
                "inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                ctaClassForTipe(item.tipe)
              )}
            >
              <span className="font-mono font-semibold">{tujuan.code}</span>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-sans font-semibold">{tujuan.label}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          ) : null}
          {!item.dibaca && (
            <form action={tandai} className="shrink-0">
              <Button
                type="submit"
                size="sm"
                variant="outline"
                className="h-8 min-h-8 px-2.5 text-xs"
              >
                <Check className="size-4" aria-hidden="true" />
                Tandai Dibaca
              </Button>
            </form>
          )}
        </div>
      </div>
    </li>
  );
}

/**
 * Daftar Notifikasi — inbox list for one Pengguna with read-status filters.
 */
export function DaftarNotifikasi({
  notifikasis,
  tandaiDibacaAction,
  tandaiSemuaDibacaAction,
}: {
  notifikasis: readonly Notifikasi[];
  tandaiDibacaAction: TandaiDibacaAksi;
  tandaiSemuaDibacaAction: TandaiSemuaDibacaAksi;
}) {
  const [statusFilter, setStatusFilter] = useState<"semua" | "belum" | "sudah">(
    "semua"
  );
  const jumlahBelumDibaca = notifikasis.filter((n) => !n.dibaca).length;
  const jumlahSudahDibaca = notifikasis.length - jumlahBelumDibaca;

  const filtered = useMemo(() => {
    if (statusFilter === "belum") return notifikasis.filter((n) => !n.dibaca);
    if (statusFilter === "sudah") return notifikasis.filter((n) => n.dibaca);
    return notifikasis;
  }, [notifikasis, statusFilter]);

  if (notifikasis.length === 0) {
    return (
      <StationEmptyState
        icon={<Bell className="size-5" />}
        title="Kotak Masuk Kosong"
        description="Belum ada notifikasi."
      />
    );
  }

  return (
    <StationPanel className="flex flex-col gap-3.5 p-3.5 sm:p-5">
      <div className="flex flex-col gap-2 border-b border-border pb-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="shrink-0 font-display text-lg tracking-tight text-foreground">
            Daftar Pesan
          </h2>
          <div
            role="group"
            aria-label="Filter status notifikasi"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { value: "semua", label: `Semua (${notifikasis.length})` },
                { value: "belum", label: `Belum Dibaca (${jumlahBelumDibaca})` },
                { value: "sudah", label: `Sudah Dibaca (${jumlahSudahDibaca})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                className={cn(
                  "inline-flex min-h-8 items-center rounded-full border px-2.5 text-xs font-semibold transition-colors",
                  statusFilter === opt.value
                    ? "border-primary bg-primary text-primary-foreground shadow-warm"
                    : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        {jumlahBelumDibaca > 0 && (
          <form action={tandaiSemuaDibacaAction} className="shrink-0">
            <Button type="submit" size="sm" variant="outline" className="h-8 min-h-8 px-3 text-xs">
              <CheckCheck className="size-4" aria-hidden="true" />
              Tandai Semua Dibaca
            </Button>
          </form>
        )}
      </div>

      {filtered.length === 0 ? (
        <StationEmptyState
          icon={<Bell className="size-5" />}
          title="Tidak ada pesan pada filter ini."
          description="Pilih filter status lain untuk melihat pesan lainnya."
          className="py-5"
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {filtered.map((n) => (
            <NotifikasiItemCard
              key={n.id}
              item={n}
              tandaiDibacaAction={tandaiDibacaAction}
            />
          ))}
        </ul>
      )}
    </StationPanel>
  );
}
