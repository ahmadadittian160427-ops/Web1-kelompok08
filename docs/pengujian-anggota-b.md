# Dokumentasi Pengujian Anggota B

## Identitas

- Nama: Muhammad Nazmi Noor Abdhie
- Kelompok: 08
- Proyek: Kos Borneo
- Mata Kuliah: Pemrograman Web 1
- Tanggal Pengujian: 30 Desember 2026

## 1. Halaman yang Diuji

- Halaman Tentang (tentang.html)
- Halaman Kamar (kamar.html)
- Dashboard Laporan (admin/laporan.html)

## 2. Pengujian Fungsional

| No | Pengujian | Hasil |
|---|---|---|
| 1 | Informasi dan fasilitas kos | Berhasil |
| 2 | Tabel perbandingan harga kamar | Berhasil |
| 3 | Filter tipe kamar | Berhasil |
| 4 | Penyimpanan filter setelah refresh | Berhasil |
| 5 | Filter kamar berdasarkan URL | Berhasil |
| 6 | Tautan tabel perbandingan kamar | Berhasil |
| 7 | Tautan jadwalkan survei | Berhasil |
| 8 | Pemilihan otomatis tipe kamar | Berhasil |
| 9 | Rekap tagihan dan pembayaran | Berhasil |
| 10 | Unduh rekap laporan CSV | Berhasil |
| 11 | Mode gelap dashboard | Berhasil |
| 12 | Navigasi sidebar dashboard | Berhasil |

## 3. Pengujian Responsivitas

Pengujian awal menggunakan salinan proyek
kelompok8-uji-responsif.zip.

| Halaman | 375 px | 768 px | 1280 px |
|---|---|---|---|
| Tentang | Lolos | Lolos | Lolos |
| Kamar | Lolos | Lolos | Lolos |
| Dashboard Laporan | Lolos | Lolos | Lolos |

Tidak ditemukan horizontal overflow pada ukuran
layar tersebut saat pengujian awal.

## 4. Pengujian Aksesibilitas

| Pengujian | Hasil |
|---|---|
| Nama aksesibel tautan kamar Reguler | Sesuai |
| Nama aksesibel tautan kamar Kipas | Sesuai |
| Nama aksesibel tautan kamar AC | Sesuai |
| Properti Role: link | Sesuai |
| Properti Focusable: true | Sesuai |

Pemeriksaan dilakukan menggunakan panel
Accessibility pada Developer Tools.

## 5. Pengujian Teknis

- Validasi HTML awal menggunakan Nu HTML Checker:
  tujuh halaman lolos.
- Pemeriksaan sintaks JavaScript awal: berhasil.
- Pemeriksaan Console setelah pengembangan fitur:
  tidak ditemukan error dari kode proyek pada
  skenario yang diperiksa.
- Lighthouse Accessibility awal:
  Beranda 100 dan Ringkasan 100.
- Lighthouse Performance:
  perlu diuji ulang karena kendala browser pengujian.

Pesan WebSocket Live Server saat berpindah halaman
tidak berasal dari kode JavaScript proyek.

## 6. Kesimpulan

Halaman Tentang, Kamar, dan Dashboard Laporan
berfungsi sesuai skenario yang telah diuji.

Pengembangan tambahan meliputi filter kamar melalui
URL, unduh laporan CSV, integrasi tabel perbandingan,
dan peningkatan aksesibilitas tautan survei.

Pengujian dilakukan secara manual oleh anggota B
serta pengujian otomatis berbantuan AI pada salinan
proyek sebelumnya.

Pengujian menyeluruh perlu dilakukan kembali setelah
seluruh perubahan anggota kelompok digabungkan.