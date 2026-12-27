import { CalendarCheck, FileCheck2, ShieldCheck, Users } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { MetricTile, TelemetryBar } from "@/components/ui/data-table";
import type { IzinReachability } from "./izin-reachability";

export interface DashboardTelemetry {
  readonly jumlahPeserta: number | null;
  readonly jumlahPesertaAktif?: number | null;
  readonly jumlahPesertaPindah?: number | null;
  readonly jumlahRombel: number | null;
  readonly jumlahRombelTercatat?: number | null;
  readonly jumlahEraportTerbit: number | null;
  readonly jumlahEraportTotal: number | null;
  readonly jumlahPtk?: number | null;
  readonly jumlahPtkTertaut?: number | null;
  readonly jumlahAkun?: number | null;
  readonly tahunAjaranAktif: string | null;
  readonly stationBadges?: Readonly<Record<string, string>>;
}

function countVisible(flags: readonly boolean[]): number {
  return flags.filter(Boolean).length;
}

function buildPesertaHint(telemetry: DashboardTelemetry): string {
  if (
    telemetry.jumlahPesertaAktif !== undefined &&
    telemetry.jumlahPesertaAktif !== null &&
    telemetry.jumlahRombel !== null
  ) {
    return telemetry.jumlahPesertaPindah && telemetry.jumlahPesertaPindah > 0
      ? `${telemetry.jumlahPesertaAktif} aktif di ${telemetry.jumlahRombel} rombel · ${telemetry.jumlahPesertaPindah} pindah.`
      : `${telemetry.jumlahPesertaAktif} aktif pada ${telemetry.jumlahRombel} rombongan belajar.`;
  }
  if (telemetry.jumlahRombel !== null) {
    return `Tersebar pada ${telemetry.jumlahRombel} rombongan belajar aktif.`;
  }
  return "Tercatat pada ruang data sekolah aktif.";
}

function ratioOf(
  num: number | null | undefined,
  den: number | null | undefined
): number | undefined {
  if (!den || den <= 0) return undefined;
  return (num ?? 0) / den;
}

function computeTelemetrySummary(
  reachability: IzinReachability,
  telemetry: DashboardTelemetry
) {
  const opsCount = countVisible([
    reachability.bolehLihatAbsensi,
    reachability.bolehLihatSinkronisasi,
    reachability.bolehLihatNotifikasi,
  ]);
  const academicCount = countVisible([
    reachability.bolehLihatPesertaDidik,
    reachability.bolehLihatRombonganBelajar,
    reachability.bolehLihatTahunAjaran,
    reachability.bolehLihatBebanMengajar,
    reachability.bolehLihatKurikulum,
  ]);
  const docsCount = countVisible([
    reachability.bolehLihatPenilaian,
    reachability.bolehLihatEraport,
    reachability.bolehLihatCetak,
    reachability.bolehLihatBankSoal,
    reachability.bolehLihatPerangkatAjar,
    reachability.bolehLihatPermintaanAi,
  ]);
  const govCount = countVisible([
    reachability.bolehLihatAkses,
    reachability.bolehLihatImporPesertaDidik,
    reachability.bolehLihatArsip,
    reachability.bolehAtur,
  ]);
  const absensiValue =
    telemetry.jumlahRombel !== null &&
    telemetry.jumlahRombelTercatat !== undefined &&
    telemetry.jumlahRombelTercatat !== null
      ? `${telemetry.jumlahRombelTercatat}/${telemetry.jumlahRombel}`
      : "—";
  const eraportValue =
    telemetry.jumlahEraportTerbit === null
      ? "—"
      : telemetry.jumlahEraportTotal !== null
        ? `${telemetry.jumlahEraportTerbit}/${telemetry.jumlahEraportTotal}`
        : telemetry.jumlahEraportTerbit;

  const ptkValue =
    telemetry.jumlahPtk !== undefined && telemetry.jumlahPtk !== null
      ? `${telemetry.jumlahPtk}`
      : "—";
  const linkedPtkCount = telemetry.jumlahPtkTertaut ?? telemetry.jumlahAkun;
  const ptkHint =
    linkedPtkCount !== undefined &&
    linkedPtkCount !== null &&
    telemetry.jumlahAkun !== undefined &&
    telemetry.jumlahAkun !== null
      ? `${linkedPtkCount} PTK tertaut · ${telemetry.jumlahAkun} akun.`
      : `${govCount} modul tata kelola aktif.`;

  return {
    opsCount,
    academicCount,
    docsCount,
    govCount,
    totalModul: opsCount + academicCount + docsCount + govCount,
    absensiValue,
    eraportValue,
    ptkValue,
    ptkHint,
    pesertaHint: buildPesertaHint(telemetry),
    absensiRatio: ratioOf(
      telemetry.jumlahRombelTercatat,
      telemetry.jumlahRombel
    ),
    pesertaRatio: ratioOf(
      telemetry.jumlahPesertaAktif ?? telemetry.jumlahPeserta,
      telemetry.jumlahPeserta
    ),
    eraportRatio: ratioOf(
      telemetry.jumlahEraportTerbit,
      telemetry.jumlahEraportTotal
    ),
    ptkRatio: ratioOf(
      telemetry.jumlahPtkTertaut ?? telemetry.jumlahAkun,
      telemetry.jumlahPtk
    ),
  };
}

/**
 * Ringkasan status Satuan Pendidikan aktif: 4-tile operational KPI telemetry
 * spanning all 4 transit lines (L1–L4) + OpenDota-style station bar.
 */
export function RingkasanTenant({
  reachability,
  telemetry,
}: {
  reachability: IzinReachability;
  telemetry: DashboardTelemetry;
}) {
  const {
    opsCount,
    academicCount,
    docsCount,
    govCount,
    totalModul,
    absensiValue,
    eraportValue,
    ptkValue,
    ptkHint,
    pesertaHint,
    absensiRatio,
    pesertaRatio,
    eraportRatio,
    ptkRatio,
  } = computeTelemetrySummary(reachability, telemetry);

  return (
    <PageReveal delay={2} className="flex flex-col gap-2.5 sm:gap-4">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <MetricTile
          line="ops"
          label="Absensi Hari Ini"
          value={absensiValue}
          unit="rombel"
          hint="Rombel tercatat pada tanggal berjalan."
          hintClassName="hidden sm:block"
          icon={<CalendarCheck className="size-4" />}
          progressRatio={absensiRatio}
          progressMeta={
            <span className="font-mono text-[10px] text-muted-foreground sm:hidden">
              Hari ini
            </span>
          }
          progressLabel={
            absensiRatio !== undefined ? (
              telemetry.jumlahRombel &&
              telemetry.jumlahRombel > 0 &&
              telemetry.jumlahRombelTercatat === 0 ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/70 bg-amber-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-amber-950 sm:px-2 sm:text-[10px] dark:border-warning/45 dark:bg-warning-muted dark:text-on-warning-muted">
                  <span
                    aria-hidden="true"
                    className="hidden size-1.5 shrink-0 rounded-full bg-amber-600 sm:inline-block dark:bg-warning"
                  />
                  <span className="sm:hidden">Belum dicatat</span>
                  <span className="hidden sm:inline">0% · Belum dicatat</span>
                </span>
              ) : (
                `${Math.round(absensiRatio * 100)}% tercatat`
              )
            ) : undefined
          }
          progressBarClass="bg-line-ops"
        />
        <MetricTile
          line="academic"
          label="Peserta Didik"
          value={
            telemetry.jumlahPeserta === null ? "—" : telemetry.jumlahPeserta
          }
          unit="siswa"
          hint={pesertaHint}
          hintClassName="hidden sm:block"
          icon={<Users className="size-4" />}
          progressRatio={pesertaRatio}
          progressMeta={
            telemetry.jumlahRombel !== null ? (
              <span className="font-mono text-[10px] text-muted-foreground sm:hidden">
                {`${telemetry.jumlahRombel} rombel`}
              </span>
            ) : undefined
          }
          progressLabel={
            pesertaRatio !== undefined
              ? `${Math.round(pesertaRatio * 100)}% aktif`
              : undefined
          }
          progressBarClass="bg-line-academic"
        />
        <MetricTile
          line="docs"
          label="E-Raport Terbit"
          value={eraportValue}
          unit="rapor"
          hint="Terbit dari total draf rapor aktif."
          hintClassName="hidden sm:block"
          icon={<FileCheck2 className="size-4" />}
          progressRatio={eraportRatio}
          progressMeta={
            telemetry.jumlahEraportTotal !== null ? (
              <span className="font-mono text-[10px] text-muted-foreground sm:hidden">
                {`${telemetry.jumlahEraportTotal} draf aktif`}
              </span>
            ) : undefined
          }
          progressLabel={
            eraportRatio !== undefined
              ? `${Math.round(eraportRatio * 100)}% terbit`
              : undefined
          }
          progressBarClass="bg-line-docs"
        />
        <MetricTile
          line="gov"
          label="PTK & Akun"
          value={ptkValue}
          unit="PTK"
          hint={ptkHint}
          hintClassName="hidden sm:block"
          icon={<ShieldCheck className="size-4" />}
          progressRatio={ptkRatio}
          progressMeta={
            telemetry.jumlahAkun != null ? (
              <span className="font-mono text-[10px] text-muted-foreground sm:hidden">
                {`${telemetry.jumlahAkun} akun`}
              </span>
            ) : undefined
          }
          progressLabel={
            ptkRatio !== undefined &&
            telemetry.jumlahAkun != null &&
            telemetry.jumlahPtk != null
              ? `${Math.round(ptkRatio * 100)}% tertaut`
              : undefined
          }
          progressBarClass="bg-line-gov"
        />
      </div>

      <TelemetryBar
        title={
          <>
            <span className="sm:hidden">Distribusi Jalur Layanan</span>
            <span className="hidden sm:inline">Distribusi Akses Jalur Layanan</span>
          </>
        }
        totalLabel={`${totalModul} stasiun terbuka`}
        ariaLabel={`Distribusi akses modul: ${opsCount} Operasional, ${academicCount} Akademik, ${docsCount} Dokumen dan AI, ${govCount} Tata Kelola`}
        className="hidden sm:flex sm:px-4 sm:py-2.5"
        legendClassName="grid grid-cols-2 gap-1.5 text-[11px] sm:flex sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1.5 sm:text-xs"
        legendItemClassName="w-full justify-between rounded-[var(--radius-inner)] border border-border/80 bg-muted/35 px-2 py-1 sm:w-auto sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
        hideLegendColonOnMobile
        segments={[
          {
            id: "ops",
            label: "L1 · Operasional",
            mobileShortLabel: "L1 · OP",
            value: opsCount,
            barClass: "bg-line-ops",
          },
          {
            id: "academic",
            label: "L2 · Akademik",
            mobileShortLabel: "L2 · AK",
            value: academicCount,
            barClass: "bg-line-academic",
          },
          {
            id: "docs",
            label: "L3 · Dokumen & AI",
            mobileShortLabel: "L3 · DK",
            value: docsCount,
            barClass: "bg-line-docs",
          },
          {
            id: "gov",
            label: "L4 · Tata Kelola",
            mobileShortLabel: "L4 · TK",
            value: govCount,
            barClass: "bg-line-gov",
          },
        ]}
      />
    </PageReveal>
  );
}
