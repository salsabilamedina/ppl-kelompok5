import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CatalogPage from "@/app/katalog/page";
import * as dataService from "@/lib/dataService";

vi.mock("@/lib/dataService", () => ({
  getProfilPerusahaan: vi.fn(),
  getLayananList: vi.fn(),
  getKategoriList: vi.fn(),
}));

vi.mock("@/components/Navbar", () => ({
  default: () => <nav data-testid="navbar" />,
}));

vi.mock("@/components/Footer", () => ({
  default: () => <footer data-testid="footer" />,
}));

vi.mock("@/components/CatalogView", () => ({
  default: ({
    initialCategory,
    initialSearch,
  }: {
    initialCategory: string;
    initialSearch: string;
  }) => (
    <div data-testid="catalog-view">
      {initialCategory}:{initialSearch}
    </div>
  ),
}));

describe("CatalogPage", () => {
  it("renders catalog header and passes searchParams to CatalogView", async () => {
    vi.mocked(dataService.getProfilPerusahaan).mockResolvedValue({
      id_profil: 1,
      id_admin: 1,
      nama_perusahaan: "AS.TOUR",
      deskripsi_profil: "Travel",
      alamat: "Malang",
      kontak_whatsapp: "628123",
      email: "info@astour.id",
    });
    vi.mocked(dataService.getLayananList).mockResolvedValue([]);
    vi.mocked(dataService.getKategoriList).mockResolvedValue([]);

    const ui = await CatalogPage({
      searchParams: Promise.resolve({ kategori: "wisata", q: "bromo" }),
    });
    render(ui);

    expect(
      screen.getByText(/Pilihan Paket Wisata & Rental Armada/i)
    ).toBeInTheDocument();
    expect(screen.getByTestId("catalog-view")).toHaveTextContent(
      "wisata:bromo"
    );
  });
});
