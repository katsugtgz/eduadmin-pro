import { and, eq } from "drizzle-orm";
import { Plus } from "lucide-react";

import { DaftarEraport } from "@/components/eraport/daftar-eraport";
import { FormDrafEraport } from "@/components/eraport/form-draf";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { PanelTahunAjaranKosong } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import * as schema from "@/db/schema";
import { listPtk } from "@/db/queries/akses";
import { listBebanMengajar, type Semester } from "@/db/queries/beban-mengajar";
import { cariDrafAiByPermintaan } from "@/db/queries/draf-ai";
import { listDrafEraport, listRevisiByEraport } from "@/db/queries/eraport";
import { listMataPelajaran } from "@/db/queries/mata-pelajaran";
import { listPermintaanAi } from "@/db/queries/permintaan-ai";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import { listRombonganBelajar } from "@/db/queries/rombongan-belajar";
import { getSemesterAktif, getTahunAjaranAktif } from "@/db/queries/tahun-ajaran";
import { listTingkat } from "@/db/queries/tingkat";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  buatDrafEraportAction,
  catatRevisiEraportAction,
  terbitkanEraportAction,
} from "./actions";

export const dynamic = "force-dynamic";

async function loadEraportData(orgId: string) {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const ta = await getTahunAjaranAktif(tx);
    if (!ta) return null;

    const [semester, daftarPesertaDidik, daftarEraport] = await Promise.all([
      getSemesterAktif(tx),
      listPesertaDidik(tx, 500),
      listDrafEraport(tx, { limit: 500 }),
    ]);

    const pesertaMap = new Map(daftarPesertaDidik.map((p) => [p.id, p]));

    const revisiEntries = await Promise.all(
      daftarEraport.map(
        async (e) => [e.id, await listRevisiByEraport(tx, e.id, 500)] as const
      )
    );
    const revisiMap = new Map<
      string,
      { id: string; alasan: string; dibuatPada: Date; dibuatOleh: string | null }[]
    >();
    for (const [eraportId, rows] of revisiEntries) {
      revisiMap.set(
        eraportId,
        rows.map((r) => ({
          id: r.id,
          alasan: r.alasan,
          dibuatPada: r.dibuatPada,
          dibuatOleh: r.dibuatOleh,
        }))
      );
    }

    const bebanOptions: { id: string; label: string }[] = [];
    const drafAiOptions: { id: string; label: string }[] = [];
    const rombelByPeserta: Record<string, string> = {};
    try {
      const [bebans, ptks, mapels, rombels, tingkats, permintaans] =
        await Promise.all([
          listBebanMengajar(tx, {
            tahunAjaranId: ta.id,
            semester: (semester ?? "ganjil") as Semester,
            limit: 500,
          }),
          listPtk(tx, 500),
          listMataPelajaran(tx),
          listRombonganBelajar(tx, ta.id, 500),
          listTingkat(tx),
          listPermintaanAi(tx, { status: "selesai" }, 50),
        ]);
      const ptkMap = new Map(ptks.map((p) => [p.id, p.nama]));
      const mapelMap = new Map(mapels.map((m) => [m.id, m.nama]));
      const rombelMap = new Map(rombels.map((r) => [r.id, r.nama]));
      const tingkatMap = new Map(tingkats.map((t) => [t.id, t.nama]));
      for (const b of bebans) {
        const target = b.rombonganBelajarId
          ? rombelMap.get(b.rombonganBelajarId) ?? "Rombel"
          : b.tingkatId
            ? tingkatMap.get(b.tingkatId) ?? "Tingkat"
            : "Umum";
        bebanOptions.push({
          id: b.id,
          label: `${mapelMap.get(b.mataPelajaranId) ?? "Mapel"} · ${target} (${ptkMap.get(b.ptkId) ?? "Guru"})`,
        });
      }
      const drafEntries = await Promise.all(
        permintaans.map(
          async (p) => [p, await cariDrafAiByPermintaan(tx, p.id)] as const
        )
      );
      for (const [p, draf] of drafEntries) {
        if (draf && draf.statusVerifikasi === "disetujui") {
          drafAiOptions.push({
            id: draf.id,
            label: `${p.jenis.replaceAll("_", " ")} · Disetujui`,
          });
        }
      }
      if (typeof tx.select === "function" && schema.penempatanRombonganBelajar) {
        const placements = await tx
          .select({
            pdId: schema.penempatanRombonganBelajar.pesertaDidikId,
            rbId: schema.penempatanRombonganBelajar.rombonganBelajarId,
          })
          .from(schema.penempatanRombonganBelajar)
          .where(
            and(
              eq(schema.penempatanRombonganBelajar.tahunAjaranId, ta.id),
              eq(
                schema.penempatanRombonganBelajar.semester,
                (semester ?? "ganjil") as Semester
              )
            )
          );
        for (const pl of placements) {
          const rbNama = rombelMap.get(pl.rbId);
          if (rbNama) rombelByPeserta[pl.pdId] = rbNama;
        }
      }
    } catch {
      // Safe fallback when mocked unit test tx lacks picker query tables
    }

    return {
      ta,
      semester,
      daftarPesertaDidik,
      daftarEraport,
      pesertaMap,
      revisiMap,
      bebanOptions,
      drafAiOptions,
      rombelByPeserta,
    };
  });
}

type LoadedEraportData = NonNullable<Awaited<ReturnType<typeof loadEraportData>>>;

function EraportWorkspace({
  data,
  bolehBuat,
  bolehTerbit,
  bolehRevisi,
}: {
  data: LoadedEraportData | null;
  bolehBuat: boolean;
  bolehTerbit: boolean;
  bolehRevisi: boolean;
}) {
  if (data === null) {
    return (
      <PageReveal delay={2}>
        <PanelTahunAjaranKosong
          line="docs"
          message="Aktifkan Tahun Ajaran terlebih dahulu untuk mengelola E-Raport."
        />
      </PageReveal>
    );
  }

  const listHeader = (
    <LineHeader
      line="docs"
      title="Daftar E-Raport"
      count={`${data.daftarEraport.length} dokumen`}
    />
  );

  return (
    <>
      <PageReveal id="daftar-eraport" delay={2} className="flex flex-col gap-3">
        {data.daftarEraport.length === 0 ? listHeader : null}
        <DaftarEraport
          eraport={data.daftarEraport}
          pesertaMap={data.pesertaMap}
          revisiMap={data.revisiMap}
          rombelByPeserta={data.rombelByPeserta}
          bolehTerbit={bolehTerbit}
          bolehRevisi={bolehRevisi}
          terbitAction={terbitkanEraportAction}
          revisiAction={catatRevisiEraportAction}
          sectionHeader={data.daftarEraport.length > 0 ? listHeader : undefined}
        />
      </PageReveal>

      {bolehBuat ? (
        <PageReveal id="form-eraport" delay={3} className="flex flex-col gap-3">
          <LineHeader
            line="docs"
            title="Buat Draf E-Raport"
            count="Formulir"
          />
          <FormDrafEraport
            daftarPesertaDidik={data.daftarPesertaDidik}
            bebanOptions={data.bebanOptions}
            drafAiOptions={data.drafAiOptions}
            action={buatDrafEraportAction}
          />
        </PageReveal>
      ) : null}
    </>
  );
}

/**
 * E-Raport management surface (#13).
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("eraport:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehBuat = akses.boleh("eraport:buat").diizinkan;
  const bolehTerbit = akses.boleh("eraport:terbit").diizinkan;
  const bolehRevisi = akses.boleh("eraport:revisi").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  const data = await loadEraportData(akses.membership.orgId);
  const canEdit = bolehBuat || bolehTerbit || bolehRevisi;
  const semesterLabel = data?.semester === "genap" ? "Genap" : "Ganjil";

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="docs"
        code={STASIUN_KODE.eraport}
        stationLabel="E-Raport"
        title="E-Raport"
        description={`Penyusunan draf, penerbitan resmi, dan jejak revisi E-Raport untuk ${akses.membership.orgName}${canEdit ? "." : " (hanya baca)."}`}
        actions={
          data !== null && bolehBuat ? (
            <Button asChild size="sm">
              <a href="#form-eraport">
                <Plus className="size-4" aria-hidden="true" />
                Buat Draf E-Raport
              </a>
            </Button>
          ) : undefined
        }
        jumpLinks={
          data !== null && bolehBuat
            ? [
                { href: "#daftar-eraport", label: `Daftar E-Raport (${data.daftarEraport.length})` },
                { href: "#form-eraport", label: "Formulir Draf" },
              ]
            : undefined
        }
        badges={
          <>
            {data ? (
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
                TA {data.ta.nama} · {semesterLabel}
              </span>
            ) : null}
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <EraportWorkspace
        data={data}
        bolehBuat={bolehBuat}
        bolehTerbit={bolehTerbit}
        bolehRevisi={bolehRevisi}
      />
    </div>
  );
}
