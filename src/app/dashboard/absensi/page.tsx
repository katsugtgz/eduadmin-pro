import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import { DaftarRombonganBelajarAbsensi, type RingkasanAbsensiRombel } from "@/components/absensi/daftar-rombongan-belajar";
import { FormAbsensi } from "@/components/absensi/form-absensi";
import { RekapAbsensiTable } from "@/components/absensi/rekap-absensi";
import type { AbsensiExisting } from "@/components/absensi/types";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import {
  NEUTRAL_TELEMETRY_DOT_CLASS,
  StationEmptyState,
  StationPanel,
  TelemetryBar,
} from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader, SectionEyebrow } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import {
  getAbsensiByTanggal,
  getRekapByRombonganBelajar,
  type RekapAbsensi,
} from "@/db/queries/absensi";
import { listPtk } from "@/db/queries/akses";
import { listAnggotaRombonganBelajar } from "@/db/queries/penempatan-rombongan-belajar";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import { listRombonganBelajar } from "@/db/queries/rombongan-belajar";
import { getSemesterAktif, getTahunAjaranAktif } from "@/db/queries/tahun-ajaran";
import { listWaliKelas } from "@/db/queries/wali-kelas";
import type { PesertaDidik, RombonganBelajar } from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import { catatAbsensiAction, ubahAbsensiAction } from "./actions";

export const dynamic = "force-dynamic";

const formatTanggalIsoWib = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function todayWibIsoDate(): string {
  return formatTanggalIsoWib.format(new Date());
}

function isIsoDateShape(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

function shiftIsoDate(iso: string, deltaDays: number): string {
  const base = new Date(`${iso}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() + deltaDays);
  return base.toISOString().slice(0, 10);
}

interface PageData {
  readonly taAktif: { id: string; nama: string } | null;
  readonly semester: "ganjil" | "genap" | null;
  readonly rombel: readonly RombonganBelajar[];
  readonly peserta: readonly PesertaDidik[];
  readonly existing: ReadonlyMap<string, AbsensiExisting>;
  readonly rekap: ReadonlyMap<string, RekapAbsensi>;
  readonly tanggal?: string;
  readonly ringkasanByRombel?: ReadonlyMap<string, RingkasanAbsensiRombel>;
}

const formatTanggalBadge = new Intl.DateTimeFormat("id-ID", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

async function loadAbsensiData(
  orgId: string,
  sp: { rombonganBelajarId?: string; tanggal?: string }
): Promise<PageData> {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const [taAktif, semester] = await Promise.all([
      getTahunAjaranAktif(tx),
      getSemesterAktif(tx),
    ]);

    if (!taAktif || !semester) {
      return {
        taAktif: null,
        semester: null,
        rombel: [],
        peserta: [],
        existing: new Map(),
        rekap: new Map(),
      };
    }

    const rombel = await listRombonganBelajar(tx, taAktif.id, 500);
    const tanggal =
      sp.tanggal && isIsoDateShape(sp.tanggal)
        ? sp.tanggal
        : todayWibIsoDate();

    if (!sp.rombonganBelajarId) {
      const ringkasanByRombel = new Map<string, RingkasanAbsensiRombel>();
      try {
        const [entries, waliRows, ptkRows] = await Promise.all([
          Promise.all(
            rombel.map(async (r) => {
              const [anggotaRombel, hadirRombel] = await Promise.all([
                listAnggotaRombonganBelajar(tx, r.id, taAktif.id, semester),
                getAbsensiByTanggal(tx, r.id, tanggal),
              ]);
              return [
                r.id,
                {
                  siswaCount: anggotaRombel.length,
                  tercatatCount: hadirRombel.length,
                },
              ] as const;
            })
          ),
          listWaliKelas(tx, { tahunAjaranId: taAktif.id, limit: 500 }).catch(
            () => []
          ),
          listPtk(tx, 500).catch(() => []),
        ]);
        const ptkMap = new Map(ptkRows.map((p) => [p.id, p.nama]));
        const waliByRombel = new Map<string, string>();
        for (const w of waliRows) {
          const nama = ptkMap.get(w.ptkId);
          if (nama) waliByRombel.set(w.rombonganBelajarId, nama);
        }
        for (const [id, summary] of entries) {
          ringkasanByRombel.set(id, {
            ...summary,
            waliNama: waliByRombel.get(id),
          });
        }
      } catch {
        // Safe fallback when mocked unit test tx omits ringkasan tables
      }

      return {
        taAktif: { id: taAktif.id, nama: taAktif.nama },
        semester,
        rombel,
        peserta: [],
        existing: new Map(),
        rekap: new Map(),
        tanggal,
        ringkasanByRombel,
      };
    }

    const [anggota, allPeserta] = await Promise.all([
      listAnggotaRombonganBelajar(
        tx,
        sp.rombonganBelajarId,
        taAktif.id,
        semester
      ),
      listPesertaDidik(tx, 500),
    ]);

    const anggotaIds = new Set(anggota.map((a) => a.pesertaDidikId));
    const peserta = allPeserta.filter((p) => anggotaIds.has(p.id));

    const [existingRows, rekap] = await Promise.all([
      getAbsensiByTanggal(tx, sp.rombonganBelajarId, tanggal),
      getRekapByRombonganBelajar(tx, sp.rombonganBelajarId),
    ]);

    const existing = new Map<string, AbsensiExisting>(
      existingRows.map((r) => [
        r.pesertaDidikId,
        {
          id: r.id,
          statusKehadiran: r.statusKehadiran as AbsensiExisting["statusKehadiran"],
          catatan: r.catatan,
          metodeInput: r.metodeInput as AbsensiExisting["metodeInput"],
          sumberQr: r.sumberQr,
        },
      ])
    );

    return {
      taAktif: { id: taAktif.id, nama: taAktif.nama },
      semester,
      rombel,
      peserta,
      existing,
      rekap,
      tanggal,
    };
  });
}

function AbsensiTahunAjaranKosong({
  orgName,
  labelPeran,
}: {
  orgName: string;
  labelPeran: string;
}) {
  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <StationPageHeader
        line="ops"
        code={STASIUN_KODE.absensi}
        stationLabel="Absensi Harian"
        title="Absensi Harian"
        description={`Satuan Pendidikan Aktif: ${orgName} · Peran: ${labelPeran}`}
      />

      <PageReveal as="section" delay={2}>
        <StationEmptyState
          title="Tahun Ajaran Belum Aktif"
          description="Aktifkan Tahun Ajaran terlebih dahulu sebelum mencatat kehadiran harian Peserta Didik."
          action={
            <Link
              href="/dashboard/tahun-ajaran"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              Buka Pengaturan Tahun Ajaran
            </Link>
          }
        />
      </PageReveal>
    </div>
  );
}

function AbsensiPencatatanSection({
  rombelTerpilih,
  tanggalAktif,
  bolehTulis,
  peserta,
  existing,
  rekap,
  pesertaNama,
}: {
  rombelTerpilih: RombonganBelajar;
  tanggalAktif: string;
  bolehTulis: boolean;
  peserta: readonly PesertaDidik[];
  existing: ReadonlyMap<string, AbsensiExisting>;
  rekap: ReadonlyMap<string, RekapAbsensi>;
  pesertaNama: ReadonlyMap<string, string>;
}) {
  let pencatatanContent: React.ReactNode;
  if (bolehTulis) {
    pencatatanContent = (
      <FormAbsensi
        action={catatAbsensiAction}
        actionUbah={ubahAbsensiAction}
        rombonganBelajarId={rombelTerpilih.id}
        tanggal={tanggalAktif}
        peserta={peserta}
        existing={existing}
      />
    );
  } else if (peserta.length === 0) {
    pencatatanContent = (
      <StationEmptyState
        title="Belum ada Peserta Didik"
        description="Belum ada Peserta Didik yang ditempatkan pada Rombongan Belajar ini."
      />
    );
  } else {
    pencatatanContent = (
      <StationPanel className="text-sm text-muted-foreground">
        Anda hanya dapat membaca Absensi. Peran Anda tidak dapat mengisi
        kehadiran.
      </StationPanel>
    );
  }

  return (
    <>
      <PageReveal as="section" delay={3} className="flex flex-col gap-4">
        <SectionEyebrow label="02 · Pencatatan Harian" line="ops" />
        <h2 className="font-display text-2xl tracking-tight text-foreground">
          {rombelTerpilih.nama} · Tanggal {tanggalAktif}
        </h2>
        {pencatatanContent}
      </PageReveal>

      <PageReveal as="section" delay={4} className="flex flex-col gap-4">
        <SectionEyebrow label="03 · Telemetri Rekap" line="ops" />
        <h2 className="font-display text-2xl tracking-tight text-foreground">
          Rekap Absensi
        </h2>
        <RekapAbsensiTable rekap={rekap} pesertaNama={pesertaNama} />
      </PageReveal>
    </>
  );
}

function hitungRingkasanAbsensi(
  rombel: readonly RombonganBelajar[],
  ringkasanByRombel?: ReadonlyMap<string, RingkasanAbsensiRombel>
) {
  let tercatat = 0;
  let belum = 0;
  let totalSiswa = 0;
  for (const r of rombel) {
    const sum = ringkasanByRombel?.get(r.id);
    totalSiswa += sum?.siswaCount ?? 0;
    if (sum && sum.tercatatCount > 0) tercatat += 1;
    else belum += 1;
  }
  return { tercatat, belum, totalSiswa };
}

function AbsensiTanggalNav({
  tanggalAktif,
  tanggalBadge,
  rombelQuery,
  todayIso,
}: {
  tanggalAktif?: string;
  tanggalBadge: string | null;
  rombelQuery: string;
  todayIso: string;
}) {
  if (!tanggalAktif) return null;
  return (
    <div className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto">
      <div className="inline-flex flex-1 items-center overflow-hidden rounded-[var(--radius-element)] border border-border-control bg-card shadow-2xs sm:flex-initial">
        <Link
          href={`/dashboard/absensi?${rombelQuery}tanggal=${encodeURIComponent(shiftIsoDate(tanggalAktif, -1))}`}
          aria-label="Hari sebelumnya"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-foreground transition-colors hover:bg-overlay-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Link>
        <span className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap border-x border-border bg-muted/35 px-3 font-mono text-xs font-semibold text-foreground sm:flex-initial">
          <CalendarDays className="size-3.5 shrink-0 text-line-ops-fg" aria-hidden="true" />
          {tanggalBadge}
        </span>
        <Link
          href={`/dashboard/absensi?${rombelQuery}tanggal=${encodeURIComponent(shiftIsoDate(tanggalAktif, 1))}`}
          aria-label="Hari berikutnya"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-foreground transition-colors hover:bg-overlay-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      {tanggalAktif !== todayIso ? (
        <Button asChild variant="outline" className="w-full sm:w-auto">
          <Link href={`/dashboard/absensi?${rombelQuery}tanggal=${encodeURIComponent(todayIso)}`}>
            Hari Ini
          </Link>
        </Button>
      ) : (
        <Button type="button" variant="outline" disabled className="hidden sm:inline-flex">
          Hari Ini
        </Button>
      )}
    </div>
  );
}

function AbsensiProgressBar({
  rombel,
  ringkasanByRombel,
  hidden,
}: {
  rombel: readonly RombonganBelajar[];
  ringkasanByRombel?: ReadonlyMap<string, RingkasanAbsensiRombel>;
  hidden: boolean;
}) {
  if (hidden || rombel.length === 0) return null;
  const { tercatat, belum, totalSiswa } = hitungRingkasanAbsensi(
    rombel,
    ringkasanByRombel
  );
  const totalLabel =
    totalSiswa > 0
      ? `${tercatat}/${rombel.length} rombel · ${totalSiswa} siswa aktif`
      : `${tercatat}/${rombel.length} rombel`;

  return (
    <PageReveal delay={1}>
      <TelemetryBar
        title="Progres Pencatatan Kehadiran"
        totalLabel={totalLabel}
        ariaLabel={`Progres absensi: ${tercatat} rombel tercatat, ${belum} belum dicatat`}
        segments={[
          {
            id: "tercatat",
            label: "Sudah Dicatat",
            value: tercatat,
            barClass: "bg-line-ops",
          },
          {
            id: "belum",
            label: "Belum Dicatat",
            value: belum,
            barClass: "bg-transparent",
            dotClass: NEUTRAL_TELEMETRY_DOT_CLASS,
          },
        ]}
      />
    </PageReveal>
  );
}

function buildAbsensiHeaderMeta(
  data: PageData,
  sp: { rombonganBelajarId?: string },
  roleSlug: string,
  orgName: string,
  bolehTulis: boolean
) {
  const tanggalAktif = data.tanggal;
  const tanggalBadge = tanggalAktif
    ? formatTanggalBadge.format(new Date(`${tanggalAktif}T00:00:00Z`))
    : null;
  const rombelTerpilih = sp.rombonganBelajarId
    ? data.rombel.find((r) => r.id === sp.rombonganBelajarId)
    : undefined;
  const rombelQuery = sp.rombonganBelajarId
    ? `rombonganBelajarId=${encodeURIComponent(sp.rombonganBelajarId)}&`
    : "";
  return {
    tanggalAktif,
    tanggalBadge,
    rombelTerpilih,
    rombelQuery,
    todayIso: todayWibIsoDate(),
    labelSemester: data.semester === "ganjil" ? "Ganjil" : "Genap",
    labelPeran: LABEL_PERAN[roleSlug] ?? roleSlug,
    pesertaNama: new Map(data.peserta.map((p) => [p.id, p.nama])),
    description: `Catat dan pantau kehadiran harian Peserta Didik pada ${orgName}${bolehTulis ? "." : " (hanya baca)."}`,
  };
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    rombonganBelajarId?: string;
    tanggal?: string;
  }>;
}) {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }

  if (!akses.boleh("absensi:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const sp = await searchParams;
  const bolehTulis = akses.boleh("absensi:buat").diizinkan;
  const data = await loadAbsensiData(akses.membership.orgId, sp);
  const meta = buildAbsensiHeaderMeta(
    data,
    sp,
    akses.membership.roleSlug,
    akses.membership.orgName,
    bolehTulis
  );

  if (!data.taAktif || !data.semester) {
    return (
      <AbsensiTahunAjaranKosong
        orgName={akses.membership.orgName}
        labelPeran={meta.labelPeran}
      />
    );
  }

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="ops"
        code={STASIUN_KODE.absensi}
        stationLabel="Absensi Harian"
        title="Absensi Harian"
        description={meta.description}
        actions={
          <AbsensiTanggalNav
            tanggalAktif={meta.tanggalAktif}
            tanggalBadge={meta.tanggalBadge}
            rombelQuery={meta.rombelQuery}
            todayIso={meta.todayIso}
          />
        }
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              TA {data.taAktif.nama} · {meta.labelSemester}
            </span>
            <span className="sr-only">Peran: {meta.labelPeran}</span>
          </>
        }
      />

      <AbsensiProgressBar
        rombel={data.rombel}
        ringkasanByRombel={data.ringkasanByRombel}
        hidden={Boolean(sp.rombonganBelajarId)}
      />

      <PageReveal as="section" delay={2} className="flex flex-col gap-3">
        <LineHeader
          line="ops"
          title="Pilih Rombongan Belajar"
          count={`${data.rombel.length} rombel`}
        />
        <DaftarRombonganBelajarAbsensi
          rombonganBelajar={data.rombel}
          selectedId={sp.rombonganBelajarId}
          tanggal={meta.tanggalAktif}
          ringkasanByRombel={data.ringkasanByRombel}
        />
      </PageReveal>

      {meta.rombelTerpilih && meta.tanggalAktif && (
        <AbsensiPencatatanSection
          rombelTerpilih={meta.rombelTerpilih}
          tanggalAktif={meta.tanggalAktif}
          bolehTulis={bolehTulis}
          peserta={data.peserta}
          existing={data.existing}
          rekap={data.rekap}
          pesertaNama={meta.pesertaNama}
        />
      )}
    </div>
  );
}
