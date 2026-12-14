export const DEFAULT_FOTO_WIDTH = 1200;
export const DASHBOARD_THUMB_WIDTH = 100;
export const LAYANAN_LIST_THUMB_WIDTH = 150;
export const UNSPLASH_QUALITY = 80;

export const DEFAULT_UNSPLASH_PHOTO_ID = "photo-1507525428034-b723cf961d3e";

/**
 * Membangun URL gambar Unsplash dengan lebar dan kualitas standar.
 */
export function unsplashUrl(
  photoId: string,
  width: number = DEFAULT_FOTO_WIDTH
): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=${UNSPLASH_QUALITY}`;
}

export const DEFAULT_FOTO_URL = unsplashUrl(
  DEFAULT_UNSPLASH_PHOTO_ID,
  DEFAULT_FOTO_WIDTH
);

export const FOTO_PRESETS = [
  { label: "Bromo", url: unsplashUrl("photo-1588668214407-6ea9a6d8c272") },
  { label: "Jogja", url: unsplashUrl("photo-1584810359583-96fc3448beaa") },
  { label: "Ziarah", url: unsplashUrl("photo-1591604129939-f1efa4d9f7fa") },
  {
    label: "Offroad / Bus",
    url: unsplashUrl("photo-1544644181-1484b3fdfc62"),
  },
] as const;

export const MSG_TIMEOUT_MS = 3000;
export const PROFIL_MSG_TIMEOUT_MS = 4000;
