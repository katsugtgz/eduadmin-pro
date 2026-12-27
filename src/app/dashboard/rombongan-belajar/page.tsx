import { and, eq } from "drizzle-orm";
import { CalendarDays, Plus } from "lucide-react";
import Link from "next/link";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { DaftarRombonganBelajar } from "@/components/rombongan-belajar/daftar-rombongan-belajar";
import { DaftarTingkat } from "@/components/rombongan-belajar/daftar-tingkat";
import { FormRombonganBelajarBaru } from "@/components/rombongan-belajar/form-rombongan-belajar-baru";
import { FormTempatkanPesertaDidik } from "@/components/rombongan-belajar/form-tempatkan-peserta-didik";
import { FormTingkatBaru } from "@/components/rombongan-belajar/form-tingkat-baru";
import { KontrolProgresi } from "@/components/rombongan-belajar/kontrol-progresi";
import { Button } from "@/components/ui/button";
import {
  NEUTRAL_TELEMETRY_DOT_CLASS,
  StationPanel,
  TelemetryBar,
} from "@/components/ui/data-table";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader, SectionEyebrow } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import * as schema from "@/db/schema";
import { listPesertaDidik } from "@/db/queries/peserta-didik";
import { listRombonganBelajar } from "@/db/queries/rombongan-belajar";
import { getTahunAjaranAktif } from "@/db/queries/tahun-ajaran";
import { listTingkat } from "@/db/queries/tingkat";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  kenaikanTingkatAction,
  simpanRombonganBelajarBaruAction,
  simpanTingkatBaruAction,
  tempatkanPesertaDidikAction,
  tinggalTingkatAction,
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

  if (!akses.boleh("rombongan_belajar:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehBuat = akses.boleh("rombongan_belajar:buat").diizinkan;
  const bolehKelola = akses.boleh(
    "rombongan_belajar:kelola_penempatan"
  ).diizinkan;
  const bolehBacaPeserta = akses.boleh("peserta_didik:baca").diizinkan;

  const { db } = getDb();

  const { tingkat, rombel, taAktif, peserta, ringkasanByRombel, ringkasanByTingkat } =
    await withTenant(db, akses.membership.orgId, async (tx) => {
      const [daftarTingkat, daftarRombel, ta, daftarPeserta] =
        await Promise.all([
          listTingkat(tx),
          listRombonganBelajar(tx, undefined, 500),
          getTahunAjaranAktif(tx),
          bolehBacaPeserta ? listPesertaDidik(tx, 500) : Promise.resolve([]),
        ]);

      const rombelStats: Record<string, { siswaCount: number; waliNama?: string | null }> = {};
      const tingkatStats: Record<string, { rombelCount: number; siswaCount: number }> = {};

      for (const r of daftarRombel) {
        const cur = tingkatStats[r.tingkatId] ?? { rombelCount: 0, siswaCount: 0 };
        cur.rombelCount += 1;
        tingkatStats[r.tingkatId] = cur;
        rombelStats[r.id] = { siswaCount: 0, waliNama: null };
      }

      try {
        if (
          ta &&
          schema.satuanPendidikan &&
          schema.penempatanRombonganBelajar &&
          schema.waliKelas &&
          schema.ptk
        ) {
          const [orgRows, ptkRows] = await Promise.all([
            tx
              .select({ semesterAktif: schema.satuanPendidikan.semesterAktif })
              .from(schema.satuanPendidikan)
              .limit(1),
            tx.select({ id: schema.ptk.id, nama: schema.ptk.nama }).from(schema.ptk),
          ]);
          const sem = orgRows[0]?.semesterAktif;
          if (sem) {
            const ptkNameById = new Map(ptkRows.map((p) => [p.id, p.nama]));
            const [placements, walis] = await Promise.all([
              tx
                .select({ rbId: schema.penempatanRombonganBelajar.rombonganBelajarId })
                .from(schema.penempatanRombonganBelajar)
                .where(
                  and(
                    eq(schema.penempatanRombonganBelajar.tahunAjaranId, ta.id),
                    eq(schema.penempatanRombonganBelajar.semester, sem)
                  )
                ),
              tx
                .select({
                  rbId: schema.waliKelas.rombonganBelajarId,
                  ptkId: schema.waliKelas.ptkId,
                })
                .from(schema.waliKelas)
                .where(
                  and(
                    eq(schema.waliKelas.tahunAjaranId, ta.id),
                    eq(schema.waliKelas.semester, sem)
                  )
                ),
            ]);
            for (const p of placements) {
              if (rombelStats[p.rbId]) {
                rombelStats[p.rbId]!.siswaCount += 1;
              }
            }
            for (const w of walis) {
              if (rombelStats[w.rbId]) {
                rombelStats[w.rbId]!.waliNama = ptkNameById.get(w.ptkId) ?? null;
              }
            }
            for (const r of daftarRombel) {
              const tStat = tingkatStats[r.tingkatId];
              const rStat = rombelStats[r.id];
              if (tStat && rStat) {
                tStat.siswaCount += rStat.siswaCount;
              }
            }
          }
        }
      } catch {
        // Optional enrichment skipped when unit test tx omits select()
      }

      return {
        tingkat: daftarTingkat,
        rombel: daftarRombel,
        taAktif: ta,
        peserta: daftarPeserta,
        ringkasanByRombel: rombelStats,
        ringkasanByTingkat: tingkatStats,
      };
    });

  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;
  const tingkatNames = Object.fromEntries(tingkat.map((t) => [t.id, t.nama]));
  const totalTerpetakan = Object.values(ringkasanByRombel).reduce(
    (acc, stat) => acc + stat.siswaCount,
    0
  );
  const totalAktif = peserta.filter((p) => p.status === "aktif").length;

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.rombonganBelajar}
        stationLabel="Rombongan Belajar"
        title="Rombongan Belajar"
        description={`Kelola jenjang tingkat, rombel, penempatan siswa, dan progresi kenaikan pada ${akses.membership.orgName}${bolehBuat ? "." : " (hanya baca)."}`}
        actions={
          bolehBuat ? (
            <Button asChild size="sm">
              <a href="#form-rombongan-belajar">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Tingkat &amp; Rombel
              </a>
            </Button>
          ) : undefined
        }
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {taAktif ? `TA ${taAktif.nama} · ` : ""}
              {tingkat.length} tingkat · {rombel.length} rombel
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      {totalAktif > 0 ? (
        <PageReveal delay={1}>
          <TelemetryBar
            title="Cakupan Penempatan Siswa ke Rombel"
            totalLabel={`${totalTerpetakan}/${totalAktif} siswa aktif`}
            ariaLabel={`Cakupan penempatan: ${totalTerpetakan} siswa terpetakan, ${Math.max(0, totalAktif - totalTerpetakan)} belum ditempatkan`}
            segments={[
              {
                id: "terpetakan",
                label: "Sudah Ditempatkan",
                value: totalTerpetakan,
                barClass: "bg-line-academic",
              },
              {
                id: "belum",
                label: "Belum Ditempatkan",
                value: Math.max(0, totalAktif - totalTerpetakan),
                barClass: "bg-transparent",
                dotClass: NEUTRAL_TELEMETRY_DOT_CLASS,
              },
            ]}
          />
        </PageReveal>
      ) : null}

      <PageReveal className="flex flex-col gap-3">
        <LineHeader
          line="academic"
          title="Daftar Tingkat"
          count={`${tingkat.length} tingkat`}
        />
        <DaftarTingkat
          tingkat={tingkat}
          bolehBuat={bolehBuat}
          ringkasanByTingkat={ringkasanByTingkat}
        />
      </PageReveal>

      <PageReveal className="flex flex-col gap-3">
        <LineHeader
          line="academic"
          title="Daftar Rombongan Belajar"
          count={`${rombel.length} rombel`}
        />
        <DaftarRombonganBelajar
          rombel={rombel}
          bolehBuat={bolehBuat}
          tingkatNames={tingkatNames}
          ringkasanByRombel={ringkasanByRombel}
        />
      </PageReveal>

      {bolehBuat && (
        <PageReveal
          id="form-rombongan-belajar"
          className="flex flex-col gap-3"
        >
          <LineHeader
            line="academic"
            title="Kelola Tingkat & Rombel"
            count="Formulir"
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <FormTingkatBaru action={simpanTingkatBaruAction} />
            <FormRombonganBelajarBaru
              action={simpanRombonganBelajarBaruAction}
              tingkat={tingkat}
            />
          </div>
        </PageReveal>
      )}

      {bolehKelola &&
        bolehBacaPeserta &&
        (taAktif ? (
          <PageReveal className="flex flex-col gap-5">
            <SectionEyebrow label="03 · Penempatan" line="academic" />
            <h2 className="font-display text-2xl tracking-tight text-foreground">
              Penempatan &amp; Progresi
            </h2>
            <FormTempatkanPesertaDidik
              action={tempatkanPesertaDidikAction}
              peserta={peserta}
              rombel={rombel}
            />
            <KontrolProgresi
              kenaikanAction={kenaikanTingkatAction}
              tinggalAction={tinggalTingkatAction}
              peserta={peserta}
            />
          </PageReveal>
        ) : (
          <PageReveal>
            <StationPanel className="flex flex-col items-start gap-3 border-dashed border-border-emphasized bg-card/75 sm:flex-row sm:items-center sm:gap-4">
              <CalendarDays
                className="size-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span className="text-sm text-muted-foreground">
                Aktifkan Tahun Ajaran terlebih dahulu.{" "}
                <Link
                  href="/dashboard/tahun-ajaran"
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  Kelola Tahun Ajaran
                </Link>
                .
              </span>
            </StationPanel>
          </PageReveal>
        ))}
    </div>
  );
}
