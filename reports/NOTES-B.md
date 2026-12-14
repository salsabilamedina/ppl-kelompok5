# Catatan Refactoring Peran B (API Routes)

## Ringkasan Smell & Teknik
- **Smell:** #2 Duplicate Code (API)
- **Teknik:** Extract Method (`lib/apiHelpers.ts`: `requireAdmin`, `parseIdParam`, `toErrorMessage`)
- **Branch:** `refactor/B-api` (dari `baseline-sprint2`)

## File yang Dibuat / Diubah
- **Baru (helper):** `lib/apiHelpers.ts`
  - `requireAdmin()`: memeriksa `getAdminSession()`, mengembalikan `{ session, errorResponse: null }` atau `{ session: null, errorResponse }` dengan status `401` `{ error: "Unauthorized" }`.
  - `parseIdParam(searchParams)`: menggantikan `parseInt(searchParams.get("id") || "0", 10)` di handler `DELETE`.
  - `toErrorMessage(error, fallback)`: menggantikan blok penanganan error `layanan_slug_key` yang berulang di `POST` dan `PUT` layanan.
- **Refactored:**
  - `app/api/layanan/route.ts` (`POST`, `PUT`, `DELETE`)
  - `app/api/testimoni/route.ts` (`POST`, `PUT`, `DELETE`)
  - `app/api/profil/route.ts` (`PUT`)
- **Characterization Tests (Fase B1):**
  - `app/api/layanan/route.test.ts` (22 tests)
  - `app/api/testimoni/route.test.ts` (15 tests)
  - `app/api/profil/route.test.ts` (5 tests)
  - `app/api/kategori/route.test.ts` (2 tests)
  - `app/api/auth/me/route.test.ts` (2 tests)
  - `app/api/auth/login/route.test.ts` (5 tests)
  - `app/api/auth/logout/route.test.ts` (1 test)

## Catatan Perilaku yang Dipertahankan (Temuan)
- `GET /api/profil` tidak memiliki `try/catch` (melempar error jika `getProfilPerusahaan()` gagal); dibiarkan apa adanya.
- `POST /api/testimoni` menolak `rating: 0` dengan status `400` (`!body.rating`), `PUT /api/testimoni` tidak mengecek `404`, dan semua error `500` memakai pesan tetap (`"Gagal menyimpan ulasan"`, `"Gagal memperbarui ulasan"`, `"Gagal menghapus ulasan"`).
- `GET /api/auth/me` mengembalikan `401` `{ authenticated: false }` saat tanpa session, sehingga tidak memakai `requireAdmin()`.

## Bukti Ukur Sebelum vs Sesudah
- **Test (`npx vitest run`):**
  - Sebelum refactor: `8 passed (8)` file (`53 passed (53)` tests)
  - Sesudah refactor: `8 passed (8)` file (`53 passed (53)` tests), **file test tidak diubah**
- **TypeScript (`npm run typecheck`):** `0` error
- **ESLint (`lib/apiHelpers.ts`, `app/api/layanan/route.ts`, `app/api/testimoni/route.ts`, `app/api/profil/route.ts`):** `0` error, `0` warning
- **Duplikasi `app/api/**/route.ts` (`npx jscpd app components lib --format "typescript,tsx" --min-lines 8`):**
  - Baseline: **6 klon** di `app/api/**/route.ts`
  - Sesudah: **3 klon** di `app/api/**/route.ts` (3 klon hilang: duplikasi internal `layanan` POST/PUT untuk cek session & error `layanan_slug_key`, serta duplikasi `profil` PUT vs `layanan`).

## Commit / PR
- Hash commit test terakhir: `6ec13b7` (`test(api): add characterization tests for api routes`)
- Hash commit refactor:
  - `825e9f0` (`refactor(api): extract helpers and use in layanan route`)
  - `e16e564` (`refactor(api): use apiHelpers in testimoni route`)
  - `f7dfc38` (`refactor(api): use requireAdmin in profil route`)
- Verifikasi test tidak berubah: `git diff 6ec13b7 -- "app/api/**/*.test.ts"` → kosong (0 perubahan)
