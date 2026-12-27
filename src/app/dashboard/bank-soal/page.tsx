import { Plus } from "lucide-react";

import { DaftarButirPaket } from "@/components/bank-soal/daftar-butir-paket";
import { DaftarButirSoal } from "@/components/bank-soal/daftar-butir-soal";
import { DaftarPaketSoal } from "@/components/bank-soal/daftar-paket-soal";
import { FormButirSoal } from "@/components/bank-soal/form-butir-soal";
import { FormPaketSoal } from "@/components/bank-soal/form-paket-soal";
import { FormTambahButir } from "@/components/bank-soal/form-tambah-butir";
import { PromptAiEksternal } from "@/components/bank-soal/prompt-ai-eksternal";
import { TempelJsonButirSoal } from "@/components/bank-soal/tempel-json-butir-soal";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { StationPanel, TelemetryBar } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import {
  cariButirSoalById,
  listButirInPaket,
  listButirSoal,
  listPaketSoal,
} from "@/db/queries/bank-soal";
import { listMataPelajaran } from "@/db/queries/mata-pelajaran";
import { listTahunAjaran } from "@/db/queries/tahun-ajaran";
import { listTingkat } from "@/db/queries/tingkat";
import type { ButirSoal, MataPelajaran, PaketSoalButir, Tingkat } from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  arsipkanButirSoalAction,
  buatButirSoalAction,
  buatPaketSoalAction,
  hapusButirDariPaketAction,
  imporButirSoalJsonAction,
  tambahButirKePaketAction,
} from "./actions";

export const dynamic = "force-dynamic";

async function loadBankSoalData(
  orgId: string,
  search: string | undefined,
  butirIdFocus: string | undefined,
  paketIdFocus: string | undefined
) {
  const { db } = getDb();
  const [mataPelajaran, data] = await Promise.all([
    listMataPelajaran(db),
    withTenant(db, orgId, async (tx) => {
      const [tingkatAll, tahunAjaranAll, butirList, paketList] =
        await Promise.all([
          listTingkat(tx),
          listTahunAjaran(tx, 200),
          listButirSoal(tx, { search, limit: 500 }),
          listPaketSoal(tx, { limit: 500 }),
        ] as const);

      let paketMembers: readonly PaketSoalButir[] = [];
      const butirInPaketMap = new Map<string, ButirSoal>();
      let addCandidates: readonly ButirSoal[] = [];
      let nextUrutan = 1;

      if (paketIdFocus) {
        paketMembers = await listButirInPaket(tx, paketIdFocus);
        const memberButirIds = new Set(paketMembers.map((m) => m.butirSoalId));
        addCandidates = butirList.filter(
          (b) => b.status === "aktif" && !memberButirIds.has(b.id)
        );
        nextUrutan =
          paketMembers.reduce((max, m) => Math.max(max, m.urutan), 0) + 1;
        const uniqueButirIds = [
          ...new Set(paketMembers.map((m) => m.butirSoalId)),
        ];
        const butirResults = await Promise.all(
          uniqueButirIds.map((id) => cariButirSoalById(tx, id))
        );
        for (const b of butirResults) {
          if (b) butirInPaketMap.set(b.id, b);
        }
      }

      const butirFocus = butirIdFocus
        ? await cariButirSoalById(tx, butirIdFocus)
        : null;

      return {
        tingkatAll,
        tahunAjaranAll,
        butirList,
        paketList,
        paketMembers,
        butirInPaketMap,
        addCandidates,
        nextUrutan,
        butirFocus,
      };
    }),
  ]);

  return { mataPelajaran, data };
}

function ButirDetail({ butir }: { butir: ButirSoal }) {
  return (
    <StationPanel as="article" className="flex flex-col gap-2">
      <span className="font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
        Detail Butir Soal
      </span>
      <p className="font-display text-lg font-bold tracking-tight text-foreground">
        {butir.pertanyaan}
      </p>
      <p className="text-xs text-muted-foreground">
        Kunci Jawaban:{" "}
        <span className="font-mono font-semibold text-foreground">
          {butir.kunciJawaban}
        </span>
      </p>
      {butir.pembahasan ? (
        <p className="text-xs text-muted-foreground">
          Pembahasan: {butir.pembahasan}
        </p>
      ) : null}
      {butir.drafAiId ? (
        <p className="text-xs text-muted-foreground">
          Bersumber dari Draf AI tervalidasi.
        </p>
      ) : null}
    </StationPanel>
  );
}

type BankSoalData = Awaited<ReturnType<typeof loadBankSoalData>>["data"];

function parseBankSoalQuery(
  sp: Record<string, string | string[] | undefined>
) {
  const spOne = (k: string): string | undefined => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  return {
    search: spOne("q")?.trim() || undefined,
    butirIdFocus: spOne("butirId"),
    paketIdFocus: spOne("paketId"),
  };
}

const MAPEL_BAR_CLASSES = [
  "bg-amber-500",
  "bg-teal-600",
  "bg-slate-500",
  "bg-rose-500",
  "bg-cyan-600",
] as const;

function buildButirMapelSegments(
  butirList: readonly ButirSoal[],
  mapelMap: ReadonlyMap<string, MataPelajaran>
) {
  const counts = new Map<string, number>();
  for (const b of butirList) {
    counts.set(b.mataPelajaranId, (counts.get(b.mataPelajaranId) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([mapelId, count], idx) => ({
      id: mapelId,
      label: mapelMap.get(mapelId)?.nama ?? "Lainnya",
      value: count,
      barClass: MAPEL_BAR_CLASSES[idx % MAPEL_BAR_CLASSES.length],
    }));
}

function BankSoalButirSection({
  data,
  mataPelajaran,
  mapelMap,
  tingkatMap,
  bolehBuatButir,
  bolehUbahButir,
  butirIdFocus,
  paketIdFocus,
  baseHref,
  search,
}: {
  data: BankSoalData;
  mataPelajaran: MataPelajaran[];
  mapelMap: Map<string, MataPelajaran>;
  tingkatMap: Map<string, Tingkat>;
  bolehBuatButir: boolean;
  bolehUbahButir: boolean;
  butirIdFocus?: string;
  paketIdFocus?: string;
  baseHref: string;
  search?: string;
}) {
  const mapelSegments =
    data.butirList.length > 0
      ? buildButirMapelSegments(data.butirList, mapelMap)
      : [];

  return (
    <PageReveal id="butir-soal" delay={2} className="flex flex-col gap-2.5 sm:gap-3">
      {mapelSegments.length > 0 ? (
        <TelemetryBar
          title="Komposisi Mata Pelajaran"
          totalLabel={`${data.butirList.length} butir`}
          ariaLabel={`Distribusi ${data.butirList.length} butir soal berdasarkan mata pelajaran`}
          segments={mapelSegments}
        />
      ) : null}
      <LineHeader
        line="docs"
        title="Butir Soal"
        count={`${data.butirList.length} butir`}
      />
      {butirIdFocus && data.butirFocus ? (
        <ButirDetail butir={data.butirFocus} />
      ) : null}

      <DaftarButirSoal
        butir={data.butirList}
        mapelNames={Object.fromEntries(
          Array.from(mapelMap.entries(), ([id, m]) => [id, m.nama])
        )}
        tingkatNames={Object.fromEntries(
          Array.from(tingkatMap.entries(), ([id, t]) => [id, t.nama])
        )}
        bolehBuat={bolehBuatButir}
        bolehUbah={bolehUbahButir}
        arsipkanAction={arsipkanButirSoalAction}
        baseHref={baseHref}
        initialQuery={search ?? ""}
        resetHref={
          search || butirIdFocus || paketIdFocus
            ? "/dashboard/bank-soal"
            : undefined
        }
      />

      {bolehBuatButir && !butirIdFocus && !paketIdFocus ? (
        <div id="form-butir-soal">
          <FormButirSoal
            action={buatButirSoalAction}
            mataPelajaran={mataPelajaran}
            tingkat={data.tingkatAll}
          />
        </div>
      ) : null}

      {bolehBuatButir ? (
        <section
          id="ai-eksternal"
          className="flex flex-col gap-4 rounded-[var(--radius-container)] border border-border bg-muted/30 p-5"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-xl tracking-tight text-foreground">
              AI Eksternal (Beta)
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Buat prompt, salin, jalankan di ChatGPT/Gemini/Claude Anda sendiri,
              lalu tempel hasil JSON kembali ke sini. Platform tidak mengirim
              data ke layanan AI eksternal, Anda yang mengontrol transfer.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PromptAiEksternal
              mataPelajaran={mataPelajaran}
              tingkat={data.tingkatAll}
            />
            <TempelJsonButirSoal action={imporButirSoalJsonAction} />
          </div>
        </section>
      ) : null}
    </PageReveal>
  );
}

function BankSoalPaketSection({
  data,
  mataPelajaran,
  mapelMap,
  bolehBuatPaket,
  bolehUbahPaket,
  paketIdFocus,
  baseHref,
}: {
  data: BankSoalData;
  mataPelajaran: MataPelajaran[];
  mapelMap: Map<string, MataPelajaran>;
  bolehBuatPaket: boolean;
  bolehUbahPaket: boolean;
  paketIdFocus?: string;
  baseHref: string;
}) {
  return (
    <PageReveal
      id="paket-soal"
      delay={3}
      className="flex flex-col gap-5 border-t border-border pt-8"
    >
      <LineHeader
        line="docs"
        title="Paket Soal"
        count={`${data.paketList.length} paket`}
      />
      <DaftarPaketSoal
        paket={data.paketList}
        mapelMap={mapelMap}
        bolehBuat={bolehBuatPaket}
        baseHref={baseHref}
      />

      {bolehBuatPaket && !paketIdFocus ? (
        <div id="form-paket-soal">
          <FormPaketSoal
            action={buatPaketSoalAction}
            mataPelajaran={mataPelajaran}
            tingkat={data.tingkatAll}
            tahunAjaran={data.tahunAjaranAll}
          />
        </div>
      ) : null}

      {paketIdFocus ? (
        <div className="flex flex-col gap-4 border-t border-border pt-6">
          <h3 className="font-display text-xl tracking-tight text-foreground">
            Rakit Paket
          </h3>
          {bolehUbahPaket ? (
            <FormTambahButir
              action={tambahButirKePaketAction}
              paketSoalId={paketIdFocus}
              candidates={data.addCandidates}
              nextUrutan={data.nextUrutan}
            />
          ) : (
            <StationPanel>
              <p className="text-center text-xs text-muted-foreground">
                Anda hanya dapat membaca Paket Soal ini.
              </p>
            </StationPanel>
          )}
          <DaftarButirPaket
            paketSoalId={paketIdFocus}
            members={data.paketMembers}
            butirMap={data.butirInPaketMap}
            bolehUbah={bolehUbahPaket}
            hapusAction={hapusButirDariPaketAction}
          />
        </div>
      ) : null}
    </PageReveal>
  );
}

/**
 * Bank Soal + Paket Soal management surface (#16, T7).
 */
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("bank_soal:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehBuatButir = akses.boleh("bank_soal:buat").diizinkan;
  const bolehUbahButir = akses.boleh("bank_soal:ubah").diizinkan;
  const bolehBuatPaket = akses.boleh("paket_soal:buat").diizinkan;
  const bolehUbahPaket = akses.boleh("paket_soal:ubah").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  const { search, butirIdFocus, paketIdFocus } = parseBankSoalQuery(
    await searchParams
  );

  const { mataPelajaran, data } = await loadBankSoalData(
    akses.membership.orgId,
    search,
    butirIdFocus,
    paketIdFocus
  );

  const mapelMap = new Map<string, MataPelajaran>(
    mataPelajaran.map((m) => [m.id, m])
  );
  const tingkatMap = new Map<string, Tingkat>(
    data.tingkatAll.map((t) => [t.id, t])
  );
  const baseHref = search
    ? `/dashboard/bank-soal?q=${encodeURIComponent(search)}`
    : "/dashboard/bank-soal";

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <StationPageHeader
        line="docs"
        code={STASIUN_KODE.bankSoal}
        stationLabel="Bank Soal"
        title="Bank Soal"
        description={`Koleksi butir soal, prompt AI eksternal, impor JSON, dan perakitan paket pada ${akses.membership.orgName}${bolehBuatButir || bolehBuatPaket ? "." : " (hanya baca)."}`}
        actions={
          bolehBuatButir ? (
            <Button asChild size="sm">
              <a href="#form-butir-soal">
                <Plus className="size-4" aria-hidden="true" />
                Buat Butir Soal
              </a>
            </Button>
          ) : undefined
        }
        jumpLinks={[
          { href: "#butir-soal", label: `Butir Soal (${data.butirList.length})` },
          { href: "#paket-soal", label: `Paket Soal (${data.paketList.length})` },
          ...(bolehBuatButir ? [{ href: "#ai-eksternal", label: "AI Eksternal" }] : []),
        ]}
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {data.butirList.length} butir · {data.paketList.length} paket
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <BankSoalButirSection
        data={data}
        mataPelajaran={mataPelajaran}
        mapelMap={mapelMap}
        tingkatMap={tingkatMap}
        bolehBuatButir={bolehBuatButir}
        bolehUbahButir={bolehUbahButir}
        butirIdFocus={butirIdFocus}
        paketIdFocus={paketIdFocus}
        baseHref={baseHref}
        search={search}
      />

      <BankSoalPaketSection
        data={data}
        mataPelajaran={mataPelajaran}
        mapelMap={mapelMap}
        bolehBuatPaket={bolehBuatPaket}
        bolehUbahPaket={bolehUbahPaket}
        paketIdFocus={paketIdFocus}
        baseHref={baseHref}
      />
    </div>
  );
}
