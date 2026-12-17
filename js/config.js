/* ==========================================================
   config.js  —  SEMUA ISI WEBSITE DIEDIT DI SINI ✨
   Ganti teks, nama, foto, dan kenangan sesuai kisah kalian.
   Tidak perlu menyentuh file lain.
   ========================================================== */

window.SURPRISE_CONFIG = {

  /* ---------- Identitas ---------- */
  recipientName: "Navisha Kirana Azzahra",          // nama / panggilan dia (dipakai di judul & surat)
  senderName: "Aku",                // namamu / panggilanmu (tanda tangan di surat)
  birthdayDate: "17 Desember",      // tampil kecil di halaman pembuka (kosongkan "" jika tidak mau)

  /* ---------- Musik ----------
     Taruh lagu favoritmu di assets/music/ lalu ubah nama file di bawah.
     Format yang didukung: .mp3, .ogg, .wav, .m4a                         */
  music: {
    src: "assets/music/song.mp3",
    title: "Ini Abadi",          // teks kecil di samping tombol musik
    volume: 0.7                     // 0.0 – 1.0
  },

  /* ---------- Galeri ----------
     Taruh fotomu di assets/photos/ lalu ganti nama file di bawah.
     Tambah / hapus baris sesuka hati. `caption` tampil di polaroid & pop-up. */
  photos: [
    { src: "assets/photos/photo1.jpeg", caption: "Satu senyum, sejuta alasan bahagia" },
    { src: "assets/photos/photo2.jpeg", caption: "Senyummu favoritku" },
    { src: "assets/photos/photo3.jpeg", caption: "Tawamu selalu bikin hari jadi cerah" },
    { src: "assets/photos/photo4.jpeg", caption: "Tenang dan hangat, itu kamu" },
    { src: "assets/photos/photo5.jpeg", caption: "Kamu yang selalu penuh semangat" },
    { src: "assets/photos/photo6.jpeg", caption: "Kamu selalu bersinar" },
    { src: "assets/photos/photo7.jpeg", caption: "Momen indah yang tak tergantikan" },
    { src: "assets/photos/photo8.jpeg", caption: "Cantik apa adanya" }
  ],

  /* ---------- Ucapan (efek mengetik) ----------
     Setiap item = 1 paragraf. Boleh pakai {nama} untuk nama penerima. */
  letter: {
    title: "Untukmu, {nama}",
    paragraphs: [
      "Hai, {nama}. Selamat ulang tahun ya. Hari ini aku cuma ingin kamu tahu satu hal: aku bersyukur banget kamu lahir ke dunia ini.",
      "Terima kasih sudah jadi orang yang sabar, waktu aku lagi ngeselin, yang selalu dengerin ceritaku walau sudah diulang berkali-kali, dan yang bikin hari-hari biasa terasa spesial.",
      "Aku nggak minta banyak buat umur barumu. Semoga kamu sehat, bahagia, dan dikelilingi orang-orang yang sayang sama kamu. Semoga semua mimpimu pelan-pelan jadi kenyataan, dan kalau capek, ingat ya, kamu selalu boleh pulang ke aku.",
      "Apa pun yang terjadi nanti, aku mau tetap jadi orang yang duduk di sebelahmu. Aku sayang kamu, hari ini dan seterusnya."
    ],
    signature: "Dengan sepenuh hati,"
  },

  /* ---------- Penutup ---------- */
  closing: {
    message: "Terima kasih sudah jadi bagian paling indah dalam hidupku. Semoga tahun ini penuh cerita manis, dan semoga aku masih jadi salah satu alasanmu tersenyum. Aku sayang kamu, selalu."
  }
};
