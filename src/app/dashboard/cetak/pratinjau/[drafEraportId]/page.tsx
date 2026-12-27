import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";

import { PratinjauEraport } from "@/components/cetak/pratinjau-eraport";
import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { StationPageHeader } from "@/components/ui/station-header";
import { STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { getKontenCetak } from "@/db/queries/cetak";
import { getAksesSaya } from "@/lib/auth/akses-saya";

export const dynamic = "force-dynamic";

/**
 * Pratinjau Cetak (#14 AC#3 golden visual target) — renders an E-Raport in
 * print-ready HTML with no-print StationPageHeader chrome.
 */
export default async function Page({
  params,
}: {
  params: Promise<{ drafEraportId: string }>;
}) {
  const [{ drafEraportId }, akses] = await Promise.all([
    params,
    getAksesSaya(),
  ]);

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("cetak:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const { db } = getDb();
  const konten = await withTenant(db, akses.membership.orgId, async (tx) =>
    getKontenCetak(tx, drafEraportId)
  );

  if (!konten) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <div className="no-print">
        <StationPageHeader
          line="docs"
          code={STASIUN_KODE.cetak}
          stationLabel="Cetak · Pratinjau"
          title="Pratinjau Cetak"
          description={`${akses.membership.orgName} · Semester ${konten.semester} · Status ${konten.status}`}
          breadcrumbs={[{ label: "Cetak", href: "/dashboard/cetak" }]}
          actions={
            <Button asChild variant="outline" size="sm">
              <Link
                href={`/dashboard/cetak/pratinjau/${drafEraportId}/pdf`}
                download
              >
                <Download className="size-4" aria-hidden="true" />
                Unduh PDF
              </Link>
            </Button>
          }
        />
      </div>

      <PageReveal delay={2}>
        <PratinjauEraport konten={konten} />
      </PageReveal>
    </div>
  );
}
