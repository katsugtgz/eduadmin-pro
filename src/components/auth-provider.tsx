"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AuthKitProvider,
  useAuth,
} from "@workos-inc/authkit-nextjs/components";

const PUBLIC_INITIAL_AUTH = { user: null } as const;

/**
 * Returns `true` when `pathname` is covered by `src/middleware.ts`
 * (`authkitMiddleware()`). Public pages (`/`, `/panduan`, `/bantuan`) stay
 * outside the matcher, so `AuthKitProvider` must skip its mount `getAuthAction`
 * call there to avoid calling `withAuth()` without `x-workos-middleware`.
 */
export function isAuthMiddlewarePath(
  pathname: string | null | undefined,
): boolean {
  if (!pathname) return false;
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/onboarding"
  );
}

function AuthRouteSync({ initiallyCovered }: { initiallyCovered: boolean }) {
  const pathname = usePathname();
  const { getAuth } = useAuth();
  const syncedRef = useRef(initiallyCovered);

  useEffect(() => {
    if (syncedRef.current || !isAuthMiddlewarePath(pathname)) {
      return;
    }
    syncedRef.current = true;
    void getAuth();
  }, [pathname, getAuth]);

  return null;
}

/**
 * Wraps `AuthKitProvider` so public routes outside `src/middleware.ts` skip
 * `getAuthAction()` on mount, then sync auth once if client navigation enters
 * a middleware-covered route.
 */
export function AppAuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [initiallyCovered] = useState(() => isAuthMiddlewarePath(pathname));

  return (
    <AuthKitProvider
      initialAuth={initiallyCovered ? undefined : PUBLIC_INITIAL_AUTH}
    >
      <AuthRouteSync initiallyCovered={initiallyCovered} />
      {children}
    </AuthKitProvider>
  );
}
