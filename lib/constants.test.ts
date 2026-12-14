import { describe, expect, it } from "vitest";
import {
  DASHBOARD_THUMB_WIDTH,
  DEFAULT_FOTO_URL,
  DEFAULT_UNSPLASH_PHOTO_ID,
  FOTO_PRESETS,
  LAYANAN_LIST_THUMB_WIDTH,
  MSG_TIMEOUT_MS,
  PROFIL_MSG_TIMEOUT_MS,
  unsplashUrl,
} from "@/lib/constants";

describe("lib/constants", () => {
  it("builds DEFAULT_FOTO_URL identically to original literal", () => {
    expect(DEFAULT_FOTO_URL).toBe(
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    );
  });

  it("builds thumbnail Unsplash URLs identically to original literals", () => {
    expect(unsplashUrl(DEFAULT_UNSPLASH_PHOTO_ID, DASHBOARD_THUMB_WIDTH)).toBe(
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=100&q=80"
    );
    expect(
      unsplashUrl(DEFAULT_UNSPLASH_PHOTO_ID, LAYANAN_LIST_THUMB_WIDTH)
    ).toBe(
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=150&q=80"
    );
  });

  it("provides the 4 exact FOTO_PRESETS URLs", () => {
    expect(FOTO_PRESETS).toEqual([
      {
        label: "Bromo",
        url: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
      },
      {
        label: "Jogja",
        url: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80",
      },
      {
        label: "Ziarah",
        url: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80",
      },
      {
        label: "Offroad / Bus",
        url: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
      },
    ]);
  });

  it("keeps distinct timeout constants", () => {
    expect(MSG_TIMEOUT_MS).toBe(3000);
    expect(PROFIL_MSG_TIMEOUT_MS).toBe(4000);
  });
});
