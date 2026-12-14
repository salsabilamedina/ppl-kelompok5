import { describe, it, expect } from "vitest";
import {
  buildFasilitasList,
  buildLayananPayload,
  parseFasilitasLines,
  validateLayananCreateInput,
} from "./payload";

describe("layanan payload helpers", () => {
  it("memecah baris teks menjadi daftar fasilitas sesuai tipe", () => {
    expect(parseFasilitasLines("Bus AC\n\n  Tour Leader  ", "include")).toEqual([
      { nama_fasilitas: "Bus AC", tipe: "include" },
      { nama_fasilitas: "Tour Leader", tipe: "include" },
    ]);

    expect(buildFasilitasList("Bus AC", "Uang saku")).toEqual([
      { nama_fasilitas: "Bus AC", tipe: "include" },
      { nama_fasilitas: "Uang saku", tipe: "exclude" },
    ]);
  });

  it("memvalidasi harga dan kategori untuk tambah layanan", () => {
    expect(validateLayananCreateInput("0", "1")).toBe("Harga harus lebih dari 0");
    expect(validateLayananCreateInput("100000", "")).toBe(
      "Pilih kategori layanan terlebih dahulu"
    );
    expect(validateLayananCreateInput("100000", "1")).toBeNull();
  });

  it("membangun payload POST dan PUT dengan struktur yang sesuai", () => {
    const fields = {
      namaLayanan: "Wisata Jogja",
      slug: "",
      idKategori: "2",
      tujuan: "Jogja",
      durasi: "1 Hari",
      harga: "350000",
      isActive: true,
      deskripsi: "Deskripsi",
      itinerary: "",
      fotoUrl: "",
      includesText: "Bus AC",
      excludesText: "Oleh-oleh",
    };

    const postPayload = buildLayananPayload(fields);
    expect(postPayload).not.toHaveProperty("id_layanan");
    expect(postPayload.slug).toBe("wisata-jogja");
    expect(postPayload.foto[0].file_foto).toContain("photo-1507525428034-b723cf961d3e");

    const putPayload = buildLayananPayload({ ...fields, slug: "custom-slug" }, 13);
    expect(putPayload).toHaveProperty("id_layanan", 13);
    expect(putPayload.slug).toBe("custom-slug");
  });
});
