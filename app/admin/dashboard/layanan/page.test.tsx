import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AdminLayananListPage from "@/app/admin/dashboard/layanan/page";

const mockLayanan = [
  {
    id_layanan: 1,
    id_kategori: 1,
    id_admin: 1,
    nama_layanan: "Paket Wisata Bromo",
    slug: "paket-wisata-bromo",
    deskripsi: "Seru",
    tujuan: "Malang",
    durasi: "2 Hari",
    itinerary: null,
    harga: 500000,
    is_active: true,
    foto: [],
    kategori: { id_kategori: 1, nama_kategori: "Wisata", slug: "wisata" },
  },
];

describe("AdminLayananListPage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    global.fetch = vi.fn((url: string | URL | Request, init?: RequestInit) => {
      const target = typeof url === "string" ? url : url.toString();
      if (target.includes("/api/layanan?all=true")) {
        return Promise.resolve({
          ok: true,
          json: async () => mockLayanan,
        } as Response);
      }
      if (target.includes("/api/kategori")) {
        return Promise.resolve({
          ok: true,
          json: async () => [
            { id_kategori: 1, nama_kategori: "Wisata", slug: "wisata" },
          ],
        } as Response);
      }
      if (target === "/api/layanan" && init?.method === "PUT") {
        return Promise.resolve({
          ok: true,
          json: async () => ({ success: true }),
        } as Response);
      }
      return Promise.resolve({ ok: false, json: async () => ({}) } as Response);
    }) as typeof fetch;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("loads layanan on mount and clears status message after 3000ms timeout", async () => {
    const { container } = render(<AdminLayananListPage />);

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(screen.getByText("Paket Wisata Bromo")).toBeInTheDocument();
    const thumb = container.querySelector('[style*="background-image"]');
    expect(thumb).toHaveStyle({
      backgroundImage:
        "url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=150&q=80)",
    });

    const toggleBtn = screen.getByRole("button", { name: /Tayang Publik/i });
    await act(async () => {
      fireEvent.click(toggleBtn);
      await Promise.resolve();
    });

    expect(
      screen.getByText("Status Paket Wisata Bromo berhasil diperbarui.")
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(
      screen.queryByText("Status Paket Wisata Bromo berhasil diperbarui.")
    ).not.toBeInTheDocument();
  });
});
