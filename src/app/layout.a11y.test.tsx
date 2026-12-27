import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";

import { vi } from "vitest";

vi.mock("@workos-inc/authkit-nextjs/components", () => ({
  useAuth: () => ({ user: null, loading: false, refreshAuth: vi.fn() }),
  AuthKitProvider: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));
vi.mock("@/app/auth/actions", () => ({
  signOutAction: vi.fn(),
  pilihSatuanPendidikanAction: vi.fn(),
}));

import { AppShell } from "@/components/app-shell";

const layoutSource = readFileSync(
  path.resolve(__dirname, "layout.tsx"),
  "utf8",
);

describe("Root layout — A11Y baseline", () => {
  it("declares <html lang=\"id\"> and dir=\"ltr\" for Bahasa Indonesia LTR", () => {
    expect(layoutSource).toMatch(/<html\s+lang=["']id["']\s+dir=["']ltr["']/);
  });

  it("exports a viewport with width=device-width and initialScale=1", () => {
    expect(layoutSource).toMatch(/width:\s*["']device-width["']/);
    expect(layoutSource).toMatch(/initialScale:\s*1\b/);
  });

  it("declares viewport themeColor matching exact sRGB surface hexes (#f5f4f2 / #080a0d)", () => {
    expect(layoutSource).toMatch(/\(prefers-color-scheme:\s*light\)["'],\s*color:\s*["']#f5f4f2["']/);
    expect(layoutSource).toMatch(/\(prefers-color-scheme:\s*dark\)["'],\s*color:\s*["']#080a0d["']/);
  });
});

describe("AppShell — skip-link and main-content target", () => {
  it("renders a skip link that jumps to #konten-utama", () => {
    render(
      <AppShell>
        <p>konten</p>
      </AppShell>,
    );
    const skip = screen.getByRole("link", {
      name: /Langsung ke konten/i,
    });
    expect(skip.getAttribute("href")).toBe("#konten-utama");
    // sr-only until focused → keyboard users can tab into it.
    expect(skip.className).toMatch(/sr-only/);
    expect(skip.className).toMatch(/focus:not-sr-only/);
  });

  it("exposes the main wrapper as id=\"konten-utama\" for the skip target", () => {
    const { container } = render(
      <AppShell>
        <p>konten</p>
      </AppShell>,
    );
    const main = container.querySelector("main#konten-utama");
    expect(main).not.toBeNull();
  });

  it("keeps the outer shell transparent so body map-paper grid stays visible", () => {
    const { container } = render(
      <AppShell>
        <p>konten</p>
      </AppShell>,
    );
    const rootWrapper = container.firstElementChild;
    expect(rootWrapper).not.toBeNull();
    expect(rootWrapper).not.toHaveClass("bg-background");
  });

  it("gives the brand link a 44px minimum target height and hides 'Premium' below 2xl", () => {
    render(
      <AppShell>
        <p>konten</p>
      </AppShell>,
    );
    const brandLink = screen.getByRole("link", {
      name: /Beranda EduAdmin Pro Premium/i,
    });
    expect(brandLink).toHaveClass("min-h-11");

    const premiumSpan = within(brandLink).getByText("Premium");
    expect(premiumSpan).toHaveClass("hidden", "2xl:inline");
  });
});
