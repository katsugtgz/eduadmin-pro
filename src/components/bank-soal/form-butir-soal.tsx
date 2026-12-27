import { FilePlus2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { PILIHAN_JENIS_BUTIR } from "./jenis-butir";

/** Server action reference — `(formData) => Promise<void>`. */
export type ServerAksi = (formData: FormData) => Promise<void> | void;

/**
 * Form to create a Butir Soal with accessible 16px controls.
 */
export function FormButirSoal({
  action,
  mataPelajaran,
  tingkat,
  drafAiId,
}: {
  action: ServerAksi;
  mataPelajaran: readonly { id: string; nama: string }[];
  tingkat: readonly { id: string; nama: string }[];
  drafAiId?: string | null;
}) {
  return (
    <StationPanel>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-border pb-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-line-docs-fg uppercase">
            <FilePlus2 className="size-3.5" aria-hidden="true" />
            Entri Soal
          </p>
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Buat Butir Soal
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Butir Soal dapat digunakan ulang lintas Paket Soal.
          </p>
        </div>

        {drafAiId ? (
          <input type="hidden" name="drafAiId" value={drafAiId} />
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="butir-mapel" className="text-sm font-medium text-foreground">
              Mata Pelajaran
            </label>
            <Select id="butir-mapel" name="mataPelajaranId" defaultValue="">
              <option value="" disabled>
                Pilih Mata Pelajaran
              </option>
              {mataPelajaran.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="butir-tingkat" className="text-sm font-medium text-foreground">
              Tingkat (opsional)
            </label>
            <Select id="butir-tingkat" name="tingkatId" defaultValue="">
              <option value="">Tanpa Tingkat</option>
              {tingkat.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="butir-jenis" className="text-sm font-medium text-foreground">
              Jenis
            </label>
            <Select id="butir-jenis" name="jenis" defaultValue="pg">
              {PILIHAN_JENIS_BUTIR.map(({ slug, label }) => (
                <option key={slug} value={slug}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="butir-pertanyaan"
            className="text-sm font-medium text-foreground"
          >
            Pertanyaan
          </label>
          <Textarea id="butir-pertanyaan" name="pertanyaan" rows={3} required />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="butir-pilihan"
              className="text-sm font-medium text-foreground"
            >
              Pilihan (JSON, untuk Pilihan Ganda)
            </label>
            <Textarea
              id="butir-pilihan"
              name="pilihan"
              rows={3}
              placeholder='{"A":"...","B":"...","C":"...","D":"..."}'
              className="font-mono"
            />
            <span className="text-xs text-muted-foreground">
              Opsional — objek JSON pilihan jawaban.
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="butir-pembahasan"
              className="text-sm font-medium text-foreground"
            >
              Pembahasan (opsional)
            </label>
            <Textarea id="butir-pembahasan" name="pembahasan" rows={3} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 sm:max-w-md">
          <label htmlFor="butir-kunci" className="text-sm font-medium text-foreground">
            Kunci Jawaban
          </label>
          <Input id="butir-kunci" name="kunciJawaban" type="text" required />
        </div>

        <Button type="submit" className="w-fit">
          Simpan Butir Soal
        </Button>
      </form>
    </StationPanel>
  );
}
