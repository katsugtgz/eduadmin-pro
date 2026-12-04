"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { LogIn, LogOut } from "lucide-react";

import { signOutAction } from "@/app/auth/actions";
import { useMasuk } from "@/components/akses/use-masuk";
import { Button } from "@/components/ui/button";

export function NavAuth() {
  const { user, loading, refreshAuth } = useAuth();
  const masuk = useMasuk(refreshAuth);

  if (loading) {
    return (
      <span
        className="inline-flex h-11 items-center rounded-[var(--radius-element)] border border-border bg-card px-3 text-sm text-muted-foreground"
        aria-live="polite"
      >
        Memuat…
      </span>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2.5">
        <span className="hidden max-w-[12rem] truncate font-mono text-xs text-muted-foreground xl:inline">
          {user.email}
        </span>
        <form action={signOutAction} aria-label="Keluar dari sesi">
          <Button
            type="submit"
            variant="outline"
            size="default"
            aria-label={`Keluar (${user.email})`}
            className="px-3 focus-visible:ring-offset-card sm:px-4"
          >
            <LogOut aria-hidden="true" className="hidden sm:inline-block" />
            Keluar
          </Button>
        </form>
      </div>
    );
  }

  return (
    <Button
      type="button"
      onClick={masuk}
      aria-label="Masuk ke EduAdmin Pro Premium"
      className="px-3 focus-visible:ring-offset-card sm:px-4"
    >
      <LogIn aria-hidden="true" className="hidden sm:inline-block" />
      Masuk
    </Button>
  );
}
