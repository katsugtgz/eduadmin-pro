import Link from "next/link";
import { ArrowRight, Download, Eye, Plus } from "lucide-react";

import { DaftarTemplateCetak } from "@/components/cetak/daftar-template";
import { FormTemplateCetak } from "@/components/cetak/form-template";
import { KontrolCetak, type OpsiEraport } from "@/components/cetak/kontrol-cetak";
import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NEUTRAL_TELEMETRY_DOT_CLASS, TelemetryBar } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { listDokumenCetak, listTemplateCetak } from "@/db/queries/cetak";
import { listDrafEraport } from "@/db/queries/eraport";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import type {
  DokumenCetak,
  DrafEraport,
  PesertaDidik,
  TemplateCetak,
} from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import { buatDokumenCetakAction, buatTemplateCetakAction } from "./actions";

export const dynamic = "force-dynamic";

const formatterWaktuCetak = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function CetakSubHeader({
  compact,
  title,
  count,
}: {
  compact: boolean;
  title: string;
  count: string;
}) {
  if (compact) {
    return (
      <div className="flex items-baseline justify-between gap-2 px-0.5">
        <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
          {title}
        </h3>
        <span className="font-mono text-xs text-muted-foreground">{count}</span>
      </div>
    );
  }
  return <LineHeader line="docs" title={title} count={count} />;
}

function CetakCardHeader({
  title,
  count,
}: {
  title: string;
  count: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-border bg-muted/35 px-4 py-2">
      <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
        {title}
      </h3>
      <span className="font-mono text-xs text-muted-foreground">{count}</span>
    </div>
  );
}

function CetakPratinjauSection({
  eraportTerbit,
  pesertaById,
  compact,
  delay,
}: {
  eraportTerbit: readonly DrafEraport[];
  pesertaById: ReadonlyMap<string, PesertaDidik>;
  compact: boolean;
  delay: 2 | 3;
}) {
  const countLabel = `${eraportTerbit.length} E-Raport terbit`;
  return (
    <PageReveal id="pratinjau-cetak" delay={delay} className="flex flex-col gap-2">
      {compact ? null : (
        <CetakSubHeader compact={false} title="Pratinjau Cetak" count={countLabel} />
      )}
      {eraportTerbit.length === 0 ? (
        compact ? (
          <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
            <CetakCardHeader title="Pratinjau Cetak" count={countLabel} />
            <div className="p-3.5">
              <KosongDenganTautan
                pesan="Belum ada E-Raport Terbit untuk dicetak."
                href="/dashboard/eraport"
                labelTautan="Buka E-Raport"
              />
            </div>
          </div>
        ) : (
          <KosongDenganTautan
            pesan="Belum ada E-Raport Terbit untuk dicetak."
            href="/dashboard/eraport"
            labelTautan="Buka E-Raport"
          />
        )
      ) : (
        <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          {compact ? <CetakCardHeader title="Pratinjau Cetak" count={countLabel} /> : null}
          <ul className="divide-y divide-border">
            {eraportTerbit.map((e) => {
              const p = pesertaById.get(e.pesertaDidikId);
              const smt = e.semester === "genap" ? "Genap" : "Ganjil";
              return (
                <li
                  key={e.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <StationNode line="docs" size="sm" className="mt-1.5" />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate font-display text-sm font-bold text-foreground">
                        {p?.nama ?? e.id}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {p?.nisn ? `NISN ${p.nisn} · ` : ""}Semester {smt}
                      </span>
                    </span>
                  </span>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="text-xs md:h-8 md:min-h-8"
                  >
                    <Link href={`/dashboard/cetak/pratinjau/${e.id}`}>
                      <Eye className="size-4" aria-hidden="true" />
                      Pratinjau E-Raport
                    </Link>
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </PageReveal>
  );
}

function CetakTemplateSection({
  templates,
  compact,
}: {
  templates: readonly TemplateCetak[];
  compact: boolean;
}) {
  const countLabel = `${templates.length} template`;
  return (
    <PageReveal id="template-cetak" delay={4} className="flex flex-col gap-2">
      {compact ? null : (
        <CetakSubHeader compact={false} title="Template Cetak" count={countLabel} />
      )}
      <DaftarTemplateCetak
        templates={templates}
        headerSlot={
          compact ? <CetakCardHeader title="Template Cetak" count={countLabel} /> : undefined
        }
      />
    </PageReveal>
  );
}

function DokumenCetakRow({
  dokumen,
  eraportById,
  pesertaById,
}: {
  dokumen: DokumenCetak;
  eraportById: ReadonlyMap<string, DrafEraport>;
  pesertaById: ReadonlyMap<string, PesertaDidik>;
}) {
  const e = eraportById.get(dokumen.drafEraportId);
  const p = e ? pesertaById.get(e.pesertaDidikId) : undefined;
  const smt = e ? (e.semester === "genap" ? "Genap" : "Ganjil") : null;
  const dicetakAt =
    dokumen.dibuatPada instanceof Date
      ? formatterWaktuCetak.format(dokumen.dibuatPada)
      : null;
  const metaParts = [
    p?.nisn ? `NISN ${p.nisn}` : null,
    smt ? `Semester ${smt}` : null,
  ].filter(Boolean);
  const namaLabel = p?.nama ?? e?.id ?? dokumen.drafEraportId;

  return (
    <li className="flex flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      <div className="flex min-w-0 flex-1 items-start gap-2.5 pr-1">
        <StationNode line="docs" size="sm" className="mt-1.5" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate font-display text-sm font-bold text-foreground">
              {namaLabel}
            </span>
            <Badge variant="outline" className="font-mono">
              Format: {dokumen.format.toUpperCase()}
            </Badge>
          </div>
          <span className="truncate text-xs font-medium text-foreground/85">
            {dokumen.tandaTanganNama
              ? `TTD: ${dokumen.tandaTanganNama}`
              : "Tanpa Tanda Tangan"}
          </span>
          {metaParts.length > 0 ? (
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {metaParts.join(" · ")}
            </span>
          ) : null}
          {dicetakAt ? (
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {`Dicetak ${dicetakAt} WIB`}
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 pl-6 sm:pl-0">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="text-xs md:h-8 md:min-h-8"
        >
          <Link href={`/dashboard/cetak/pratinjau/${dokumen.drafEraportId}`}>
            Lihat
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="text-xs md:h-8 md:min-h-8"
        >
          <a
            href={`/dashboard/cetak/pratinjau/${dokumen.drafEraportId}/pdf`}
            aria-label={`Unduh PDF ${namaLabel}`}
          >
            <Download className="size-3.5" aria-hidden="true" />
            PDF
          </a>
        </Button>
      </div>
    </li>
  );
}

function CetakArsipSection({
  dokumen,
  eraportById,
  pesertaById,
  bolehBuat,
}: {
  dokumen: readonly DokumenCetak[];
  eraportById: ReadonlyMap<string, DrafEraport>;
  pesertaById: ReadonlyMap<string, PesertaDidik>;
  bolehBuat: boolean;
}) {
  const countLabel = `${dokumen.length} riwayat cetak`;
  return (
    <PageReveal id="arsip-cetak" delay={4} className="flex flex-col gap-2">
      {bolehBuat ? null : (
        <CetakSubHeader compact={false} title="Dokumen Cetak" count={countLabel} />
      )}
      {dokumen.length === 0 ? (
        bolehBuat ? (
          <div className="flex flex-col overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
            <CetakCardHeader title="Dokumen Cetak" count={countLabel} />
            <div className="flex items-center justify-center p-3.5">
              <KosongDenganTautan
                pesan="Belum ada Dokumen Cetak."
                href="#kontrol-cetak"
                labelTautan="Buat Dokumen Cetak"
              />
            </div>
          </div>
        ) : (
          <KosongDenganTautan
            pesan="Belum ada Dokumen Cetak."
          />
        )
      ) : (
        <div className="flex flex-col overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
          {bolehBuat ? <CetakCardHeader title="Dokumen Cetak" count={countLabel} /> : null}
          <ul className="divide-y divide-border">
            {dokumen.map((d) => (
              <DokumenCetakRow
                key={d.id}
                dokumen={d}
                eraportById={eraportById}
                pesertaById={pesertaById}
              />
            ))}
          </ul>
        </div>
      )}
    </PageReveal>
  );
}

async function loadCetakData(orgId: string) {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const [templates, dokumen, eraportTerbit, daftarPesertaDidik] =
      await Promise.all([
        listTemplateCetak(tx, { limit: 200 }),
        listDokumenCetak(tx, { limit: 500 }),
        listDrafEraport(tx, { status: "terbit", limit: 500 }),
        listPesertaDidik(tx, 500),
      ]);

    const pesertaById = new Map(daftarPesertaDidik.map((p) => [p.id, p]));
    const eraportById = new Map(eraportTerbit.map((e) => [e.id, e]));
    const eraportOptions: OpsiEraport[] = eraportTerbit.map((e) => {
      const p = pesertaById.get(e.pesertaDidikId);
      const smt = e.semester === "genap" ? "Genap" : "Ganjil";
      return {
        id: e.id,
        label: `${p?.nama ?? e.pesertaDidikId}${p?.nisn ? ` · NISN ${p.nisn}` : ""} · Semester ${smt}`,
      };
    });

    return {
      templates,
      dokumen,
      eraportTerbit,
      eraportById,
      eraportOptions,
      pesertaById,
    };
  });
}

/**
 * Cetak management surface (#14).
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("cetak:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehBuat = akses.boleh("cetak:buat").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;
  const data = await loadCetakData(akses.membership.orgId);
  const tercetakSet = new Set(data.dokumen.map((d) => d.drafEraportId));
  const sudahDicetak = data.eraportTerbit.filter((e) =>
    tercetakSet.has(e.id)
  ).length;
  const belumDicetak = Math.max(0, data.eraportTerbit.length - sudahDicetak);

  const pratinjauEl = (
    <CetakPratinjauSection
      eraportTerbit={data.eraportTerbit}
      pesertaById={data.pesertaById}
      compact={bolehBuat}
      delay={bolehBuat ? 3 : 2}
    />
  );
  const templateEl = (
    <CetakTemplateSection templates={data.templates} compact={bolehBuat} />
  );
  const arsipEl = (
    <CetakArsipSection
      dokumen={data.dokumen}
      eraportById={data.eraportById}
      pesertaById={data.pesertaById}
      bolehBuat={bolehBuat}
    />
  );

  return (
    <div className="flex flex-col gap-3.5 md:gap-4">
      <StationPageHeader
        line="docs"
        code={STASIUN_KODE.cetak}
        stationLabel="Cetak Dokumen"
        title="Cetak Dokumen"
        description={`Konfigurasi template A4/F4, pratinjau dokumen cetak, dan unduh PDF E-Raport untuk ${akses.membership.orgName}${bolehBuat ? "." : " (hanya baca)."}`}
        jumpLinks={
          bolehBuat
            ? [
                { href: "#kontrol-cetak", label: "Penerbitan & Pratinjau" },
                { href: "#form-template-cetak", label: "Buat Template Cetak" },
              ]
            : undefined
        }
        actions={
          bolehBuat ? (
            <Button asChild size="sm">
              <a href="#form-template-cetak">
                <Plus className="size-4" aria-hidden="true" />
                Buat Template
              </a>
            </Button>
          ) : undefined
        }
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {data.templates.length} template · {data.dokumen.length} dokumen
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      {data.eraportTerbit.length > 0 ? (
        <PageReveal delay={1}>
          <TelemetryBar
            title="Kesiapan Penerbitan Cetak"
            totalLabel={`${data.eraportTerbit.length} E-Raport terbit · ${data.templates.length} template`}
            ariaLabel={`Kesiapan cetak: ${sudahDicetak} sudah dicetak, ${belumDicetak} menunggu pencetakan`}
            segments={[
              {
                id: "tercetak",
                label: "Sudah Dicetak",
                value: sudahDicetak,
                barClass: "bg-success",
              },
              {
                id: "menunggu",
                label: "Belum Dicetak",
                value: belumDicetak,
                barClass: "bg-transparent",
                dotClass: NEUTRAL_TELEMETRY_DOT_CLASS,
              },
            ]}
          />
        </PageReveal>
      ) : null}

      {bolehBuat ? (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-6">
          <PageReveal id="kontrol-cetak" delay={2} className="flex min-w-0 flex-col gap-3">
            <LineHeader
              line="docs"
              title="Penerbitan Dokumen Cetak"
              count="Format A4 / F4"
            />
            <KontrolCetak
              eraportOptions={data.eraportOptions}
              templateOptions={data.templates}
              action={buatDokumenCetakAction}
              className="flex flex-col"
            />
          </PageReveal>
          <div className="flex min-w-0 flex-col gap-3">
            <LineHeader
              line="docs"
              title="Pratinjau & Riwayat"
              count="PDF"
            />
            {pratinjauEl}
            {arsipEl}
            {templateEl}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-7">
            {pratinjauEl}
            {templateEl}
          </div>
          {arsipEl}
        </>
      )}

      {bolehBuat ? (
        <PageReveal id="form-template-cetak" delay={5} className="flex flex-col gap-3">
          <LineHeader
            line="docs"
            title="Buat Template Cetak"
            count="Formulir"
          />
          <FormTemplateCetak action={buatTemplateCetakAction} />
        </PageReveal>
      ) : null}
    </div>
  );
}
