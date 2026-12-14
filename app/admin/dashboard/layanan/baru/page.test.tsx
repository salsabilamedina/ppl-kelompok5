import { render, screen, waitFor, fireEvent, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import AdminTambahLayananPage from "./page";
import { mockPush, mockRefresh } from "@/vitest.setup";

const mockKategori = [
  { id_kategori: 1, nama_kategori: "Paket Wisata", slug: "paket-wisata" },
  { id_kategori: 2, nama_kategori: "Wisata Religi", slug: "wisata-religi" },
];

describe("AdminTambahLayananPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("mengisi slug otomatis saat mengetik nama layanan", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockKategori,
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<AdminTambahLayananPage />);
    const user = userEvent.setup();

    const namaInput = screen.getByPlaceholderText(
      "Contoh: Paket Wisata Bromo Sunrise Eksklusif"
    );
    await user.type(namaInput, "Paket Trip Bromo 20 Orang!");

    const slugInput = screen.getByPlaceholderText(
      "paket-wisata-bromo-sunrise-eksklusif"
    ) as HTMLInputElement;
    expect(slugInput.value).toBe("paket-trip-bromo-20-orang");
  });

  it("menampilkan error jika harga 0 atau kosong saat submit", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockKategori,
    });
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<AdminTambahLayananPage />);
    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Paket Wisata" })).toBeInTheDocument();
    });

    const user = userEvent.setup();
    await user.type(
      screen.getByPlaceholderText("Contoh: Paket Wisata Bromo Sunrise Eksklusif"),
      "Paket Uji"
    );
    await user.type(screen.getByPlaceholderText("Contoh: Malang - Batu - Bromo"), "Bromo");
    await user.type(screen.getByPlaceholderText("Contoh: 3 Hari 2 Malam / Harian"), "1 Hari");
    await user.type(screen.getByPlaceholderText("Contoh: 350000"), "0");
    await user.type(
      screen.getByPlaceholderText(/Jelaskan detail fasilitas armada/i),
      "Deskripsi uji"
    );

    fireEvent.submit(container.querySelector("form")!);

    expect(await screen.findByText("Harga harus lebih dari 0")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("menampilkan error jika kategori tidak tersedia saat submit", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<AdminTambahLayananPage />);
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/kategori");
    });

    const user = userEvent.setup();
    await user.type(
      screen.getByPlaceholderText("Contoh: Paket Wisata Bromo Sunrise Eksklusif"),
      "Paket Uji"
    );
    await user.type(screen.getByPlaceholderText("Contoh: Malang - Batu - Bromo"), "Bromo");
    await user.type(screen.getByPlaceholderText("Contoh: 3 Hari 2 Malam / Harian"), "1 Hari");
    await user.type(screen.getByPlaceholderText("Contoh: 350000"), "250000");
    await user.type(
      screen.getByPlaceholderText(/Jelaskan detail fasilitas armada/i),
      "Deskripsi uji"
    );

    fireEvent.submit(container.querySelector("form")!);

    expect(
      await screen.findByText("Pilih kategori layanan terlebih dahulu")
    ).toBeInTheDocument();
  });

  it("mengirim POST /api/layanan dengan payload fasilitas & foto default saat submit sukses", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockKategori,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id_layanan: 99 }),
      });
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<AdminTambahLayananPage />);
    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Paket Wisata" })).toBeInTheDocument();
    });

    const user = userEvent.setup();
    await user.type(
      screen.getByPlaceholderText("Contoh: Paket Wisata Bromo Sunrise Eksklusif"),
      "Wisata Jogja"
    );
    await user.type(screen.getByPlaceholderText("Contoh: Malang - Batu - Bromo"), "Jogja");
    await user.type(screen.getByPlaceholderText("Contoh: 3 Hari 2 Malam / Harian"), "1 Hari");
    await user.type(screen.getByPlaceholderText("Contoh: 350000"), "350000");
    await user.type(
      screen.getByPlaceholderText(/Jelaskan detail fasilitas armada/i),
      "Liburan seru ke Jogja"
    );

    const textareas = container.querySelectorAll("textarea");
    // textareas: 0 = deskripsi, 1 = itinerary, 2 = includes, 3 = excludes
    await user.type(textareas[2], "Bus AC\nTour Leader");
    await user.type(textareas[3], "Pengeluaran Pribadi");

    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    const [url, options] = fetchMock.mock.calls[1];
    expect(url).toBe("/api/layanan");
    expect(options.method).toBe("POST");

    const sentPayload = JSON.parse(options.body);
    expect(sentPayload).toEqual({
      nama_layanan: "Wisata Jogja",
      slug: "wisata-jogja",
      id_kategori: 1,
      tujuan: "Jogja",
      durasi: "1 Hari",
      harga: 350000,
      is_active: true,
      deskripsi: "Liburan seru ke Jogja",
      itinerary: "",
      foto: [
        {
          file_foto:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
          is_primary: true,
        },
      ],
      fasilitas: [
        { nama_fasilitas: "Bus AC", tipe: "include" },
        { nama_fasilitas: "Tour Leader", tipe: "include" },
        { nama_fasilitas: "Pengeluaran Pribadi", tipe: "exclude" },
      ],
    });

    expect(mockPush).toHaveBeenCalledWith("/admin/dashboard/layanan");
    expect(mockRefresh).toHaveBeenCalled();
  });
});
