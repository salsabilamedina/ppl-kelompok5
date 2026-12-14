import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";
import { getAdminSession } from "@/lib/auth";

vi.mock("@/lib/auth");

describe("API /api/auth/me", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mengembalikan 401 dengan body { authenticated: false } jika tanpa session", async () => {
    vi.mocked(getAdminSession).mockResolvedValue(null);

    const res = await GET();

    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ authenticated: false });
  });

  it("mengembalikan 200 dengan { authenticated: true, user } jika memiliki session", async () => {
    const session = { id: 1, username: "admin", nama: "Admin Astour" };
    vi.mocked(getAdminSession).mockResolvedValue(session);

    const res = await GET();

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ authenticated: true, user: session });
  });
});
