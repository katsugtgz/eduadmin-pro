import { Plus } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { DaftarPermintaan } from "@/components/permintaan-ai/daftar-permintaan";
import { FormPermintaan } from "@/components/permintaan-ai/form-permintaan";
import { KartuKuota } from "@/components/permintaan-ai/kartu-kuota";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { PanelTahunAjaranKosong } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { cariDrafAiByPermintaan } from "@/db/queries/draf-ai";
import { getAtauBuatKuotaAi, type Semester } from "@/db/queries/kuota-ai";
import { listPermintaanAi } from "@/db/queries/permintaan-ai";
import { getSemesterAktif, getTahunAjaranAktif } from "@/db/queries/tahun-ajaran";
import type { DrafAi } from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  batalkanPermintaanAiAction,
  buatPermintaanAiAction,
  retryPermintaanAiAction,
  verifikasiDrafAiAction,
} from "./actions";

export const dynamic = "force-dynamic";

async function loadPermintaanAiData(orgId: string) {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const ta = await getTahunAjaranAktif(tx);
    if (!ta) return null;

    const [semester, permintaanList] = await Promise.all([
      getSemesterAktif(tx),
      listPermintaanAi(tx),
    ]);

    const selesaiIds = permintaanList
      .filter((p) => p.status === "selesai")
      .map((p) => p.id);

    const drafEntries = await Promise.all(
      selesaiIds.map(
        async (id) => [id, await cariDrafAiByPermintaan(tx, id)] as const
      )
    );
    const drafMap = new Map<string, DrafAi>();
    for (const [id, draf] of drafEntries) {
      if (draf) drafMap.set(id, draf);
    }

    const kuota = await getAtauBuatKuotaAi(
      tx,
      ta.id,
      (semester ?? "ganjil") as Semester
    );

    return { ta, semester, permintaanList, drafMap, kuota };
  });
}

function buildPermintaanJumpLinks(
  count: number,
  bolehBuat: boolean,
  hasData: boolean
) {
  if (!hasData || !bolehBuat) return undefined;
  return [
    {
      href: "#daftar-permintaan-ai",
      label: `Daftar Permintaan AI (${count})`,
    },
    { href: "#form-permintaan-ai", label: "Formulir Permintaan" },
  ];
}

/**
 * Permintaan AI + Draf AI management surface (#12).
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("permintaan_ai:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehBuat = akses.boleh("permintaan_ai:buat").diizinkan;
  const bolehVerifikasi = akses.boleh("draf_ai:verifikasi").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  const data = await loadPermintaanAiData(akses.membership.orgId);

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="docs"
        code={STASIUN_KODE.permintaanAi}
        stationLabel="Permintaan AI"
        title="Permintaan AI"
        description={`Pembuatan draf asistensi AI, verifikasi kepala sekolah, dan pemantauan kuota pada ${akses.membership.orgName}${bolehBuat || bolehVerifikasi ? "." : " (hanya baca)."}`}
        actions={
          data !== null && bolehBuat ? (
            <Button asChild size="sm">
              <a href="#form-permintaan-ai">
                <Plus className="size-4" aria-hidden="true" />
                Buat Permintaan AI
              </a>
            </Button>
          ) : undefined
        }
        jumpLinks={buildPermintaanJumpLinks(
          data?.permintaanList.length ?? 0,
          bolehBuat,
          data !== null
        )}
        badges={
          <>
            {data ? (
              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
                TA {data.ta.nama} · {data.semester === "genap" ? "Genap" : "Ganjil"}
              </span>
            ) : null}
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      {data === null ? (
        <PageReveal delay={2}>
          <PanelTahunAjaranKosong
            line="docs"
            message="Aktifkan Tahun Ajaran terlebih dahulu untuk mengelola Permintaan AI."
          />
        </PageReveal>
      ) : (
        <>
          <PageReveal delay={2}>
            <KartuKuota kuota={data.kuota} />
          </PageReveal>

          <PageReveal id="daftar-permintaan-ai" delay={3} className="flex flex-col gap-4">
            <LineHeader
              line="docs"
              title="Daftar Permintaan AI"
              count={`${data.permintaanList.length} permintaan`}
            />
            <DaftarPermintaan
              permintaan={data.permintaanList}
              drafEntries={Array.from(data.drafMap.entries())}
              bolehBuat={bolehBuat}
              bolehVerifikasi={bolehVerifikasi}
              batalkanAction={batalkanPermintaanAiAction}
              retryAction={retryPermintaanAiAction}
              verifikasiAction={verifikasiDrafAiAction}
            />
          </PageReveal>

          {bolehBuat ? (
            <PageReveal id="form-permintaan-ai" delay={4} className="flex flex-col gap-3">
              <LineHeader
                line="docs"
                title="Buat Permintaan AI"
                count="Formulir"
              />
              <FormPermintaan action={buatPermintaanAiAction} />
            </PageReveal>
          ) : null}
        </>
      )}
    </div>
  );
}
