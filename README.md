# Kos Borneo V2 — Kelompok 08

**Tema 8: Rumah Kos Mahasiswa** · Pemrograman Web 1 (TIF1303), semester 3.

Kos Borneo adalah konsep rumah kos khusus putra di Banjarbaru, Kalimantan Selatan. Website publik menyampaikan informasi kost; dashboard memperlihatkan simulasi pengelolaan penghuni dan pembayaran. Semua informasi properti, gambar, penghuni dan formulir bersifat fiktif; tidak ada server, login atau pembayaran sungguhan.

## Status
Prototipe referensi yang dibuat dengan bantuan AI. Bukan bukti kontribusi individu atau laporan final. Kelompok harus meninjau, mengembangkan sendiri, dan mampu menjelaskan setiap perubahan sebelum pengumpulan. Jangan mengklaim kode ini sebagai karya mandiri anggota atau membuat commit palsu.

## Cara menjalankan
1. Ekstrak ZIP dan buka folder `kos-borneo-v2` di VS Code.
2. Klik kanan `index.html` → **Open with Live Server**, atau jalankan server statis lokal.
3. Gunakan tautan Dashboard admin pada footer untuk membuka pengelolaan kos.
4. Tidak perlu npm, PHP, database, atau koneksi CDN. Bootstrap 5.3.3 tersedia secara lokal.

## Peta situs
| Halaman | File | Teknologi |
| --- | --- | --- |
| Beranda | index.html | HTML/CSS/JS murni |
| Tentang | tentang.html | HTML/CSS/JS murni |
| Kamar | kamar.html | HTML/CSS/JS murni |
| Kontak | kontak.html | HTML/CSS/JS murni |
| Ringkasan | admin/index.html | Bootstrap 5.3.3 dan JS |
| Data penghuni | admin/data.html | Bootstrap 5.3.3 dan JS |
| Laporan | admin/laporan.html | Bootstrap 5.3.3 dan JS |

## Pembagian peran yang telah dibicarakan
- A: Ketua/integrator, Beranda, Ringkasan, kerangka bersama, repositori, GitHub Pages dan README.
- B (Muhammad Nazmi Noor Abdhie): Tentang, Kamar, Laporan, CSS publik, filter kamar, responsivitas.
- C: Kontak, Data penghuni, validasi, modal, CSS admin, pengujian Console dan Lighthouse.
Nama A dan C serta kontribusi yang benar-benar dilakukan perlu diverifikasi oleh kelompok.

## Struktur dan cara kerja
- `assets/css/style.css`: aturan CSS publik, variabel desain, Flexbox/Grid, dua breakpoint.
- `assets/js/main.js`: menu ponsel, filter kamar, formulir simulasi (tidak mengirim data).
- `admin/js/data.js`: 12 kamar master, 8 penghuni fiktif awal; filter, tambah, edit, hapus, localStorage, pengurutan tabel, tema gelap, grafik SVG dan rekap.
- `admin/css/admin.css`: override Bootstrap, gaya dashboard.
- `admin/vendor/`: Bootstrap 5.3.3, lisensi MIT.
- `assets/media/tur-kos.mp4`: tur visual ilustrasi, tanpa audio, takarir dan transkrip.

## Fitur bonus V2
- Data simulasi menggunakan localStorage dengan penanganan kegagalan penyimpanan/pembacaan.
- Tombol Mode gelap pada navbar admin menggunakan `data-bs-theme`. Preferensi disimpan di localStorage.
- Kolom tabel Data penghuni dapat diurutkan naik/turun menggunakan mouse atau Tab lalu Enter/Spasi. Atribut `aria-sort` menjelaskan urutan aktif.
- Grafik SVG Ringkasan dan Laporan dibuat dari data penghuni aktual di browser; jumlah juga tersedia sebagai teks dan rekap tabel.
- Uji fitur bonus tercatat di `docs/hasil-uji-lokal.md`.

## Sumber aset
- Enam ilustrasi fotografis dibuat dengan ChatGPT Image Generation untuk proyek fiktif ini, lalu dikompres menjadi WebP. Bukan foto properti nyata.
- Video disusun dari ilustrasi tersebut. Tidak menggunakan musik atau rekaman milik pihak ketiga.
- Bootstrap 5.3.3 (MIT): https://github.com/twbs/bootstrap/tree/v5.3.3
- Referensi komponen Bootstrap: https://getbootstrap.com/docs/5.3/
- Referensi konsep HTML/DOM: https://developer.mozilla.org/

## GitHub dan dokumen
Isi tautan repositori, GitHub Pages, dan video setelah benar-benar tersedia. Gunakan akun masing-masing, branch fitur, dan pull request. Jangan salin folder vendor atau aset ke repositori berbeda tanpa koordinasi. Tidak ada riwayat Git yang dibuat secara artifisial.
- Repo: [belum diisi]
- GitHub Pages: [belum diisi]
- Video: [belum diisi]

## Penggunaan AI
ChatGPT membantu membuat **prototipe referensi lengkap** atas permintaan pengguna, termasuk rancangan, HTML, CSS, JavaScript, ilustrasi, tur visual, fitur bonus V2 dan pengujian lokal. Panduan dosen bagian 7.2 membatasi AI untuk konsep, debugging, dan contoh kecil; oleh karena itu jangan langsung mengumpulkan prototipe ini sebagai hasil karya anggota. Pelajari komponennya, buat implementasi dan perubahan nyata sesuai pembagian kelompok, catat prompt serta bagian yang diubah secara jujur, dan verifikasi dengan dosen jika ragu. Jangan gunakan data pribadi asli dalam demonstrasi.
