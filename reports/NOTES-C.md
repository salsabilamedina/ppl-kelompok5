# Catatan Refactoring Peran C

- **Branch:** `refactor/c-layanan-form`
- **Hash Commit Test Terakhir (Fase 1):** `b2f8523` (`test(c): add characterization tests for layanan forms, testimoni, and views`)
- **Bukti Test Tidak Berubah:** `git diff b2f8523 -- "app/admin/dashboard/layanan/baru/page.test.tsx" "app/admin/dashboard/layanan/[id]/page.test.tsx" "app/admin/dashboard/testimoni/page.test.tsx" "components/ServiceDetailView.test.tsx" "components/CatalogView.test.tsx"` menghasilkan output kosong (0 perubahan).
- **File Test Milik C:**
  - `app/admin/dashboard/layanan/baru/page.test.tsx` (4 tests)
  - `app/admin/dashboard/layanan/[id]/page.test.tsx` (1 test)
  - `app/admin/dashboard/testimoni/page.test.tsx` (3 tests)
  - `components/ServiceDetailView.test.tsx` (2 tests)
  - `components/CatalogView.test.tsx` (2 tests)
  - Unit tests tambahan: `lib/layanan/slug.test.ts` (2 tests), `lib/layanan/payload.test.ts` (3 tests)

## Ukuran File Sebelum & Sesudah Refactor
| File | Baris Sebelum | Baris Sesudah |
|---|---|---|
| `app/admin/dashboard/layanan/baru/page.tsx` | 403 | 89 |
| `app/admin/dashboard/layanan/[id]/page.tsx` | 422 | 118 |
| `app/admin/dashboard/testimoni/page.tsx` | 358 | 205 |
| `components/ServiceDetailView.tsx` | 336 | 166 |
| `components/CatalogView.tsx` | 300 | 147 |

## Log Langkah Refactoring (C3)
1. **Extract Method (`generateSlug`):** `5e520e1` — Memindahkan `generateSlug` ke `lib/layanan/slug.ts` + unit test `lib/layanan/slug.test.ts`.
2. **Extract Method (Payload & Validasi):** `978b428` — Memindahkan konversi fasilitas, validasi create, dan penyusunan payload ke `lib/layanan/payload.ts` + unit test `lib/layanan/payload.test.ts`.
3. **Extract Hook (`useFlashMessage`):** `7ea17ae` — Membuat `hooks/useFlashMessage.ts` memakai `MSG_TIMEOUT_MS` untuk menggantikan pola `setMsg` + `setTimeout` di `app/admin/dashboard/testimoni/page.tsx`.
4. **Extract Component (`LayananForm`):** `9f2165c` — Membuat `components/admin/LayananForm.tsx` dengan mode `"create"`/`"edit"`, sehingga `baru/page.tsx` dan `[id]/page.tsx` menjadi tipis tanpa duplikasi JSX.
5. **Extract Hook (`useLayananForm`):** `ea42c5d` — Mengelola state form dan auto-slug mode create di `hooks/useLayananForm.ts`.
6. **Large Class (Extract Sub-components):** `74ba35a` — Memecah `testimoni/page.tsx` (`TestimoniCard`, `TestimoniModal`), `ServiceDetailView.tsx` (`ServiceGallery`, `ServiceFacilities`, `ServiceBookingSidebar`, `RelatedServices`), dan `CatalogView.tsx` (`CatalogFilterBar`, `CatalogCard`).
7. **Perbaikan ESLint:** `4720a4e` — Memperbaiki error `react-hooks/set-state-in-effect` di `testimoni/page.tsx` serta membersihkan warning `id-length` dan `no-magic-numbers`.
8. **Replace Magic String (Konstanta dari A):** `1672f70` — Memakai `DEFAULT_FOTO_URL`, `FOTO_PRESETS`, `DEFAULT_UNSPLASH_PHOTO_ID`, dan `unsplashUrl` dari `lib/constants.ts`.

## Hasil Verifikasi Akhir
- `npm test`: **9 test files passed (22 tests passed)**
- `npm run typecheck`: **0 errors**
- `eslint` pada seluruh file Peran C: **0 errors**
