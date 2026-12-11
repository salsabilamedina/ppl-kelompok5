import { describe, expect, it } from "vitest";
import type { Kategori } from "@/lib/types";

describe("Vitest setup verification", () => {
  it("resolves path aliases and types", () => {
    const kategori: Kategori = {
      id_kategori: 1,
      nama_kategori: "Umrah",
      slug: "umrah",
    };

    expect(kategori.slug).toBe("umrah");
  });
});
