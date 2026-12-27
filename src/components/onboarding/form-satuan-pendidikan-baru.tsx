"use client";

import { Building2 } from "lucide-react";
import { useActionState } from "react";

import { buatSatuanPendidikanBaruAction } from "@/app/onboarding/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

/**
 * Jenjang options spanning the full Indonesian schooling ladder, including
 * Madrasah equivalents (MI = SD, MTs = SMP, MA = SMA/SMK).
 */
const JENJANG_OPTIONS = [
  { value: "SD", label: "SD" },
  { value: "MI", label: "MI (Madrasah Ibtidaiyah)" },
  { value: "SMP", label: "SMP" },
  { value: "MTs", label: "MTs (Madrasah Tsanawiyah)" },
  { value: "SMA", label: "SMA" },
  { value: "SMK", label: "SMK" },
  { value: "MA", label: "MA (Madrasah Aliyah)" },
] as const;

/**
 * Form Onboarding Satuan Pendidikan — self-service school provisioning surface.
 * Uses 16px accessible Input/Select/Textarea primitives.
 */
export function FormSatuanPendidikanBaru() {
  const [state, formAction, pending] = useActionState(
    buatSatuanPendidikanBaruAction,
    null
  );

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-nama" className="text-sm font-medium text-foreground">
          Nama Satuan Pendidikan
        </label>
        <Input
          id="onboarding-nama"
          name="nama"
          type="text"
          required
          minLength={3}
          autoComplete="organization"
          disabled={pending}
          placeholder="cth. SMP Negeri 1 Nusantara"
        />
        <p className="text-xs text-muted-foreground">
          Nama resmi sekolah atau madrasah Anda (minimal 3 karakter).
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-jenjang" className="text-sm font-medium text-foreground">
          Jenjang
        </label>
        <Select
          id="onboarding-jenjang"
          name="jenjang"
          required
          defaultValue=""
          disabled={pending}
        >
          <option value="" disabled>
            Pilih Jenjang
          </option>
          {JENJANG_OPTIONS.map((j) => (
            <option key={j.value} value={j.value}>
              {j.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-alamat" className="text-sm font-medium text-foreground">
          Alamat
        </label>
        <Textarea
          id="onboarding-alamat"
          name="alamat"
          rows={3}
          disabled={pending}
          autoComplete="street-address"
          placeholder="Jl. Pendidikan No. 1, Kota, Provinsi"
        />
        <p className="text-xs text-muted-foreground">Opsional — dapat dilengkapi nanti di Profil Sekolah.</p>
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-fit">
        <Building2 aria-hidden="true" />
        {pending ? "Membuat Satuan Pendidikan…" : "Buat Satuan Pendidikan"}
      </Button>

      {state && !state.ok ? (
        <p
          role="alert"
          className="rounded-[var(--radius-element)] border border-destructive/30 bg-destructive-muted p-3.5 text-sm text-on-destructive-muted"
        >
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
