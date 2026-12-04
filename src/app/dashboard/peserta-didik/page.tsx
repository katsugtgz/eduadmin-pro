import { getDb, withTenant } from "@/db/client";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { DaftarPesertaDidik } from "@/components/peserta-didik/daftar-peserta-didik";
import { FormTambah } from "@/components/peserta-didik/form-tambah";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { LineHeader, LinePill, STASIUN_KODE } from "@/components/ui/transit-line";

import {
  simpanPesertaDidikBaruAction,
  ubahStatusPesertaDidikAction,
} from "./actions";

export const dynamic = "force-dynamic";

const BATAS_DAFTAR = 500;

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

  if (!akses.boleh("peserta_didik:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehTulis =
    akses.boleh("peserta_didik:buat").diizinkan &&
    akses.boleh("peserta_didik:ubah").diizinkan;

  const { db } = getDb();
  const hasil = await withTenant(db, akses.membership.orgId, async (tx) =>
    listPesertaDidik(tx, BATAS_DAFTAR + 1)
  );
  const adaLebih = hasil.length > BATAS_DAFTAR;
  const peserta = adaLebih ? hasil.slice(0, BATAS_DAFTAR) : hasil;

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <PageReveal
        as="header"
        className="relative overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
      >
        <div aria-hidden="true" className="h-[3px] w-full bg-line-academic" />
        <div className="p-6 md:p-8">
          <LinePill
            line="academic"
            code={`${STASIUN_KODE.pesertaDidik} · Peserta Didik`}
          />
          <h1 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Peserta Didik
          </h1>
          <p className="mt-2.5 text-sm text-muted-foreground">
            Satuan Pendidikan Aktif: {akses.membership.orgName} · Peran Anda:{" "}
            {akses.membership.roleSlug}
            {bolehTulis ? "" : " (hanya baca)"}
          </p>
        </div>
      </PageReveal>

      {bolehTulis && (
        <PageReveal delay={2}>
          <FormTambah action={simpanPesertaDidikBaruAction} />
        </PageReveal>
      )}

      <PageReveal delay={3} className="flex flex-col gap-4">
        <LineHeader
          line="academic"
          title="Daftar Peserta Didik"
          count={
            adaLebih ? `${BATAS_DAFTAR}+ peserta` : `${peserta.length} peserta`
          }
        />
        <DaftarPesertaDidik
          peserta={peserta}
          bolehTulis={bolehTulis}
          ubahStatusAction={ubahStatusPesertaDidikAction}
        />
      </PageReveal>
    </div>
  );
}
