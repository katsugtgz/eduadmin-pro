"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { LogIn } from "lucide-react";

import { useMasuk } from "@/components/akses/use-masuk";
import { Button, type ButtonProps } from "@/components/ui/button";

/**
 * TombolMasuk — primary client-side login trigger.
 */
export function TombolMasuk({
  className,
  size = "default",
}: {
  className?: string;
  size?: ButtonProps["size"];
}) {
  const { refreshAuth } = useAuth();
  const masuk = useMasuk(refreshAuth);
  return (
    <Button
      type="button"
      size={size}
      onClick={masuk}
      className={className}
      aria-label="Masuk ke EduAdmin Pro Premium"
    >
      <LogIn aria-hidden="true" />
      Masuk
    </Button>
  );
}
