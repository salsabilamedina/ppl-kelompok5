# Catatan Refactoring Peran A

## Bukti Commit Test (Sebelum Refactoring)
- Commit test halaman & komponen awal: `934b5be` (`test(A): add characterization tests for A pages and home components`)
- Commit test tambahan komponen home: `0257740` (`test(A): add characterization tests for home sections`)
- Baseline coverage Peran A: `reports/baseline/test-coverage-A.txt` (8 file test, 13 test lolos, 78.7% Stmts)

## Daftar Smell dan Teknik Perbaikan

### 1. Smell #3: Magic Number / Magic String (`lib/constants.ts`)
- **File:** `lib/constants.ts` (baru, commit `8a7bd77`), `app/admin/dashboard/page.tsx`, `app/admin/dashboard/layanan/page.tsx`, `app/admin/dashboard/profil/page.tsx` (commit `25e2014`)
- **Teknik:** Replace Magic Number / String with Symbolic Constant
- **Perubahan:**
  - `DEFAULT_FOTO_URL`, `unsplashUrl(photoId, width)`, `FOTO_PRESETS`, `MSG_TIMEOUT_MS` (`3000`), `PROFIL_MSG_TIMEOUT_MS` (`4000`), serta konstanta lebar thumbnail (`DASHBOARD_THUMB_WIDTH = 100`, `LAYANAN_LIST_THUMB_WIDTH = 150`).

### 2. Dead Code (Unused Imports & State)
- **File:** `app/admin/dashboard/kategori/page.tsx`, `app/admin/dashboard/layanan/page.tsx`, `app/admin/dashboard/profil/page.tsx`, `app/katalog/page.tsx`, `components/home/CtaBanner.tsx`, `components/home/Hero.tsx` (commit `82f650a`)
- **Teknik:** Remove Dead Code
- **Perubahan:**
  - Menghapus import tidak terpakai: `Layers`, `Eye`, `AlertCircle`, `Building2`, `MapPin`, `ShieldCheck`, `Compass`, `Clock`, `heroHighlights`.
  - Menghapus state `profil` / `setProfil` di `app/admin/dashboard/profil/page.tsx` setelah dipastikan tidak dibaca dan tidak memiliki efek samping.

### 3. Perbaikan Error ESLint
- **File:** `components/home/CtaBanner.tsx`, `app/admin/dashboard/layanan/page.tsx` (commit `eff24b5`)
- **Perubahan:**
  - Mengganti `<a href="/katalog">` dengan `<Link href="/katalog">` di `CtaBanner.tsx` dengan mempertahankan `className`.
  - Memindahkan pemanggilan fetch awal di `layanan/page.tsx` ke dalam `useEffect` dengan cleanup flag `active` agar tidak memanggil `setState` secara sinkron di body effect (`react-hooks/set-state-in-effect`).

### 4. Smell #5: Poor Naming (`id-length`)
- **File:** `app/admin/dashboard/kategori/page.tsx`, `app/admin/dashboard/layanan/page.tsx`, `app/admin/dashboard/page.tsx`, `components/home/FeaturedServices.tsx`, `components/home/PopularPackages.tsx`, `components/home/SearchBar.tsx`, `components/home/Testimonials.tsx`
- **Teknik:** Rename Variable

| File | Sebelum | Sesudah |
|---|---|---|
| `app/admin/dashboard/kategori/page.tsx` | `l` | `layanan` |
| `app/admin/dashboard/layanan/page.tsx` | `l`, `q`, `k` | `layanan`, `query`, `kategori` |
| `app/admin/dashboard/page.tsx` | `l`, `t` | `layanan`, `testimoni` |
| `components/home/FeaturedServices.tsx` | `l`, `f` | `layanan`, `foto` |
| `components/home/PopularPackages.tsx` | `o` | `option` |
| `components/home/SearchBar.tsx` | `o` | `option` |
| `components/home/Testimonials.tsx` | `t` | `testimoni` |

## Hasil Verifikasi Akhir Peran A
- `npm test`: 9 file test, 15 test lolos.
- `eslint` pada file milik A: 0 error, 0 warning `no-unused-vars`, 0 warning `id-length`.
- `npm run typecheck`: 0 error.
