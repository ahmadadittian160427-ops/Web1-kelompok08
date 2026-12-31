# Dokumentasi Pengujian Anggota A

## Identitas

- **Nama:** Ahmad Adittian
- **NPM:** 2510010479
- **Kelompok:** 08
- **Proyek:** Kos Borneo
- **Mata Kuliah:** Pemrograman Web 1
- **Tanggal Pengujian:** 31 Desember 2026

## 1. Halaman yang Diuji

- Halaman Beranda (`index.html`)
- Dashboard Ringkasan Admin (`admin/index.html`)

## 2. Pengujian Fungsional

| No | Pengujian | Hasil |
|---|---|---|
| 1 | Tampilan logo dan navigasi utama | Berhasil |
| 2 | Tautan navigasi halaman Beranda | Berhasil |
| 3 | Tampilan bagian hero dan informasi utama | Berhasil |
| 4 | Tampilan gambar bangunan kos | Berhasil |
| 5 | Tombol menuju pilihan kamar | Berhasil |
| 6 | Tautan menuju informasi Kos Borneo | Berhasil |
| 7 | Tampilan Ringkasan Admin | Berhasil |
| 8 | Tampilan informasi total kamar dan kamar terisi | Berhasil |
| 9 | Tampilan informasi kamar kosong dan pembayaran | Berhasil |

## 3. Pengujian Responsivitas

Pengujian responsivitas proyek dilakukan pada beberapa ukuran layar menggunakan pengujian browser.

| Halaman | 375 px | 768 px | 1280 px |
|---|---|---|---|
| Beranda | Lolos | Lolos | Lolos |
| Tentang | Lolos | Lolos | Lolos |
| Kamar | Lolos | Lolos | Lolos |
| Kontak | Lolos | Lolos | Lolos |
| Ringkasan Admin | Lolos | Lolos | Lolos |
| Data Penghuni | Lolos | Lolos | Lolos |
| Laporan Admin | Lolos | Lolos | Lolos |

Hasil pengujian sebelumnya menunjukkan 21 dari 21 kombinasi pemeriksaan halaman dan ukuran layar berhasil. Pengujian tambahan pada lebar 320 px juga berhasil.

## 4. Pengujian Lighthouse

Pengujian dilakukan menggunakan Chrome Developer Tools dengan perangkat Mobile.

| Halaman | Performance | Accessibility |
|---|---:|---:|
| Beranda | 100 | 100 |
| Ringkasan Admin | 95 | 100 |

Kedua halaman memenuhi target minimal skor 80 untuk Performance dan Accessibility.

Bukti hasil pengujian disimpan dalam folder `docs/`:

- `lighthouse-beranda-mobile.png`
- `lighthouse-ringkasan-admin-mobile.png`

## 5. Pengujian Teknis dan Integrasi

- Pemeriksaan HTML sebelumnya menggunakan Nu HTML Checker menghasilkan 0 error dan 3 warning.
- Pemeriksaan Console pada pengujian sebelumnya tidak menemukan error pada skenario yang diperiksa.
- Pengembangan dan perbaikan navigasi dilakukan untuk meningkatkan aksesibilitas.
- Optimasi gambar dilakukan untuk mendukung performa halaman.
- Perubahan kode dikelola menggunakan Git dan GitHub.
- Melakukan 10 commit bermakna pada pengembangan Beranda.
- Website berhasil dipublikasikan melalui GitHub Pages.
- Repository lokal berhasil disinkronkan dengan repository GitHub.

## 6. Kesimpulan

Halaman Beranda dan Dashboard Ringkasan Admin berhasil ditampilkan dan memenuhi target pengujian Lighthouse. Pengembangan yang dilakukan mencakup penyempurnaan tampilan Beranda, navigasi, aksesibilitas, optimasi gambar, dan responsivitas.

Integrasi proyek dilakukan menggunakan Git dan GitHub hingga website dapat diakses melalui GitHub Pages.

Pengujian akhir seluruh fitur tetap perlu dilakukan setelah seluruh perubahan anggota kelompok digabungkan dan diperiksa kembali.