# NOTES Peran D

## Baseline di laptop D
- ESLint: 140 problems (3 errors, 137 warnings)
- jscpd: 17 clones, 350 (6.11%) duplicated lines, 1773 (5.90%) duplicated tokens
- tsc: 0 errors
- Cocok dengan baseline A: ya, semua angka ESLint, tsc, dan jscpd pada tag `baseline-sprint2` sama persis dengan `reports/baseline/`.

## Smell yang dikerjakan
| No | Smell | File | Teknik | Link commit/PR |
|---|---|---|---|---|
| 1 | Long Function (`handleLogin` & `AdminLoginPage`, 136 baris) | `app/admin/login/page.tsx` | Extract Method (`requestAdminLogin`, `getLoginErrorMessage`) | `ff05148` |
| 2 | Large Component (`AdminLoginPage`, 124 baris) | `app/admin/login/page.tsx` | Extract Component (`LoginBrandHeader`, `LoginErrorAlert`, `PasswordField`, `LoginForm`, `LoginSecurityNote`) | `bf59f8f` |
| 3 | Long Function / Mixed Responsibilities (`AdminDashboardLayout`, 196 baris) | `app/admin/dashboard/layout.tsx` | Extract Constant & Helper (`ADMIN_MENU_ITEMS`, `fetchCurrentAdmin`) | `0fb688e` |
| 4 | Large Component (`AdminDashboardLayout`, 165 baris) | `app/admin/dashboard/layout.tsx` | Extract Component (`AdminMobileTopbar`, `AdminSidebarNav`, `AdminSidebarFooter`, `AdminSidebar`, `AdminTopHeader`) | `b92e169` |

## Bukti test
- Hash commit test: `87d5e3b` (`test(admin): tambah characterization test login dan layout`)
- Test sebelum refactor: 17/17 lolos (4 file test)
- Test sesudah refactor: 17/17 lolos (4 file test)
- Hasil `git diff 87d5e3b -- "app/admin/login/page.test.tsx" "app/admin/dashboard/layout.test.tsx"`: kosong (file test tidak diubah selama refactoring)
- Hasil ESLint pada file milik D (`app/admin/login/page.tsx` dan `app/admin/dashboard/layout.tsx`): 0 errors, 0 warnings (turun dari 2 warnings `max-lines-per-function`)
- Hasil `npm run typecheck`: 0 errors

## Before/after kode (5–20 baris)
Sebelum (`git show baseline-sprint2:app/admin/login/page.tsx`, baris 16–36):
```tsx
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal masuk");
      }
      router.push("/admin/dashboard");
      router.refresh();
```
Sesudah (`app/admin/login/page.tsx`):
```tsx
  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      await requestAdminLogin(username, password);
      router.push("/admin/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };
```
Hasil: `AdminLoginPage` turun dari 136 baris menjadi ~35 baris (0 warning ESLint), dan `AdminDashboardLayout` turun dari 196 baris menjadi ~44 baris (0 warning ESLint).

## Review dan QA
- PR yang saya review: [isi setelah D7]
- Screenshot uji manual: [isi setelah D9]
