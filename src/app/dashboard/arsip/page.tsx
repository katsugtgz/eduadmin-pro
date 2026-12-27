import { PageReveal } from "@/components/motion";
import { DaftarArsip } from "@/components/arsip/daftar-arsip";
import { DaftarRetensi } from "@/components/arsip/daftar-retensi";
import { DaftarRiwayatPerubahan } from "@/components/arsip/daftar-riwayat-perubahan";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import {
  getRetensi,
  listArsip,
  listRiwayatPerubahan,
} from "@/db/queries/arsip";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import { aturRetensiAction, pulihkanAction } from "./actions";

export const dynamic = "force-dynamic";

/**
 * Manajemen Arsip — server-rendered archive / retention / change-history surface.
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("arsip:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehKelola = akses.boleh("arsip:kelola").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;
  const { db } = getDb();

  const data = await withTenant(db, akses.membership.orgId, async (tx) => {
    const [arsip, retensi, riwayat] = await Promise.all([
      listArsip(tx),
      getRetensi(tx),
      listRiwayatPerubahan(tx, { limit: 50 }),
    ]);
    return { arsip, retensi, riwayat } as const;
  });

  return (
    <section className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="gov"
        code={STASIUN_KODE.arsip}
        stationLabel="Arsip"
        title="Arsip"
        description={`Data diarsipkan, tidak dihapus permanen. Kelola pemulihan rekaman, retensi tabel, dan jejak audit pada ${akses.membership.orgName}${bolehKelola ? "." : " (hanya baca)."}`}
        jumpLinks={[
          { href: "#arsip-data", label: `Arsip Data (${data.arsip.length})` },
          {
            href: "#retensi-data",
            label: `Retensi Data (${bolehKelola ? Math.max(4, data.retensi.length) : data.retensi.length})`,
          },
          { href: "#riwayat-perubahan", label: `Riwayat Perubahan (${data.riwayat.length})` },
        ]}
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {data.arsip.length} arsip · {data.retensi.length} retensi · {data.riwayat.length} audit
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <PageReveal id="arsip-data" delay={2} className="flex flex-col gap-3">
        <LineHeader
          line="gov"
          title="Arsip Data"
          count={`${data.arsip.length} rekaman`}
        />
        <DaftarArsip
          baris={data.arsip}
          bolehKelola={bolehKelola}
          pulihkanAction={pulihkanAction}
        />
      </PageReveal>

      <PageReveal id="retensi-data" delay={3} className="flex flex-col gap-4">
        <LineHeader
          line="gov"
          title="Retensi Data"
          count={`${data.retensi.length} kebijakan`}
        />
        <DaftarRetensi
          retensi={data.retensi}
          bolehKelola={bolehKelola}
          aturRetensiAction={aturRetensiAction}
        />
      </PageReveal>

      <PageReveal id="riwayat-perubahan" delay={4} className="flex flex-col gap-4">
        <LineHeader
          line="gov"
          title="Riwayat Perubahan"
          count={`${data.riwayat.length} entri`}
        />
        <DaftarRiwayatPerubahan riwayat={data.riwayat} />
      </PageReveal>
    </section>
  );
}
