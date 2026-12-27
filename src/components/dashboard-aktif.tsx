import { STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import * as schema from "@/db/schema";
import type { Membership } from "@/lib/auth/server";

import { DaftarModul } from "./dashboard-aktif/daftar-modul";
import { hitungIzinReachability } from "./dashboard-aktif/izin-reachability";
import { KepalaDashboard } from "./dashboard-aktif/kepala-dashboard";
import {
  RingkasanTenant,
  type DashboardTelemetry,
} from "./dashboard-aktif/ringkasan-tenant";

const formatTanggalIsoWib = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function todayIsoDate(): string {
  return formatTanggalIsoWib.format(new Date());
}

const EMPTY_TELEMETRY: DashboardTelemetry = {
  jumlahPeserta: null,
  jumlahPesertaAktif: null,
  jumlahPesertaPindah: null,
  jumlahRombel: null,
  jumlahRombelTercatat: null,
  jumlahEraportTerbit: null,
  jumlahEraportTotal: null,
  jumlahPtk: null,
  jumlahPtkTertaut: null,
  jumlahAkun: null,
  tahunAjaranAktif: null,
  stationBadges: {},
};

async function loadDashboardTelemetry(
  membership: Membership
): Promise<DashboardTelemetry> {
  const { db } = getDb();
  let currentWorkosUserId: string | null = null;
  try {
    const authServer = await import("@/lib/auth/server");
    currentWorkosUserId = await authServer.getAuthenticatedUserId();
  } catch {
    currentWorkosUserId = null;
  }

  return withTenant(db, membership.orgId, async (tx) => {
    const [
      pesertaRows,
      rombelRows,
      taRows,
      eraportRows,
      absensiRows,
      notifRows,
      bebanRows,
      waliRows,
      butirRows,
      perangkatRows,
      aiRows,
      ptkRows,
      penggunaRows,
      auditRows,
    ] = await Promise.all([
      schema.pesertaDidik
        ? tx
            .select({ status: schema.pesertaDidik.status })
            .from(schema.pesertaDidik)
        : Promise.resolve([]),
      schema.rombonganBelajar
        ? tx
            .select({ id: schema.rombonganBelajar.id })
            .from(schema.rombonganBelajar)
        : Promise.resolve([]),
      schema.tahunAjaran
        ? tx
            .select({
              nama: schema.tahunAjaran.nama,
              aktif: schema.tahunAjaran.aktif,
            })
            .from(schema.tahunAjaran)
        : Promise.resolve([]),
      schema.drafEraport
        ? tx
            .select({ status: schema.drafEraport.status })
            .from(schema.drafEraport)
        : Promise.resolve([]),
      schema.absensiHarian
        ? tx
            .select({
              rombelId: schema.absensiHarian.rombonganBelajarId,
              tanggal: schema.absensiHarian.tanggal,
            })
            .from(schema.absensiHarian)
        : Promise.resolve([]),
      schema.notifikasi
        ? tx
            .select({
              dibaca: schema.notifikasi.dibaca,
              penggunaId: schema.notifikasi.penggunaId,
            })
            .from(schema.notifikasi)
        : Promise.resolve([]),
      schema.bebanMengajar
        ? tx
            .select({
              id: schema.bebanMengajar.id,
              arsipPada: schema.bebanMengajar.arsipPada,
            })
            .from(schema.bebanMengajar)
        : Promise.resolve([]),
      schema.waliKelas
        ? tx
            .select({
              id: schema.waliKelas.id,
              arsipPada: schema.waliKelas.arsipPada,
            })
            .from(schema.waliKelas)
        : Promise.resolve([]),
      schema.butirSoal
        ? tx.select({ id: schema.butirSoal.id }).from(schema.butirSoal)
        : Promise.resolve([]),
      schema.perangkatAjar
        ? tx
            .select({ id: schema.perangkatAjar.id })
            .from(schema.perangkatAjar)
        : Promise.resolve([]),
      schema.permintaanAi
        ? tx
            .select({ status: schema.permintaanAi.status })
            .from(schema.permintaanAi)
        : Promise.resolve([]),
      schema.ptk
        ? tx
            .select({ id: schema.ptk.id, arsipPada: schema.ptk.arsipPada })
            .from(schema.ptk)
        : Promise.resolve([]),
      schema.pengguna
        ? tx
            .select({
              id: schema.pengguna.id,
              userId: schema.pengguna.userId,
              peranAkses: schema.pengguna.peranAkses,
              ptkId: schema.pengguna.ptkId,
            })
            .from(schema.pengguna)
        : Promise.resolve([]),
      schema.catatanAudit
        ? tx.select({ id: schema.catatanAudit.id }).from(schema.catatanAudit)
        : Promise.resolve([]),
    ]);

    const taAktif = taRows.find((r) => r.aktif)?.nama ?? null;
    const terbit = eraportRows.filter((e) => e.status === "terbit").length;
    const aktif = pesertaRows.filter((p) => p.status === "aktif").length;
    const pindah = pesertaRows.filter((p) => p.status === "pindah").length;
    const today = todayIsoDate();
    const tercatatRombel = new Set(
      absensiRows.filter((a) => a.tanggal === today).map((a) => a.rombelId)
    ).size;

    const myPengguna =
      (currentWorkosUserId
        ? penggunaRows.find((u) => u.userId === currentWorkosUserId)
        : undefined) ??
      penggunaRows.find((u) => u.peranAkses === membership.roleSlug);
    const myNotifRows = myPengguna
      ? notifRows.filter((n) => n.penggunaId === myPengguna.id)
      : notifRows;
    const unreadNotif = myNotifRows.filter((n) => !n.dibaca).length;

    const aktifPtkRows = ptkRows.filter((p) => !p.arsipPada);
    const aktifPtk = aktifPtkRows.length;
    const aktifPtkIds = new Set(aktifPtkRows.map((p) => p.id));
    const jumlahPtkTertaut = new Set(
      penggunaRows
        .map((u) => u.ptkId)
        .filter((id): id is string => typeof id === "string" && aktifPtkIds.has(id))
    ).size;
    const aktifBeban = bebanRows.filter((b) => !b.arsipPada).length;
    const aktifWali = waliRows.filter((w) => !w.arsipPada).length;
    const archivedCount =
      ptkRows.length -
      aktifPtk +
      (bebanRows.length - aktifBeban) +
      (waliRows.length - aktifWali);

    const stationBadges: Record<string, string> = {
      [STASIUN_KODE.sinkronisasi]: "Siap sinkron",
      [STASIUN_KODE.absensi]: `${tercatatRombel}/${rombelRows.length} rombel`,
      [STASIUN_KODE.notifikasi]:
        unreadNotif > 0
          ? `${unreadNotif} belum dibaca`
          : `${myNotifRows.length} pesan`,
      [STASIUN_KODE.pesertaDidik]:
        pindah > 0 ? `${aktif} aktif · ${pindah} pindah` : `${aktif} aktif`,
      [STASIUN_KODE.rombonganBelajar]: `${rombelRows.length} rombel`,
      [STASIUN_KODE.tahunAjaran]: taAktif ? `TA ${taAktif}` : "Periode aktif",
      [STASIUN_KODE.bebanMengajar]: `${aktifBeban} mapel · ${aktifWali} wali`,
      [STASIUN_KODE.kurikulum]: "Kurikulum aktif",
      [STASIUN_KODE.penilaian]: `${aktifBeban} penugasan`,
      [STASIUN_KODE.eraport]: `${terbit}/${eraportRows.length} terbit`,
      [STASIUN_KODE.cetak]: `${terbit} siap cetak`,
      [STASIUN_KODE.bankSoal]: `${butirRows.length} butir`,
      [STASIUN_KODE.perangkatAjar]: `${perangkatRows.length} dokumen`,
      [STASIUN_KODE.permintaanAi]: `${aiRows.length} permintaan`,
      [STASIUN_KODE.akses]: `${aktifPtk} PTK (${jumlahPtkTertaut} tertaut) · ${penggunaRows.length} akun`,
      [STASIUN_KODE.imporPesertaDidik]: `${pesertaRows.length} siap ekspor`,
      [STASIUN_KODE.arsip]: `${archivedCount} arsip · ${auditRows.length} audit`,
      [STASIUN_KODE.profilSekolah]: "Profil aktif",
    };

    return {
      jumlahPeserta: pesertaRows.length,
      jumlahPesertaAktif: aktif,
      jumlahPesertaPindah: pindah,
      jumlahRombel: rombelRows.length,
      jumlahRombelTercatat: tercatatRombel,
      jumlahEraportTerbit: terbit,
      jumlahEraportTotal: eraportRows.length,
      jumlahPtk: aktifPtk,
      jumlahPtkTertaut,
      jumlahAkun: penggunaRows.length,
      tahunAjaranAktif: taAktif,
      stationBadges,
    };
  });
}

/**
 * Active Satuan Pendidikan dashboard surface. Reads tenant-scoped data using a
 * tenant context derived from the authenticated membership (not the browser).
 * DB access is optional/guarded so isolated unit tests degrade gracefully.
 */
export async function DashboardAktif({
  membership,
}: {
  membership: Membership;
}) {
  let telemetry: DashboardTelemetry = EMPTY_TELEMETRY;
  try {
    telemetry = await loadDashboardTelemetry(membership);
  } catch {
    // Database not configured or mocked in unit tests
  }

  const reachability = hitungIzinReachability(membership.roleSlug);

  return (
    <div className="flex flex-col gap-2.5 md:gap-6">
      <KepalaDashboard
        orgName={membership.orgName}
        roleSlug={membership.roleSlug}
        bolehAtur={reachability.bolehAtur}
        tahunAjaranAktif={telemetry.tahunAjaranAktif}
      />

      <RingkasanTenant reachability={reachability} telemetry={telemetry} />

      <DaftarModul
        reachability={reachability}
        stationBadges={telemetry.stationBadges}
      />
    </div>
  );
}
