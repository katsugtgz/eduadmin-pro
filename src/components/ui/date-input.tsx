"use client";

import * as React from "react";
import { Calendar } from "lucide-react";

import { cn } from "@/lib/utils";
import { inputVariants } from "./input-variants";

const formatTanggalId = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatNilaiTanggal(iso: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return null;
  return formatTanggalId.format(parsed);
}

export interface DateInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  placeholderText?: string;
}

/**
 * Localized Indonesian date input primitive backed by a native `<input type="date">`.
 * Renders an Indonesian `d MMMM yyyy` display surface (never `mm/dd/yyyy`)
 * while preserving native picker semantics, form submission, and accessibility.
 */
export function DateInput({
  className,
  defaultValue,
  value,
  onChange,
  onClick,
  disabled,
  placeholderText = "Pilih tanggal",
  ...props
}: DateInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = React.useState(
    typeof defaultValue === "string" ? defaultValue : ""
  );

  const activeValue = typeof value === "string" ? value : internalValue;
  const formatted = formatNilaiTanggal(activeValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLInputElement>) => {
    onClick?.(e);
    try {
      const el = inputRef.current as
        | (HTMLInputElement & { showPicker?: () => void })
        | null;
      el?.showPicker?.();
    } catch {
      // Fallback safely when browser blocks programmatic showPicker
    }
  };

  return (
    <div className="group relative w-full">
      <div
        aria-hidden="true"
        className={cn(
          inputVariants(),
          "pointer-events-none flex items-center justify-between gap-2 pr-3.5 group-hover:border-foreground/60 group-focus-within:border-ring group-focus-within:ring-2 group-focus-within:ring-ring/35",
          disabled && "opacity-55",
          className
        )}
      >
        <span
          className={
            formatted
              ? "truncate text-foreground"
              : "truncate text-muted-foreground/82 dark:text-muted-foreground/88"
          }
        >
          {formatted ?? placeholderText}
        </span>
        <Calendar
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <input
        ref={inputRef}
        type="date"
        disabled={disabled}
        onChange={handleChange}
        onClick={handleClick}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        {...(value !== undefined ? { value } : { defaultValue })}
        {...props}
      />
    </div>
  );
}
