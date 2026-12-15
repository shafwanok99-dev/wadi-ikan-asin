const daftar = document.querySelectorAll(
  ".hero h1, .hero p, .hero .tombol, .judul-bagian, .kartu, .kartu-tim, " +
  ".visi-misi, .teks-tentang, .tentang-banner, .tabel-produk, .form-pesan, .keunggulan li"
);

const pengamat = new IntersectionObserver(function (entri) {
  entri.forEach(function (e) {
    // masuk layar: tampil; keluar layar: reset supaya animasi mengulang
    e.target.classList.toggle("tampil", e.isIntersecting);
  });
}, { threshold: 0.1 });

daftar.forEach(function (el) {
  el.classList.add("reveal");
  pengamat.observe(el);
});