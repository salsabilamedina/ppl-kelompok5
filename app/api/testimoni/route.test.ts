import { beforeEach, describe, expect, it, vi } from "vitest";
import { DELETE, GET, POST, PUT } from "./route";
import {
  createTestimoni,
  deleteTestimoni,
  getTestimoniList,
  updateTestimoni,
} from "@/lib/dataService";
import { getAdminSession } from "@/lib/auth";
import type { Testimoni } from "@/lib/types";

vi.mock("@/lib/dataService");
vi.mock("@/lib/auth");

const mockSession = { id: 1, username: "admin", nama: "Admin Astour" };

const sampleTestimoni: Testimoni = {
  id_testimoni: 1,
  id_layanan: 2,
  id_admin: 1,
  nama_pelanggan: "Budi",
  ulasan: "Pelayanan sangat memuaskan",
  rating: 5,
  is_published: true,
};

describe("API /api/testimoni", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET", () => {
    it("memanggil getTestimoniList(true) jika tanpa parameter", async () => {
      vi.mocked(getTestimoniList).mockResolvedValue([sampleTestimoni]);

      const req = new Request("http://localhost/api/testimoni");
      const res = await GET(req);

      expect(getTestimoniList).toHaveBeenCalledWith(true);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([sampleTestimoni]);
    });

    it("memanggil getTestimoniList(false) jika ?all=true", async () => {
      vi.mocked(getTestimoniList).mockResolvedValue([sampleTestimoni]);

      const req = new Request("http://localhost/api/testimoni?all=true");
      const res = await GET(req);

      expect(getTestimoniList).toHaveBeenCalledWith(false);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([sampleTestimoni]);
    });
  });

  describe("POST", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/testimoni", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const res = await POST(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("mengembalikan 400 jika nama_pelanggan, ulasan, atau rating kosong", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const req = new Request("http://localhost/api/testimoni", {
        method: "POST",
        body: JSON.stringify({ nama_pelanggan: "Budi", ulasan: "Bagus" }),
      });
      const res = await POST(req);

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({
        error: "Nama pelanggan, ulasan, dan rating wajib diisi",
      });
    });

    it("menolak rating: 0 dengan 400 karena pengecekan falsy (!body.rating)", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const req = new Request("http://localhost/api/testimoni", {
        method: "POST",
        body: JSON.stringify({
          nama_pelanggan: "Budi",
          ulasan: "Bagus",
          rating: 0,
        }),
      });
      const res = await POST(req);

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({
        error: "Nama pelanggan, ulasan, dan rating wajib diisi",
      });
    });

    it("mengembalikan 201 dengan id_admin dari session dan is_published default true", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(createTestimoni).mockResolvedValue(sampleTestimoni);

      const payload = {
        nama_pelanggan: "Budi",
        ulasan: "Pelayanan sangat memuaskan",
        rating: 5,
      };
      const req = new Request("http://localhost/api/testimoni", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const res = await POST(req);

      expect(createTestimoni).toHaveBeenCalledWith({
        ...payload,
        id_admin: mockSession.id,
        is_published: true,
      });
      expect(res.status).toBe(201);
      expect(await res.json()).toEqual(sampleTestimoni);
    });

    it("mengembalikan 500 dengan pesan tetap 'Gagal menyimpan ulasan'", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(createTestimoni).mockRejectedValue(new Error("Detail DB error"));

      const req = new Request("http://localhost/api/testimoni", {
        method: "POST",
        body: JSON.stringify({
          nama_pelanggan: "Budi",
          ulasan: "Bagus",
          rating: 5,
        }),
      });
      const res = await POST(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Gagal menyimpan ulasan" });
    });
  });

  describe("PUT", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/testimoni", {
        method: "PUT",
        body: JSON.stringify({ id_testimoni: 1 }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("mengembalikan 400 jika tanpa id_testimoni", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const req = new Request("http://localhost/api/testimoni", {
        method: "PUT",
        body: JSON.stringify({ ulasan: "Diubah" }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "ID testimoni wajib diisi" });
    });

    it("langsung mengembalikan hasil updateTestimoni tanpa cek 404", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateTestimoni).mockResolvedValue(null);

      const req = new Request("http://localhost/api/testimoni", {
        method: "PUT",
        body: JSON.stringify({ id_testimoni: 99, is_published: false }),
      });
      const res = await PUT(req);

      expect(updateTestimoni).toHaveBeenCalledWith(99, {
        id_testimoni: 99,
        is_published: false,
      });
      expect(res.status).toBe(200);
      expect(await res.json()).toBeNull();
    });

    it("mengembalikan 500 dengan pesan tetap 'Gagal memperbarui ulasan'", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateTestimoni).mockRejectedValue(new Error("DB error"));

      const req = new Request("http://localhost/api/testimoni", {
        method: "PUT",
        body: JSON.stringify({ id_testimoni: 1, is_published: true }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Gagal memperbarui ulasan" });
    });
  });

  describe("DELETE", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/testimoni?id=1", {
        method: "DELETE",
      });
      const res = await DELETE(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("mengembalikan 400 jika id kosong atau 0", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);

      const reqEmpty = new Request("http://localhost/api/testimoni", {
        method: "DELETE",
      });
      const resEmpty = await DELETE(reqEmpty);

      expect(resEmpty.status).toBe(400);
      expect(await resEmpty.json()).toEqual({ error: "ID tidak valid" });

      const reqZero = new Request("http://localhost/api/testimoni?id=0", {
        method: "DELETE",
      });
      const resZero = await DELETE(reqZero);

      expect(resZero.status).toBe(400);
      expect(await resZero.json()).toEqual({ error: "ID tidak valid" });
    });

    it("mengembalikan 200 { success } saat DELETE berhasil", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(deleteTestimoni).mockResolvedValue(true);

      const req = new Request("http://localhost/api/testimoni?id=3", {
        method: "DELETE",
      });
      const res = await DELETE(req);

      expect(deleteTestimoni).toHaveBeenCalledWith(3);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ success: true });
    });

    it("mengembalikan 500 dengan pesan tetap 'Gagal menghapus ulasan'", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(deleteTestimoni).mockRejectedValue(new Error("DB error"));

      const req = new Request("http://localhost/api/testimoni?id=3", {
        method: "DELETE",
      });
      const res = await DELETE(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Gagal menghapus ulasan" });
    });
  });
});
