import { Button } from "@/components/ui/button";
import { Input, inputVariants } from "@/components/ui/input";

export type ServerAksi = (formData: FormData) => Promise<void> | void;

export function FormTambah({ action }: { action: ServerAksi }) {
  return (
    <form
      action={action}
      className="flex flex-col gap-5 rounded-[24px] border border-outline-variant/65 bg-surface-container-low p-6 text-on-surface shadow-warm"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-lg tracking-tight text-on-surface">
          Tambah Peserta Didik
        </h2>
        <p className="text-xs text-on-surface-variant">
          Tambah catatan Peserta Didik baru untuk Satuan Pendidikan Aktif.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="pd-nama" className="text-sm font-medium">
            Nama
          </label>
          <Input id="pd-nama" name="nama" type="text" required />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pd-nisn" className="text-sm font-medium">
            NISN
          </label>
          <Input
            id="pd-nisn"
            name="nisn"
            type="text"
            inputMode="numeric"
            maxLength={8}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pd-nis" className="text-sm font-medium">
            NIS
          </label>
          <Input id="pd-nis" name="nis" type="text" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pd-tanggal-lahir" className="text-sm font-medium">
            Tanggal Lahir
          </label>
          <Input
            id="pd-tanggal-lahir"
            name="tanggalLahir"
            type="date"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="pd-jenis-kelamin" className="text-sm font-medium">
            Jenis Kelamin
          </label>
          <select
            id="pd-jenis-kelamin"
            name="jenisKelamin"
            defaultValue="L"
            className={inputVariants()}
          >
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
        </div>
      </div>

      <Button type="submit" className="w-fit">
        Tambah Peserta Didik
      </Button>
    </form>
  );
}
