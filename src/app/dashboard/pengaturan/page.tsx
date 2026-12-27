import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { FormPengaturan } from "@/components/pengaturan-satuan/form-pengaturan";
import { FormProfil } from "@/components/pengaturan-satuan/form-profil";
import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { getProfilDanPengaturan } from "@/db/queries/satuan-pendidikan";
import {
  canAdminSatuanPendidikan,
  canViewPengaturanSatuanPendidikan,
} from "@/lib/auth/otorisasi";
import { getActiveTenantContext } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export default async function PengaturanPage() {
  const ctx = await getActiveTenantContext();

  if (ctx.status === "denied") {
    return <PembatasanAkses authenticated={ctx.authenticated} />;
  }

  if (ctx.status === "choose") {
    return (
      <PageReveal as="section" className="mx-auto max-w-md py-6">
        <StationPanel className="flex flex-col items-center gap-5 text-center">
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-[var(--radius-element)] bg-line-gov-muted text-line-gov-fg border border-line-gov-border"
          >
            <Settings className="size-6" />
          </span>
          <h1 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Pilih Satuan Pendidikan
          </h1>
          <p className="text-sm text-muted-foreground">
            Anda belum memilih Satuan Pendidikan aktif. Silakan pilih Satuan
            Pendidikan dari Beranda untuk mengelola pengaturan.
          </p>
          <Button asChild>
            <Link href="/dashboard">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Kembali ke Beranda
            </Link>
          </Button>
        </StationPanel>
      </PageReveal>
    );
  }

  const { membership } = ctx;
  const { db } = getDb();
  const row = await withTenant(db, membership.orgId, (tx) =>
    getProfilDanPengaturan(tx, membership.orgId)
  );

  if (!row) {
    return (
      <PageReveal as="section" className="mx-auto max-w-md py-6">
        <StationPanel className="text-center">
          <h1 className="font-display text-2xl tracking-tight text-foreground">
            Pengaturan Sekolah
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Data Satuan Pendidikan belum tersedia. Hubungi admin.
          </p>
        </StationPanel>
      </PageReveal>
    );
  }

  if (!canViewPengaturanSatuanPendidikan(membership.roleSlug)) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const readOnly = !canAdminSatuanPendidikan(membership.roleSlug);
  const labelPeran = LABEL_PERAN[membership.roleSlug] ?? membership.roleSlug;

  return (
    <section className="flex w-full flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="gov"
        code={STASIUN_KODE.profilSekolah}
        stationLabel="Pengaturan Sekolah"
        title="Pengaturan Sekolah"
        description={
          <>
            {`Kelola identitas resmi dan parameter operasional ${membership.orgName}.`}
            <span className="sr-only">
              {` ${membership.orgName} — peran: ${labelPeran}.`}
            </span>
          </>
        }
        jumpLinks={[
          { href: "#profil-sekolah", label: "Profil Satuan Pendidikan" },
          { href: "#pengaturan-operasional", label: "Pengaturan Operasional Sekolah" },
        ]}
        badges={
          <>
            <span
              className={
                readOnly
                  ? "inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                  : "inline-flex items-center rounded-full border border-success/35 bg-success-muted px-3 py-1 text-xs font-semibold text-on-success-muted"
              }
            >
              {readOnly ? "Mode Hanya Baca" : "Profil Aktif"}
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
              NPSN {row.npsn || "—"} · Jenjang {row.jenjang}
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <div className="flex flex-col gap-4">
        <PageReveal id="profil-sekolah" delay={2} className="flex flex-col gap-3">
          <LineHeader
            line="gov"
            title="Profil Satuan Pendidikan"
            count="Identitas Resmi"
          />
          <StationPanel className="flex flex-col gap-5">
            <FormProfil values={row} readOnly={readOnly} />
          </StationPanel>
        </PageReveal>

        <PageReveal id="pengaturan-operasional" delay={3} className="flex flex-col gap-3">
          <LineHeader
            line="gov"
            title="Pengaturan Operasional Sekolah"
            count="Parameter Aktif"
          />
          <StationPanel className="flex flex-col gap-5">
            <FormPengaturan values={row} readOnly={readOnly} />
          </StationPanel>
        </PageReveal>
      </div>
    </section>
  );
}
