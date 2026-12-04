import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

const useAuthMock = vi.fn();

vi.mock("@workos-inc/authkit-nextjs/components", () => ({
  useAuth: () => useAuthMock(),
}));

vi.mock("@/app/auth/actions", () => ({
  signOutAction: vi.fn(),
}));

import { NavAuth } from "./nav-auth";

describe("NavAuth — compact narrow-phone layout with 44px target", () => {
  beforeEach(() => {
    useAuthMock.mockReset();
  });

  it("renders unauthenticated Masuk button with compact padding, 44px min-height, and hidden icon below sm", () => {
    useAuthMock.mockReturnValue({
      user: null,
      loading: false,
      refreshAuth: vi.fn(),
    });

    render(<NavAuth />);

    const button = screen.getByRole("button", {
      name: /Masuk ke EduAdmin Pro Premium/i,
    });
    expect(button).toHaveClass("px-3", "sm:px-4", "min-h-11");

    const svg = button.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass("hidden", "sm:inline-block");
  });

  it("renders authenticated Keluar button with compact padding, 44px min-height, and hidden icon below sm", () => {
    useAuthMock.mockReturnValue({
      user: { email: "guru@sekolah.id" },
      loading: false,
      refreshAuth: vi.fn(),
    });

    render(<NavAuth />);

    const button = screen.getByRole("button", {
      name: /Keluar \(guru@sekolah\.id\)/i,
    });
    expect(button).toHaveClass("px-3", "sm:px-4", "min-h-11");

    const svg = button.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass("hidden", "sm:inline-block");
  });
});
