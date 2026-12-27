import { FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { MataPelajaran, Tingkat } from "@/db/schema";

import { PILIHAN_JENIS } from "./jenis-perangkat";

/** A server action reference — `(formData) => Promise<void>`. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to create a Perangkat Ajar with accessible 16px controls.
 */
export function FormPerangkatAjar({
  action,
  daftarMapel,
  daftarTingkat,
  drafAiOptions = [],
}: {
  action: ServerAksi;
  daftarMapel: readonly MataPelajaran[];
  daftarTingkat: readonly Tingkat[];
  drafAiOptions?: readonly { id: string; label: string }[];
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
            <FileText className="size-3.5" aria-hidden="true" />
            Dokumen Baru
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Buat Perangkat Ajar
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Dokumen mengajar per Jenis. Tahun Ajaran dan Semester aktif diisi
            otomatis.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pa-jenis" className="text-sm font-medium text-foreground">
              Jenis
            </label>
            <Select id="pa-jenis" name="jenis" defaultValue="modul_ajar">
              {PILIHAN_JENIS.map(({ slug, label }) => (
                <option key={slug} value={slug}>
                  {label}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pa-mapel" className="text-sm font-medium text-foreground">
              Mata Pelajaran
            </label>
            <Select id="pa-mapel" name="mataPelajaranId" defaultValue="">
              <option value="" disabled>
                Pilih Mata Pelajaran
              </option>
              {daftarMapel.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pa-tingkat" className="text-sm font-medium text-foreground">
              Tingkat
            </label>
            <Select id="pa-tingkat" name="tingkatId" defaultValue="">
              <option value="">Tanpa Tingkat</option>
              {daftarTingkat.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pa-judul" className="text-sm font-medium text-foreground">
              Judul
            </label>
            <Input
              id="pa-judul"
              name="judul"
              type="text"
              required
              placeholder="Judul Perangkat Ajar"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pa-draf" className="text-sm font-medium text-foreground">
              Draf AI Pendukung (opsional)
            </label>
            <Select id="pa-draf" name="drafAiId" defaultValue="">
              <option value="">
                {drafAiOptions.length > 0
                  ? "Tanpa Draf AI (opsional)"
                  : "Belum ada Draf AI siap tautkan"}
              </option>
              {drafAiOptions.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </Select>
            <span className="text-xs text-muted-foreground">
              Bila ditautkan, dokumen ditandai menunggu Verifikasi Dokumen AI.
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pa-konten" className="text-sm font-medium text-foreground">
            Detail Konten (opsional)
          </label>
          <Textarea
            id="pa-konten"
            name="konten"
            rows={4}
            placeholder='Contoh: {"tujuan": "Siswa memahami pecahan", "langkah": ["Apersepsi", "Latihan"]}'
            className="font-mono text-sm"
          />
          <span className="text-xs text-muted-foreground">
            Opsional — struktur ringkas isi perangkat dalam format JSON
            (kosongkan bila belum diperlukan).
          </span>
        </div>

        <Button type="submit" className="w-fit">
          Simpan Perangkat Ajar
        </Button>
      </form>
    </StationPanel>
  );
}
