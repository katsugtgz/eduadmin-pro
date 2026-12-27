import { DaftarNotifikasi } from "@/components/notifikasi/daftar-notifikasi";
import { KontrolPreferensi } from "@/components/notifikasi/kontrol-preferensi";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { StationEmptyState } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import {
  getPreferensiNotifikasi,
  hitungBelumDibaca,
  listNotifikasiAktif,
} from "@/db/queries/notifikasi";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  aturPreferensiNotifikasiAction,
  tandaiDibacaAction,
  tandaiSemuaDibacaAction,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }

  if (!akses.boleh("notifikasi:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const myPenggunaId = akses.pengguna?.id;
  if (!myPenggunaId) {
    return (
      <section className="flex flex-col gap-8">
        <StationPageHeader
          line="ops"
          code={STASIUN_KODE.notifikasi}
          stationLabel="Pusat Pengingat"
          title="Notifikasi"
          description="Pengingat Tugas Tertunda untuk Anda."
        />
        <StationEmptyState
          title="Profil Pengguna Belum Terdaftar"
          description="Akun Anda belum terdaftar sebagai Pengguna. Hubungi admin Satuan Pendidikan untuk menautkan akun."
        />
      </section>
    );
  }

  const { db } = getDb();
  const { notifikasis, preferensi, belumDibaca } = await withTenant(
    db,
    akses.membership.orgId,
    async (tx) => {
      const [list, prefs, count] = await Promise.all([
        listNotifikasiAktif(tx, myPenggunaId),
        getPreferensiNotifikasi(tx, myPenggunaId),
        hitungBelumDibaca(tx, myPenggunaId),
      ]);
      return { notifikasis: list, preferensi: prefs, belumDibaca: count };
    }
  );

  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  return (
    <section className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="ops"
        code={STASIUN_KODE.notifikasi}
        stationLabel="Notifikasi"
        title="Notifikasi"
        description="Pengingat tugas tertunda dan pembaruan operasional untuk Anda."
        badges={
          <>
            {belumDibaca > 0 ? (
              <span
                aria-label={`${belumDibaca} Belum Dibaca`}
                className="inline-flex items-center gap-2 rounded-full border border-warning/35 bg-warning-muted px-3 py-1 font-mono text-xs font-semibold text-on-warning-muted"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-warning"
                />
                {belumDibaca} belum dibaca
              </span>
            ) : null}
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
              {notifikasis.length} total pesan
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <PageReveal delay={2} className="flex flex-col gap-3">
        <LineHeader
          line="ops"
          title="Pusat Notifikasi & Pengingat"
          count={`${notifikasis.length} pesan · 4 preferensi`}
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <DaftarNotifikasi
            notifikasis={notifikasis}
            tandaiDibacaAction={tandaiDibacaAction}
            tandaiSemuaDibacaAction={tandaiSemuaDibacaAction}
          />

          <KontrolPreferensi
            preferensi={preferensi}
            aturPreferensiAction={aturPreferensiNotifikasiAction}
          />
        </div>
      </PageReveal>
    </section>
  );
}
