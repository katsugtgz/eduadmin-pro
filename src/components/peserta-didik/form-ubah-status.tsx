"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

import type { ServerAksi } from "./form-tambah";

/**
 * Per-row inline or compact expandable form to transition a Peserta Didik's status.
 */
export function FormUbahStatus({
  action,
  pesertaId,
  currentStatus = "aktif",
  compact = false,
  onCancel,
}: {
  action: ServerAksi;
  pesertaId: string;
  currentStatus?: string;
  compact?: boolean;
  onCancel?: () => void;
}) {
  const [open, setOpen] = useState(false);

  if (compact && !open) {
    return (
      <div className="inline-flex items-center justify-end">
        <input type="hidden" name="id" value={pesertaId} />
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 px-2.5 text-xs whitespace-nowrap"
          onClick={() => setOpen(true)}
        >
          Ubah Status
        </Button>
      </div>
    );
  }

  const handleClose = onCancel ?? (compact ? () => setOpen(false) : undefined);

  return (
    <form
      action={action}
      className="flex flex-wrap items-center justify-end gap-1.5 sm:flex-nowrap"
      aria-label="Ubah status Peserta Didik"
    >
      <input type="hidden" name="id" value={pesertaId} />

      <label htmlFor={`pd-status-${pesertaId}`} className="sr-only">
        Status
      </label>
      <Select
        id={`pd-status-${pesertaId}`}
        name="status"
        defaultValue={currentStatus}
        className="h-8 min-h-8 w-28 py-1 text-xs"
      >
        <option value="aktif">Aktif</option>
        <option value="pindah">Pindah</option>
        <option value="lulus">Lulus</option>
        <option value="keluar">Keluar</option>
      </Select>

      <label htmlFor={`pd-catatan-${pesertaId}`} className="sr-only">
        Catatan
      </label>
      <Input
        id={`pd-catatan-${pesertaId}`}
        name="catatan"
        type="text"
        placeholder="Catatan"
        aria-label="Catatan"
        className="h-8 min-h-8 w-32 py-1 text-xs"
      />

      <Button type="submit" size="sm" className="h-8 shrink-0 px-2.5 text-xs">
        {handleClose ? "Simpan" : "Ubah Status"}
      </Button>
      {handleClose ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-xs"
          onClick={handleClose}
        >
          Batal
        </Button>
      ) : null}
    </form>
  );
}
