import { beforeEach, describe, expect, it, vi } from "vitest";
import { DELETE, GET, POST, PUT } from "./route";
import {
  createLayanan,
  deleteLayanan,
  getLayananById,
  getLayananBySlug,
  getLayananList,
  updateLayanan,
} from "@/lib/dataService";
import { getAdminSession } from "@/lib/auth";
import type { Layanan } from "@/lib/types";

vi.mock("@/lib/dataService");
vi.mock("@/lib/auth");

const mockSession = { id: 1, username: "admin", nama: "Admin Astour" };

const sampleLayanan: Layanan = {
  id_layanan: 1,
  id_kategori: 2,
  id_admin: 1,
  nama_layanan: "Paket Bali 3H2M",
  slug: "paket-bali-3h2m",
  deskripsi: "Wisata Bali",
  tujuan: "Bali",
  durasi: "3 Hari 2 Malam",
  itinerary: null,
  harga: 2500000,
  is_active: true,
};

describe("API /api/layanan", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET", () => {
    it("mengembalikan 400 jika ?id=abc tidak valid", async () => {
      const req = new Request("http://localhost/api/layanan?id=abc");
      const res = await GET(req);

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "ID tidak valid" });
    });

    it("mengembalikan 404 jika ?id=99 tidak ditemukan", async () => {
      vi.mocked(getLayananById).mockResolvedValue(null);

      const req = new Request("http://localhost/api/layanan?id=99");
      const res = await GET(req);

      expect(getLayananById).toHaveBeenCalledWith(99);
      expect(res.status).toBe(404);
      expect(await res.json()).toEqual({ error: "Layanan tidak ditemukan" });
    });

    it("mengembalikan 200 dengan data layanan jika ?id valid ditemukan", async () => {
      vi.mocked(getLayananById).mockResolvedValue(sampleLayanan);

      const req = new Request("http://localhost/api/layanan?id=1");
      const res = await GET(req);

      expect(getLayananById).toHaveBeenCalledWith(1);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(sampleLayanan);
    });

    it("mengembalikan 404 jika ?slug=x tidak ditemukan", async () => {
      vi.mocked(getLayananBySlug).mockResolvedValue(null);

      const req = new Request("http://localhost/api/layanan?slug=x");
      const res = await GET(req);

      expect(getLayananBySlug).toHaveBeenCalledWith("x");
      expect(res.status).toBe(404);
      expect(await res.json()).toEqual({ error: "Layanan tidak ditemukan" });
    });

    it("mengembalikan 200 dengan data layanan jika ?slug ditemukan", async () => {
      vi.mocked(getLayananBySlug).mockResolvedValue(sampleLayanan);

      const req = new Request("http://localhost/api/layanan?slug=paket-bali-3h2m");
      const res = await GET(req);

      expect(getLayananBySlug).toHaveBeenCalledWith("paket-bali-3h2m");
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(sampleLayanan);
    });

    it("memanggil getLayananList dengan onlyActive: true jika tanpa parameter", async () => {
      vi.mocked(getLayananList).mockResolvedValue([sampleLayanan]);

      const req = new Request("http://localhost/api/layanan");
      const res = await GET(req);

      expect(getLayananList).toHaveBeenCalledWith({
        kategoriSlug: undefined,
        query: undefined,
        onlyActive: true,
      });
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([sampleLayanan]);
    });

    it("memanggil getLayananList dengan onlyActive: false jika ?all=true", async () => {
      vi.mocked(getLayananList).mockResolvedValue([sampleLayanan]);

      const req = new Request("http://localhost/api/layanan?all=true");
      const res = await GET(req);

      expect(getLayananList).toHaveBeenCalledWith({
        kategoriSlug: undefined,
        query: undefined,
        onlyActive: false,
      });
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([sampleLayanan]);
    });
  });

  describe("POST", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/layanan", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const res = await POST(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("mengembalikan 400 jika nama_layanan, slug, atau harga tidak lengkap", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const req = new Request("http://localhost/api/layanan", {
        method: "POST",
        body: JSON.stringify({ nama_layanan: "Paket A", slug: "paket-a" }),
      });
      const res = await POST(req);

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({
        error: "Nama layanan, slug, dan harga wajib diisi",
      });
    });

    it("mengembalikan 201 dengan id_admin dari session dan is_active default true", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(createLayanan).mockResolvedValue(sampleLayanan);

      const payload = {
        nama_layanan: "Paket Bali 3H2M",
        slug: "paket-bali-3h2m",
        harga: 2500000,
      };
      const req = new Request("http://localhost/api/layanan", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const res = await POST(req);

      expect(createLayanan).toHaveBeenCalledWith({
        ...payload,
        id_admin: mockSession.id,
        is_active: true,
      });
      expect(res.status).toBe(201);
      expect(await res.json()).toEqual(sampleLayanan);
    });

    it("mengembalikan 500 dengan pesan khusus slug jika error mengandung layanan_slug_key", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(createLayanan).mockRejectedValue(
        new Error('duplicate key value violates unique constraint "layanan_slug_key"')
      );

      const req = new Request("http://localhost/api/layanan", {
        method: "POST",
        body: JSON.stringify({
          nama_layanan: "Paket Bali",
          slug: "paket-bali",
          harga: 1000000,
        }),
      });
      const res = await POST(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({
        error: "Slug URL sudah digunakan oleh layanan lain. Silakan ubah slug URL.",
      });
    });

    it("mengembalikan 500 dengan error.message untuk error lainnya", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(createLayanan).mockRejectedValue(new Error("Database down"));

      const req = new Request("http://localhost/api/layanan", {
        method: "POST",
        body: JSON.stringify({
          nama_layanan: "Paket Bali",
          slug: "paket-bali",
          harga: 1000000,
        }),
      });
      const res = await POST(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Database down" });
    });
  });

  describe("PUT", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/layanan", {
        method: "PUT",
        body: JSON.stringify({ id_layanan: 1 }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("mengembalikan 400 jika tanpa id_layanan", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const req = new Request("http://localhost/api/layanan", {
        method: "PUT",
        body: JSON.stringify({ nama_layanan: "Paket Baru" }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "ID layanan diperlukan" });
    });

    it("mengembalikan 404 jika updateLayanan mengembalikan null", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateLayanan).mockResolvedValue(null);

      const req = new Request("http://localhost/api/layanan", {
        method: "PUT",
        body: JSON.stringify({ id_layanan: 99, nama_layanan: "Tidak Ada" }),
      });
      const res = await PUT(req);

      expect(updateLayanan).toHaveBeenCalledWith(99, {
        id_layanan: 99,
        nama_layanan: "Tidak Ada",
      });
      expect(res.status).toBe(404);
      expect(await res.json()).toEqual({ error: "Layanan tidak ditemukan" });
    });

    it("mengembalikan 200 dengan data terbarui jika updateLayanan berhasil", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateLayanan).mockResolvedValue(sampleLayanan);

      const req = new Request("http://localhost/api/layanan", {
        method: "PUT",
        body: JSON.stringify({ id_layanan: 1, nama_layanan: "Paket Bali 3H2M" }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(sampleLayanan);
    });

    it("mengembalikan 500 dengan pesan khusus slug jika error mengandung layanan_slug_key", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateLayanan).mockRejectedValue(
        new Error('duplicate key value violates unique constraint "layanan_slug_key"')
      );

      const req = new Request("http://localhost/api/layanan", {
        method: "PUT",
        body: JSON.stringify({ id_layanan: 1, slug: "duplikat" }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({
        error: "Slug URL sudah digunakan oleh layanan lain. Silakan ubah slug URL.",
      });
    });

    it("mengembalikan 500 dengan error.message untuk error lainnya saat PUT", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateLayanan).mockRejectedValue(new Error("Update failed"));

      const req = new Request("http://localhost/api/layanan", {
        method: "PUT",
        body: JSON.stringify({ id_layanan: 1 }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Update failed" });
    });
  });

  describe("DELETE", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/layanan?id=1", {
        method: "DELETE",
      });
      const res = await DELETE(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("mengembalikan 400 jika id kosong atau 0", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const reqEmpty = new Request("http://localhost/api/layanan", {
        method: "DELETE",
      });
      const resEmpty = await DELETE(reqEmpty);

      expect(resEmpty.status).toBe(400);
      expect(await resEmpty.json()).toEqual({ error: "ID tidak valid" });

      const reqZero = new Request("http://localhost/api/layanan?id=0", {
        method: "DELETE",
      });
      const resZero = await DELETE(reqZero);

      expect(resZero.status).toBe(400);
      expect(await resZero.json()).toEqual({ error: "ID tidak valid" });
    });

    it("mengembalikan 200 { success } saat DELETE berhasil", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(deleteLayanan).mockResolvedValue(true);

      const req = new Request("http://localhost/api/layanan?id=5", {
        method: "DELETE",
      });
      const res = await DELETE(req);

      expect(deleteLayanan).toHaveBeenCalledWith(5);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ success: true });
    });

    it("mengembalikan 500 dengan error.message jika deleteLayanan gagal", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(deleteLayanan).mockRejectedValue(new Error("Delete failed"));

      const req = new Request("http://localhost/api/layanan?id=5", {
        method: "DELETE",
      });
      const res = await DELETE(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Delete failed" });
    });
  });
});
