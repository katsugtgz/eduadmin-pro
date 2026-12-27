import { and, eq } from "drizzle-orm";
import Link from "next/link";
import { UserRoundX } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { DaftarKontakDarurat } from "@/components/peserta-didik/daftar-kontak-darurat";
import { DaftarMutasi } from "@/components/peserta-didik/daftar-mutasi";
import { DaftarRiwayatStatus } from "@/components/peserta-didik/daftar-riwayat-status";
import { DaftarWali } from "@/components/peserta-didik/daftar-wali";
import { FormKontakDarurat } from "@/components/peserta-didik/form-kontak-darurat";
import { FormMutasi } from "@/components/peserta-didik/form-mutasi";
import { FormUbahBiodata } from "@/components/peserta-didik/form-ubah-biodata";
import { FormWali } from "@/components/peserta-didik/form-wali";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StationEmptyState, StationPanel } from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { listKontakDarurat, listWali } from "@/db/queries/kontak-peserta-didik";
import { listMutasi } from "@/db/queries/mutasi-peserta-didik";
import {
  cariPesertaDidikById,
  listRiwayatStatus,
} from "@/db/queries/peserta-didik";
import * as schema from "@/db/schema";
import type { PesertaDidik } from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  catatMutasiPesertaDidikAction,
  hapusKontakDaruratAction,
  hapusWaliAction,
  tambahKontakDaruratAction,
  tambahWaliAction,
  ubahPesertaDidikAction,
} from "../actions";

export const dynamic = "force-dynamic";

function labelJenisKelamin(jenisKelamin: string): string {
  return jenisKelamin === "L" ? "Laki-laki" : "Perempuan";
}

const FORMAT_TANGGAL_ID = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatTanggalId(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return FORMAT_TANGGAL_ID.format(parsed);
}

async function loadDetailPesertaData(orgId: string, id: string) {
  const { db } = getDb();
  return withTenant(db, orgId, async (tx) => {
    const peserta = await cariPesertaDidikById(tx, id);
    if (!peserta) return null;
    const [riwayat, wali, kontak, mutasi] = await Promise.all([
      listRiwayatStatus(tx, id),
      listWali(tx, id),
      listKontakDarurat(tx, id),
      listMutasi(tx, id),
    ]);
    let rombelNama: string | null = null;
    try {
      if (typeof tx.select === "function") {
        const [taAktifRows, orgRows] = await Promise.all([
          tx
            .select({ id: schema.tahunAjaran.id })
            .from(schema.tahunAjaran)
            .where(eq(schema.tahunAjaran.aktif, true))
            .limit(1),
          tx
            .select({ semesterAktif: schema.satuanPendidikan.semesterAktif })
            .from(schema.satuanPendidikan)
            .limit(1),
        ]);
        const taAktifId = taAktifRows[0]?.id;
        const semAktif = orgRows[0]?.semesterAktif;
        if (taAktifId && semAktif) {
          const rows = await tx
            .select({ nama: schema.rombonganBelajar.nama })
            .from(schema.penempatanRombonganBelajar)
            .innerJoin(
              schema.rombonganBelajar,
              eq(
                schema.penempatanRombonganBelajar.rombonganBelajarId,
                schema.rombonganBelajar.id
              )
            )
            .where(
              and(
                eq(schema.penempatanRombonganBelajar.pesertaDidikId, id),
                eq(schema.penempatanRombonganBelajar.tahunAjaranId, taAktifId),
                eq(schema.penempatanRombonganBelajar.semester, semAktif)
              )
            )
            .limit(1);
          rombelNama = rows[0]?.nama ?? null;
        }
      }
    } catch {
      // Optional enrichment skipped under mocked unit test tx
    }
    return { peserta, riwayat, wali, kontak, mutasi, rombelNama };
  });
}

function DetailPesertaNotFound() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-lg flex-col gap-6">
      <StationEmptyState
        icon={<UserRoundX className="size-5" />}
        title="Peserta Didik tidak ditemukan."
        description="Peserta Didik mungkin tidak ada di Satuan Pendidikan Aktif ini."
        action={
          <Button asChild variant="outline">
            <Link href="/dashboard/peserta-didik">
              Kembali ke Peserta Didik
            </Link>
          </Button>
        }
      />
    </div>
  );
}

function DetailPesertaHeaderBadges({
  peserta,
  rombelNama,
}: {
  peserta: PesertaDidik;
  rombelNama?: string | null;
}) {
  const statusMap: Record<
    PesertaDidik["status"],
    { label: string; variant: "success-muted" | "warning-muted" | "line-academic" | "destructive-muted" }
  > = {
    aktif: { label: "Aktif", variant: "success-muted" },
    pindah: { label: "Pindah", variant: "warning-muted" },
    lulus: { label: "Lulus", variant: "line-academic" },
    keluar: { label: "Keluar", variant: "destructive-muted" },
  };
  const statusMeta = statusMap[peserta.status] ?? { label: peserta.status, variant: "outline" as const };

  return (
    <>
      <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
      {rombelNama ? (
        <span className="inline-flex items-center rounded-full border border-line-academic-border bg-line-academic-muted px-3 py-1 font-mono text-xs font-semibold text-line-academic-fg">
          Rombel {rombelNama}
        </span>
      ) : null}
      {peserta.nis && peserta.nisn ? (
        <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
          NISN {peserta.nisn}
        </span>
      ) : null}
    </>
  );
}

function DetailBiodataPanel({
  peserta,
  bolehTulis,
}: {
  peserta: PesertaDidik;
  bolehTulis: boolean;
}) {
  if (bolehTulis) {
    return <FormUbahBiodata action={ubahPesertaDidikAction} values={peserta} />;
  }
  return (
    <StationPanel>
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">Nama</dt>
          <dd className="font-display text-base font-bold text-foreground">
            {peserta.nama}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">NISN</dt>
          <dd className="font-mono text-sm text-foreground">
            {peserta.nisn || "—"}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">NIS</dt>
          <dd className="font-mono text-sm text-foreground">
            {peserta.nis || "—"}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">
            Tanggal Lahir
          </dt>
          <dd className="text-sm font-medium text-foreground">
            {formatTanggalId(peserta.tanggalLahir)}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">
            Jenis Kelamin
          </dt>
          <dd className="text-sm font-medium text-foreground">
            {labelJenisKelamin(peserta.jenisKelamin)}
          </dd>
        </div>
      </dl>
    </StationPanel>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, akses] = await Promise.all([params, getAksesSaya()]);

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }

  if (!akses.boleh("peserta_didik:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehTulis = akses.boleh("peserta_didik:ubah").diizinkan;
  const data = await loadDetailPesertaData(akses.membership.orgId, id);

  if (!data) {
    return <DetailPesertaNotFound />;
  }

  const { peserta, riwayat, wali, kontak, mutasi, rombelNama } = data;

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <h2 className="sr-only">Detail Peserta Didik</h2>
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.pesertaDidik}
        stationLabel="Rekam Siswa"
        title={`${peserta.nama} · ${peserta.nis ? `NIS ${peserta.nis}` : peserta.nisn ? `NISN ${peserta.nisn}` : "Siswa"}`}
        description={`Lahir ${formatTanggalId(peserta.tanggalLahir)} · ${labelJenisKelamin(peserta.jenisKelamin)} · ${akses.membership.orgName}${bolehTulis ? "" : " (hanya baca)"}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Peserta Didik", href: "/dashboard/peserta-didik" },
        ]}
        jumpLinks={[
          { href: "#biodata", label: "Biodata Siswa" },
          { href: "#riwayat-status", label: `Riwayat Status (${riwayat.length})` },
          { href: "#wali", label: `Wali (${wali.length})` },
          { href: "#kontak-darurat", label: `Kontak Darurat (${kontak.length})` },
          { href: "#mutasi", label: `Mutasi (${mutasi.length})` },
        ]}
        badges={
          <DetailPesertaHeaderBadges
            peserta={peserta}
            rombelNama={rombelNama}
          />
        }
        actions={
          bolehTulis ? (
            <Button asChild size="sm" variant="outline">
              <a href="#mutasi">Catat Mutasi &amp; Status ↓</a>
            </Button>
          ) : undefined
        }
      />

      <PageReveal id="biodata" delay={2} className="flex flex-col gap-3">
        <LineHeader line="academic" title="Biodata Siswa" count="01 · Identitas" />
        <DetailBiodataPanel peserta={peserta} bolehTulis={bolehTulis} />
      </PageReveal>

      <PageReveal id="riwayat-status" delay={3} className="flex flex-col gap-3">
        <LineHeader line="academic" title="Riwayat Status" count="02 · Jejak Status" />
        <DaftarRiwayatStatus riwayat={riwayat} />
      </PageReveal>

      <PageReveal id="wali" delay={4} className="flex flex-col gap-3">
        <LineHeader line="academic" title="Wali" count="03 · Keluarga" />
        <div
          className={
            bolehTulis
              ? "grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start"
              : "grid grid-cols-1 gap-4"
          }
        >
          <DaftarWali
            wali={wali}
            bolehTulis={bolehTulis}
            hapusAction={hapusWaliAction}
          />
          {bolehTulis && (
            <FormWali action={tambahWaliAction} pesertaDidikId={peserta.id} />
          )}
        </div>
      </PageReveal>

      <PageReveal id="kontak-darurat" delay={5} className="flex flex-col gap-3">
        <LineHeader line="academic" title="Kontak Darurat" count="04 · Keadaan Darurat" />
        <div
          className={
            bolehTulis
              ? "grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start"
              : "grid grid-cols-1 gap-4"
          }
        >
          <DaftarKontakDarurat
            kontak={kontak}
            bolehTulis={bolehTulis}
            hapusAction={hapusKontakDaruratAction}
          />
          {bolehTulis && (
            <FormKontakDarurat
              action={tambahKontakDaruratAction}
              pesertaDidikId={peserta.id}
            />
          )}
        </div>
      </PageReveal>

      <PageReveal id="mutasi" delay={6} className="flex flex-col gap-3">
        <LineHeader line="academic" title="Mutasi" count="05 · Perpindahan" />
        <div
          className={
            bolehTulis
              ? "grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start"
              : "grid grid-cols-1 gap-4"
          }
        >
          <DaftarMutasi mutasi={mutasi} />
          {bolehTulis && (
            <FormMutasi
              action={catatMutasiPesertaDidikAction}
              pesertaDidikId={peserta.id}
            />
          )}
        </div>
      </PageReveal>
    </div>
  );
}
