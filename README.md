# Kos Borneo V2 — Kelompok 08

**Tema 8: Rumah Kos Mahasiswa** · Pemrograman Web 1 (TIF1303), Semester 3.

Kos Borneo adalah konsep rumah kos khusus putra di Banjarbaru, Kalimantan Selatan. Website publik menyampaikan informasi kos, sedangkan dashboard admin memperlihatkan simulasi pengelolaan penghuni dan pembayaran.

Seluruh informasi properti, gambar, penghuni, dan formulir bersifat fiktif. Website tidak menggunakan server, login, maupun pembayaran sungguhan.

## Status Proyek

Proyek berupa prototipe referensi yang dikembangkan dengan bantuan AI. Setiap anggota kelompok bertanggung jawab meninjau, memahami, mengembangkan, dan mampu menjelaskan perubahan yang dikerjakan sebelum pengumpulan.

## Cara Menjalankan

1. Clone repository atau unduh ZIP proyek.
2. Buka folder `kos-borneo-v2` di VS Code.
3. Klik kanan `index.html`, kemudian pilih **Open with Live Server**.
4. Gunakan tautan Dashboard Admin pada footer untuk membuka halaman pengelolaan kos.
5. Tidak memerlukan npm, PHP, database, atau koneksi CDN. Bootstrap 5.3.3 tersedia secara lokal.

## Peta Situs

| Halaman | File | Teknologi |
|---|---|---|
| Beranda | `index.html` | HTML, CSS, JavaScript |
| Tentang | `tentang.html` | HTML, CSS, JavaScript |
| Kamar | `kamar.html` | HTML, CSS, JavaScript |
| Kontak | `kontak.html` | HTML, CSS, JavaScript |
| Ringkasan | `admin/index.html` | Bootstrap 5.3.3 dan JavaScript |
| Data penghuni | `admin/data.html` | Bootstrap 5.3.3 dan JavaScript |
| Laporan | `admin/laporan.html` | Bootstrap 5.3.3 dan JavaScript |

## Pembagian Tugas Kelompok

- **Anggota A:** Ketua/integrator, Beranda, Ringkasan, kerangka bersama, repositori, GitHub Pages, dan README.
- **Anggota B (Muhammad Nazmi Noor Abdhie):** Tentang, Kamar, Laporan, CSS publik, filter kamar, dan responsivitas.
- **Anggota C:** Kontak, Data penghuni, validasi, modal, CSS admin, pengujian Console, dan Lighthouse.

Nama anggota A dan C serta kontribusi masing-masing harus dikonfirmasi berdasarkan pekerjaan yang benar-benar dilakukan.

## Struktur dan Cara Kerja

- `assets/css/style.css`: CSS publik, variabel desain, Flexbox/Grid, dan breakpoint responsif.
- `assets/js/main.js`: menu ponsel, filter kamar, dan formulir simulasi.
- `admin/js/data.js`: data kamar dan penghuni fiktif, filter, tambah, edit, hapus, localStorage, pengurutan tabel, tema gelap, grafik SVG, dan rekap.
- `admin/css/admin.css`: penyesuaian Bootstrap dan tampilan dashboard.
- `admin/vendor/`: Bootstrap 5.3.3 dengan lisensi MIT.
- `assets/media/tur-kos.mp4`: video tur visual ilustrasi tanpa audio.

## Fitur Bonus V2

- Data simulasi menggunakan localStorage dengan penanganan kegagalan penyimpanan dan pembacaan.
- Mode gelap pada navbar admin menggunakan `data-bs-theme`. Preferensi disimpan di localStorage.
- Kolom tabel Data Penghuni dapat diurutkan menggunakan mouse maupun keyboard.
- Atribut `aria-sort` menjelaskan urutan kolom yang aktif.
- Grafik SVG pada Ringkasan dan Laporan dibuat berdasarkan data penghuni di browser.
- Informasi grafik juga tersedia dalam bentuk teks dan tabel.
- Pengujian fitur bonus dicatat dalam `docs/hasil-uji-lokal.md`.

## Sumber Aset dan Referensi

- Enam ilustrasi fotografis dibuat menggunakan ChatGPT Image Generation untuk proyek fiktif ini dan dikompres ke format WebP.
- Video disusun dari ilustrasi tersebut.
- Bootstrap 5.3.3 (MIT): https://github.com/twbs/bootstrap/tree/v5.3.3
- Dokumentasi Bootstrap: https://getbootstrap.com/docs/5.3/
- Referensi HTML dan DOM: https://developer.mozilla.org/

## Repository dan Publikasi

- **Repository GitHub:** https://github.com/ahmadadittian160427-ops/Web1-kelompok08
- **Website GitHub Pages:** https://ahmadadittian160427-ops.github.io/Web1-kelompok08/
- **Video presentasi:** Belum tersedia.

## Penggunaan AI

ChatGPT digunakan untuk membantu pembuatan prototipe referensi, termasuk rancangan, HTML, CSS, JavaScript, ilustrasi, tur visual, fitur bonus, dan pengujian lokal.

Penggunaan AI harus disesuaikan dengan ketentuan dosen pada bagian 7.2. Setiap anggota perlu memahami kode, melakukan pengembangan sendiri, mencatat penggunaan AI secara jujur, dan mampu menjelaskan kontribusinya. Jika terdapat keraguan mengenai batas penggunaan AI, konsultasikan dengan dosen.

Jangan menggunakan data pribadi asli dalam demonstrasi proyek.