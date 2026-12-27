"use client";

import { useActionState, useState } from "react";

import type { HasilImpor } from "@/app/dashboard/bank-soal/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export type ServerAksiImpor = (
  prevState: HasilImpor | null,
  formData: FormData
) => Promise<HasilImpor>;

export function TempelJsonButirSoal({
  action,
}: {
  action: ServerAksiImpor;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const [jsonText, setJsonText] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      action={formAction}
      onSubmit={() => {
        try {
          JSON.parse(jsonText);
          setError(null);
        } catch (parseError) {
          const detail =
            parseError instanceof Error
              ? parseError.message
              : "format tidak dikenal";
          setError(`JSON tidak valid: ${detail}`);
        }
      }}
      className="flex flex-col gap-4 rounded-[var(--radius-container)] border border-border bg-card p-5 text-card-foreground shadow-warm"
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-lg tracking-tight text-foreground">
          Tempel JSON Butir Soal
        </h3>
        <p className="text-xs text-muted-foreground">
          Tempel array JSON dari AI eksternal, lalu validasi dan impor.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="json-butir" className="text-sm font-medium text-foreground">
          JSON Butir Soal
        </label>
        <Textarea
          id="json-butir"
          name="jsonButir"
          rows={10}
          required
          value={jsonText}
          onChange={(event) => {
            setJsonText(event.target.value);
            if (error) setError(null);
          }}
          placeholder='[{"mataPelajaranId":"mp_...","jenis":"pg","pertanyaan":"...","pilihan":{"A":"...","B":"...","C":"...","D":"..."},"kunciJawaban":"A"}]'
          className="font-mono"
        />
      </div>

      <Button type="submit" className="w-fit" disabled={pending}>
        {pending ? "Mengimpor..." : "Validasi & Impor"}
      </Button>

      {error ? (
        <p className="rounded-[var(--radius-inner)] border border-destructive/35 bg-destructive-muted p-3 text-xs text-on-destructive-muted">
          {error}
        </p>
      ) : null}

      {state?.ok ? (
        <p className="rounded-[var(--radius-inner)] border border-success/35 bg-success-muted p-3 text-xs text-on-success-muted">
          Berhasil menyimpan {state.tersimpan} butir.
          {state.gagal > 0 ? ` ${state.gagal} butir gagal.` : ""}
        </p>
      ) : null}

      {state?.errors.length ? (
        <ul className="list-disc rounded-[var(--radius-inner)] border border-border bg-muted/30 p-4 pl-6 text-xs text-muted-foreground">
          {state.errors.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
