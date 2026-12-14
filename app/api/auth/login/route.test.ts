import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { setAdminSession, verifyAdminCredentials } from "@/lib/auth";

vi.mock("@/lib/auth");

describe("API /api/auth/login", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mengembalikan 400 jika username atau password kosong", async () => {
    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: "admin" }),
    });
    const res = await POST(req);

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      error: "Username dan password wajib diisi",
    });
  });

  it("mengembalikan 401 dengan result.message jika kredensial salah", async () => {
    vi.mocked(verifyAdminCredentials).mockResolvedValue({
      success: false,
      message: "Username atau password salah",
    });

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: "admin", password: "wrong" }),
    });
    const res = await POST(req);

    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({
      error: "Username atau password salah",
    });
    expect(setAdminSession).not.toHaveBeenCalled();
  });

  it("mengembalikan 401 dengan 'Kredensial tidak valid' jika result.message tidak ada", async () => {
    vi.mocked(verifyAdminCredentials).mockResolvedValue({
      success: false,
    });

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: "admin", password: "wrong" }),
    });
    const res = await POST(req);

    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "Kredensial tidak valid" });
    expect(setAdminSession).not.toHaveBeenCalled();
  });

  it("mengembalikan 200 dan memanggil setAdminSession saat login berhasil", async () => {
    const user = { id: 1, username: "admin", nama: "Admin Astour" };
    vi.mocked(verifyAdminCredentials).mockResolvedValue({
      success: true,
      user,
    });
    vi.mocked(setAdminSession).mockResolvedValue(undefined);

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: "admin", password: "secret" }),
    });
    const res = await POST(req);

    expect(verifyAdminCredentials).toHaveBeenCalledWith("admin", "secret");
    expect(setAdminSession).toHaveBeenCalledWith(user);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      success: true,
      user,
      message: "Login berhasil",
    });
  });

  it("mengembalikan 500 dengan 'Terjadi kesalahan internal pada server' saat error tak terduga", async () => {
    vi.mocked(verifyAdminCredentials).mockRejectedValue(new Error("Unexpected"));

    const req = new Request("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: "admin", password: "secret" }),
    });
    const res = await POST(req);

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({
      error: "Terjadi kesalahan internal pada server",
    });
  });
});
