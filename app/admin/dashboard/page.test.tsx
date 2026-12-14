import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import AdminDashboardOverview from "@/app/admin/dashboard/page";
import * as dataService from "@/lib/dataService";

vi.mock("@/lib/dataService", () => ({
  getLayananList: vi.fn(),
  getTestimoniList: vi.fn(),
  getKategoriList: vi.fn(),
}));

describe("AdminDashboardOverview", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders metrics including active service percentage and fallback thumbnail", async () => {
    vi.mocked(dataService.getLayananList).mockResolvedValue([
      {
        id_layanan: 1,
        id_kategori: 1,
        id_admin: 1,
        nama_layanan: "Paket Bromo",
        slug: "paket-bromo",
        deskripsi: "Wisata Bromo",
        tujuan: "Malang",
        durasi: "2 Hari",
        itinerary: null,
        harga: 500000,
        is_active: true,
        foto: [],
        kategori: { id_kategori: 1, nama_kategori: "Wisata", slug: "wisata" },
      },
      {
        id_layanan: 2,
        id_kategori: 1,
        id_admin: 1,
        nama_layanan: "Paket Jogja",
        slug: "paket-jogja",
        deskripsi: "Wisata Jogja",
        tujuan: "Yogyakarta",
        durasi: "3 Hari",
        itinerary: null,
        harga: 750000,
        is_active: false,
        foto: [],
      },
    ]);
    vi.mocked(dataService.getTestimoniList).mockResolvedValue([
      {
        id_testimoni: 1,
        id_layanan: 1,
        id_admin: 1,
        nama_pelanggan: "Budi",
        ulasan: "Mantap",
        rating: 5,
        is_published: true,
      },
    ]);
    vi.mocked(dataService.getKategoriList).mockResolvedValue([
      { id_kategori: 1, nama_kategori: "Wisata", slug: "wisata" },
    ]);

    const ui = await AdminDashboardOverview();
    const { container } = render(ui);

    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(screen.getByText("1 Tayang Aktif")).toBeInTheDocument();
    expect(screen.getByText("Paket Bromo")).toBeInTheDocument();

    const thumb = container.querySelector('[style*="background-image"]');
    expect(thumb).toHaveStyle({
      backgroundImage:
        "url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=100&q=80)",
    });
  });

  it("renders 0% when there are no layanan", async () => {
    vi.mocked(dataService.getLayananList).mockResolvedValue([]);
    vi.mocked(dataService.getTestimoniList).mockResolvedValue([]);
    vi.mocked(dataService.getKategoriList).mockResolvedValue([]);

    const ui = await AdminDashboardOverview();
    render(ui);

    expect(screen.getByText("0%")).toBeInTheDocument();
  });
});
