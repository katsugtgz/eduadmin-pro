import { Plus } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { DaftarTahunAjaran } from "@/components/tahun-ajaran/daftar-tahun-ajaran";
import { FormTahunAjaranBaru } from "@/components/tahun-ajaran/form-tahun-ajaran-baru";
import { KontrolSemester } from "@/components/tahun-ajaran/kontrol-semester";
import { Button } from "@/components/ui/button";
import { StationPageHeader } from "@/components/ui/station-header";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { getSemesterAktif, listTahunAjaran } from "@/db/queries/tahun-ajaran";
import { getAksesSaya } from "@/lib/auth/akses-saya";

import {
  aktifkanTahunAjaranAction,
  simpanTahunAjaranBaruAction,
  ubahSemesterAktifAction,
} from "./actions";

export const dynamic = "force-dynamic";

/**
 * Manajemen Tahun Ajaran — server-rendered management surface for the active
 * Satuan Pendidikan.
 */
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

  if (!akses.boleh("tahun_ajaran:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehKelola = akses.boleh("tahun_ajaran:kelola").diizinkan;
  const { db } = getDb();

  const { tahunAjaran, semester } = await withTenant(
    db,
    akses.membership.orgId,
    async (tx) => {
      const [daftarTa, sem] = await Promise.all([
        listTahunAjaran(tx, 200),
        getSemesterAktif(tx),
      ]);
      return { tahunAjaran: daftarTa, semester: sem };
    }
  );

  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;
  const taAktif = tahunAjaran.find((t) => t.aktif);

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="academic"
        code={STASIUN_KODE.tahunAjaran}
        stationLabel="Tahun Ajaran"
        title="Tahun Ajaran"
        description={`Kalender akademik dan penentuan semester aktif pada ${akses.membership.orgName}${bolehKelola ? "." : " (hanya baca)."}`}
        actions={
          bolehKelola && tahunAjaran.length > 5 ? (
            <Button asChild size="sm">
              <a href="#kelola-periode">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Tahun Ajaran
              </a>
            </Button>
          ) : undefined
        }
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {taAktif
                ? `TA ${taAktif.nama} · ${semester === "genap" ? "Genap" : "Ganjil"}`
                : `Belum ada TA aktif · ${semester === "genap" ? "Genap" : "Ganjil"}`}
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <PageReveal delay={2} className="flex flex-col gap-3">
        <LineHeader
          line="academic"
          title="Daftar Tahun Ajaran"
          count={`${tahunAjaran.length} tahun`}
        />
        <DaftarTahunAjaran
          tahunAjaran={tahunAjaran}
          bolehKelola={bolehKelola}
          action={aktifkanTahunAjaranAction}
        />
      </PageReveal>

      {bolehKelola && (
        <PageReveal id="kelola-periode" delay={3} className="flex flex-col gap-3">
          <LineHeader
            line="academic"
            title="Kelola Periode Akademik"
            count="Formulir"
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <FormTahunAjaranBaru action={simpanTahunAjaranBaruAction} />
            <KontrolSemester
              action={ubahSemesterAktifAction}
              semesterAktif={semester}
            />
          </div>
        </PageReveal>
      )}
    </div>
  );
}
