import { describe, it, expect } from "vitest";
import { generateSlug } from "./slug";

describe("generateSlug", () => {
  it("mengubah huruf besar dan spasi menjadi slug huruf kecil", () => {
    expect(generateSlug("Paket Trip Bromo 20 Orang")).toBe(
      "paket-trip-bromo-20-orang"
    );
  });

  it("menghapus karakter spesial dan merapikan tanda hubung ganda", () => {
    expect(generateSlug("Wisata Jogja (One Day)!!")).toBe(
      "wisata-jogja-one-day"
    );
    expect(generateSlug("Bromo   --   Malang")).toBe("bromo-malang");
  });
});
