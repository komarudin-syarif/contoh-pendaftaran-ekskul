// Merakit HTML halaman. Struktur memakai elemen semantik: header, nav, main, form, fieldset, footer.

const { POSISI, HARI } = require("./validasi");

function aman(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function kerangka(judul, isi) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${aman(judul)} · Ekskul Futsal</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="kepala">
    <p class="merek">Ekskul Futsal</p>
    <nav aria-label="Menu utama">
      <ul>
        <li><a href="/">Pendaftaran</a></li>
        <li><a href="/#jadwal">Jadwal latihan</a></li>
      </ul>
    </nav>
  </header>
  <main>
${isi}
  </main>
  <footer class="kaki">
    <p>Proyek contoh untuk latihan. Data yang diisi tidak disimpan.</p>
  </footer>
</body>
</html>`;
}

function pesan(galat, kunci) {
  return galat[kunci]
    ? `<p class="galat" id="galat-${kunci}" role="alert">${aman(galat[kunci])}</p>`
    : "";
}

function terhubung(galat, kunci) {
  return galat[kunci] ? ` aria-invalid="true" aria-describedby="galat-${kunci}"` : "";
}

function formulir(data = {}, galat = {}) {
  const hari = data.hari || [];
  const jumlah = Object.keys(galat).length;
  const ringkas = jumlah
    ? `<div class="ringkasan" role="alert"><h2>Ada ${jumlah} isian yang perlu diperbaiki</h2><p>Lihat pesan merah di bawah setiap isian.</p></div>`
    : "";
  return kerangka("Pendaftaran", `    <h1>Daftar Ekskul Futsal</h1>
    <p class="pengantar">Isi formulir ini sekali saja. Panitia akan mengumumkan pembagian tim di grup kelas.</p>
    ${ringkas}
    <div class="tata">
      <form method="post" action="/daftar" novalidate>
        <div class="kolom">
          <div class="isian">
            <label for="panggilan">Nama panggilan</label>
            <input id="panggilan" name="panggilan" type="text" autocomplete="nickname" maxlength="30"
                   value="${aman(data.panggilan)}"${terhubung(galat, "panggilan")}>
            ${pesan(galat, "panggilan")}
          </div>
          <div class="isian">
            <label for="kelas">Kelas</label>
            <input id="kelas" name="kelas" type="text" inputmode="text" autocapitalize="characters"
                   placeholder="XI TKJ 2" value="${aman(data.kelas)}"${terhubung(galat, "kelas")}>
            <p class="bantuan">Tingkat, jurusan, dan nomor rombel. Contoh: XI TKJ 2.</p>
            ${pesan(galat, "kelas")}
          </div>
        </div>
        <div class="isian">
          <label for="posisi">Posisi favorit</label>
          <select id="posisi" name="posisi"${terhubung(galat, "posisi")}>
            <option value="">Pilih posisi</option>
            ${POSISI.map((p) => `<option${data.posisi === p ? " selected" : ""}>${aman(p)}</option>`).join("\n            ")}
          </select>
          ${pesan(galat, "posisi")}
        </div>
        <fieldset class="isian"${terhubung(galat, "hari")}>
          <legend>Hari latihan yang bisa kamu ikuti</legend>
          ${HARI.map((h) => `<label class="pilihan"><input type="checkbox" name="hari" value="${h}"${hari.includes(h) ? " checked" : ""}> ${h}</label>`).join("\n          ")}
          ${pesan(galat, "hari")}
        </fieldset>
        <fieldset class="isian"${terhubung(galat, "turnamen")}>
          <legend>Pernah ikut turnamen futsal?</legend>
          <label class="pilihan"><input type="radio" name="turnamen" value="ya"${data.turnamen === "ya" ? " checked" : ""}> Ya</label>
          <label class="pilihan"><input type="radio" name="turnamen" value="belum"${data.turnamen === "belum" ? " checked" : ""}> Belum</label>
          ${pesan(galat, "turnamen")}
        </fieldset>
        <button type="submit">Kirim pendaftaran</button>
      </form>
      <aside id="jadwal" class="jadwal" aria-labelledby="judul-jadwal">
        <h2 id="judul-jadwal">Jadwal latihan</h2>
        <ul>
          <li><strong>Senin</strong> 15.30–17.00, lapangan belakang</li>
          <li><strong>Rabu</strong> 15.30–17.00, lapangan belakang</li>
          <li><strong>Jumat</strong> 14.00–15.30, aula</li>
        </ul>
      </aside>
    </div>`);
}

function berhasil(data) {
  return kerangka("Terdaftar", `    <h1>Pendaftaran diterima</h1>
    <p class="pengantar">Terima kasih, ${aman(data.panggilan)} (${aman(data.kelas)}). Posisi favoritmu: ${aman(data.posisi)}.</p>
    <p>Hari latihan: ${data.hari.map(aman).join(", ")}.</p>
    <p><a href="/">Kembali ke formulir</a></p>`);
}

module.exports = { formulir, berhasil, aman };
