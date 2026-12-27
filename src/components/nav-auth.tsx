"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { LogIn, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

import { signOutAction } from "@/app/auth/actions";
import { useMasuk } from "@/components/akses/use-masuk";
import { Button } from "@/components/ui/button";

function NavAuthSignedIn({ email }: { email?: string | null }) {
  return (
    <form action={signOutAction} aria-label="Keluar dari sesi">
      <Button
        type="submit"
        variant="outline"
        size="default"
        aria-label={`Keluar (${email})`}
        className="min-h-11 border-border-emphasized px-3 text-xs font-medium focus-visible:ring-offset-card sm:h-9 sm:min-h-9 sm:px-4"
      >
        <LogOut aria-hidden="true" className="hidden sm:inline-block" />
        Keluar
      </Button>
    </form>
  );
}

export function NavAuth() {
  const { user, loading, refreshAuth } = useAuth();
  const pathname = usePathname() ?? "";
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
    return <NavAuthSignedIn email={user.email} />;
  }

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }

  return (
    <Button
      type="button"
      onClick={masuk}
      aria-label="Masuk ke EduAdmin Pro Premium"
      className="min-h-11 px-3 text-xs font-medium focus-visible:ring-offset-card sm:h-9 sm:min-h-9 sm:px-4"
    >
      <LogIn aria-hidden="true" className="hidden sm:inline-block" />
      Masuk
    </Button>
  );
}
