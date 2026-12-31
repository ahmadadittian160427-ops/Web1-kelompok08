// Data fiktif. Satu sumber data dipakai oleh tiga halaman admin.
const KUNCI = "kos_borneo_penghuni_v1";
const KUNCI_TEMA = "kos_borneo_tema";
const harga = { Reguler: 550000, Kipas: 650000, AC: 950000 };
const kamarMaster = [
  { nomor: "A-01", tipe: "Reguler" }, { nomor: "A-02", tipe: "Reguler" },
  { nomor: "A-03", tipe: "Kipas" }, { nomor: "A-04", tipe: "Kipas" },
  { nomor: "A-05", tipe: "Reguler" }, { nomor: "A-06", tipe: "Reguler" },
  { nomor: "B-01", tipe: "AC" }, { nomor: "B-02", tipe: "AC" },
  { nomor: "B-03", tipe: "Kipas" }, { nomor: "B-04", tipe: "AC" },
  { nomor: "B-05", tipe: "Kipas" }, { nomor: "B-06", tipe: "AC" }
];
const dataAwal = [
  { kamar: "A-01", nama: "Penghuni 01", tanggal: "2026-08-01", status: "Lunas" },
  { kamar: "A-02", nama: "Penghuni 02", tanggal: "2026-08-04", status: "Menunggu" },
  { kamar: "A-03", nama: "Penghuni 03", tanggal: "2026-08-08", status: "Lunas" },
  { kamar: "A-04", nama: "Penghuni 04", tanggal: "2026-08-12", status: "Belum bayar" },
  { kamar: "B-01", nama: "Penghuni 05", tanggal: "2026-09-01", status: "Lunas" },
  { kamar: "B-02", nama: "Penghuni 06", tanggal: "2026-09-02", status: "Lunas" },
  { kamar: "B-03", nama: "Penghuni 07", tanggal: "2026-09-12", status: "Menunggu" },
  { kamar: "B-04", nama: "Penghuni 08", tanggal: "2026-10-01", status: "Belum bayar" }
];
function dataBaru() { return dataAwal.map(item => ({ ...item })); }
function muatData() {
  try {
    const simpanan = JSON.parse(localStorage.getItem(KUNCI));
    if (Array.isArray(simpanan)) return simpanan;
  } catch (error) {
    // Browser dapat menolak localStorage. Gunakan data contoh.
  }
  return dataBaru();
}
let daftar = muatData();
function simpanData() {
  try { localStorage.setItem(KUNCI, JSON.stringify(daftar)); return true; }
  catch (error) { return false; }
}
function tipeKamar(nomor) {
  return kamarMaster.find(kamar => kamar.nomor === nomor)?.tipe || "Reguler";
}
function rupiah(n) { return "Rp" + n.toLocaleString("id-ID"); }
function isi(id, nilai) {
  const el = document.getElementById(id);
  if (el) el.textContent = nilai;
}
function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}
function badge(status) {
  const jenis = { Lunas: "success", Menunggu: "warning", "Belum bayar": "danger" };
  return buat("span", "badge text-bg-" + (jenis[status] || "secondary"), status);
}
// Bonus: tema Bootstrap 5.3, tersimpan pada browser jika tersedia.
function initTema() {
  const tombol = document.getElementById("toggle-tema");
  if (!tombol) return;
  let tema = "light";
  try {
    if (localStorage.getItem(KUNCI_TEMA) === "dark") tema = "dark";
  } catch (error) {
    // Mode terang tetap bisa digunakan bila penyimpanan ditolak.
  }
  function terapkan() {
    document.documentElement.setAttribute("data-bs-theme", tema);
    tombol.setAttribute("aria-pressed", String(tema === "dark"));
  }
  terapkan();
  tombol.addEventListener("click", () => {
    tema = tema === "dark" ? "light" : "dark";
    terapkan();
    try { localStorage.setItem(KUNCI_TEMA, tema); } catch (error) {
      // Tema tetap berubah untuk halaman ini.
    }
  });
}

// Bonus: grafik SVG asli, tanpa library grafik. Teks di luar SVG adalah alternatifnya.
function grafikBatang(target, judul, data, maksimum, id) {
  const NS = "http://www.w3.org/2000/svg";
  const buatSvg = (tag, atribut, teks) => {
    const elemen = document.createElementNS(NS, tag);
    Object.entries(atribut).forEach(([k, v]) => elemen.setAttribute(k, v));
    if (teks !== undefined) elemen.textContent = teks;
    return elemen;
  };
  const tinggi = data.length * 43 + 10;
  const svg = buatSvg("svg", {
    viewBox: "0 0 360 " + tinggi, role: "img",
    "aria-labelledby": id + "-judul " + id + "-deskripsi",
    class: "grafik-svg"
  });
  svg.append(
    buatSvg("title", { id: id + "-judul" }, judul),
    buatSvg("desc", { id: id + "-deskripsi" },
      data.map(item => item.label + ": " + item.nilai).join(", "))
  );
  data.forEach((item, i) => {
    const y = 8 + i * 43;
    const lebar = maksimum ? Math.round(206 * item.nilai / maksimum) : 0;
    svg.append(
      buatSvg("text", { x: 0, y: y + 17, class: "chart-label" }, item.label),
      buatSvg("rect", { x: 112, y, width: 206, height: 25, rx: 3, class: "chart-track" }),
      buatSvg("rect", { x: 112, y, width: lebar, height: 25, rx: 3, class: "chart-bar " + item.kelas }),
      buatSvg("text", { x: 357, y: y + 17, "text-anchor": "end", class: "chart-value" }, String(item.nilai))
    );
  });
  target.replaceChildren(svg);
}

function perbaruiNotif() {
  isi("notif", daftar.filter(item => item.status !== "Lunas").length);
}
function tampilRingkasan() {
  const denah = document.getElementById("denah");
  if (!denah) return;
  isi("total-kamar", kamarMaster.length);
  isi("terisi", daftar.length);
  isi("kosong", kamarMaster.length - daftar.length);
  isi("belum", daftar.filter(item => item.status !== "Lunas").length);
  denah.replaceChildren();
  kamarMaster.forEach(kamar => {
    const terisi = daftar.some(p => p.kamar === kamar.nomor);
    const kolom = buat("div", "col");
    const slot = buat("div", "room-slot" + (terisi ? "" : " empty"));
    slot.append(buat("strong", "", kamar.nomor), buat("small", "", kamar.tipe), buat("small", "", terisi ? "Terisi" : "Kosong"));
    kolom.append(slot);
    denah.append(kolom);
  });
  const tagihan = document.getElementById("tagihan");
  tagihan.replaceChildren();
  const belum = daftar.filter(p => p.status !== "Lunas");
  belum.forEach(p => {
    const li = buat("li", "list-group-item d-flex justify-content-between gap-2 align-items-center px-0");
    const teks = buat("span", "", p.nama + " · " + p.kamar);
    li.append(teks, badge(p.status));
    tagihan.append(li);
  });
  if (!belum.length) tagihan.append(buat("li", "list-group-item px-0", "Semua pembayaran sudah lunas."));
  const persen = Math.round(daftar.length / kamarMaster.length * 100);
  isi("persen", persen + "%");
  grafikBatang(document.getElementById("grafik-hunian"), "Keterisian kamar", [
    { label: "Terisi", nilai: daftar.length, kelas: "chart-green" },
    { label: "Kosong", nilai: kamarMaster.length - daftar.length, kelas: "chart-muted" }
  ], kamarMaster.length, "hunian");
  isi("ringkasan-hunian", daftar.length + " kamar terisi, " +
    (kamarMaster.length - daftar.length) + " kamar kosong dari " + kamarMaster.length + " kamar.");
}
function tampilLaporan() {
  const tbody = document.getElementById("rekap-tipe");
  if (!tbody) return;
  const total = daftar.reduce((n,p) => n + harga[tipeKamar(p.kamar)], 0);
  const lunas = daftar.filter(p => p.status === "Lunas").reduce((n,p) => n + harga[tipeKamar(p.kamar)], 0);
  isi("total-tagihan", rupiah(total));
  isi("lunas-rp", rupiah(lunas));
  isi("tunggakan-rp", rupiah(total-lunas));
  Object.keys(harga).forEach(tipe => {
    const kapasitas = kamarMaster.filter(k => k.tipe === tipe).length;
    const terisi = daftar.filter(p => tipeKamar(p.kamar) === tipe).length;
    const tr = buat("tr");
    const th = buat("th", "", tipe);
    th.scope = "row";
    tr.append(th);
    [kapasitas, terisi, kapasitas-terisi, rupiah(terisi*harga[tipe])].forEach(v => tr.append(buat("td","",v)));
    tbody.append(tr);
  });
  const kategori = [
    { label: "Lunas", kelas: "chart-green" },
    { label: "Menunggu", kelas: "chart-yellow" },
    { label: "Belum bayar", kelas: "chart-red" }
  ].map(item => ({ ...item, nilai: daftar.filter(p => p.status === item.label).length }));
  grafikBatang(document.getElementById("grafik-status"), "Status pembayaran sewa",
    kategori, daftar.length, "pembayaran");
  isi("ringkasan-status", kategori.map(item => item.label + ": " + item.nilai + " orang").join(" · ") + ".");
}
function validasiNama(nama) {
  return /^[A-Za-zÀ-ÖØ-öø-ÿ'’ .-]{2,60}$/.test(nama.trim());
}
function tanggalMasukValid(tanggal) {
  // Input type=date mengirim YYYY-MM-DD. Validasi format dan tanggal kalender.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return false;
  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  const dipilih = new Date(tahun, bulan - 1, hari);
  // Tolak tanggal yang tidak nyata, misalnya 31 Februari.
  if (dipilih.getFullYear() !== tahun || dipilih.getMonth() !== bulan - 1 || dipilih.getDate() !== hari) return false;
  const now = new Date();
  const hariIni = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return dipilih <= hariIni;
}
function initData() {
  const tbody = document.getElementById("tabel-penghuni");
  if (!tbody) return;
  const cari = document.getElementById("cari");
  const status = document.getElementById("filter-status");
  const tipe = document.getElementById("filter-tipe");
  // Bonus: tombol header bisa dipakai dengan klik, Enter, atau Space.
  let kolomSort = "kamar";
  let arahSort = 1;
  const tombolSort = document.querySelectorAll(".sort-button");

  function nilaiKolom(p, kolom) {
    if (kolom === "tarif") return harga[tipeKamar(p.kamar)];
    if (kolom === "tipe") return tipeKamar(p.kamar);
    return p[kolom];
  }

  tombolSort.forEach(tombol => {
    tombol.addEventListener("click", () => {
      const baru = tombol.dataset.sort;
      arahSort = kolomSort === baru ? -arahSort : 1;
      kolomSort = baru;
      render();
    });
  });

  function render() {
    const q = cari.value.trim().toLowerCase();
    const cocok = daftar.filter(p =>
      (p.nama + " " + p.kamar).toLowerCase().includes(q) &&
      (!status.value || p.status === status.value) &&
      (!tipe.value || tipeKamar(p.kamar) === tipe.value)
    );
    cocok.sort((a, b) => {
      const x = nilaiKolom(a, kolomSort);
      const y = nilaiKolom(b, kolomSort);
      const hasil = typeof x === "number" ? x - y :
        String(x).localeCompare(String(y), "id", { numeric: true });
      return hasil * arahSort;
    });
    tombolSort.forEach(tombol => {
      const aktif = tombol.dataset.sort === kolomSort;
      const header = tombol.closest("th");
      if (aktif) header.setAttribute("aria-sort", arahSort === 1 ? "ascending" : "descending");
      else header.removeAttribute("aria-sort");
      tombol.querySelector(".sort-indicator").textContent = aktif ? (arahSort === 1 ? "↑" : "↓") : "↕";
    });
    tbody.replaceChildren();
    cocok.forEach(p => {
      const tr = buat("tr");
      const th = buat("th","",p.kamar);
      th.scope = "row";
      tr.append(th);
      [p.nama,tipeKamar(p.kamar),p.tanggal,rupiah(harga[tipeKamar(p.kamar)])].forEach(v=>tr.append(buat("td","",v)));
      const st = buat("td");
      st.append(badge(p.status));
      tr.append(st);
      const aksi = buat("td");
      [["Ubah","#modalEdit","btn-outline-primary"],["Hapus","#modalHapus","btn-outline-danger"]].forEach(([teks,target,kelas])=>{
        const btn = buat("button","btn btn-sm me-1 " + kelas,teks);
        btn.type = "button";
        btn.dataset.bsToggle = "modal";
        btn.dataset.bsTarget = target;
        btn.dataset.kamar = p.kamar;
        btn.setAttribute("aria-label",teks + " " + p.nama);
        aksi.append(btn);
      });
      tr.append(aksi);
      tbody.append(tr);
    });
    if (!cocok.length) {
      const tr = buat("tr");
      const td = buat("td","text-center text-secondary py-4","Tidak ada data yang cocok.");
      td.colSpan = 7;
      tr.append(td);
      tbody.append(tr);
    }
    const kolomAktif = Array.from(tombolSort).find(t => t.dataset.sort === kolomSort);
    const labelSort = kolomAktif ? kolomAktif.firstChild.textContent.trim() : kolomSort;
    isi("jumlah-hasil", cocok.length + " dari " + daftar.length + " penghuni ditampilkan · Urutan " +
      labelSort + (arahSort === 1 ? " naik" : " turun"));
    perbaruiNotif();
  }
  cari.addEventListener("input",render);
  status.addEventListener("change",render);
  tipe.addEventListener("change",render);
  const resetFilter = document.getElementById("reset-filter");
  if (resetFilter) resetFilter.addEventListener("click", () => {
    cari.value = "";
    status.value = "";
    tipe.value = "";
    render();
    resetFilter.focus();
  });
  function toast(teks) {
    isi("toast-pesan",teks);
    bootstrap.Toast.getOrCreateInstance(document.getElementById("toast-data")).show();
  }
  function alertForm(kind,teks) {
    const el = document.getElementById("alert-"+kind);
    el.textContent = teks;
    el.classList.toggle("d-none",!teks);
  }
  function pilihanKamar(select, lama) {
    select.replaceChildren();
    const awal = buat("option","","Pilih kamar kosong");
    awal.value="";
    select.append(awal);
    kamarMaster.filter(k => k.nomor === lama || !daftar.some(p => p.kamar === k.nomor)).forEach(k=>{
      const option = buat("option","",k.nomor + " · " + k.tipe + " · " + rupiah(harga[k.tipe]));
      option.value=k.nomor;
      select.append(option);
    });
  }
  let kamarEdit = "";
  let kamarHapus = "";
  const tambah = document.getElementById("modalTambah");
  const edit = document.getElementById("modalEdit");
  const hapus = document.getElementById("modalHapus");
  const formTambah = document.getElementById("form-tambah");
  const formEdit = document.getElementById("form-edit");
  const now = new Date();
  const maxTanggal = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
  formTambah.tanggal.max = maxTanggal;
  formEdit.tanggal.max = maxTanggal;
  tambah.addEventListener("show.bs.modal",()=>{
    formTambah.reset();
    pilihanKamar(formTambah.kamar,"");
    alertForm("tambah","");
  });
  edit.addEventListener("show.bs.modal",event=>{
    // relatedTarget adalah tombol yang memicu pembukaan modal.
    kamarEdit = event.relatedTarget?.dataset.kamar || "";
    const p = daftar.find(item => item.kamar === kamarEdit);
    if (!p) return;
    pilihanKamar(formEdit.kamar,kamarEdit);
    formEdit.nama.value=p.nama;
    formEdit.kamar.value=p.kamar;
    formEdit.tanggal.value=p.tanggal;
    formEdit.status.value=p.status;
    alertForm("edit","");
  });
  hapus.addEventListener("show.bs.modal",event=>{
    kamarHapus = event.relatedTarget?.dataset.kamar || "";
    const p = daftar.find(item => item.kamar === kamarHapus);
    isi("nama-hapus",p ? p.nama + " (" + p.kamar + ")" : "");
  });
  function prosesSimpan(event,kind,modal,lama) {
    event.preventDefault();
    const form = event.target;
    const nomor = form.kamar.value;
    const nama = form.nama.value.trim();
    if (!validasiNama(nama)) {
      alertForm(kind,"Nama wajib diisi, 2–60 karakter, dan hanya boleh berisi huruf, spasi, titik, apostrof, atau tanda hubung.");
      form.nama.focus();
      return;
    }
    if (!form.checkValidity() || !tanggalMasukValid(form.tanggal.value) || !form.status.value) {
      alertForm(kind,"Periksa tanggal masuk (tidak boleh di masa depan), kamar, dan status sewa.");
      return;
    }
    if (!kamarMaster.some(k=>k.nomor===nomor) || daftar.some(p=>p.kamar===nomor && p.kamar!==lama)) {
      alertForm(kind,"Nomor kamar tidak tersedia atau sudah terisi.");
      return;
    }
    const baru = { kamar: nomor, nama, tanggal: form.tanggal.value, status: form.status.value };
    if (kind === "edit") {
      const index = daftar.findIndex(p=>p.kamar===lama);
      if (index < 0) { alertForm(kind,"Data tidak ditemukan."); return; }
      daftar[index] = baru;
    } else { daftar.push(baru); }
    const tersimpan = simpanData();
    render();
    bootstrap.Modal.getOrCreateInstance(modal).hide();
    toast(tersimpan ? "Data penghuni disimpan." : "Data berubah, tetapi penyimpanan lokal tidak tersedia.");
  }
  formTambah.addEventListener("submit",e=>prosesSimpan(e,"tambah",tambah,""));
  formEdit.addEventListener("submit",e=>prosesSimpan(e,"edit",edit,kamarEdit));
  document.getElementById("konfirmasi-hapus").addEventListener("click",()=>{
    if (!kamarHapus || !daftar.some(p => p.kamar === kamarHapus)) {
      bootstrap.Modal.getOrCreateInstance(hapus).hide();
      toast("Data penghuni tidak ditemukan atau sudah dihapus.");
      return;
    }
    daftar = daftar.filter(p=>p.kamar!==kamarHapus);
    const tersimpan = simpanData();
    render();
    bootstrap.Modal.getOrCreateInstance(hapus).hide();
    toast(tersimpan ? "Data penghuni dihapus." : "Data dihapus sementara, penyimpanan tidak tersedia.");
  });
  document.getElementById("konfirmasi-reset").addEventListener("click",()=>{
    daftar = dataBaru();
    const tersimpan = simpanData();
    cari.value = status.value = tipe.value = "";
    kolomSort = "kamar";
    arahSort = 1;
    render();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("modalReset")).hide();
    toast(tersimpan ? "Data demo dikembalikan." : "Data demo direset sementara; penyimpanan browser tidak tersedia.");
  });
  render();
}
document.addEventListener("DOMContentLoaded",()=>{
  initTema();
  perbaruiNotif();
  tampilRingkasan();
  initData();
  tampilLaporan();
});
