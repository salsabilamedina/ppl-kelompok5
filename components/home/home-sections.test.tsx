import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FeaturedServices from "@/components/home/FeaturedServices";
import PopularPackages from "@/components/home/PopularPackages";
import SearchBar from "@/components/home/SearchBar";
import Testimonials from "@/components/home/Testimonials";
import TourProvider from "@/components/home/TourProvider";
import { buildFilterOptions, layananToPackage } from "@/lib/packages";

const sampleKategori = [
  { id_kategori: 1, nama_kategori: "Paket Wisata", slug: "paket-wisata" },
];

const sampleLayanan = [
  {
    id_layanan: 1,
    id_kategori: 1,
    id_admin: 1,
    nama_layanan: "Bromo Sunrise",
    slug: "bromo-sunrise",
    deskripsi: "Seru",
    tujuan: "Malang",
    durasi: "2 Hari",
    itinerary: null,
    harga: 500000,
    is_active: true,
    kategori: sampleKategori[0],
    foto: [
      {
        id_foto: 1,
        id_layanan: 1,
        file_foto: "https://example.com/bromo.jpg",
        is_primary: true,
      },
    ],
  },
];

describe("Additional home components owned by A", () => {
  it("renders FeaturedServices and Testimonials", () => {
    render(
      <>
        <FeaturedServices
          kategoriList={sampleKategori}
          layananList={sampleLayanan}
        />
        <Testimonials
          testimonials={[
            {
              id_testimoni: 1,
              id_layanan: 1,
              id_admin: 1,
              nama_pelanggan: "Siti",
              ulasan: "Pelayanan sangat ramah!",
              rating: 5,
              is_published: true,
              nama_layanan: "Bromo Sunrise",
            },
          ]}
        />
      </>
    );

    expect(screen.getByText("Layanan Unggulan Kami")).toBeInTheDocument();
    expect(screen.getByText("Paket Wisata")).toBeInTheDocument();
    expect(screen.getByText(/Pelayanan sangat ramah!/i)).toBeInTheDocument();
  });

  it("renders SearchBar and PopularPackages inside TourProvider", () => {
    const packages = sampleLayanan.map(layananToPackage);
    const filterOptions = buildFilterOptions(packages, sampleKategori);
    render(
      <TourProvider
        packages={packages}
        filterOptions={filterOptions}
        whatsappNumber="628123"
      >
        <SearchBar />
        <PopularPackages />
      </TourProvider>
    );

    expect(screen.getAllByText("Bromo Sunrise").length).toBeGreaterThan(0);
  });
});
