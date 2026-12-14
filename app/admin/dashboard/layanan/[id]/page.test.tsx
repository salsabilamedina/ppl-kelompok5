import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import AdminEditLayananPage from "./page";
import { mockPush, mockRefresh } from "@/vitest.setup";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    refresh: mockRefresh,
  }),
  useParams: () => ({ id: "13" }),
}));

const mockKategori = [
  { id_kategori: 1, nama_kategori: "Paket Wisata", slug: "paket-wisata" },
  { id_kategori: 4, nama_kategori: "Wisata Religi", slug: "wisata-religi" },
];

const mockLayananList = [
  {
    id_layanan: 13,
    id_kategori: 4,
    id_admin: 1,
    nama_layanan: "Wisata Ziarah Wali 5",
    slug: "wisata-ziarah-wali-5",
    deskripsi: "Ziarah Jawa Timur",
    tujuan: "Sunan Ampel, Bonang",
    durasi: "1 Hari",
    itinerary: "06:00 Berangkat",
    harga: 145000,
    is_active: true,
    fasilitas: [
      { id_fasilitas: 1, id_layanan: 13, nama_fasilitas: "Bus AC", tipe: "include" },
      { id_fasilitas: 2, id_layanan: 13, nama_fasilitas: "Uang saku", tipe: "exclude" },
    ],
    foto: [
      {
        id_foto: 1,
        id_layanan: 13,
        file_foto: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80",
        is_primary: true,
      },
    ],
  },
];

describe("AdminEditLayananPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("memuat data layanan awal dan mengirim PUT /api/layanan saat submit", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockLayananList,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockKategori,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...mockLayananList[0], nama_layanan: "Wisata Wali 5 Baru" }),
      });
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<AdminEditLayananPage />);

    expect(screen.getByText("Memuat formulir layanan...")).toBeInTheDocument();

    const namaInput = (await screen.findByDisplayValue(
      "Wisata Ziarah Wali 5"
    )) as HTMLInputElement;
    expect(namaInput).toBeInTheDocument();
    expect(screen.getByDisplayValue("wisata-ziarah-wali-5")).toBeInTheDocument();
    expect(screen.getByDisplayValue("145000")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Bus AC")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Uang saku")).toBeInTheDocument();

    const user = userEvent.setup();
    await user.clear(namaInput);
    await user.type(namaInput, "Wisata Wali 5 Baru");

    // Di halaman edit, mengubah nama tidak menimpa slug secara otomatis
    expect(screen.getByDisplayValue("wisata-ziarah-wali-5")).toBeInTheDocument();

    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(3);
    });

    const [url, options] = fetchMock.mock.calls[2];
    expect(url).toBe("/api/layanan");
    expect(options.method).toBe("PUT");

    const payload = JSON.parse(options.body);
    expect(payload.id_layanan).toBe(13);
    expect(payload.nama_layanan).toBe("Wisata Wali 5 Baru");
    expect(payload.slug).toBe("wisata-ziarah-wali-5");
    expect(payload.fasilitas).toEqual([
      { nama_fasilitas: "Bus AC", tipe: "include" },
      { nama_fasilitas: "Uang saku", tipe: "exclude" },
    ]);

    expect(mockPush).toHaveBeenCalledWith("/admin/dashboard/layanan");
    expect(mockRefresh).toHaveBeenCalled();
  });
});
