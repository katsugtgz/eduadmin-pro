"use client";

import * as React from "react";
import { FileSpreadsheet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Localized Bahasa Indonesia file picker for CSV import.
 * Keeps the underlying `<input type="file">` accessible via its external `<label>`
 * while replacing Chromium's native English "Choose File / No file chosen" UI.
 */
export function InputBerkasCsv({
  id,
  name,
  accept = ".csv,text/csv",
  required = false,
  label = "Berkas CSV",
  className,
  onFileChange,
}: {
  id: string;
  name: string;
  accept?: string;
  required?: boolean;
  label?: string;
  className?: string;
  onFileChange?: (fileName: string) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = React.useState("");
  const [isDragging, setIsDragging] = React.useState(false);

  const applyDroppedFile = (file: File | undefined) => {
    if (!file || !inputRef.current) return;
    if (!file.name.toLowerCase().endsWith(".csv") && file.type !== "text/csv") {
      return;
    }
    if (typeof DataTransfer !== "undefined") {
      const dt = new DataTransfer();
      dt.items.add(file);
      inputRef.current.files = dt.files;
    }
    setFileName(file.name);
    onFileChange?.(file.name);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!isDragging) setIsDragging(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsDragging(false);
        }
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        applyDroppedFile(e.dataTransfer.files?.[0]);
      }}
      className={cn(
        "flex min-h-11 w-full flex-wrap items-center gap-3 rounded-[var(--radius-element)] border border-dashed px-3 py-2.5 text-sm text-foreground transition-colors",
        isDragging
          ? "border-line-gov bg-line-gov-muted/45"
          : "border-border-control bg-background/60 dark:bg-background/85",
        className
      )}
    >
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="file"
        accept={accept}
        required={required}
        aria-label={label}
        className="sr-only"
        onChange={(e) => {
          const next = e.target.files?.[0]?.name ?? "";
          setFileName(next);
          onFileChange?.(next);
        }}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
      >
        <FileSpreadsheet className="size-4" aria-hidden="true" />
        Pilih Berkas CSV
      </Button>
      <span
        className={
          fileName
            ? "break-all font-mono text-xs text-foreground"
            : "text-xs leading-relaxed text-muted-foreground"
        }
      >
        {fileName || "Seret berkas CSV ke sini atau klik tombol (.csv · UTF-8 · maks. 5 MB)"}
      </span>
    </div>
  );
}
