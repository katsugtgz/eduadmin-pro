import Link from "next/link";
import { ChevronRight, Layers } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { DaftarAlurTujuanPembelajaran } from "@/components/kurikulum/daftar-alur-tujuan-pembelajaran";
import { DaftarCapaianPembelajaran } from "@/components/kurikulum/daftar-capaian-pembelajaran";
import { DaftarFase } from "@/components/kurikulum/daftar-fase";
import { DaftarKurikulum } from "@/components/kurikulum/daftar-kurikulum";
import { DaftarMataPelajaran } from "@/components/kurikulum/daftar-mata-pelajaran";
import { DaftarTujuanPembelajaran } from "@/components/kurikulum/daftar-tujuan-pembelajaran";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { StationPageHeader } from "@/components/ui/station-header";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb } from "@/db/client";
import {
  listAlurTujuanPembelajaranByTP,
  listCapaianPembelajaran,
  listFaseByKurikulumDanMapel,
  listKurikulum,
  listMataPelajaranByKurikulum,
  listTujuanPembelajaranByCP,
} from "@/db/queries/kurikulum";
import type {
  AlurTujuanPembelajaran,
  CapaianPembelajaran,
  Fase,
  Kurikulum,
  MataPelajaran,
  TujuanPembelajaran,
} from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

export const dynamic = "force-dynamic";

type KurikulumSearchParams = {
  kurikulumId?: string;
  mapelId?: string;
  faseId?: string;
  cpId?: string;
  tpId?: string;
};

async function loadKurikulumTree(sp: KurikulumSearchParams): Promise<{
  kurikulum: Kurikulum[];
  mapel: MataPelajaran[];
  fase: Fase[];
  cp: CapaianPembelajaran[];
  tp: TujuanPembelajaran[];
  atp: AlurTujuanPembelajaran[];
}> {
  const { db } = getDb(); // NO withTenant — GLOBAL tables (ADR 0001).
  const kurikulum = await listKurikulum(db);

  let mapel: MataPelajaran[] = [];
  let fase: Fase[] = [];
  let cp: CapaianPembelajaran[] = [];
  let tp: TujuanPembelajaran[] = [];
  let atp: AlurTujuanPembelajaran[] = [];

  if (sp.kurikulumId) {
    mapel = await listMataPelajaranByKurikulum(db, sp.kurikulumId);
    if (sp.mapelId) {
      [fase, cp] = await Promise.all([
        listFaseByKurikulumDanMapel(db, sp.kurikulumId, sp.mapelId),
        listCapaianPembelajaran(db, {
          kurikulumId: sp.kurikulumId,
          mapelId: sp.mapelId,
          ...(sp.faseId ? { faseId: sp.faseId } : {}),
        }),
      ]);
    }
    if (sp.cpId) {
      tp = await listTujuanPembelajaranByCP(db, sp.cpId);
      if (sp.tpId) {
        atp = await listAlurTujuanPembelajaranByTP(db, sp.tpId);
      }
    }
  }

  return { kurikulum, mapel, fase, cp, tp, atp };
}

function KurikulumBreadcrumb({
  sp,
  mapelTerpilih,
  faseTerpilih,
  cpTerpilih,
  tpTerpilih,
}: {
  sp: KurikulumSearchParams;
  mapelTerpilih?: MataPelajaran;
  faseTerpilih?: Fase;
  cpTerpilih?: CapaianPembelajaran;
  tpTerpilih?: TujuanPembelajaran;
}) {
  if (!mapelTerpilih && !faseTerpilih && !cpTerpilih && !tpTerpilih) {
    return null;
  }

  return (
    <PageReveal delay={2}>
      <nav
        aria-label="breadcrumb"
        className="flex flex-wrap items-center gap-1.5 rounded-[var(--radius-container)] border border-border bg-card px-4 py-3 text-sm text-muted-foreground shadow-warm"
      >
        <Layers
          className="mr-1 size-4 shrink-0 text-line-academic-fg"
          aria-hidden="true"
        />
        <Link
          href="/dashboard/kurikulum"
          className="font-semibold text-foreground underline-offset-4 hover:text-accent hover:underline"
        >
          Kurikulum
        </Link>
        {mapelTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <Link
              href={`/dashboard/kurikulum?kurikulumId=${encodeURIComponent(sp.kurikulumId!)}&mapelId=${encodeURIComponent(mapelTerpilih.id)}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              Mata Pelajaran: {mapelTerpilih.nama}
            </Link>
          </>
        )}
        {faseTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <Link
              href={`/dashboard/kurikulum?kurikulumId=${encodeURIComponent(sp.kurikulumId!)}&mapelId=${encodeURIComponent(sp.mapelId!)}&faseId=${encodeURIComponent(faseTerpilih.id)}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              Fase: {faseTerpilih.kode}
            </Link>
          </>
        )}
        {cpTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <Link
              href={`/dashboard/kurikulum?kurikulumId=${encodeURIComponent(sp.kurikulumId!)}&mapelId=${encodeURIComponent(sp.mapelId!)}${sp.faseId ? `&faseId=${encodeURIComponent(sp.faseId)}` : ""}&cpId=${encodeURIComponent(cpTerpilih.id)}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              Capaian Pembelajaran: {cpTerpilih.kode ?? cpTerpilih.elemen ?? "CP"}
            </Link>
          </>
        )}
        {tpTerpilih && (
          <>
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
            <span className="font-semibold text-foreground" aria-current="page">
              Tujuan Pembelajaran: {tpTerpilih.urutan}
            </span>
          </>
        )}
      </nav>
    </PageReveal>
  );
}

type KurikulumTreeData = Awaited<ReturnType<typeof loadKurikulumTree>>;

function resolveKurikulumSelection(
  sp: KurikulumSearchParams,
  tree: KurikulumTreeData
) {
  return {
    mapelTerpilih: sp.mapelId
      ? tree.mapel.find((m) => m.id === sp.mapelId)
      : undefined,
    faseTerpilih: sp.faseId
      ? tree.fase.find((f) => f.id === sp.faseId)
      : undefined,
    cpTerpilih: sp.cpId ? tree.cp.find((c) => c.id === sp.cpId) : undefined,
    tpTerpilih: sp.tpId ? tree.tp.find((t) => t.id === sp.tpId) : undefined,
  };
}

function KurikulumDrilldown({
  sp,
  tree,
}: {
  sp: KurikulumSearchParams;
  tree: KurikulumTreeData;
}) {
  return (
    <>
      <PageReveal delay={2}>
        <DaftarKurikulum items={tree.kurikulum} selectedId={sp.kurikulumId} />
      </PageReveal>

      {sp.kurikulumId && (
        <PageReveal>
          <DaftarMataPelajaran
            items={tree.mapel}
            selectedId={sp.mapelId}
            kurikulumId={sp.kurikulumId}
          />
        </PageReveal>
      )}

      {sp.mapelId && sp.kurikulumId && (
        <PageReveal>
          <DaftarFase
            items={tree.fase}
            selectedId={sp.faseId}
            kurikulumId={sp.kurikulumId}
            mapelId={sp.mapelId}
          />
        </PageReveal>
      )}

      {sp.mapelId && tree.cp.length > 0 && (
        <PageReveal>
          <DaftarCapaianPembelajaran
            items={tree.cp}
            selectedId={sp.cpId}
            kurikulumId={sp.kurikulumId!}
            mapelId={sp.mapelId}
            faseId={sp.faseId}
          />
        </PageReveal>
      )}

      {sp.mapelId && sp.cpId && (
        <PageReveal>
          <DaftarTujuanPembelajaran
            items={tree.tp}
            selectedId={sp.tpId}
            kurikulumId={sp.kurikulumId!}
            mapelId={sp.mapelId}
            faseId={sp.faseId}
            cpId={sp.cpId}
          />
        </PageReveal>
      )}

      {sp.tpId && (
        <PageReveal>
          <DaftarAlurTujuanPembelajaran items={tree.atp} />
        </PageReveal>
      )}
    </>
  );
}

/**
 * Kurikulum browser — read-only progressive drill-down over GLOBAL Kurikulum Merdeka.
 */
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<KurikulumSearchParams>;
}) {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return (
      <PilihSatuanPendidikan memberships={[...akses.memberships]} />
    );
  }
  if (!akses.boleh("kurikulum:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const sp = await searchParams;
  const tree = await loadKurikulumTree(sp);
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;
  const selection = resolveKurikulumSelection(sp, tree);

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.kurikulum}
        stationLabel="Kurikulum"
        title="Kurikulum"
        description="Jelajahi referensi kurikulum nasional secara berjenjang: Mata Pelajaran, Fase, Capaian, Tujuan, dan Alur Tujuan Pembelajaran."
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {tree.kurikulum.length} kurikulum nasional
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <KurikulumBreadcrumb sp={sp} {...selection} />
      <KurikulumDrilldown sp={sp} tree={tree} />
    </div>
  );
}
