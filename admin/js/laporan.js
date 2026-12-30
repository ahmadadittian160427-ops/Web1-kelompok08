document.addEventListener("DOMContentLoaded", () => {
  const tombol = document.getElementById("unduh-laporan");

  tombol.addEventListener("click", () => {
    const baris = document.querySelectorAll("#rekap-tipe tr");

    if (!baris.length) {
      alert("Data laporan belum tersedia.");
      return;
    }

    let csv = "Tipe;Total;Terisi;Kosong;Tagihan (Rp)\r\n";

    baris.forEach((item) => {
      const kolom = Array.from(item.cells).map((sel) => sel.textContent.trim());

      kolom[4] = kolom[4].replace(/\D/g, "");

      csv += kolom.join(";") + "\r\n";
    });

    const file = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = "laporan-kos-borneo.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
});
