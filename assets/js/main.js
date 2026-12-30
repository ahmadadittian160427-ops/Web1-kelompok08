// JavaScript publik: menu, filter kamar, dan simulasi formulir.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.getElementById("menu-utama");

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const terbuka = nav.classList.toggle("open");

      menu.setAttribute("aria-expanded", String(terbuka));
      menu.setAttribute(
        "aria-label",
        terbuka ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
    });
  }

  const filter = document.getElementById("filter-kamar");
  if (filter) {
    const kartu = document.querySelectorAll("#katalog .room-card");
    const hasil = document.getElementById("hasil-filter");
    filter.addEventListener("change", () => {
      let jumlah = 0;
      kartu.forEach(item => {
        const cocok = filter.value === "semua" || item.dataset.tipe === filter.value;
        item.hidden = !cocok;
        if (cocok) jumlah++;
      });
      hasil.textContent = jumlah + " tipe kamar ditampilkan";
    });
  }

  const form = document.getElementById("form-survei");
  if (form) {
    const tipe = document.getElementById("tipe");
    const pilihan = new URLSearchParams(location.search).get("tipe");
    if (["reguler", "kipas", "ac"].includes(pilihan)) tipe.value = pilihan;
    const tanggal = document.getElementById("tanggal");
    const hariIni = new Date();
    tanggal.min = [hariIni.getFullYear(), String(hariIni.getMonth()+1).padStart(2,"0"), String(hariIni.getDate()).padStart(2,"0")].join("-");
    const pesan = document.getElementById("pesan-form");
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.checkValidity() || !form.nama.value.trim()) {
        pesan.textContent = "Periksa kembali isian wajib dan format data.";
        pesan.className = "error";
        form.reportValidity();
        return;
      }
      pesan.textContent = "Simulasi pengajuan berhasil. Tidak ada data yang dikirim ke pengelola.";
      pesan.className = "success";
      form.reset();
    });
  }
});
