import { Plus } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { DaftarPengguna } from "@/components/akses/daftar-pengguna";
import { DaftarPtk } from "@/components/akses/daftar-ptk";
import { FormPtkBaru } from "@/components/akses/form-ptk-baru";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { NEUTRAL_TELEMETRY_DOT_CLASS, TelemetryBar } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { listPengguna, listPtk, loadAksesPengguna } from "@/db/queries/akses";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  aturIzinAksesAction,
  aturPembatasanAksesAction,
  hapusPtkAction,
  linkPtkPenggunaAction,
  simpanPtkBaruAction,
} from "./actions";

export const dynamic = "force-dynamic";

async function loadAksesData(orgId: string, bolehKelola: boolean) {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const [daftarPtk, daftarPengguna] = await Promise.all([
      listPtk(tx, 500),
      listPengguna(tx, 500),
    ]);
    const aksesPerPengguna = new Map<
      string,
      { izin: string[]; pembatasan: string[] }
    >();
    if (bolehKelola) {
      const entries = await Promise.all(
        daftarPengguna.map(
          async (pengguna) =>
            [pengguna.id, await loadAksesPengguna(tx, pengguna.id)] as const
        )
      );
      for (const [id, aksesRow] of entries) {
        aksesPerPengguna.set(id, aksesRow);
      }
    }
    return {
      ptks: daftarPtk,
      penggunas: daftarPengguna,
      aksesMap: aksesPerPengguna,
    };
  });
}

/**
 * Manajemen Akses — server-rendered management surface for the active Satuan
 * Pendidikan.
 */
export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("akses:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehKelola = akses.boleh("akses:kelola").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  const { ptks, penggunas, aksesMap } = await loadAksesData(
    akses.membership.orgId,
    bolehKelola
  );
  const linkedPtkIds = new Set(
    penggunas
      .map((u) => u.ptkId)
      .filter((id): id is string => Boolean(id))
  );
  const linkedAccountByPtkId: Record<string, string> = {};
  for (const u of penggunas) {
    if (u.ptkId) {
      linkedAccountByPtkId[u.ptkId] = u.nama ?? u.userId;
    }
  }

  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <StationPageHeader
        line="gov"
        code={STASIUN_KODE.akses}
        stationLabel="Manajemen Akses"
        title="Manajemen Akses"
        description={`Direktori PTK, penautan akun pengguna, dan matriks hak akses pada ${akses.membership.orgName}${bolehKelola ? "." : " (hanya baca)."}`}
        actions={
          bolehKelola ? (
            <Button asChild size="sm">
              <a href="#form-ptk-baru">
                <Plus className="size-4" aria-hidden="true" />
                Tambah PTK
              </a>
            </Button>
          ) : undefined
        }
        jumpLinks={[
          { href: "#daftar-ptk", label: `Daftar PTK (${ptks.length})` },
          { href: "#daftar-pengguna", label: `Akun & Izin (${penggunas.length})` },
        ]}
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {ptks.length} PTK ({linkedPtkIds.size} tertaut) · {penggunas.length} akun
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      {ptks.length > 0 ? (
        <PageReveal delay={1}>
          <TelemetryBar
            title="Cakupan Penautan Akun PTK"
            totalLabel={`${linkedPtkIds.size}/${ptks.length} tertaut`}
            ariaLabel={`Status akun PTK: ${linkedPtkIds.size} tertaut akun login, ${Math.max(0, ptks.length - linkedPtkIds.size)} belum tertaut`}
            segments={[
              {
                id: "tertaut",
                label: "Akun Tertaut",
                value: linkedPtkIds.size,
                barClass: "bg-line-gov",
              },
              {
                id: "belum",
                label: "Belum Tertaut",
                value: Math.max(0, ptks.length - linkedPtkIds.size),
                barClass: "bg-transparent",
                dotClass: NEUTRAL_TELEMETRY_DOT_CLASS,
              },
            ]}
          />
        </PageReveal>
      ) : null}

      <PageReveal id="daftar-ptk" delay={2} className="flex flex-col gap-2.5">
        <LineHeader
          line="gov"
          title="Daftar PTK"
          count={`${ptks.length} personel`}
        />
        <DaftarPtk
          ptks={ptks}
          bolehKelola={bolehKelola}
          hapusAction={hapusPtkAction}
          linkedPtkIds={linkedPtkIds}
          linkedAccountByPtkId={linkedAccountByPtkId}
        />
      </PageReveal>

      <PageReveal id="daftar-pengguna" delay={3} className="flex flex-col gap-2.5">
        <LineHeader
          line="gov"
          title="Daftar Pengguna"
          count={`${penggunas.length} pengguna`}
        />
        <DaftarPengguna
          penggunas={penggunas}
          bolehKelola={bolehKelola}
          linkAction={linkPtkPenggunaAction}
          ptks={ptks}
          aksesMap={aksesMap}
          aturIzinAction={aturIzinAksesAction}
          aturPembatasanAction={aturPembatasanAksesAction}
        />
      </PageReveal>

      {bolehKelola && (
        <PageReveal id="form-ptk-baru" delay={4}>
          <FormPtkBaru action={simpanPtkBaruAction} />
        </PageReveal>
      )}
    </section>
  );
}
