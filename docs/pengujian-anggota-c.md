# Dokumentasi Pengembangan dan Pengujian Anggota C

## Identitas
    -Nama :Muhammad Syahrul Mukmin
    -kelompok : 08
    -Proyek : Kos Borneo
    -Mata Kuliah: Pemrograman Web 1
    -Tanggal Pengujian : 31 Desember 2026

## 1. Ruang lingkup

    - Halaman Kontak (`kontak.html`) dan validasi formulir survei (`assets/js/main.js`).
    - Halaman Data Penghuni (`admin/data.html` dan `admin/js/data.js`).
    - Dokumentasi hasil pengembangan pada logbook kelompok.

## 2. Perubahan yang diterapkan

    1. Nama pada formulir survei wajib 2–60 karakter dan hanya menerima huruf, spasi, titik, apostrof, serta tanda hubung.
    2. Nomor telepon wajib terdiri dari 8–15 digit angka; input memakai keyboard numerik pada perangkat yang mendukung.
    3. Tanggal survei wajib diisi dan tidak boleh lebih awal dari tanggal hari ini.
    4. Pesan validasi menjelaskan ketentuan setiap isian dan fokus diarahkan ke isian pertama yang tidak valid.
    5. Filter Data Penghuni memiliki tombol **Reset filter** untuk mengosongkan pencarian, status, dan tipe kamar.
    6. Ketika pencarian/filter tidak menemukan data, tabel menampilkan pesan “Tidak ada data yang cocok.”
    7. Form tambah dan ubah penghuni memvalidasi nama, kamar, tanggal masuk, dan status sebelum menyimpan.
    8. Formulir dan modal memakai label, judul modal, tombol tutup berlabel, serta pesan kesalahan dengan role alert.

## 3. Pemeriksaan teknis yang dilakukan

    - Pemeriksaan sintaks JavaScript dengan `node --check assets/js/main.js` dan `node --check admin/js/data.js`.
    - Pemeriksaan struktur HTML secara sintaksis menggunakan parser HTML Python pada `kontak.html` dan `admin/data.html` (tidak menggantikan Nu HTML Checker).
    - Percobaan pengujian browser otomatis tidak dapat dijalankan karena akses Chromium ke alamat server lokal diblokir oleh lingkungan eksekusi. Karena itu, hasil responsivitas dan interaksi browser tetap berstatus belum diuji manual.

## 4. Skenario uji manual yang perlu dijalankan

    | No. | Skenario | Hasil yang diharapkan | Status
    |---:|---|---|---|
    | 1 | Nama kosong, satu karakter, atau berisi angka/simbol yang tidak diizinkan | Formulir menolak dan menampilkan pesan validasi | Belum diuji manual
    | 2 | Nomor telepon kurang dari 8 digit, lebih dari 15 digit, atau mengandung huruf | Formulir menolak nomor telepon | Belum diuji manual
    | 3 | Tanggal survei sebelum hari ini | Formulir menolak tanggal | Belum diuji manual
    | 4 | Semua isian valid | Simulasi pengajuan berhasil dan form dikosongkan | Belum diuji manual
    | 5 | Isi pencarian yang tidak cocok dengan data | Pesan hasil kosong ditampilkan | Belum diuji manual
    | 6 | Terapkan beberapa filter lalu tekan Reset filter | Pencarian, status, dan tipe kembali ke kondisi awal | Belum diuji manual
    | 7 | Buka modal tambah/ubah dan kirim isian tidak valid | Data tidak disimpan dan pesan kesalahan muncul | Belum diuji manual
    | 8 | Buka halaman Kontak dan Data Penghuni pada lebar 375, 768, dan 1280 px | Konten terbaca, kontrol dapat digunakan, dan tidak ada overflow horizontal halaman | Belum diuji manual

## 5. Catatan

    Dokumen ini memisahkan perubahan kode yang telah diterapkan dari skenario yang belum diuji manual. Jangan mengubah status menjadi “Berhasil” sebelum skenario benar-benar dijalankan pada browser. Data formulir pada website ini bersifat simulasi dan tidak dikirim ke pengelola.
