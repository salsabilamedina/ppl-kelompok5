import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET, PUT } from "./route";
import { getProfilPerusahaan, updateProfilPerusahaan } from "@/lib/dataService";
import { getAdminSession } from "@/lib/auth";
import type { ProfilPerusahaan } from "@/lib/types";

vi.mock("@/lib/dataService");
vi.mock("@/lib/auth");

const mockSession = { id: 1, username: "admin", nama: "Admin Astour" };

const sampleProfil: ProfilPerusahaan = {
  id_profil: 1,
  id_admin: 1,
  nama_perusahaan: "AS Tour Travel",
  deskripsi_profil: "Biro perjalanan terpercaya",
  alamat: "Jl. Merdeka No. 1",
  kontak_whatsapp: "6281234567890",
  email: "info@astour.id",
};

describe("API /api/profil", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET", () => {
    it("mengembalikan hasil getProfilPerusahaan saat sukses", async () => {
      vi.mocked(getProfilPerusahaan).mockResolvedValue(sampleProfil);

      const res = await GET();

      expect(getProfilPerusahaan).toHaveBeenCalledTimes(1);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(sampleProfil);
    });

    it("melempar error jika getProfilPerusahaan melempar error (tidak ada try/catch)", async () => {
      vi.mocked(getProfilPerusahaan).mockRejectedValue(new Error("DB failure"));

      await expect(GET()).rejects.toThrow("DB failure");
    });
  });

  describe("PUT", () => {
    it("mengembalikan 401 jika tanpa session", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(null);

      const req = new Request("http://localhost/api/profil", {
        method: "PUT",
        body: JSON.stringify({ nama_perusahaan: "Baru" }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "Unauthorized" });
    });

    it("meneruskan body langsung ke updateProfilPerusahaan tanpa validasi dan mengembalikan hasilnya", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      const updatedProfil = { ...sampleProfil, nama_perusahaan: "AS Tour Baru" };
      vi.mocked(updateProfilPerusahaan).mockResolvedValue(updatedProfil);

      const body = { nama_perusahaan: "AS Tour Baru" };
      const req = new Request("http://localhost/api/profil", {
        method: "PUT",
        body: JSON.stringify(body),
      });
      const res = await PUT(req);

      expect(updateProfilPerusahaan).toHaveBeenCalledWith(body);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual(updatedProfil);
    });

    it("mengembalikan 500 dengan pesan 'Gagal memperbarui profil' saat gagal", async () => {
      vi.mocked(getAdminSession).mockResolvedValue(mockSession);
      vi.mocked(updateProfilPerusahaan).mockRejectedValue(new Error("DB error"));

      const req = new Request("http://localhost/api/profil", {
        method: "PUT",
        body: JSON.stringify({ nama_perusahaan: "Baru" }),
      });
      const res = await PUT(req);

      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ error: "Gagal memperbarui profil" });
    });
  });
});
