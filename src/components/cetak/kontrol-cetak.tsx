"use client";

import { AlertTriangle, ImageIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import {
  OPTIONAL_FIELD_BADGE_CLASS,
  REQUIRED_FIELD_BADGE_CLASS,
} from "@/components/ui/input-variants";
import { Select } from "@/components/ui/select";
import type { TemplateCetak } from "@/db/schema";

import { cn } from "@/lib/utils";
import type { ServerAksi } from "./form-template";

/** Selectable TERBIT E-Raport option for the Dokumen Cetak form. */
export interface OpsiEraport {
  readonly id: string;
  readonly label: string;
}

/**
 * Form to generate a Dokumen Cetak from a TERBIT E-Raport (AC#2).
 */
export function KontrolCetak({
  eraportOptions,
  templateOptions,
  action,
  className,
}: {
  eraportOptions: readonly OpsiEraport[];
  templateOptions: readonly TemplateCetak[];
  action: ServerAksi;
  className?: string;
}) {
  const defaultTemplateId = templateOptions.find((t) => t.isDefault)?.id ?? "";
  const [eraportId, setEraportId] = useState("");
  const [templateId, setTemplateId] = useState(defaultTemplateId);
  const [stempelUrl, setStempelUrl] = useState("");
  const stempelTrimmed = stempelUrl.trim();
  const hasStempelPreview =
    stempelTrimmed.startsWith("https://") || stempelTrimmed.startsWith("http://");
  const hasEraport = eraportOptions.length > 0;
  const hasTemplate = templateOptions.length > 0;

  return (
    <StationPanel className={cn("p-3.5 sm:p-4", className)}>
      <form action={action} className="flex flex-1 flex-col gap-1.5">
        <div
          role="note"
          className="flex items-start gap-2 rounded-[var(--radius-element)] border border-warning/45 bg-warning-muted px-3 py-1.5 text-[11.5px] leading-snug text-on-warning-muted"
        >
          <AlertTriangle
            className="mt-0.5 size-3.5 shrink-0 text-warning-text"
            aria-hidden="true"
          />
          <p className="leading-snug">
            <strong className="font-semibold">Catatan:</strong> Tanda Tangan
            Cetak dan Stempel Cetak adalah elemen format dokumen, BUKAN tanda
            tangan legal atau bukti persetujuan. Hanya E-Raport berstatus Terbit
            yang dapat dicetak.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="cetak-eraport"
                className="text-sm font-medium text-foreground"
              >
                E-Raport
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Select
              id="cetak-eraport"
              name="drafEraportId"
              value={eraportId}
              data-placeholder={!eraportId ? "true" : undefined}
              onChange={(e) => setEraportId(e.target.value)}
              required
            >
              <option value="" disabled>
                {hasEraport
                  ? "Pilih E-Raport"
                  : "Belum ada E-Raport Terbit"}
              </option>
              {eraportOptions.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.label}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="cetak-template"
                className="text-sm font-medium text-foreground"
              >
                Template Cetak
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Select
              id="cetak-template"
              name="templateCetakId"
              value={templateId}
              data-placeholder={!templateId ? "true" : undefined}
              onChange={(e) => setTemplateId(e.target.value)}
              required
            >
              <option value="" disabled>
                {hasTemplate
                  ? "Pilih Template"
                  : "Belum ada Template Cetak"}
              </option>
              {templateOptions.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="cetak-td-nama"
                className="text-sm font-medium text-foreground"
              >
                Nama Tanda Tangan
              </label>
              <span className={OPTIONAL_FIELD_BADGE_CLASS}>
                Opsional
              </span>
            </div>
            <Input
              id="cetak-td-nama"
              name="tandaTanganNama"
              type="text"
              placeholder="Contoh: Dr. Lestari Handayani"
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="cetak-td-peran"
                className="text-sm font-medium text-foreground"
              >
                Peran Tanda Tangan
              </label>
              <span className={OPTIONAL_FIELD_BADGE_CLASS}>
                Opsional
              </span>
            </div>
            <Input
              id="cetak-td-peran"
              name="tandaTanganPeran"
              type="text"
              placeholder="Contoh: Kepala Sekolah"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="cetak-format"
                className="whitespace-nowrap text-sm font-medium text-foreground"
              >
                Format Kertas
              </label>
              <span className={REQUIRED_FIELD_BADGE_CLASS}>
                Wajib
              </span>
            </div>
            <Select id="cetak-format" name="format" defaultValue="a4">
              <option value="a4">A4</option>
              <option value="f4">F4</option>
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="cetak-stempel"
                className="text-sm font-medium text-foreground"
              >
                Stempel (URL gambar)
              </label>
              <span className={OPTIONAL_FIELD_BADGE_CLASS}>
                Opsional
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-element)] border",
                  hasStempelPreview
                    ? "border-border-control bg-card text-foreground dark:bg-background/90"
                    : "border-dashed border-border-emphasized bg-muted/45 text-muted-foreground/75 dark:bg-white/[0.03]"
                )}
              >
                {hasStempelPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={stempelTrimmed}
                    alt=""
                    className="size-full object-contain p-1"
                  />
                ) : (
                  <ImageIcon className="size-4" aria-hidden="true" />
                )}
              </span>
              <Input
                id="cetak-stempel"
                name="stempelUrl"
                type="url"
                value={stempelUrl}
                onChange={(e) => setStempelUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              Format PNG atau SVG berlatar transparan.
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
          {!eraportId && hasEraport ? (
            <span className="text-xs text-muted-foreground">
              Pilih E-Raport Terbit untuk mencetak.
            </span>
          ) : (
            <span />
          )}
          <Button
            type="submit"
            className="w-full sm:w-fit"
            disabled={!hasEraport || !hasTemplate || !eraportId || !templateId}
          >
            Cetak Dokumen
          </Button>
        </div>
      </form>
    </StationPanel>
  );
}
