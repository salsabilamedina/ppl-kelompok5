import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AdminKategoriPage from "@/app/admin/dashboard/kategori/page";
import * as dataService from "@/lib/dataService";

vi.mock("@/lib/dataService", () => ({
  getKategoriList: vi.fn(),
  getLayananList: vi.fn(),
}));

describe("AdminKategoriPage", () => {
  it("renders category list with registered service counts", async () => {
    vi.mocked(dataService.getKategoriList).mockResolvedValue([
      { id_kategori: 1, nama_kategori: "Paket Wisata", slug: "paket-wisata" },
      { id_kategori: 2, nama_kategori: "Rental Bus", slug: "rental-bus" },
    ]);
    vi.mocked(dataService.getLayananList).mockResolvedValue([
      {
        id_layanan: 1,
        id_kategori: 1,
        id_admin: 1,
        nama_layanan: "Bromo",
        slug: "bromo",
        deskripsi: "Desc",
        tujuan: "Malang",
        durasi: "2H",
        itinerary: null,
        harga: 100000,
        is_active: true,
        kategori: {
          id_kategori: 1,
          nama_kategori: "Paket Wisata",
          slug: "paket-wisata",
        },
      },
    ]);

    const ui = await AdminKategoriPage();
    render(ui);

    expect(screen.getByText("Paket Wisata")).toBeInTheDocument();
    expect(screen.getByText("/paket-wisata")).toBeInTheDocument();
    expect(screen.getByText("1 Layanan")).toBeInTheDocument();
    expect(screen.getByText("0 Layanan")).toBeInTheDocument();
  });
});
