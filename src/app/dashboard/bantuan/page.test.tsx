import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { TRANSIT_LINE_ORDER } from "@/components/ui/transit-line-meta";

import DashboardBantuanPage from "./page";

describe("Dashboard /bantuan page — Pusat Bantuan", () => {
  it("renders the page title 'Pusat Bantuan' and FAQ heading in Bahasa", () => {
    render(<DashboardBantuanPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Pusat Bantuan/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Pertanyaan yang sering diajukan/i,
      }),
    ).toBeInTheDocument();
  });

  it("lists the four core FAQ topics (Satuan Pendidikan, Peserta Didik, Nilai, E-Raport)", () => {
    render(<DashboardBantuanPage />);
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Bagaimana cara memilih Satuan Pendidikan/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Bagaimana cara menambah Peserta Didik/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Bagaimana cara mencatat nilai/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Bagaimana cara mencetak E-Raport/i,
      }),
    ).toBeInTheDocument();
  });

  it("documents the MVP scope boundary in the batasan FAQ", () => {
    render(<DashboardBantuanPage />);
    expect(
      screen.getByText(/portal wali murid/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/docs\/POST-MVP\.md/i),
    ).toBeInTheDocument();
  });

  it("reflects accurate manual attendance, Admin-only student creation, Admin grade ownership exception, and dynamic line count", () => {
    render(<DashboardBantuanPage />);
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: /Bagaimana cara mencatat Absensi Harian/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Pemindai QR belum tersedia pada versi awal/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Admin dapat menambah Peserta Didik baru/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Admin dapat mengelola catatan nilai di tingkat Satuan Pendidikan/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`${TRANSIT_LINE_ORDER.length} JALUR`),
    ).toBeInTheDocument();
  });
});
