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
        className="inline-flex h-11 items-center rounded-full bg-surface-container px-2.5 text-xs font-medium text-on-surface-variant sm:px-4"
        aria-live="polite"
      >
        Memuat…
      </span>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden max-w-[160px] truncate rounded-full bg-surface-container px-3 py-1 text-xs font-medium text-on-surface-variant xl:inline-block">
          {user.email}
        </span>
        <form action={signOutAction} aria-label="Keluar dari sesi">
          <Button
            type="submit"
            variant="outline"
            size="sm"
            className="gap-1.5 px-3 sm:gap-2 sm:px-4"
            aria-label={`Keluar (${user.email})`}
          >
            <LogOut aria-hidden="true" />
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
      size="sm"
      className="h-11 gap-1.5 px-2.5 sm:gap-2 sm:px-5"
      aria-label="Masuk ke EduAdmin Pro Premium"
    >
      <LogIn className="h-4 w-4" aria-hidden="true" />
      Masuk
    </Button>
  );
}
