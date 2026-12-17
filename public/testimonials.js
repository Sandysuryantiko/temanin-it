// Testimoni dan hasil servis pelanggan.
//
// SAAT INI berisi 2 CONTOH (bertanda "demo: true", muncul dengan label "Contoh tampilan")
// supaya Anda bisa melihat bentuk kartunya. Sebelum situs online:
//   1. Ganti isi array di bawah dengan testimoni ASLI dan seizin pelanggan.
//   2. Hapus gambar contoh-sebelum.svg dan contoh-sesudah.svg di public/img/testimoni/.
//   3. Jika belum punya testimoni asli, kosongkan array menjadi:  window.TESTIMONIALS = [];
//      (situs akan menampilkan ajakan "jadi pelanggan pertama").
//
// Foto taruh di folder public/img/testimoni/
// (disarankan lebar maks 1200px, format .webp atau .jpg, di bawah 200 KB per foto).
//
// Format satu testimoni:
//   name     nama pelanggan (boleh nama depan + inisial, contoh "Budi S.")
//   role     opsional, contoh "Karyawan swasta"
//   service  opsional, label kecil di atas kartu
//   problem  opsional, detail masalah
//   text     hasil / isi testimoni
//   photos   opsional, 0 sampai beberapa foto: { src, label, alt }

window.TESTIMONIALS = [
  {
    demo: true,
    name: "Kak Lasni",
    role: "Karyawan swasta",
    service: "Servis laptop",
    problem: "Laptop lupa kata sandi, lalu hanya bisa menyala jika di cas.",
    text: "Hasilnya laptop kembali bisa di buka dan baterai normal setelah di lakukan pergantian baterai.",
    photos: [
      {
        src: "img/testimoni/Ganti baterai (1).jpg",
        label: "Sebelum",
        alt: "Contoh foto sebelum servis",
      },
      {
        src: "img/testimoni/Hasil ganti baterai.jpeg",
        label: "Sesudah",
        alt: "Contoh foto sesudah servis",
      },
    ],
  },
  {
    demo: true,
    name: "Bapak Turyanto (Ketua RT 01 Sindang Panon Regency)",
    role: "Pengurus RT",
    service: "Sistem pencatatan kas RT berbasis Web",
    problem:
      "Pencatatan kas masih manual, arus kas tidak transparan, dan banyaj warga bertanya-tanya.",
    text: "Dengan sistem pencatatan kas yang baru, arus kas kini transparan dan mudah diakses oleh semua pihak.",
    photos: [
      {
        src: "img/testimoni/kasbefore.jpg",
        label: "Sebelum",
        alt: "Contoh foto sebelum servis",
      },
      {
        src: "img/testimoni/kasafter.PNG",
        label: "Sesudah",
        alt: "Contoh foto sesudah servis",
      },
    ],
  },
  {
    demo: true,
    name: "Bapak Deny GA Perusahaan",
    role: "General Affair",
    service: "Pergantian hardisk NVR CCTV",
    problem:
      "Hardisk NVR CCTV rusak, Badsector di Hardisk Sentinel, dan perlu diganti.",
    text: "Dengan pergantian hardisk NVR CCTV yang baru, sistem kini kembali berfungsi normal.",
    photos: [
      {
        src: "img/testimoni/Beforecctv.jpg",
        label: "Sebelum",
        alt: "Contoh foto sebelum servis",
      },
      {
        src: "img/testimoni/Aftercctv.jpg",
        label: "Sesudah",
        alt: "Contoh foto sesudah servis",
      },
    ],
  },
];
