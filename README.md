# Kos Borneo V2 — Kelompok 08

**Tema 8: Rumah Kos Mahasiswa** · Pemrograman Web 1 (TIF1303), Semester 3.

Kos Borneo merupakan konsep rumah kos khusus putra yang berlokasi di Banjarbaru, Kalimantan Selatan. Website ini dibuat sebagai prototipe untuk menyampaikan informasi mengenai kos melalui halaman publik serta menampilkan simulasi pengelolaan penghuni dan pembayaran melalui dashboard admin.

Seluruh informasi properti, gambar, data penghuni, dan formulir dalam proyek ini bersifat fiktif. Website tidak menggunakan server, sistem login, maupun pembayaran sungguhan.

## Status Proyek

Proyek ini merupakan prototipe referensi yang dikembangkan dengan bantuan AI. Setiap anggota kelompok bertanggung jawab meninjau, memahami, mengembangkan, dan mampu menjelaskan perubahan kode yang dikerjakan sebelum pengumpulan.

## Cara Menjalankan

1. Clone repository atau unduh ZIP proyek.
2. Buka folder `kos-borneo-v2` menggunakan Visual Studio Code.
3. Klik kanan file `index.html`, kemudian pilih **Open with Live Server**.
4. Gunakan tautan Dashboard Admin pada footer untuk membuka halaman pengelolaan kos.
5. Proyek tidak memerlukan npm, PHP, database, atau koneksi CDN karena Bootstrap 5.3.3 tersedia secara lokal.

## Peta Situs

| Halaman | File | Teknologi |
|---|---|---|
| Beranda | `index.html` | HTML, CSS, JavaScript |
| Tentang | `tentang.html` | HTML, CSS, JavaScript |
| Kamar | `kamar.html` | HTML, CSS, JavaScript |
| Kontak | `kontak.html` | HTML, CSS, JavaScript |
| Ringkasan Admin | `admin/index.html` | Bootstrap 5.3.3 dan JavaScript |
| Data Penghuni | `admin/data.html` | Bootstrap 5.3.3 dan JavaScript |
| Laporan Admin | `admin/laporan.html` | Bootstrap 5.3.3 dan JavaScript |

## Pembagian Tugas Kelompok

- **Anggota A — Ahmad Adittian:** Ketua kelompok dan integrator, pengembangan Beranda dan Ringkasan Admin, kerangka bersama, pengelolaan repository, GitHub Pages, dan README.
- **Anggota B — Muhammad Nazmi Noor Abdhie:** Pengembangan halaman Tentang, Kamar, dan Laporan Admin, CSS publik, filter kamar, serta responsivitas.
- **Anggota C — Muhammad Syahrul Mukmin:** Pengembangan halaman Kontak dan Data Penghuni, validasi, modal, CSS admin, pengujian Console, dan Lighthouse.

Kontribusi setiap anggota perlu disesuaikan dengan pekerjaan yang benar-benar dilakukan selama pengembangan proyek.

## Struktur dan Cara Kerja

- `assets/css/style.css`: CSS halaman publik, variabel desain, Flexbox/Grid, dan breakpoint responsif.
- `assets/js/main.js`: menu ponsel, filter kamar, dan formulir simulasi.
- `admin/js/data.js`: data kamar dan penghuni fiktif, filter, tambah, edit, hapus, localStorage, pengurutan tabel, tema gelap, grafik SVG, dan rekap.
- `admin/css/admin.css`: penyesuaian Bootstrap dan tampilan dashboard admin.
- `admin/vendor/`: Bootstrap 5.3.3 dengan lisensi MIT.
- `assets/media/tur-kos.mp4`: video tur visual ilustrasi tanpa audio.
- `docs/`: dokumentasi, logbook, dan bukti pengujian proyek.

## Fitur Bonus V2

- Data simulasi menggunakan localStorage dengan penanganan kegagalan penyimpanan dan pembacaan.
- Mode gelap pada navbar admin menggunakan `data-bs-theme`. Preferensi disimpan di localStorage.
- Kolom tabel Data Penghuni dapat diurutkan menggunakan mouse maupun keyboard.
- Atribut `aria-sort` digunakan untuk menjelaskan urutan kolom yang aktif.
- Grafik SVG pada halaman Ringkasan dan Laporan dibuat berdasarkan data penghuni di browser.
- Informasi grafik juga tersedia dalam bentuk teks dan tabel.
- Pengujian fitur bonus dicatat dalam `docs/hasil-uji-lokal.md`.

## Dokumentasi dan Pengujian

Dokumentasi proyek disimpan dalam folder `docs/`, meliputi:

- `docs/logbook.md`: catatan kegiatan dan keputusan tim.
- `docs/hasil-uji-lokal.md`: hasil pengujian fitur bonus.
- `docs/pengujian-anggota-a.md`: dokumentasi pengujian Anggota A.
- `docs/pengujian-anggota-b.md`: dokumentasi pengujian Anggota B.
- `docs/pengujian-anggota-c.md`: dokumentasi pengujian Anggota C.
- `docs/lighthouse-beranda-mobile.png`: bukti pengujian Lighthouse Beranda.
- `docs/lighthouse-ringkasan-admin-mobile.png`: bukti pengujian Lighthouse Ringkasan Admin.

### Hasil Lighthouse

Pengujian menggunakan Chrome Developer Tools pada perangkat Mobile.

| Halaman | Performance | Accessibility |
|---|---:|---:|
| Beranda | 100 | 100 |
| Ringkasan Admin | 95 | 100 |

Nilai tersebut merupakan hasil pengujian pada halaman dan kondisi pengujian yang dicatat dalam dokumentasi.

## Sumber Aset dan Referensi

- Enam ilustrasi fotografis dibuat menggunakan ChatGPT Image Generation untuk proyek fiktif ini dan dikompres ke format WebP.
- Video tur disusun dari ilustrasi tersebut.
- Bootstrap 5.3.3 (MIT): https://github.com/twbs/bootstrap/tree/v5.3.3
- Dokumentasi Bootstrap: https://getbootstrap.com/docs/5.3/
- Referensi HTML dan DOM: https://developer.mozilla.org/

## Repository dan Publikasi

- **Repository GitHub:** https://github.com/ahmadadittian160427-ops/Web1-kelompok08
- **Website GitHub Pages:** https://ahmadadittian160427-ops.github.io/Web1-kelompok08/
- **Video presentasi:** Akan ditambahkan setelah video selesai diunggah.

## Penggunaan AI

ChatGPT digunakan untuk membantu pembuatan prototipe referensi, termasuk rancangan, HTML, CSS, JavaScript, ilustrasi, tur visual, fitur bonus, dan pengujian lokal.

Setiap anggota kelompok bertanggung jawab memahami kode, melakukan pengembangan, mencatat penggunaan AI secara jujur, dan mampu menjelaskan kontribusinya masing-masing. Penggunaan AI disesuaikan dengan ketentuan dosen pada bagian 7.2. Jika terdapat keraguan mengenai batas penggunaan AI, kelompok akan berkonsultasi dengan dosen.

## Catatan

Proyek ini merupakan simulasi untuk keperluan pembelajaran. Jangan menggunakan data pribadi asli dalam demonstrasi proyek.