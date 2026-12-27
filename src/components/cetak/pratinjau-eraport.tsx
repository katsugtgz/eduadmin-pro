import Image from "next/image";

import type { KontenCetak } from "@/db/queries/cetak";

import { BadanEraport } from "./badan-eraport";
import { hitungPengaturanEfektif } from "./pengaturan-eraport";

function KopSuratCetak({
  konten,
  showLogo,
  headerText,
}: {
  konten: KontenCetak;
  showLogo: boolean;
  headerText?: string | null;
}) {
  return (
    <header
      data-cetak-header
      className="flex flex-col items-center gap-2 border-b border-slate-300 pb-4 text-center"
    >
      {showLogo && konten.logoUrl ? (
        <Image
          src={konten.logoUrl}
          alt="Logo Satuan Pendidikan"
          width={64}
          height={64}
          unoptimized
          className="h-16 w-16 object-contain"
        />
      ) : null}
      {headerText ? (
        <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
          {headerText}
        </p>
      ) : null}
      <h1 className="text-xl font-bold tracking-tight">
        {konten.namaSatuanPendidikan}
      </h1>
      {konten.npsn ? (
        <p className="text-xs text-slate-600">NPSN: {konten.npsn}</p>
      ) : null}
      {konten.alamat ? (
        <p className="text-xs text-slate-600">{konten.alamat}</p>
      ) : null}
      <p className="text-xs text-slate-600">Semester: {konten.semester}</p>
    </header>
  );
}

function BlokTandaTanganCetak({
  tandaTanganNama,
  tandaTanganPeran,
}: {
  tandaTanganNama?: string | null;
  tandaTanganPeran?: string | null;
}) {
  return (
    <footer
      data-cetak-tanda-tangan
      className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-slate-300 pt-4"
    >
      <div className="flex flex-col gap-1 text-xs text-slate-600">
        <span className="font-semibold">Stempel</span>
        <span className="inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-slate-400 text-[10px] text-slate-400">
          Stempel
        </span>
      </div>
      <div className="flex flex-col gap-1 text-xs text-slate-600">
        <span className="font-semibold">Tanda Tangan</span>
        <span className="inline-flex h-20 items-end justify-center">
          {tandaTanganNama ?? "........................"}
        </span>
        <span className="font-medium text-slate-800">
          {tandaTanganNama ?? ""}
        </span>
        <span>{tandaTanganPeran ?? ""}</span>
      </div>
    </footer>
  );
}

/**
 * Pratinjau Cetak — renders the E-Raport konten in print-ready HTML (AC#3
 * golden visual check target). Preserves `data-cetak-format` and signature hooks.
 */
export function PratinjauEraport({
  konten,
  tandaTanganNama,
  tandaTanganPeran,
}: {
  konten: KontenCetak;
  tandaTanganNama?: string | null;
  tandaTanganPeran?: string | null;
}) {
  const ef = hitungPengaturanEfektif(konten);
  const isA4 = ef.format === "a4";
  const widthClass = isA4 ? "cetak-a4" : "cetak-f4";
  const pageSize = isA4 ? "A4" : "F4";
  const pageStyle =
    ef.marginMm != null
      ? `@page { size: ${pageSize}; margin: ${ef.marginMm}mm; }`
      : `@page { size: ${pageSize}; margin: 15mm; }`;
  const bodyFont = ef.fontSize != null ? `${ef.fontSize}px` : undefined;

  return (
    <div className="flex flex-col items-center gap-4">
      <style dangerouslySetInnerHTML={{ __html: pageStyle }} />
      <div
        data-cetak-format={ef.format}
        className={`cetak-kertas ${widthClass} mx-auto flex flex-col gap-6 rounded-sm border border-border bg-white p-8 text-slate-900 shadow-md`}
        style={{ fontSize: bodyFont }}
      >
        {ef.showHeader ? (
          <KopSuratCetak
            konten={konten}
            showLogo={Boolean(ef.showLogo)}
            headerText={ef.headerText}
          />
        ) : null}

        <section
          data-cetak-konten
          className="flex flex-col gap-3 text-sm leading-relaxed"
        >
          <BadanEraport konten={konten.konten} varian="cetak" />
        </section>

        <BlokTandaTanganCetak
          tandaTanganNama={tandaTanganNama}
          tandaTanganPeran={tandaTanganPeran}
        />

        {ef.footerText ? (
          <p className="text-center text-[10px] text-slate-500">
            {ef.footerText}
          </p>
        ) : null}
      </div>
    </div>
  );
}
