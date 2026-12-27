import { beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";

const mocks = vi.hoisted(() => ({
  usePathname: vi.fn<() => string | null>(() => "/"),
  getAuth: vi.fn<() => Promise<void>>(async () => {}),
  authKitProviderSpy: vi.fn<(props: { initialAuth?: unknown }) => void>(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.usePathname(),
}));

vi.mock("@workos-inc/authkit-nextjs/components", () => ({
  AuthKitProvider: ({
    children,
    initialAuth,
  }: {
    children: React.ReactNode;
    initialAuth?: unknown;
  }) => {
    mocks.authKitProviderSpy({ initialAuth });
    return <>{children}</>;
  },
  useAuth: () => ({
    user: null,
    loading: false,
    getAuth: mocks.getAuth,
    refreshAuth: vi.fn(),
  }),
}));

vi.mock("@workos-inc/authkit-nextjs", () => ({
  authkitMiddleware: () => vi.fn(),
}));

import { config as middlewareConfig } from "@/middleware";
import { AppAuthProvider } from "./auth-provider";
import { isAuthMiddlewarePath } from "./auth-middleware-paths";

beforeEach(() => {
  mocks.usePathname.mockReset();
  mocks.usePathname.mockReturnValue("/");
  mocks.getAuth.mockReset();
  mocks.getAuth.mockResolvedValue(undefined);
  mocks.authKitProviderSpy.mockReset();
});

describe("isAuthMiddlewarePath", () => {
  it("returns true for middleware-covered page paths and false for public/unmatched paths", () => {
    expect(isAuthMiddlewarePath("/dashboard")).toBe(true);
    expect(isAuthMiddlewarePath("/dashboard/peserta-didik")).toBe(true);
    expect(isAuthMiddlewarePath("/onboarding")).toBe(true);

    expect(isAuthMiddlewarePath("/")).toBe(false);
    expect(isAuthMiddlewarePath("/panduan")).toBe(false);
    expect(isAuthMiddlewarePath("/bantuan")).toBe(false);
    expect(isAuthMiddlewarePath("/health")).toBe(false);
    expect(isAuthMiddlewarePath("/dashboard-other")).toBe(false);
    expect(isAuthMiddlewarePath("/onboarding/sub")).toBe(false);
    expect(isAuthMiddlewarePath(null)).toBe(false);
  });

  it("matches every non-API path pattern in src/middleware.ts config.matcher", () => {
    const nonApiMatchers = middlewareConfig.matcher.filter(
      (pattern) => !pattern.startsWith("/api/"),
    );
    expect(nonApiMatchers.length).toBeGreaterThan(0);

    for (const pattern of nonApiMatchers) {
      const samplePath = pattern.endsWith("/:path*")
        ? `${pattern.slice(0, -"/:path*".length)}/sample`
        : pattern;
      expect(isAuthMiddlewarePath(samplePath)).toBe(true);
    }
  });
});

describe("AppAuthProvider", () => {
  it.each(["/", "/panduan", "/bantuan"])(
    "passes initialAuth={{ user: null }} on public route %s and does not call getAuth()",
    (route) => {
      mocks.usePathname.mockReturnValue(route);

      render(
        <AppAuthProvider>
          <span>content</span>
        </AppAuthProvider>,
      );

      expect(mocks.authKitProviderSpy).toHaveBeenCalledWith({
        initialAuth: { user: null },
      });
      expect(mocks.getAuth).not.toHaveBeenCalled();
    },
  );

  it.each(["/dashboard", "/dashboard/peserta-didik", "/onboarding"])(
    "passes initialAuth=undefined on middleware-covered route %s without duplicate getAuth()",
    (route) => {
      mocks.usePathname.mockReturnValue(route);

      render(
        <AppAuthProvider>
          <span>content</span>
        </AppAuthProvider>,
      );

      expect(mocks.authKitProviderSpy).toHaveBeenCalledWith({
        initialAuth: undefined,
      });
      expect(mocks.getAuth).not.toHaveBeenCalled();
    },
  );

  it("calls getAuth() once upon navigating from '/' to '/dashboard' and not on subsequent navigations", () => {
    mocks.usePathname.mockReturnValue("/");

    const { rerender } = render(
      <AppAuthProvider>
        <span>content</span>
      </AppAuthProvider>,
    );
    expect(mocks.getAuth).not.toHaveBeenCalled();

    mocks.usePathname.mockReturnValue("/dashboard");
    rerender(
      <AppAuthProvider>
        <span>content</span>
      </AppAuthProvider>,
    );
    expect(mocks.getAuth).toHaveBeenCalledTimes(1);

    mocks.usePathname.mockReturnValue("/dashboard/peserta-didik");
    rerender(
      <AppAuthProvider>
        <span>content</span>
      </AppAuthProvider>,
    );
    expect(mocks.getAuth).toHaveBeenCalledTimes(1);

    mocks.usePathname.mockReturnValue("/");
    rerender(
      <AppAuthProvider>
        <span>content</span>
      </AppAuthProvider>,
    );
    expect(mocks.getAuth).toHaveBeenCalledTimes(1);
  });
});
