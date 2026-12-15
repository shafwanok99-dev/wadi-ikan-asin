// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
  hamburger.addEventListener("click", function () {
    menu.classList.toggle("tampil");
  });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total + ongkir (hanya di pesan.html) =====
const form = document.getElementById("formPesan");

if (form) {
  const produk = document.getElementById("produk");
  const jumlah = document.getElementById("jumlah");
  const subtotalEl = document.getElementById("subtotal");
  const ongkirEl = document.getElementById("ongkir");
  const total = document.getElementById("total");
  const ringkasan = document.getElementById("ringkasan");

  const ONGKIR = 10000;
  const BATAS_GRATIS = 100000;

  function hitungTotal() {
    const harga = parseInt(produk.value) || 0;
    const qty = parseInt(jumlah.value) || 0;
    const subtotal = harga * qty;
    const ongkir = (subtotal > 0 && subtotal < BATAS_GRATIS) ? ONGKIR : 0;
    const totalBayar = subtotal + ongkir;

    subtotalEl.textContent = formatRupiah(subtotal);
    ongkirEl.textContent = (subtotal > 0 && ongkir === 0) ? "Gratis" : formatRupiah(ongkir);
    total.textContent = formatRupiah(totalBayar);

    return { subtotal: subtotal, ongkir: ongkir, total: totalBayar };
  }

  produk.addEventListener("change", hitungTotal);
  jumlah.addEventListener("input", hitungTotal);

  // Tombol Ulangi: angka kembali ke Rp0, ringkasan disembunyikan
  form.addEventListener("reset", function () {
    setTimeout(hitungTotal, 0);
    ringkasan.style.display = "none";
  });

  // ===== 4. Validasi & ringkasan pesanan =====
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const wa = document.getElementById("wa").value.trim();
    const nilaiTanggal = document.getElementById("tanggal").value;
    const error = document.getElementById("pesanError");

    if (nama.length < 3) {
      error.textContent = "Nama minimal 3 huruf.";
      return;
    }
    if (!/^08[0-9]{8,11}$/.test(wa)) {
      error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
      return;
    }
    if (produk.value === "") {
      error.textContent = "Pilih produk terlebih dahulu.";
      return;
    }
    if (!(parseInt(jumlah.value) >= 1)) {
      error.textContent = "Jumlah minimal 1.";
      return;
    }

    // Latihan 4.3: tanggal antar minimal besok
    const dipilih = new Date(nilaiTanggal + "T00:00:00");
    const besok = new Date();
    besok.setHours(0, 0, 0, 0);
    besok.setDate(besok.getDate() + 1);

    if (nilaiTanggal === "" || dipilih < besok) {
      error.textContent = "Tanggal antar minimal besok.";
      return;
    }
    error.textContent = "";

    const namaProduk = produk.options[produk.selectedIndex].text.split(" - ")[0];
    const qty = parseInt(jumlah.value);
    const hitung = hitungTotal();
    const tanggal = nilaiTanggal.split("-").reverse().join("-");
    const bayar = document.querySelector('input[name="bayar"]:checked').value === "cod"
      ? "Bayar di tempat (COD)"
      : "Transfer bank";
    const teksOngkir = hitung.ongkir === 0 ? "Gratis" : formatRupiah(hitung.ongkir);

    const teksWa =
      "Halo Wadi & Ikan Asin Nagara, saya mau pesan:\n\n" +
      "Nama: " + nama + "\n" +
      "No. WhatsApp: " + wa + "\n" +
      "Alamat: " + document.getElementById("alamat").value.trim() + "\n\n" +
      "Produk: " + namaProduk + " x " + qty + "\n" +
      "Subtotal: " + formatRupiah(hitung.subtotal) + "\n" +
      "Ongkir: " + teksOngkir + "\n" +
      "Total: " + formatRupiah(hitung.total) + "\n" +
      "Tanggal antar: " + tanggal + "\n" +
      "Pembayaran: " + bayar;

    const linkWa = "https://wa.me/6281257073794?text=" + encodeURIComponent(teksWa);

    ringkasan.innerHTML =
      "<h3>Terima kasih, " + nama + "!</h3>" +
      "<p>Pesanan: " + qty + " x " + namaProduk + "</p>" +
      "<p>Subtotal: " + formatRupiah(hitung.subtotal) + "<br>" +
      "Ongkir: " + teksOngkir + "</p>" +
      "<p>Total bayar: <strong>" + formatRupiah(hitung.total) + "</strong></p>" +
      "<p>Tanggal antar: " + tanggal + "</p>" +
      '<a class="tombol" href="' + linkWa + '" target="_blank" rel="noopener noreferrer">Kirim ke WhatsApp</a>';
    ringkasan.style.display = "block";
    ringkasan.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

// ===== 5. Formulir Kritik & Saran (hanya di kontak.html) =====
const formKontak = document.getElementById("formKontak");

if (formKontak) {
  const hasil = document.getElementById("ringkasanKontak");

  formKontak.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pilihan = document.getElementById("kategori");
    const kategori = pilihan.options[pilihan.selectedIndex].text;
    const nilai = document.querySelector('input[name="nilai"]:checked').value;
    const saran = document.getElementById("saran").value.trim();

    const teksWa =
      "Halo Wadi & Ikan Asin Nagara, saya mau memberi kritik dan saran:\n\n" +
      "Nama: " + nama + "\n" +
      "Email: " + email + "\n" +
      "Kategori: " + kategori + "\n" +
      "Penilaian: " + nilai + "/5\n" +
      "Saran: " + saran;

    const linkWa = "https://wa.me/6281257073794?text=" + encodeURIComponent(teksWa);

    hasil.innerHTML =
      "<h3>Terima kasih, " + nama + "!</h3>" +
      "<p>Kritik dan saranmu sudah kami catat (penilaian " + nilai + "/5).</p>" +
      "<p>Klik tombol di bawah untuk mengirimkannya ke WhatsApp toko.</p>" +
      '<a class="tombol" href="' + linkWa + '" target="_blank" rel="noopener noreferrer">Kirim ke WhatsApp</a>';
    hasil.style.display = "block";
    hasil.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  formKontak.addEventListener("reset", function () {
    hasil.style.display = "none";
  });
}

// ===== 6. Tombol "Ke Atas" (semua halaman) =====
const tombolAtas = document.createElement("button");
tombolAtas.type = "button";
tombolAtas.className = "ke-atas";
tombolAtas.textContent = "\u2191 Ke Atas";
document.body.appendChild(tombolAtas);

window.addEventListener("scroll", function () {
  tombolAtas.classList.toggle("terlihat", window.scrollY > 300);
});

tombolAtas.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});