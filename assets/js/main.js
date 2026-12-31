
 // JavaScript publik Kos Borneo: navigasi, filter kamar, dan formulir survei.
document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu navigasi mobile
  const menu = document.querySelector(".menu-toggle");
  const nav = document.getElementById("menu-utama");

  if (menu && nav) {
    menu.setAttribute("aria-label", "Buka menu navigasi");

    menu.addEventListener("click", () => {
      const terbuka = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(terbuka));
      menu.setAttribute(
        "aria-label",
        terbuka ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
    });
  }

  // 2. Filter tipe kamar dan penyimpanan melalui URL
  const filter = document.getElementById("filter-kamar");

  if (filter) {
    const kartu = document.querySelectorAll("#katalog .room-card");
    const hasil = document.getElementById("hasil-filter");

    function tampilkanKamar() {
      let jumlah = 0;

      kartu.forEach((item) => {
        const cocok =
          filter.value === "semua" || item.dataset.tipe === filter.value;

        item.hidden = !cocok;
        if (cocok) jumlah++;
      });

      if (hasil) {
        hasil.textContent = jumlah + " tipe kamar ditampilkan";
      }
    }

    const pilihan = new URLSearchParams(location.search).get("tipe");

    if (["reguler", "kipas", "ac"].includes(pilihan)) {
      filter.value = pilihan;
    }

    tampilkanKamar();

    filter.addEventListener("change", () => {
      tampilkanKamar();

      const url = new URL(location.href);

      if (filter.value === "semua") {
        url.searchParams.delete("tipe");
      } else {
        url.searchParams.set("tipe", filter.value);
      }

      history.replaceState(null, "", url);
    });
  }

  // 3. Formulir pengajuan survei
  const formSurvei = document.getElementById("form-survei");

  if (formSurvei) {
    const nama = document.getElementById("nama");
    const telepon = document.getElementById("telepon");
    const tipe = document.getElementById("tipe");
    const tanggal = document.getElementById("tanggal");
    const pesanForm = document.getElementById("pesan-form");

    // Pilih tipe kamar otomatis dari tautan survei.
    const pilihan = new URLSearchParams(location.search).get("tipe");

    if (["reguler", "kipas", "ac"].includes(pilihan)) {
      tipe.value = pilihan;
    }

    // Mengambil tanggal hari ini sesuai waktu perangkat.
    function tanggalHariIni() {
      const sekarang = new Date();
      const tahun = sekarang.getFullYear();
      const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
      const hari = String(sekarang.getDate()).padStart(2, "0");

      return `${tahun}-${bulan}-${hari}`;
    }

    tanggal.min = tanggalHariIni();

    // Validasi nama
    function validasiNama() {
      const nilai = nama.value.trim();

      if (nilai === "") {
        nama.setCustomValidity("Nama wajib diisi.");
      } else if (nilai.length < 2) {
        nama.setCustomValidity("Nama minimal terdiri dari 2 karakter.");
      } else if (nilai.length > 60) {
        nama.setCustomValidity("Nama maksimal 60 karakter.");
      } else if (!/^[\p{L}\s.'-]+$/u.test(nilai)) {
        nama.setCustomValidity(
          "Nama hanya boleh menggunakan huruf, spasi, titik, apostrof, dan tanda hubung."
        );
      } else {
        nama.setCustomValidity("");
      }
    }

    // Validasi nomor telepon
    function validasiTelepon() {
      const nilai = telepon.value.trim();

      if (nilai === "") {
        telepon.setCustomValidity("Nomor telepon wajib diisi.");
      } else if (!/^[0-9]{8,15}$/.test(nilai)) {
        telepon.setCustomValidity(
          "Nomor telepon harus terdiri dari 8 sampai 15 digit angka."
        );
      } else {
        telepon.setCustomValidity("");
      }
    }

    // Validasi tanggal survei
    function validasiTanggal() {
      const nilai = tanggal.value;

      if (nilai === "") {
        tanggal.setCustomValidity("Tanggal survei wajib dipilih.");
      } else if (nilai < tanggalHariIni()) {
        tanggal.setCustomValidity(
          "Tanggal survei tidak boleh memilih tanggal yang sudah lewat."
        );
      } else {
        tanggal.setCustomValidity("");
      }
    }

    nama.addEventListener("input", validasiNama);
    telepon.addEventListener("input", validasiTelepon);
    tanggal.addEventListener("change", validasiTanggal);

    // Validasi ketika formulir dikirim
    formSurvei.addEventListener("submit", (event) => {
      event.preventDefault();

      tanggal.min = tanggalHariIni();

      validasiNama();
      validasiTelepon();
      validasiTanggal();

      if (!formSurvei.checkValidity()) {
        pesanForm.textContent = "Periksa kembali data yang kamu masukkan.";
        pesanForm.className = "error";
        formSurvei.reportValidity();
        return;
      }

      pesanForm.textContent =
        "Simulasi pengajuan berhasil. Tidak ada data yang dikirim ke pengelola.";
      pesanForm.className = "success";

      formSurvei.reset();
      tanggal.min = tanggalHariIni();
    });
  }
});
