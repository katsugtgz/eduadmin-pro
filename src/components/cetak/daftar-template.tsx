import { LayoutTemplate } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { StationEmptyState } from "@/components/ui/data-table";
import { StationNode } from "@/components/ui/transit-line";
import type { TemplateCetak } from "@/db/schema";

// Module-scope formatter — Intl.DateTimeFormat is expensive to construct.
const formatterTanggalMedium = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function formatTanggal(d: Date): string {
  return formatterTanggalMedium.format(d);
}

/** Compact, human-readable summary of a template's pengaturan blob. */
function ringkasanPengaturan(p: unknown): string {
  if (typeof p !== "object" || p === null) return "Standar A4";
  const o = p as Record<string, unknown>;
  const parts: string[] = [];
  const margin = o.marginMm ?? o.margin_mm;
  const fontSize = o.fontSize ?? o.font_size;
  const showLogo = o.showLogo ?? o.show_logo;
  const showHeader = o.showHeader ?? o.show_header;
  if (margin !== undefined) parts.push(`Margin ${margin}mm`);
  if (fontSize !== undefined) parts.push(`Font ${fontSize}pt`);
  if (showLogo !== undefined) parts.push(showLogo ? "Logo" : "Tanpa Logo");
  if (showHeader !== undefined) parts.push(showHeader ? "Header" : "Tanpa Header");
  return parts.length > 0 ? parts.join(" · ") : "Standar A4";
}

function labelJenisTemplate(jenis: string): string {
  return jenis === "eraport" ? "E-Raport" : jenis;
}

/**
 * Visible list of Template Cetak for the active Satuan Pendidikan.
 */
export function DaftarTemplateCetak({
  templates,
  headerSlot,
}: {
  templates: readonly TemplateCetak[];
  headerSlot?: React.ReactNode;
}) {
  if (templates.length === 0) {
    if (headerSlot) {
      return (
        <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          {headerSlot}
          <div className="p-3.5">
            <StationEmptyState
              icon={<LayoutTemplate className="size-5" />}
              title="Belum ada Template Cetak."
              description="Buat format halaman rapor standar pada formulir di bawah untuk mulai mencetak."
            />
          </div>
        </div>
      );
    }
    return (
      <StationEmptyState
        icon={<LayoutTemplate className="size-5" />}
        title="Belum ada Template Cetak."
        description="Buat format halaman rapor standar pada formulir di bawah untuk mulai mencetak."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      {headerSlot}
      <ul className="divide-y divide-border">
        {templates.map((t) => (
          <li
            key={t.id}
            className="flex flex-col gap-1 px-4 py-3 sm:px-5 sm:py-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <StationNode line="docs" size="sm" />
                <span className="truncate font-display text-sm font-bold text-foreground sm:text-base">
                  {t.nama}
                </span>
              </span>
              <div className="flex shrink-0 flex-wrap items-center gap-1.5 pl-5.5 sm:pl-0">
                {t.isDefault ? (
                  <Badge variant="success-muted">
                    <span aria-hidden="true">Utama</span>
                    <span className="sr-only">Default</span>
                  </Badge>
                ) : null}
                <Badge variant="outline" className="font-mono text-[11px]">
                  {labelJenisTemplate(t.jenis)} · A4/F4
                </Badge>
              </div>
            </div>
            <div className="flex flex-col gap-0.5 pl-5.5 text-xs text-muted-foreground">
              <span className="font-mono text-[11px] tabular-nums">{ringkasanPengaturan(t.pengaturan)}</span>
              <span className="whitespace-nowrap font-mono text-[11px] tabular-nums text-muted-foreground/85">
                {`Dibuat ${formatTanggal(t.dibuatPada)} WIB`}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
