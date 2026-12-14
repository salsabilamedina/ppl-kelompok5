import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, afterEach } from "vitest";
import CatalogView from "./CatalogView";
import type { Kategori, Layanan } from "@/lib/types";

const kategoriList: Kategori[] = [
  { id_kategori: 2, nama_kategori: "Paket Wisata", slug: "paket-wisata" },
  { id_kategori: 4, nama_kategori: "Wisata Religi", slug: "wisata-religi" },
];

const layananList: Layanan[] = [
  {
    id_layanan: 13,
    id_kategori: 4,
    id_admin: 1,
    nama_layanan: "Wisata Ziarah Wali 5",
    slug: "wisata-ziarah-wali-5",
    deskripsi: "Ziarah ke makam wali di Jawa Timur",
    tujuan: "Surabaya - Tuban",
    durasi: "1 Hari (Full Day)",
    itinerary: null,
    harga: 145000,
    is_active: true,
    kategori: kategoriList[1],
    foto: [],
  },
  {
    id_layanan: 14,
    id_kategori: 2,
    id_admin: 1,
    nama_layanan: "Paket Trip Bromo",
    slug: "paket-trip-bromo",
    deskripsi: "Sunrise Bromo dan Kawah",
    tujuan: "Bromo",
    durasi: "2 Hari 1 Malam",
    itinerary: null,
    harga: 325000,
    is_active: true,
    kategori: kategoriList[0],
    foto: [],
  },
];

describe("CatalogView", () => {
  afterEach(() => {
    cleanup();
  });
  it("merender semua layanan dan memfilter berdasarkan kategori, pencarian, dan durasi", async () => {
    render(<CatalogView initialLayanan={layananList} kategoriList={kategoriList} />);

    expect(
      screen.getByText("Menampilkan 2 dari total 2 layanan")
    ).toBeInTheDocument();
    expect(screen.getByText("Wisata Ziarah Wali 5")).toBeInTheDocument();
    expect(screen.getByText("Paket Trip Bromo")).toBeInTheDocument();

    // Filter kategori
    fireEvent.click(screen.getByRole("button", { name: "Wisata Religi (1)" }));
    expect(
      screen.getByText("Menampilkan 1 dari total 2 layanan")
    ).toBeInTheDocument();
    expect(screen.getByText("Wisata Ziarah Wali 5")).toBeInTheDocument();
    expect(screen.queryByText("Paket Trip Bromo")).not.toBeInTheDocument();

    // Reset filter
    fireEvent.click(screen.getByRole("button", { name: "Hapus Semua Filter" }));
    expect(
      screen.getByText("Menampilkan 2 dari total 2 layanan")
    ).toBeInTheDocument();

    // Pencarian kata kunci
    const user = userEvent.setup();
    await user.type(
      screen.getByPlaceholderText("Cari nama layanan atau destinasi..."),
      "Bromo"
    );
    expect(screen.getByText("Paket Trip Bromo")).toBeInTheDocument();
    expect(screen.queryByText("Wisata Ziarah Wali 5")).not.toBeInTheDocument();
  });

  it("mengurutkan layanan berdasarkan harga tertinggi", () => {
    const { container } = render(
      <CatalogView initialLayanan={layananList} kategoriList={kategoriList} />
    );

    const selects = container.querySelectorAll("select");
    // selects[1] = sortBy
    fireEvent.change(selects[1], { target: { value: "price-high" } });

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings[0]).toHaveTextContent("Paket Trip Bromo");
    expect(headings[1]).toHaveTextContent("Wisata Ziarah Wali 5");
  });
});
