import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";
import { getKategoriList } from "@/lib/dataService";
import type { Kategori } from "@/lib/types";

vi.mock("@/lib/dataService");

const sampleKategori: Kategori[] = [
  { id_kategori: 1, nama_kategori: "Wisata Domestik", slug: "wisata-domestik" },
  { id_kategori: 2, nama_kategori: "Umroh & Haji", slug: "umroh-haji" },
];

describe("API /api/kategori", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET", () => {
    it("mengembalikan daftar kategori saat sukses", async () => {
      vi.mocked(getKategoriList).mockResolvedValue(sampleKategori);

      const res = await GET();

      expect(getKategoriList).toHaveBeenCalledTimes(1);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(sampleKategori);
    });

    it("mengembalikan 500 dengan pesan 'Gagal memuat kategori' saat gagal", async () => {
      vi.mocked(getKategoriList).mockRejectedValue(new Error("DB error"));

      const res = await GET();

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Gagal memuat kategori" });
    });
  });
});
