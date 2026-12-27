"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AuthKitProvider,
  useAuth,
} from "@workos-inc/authkit-nextjs/components";

import { isAuthMiddlewarePath } from "./auth-middleware-paths";

const PUBLIC_INITIAL_AUTH = { user: null } as const;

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
