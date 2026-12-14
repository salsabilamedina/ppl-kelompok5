import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import ServiceDetailView from "./ServiceDetailView";
import type { Layanan, ProfilPerusahaan } from "@/lib/types";

const sampleProfil: ProfilPerusahaan = {
  id_profil: 1,
  id_admin: 1,
  nama_perusahaan: "AS.TOUR TRAVEL",
  deskripsi_profil: "Mitra perjalanan terpercaya",
  alamat: "Gresik",
  kontak_whatsapp: "6281232167707",
  email: "info@astourtravel.id",
};

const sampleLayanan: Layanan = {
  id_layanan: 15,
  id_kategori: 2,
  id_admin: 1,
  nama_layanan: "Paket Trip Bromo 20 Orang",
  slug: "paket-trip-bromo-20-orang",
  deskripsi: "Eksplorasi sunrise Bromo dengan 4 unit Jeep.",
  tujuan: "Kawasan Kawah Bromo",
  durasi: "1 Hari (Midnight Tour)",
  itinerary: "03:30 - Menuju Sunrise Point",
  harga: 325000,
  is_active: true,
  kategori: { id_kategori: 2, nama_kategori: "Paket Wisata", slug: "paket-wisata" },
  fasilitas: [
    { id_fasilitas: 1, id_layanan: 15, nama_fasilitas: "4 Jeep 4x4", tipe: "include" },
    { id_fasilitas: 2, id_layanan: 15, nama_fasilitas: "Sewa kuda", tipe: "exclude" },
  ],
  foto: [
    { id_foto: 1, id_layanan: 15, file_foto: "https://example.com/1.jpg", is_primary: true },
    { id_foto: 2, id_layanan: 15, file_foto: "https://example.com/2.jpg", is_primary: false },
  ],
};

describe("ServiceDetailView", () => {
  afterEach(() => {
    cleanup();
  });
  it("merender detail layanan, fasilitas, itinerary, harga, dan layanan terkait", () => {
    render(
      <ServiceDetailView
        layanan={sampleLayanan}
        profil={sampleProfil}
        relatedLayanan={[
          {
            ...sampleLayanan,
            id_layanan: 16,
            nama_layanan: "Wisata Jogja One Day",
            slug: "wisata-jogja-one-day",
            harga: 350000,
          },
        ]}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Paket Trip Bromo 20 Orang" })
    ).toBeInTheDocument();
    expect(screen.getByText("Kawasan Kawah Bromo")).toBeInTheDocument();
    expect(screen.getByText(/Durasi: 1 Hari/)).toBeInTheDocument();
    expect(screen.getByText(/Rp\s*325\.000/)).toBeInTheDocument();
    expect(screen.getByText("03:30 - Menuju Sunrise Point")).toBeInTheDocument();
    expect(screen.getByText("4 Jeep 4x4")).toBeInTheDocument();
    expect(screen.getByText("Sewa kuda")).toBeInTheDocument();

    const waLink = screen.getByRole("link", { name: /Pesan via WhatsApp/i });
    expect(waLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/6281232167707")
    );

    expect(screen.getByText("Wisata Jogja One Day")).toBeInTheDocument();
  });

  it("mengganti foto aktif saat thumbnail diklik", () => {
    const { container } = render(
      <ServiceDetailView layanan={sampleLayanan} profil={sampleProfil} relatedLayanan={[]} />
    );

    const thumbButtons = container.querySelectorAll("button.relative");
    expect(thumbButtons.length).toBe(2);
    fireEvent.click(thumbButtons[1]);

    const mainImage = container.querySelector(".h-72 > div") as HTMLElement;
    expect(mainImage.style.backgroundImage).toContain("https://example.com/2.jpg");
  });
});
