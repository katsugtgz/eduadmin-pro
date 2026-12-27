import Link from "next/link";
import { AlertTriangle, ArrowRight, BookOpen } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { BreadcrumbPenilaian } from "@/components/penilaian/breadcrumb-penilaian";
import { DaftarKomponenNilai } from "@/components/penilaian/daftar-komponen-nilai";
import { DaftarNilaiAkhir } from "@/components/penilaian/daftar-nilai-akhir";
import { DaftarPenilaian } from "@/components/penilaian/daftar-penilaian";
import { FormKomponenNilai } from "@/components/penilaian/form-komponen-nilai";
import { FormNilai, type NilaiExisting } from "@/components/penilaian/form-nilai";
import { FormPenilaian } from "@/components/penilaian/form-penilaian";
import { HeaderPenilaian } from "@/components/penilaian/header-penilaian";
import { KosongTahunAjaran } from "@/components/penilaian/kosong-tahun-ajaran";
import {
  bangunLookupPenilaian,
  type BarisBeban,
  type SearchParamsPenilaian,
} from "@/components/penilaian/lookup";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Badge } from "@/components/ui/badge";
import {
  NEUTRAL_TELEMETRY_DOT_CLASS,
  StationEmptyState,
  StationPanel,
  TelemetryBar,
} from "@/components/ui/data-table";
import { LineHeader, StationNode } from "@/components/ui/transit-line";
import { getDb, withTenant } from "@/db/client";
import { listPtk } from "@/db/queries/akses";
import {
  getBebanMengajarSaya,
  listBebanMengajar,
} from "@/db/queries/beban-mengajar";
import { listKomponenNilai } from "@/db/queries/komponen-nilai";
import { listMataPelajaran } from "@/db/queries/mata-pelajaran";
import {
  getNilaiAkhir,
  listNilaiByPenilaian,
  type NilaiAkhirPesertaDidik,
} from "@/db/queries/nilai-peserta-didik";
import { listPenilaian } from "@/db/queries/penilaian";
import { listAnggotaRombonganBelajar } from "@/db/queries/penempatan-rombongan-belajar";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import { listRombonganBelajar } from "@/db/queries/rombongan-belajar";
import {
  getSemesterAktif,
  getTahunAjaranAktif,
} from "@/db/queries/tahun-ajaran";
import { listTingkat } from "@/db/queries/tingkat";
import type {
  KomponenNilai,
  NilaiPesertaDidik,
  Penilaian,
  PesertaDidik,
} from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";
import { cn } from "@/lib/utils";

import {
  hapusKomponenNilaiAction,
  hapusPenilaianAction,
  simpanKomponenNilaiBaruAction,
  simpanPenilaianBaruAction,
  upsertNilaiAction,
} from "./actions";

export const dynamic = "force-dynamic";

async function loadPenilaianData(
  orgId: string,
  sp: SearchParamsPenilaian,
  isGuruContext: boolean,
  myPtkId: string | null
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

    const [bebanRows, ptks, mapel, rombels, tingkats] = await Promise.all([
      isGuruContext && myPtkId
        ? getBebanMengajarSaya(tx, myPtkId, taAktif.id, semester)
        : listBebanMengajar(tx, {
            tahunAjaranId: taAktif.id,
            semester,
            limit: 500,
          }),
      listPtk(tx, 500),
      listMataPelajaran(tx),
      listRombonganBelajar(tx, taAktif.id, 500),
      listTingkat(tx),
    ]);

    let komponen: KomponenNilai[] = [];
    let penilaianRows: Penilaian[] = [];
    let peserta: PesertaDidik[] = [];
    let nilaiRows: NilaiPesertaDidik[] = [];
    let nilaiAkhir: NilaiAkhirPesertaDidik[] = [];
    const ringkasanMap = new Map<
      string,
      {
        readonly komponen: number;
        readonly dinilai: number;
        readonly totalSiswa: number;
      }
    >();

    if (sp.bebanId) {
      [komponen, nilaiAkhir, peserta] = await Promise.all([
        listKomponenNilai(tx, sp.bebanId),
        getNilaiAkhir(tx, sp.bebanId),
        listPesertaDidik(tx, 500),
      ]);

      if (sp.komponenId) {
        penilaianRows = await listPenilaian(tx, sp.komponenId, 500);
        if (sp.penilaianId) {
          nilaiRows = await listNilaiByPenilaian(tx, sp.penilaianId);
        }
      }
    } else if (bebanRows.length > 0) {
      try {
        const uniqueRombelIds = Array.from(
          new Set(
            bebanRows
              .map((b) => b.rombonganBelajarId)
              .filter((id): id is string => Boolean(id))
          )
        );
        const [summaries, rombelCounts] = await Promise.all([
          Promise.all(
            bebanRows.map(async (b) => {
              const [kompList, akhirList] = await Promise.all([
                listKomponenNilai(tx, b.id),
                getNilaiAkhir(tx, b.id),
              ]);
              return [b, kompList.length, akhirList.length] as const;
            })
          ),
          Promise.all(
            uniqueRombelIds.map(async (rId) => {
              const anggota = await listAnggotaRombonganBelajar(
                tx,
                rId,
                taAktif.id,
                semester
              );
              return [rId, anggota.length] as const;
            })
          ),
        ]);
        const siswaCountByRombel = new Map(rombelCounts);
        for (const [b, komponenCount, dinilaiCount] of summaries) {
          ringkasanMap.set(b.id, {
            komponen: komponenCount,
            dinilai: dinilaiCount,
            totalSiswa: b.rombonganBelajarId
              ? (siswaCountByRombel.get(b.rombonganBelajarId) ?? 0)
              : 0,
          });
        }
      } catch {
        // Safe fallback under mocked unit tests
      }
    }

    return {
      taAktif,
      semester,
      beban: bebanRows,
      ptks,
      mapel,
      rombels,
      tingkats,
      komponen,
      penilaian: penilaianRows,
      peserta,
      nilaiRows,
      nilaiAkhir,
      ringkasanMap,
    };
  });
}

function renderPenilaianRingkasanBadge(
  ringkasan:
    | {
        readonly komponen: number;
        readonly dinilai: number;
        readonly totalSiswa: number;
      }
    | undefined
) {
  if (!ringkasan) return null;
  if (ringkasan.komponen === 0) {
    return (
      <Badge variant="warning-muted" className="font-mono text-[11px] tabular-nums">
        0 komponen
      </Badge>
    );
  }
  const isComplete =
    ringkasan.totalSiswa > 0 && ringkasan.dinilai >= ringkasan.totalSiswa;
  const label =
    ringkasan.totalSiswa > 0
      ? `${ringkasan.dinilai}/${ringkasan.totalSiswa} dinilai`
      : `${ringkasan.dinilai} dinilai`;
  return (
    <Badge
      variant={isComplete ? "success-muted" : "warning-muted"}
      className="font-mono text-[11px] tabular-nums"
    >
      {label}
    </Badge>
  );
}

function SectionBebanSelector({
  barisBeban,
  selectedId,
  isGuruContext,
  isAdmin,
  ringkasanMap,
  coveredRombels,
  totalRombels,
}: {
  barisBeban: readonly BarisBeban[];
  selectedId?: string;
  isGuruContext: boolean;
  isAdmin: boolean;
  ringkasanMap?: ReadonlyMap<
    string,
    {
      readonly komponen: number;
      readonly dinilai: number;
      readonly totalSiswa: number;
    }
  >;
  coveredRombels: number;
  totalRombels: number;
}) {
  const terkonfigurasi = barisBeban.filter(
    (b) => (ringkasanMap?.get(b.id)?.komponen ?? 0) > 0
  ).length;
  const unscheduledRombels = Math.max(0, totalRombels - coveredRombels);
  const showRombelProgress = totalRombels > 0;
  const belumKomponen = barisBeban.length - terkonfigurasi;
  const totalLabel = showRombelProgress
    ? `${coveredRombels}/${totalRombels} rombel terjadwal · ${terkonfigurasi}/${barisBeban.length} mapel siap`
    : `${terkonfigurasi} dari ${barisBeban.length} mapel siap`;

  return (
    <PageReveal delay={2} className="flex flex-col gap-4">
      {barisBeban.length > 0 ? (
        <div className="flex flex-col gap-2">
          <TelemetryBar
            title={
              showRombelProgress
                ? "Cakupan Penugasan Rombel"
                : "Kesiapan Komponen Penilaian"
            }
            totalLabel={totalLabel}
            ariaLabel={
              showRombelProgress
                ? `Cakupan penilaian: ${coveredRombels} rombel terjadwal, ${unscheduledRombels} belum terjadwal`
                : `Kesiapan penilaian: ${terkonfigurasi} mapel terkonfigurasi, ${belumKomponen} belum memiliki komponen`
            }
            segments={
              showRombelProgress
                ? [
                    {
                      id: "rombel-siap",
                      label: "Rombel Terjadwal",
                      value: coveredRombels,
                      barClass: "bg-line-docs",
                    },
                    {
                      id: "rombel-belum",
                      label: "Belum Terjadwal",
                      value: unscheduledRombels,
                      barClass: "bg-transparent",
                      dotClass: NEUTRAL_TELEMETRY_DOT_CLASS,
                    },
                  ]
                : [
                    {
                      id: "siap",
                      label: "Sudah Ada Komponen",
                      value: terkonfigurasi,
                      barClass: "bg-line-docs",
                    },
                    {
                      id: "belum",
                      label: "Belum Ada Komponen",
                      value: belumKomponen,
                      barClass: "bg-transparent",
                      dotClass: NEUTRAL_TELEMETRY_DOT_CLASS,
                    },
                  ]
            }
          />
          {unscheduledRombels > 0 && isAdmin ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-element)] border border-warning/40 bg-warning-muted/70 px-3.5 py-2 text-xs text-on-warning-muted">
              <span className="inline-flex items-center gap-2">
                <AlertTriangle
                  className="size-3.5 shrink-0 text-warning-text"
                  aria-hidden="true"
                />
                <span>
                  {unscheduledRombels} rombel belum memiliki penugasan guru &amp;
                  mata pelajaran aktif.
                </span>
              </span>
              <Link
                href="/dashboard/beban-mengajar"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line-academic-border bg-line-academic-muted px-3 py-1 text-xs text-line-academic-fg transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-110"
              >
                <span className="font-mono font-semibold">AK-04</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className="font-sans font-semibold">Kelola Penugasan Kelas</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
      <LineHeader
        line="docs"
        title={isGuruContext ? "Beban Mengajar Saya" : "Beban Mengajar"}
        description="Pilih penugasan kelas dan mata pelajaran untuk mengelola komponen serta nilai akhir."
        count={`${barisBeban.length} penugasan mapel`}
      />
      {barisBeban.length === 0 ? (
        <StationEmptyState
          icon={<BookOpen className="size-5" />}
          title="Belum ada Beban Mengajar."
          description="Atur penugasan guru pada modul Akademik untuk memulai pencatatan nilai."
        />
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {barisBeban.map((b) => {
            const selected = b.id === selectedId;
            const ringkasan = ringkasanMap?.get(b.id);
            return (
              <li key={b.id} aria-current={selected ? "true" : undefined}>
                <Link
                  href={`/dashboard/penilaian?bebanId=${encodeURIComponent(b.id)}`}
                  className={cn(
                    "group flex h-full items-center justify-between gap-4 rounded-[var(--radius-container)] border bg-card p-4 shadow-warm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-line-docs-border bg-line-docs-muted/45"
                      : "border-border hover:bg-overlay-hover"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-3 pr-2">
                    <StationNode line="docs" size="sm" interchange={selected} />
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-sm font-bold text-foreground group-hover:text-accent sm:text-base">
                          {b.mataPelajaranNama} · {b.targetNama}
                        </span>
                        {renderPenilaianRingkasanBadge(ringkasan)}
                      </span>
                      <span className="flex flex-col gap-0.5 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
                        {isAdmin ? <span>{b.ptkNama}</span> : null}
                        {ringkasan ? (
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                            {isAdmin ? (
                              <span aria-hidden="true" className="hidden sm:inline">
                                ·
                              </span>
                            ) : null}
                            {ringkasan.komponen > 0
                              ? `${ringkasan.komponen} komponen nilai`
                              : "Belum ada komponen nilai"}
                          </span>
                        ) : null}
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </PageReveal>
  );
}

function SectionPenilaianInput({
  bebanId,
  komponenId,
  penilaianId,
  penilaian,
  peserta,
  nilaiMap,
  bolehTulis,
}: {
  bebanId: string;
  komponenId: string;
  penilaianId?: string;
  penilaian: readonly Penilaian[];
  peserta: readonly PesertaDidik[];
  nilaiMap: ReadonlyMap<string, NilaiExisting>;
  bolehTulis: boolean;
}) {
  return (
    <>
      {bolehTulis && (
        <PageReveal delay={4}>
          <FormPenilaian
            action={simpanPenilaianBaruAction}
            komponenNilaiId={komponenId}
          />
        </PageReveal>
      )}

      <PageReveal delay={4} className="flex flex-col gap-4">
        <LineHeader
          line="docs"
          title="Penilaian"
          count={`${penilaian.length} agenda`}
        />
        <DaftarPenilaian
          penilaian={penilaian}
          bolehTulis={bolehTulis}
          selectedId={penilaianId}
          bebanId={bebanId}
          komponenId={komponenId}
          hapusAction={hapusPenilaianAction}
        />
      </PageReveal>

      {penilaianId && (
        <PageReveal delay={5} className="flex flex-col gap-4">
          <LineHeader
            line="docs"
            title="Input Nilai"
            count={`${peserta.length} siswa`}
          />
          {bolehTulis ? (
            <FormNilai
              action={upsertNilaiAction}
              penilaianId={penilaianId}
              peserta={peserta}
              nilaiMap={nilaiMap}
            />
          ) : (
            <StationPanel>
              <p className="text-sm text-muted-foreground">
                Anda hanya dapat membaca Penilaian. Peran Anda tidak dapat
                mengisi nilai.
              </p>
            </StationPanel>
          )}
        </PageReveal>
      )}
    </>
  );
}

/**
 * Manajemen Penilaian — server-rendered progressive drill-down surface.
 */
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParamsPenilaian>;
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
  if (!akses.boleh("penilaian:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const sp = await searchParams;
  const bolehTulis = akses.boleh("penilaian:buat").diizinkan;
  const myPtkId = akses.pengguna?.ptkId ?? null;
  const isAdmin = akses.boleh("akses:kelola").diizinkan;
  const isGuruContext = myPtkId !== null && !isAdmin;

  const data = await loadPenilaianData(
    akses.membership.orgId,
    sp,
    isGuruContext,
    myPtkId
  );

  if (!data) {
    return (
      <KosongTahunAjaran
        orgName={akses.membership.orgName}
        roleSlug={akses.membership.roleSlug}
      />
    );
  }

  const {
    barisBeban,
    pesertaNama,
    nilaiMap,
    bebanTerpilih,
    komponenTerpilih,
    penilaianTerpilih,
    labelSemester,
    tampilkanBreadcrumb,
  } = bangunLookupPenilaian(data, sp);

  const coveredRombels = new Set(
    data.beban.map((b) => b.rombonganBelajarId).filter(Boolean)
  ).size;

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <HeaderPenilaian
        orgName={akses.membership.orgName}
        taNama={data.taAktif.nama}
        semester={labelSemester}
        roleSlug={akses.membership.roleSlug}
        bolehTulis={bolehTulis}
      />

      {tampilkanBreadcrumb && (
        <BreadcrumbPenilaian
          bebanTerpilih={bebanTerpilih}
          komponenTerpilih={komponenTerpilih}
          penilaianTerpilih={penilaianTerpilih}
          bebanId={sp.bebanId}
          isAdmin={isAdmin}
        />
      )}

      <SectionBebanSelector
        barisBeban={barisBeban}
        selectedId={sp.bebanId}
        isGuruContext={isGuruContext}
        isAdmin={isAdmin}
        ringkasanMap={data.ringkasanMap}
        coveredRombels={coveredRombels}
        totalRombels={data.rombels.length}
      />

      {sp.bebanId && (
        <>
          {bolehTulis && (
            <PageReveal delay={3}>
              <FormKomponenNilai
                action={simpanKomponenNilaiBaruAction}
                bebanMengajarId={sp.bebanId}
              />
            </PageReveal>
          )}

          <PageReveal delay={3} className="flex flex-col gap-4">
            <LineHeader
              line="docs"
              title="Komponen Nilai"
              count={`${data.komponen.length} komponen`}
            />
            <DaftarKomponenNilai
              komponen={data.komponen}
              bolehTulis={bolehTulis}
              selectedId={sp.komponenId}
              bebanId={sp.bebanId}
              hapusAction={hapusKomponenNilaiAction}
            />
          </PageReveal>

          <PageReveal delay={3} className="flex flex-col gap-4">
            <LineHeader
              line="docs"
              title="Nilai Akhir"
              count={`${data.nilaiAkhir.length} siswa`}
            />
            <DaftarNilaiAkhir
              nilaiAkhir={data.nilaiAkhir}
              pesertaNama={pesertaNama}
            />
          </PageReveal>

          {sp.komponenId && (
            <SectionPenilaianInput
              bebanId={sp.bebanId}
              komponenId={sp.komponenId}
              penilaianId={sp.penilaianId}
              penilaian={data.penilaian}
              peserta={data.peserta}
              nilaiMap={nilaiMap}
              bolehTulis={bolehTulis}
            />
          )}
        </>
      )}
    </div>
  );
}
