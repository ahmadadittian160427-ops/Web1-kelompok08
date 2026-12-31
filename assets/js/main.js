// VALIDASI FORMULIR SURVEI KOS BORNEO

const formSurvei = document.getElementById("form-survei");

if (formSurvei) {
  const nama = document.getElementById("nama");
  const telepon = document.getElementById("telepon");
  const tanggal = document.getElementById("tanggal");
  const pesanForm = document.getElementById("pesan-form");

  // Mengambil tanggal hari ini
  function tanggalHariIni() {
    const sekarang = new Date();
    const tahun = sekarang.getFullYear();
    const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
    const hari = String(sekarang.getDate()).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;
  }

  // Membatasi tanggal survei agar tidak memilih tanggal lampau
  tanggal.min = tanggalHariIni();

  // VALIDASI NAMA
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

  // VALIDASI NOMOR TELEPON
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

  // VALIDASI TANGGAL SURVEI
  function validasiTanggal() {
    const nilai = tanggal.value;
    const hariIni = tanggalHariIni();

    if (nilai === "") {
      tanggal.setCustomValidity("Tanggal survei wajib dipilih.");
    } else if (nilai < hariIni) {
      tanggal.setCustomValidity(
        "Tanggal survei tidak boleh memilih tanggal yang sudah lewat."
      );
    } else {
      tanggal.setCustomValidity("");
    }
  }

  // Validasi ketika pengguna selesai mengisi input
  nama.addEventListener("input", validasiNama);
  telepon.addEventListener("input", validasiTelepon);
  tanggal.addEventListener("change", validasiTanggal);

  // Validasi ketika formulir dikirim
  formSurvei.addEventListener("submit", function(event) {
    event.preventDefault();

    validasiNama();
    validasiTelepon();
    validasiTanggal();

    // Memeriksa seluruh input formulir
    if (!formSurvei.checkValidity()) {
      formSurvei.reportValidity();

      pesanForm.textContent =
        "Periksa kembali data yang kamu masukkan.";

      return;
    }

    // Jika semua data benar
    pesanForm.textContent =
      "Berhasil! Data simulasi survei sudah valid.";

    formSurvei.reset();

    // Memperbarui batas tanggal setelah formulir direset
    tanggal.min = tanggalHariIni();
  });
}
