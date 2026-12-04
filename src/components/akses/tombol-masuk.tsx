"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useMasuk } from "@/components/akses/use-masuk";

/**
 * TombolMasuk — primary client-side login trigger.
 */
export function TombolMasuk({ className }: { className?: string }) {
  const { refreshAuth } = useAuth();
  const masuk = useMasuk(refreshAuth);
  return (
    <Button
      type="button"
      onClick={masuk}
      className={className}
      aria-label="Masuk ke EduAdmin Pro Premium"
    >
      <LogIn aria-hidden="true" />
      Masuk
    </Button>
  );
}
