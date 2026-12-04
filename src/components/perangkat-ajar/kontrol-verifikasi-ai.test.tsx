import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { KontrolVerifikasiAi } from "./kontrol-verifikasi-ai";

describe("KontrolVerifikasiAi — warning text and status pill tokens", () => {
  it("uses text-warning-text on neutral surface and bg-warning-muted/text-on-warning-muted on the status pill", () => {
    render(
      <KontrolVerifikasiAi
        statusDokumenAi="menunggu"
        bolehUbah={false}
        perangkatAjarId="pa-1"
        action={vi.fn()}
      />,
    );

    const statusPill = screen.getByText("Menunggu Verifikasi");
    expect(statusPill).toHaveClass("bg-warning-muted", "text-on-warning-muted");

    const warningCopy = screen.getByText(
      /Konten AI belum diverifikasi tidak dapat digunakan sebagai dokumen resmi\./i,
    );
    expect(warningCopy).toHaveClass("text-warning-text");
    expect(warningCopy).not.toHaveClass("text-warning");
    expect(warningCopy).not.toHaveClass("text-on-warning-muted");

    const warningIcon = warningCopy.querySelector("svg");
    expect(warningIcon).not.toBeNull();
    expect(warningIcon).toHaveClass("text-warning-text");
  });
});
