import type { ReactNode } from "react";
import { Plus, UserCog, UserPlus } from "lucide-react";

import { PageReveal } from "@/components/motion";
import {
  DaftarBebanMengajar,
  type BarisBebanMengajar,
} from "@/components/beban-mengajar/daftar-beban-mengajar";
import {
  DaftarWaliKelas,
  type BarisWaliKelas,
} from "@/components/beban-mengajar/daftar-wali-kelas";
import { FormBebanMengajarBaru } from "@/components/beban-mengajar/form-beban-mengajar-baru";
import { FormWaliKelas } from "@/components/beban-mengajar/form-wali-kelas";
import { KonteksGuru } from "@/components/beban-mengajar/konteks-guru";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import {
  PanelTahunAjaranKosong,
  StationPanel,
  TelemetryBar,
} from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import {
  getBebanMengajarSaya,
  listBebanMengajar,
  type Semester,
} from "@/db/queries/beban-mengajar";
import { listPtk } from "@/db/queries/akses";
import { listMataPelajaran } from "@/db/queries/mata-pelajaran";
import { listRombonganBelajar } from "@/db/queries/rombongan-belajar";
import {
  getSemesterAktif,
  getTahunAjaranAktif,
} from "@/db/queries/tahun-ajaran";
import { listTingkat } from "@/db/queries/tingkat";
import {
  getWaliKelasSaya,
  listWaliKelas,
} from "@/db/queries/wali-kelas";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  hapusBebanMengajarAction,
  hapusWaliKelasAction,
  simpanBebanMengajarBaruAction,
  upsertWaliKelasAction,
} from "./actions";

export const dynamic = "force-dynamic";

async function loadBebanMengajarContext(
  orgId: string,
  myPtkId: string | null,
  isGuruContext: boolean
) {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const [taAktif, semester] = await Promise.all([
      getTahunAjaranAktif(tx),
      getSemesterAktif(tx),
    ]);

    if (!taAktif || !semester) {
      return null;
    }

    const [bebanRows, waliRows, ptks, mapel, rombels, tingkats] =
      await Promise.all([
        isGuruContext && myPtkId
          ? getBebanMengajarSaya(tx, myPtkId, taAktif.id, semester)
          : listBebanMengajar(tx, {
              tahunAjaranId: taAktif.id,
              semester,
              limit: 500,
            }),
        isGuruContext && myPtkId
          ? getWaliKelasSaya(tx, myPtkId, taAktif.id, semester)
          : listWaliKelas(tx, {
              tahunAjaranId: taAktif.id,
              semester,
              limit: 500,
            }),
        listPtk(tx, 500),
        listMataPelajaran(tx),
        listRombonganBelajar(tx, taAktif.id, 500),
        listTingkat(tx),
      ]);

    return {
      taAktif,
      semester,
      beban: bebanRows,
      wali: waliRows,
      ptks,
      mapel,
      rombels,
      tingkats,
    };
  });
}

function BebanMengajarPeriodeKosong({
  orgName,
  labelPeran,
}: {
  orgName: string;
  labelPeran: string;
}) {
  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.bebanMengajar}
        stationLabel="Penugasan"
        title="Beban Mengajar"
        description={`Penugasan guru dan penetapan wali kelas pada ${orgName}.`}
        badges={<span className="sr-only">Peran: {labelPeran}</span>}
      />
      <PageReveal delay={2}>
        <PanelTahunAjaranKosong
          line="academic"
          message="Aktifkan Tahun Ajaran terlebih dahulu sebelum menugaskan guru dan wali kelas."
        />
      </PageReveal>
    </div>
  );
}

type BebanMengajarData = NonNullable<
  Awaited<ReturnType<typeof loadBebanMengajarContext>>
>;

function buildBarisBebanDanWali(data: BebanMengajarData) {
  const ptkNama = new Map(data.ptks.map((p) => [p.id, p.nama]));
  const mapelNama = new Map(data.mapel.map((m) => [m.id, m.nama]));
  const rombelNama = new Map(data.rombels.map((r) => [r.id, r.nama]));
  const tingkatNama = new Map(data.tingkats.map((t) => [t.id, t.nama]));

  const barisBeban: BarisBebanMengajar[] = data.beban.map((b) => ({
    id: b.id,
    ptkNama: ptkNama.get(b.ptkId) ?? "—",
    mataPelajaranNama: mapelNama.get(b.mataPelajaranId) ?? "—",
    targetNama: b.rombonganBelajarId
      ? rombelNama.get(b.rombonganBelajarId) ?? "—"
      : b.tingkatId
        ? tingkatNama.get(b.tingkatId) ?? "—"
        : "—",
    semester: data.semester as Semester,
  }));

  const barisWali: BarisWaliKelas[] = data.wali.map((w) => ({
    id: w.id,
    ptkNama: ptkNama.get(w.ptkId) ?? "—",
    rombonganBelajarNama: rombelNama.get(w.rombonganBelajarId) ?? "—",
  }));

  return { barisBeban, barisWali };
}

function BebanMengajarManagementView({
  orgName,
  bolehKelola,
  butuhPtk,
  periodBadges,
  data,
  barisBeban,
  barisWali,
}: {
  orgName: string;
  bolehKelola: boolean;
  butuhPtk: boolean;
  periodBadges: ReactNode;
  data: BebanMengajarData;
  barisBeban: BarisBebanMengajar[];
  barisWali: BarisWaliKelas[];
}) {
  const coveredRombelIds = new Set(
    data.beban.map((b) => b.rombonganBelajarId).filter(Boolean)
  );
  const mapelCountByRombel: Record<string, number> = {};
  for (const row of barisBeban) {
    mapelCountByRombel[row.targetNama] = (mapelCountByRombel[row.targetNama] ?? 0) + 1;
  }
  const tingkatNamaById = new Map(data.tingkats.map((t) => [t.id, t.nama]));
  const tingkatByRombel: Record<string, string> = {};
  for (const r of data.rombels) {
    const namaTingkat = tingkatNamaById.get(r.tingkatId);
    if (namaTingkat) tingkatByRombel[r.nama] = namaTingkat;
  }
  const coveredRombels = coveredRombelIds.size;
  const totalRombels = data.rombels.length;
  const missingRombels = Math.max(0, totalRombels - coveredRombels);

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.bebanMengajar}
        stationLabel="Beban Mengajar"
        title="Beban Mengajar"
        description={`Penugasan mata pelajaran per PTK serta penetapan wali kelas untuk ${orgName}${bolehKelola ? "." : " (hanya baca)."}`}
        actions={
          bolehKelola ? (
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild size="sm" className="w-full px-2.5 text-xs sm:w-auto sm:px-3 sm:text-sm">
                <a href="#form-beban-mengajar">
                  <Plus className="size-4" aria-hidden="true" />
                  <span className="sm:hidden">Beban Ajar</span>
                  <span className="hidden sm:inline">Tambah Beban Mengajar</span>
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="w-full px-2.5 text-xs sm:w-auto sm:px-3 sm:text-sm">
                <a href="#form-wali-kelas">
                  <UserPlus className="size-4" aria-hidden="true" />
                  <span className="sm:hidden">Wali Kelas</span>
                  <span className="hidden sm:inline">Tetapkan Wali Kelas</span>
                </a>
              </Button>
            </div>
          ) : undefined
        }
        badges={periodBadges}
      />

      {totalRombels > 0 ? (
        <PageReveal delay={1}>
          <TelemetryBar
            title="Cakupan Penugasan Mata Pelajaran"
            totalLabel={`${coveredRombels}/${totalRombels} rombel · ${barisWali.length}/${totalRombels} wali kelas`}
            ariaLabel={`Cakupan penugasan: ${coveredRombels} rombel memiliki penugasan, ${missingRombels} rombel belum ditugaskan`}
            segments={[
              {
                id: "terisi",
                label: "Rombel Terjadwal",
                value: coveredRombels,
                barClass: "bg-line-academic",
              },
              {
                id: "belum",
                label: "Belum Terjadwal",
                value: missingRombels,
                barClass: "bg-warning/75",
                dotClass: "bg-warning",
              },
            ]}
          />
        </PageReveal>
      ) : null}

      {butuhPtk && (
        <PageReveal delay={2}>
          <StationPanel className="flex items-start gap-3 border-warning/40 bg-warning-muted text-on-warning-muted">
            <UserCog className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p className="text-sm">
              Hubungi admin untuk menghubungkan akun PTK Anda agar dapat
              melihat Beban Mengajar dan Wali Kelas milik Anda.
            </p>
          </StationPanel>
        </PageReveal>
      )}

      <PageReveal delay={2} className="flex flex-col gap-3">
        <LineHeader
          line="academic"
          title="Daftar Beban Mengajar"
          count={`${barisBeban.length} penugasan`}
        />
        <DaftarBebanMengajar
          beban={barisBeban}
          bolehKelola={bolehKelola}
          hapusAction={hapusBebanMengajarAction}
        />
      </PageReveal>

      <PageReveal delay={3} className="flex flex-col gap-3">
        <LineHeader
          line="academic"
          title="Daftar Wali Kelas"
          count={`${barisWali.length} rombel`}
        />
        <DaftarWaliKelas
          wali={barisWali}
          bolehKelola={bolehKelola}
          hapusAction={hapusWaliKelasAction}
          mapelCountByRombel={mapelCountByRombel}
          tingkatByRombel={tingkatByRombel}
        />
      </PageReveal>

      {bolehKelola && (
        <PageReveal
          id="form-beban-mengajar"
          className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start"
        >
          <FormBebanMengajarBaru
            action={simpanBebanMengajarBaruAction}
            ptks={data.ptks}
            mapel={data.mapel}
            rombels={data.rombels}
            tingkats={data.tingkats}
          />
          <div id="form-wali-kelas">
            <FormWaliKelas
              action={upsertWaliKelasAction}
              ptks={data.ptks}
              rombels={data.rombels}
            />
          </div>
        </PageReveal>
      )}
    </div>
  );
}

/**
 * Manajemen Beban Mengajar + Wali Kelas — server-rendered management surface.
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return (
      <PilihSatuanPendidikan memberships={[...akses.memberships]} />
    );
  }
  if (!akses.boleh("beban_mengajar:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehKelola = akses.boleh("beban_mengajar:buat").diizinkan;
  const myPtkId = akses.pengguna?.ptkId ?? null;
  const isGuruContext = myPtkId !== null && !bolehKelola;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  const data = await loadBebanMengajarContext(
    akses.membership.orgId,
    myPtkId,
    isGuruContext
  );

  if (!data) {
    return (
      <BebanMengajarPeriodeKosong
        orgName={akses.membership.orgName}
        labelPeran={labelPeran}
      />
    );
  }

  const { barisBeban, barisWali } = buildBarisBebanDanWali(data);
  const labelSemester = data.semester === "ganjil" ? "Ganjil" : "Genap";

  const periodBadges = (
    <>
      <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
        TA {data.taAktif.nama} · {labelSemester}
      </span>
      <span className="sr-only">Peran: {labelPeran}</span>
    </>
  );

  if (isGuruContext) {
    return (
      <div className="flex flex-col gap-4 md:gap-5">
        <StationPageHeader
          line="academic"
          code={STASIUN_KODE.bebanMengajar}
          stationLabel="Konteks Saya"
          title="Beban Mengajar"
          description="Ringkasan penugasan mengajar dan perwalian kelas Anda pada periode aktif (hanya baca)."
          badges={periodBadges}
        />
        <PageReveal delay={2}>
          <KonteksGuru beban={barisBeban} wali={barisWali} />
        </PageReveal>
      </div>
    );
  }

  const butuhPtk =
    !bolehKelola &&
    myPtkId === null &&
    (akses.membership.roleSlug === "guru" ||
      akses.membership.roleSlug === "wali_kelas");

  return (
    <BebanMengajarManagementView
      orgName={akses.membership.orgName}
      bolehKelola={bolehKelola}
      butuhPtk={butuhPtk}
      periodBadges={periodBadges}
      data={data}
      barisBeban={barisBeban}
      barisWali={barisWali}
    />
  );
}
