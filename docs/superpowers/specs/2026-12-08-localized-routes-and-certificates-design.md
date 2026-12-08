# Design: rute locale & foto sertifikat nyata

## Intent

Tampilkan foto sertifikat yang sudah ada di `public/` di galeri, dan pastikan situs bisa diakses di `/id` dan `/ja` tanpa mengubah UI yang sudah dibuat. Deteksi lokasi/IP dan pengaturan tema otomatis sengaja ditunda.

## Goals

- `/` = English, `/id` = Bahasa Indonesia, `/ja` = Japanese. Prefix locale selain itu dianggap tidak ditemukan.
- Semua foto relevan di `public/` dipakai di galeri; judul dan deskripsi diambil dari isi foto yang sebenarnya.
- Tidak ada perubahan kelas CSS, tata letak, animasi, atau komponen visual yang sudah ada.
- Tema tetap mengikuti `prefers-color-scheme` seperti perilaku saat ini.

## Non-goals

- Auto-select locale berdasarkan IP/geolocation.
- Menambah toggle tema atau mengubah logika tema yang sudah ada.
- Membuka website untuk verifikasi visual (permintaan eksplisit: langsung push).
- Mengganti placeholder pada entri yang memang tidak punya foto, misalnya "Lulusan Terbaik".

## Constraints

- `project.inlang/settings.json`: `baseLocale` = `en`, locales = `en`, `id`, `ja`; `vite.config.ts` memakai strategy `["url", "baseLocale"]`.
- `src/routeTree.gen.ts` saat ini hanya berisi rute `/`, jadi `/id` dan `/ja` belum punya rute yang cocok.
- `DESIGN.md` adalah sumber keputusan visual; foto harus punya `alt` dan `width`/`height` eksplisit.
- File yang sudah termodifikasi dan file untracked di repo adalah pekerjaan pengguna; tidak boleh ditimpa atau dihapus.

## Approaches

### Routing locale

1. **Rute `$locale` di TanStack Router** yang memvalidasi prefix dengan `isLocale()` lalu merender komponen Home yang sama dengan `/`. Dipilih karena perubahan kecil dan tidak menyentuh UI.
2. Locale lewat cookie/localStorage tanpa prefix URL. Ditolak karena bertentangan dengan `/id` dan `/ja` yang diminta.
3. Rewrite URL di server middleware. Ditolak karena kompleks dan tidak diperlukan untuk satu halaman.

### Foto galeri

1. Tempel gambar hanya pada entri yang sudah ada. Ditolak karena foto magang dan IMPHNEN tidak terpakai.
2. **Petakan semua foto relevan**, tambah entri baru untuk sertifikat yang belum terwakili, dan pasang gambar pada entri yang sudah ada. Dipilih karena sesuai permintaan memakai foto yang tersedia. Entri tanpa gambar tetap memakai SVG placeholder yang sudah ada.

## Decisions

- Prefix yang dipakai adalah `/ja`, bukan `/jp`, karena `ja` sudah terdaftar di Paraglide dan runtime.
- `GalleryItem` mendapat field opsional `image` berisi path di `public/`. Komponen `Gallery` merender `<img>` di dalam kontainer `.art` dan `.mimg` yang sudah ada, dengan `alt` dari judul terlokal, `loading="lazy"`, dan `width`/`height` dari metadata file.
- Gambar tidak diubah ukuran atau dipangkas; container memakai `object-contain` agar isi sertifikat tetap terbaca.
- Pemetaan foto:
  - `kelasindustri.webp` → entri baru "Sertifikat Kelulusan Kelas Industri" (2026).
  - `Diandra-Sertifikat Magang 2025.webp` → entri baru "Sertifikat Magang Crocodic" (2025).
  - `sertifikatimphenen.jpeg` → entri baru "Member Resmi IMPHNEN" (2026).
  - `sertifikatlksjuara3.jpg` → entri "Juara 3 LKS"; tahun diperbaiki ke 2024 sesuai tanggal di sertifikat.
  - `piagambankjateng.jpg` → entri "Bank Jateng Syariah" (2025).
  - `aznew.jpg` → entri "Foto profil" yang sudah ada.
- Teks baru untuk tiga entri ditulis dalam `id`, `en`, dan `ja` di `src/content/gallery.ts`, mengikuti isi sertifikat tanpa klaim tambahan.
- Komponen Home diekstrak dari `src/routes/index.tsx` ke berkas bersama agar rute `/` dan `$locale` merender konten yang identik.
- Auto-select locale dari IP dan tema otomatis dicatat sebagai pekerjaan masa depan di doc ini, tidak diimplementasikan sekarang. Tema sudah mengikuti preferensi perangkat lewat `themeInitScript` di `src/routes/__root.tsx`.

## Yang tersisa untuk implementasi

- Ekstrak komponen Home, tambah rute `$locale`, regenerasi `routeTree.gen.ts` bila perlu.
- Tambah field `image` dan entri/gambar di `src/content/gallery.ts`.
- Ganti pemanggilan `PlaceholderArt` dengan `<img>` hanya ketika `entry.image` ada.
- Jalankan `biome check` dan build, lalu commit dan push. Tidak ada pengecekan manual di website.
