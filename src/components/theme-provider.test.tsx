import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";

const useThemeMock = vi.fn<() => { resolvedTheme?: string }>();

vi.mock("next-themes", () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  useTheme: () => useThemeMock(),
}));

import { ThemeProvider } from "./theme-provider";

describe("ThemeProvider — theme-color meta sync", () => {
  afterEach(() => {
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((el) => el.remove());
    useThemeMock.mockReset();
  });

  it("syncs meta[name='theme-color'] to #f5f4f2 when resolvedTheme is light", () => {
    useThemeMock.mockReturnValue({ resolvedTheme: "light" });

    render(
      <ThemeProvider>
        <span>child</span>
      </ThemeProvider>,
    );

    const meta = document.querySelector('meta[name="theme-color"]');
    expect(meta).not.toBeNull();
    expect(meta?.getAttribute("content")).toBe("#f5f4f2");
  });

  it("syncs existing meta[name='theme-color'] elements to #080a0d when resolvedTheme is dark", () => {
    const existing = document.createElement("meta");
    existing.name = "theme-color";
    existing.content = "#f5f4f2";
    document.head.appendChild(existing);

    useThemeMock.mockReturnValue({ resolvedTheme: "dark" });

    render(
      <ThemeProvider>
        <span>child</span>
      </ThemeProvider>,
    );

    const metas = document.querySelectorAll('meta[name="theme-color"]');
    expect(metas).toHaveLength(1);
    expect(metas[0]?.getAttribute("content")).toBe("#080a0d");
  });
});
