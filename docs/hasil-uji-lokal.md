# Hasil uji prototipe lokal
Tanggal: 29 Desember 2026.

## Pengujian V2 (29 Desember 2026, Chrome, server lokal)
- Enter pada judul Tarif / bulan menghasilkan urutan dari Rp550.000 ke Rp950.000 dan aria-sort ascending; Spasi membalik urutan dan aria-sort descending.
- Filter Lunas bekerja bersamaan dengan pengurutan harga: 4 hasil dari 8 penghuni.
- Mode gelap aktif di Data penghuni, tetap aktif saat membuka Laporan dan Ringkasan. Mode terang dapat dikembalikan; tampilan laporan diperiksa secara visual pada kedua mode.
- Dengan menambah penghuni fiktif pada A-05 (Rp550.000, Lunas), data menjadi 9 penghuni, grafik pembayaran 5 Lunas, 2 Menunggu, 2 Belum bayar. Total tagihan Rp6.450.000, pembayaran lunas Rp3.650.000; tingkat hunian 75% (9 terisi, 3 kosong).
- Setelah data uji dihapus, laporan kembali ke 8 penghuni, 4 Lunas, 2 Menunggu, 2 Belum bayar dan total tagihan Rp5.900.000; tema dikembalikan ke terang.
- `node --check admin/js/data.js` lulus.

Pengujian di bawah ini adalah hasil **V1**, belum diulang lengkap pada V2.

## Nu HTML Checker (validator HTML, V1)
Ketujuh halaman diperiksa dengan Nu HTML Checker 26.12.22 (opsi --errors-only), hasil akhir **0 error**. Peringatan tidak dihitung dalam pemeriksaan ini.

## Chromium (Playwright, V1)
21 pemeriksaan halaman: 7 halaman × 3 lebar viewport (375, 768, 1280 px). Tidak ditemukan gulir horizontal halaman, gambar gagal dimuat, atau error console dalam pengujian. Tabel admin dapat digulir di dalam kontainernya pada layar sempit.

Interaksi yang diuji:
- Menu ponsel dan navigasi
- Filter katalog kamar
- Pilihan tipe kamar dari tautan menuju kontak
- Validasi dan simulasi formulir kontak
- Offcanvas navigasi admin
- Pencarian dan filter status tabel bersamaan
- Modal tambah dengan alert saat data kosong, tambah sukses
- Muat ulang setelah perubahan (localStorage)
- Ubah status sewa, laporan menghitung ulang
- Hapus penghuni, reset data demo
- Daftar kosong tidak memuat kembali data awal dengan sendirinya

## Lighthouse mobile (v12.2.1, server lokal, V1)
| Halaman | Performance | Accessibility |
| --- | ---: | ---: |
| Beranda | 98 | 100 |
| Ringkasan admin | 89 | 100 |

Catatan: skor diukur pada server lokal, browser headless, dan dapat berubah saat diuji di perangkat berbeda atau GitHub Pages. Hasil Lighthouse Ringkasan terakhir berasal dari pengujian ulang terpisah karena satu percobaan paralel gagal mengumpulkan screenshot. Gambar WebP di bawah 300 KB per gambar; video MP4 18 detik tanpa audio.

## Belum diverifikasi
- Validator HTML, Lighthouse dan pengujian responsivitas lengkap untuk V2.
- Uji ulang versi final pada GitHub Pages dari perangkat kelompok.
- Uji keyboard menyeluruh oleh tiap anggota dan issue hasil uji silang.
- Bukti commit, proposal, logbook yang diisi, laporan final dan video presentasi.
