# Contoh: Pendaftaran Ekskul Futsal

Proyek contoh kecil dari Edusoft untuk latihan membuat bukti karya. Isinya satu halaman pendaftaran ekskul futsal:
formulir berlabel, validasi di server, dan tata letak yang menyesuaikan layar HP dan laptop.

Ini **contoh TIRUAN**, bukan karya siswa. Formulir tidak meminta data pribadi (tanpa nama lengkap, nomor HP, email,
atau alamat), dan isian **tidak disimpan**: server hanya memeriksa lalu menampilkan hasilnya.

## Menjalankan

Butuh Node.js 18 atau lebih baru. Tidak ada dependensi yang perlu dipasang.

```bash
npm start      # buka http://localhost:3000
npm test       # menjalankan tes validasi dan server
```

## Isi proyek

| Berkas | Isi |
|---|---|
| `server.js` | Server HTTP: `GET /` menampilkan formulir, `POST /daftar` memeriksa isian |
| `lib/validasi.js` | Aturan validasi setiap isian (dijalankan di server) |
| `lib/halaman.js` | HTML halaman dengan elemen semantik: `header`, `nav`, `main`, `form`, `fieldset`, `aside`, `footer` |
| `public/style.css` | Tata letak mobile-first; media query `min-width: 768px` menambah kolom |
| `test/validasi.test.js` | Tes isian benar, salah, dan balasan server |

## Keputusan teknis

**Tata letak.** Aturan dasar ditulis untuk layar sempit: formulir dan jadwal bertumpuk satu kolom, tombol selebar
layar, dan setiap isian setinggi minimal 44 px agar mudah disentuh. Mulai lebar 768 px, formulir dan jadwal
berdampingan dan "Nama panggilan" + "Kelas" berbagi satu baris. Dicek dengan mode perangkat di alat pengembang
browser pada lebar 375 px dan 1280 px, serta dengan menarik lebar jendela melewati 768 px.

**Formulir.** Formulir memakai `novalidate` supaya semua pesan galat datang dari server dengan kalimat yang sama di
semua browser; validasi browser bisa dilewati, jadi server tetap memeriksa. Kelas wajib berpola
`tingkat jurusan rombel` (contoh `XI TKJ 2`) karena panitia membagi tim per kelas. Pesan galat muncul di bawah isian
yang salah, terhubung lewat `aria-describedby`, dan isian yang sudah benar tidak hilang. Dicek dengan tes otomatis
(`npm test`) dan dengan mengisi `11 TKJ`, `XI-TKJ-2`, lalu `XI TKJ 2`.

## Lisensi

MIT. Boleh dipakai dan diubah untuk belajar.
