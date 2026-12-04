import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { PemilihWarna } from "./pemilih-warna";
import { ThemeProvider } from "./theme-provider";

describe("PemilihWarna — Dynamic color theme switcher", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.seed;
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it("opens menu, exposes APG menu roles/tabIndex, supports keyboard nav, and restores focus cleanly", () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="light">
        <PemilihWarna />
      </ThemeProvider>
    );

    const trigger = screen.getByRole("button", {
      name: /Pilih tema warna/i,
    });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const menu = screen.getByRole("menu", { name: /Tema Warna/i });
    expect(menu).toBeInTheDocument();

    const radios = screen.getAllByRole("menuitemradio");
    expect(radios).toHaveLength(4);
    radios.forEach((radio) => expect(radio).toHaveAttribute("tabindex", "-1"));
    expect(document.activeElement).toBe(radios[0]);

    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(document.activeElement).toBe(radios[1]);

    const terakotaOption = screen.getByRole("menuitemradio", {
      name: /Terakota/i,
    });
    fireEvent.click(terakotaOption);

    expect(document.documentElement.dataset.seed).toBe("terakota");
    expect(window.localStorage.getItem("eapp_color_seed")).toBe("terakota");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);

    // Tab closes menu while preserving focus progression on trigger
    fireEvent.click(trigger);
    const activeMenu = screen.getByRole("menu");
    fireEvent.keyDown(activeMenu, { key: "Tab" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);

    // Escape closes menu and returns focus to trigger
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
