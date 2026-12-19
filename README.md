# Pendaftaran Ekskul Futsal

Halaman pendaftaran untuk panitia ekskul futsal. Panitia memakainya untuk menerima pendaftaran tanpa formulir
kertas. Isinya formulir berlabel dengan validasi di server, dan tampilannya menyesuaikan layar HP maupun laptop.

> **Contoh TIRUAN** dari Edusoft untuk latihan membuat bukti karya, bukan karya siswa. Formulir tidak meminta data
> pribadi (tanpa nama lengkap, nomor HP, email, atau alamat). Isian **tidak disimpan**: server hanya memeriksa lalu
> menampilkan hasilnya.

## Teknologi

- **Node.js 18+**, modul bawaan `http` saja, tanpa dependensi.
- **HTML semantik**: `header`, `nav`, `main`, `form`, `fieldset`, `aside`, `footer`.
- **CSS mobile-first**: satu media query `min-width: 768px`.
- **Tes**: `node --test` (pengujian bawaan Node.js).

## Struktur folder

```text
contoh-pendaftaran-ekskul/
├── server.js              # server HTTP: GET / (formulir), POST /daftar (periksa isian)
├── lib/
│   ├── validasi.js        # aturan validasi tiap isian (di server)
│   └── halaman.js         # HTML halaman + pesan galat per isian
├── public/
│   └── style.css          # tata letak mobile-first
├── test/
│   └── validasi.test.js   # tes isian benar, salah, dan balasan server
└── docs/tangkapan/        # tangkapan layar untuk README ini
```

## Tangkapan layar

**Laptop (1280 px):** formulir dan jadwal latihan berdampingan.

<img src="docs/tangkapan/formulir-laptop.png" width="640" alt="Formulir dan jadwal berdampingan di laptop">

**HP (390 px):** satu kolom. Isian Kelas ditulis `11 TKJ`, dan pesan merah muncul tepat di bawah isian itu.

<img src="docs/tangkapan/formulir-hp.png" width="170" alt="Formulir pendaftaran di layar HP, satu kolom"> <img src="docs/tangkapan/pesan-galat-hp.png" width="170" alt="Pesan merah di bawah isian Kelas yang ditulis 11 TKJ">

## Demo

- **Video demo (2 menit):** https://youtu.be/5J0EKaheMzE. Isinya formulir dicoba di HP dan laptop, lalu isian yang
  salah diperbaiki.
- **Coba sendiri:** jalankan di komputermu (lihat bagian berikut). Belum ada demo daring.
- **Akun DEMO:** tidak diperlukan karena aplikasi ini tanpa login.

> Bila aplikasimu punya login, tulis **akun uji yang kamu buat sendiri** khusus untuk pemeriksa, misalnya
> `demo@contoh.test` / `demo-ekskul-2026`. **Jangan pernah** menulis kata sandi asli, token, atau isi berkas `.env`.

## Cara menjalankan

1. Pasang **Node.js 18** atau lebih baru.
2. Unduh proyek:
   ```bash
   git clone https://github.com/komarudin-syarif/contoh-pendaftaran-ekskul.git
   cd contoh-pendaftaran-ekskul
   ```
3. Jalankan server:
   ```bash
   npm start
   ```
4. Buka `http://localhost:3000`. Coba isi Kelas dengan `11 TKJ`, lalu `XI TKJ 2`.
5. Jalankan tes:
   ```bash
   npm test
   ```

## Keputusan teknis

**Tata letak.**
- Layar sempit: formulir dan jadwal bertumpuk satu kolom, tombol selebar layar, dan setiap isian setinggi minimal 44 px.
- Mulai lebar 768 px: formulir dan jadwal berdampingan.
- Dicek dengan mode perangkat di alat pengembang browser pada lebar 375 px dan 1280 px.

**Validasi.**
- Formulir memakai `novalidate`, jadi semua pesan galat datang dari server dengan kalimat yang sama di semua browser.
- Kelas wajib berpola `tingkat jurusan rombel` (contoh `XI TKJ 2`) karena panitia membagi tim per kelas.
- Pesan galat terhubung ke isiannya lewat `aria-describedby`, dan isian yang sudah benar tidak hilang.

## Pembuat

**Tim Contoh Edusoft** (tokoh fiktif "Raka, XI TKJ 2, magang Edusoft 2026"). Contoh TIRUAN untuk kursus Standar Karya.

## Lisensi

MIT. Boleh dipakai dan diubah untuk belajar.
