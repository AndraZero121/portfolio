# Locale Routes and Certificate Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tampilkan enam foto nyata dari `public/` di galeri dan buka situs di `/id` serta `/ja` tanpa mengubah tampilan yang sudah ada.

**Architecture:** Konten Home diekstrak ke komponen bersama agar rute `/` dan `$locale` merender halaman identik. Data galeri diberi field `image` bertipe objek `{ src, width, height }`, lalu komponen `Gallery` memilih `<img>` atau SVG placeholder lama di dalam kontainer `.art` dan `.mimg` yang sudah ada.

**Tech Stack:** TanStack Start/Router 1.x, Paraglide JS 2.x, React 19, Tailwind v4, node:test lewat `node --import tsx`, Biome.

**Spec:** `docs/superpowers/specs/2026-12-08-localized-routes-and-certificates-design.md`

## Global Constraints

- `baseLocale` = `en`, locales = `en`, `id`, `ja`, strategy = `["url", "baseLocale"]`.
- Prefix Jepang adalah `/ja`, bukan `/jp`.
- `/` = English; `/id` = Indonesia; `/ja` = Japanese; prefix lain tidak ditemukan.
- Enam foto yang dipakai: `sertifikatlksjuara3.jpg`, `piagambankjateng.jpg`, `aznew.jpg`, `kelasindustri.webp`, `Diandra-Sertifikat Magang 2025.webp`, `sertifikatimphenen.jpeg`.
- Entri tanpa foto tetap memakai `PlaceholderArt`. Tidak ada perubahan kelas `bento`, `tile`, `art`, `mimg`, animasi, atau token warna.
- Satu aturan CSS baru saja: `.art img, .mimg img`.
- Tidak ada verifikasi di website. Verifikasi = `node --import tsx --test`, `bun run check`, `bun run build`.
- Perubahan dan file untracked yang sudah ada di working tree adalah pekerjaan pengguna; jangan hapus atau timpa. `package-lock.json` tidak ikut di-commit.

## Review Focus

1. `/jp` bukan locale sah → harus 404. Test: `isLocale("jp") === false` di `tests/routes.test.ts`.
2. Entri galeri tanpa gambar → masih placeholder. Test: jumlah item dengan `image` tepat 6 dari 11 item di `tests/content.test.ts`.
3. file gambar tidak ada salah ketik → test memeriksa `existsSync` untuk setiap `image.src`.
4. Tahun sertifikat LKS di foto adalah 2024 → test `year === 2024`.
5. Tema gelap/terang tidak berubah → verifikasi lewat `bun run check` dan `bun run build`; tidak ada file tema yang disentuh.

---

### Task 1: Data galeri dan foto

**Files:**
- Modify: `tests/content.test.ts:38-42`
- Modify: `src/content/gallery.ts:1-140`
- Modify: `src/content/copy.ts:106`, `src/content/copy.ts:169`, `src/content/copy.ts:232` (`gl_note`)

**Interfaces:**
- Produces: `GalleryImage = { src: string; width: number; height: number }`
- Produces: `GalleryItem.image?: GalleryImage`
- Consumes: `Localized`, `GalleryType`, `GALLERY` yang sudah ada.

- [ ] **Step 1: Write the failing test**

Ganti test lama `gallery items are all labeled placeholders` dengan tiga test:

```ts
test("gallery maps every bundled photo to an item", () => {
  const images = GALLERY.flatMap((item) => (item.image ? [item.image.src] : []));
  assert.equal(GALLERY.length, 11);
  assert.deepEqual(images, [
    "/sertifikatlksjuara3.jpg",
    "/piagambankjateng.jpg",
    "/aznew.jpg",
    "/kelasindustri.webp",
    "/Diandra-Sertifikat Magang 2025.webp",
    "/sertifikatimphenen.jpeg",
  ]);
  for (const src of images) {
    assert.ok(existsSync(join(process.cwd(), "public", src.slice(1))), src);
  }
});

test("certificate copy is localized and the LKS year matches the photo", () => {
  const lks = GALLERY.find((item) => item.title.id === "Juara 3 LKS");
  assert.equal(lks?.year, 2024);
  for (const title of [
    "Sertifikat Kelulusan Kelas Industri",
    "Sertifikat Magang Crocodic",
    "Member Resmi IMPHNEN",
  ]) {
    const item = GALLERY.find((entry) => entry.title.id === title);
    assert.ok(item, title);
    assert.ok(item.title.en.trim().length > 0);
    assert.ok(item.description.id.trim().length > 0);
    assert.ok(item.description.en.trim().length > 0);
    assert.ok(item.description.ja.trim().length > 0);
  }
});

test("items without a photo stay honest as placeholders", () => {
  assert.equal(GALLERY.filter((item) => !item.image).length, 5);
  assert.ok(GALLERY.every((item) => item.placeholder === true));
});
```

Tambah import `existsSync` dari `node:fs` dan `join` dari `node:path`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --import tsx --test tests/content.test.ts`
Expected: FAIL karena `GALLERY.length` masih 8 dan `image` belum ada.

- [ ] **Step 3: Implement data perubahan di `src/content/gallery.ts`**

Tambah `export interface GalleryImage { src: string; width: number; height: number }` dan field opsional `image?: GalleryImage` di `GalleryItem`. Pasang gambar dengan ukuran dari metadata file:

- `sertifikatlksjuara3.jpg` → 1243 × 559
- `piagambankjateng.jpg` → 1243 × 559
- `aznew.jpg` → 648 × 621
- `kelasindustri.webp` → 3510 × 2482
- `Diandra-Sertifikat Magang 2025.webp` → 3504 × 2479
- `sertifikatimphenen.jpeg` → 2480 × 1754

Tambah tiga entri bertipe `cert` di akhir array dengan judul persis seperti test di atas, tahun 2026 / 2025 / 2026, dan deskripsi id/en/ja yang hanya menyatakan isi sertifikat: kelulusan Kelas Web Backend Level Advance Crocodic Academy, praktik kerja lapanganEngineer Website di Crocodic selama 5 bulan pada 2025, serta member resmi komunitas IMPHNEN Jawa Tengah. Ubah tahun entri "Juara 3 LKS" menjadi 2024.

- [ ] **Step 4: Perbarui `gl_note` di `src/content/copy.ts`**

Ganti teks lama yang menyebut placeholder dengan teks yang menyatakan gambar bisa dibuka:

- id: `"Dokumentasi · klik untuk membuka gambar"`
- en: `"Documentation · click to open the image"`
- ja: `"記録 · クリックで画像を開く"`

- [ ] **Step 5: Run test to verify it passes**

Run: `node --import tsx --test tests/content.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/content/gallery.ts src/content/copy.ts tests/content.test.ts
git commit -m "feat: map real certificate photos into gallery data"
```

### Task 2: Render gambar tanpa mengubah layout

**Files:**
- Modify: `src/components/sections/Gallery.tsx:316-318`, `src/components/sections/Gallery.tsx:341-343`
- Modify: `src/styles.css:1337-1343`, `src/styles.css:1480-1486`

**Interfaces:**
- Consumes: `entry.image` dari Task 1, `entry.title[locale]` untuk `alt`.

- [ ] **Step 1: Ganti pemanggilan `PlaceholderArt` di tile**

Di dalam `.art`, ganti `<PlaceholderArt type={entry.type} />` dengan:

```tsx
{entry.image ? (
  <img
    src={entry.image.src}
    alt={entry.title[locale]}
    width={entry.image.width}
    height={entry.image.height}
    loading="lazy"
  />
) : (
  <PlaceholderArt type={entry.type} />
)}
```

- [ ] **Step 2: Ganti pemanggilan `PlaceholderArt` di modal**

Lakukan penggantian yang sama persis di dalam `.mimg`.

- [ ] **Step 3: Tambah aturan CSS untuk gambar**

Tambah tepat setelah blok `.art svg` dan `.mimg svg`:

```css
.art img,
.mimg img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0.6rem;
  object-fit: contain;
}
```

- [ ] **Step 4: Verify**

Run: `bun run check`
Expected: PASS tanpa error Biome.

Run: `bun run build`
Expected: PASS, build selesai tanpa error.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Gallery.tsx src/styles.css
git commit -m "feat: show real gallery photos in existing tiles and modal"
```

### Task 3: Rute `/id` dan `/ja`

**Files:**
- Create: `src/components/HomePage.tsx`
- Create: `src/routes/$locale.tsx`
- Create: `tests/routes.test.ts`
- Modify: `src/routes/index.tsx:1-26`
- Regenerate: `src/routeTree.gen.ts`

**Interfaces:**
- Produces: `HomePage` default export, dipakai oleh dua rute.
- Produces: rute `/$locale` dengan `beforeLoad` yang memvalidasi `params.locale`.
- Consumes: `isLocale` dari `#/paraglide/runtime`.

- [ ] **Step 1: Write the failing test**

```ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { isLocale } from "../src/paraglide/runtime.js";

test("locale prefix uses ja, not jp", () => {
  assert.equal(isLocale("id"), true);
  assert.equal(isLocale("ja"), true);
  assert.equal(isLocale("jp"), false);
});

test("localized route is generated", () => {
  const tree = readFileSync("src/routeTree.gen.ts", "utf8");
  assert.match(tree, /\/\$locale/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --import tsx --test tests/routes.test.ts`
Expected: FAIL pada test `localized route is generated`.

- [ ] **Step 3: Extract `HomePage`**

Buat `src/components/HomePage.tsx` berisi JSX persis dari fungsi `Home` di `src/routes/index.tsx`, dengan import komponen section yang sama dan alias `#/`. Ubah `src/routes/index.tsx` menjadi:

```tsx
import { createFileRoute } from "@tanstack/react-router";
import HomePage from "#/components/HomePage";

export const Route = createFileRoute("/")({ component: HomePage });
```

- [ ] **Step 4: Buat rute `$locale`**

Buat `src/routes/$locale.tsx`:

```tsx
import { createFileRoute, notFound } from "@tanstack/react-router";
import HomePage from "#/components/HomePage";
import { isLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale) || params.locale === "en") {
      throw notFound();
    }
  },
  component: HomePage,
});
```

- [ ] **Step 5: Regenerate route tree**

Run: `bun run generate-routes`
Expected: `src/routeTree.gen.ts` memuat `'/$locale'` pada `FileRoutesByFullPath`.

- [ ] **Step 6: Run test to verify it passes**

Run: `node --import tsx --test tests/routes.test.ts`
Expected: PASS.

- [ ] **Step 7: Verify**

Run: `bun run check`
Expected: PASS.

Run: `bun run build`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src/components/HomePage.tsx src/routes/index.tsx 'src/routes/$locale.tsx' src/routeTree.gen.ts tests/routes.test.ts
git commit -m "feat: add /id and /ja localized routes"
```

### Task 4: Push

**Files:** tidak ada file baru.

- [ ] **Step 1: Stage sisa pekerjaan pengguna yang sudah ada di working tree**

Stage semua perubahan tracked yang sudah ada sebelumnya dan enam file gambar yang belum ter-track. Jangan stage `package-lock.json`.

```bash
git add -u
git add public/aznew.jpg public/kelasindustri.webp public/sertifikatlksjuara3.jpg public/piagambankjateng.jpg public/sertifikatimphenen.jpeg 'public/Diandra-Sertifikat Magang 2025.webp' docs/superpowers
git status --short
```

- [ ] **Step 2: Commit sisa pekerjaan**

```bash
git commit -m "wip: preserve existing UI and documentation updates"
```

- [ ] **Step 3: Push**

```bash
git push origin HEAD
```

Expected: push berhasil. Tidak ada pengecekan manual di website.
