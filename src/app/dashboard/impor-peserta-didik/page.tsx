import { Download } from "lucide-react";

import { FormImporCsv } from "@/components/impor-peserta-didik/form-impor-csv";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import { getAksesSaya } from "@/lib/auth/akses-saya";
import {
  formatEksporCsv,
  generateTemplateCsv,
} from "@/lib/impor/validasi-peserta-didik";

import { imporPesertaDidikAction } from "./actions";

export const dynamic = "force-dynamic";

/**
 * Impor/Ekspor Peserta Didik — CSV bulk import + export for the active Satuan
 * Pendidikan.
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("impor_peserta_didik:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehKelola = akses.boleh("impor_peserta_didik:kelola").diizinkan;
  const bolehEkspor = akses.boleh("ekspor_peserta_didik:baca").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  let peserta: Awaited<ReturnType<typeof listPesertaDidik>> = [];
  if (bolehEkspor) {
    const { db } = getDb();
    peserta = await withTenant(db, akses.membership.orgId, async (tx) =>
      listPesertaDidik(tx, 500)
    );
  }

  const templateHref = `data:text/csv;charset=utf-8,${encodeURIComponent(generateTemplateCsv())}`;
  const exportHref = `data:text/csv;charset=utf-8,${encodeURIComponent(formatEksporCsv(peserta))}`;

  return (
    <section className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="gov"
        code={STASIUN_KODE.imporPesertaDidik}
        stationLabel="Impor/Ekspor"
        title="Impor/Ekspor Peserta Didik"
        description={`Migrasi data massal berbasis CSV tervalidasi tanpa menimpa NISN/NIS yang ada pada ${akses.membership.orgName}${bolehKelola ? "." : " (hanya baca)."}`}
        jumpLinks={
          bolehKelola && bolehEkspor
            ? [
                { href: "#impor-data", label: "Impor CSV" },
                { href: "#template-impor", label: "Template" },
                { href: "#ekspor-data", label: `Ekspor (${peserta.length})` },
              ]
            : undefined
        }
        badges={
          <>
            {bolehEkspor ? (
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
                {peserta.length} siswa siap ekspor
              </span>
            ) : null}
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      {bolehKelola ? (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-7">
          <section id="impor-data" aria-label="Impor Data" className="flex flex-col gap-3">
            <PageReveal delay={2} className="flex flex-1 flex-col gap-3">
              <LineHeader line="gov" title="Impor Data" count="Unggah CSV" />
              <StationPanel className="flex flex-1 flex-col justify-start gap-3.5">
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Unggah berkas CSV. Baris valid akan ditambahkan; baris dengan
                  NISN/NIS ganda akan dilewati (tidak menimpa data lama).
                </p>
                <div className="rounded-[var(--radius-element)] border border-border bg-muted/55 px-3 py-2.5 dark:bg-background/80">
                  <p className="mb-1 text-xs font-medium text-muted-foreground">
                    Header kolom CSV:
                  </p>
                  <code className="block font-mono text-xs font-medium text-foreground">
                    nama,<wbr />nisn,<wbr />nis,<wbr />tanggal_lahir,<wbr />jenis_kelamin
                  </code>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                    Wajib: <span className="font-mono text-foreground">nama</span>,{" "}
                    <span className="font-mono text-foreground">tanggal_lahir</span> (YYYY-MM-DD),{" "}
                    <span className="font-mono text-foreground">jenis_kelamin</span> (L/P) · Opsional:{" "}
                    <span className="font-mono text-foreground">nisn</span> (8 digit),{" "}
                    <span className="font-mono text-foreground">nis</span>
                  </p>
                </div>
                <FormImporCsv action={imporPesertaDidikAction} />
              </StationPanel>
            </PageReveal>
          </section>

          <div className="flex flex-1 flex-col gap-3">
            <PageReveal delay={3} className="flex flex-1 flex-col gap-3">
              <LineHeader
                line="gov"
                title="Template & Ekspor CSV"
                count="Format CSV"
              />
              <section id="template-impor" aria-label="Template Impor">
                <StationPanel className="flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-sm font-bold text-foreground">
                      Template Impor
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      Unduh berkas CSV kosong dengan kolom yang benar, lalu isi data
                      Peserta Didik sebelum mengunggah.
                    </p>
                  </div>
                  <Button asChild variant="outline" className="w-fit">
                    <a
                      href={templateHref}
                      download="template-peserta-didik.csv"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Unduh Template
                    </a>
                  </Button>
                </StationPanel>
              </section>

              {bolehEkspor && (
                <section id="ekspor-data" aria-label="Ekspor Data" className="flex flex-1 flex-col">
                  <StationPanel className="flex h-full flex-col justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-sm font-bold text-foreground">
                        Ekspor Data
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        Unduh seluruh Peserta Didik di {akses.membership.orgName} sebagai
                        berkas CSV.
                      </p>
                    </div>
                    <Button
                      asChild
                      variant="outline"
                      className="w-fit border-line-gov-border bg-line-gov-muted/65 font-semibold text-line-gov-fg hover:bg-line-gov-muted dark:border-line-gov-border dark:bg-line-gov-muted/85 dark:text-line-gov-fg dark:hover:bg-line-gov-muted"
                    >
                      <a href={exportHref} download="peserta-didik.csv">
                        <Download className="size-4" aria-hidden="true" />
                        Unduh Ekspor CSV ({peserta.length})
                      </a>
                    </Button>
                    <p className="border-t border-border pt-2.5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                      {"UTF-8\u00A0CSV · Kolom: nama, nisn, nis, tanggal_lahir,\u00A0jenis_kelamin"}
                    </p>
                  </StationPanel>
                </section>
              )}
            </PageReveal>
          </div>
        </div>
      ) : bolehEkspor ? (
        <section aria-label="Ekspor Data" className="flex flex-col gap-4">
          <PageReveal delay={2} className="flex flex-col gap-4">
            <LineHeader line="gov" title="Ekspor Data" count="Unduh CSV" />
            <StationPanel className="flex flex-col justify-between gap-4">
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Unduh seluruh Peserta Didik di {akses.membership.orgName} sebagai
                berkas CSV.
              </p>
              <Button asChild variant="outline" className="w-fit">
                <a href={exportHref} download="peserta-didik.csv">
                  <Download className="size-4" aria-hidden="true" />
                  Unduh Ekspor CSV ({peserta.length})
                </a>
              </Button>
            </StationPanel>
          </PageReveal>
        </section>
      ) : null}
    </section>
  );
}
