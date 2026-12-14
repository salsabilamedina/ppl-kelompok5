import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import AdminDashboardLayout from "./layout";
import { mockPush, mockRefresh } from "../../../vitest.setup";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    width,
    height,
    className,
  }: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
  }) =>
    React.createElement("img", {
      src,
      alt,
      width,
      height,
      className,
    }),
}));

describe("AdminDashboardLayout", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", vi.fn());
    vi.stubGlobal("confirm", vi.fn(() => true));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("memuat user dari /api/auth/me dan merender menu serta children", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        user: { id: 1, username: "admin", nama: "Admin Astour" },
      }),
    } as Response);

    render(
      <AdminDashboardLayout>
        <div>Konten Dashboard</div>
      </AdminDashboardLayout>
    );

    expect(screen.getByText("Konten Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Ringkasan")).toBeInTheDocument();
    expect(screen.getByText("Katalog Layanan")).toBeInTheDocument();
    expect(screen.getByText("Ulasan & Testimoni")).toBeInTheDocument();
    expect(screen.getByText("Profil Perusahaan")).toBeInTheDocument();

    expect(await screen.findByText("Admin Astour")).toBeInTheDocument();
    expect(screen.getByText("@admin • Admin")).toBeInTheDocument();
    expect(screen.getByText("Kredensial Aktif: Admin Astour")).toBeInTheDocument();
  });

  it("redirect ke /admin/login jika /api/auth/me gagal (!ok)", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: "Unauthorized" }),
    } as Response);

    render(
      <AdminDashboardLayout>
        <div>Konten</div>
      </AdminDashboardLayout>
    );

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/admin/login");
    });
  });

  it("redirect ke /admin/login jika /api/auth/me reject", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockRejectedValueOnce(new Error("Network error"));

    render(
      <AdminDashboardLayout>
        <div>Konten</div>
      </AdminDashboardLayout>
    );

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/admin/login");
    });
  });

  it("membuka dan menutup sidebar mobile saat tombol menu diklik", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ user: { id: 1, username: "admin", nama: "Admin" } }),
    } as Response);

    const { container } = render(
      <AdminDashboardLayout>
        <div>Konten</div>
      </AdminDashboardLayout>
    );

    const aside = container.querySelector("aside");
    expect(aside?.className).toContain("-translate-x-full");

    const buttons = screen.getAllByRole("button");
    const mobileToggleButton = buttons[0];
    fireEvent.click(mobileToggleButton);

    expect(aside?.className).toContain("translate-x-0");
    expect(aside?.className).not.toContain("-translate-x-full");
  });

  it("memanggil logout API dan redirect saat user konfirmasi keluar", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockImplementation(async (input) => {
      if (input === "/api/auth/logout") {
        return { ok: true, json: async () => ({ ok: true }) } as Response;
      }
      return {
        ok: true,
        json: async () => ({ user: { id: 1, username: "admin", nama: "Admin" } }),
      } as Response;
    });

    render(
      <AdminDashboardLayout>
        <div>Konten</div>
      </AdminDashboardLayout>
    );

    await screen.findByText("Admin");
    fireEvent.click(screen.getByRole("button", { name: /Keluar Sesi/i }));

    await waitFor(() => {
      expect(confirm).toHaveBeenCalled();
      expect(fetchMock).toHaveBeenCalledWith("/api/auth/logout", { method: "POST" });
      expect(mockPush).toHaveBeenCalledWith("/admin/login");
      expect(mockRefresh).toHaveBeenCalled();
    });
  });

  it("tidak memanggil logout API jika user membatalkan konfirmasi", async () => {
    vi.stubGlobal("confirm", vi.fn(() => false));
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ user: { id: 1, username: "admin", nama: "Admin" } }),
    } as Response);

    render(
      <AdminDashboardLayout>
        <div>Konten</div>
      </AdminDashboardLayout>
    );

    await screen.findByText("Admin");
    fireEvent.click(screen.getByRole("button", { name: /Keluar Sesi/i }));

    expect(confirm).toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalledWith("/api/auth/logout", expect.anything());
    expect(mockPush).not.toHaveBeenCalled();
  });
});
