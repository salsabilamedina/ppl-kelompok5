import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { clearAdminSession } from "@/lib/auth";

vi.mock("@/lib/auth");

describe("API /api/auth/logout", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("memanggil clearAdminSession dan mengembalikan { success: true, message: 'Logout berhasil' }", async () => {
    vi.mocked(clearAdminSession).mockResolvedValue(undefined);

    const res = await POST();

    expect(clearAdminSession).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      success: true,
      message: "Logout berhasil",
    });
  });
});
