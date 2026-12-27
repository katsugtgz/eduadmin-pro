import { and, eq } from "drizzle-orm";
import { Plus } from "lucide-react";

import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PageReveal } from "@/components/motion";
import { DaftarPesertaDidik } from "@/components/peserta-didik/daftar-peserta-didik";
import { FormTambah } from "@/components/peserta-didik/form-tambah";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import * as schema from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  simpanPesertaDidikBaruAction,
  ubahStatusPesertaDidikAction,
} from "./actions";

export const dynamic = "force-dynamic";

const BATAS_DAFTAR = 500;

function formatPesertaBadge(count: number, adaLebih: boolean): string {
  if (adaLebih) return `${BATAS_DAFTAR}+ peserta`;
  if (count === BATAS_DAFTAR) return `${BATAS_DAFTAR} peserta`;
  return `${count} siswa`;
}

export default async function Page() {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }

  if (!akses.boleh("peserta_didik:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehTulis =
    akses.boleh("peserta_didik:buat").diizinkan &&
    akses.boleh("peserta_didik:ubah").diizinkan;

  const { db } = getDb();
  const { hasil, rombelByPeserta, periodLabel } = await withTenant(
    db,
    akses.membership.orgId,
    async (tx) => {
      const canEnrich =
        typeof tx.select === "function" &&
        Boolean(
          schema.tahunAjaran &&
            schema.penempatanRombonganBelajar &&
            schema.rombonganBelajar &&
            schema.satuanPendidikan
        );
      const [rows, meta] = await Promise.all([
        listPesertaDidik(tx, BATAS_DAFTAR + 1),
        canEnrich
          ? Promise.all([
              tx
                .select({
                  id: schema.tahunAjaran.id,
                  nama: schema.tahunAjaran.nama,
                  aktif: schema.tahunAjaran.aktif,
                })
                .from(schema.tahunAjaran),
              tx
                .select({
                  id: schema.rombonganBelajar.id,
                  nama: schema.rombonganBelajar.nama,
                })
                .from(schema.rombonganBelajar),
              tx
                .select({ semesterAktif: schema.satuanPendidikan.semesterAktif })
                .from(schema.satuanPendidikan)
                .limit(1),
            ]).catch(() => null)
          : Promise.resolve(null),
      ]);
      const map: Record<string, string> = {};
      let activePeriodLabel: string | null = null;
      if (meta) {
        try {
          const [taRows, rombels, orgRows] = meta;
          const taAktif = taRows.find((r) => r.aktif);
          const sem = orgRows[0]?.semesterAktif;
          if (taAktif && sem) {
            activePeriodLabel = `TA ${taAktif.nama} · ${sem === "genap" ? "Genap" : "Ganjil"}`;
            const rombelNameById = new Map(rombels.map((r) => [r.id, r.nama]));
            const placements = await tx
              .select({
                pdId: schema.penempatanRombonganBelajar.pesertaDidikId,
                rbId: schema.penempatanRombonganBelajar.rombonganBelajarId,
              })
              .from(schema.penempatanRombonganBelajar)
              .where(
                and(
                  eq(schema.penempatanRombonganBelajar.tahunAjaranId, taAktif.id),
                  eq(schema.penempatanRombonganBelajar.semester, sem)
                )
              );
            for (const p of placements) {
              const name = rombelNameById.get(p.rbId);
              if (name) map[p.pdId] = name;
            }
          }
        } catch {
          // Optional enrichment skipped when unit test tx omits select()
        }
      }
      return {
        hasil: rows,
        rombelByPeserta: map,
        periodLabel: activePeriodLabel,
      };
    }
  );
  const adaLebih = hasil.length > BATAS_DAFTAR;
  const peserta = adaLebih ? hasil.slice(0, BATAS_DAFTAR) : hasil;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.pesertaDidik}
        stationLabel="Peserta Didik"
        title="Peserta Didik"
        description={`Kelola direktori siswa, biodata, status keaktifan, wali, dan mutasi pada ${akses.membership.orgName}${bolehTulis ? "." : " (hanya baca)."}`}
        actions={
          bolehTulis ? (
            <Button asChild size="sm">
              <a href="#form-peserta-didik">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Peserta Didik
              </a>
            </Button>
          ) : undefined
        }
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {periodLabel ?? formatPesertaBadge(peserta.length, adaLebih)}
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <PageReveal id="daftar-peserta-didik" delay={2} className="flex flex-col gap-4">
        {peserta.length === 0 ? (
          <LineHeader
            line="academic"
            title="Daftar Peserta Didik"
            count="0 siswa"
          />
        ) : null}
        <DaftarPesertaDidik
          peserta={peserta}
          bolehTulis={bolehTulis}
          ubahStatusAction={ubahStatusPesertaDidikAction}
          rombelByPeserta={rombelByPeserta}
          sectionHeader={
            peserta.length > 0 ? (
              <LineHeader
                line="academic"
                title="Daftar Peserta Didik"
                count={adaLebih ? "Maksimal 500 ditampilkan" : `${peserta.length} siswa`}
              />
            ) : undefined
          }
        />
      </PageReveal>

      {bolehTulis && (
        <PageReveal id="form-peserta-didik" delay={3} className="flex flex-col gap-3">
          <LineHeader
            line="academic"
            title="Registrasi Peserta Didik"
            count="Formulir"
          />
          <FormTambah action={simpanPesertaDidikBaruAction} />
        </PageReveal>
      )}
    </div>
  );
}
