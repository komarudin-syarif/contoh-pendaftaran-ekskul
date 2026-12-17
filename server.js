// Server kecil tanpa dependensi: GET / menampilkan formulir, POST /daftar memeriksa isian di server.
// Isian TIDAK disimpan ke berkas atau basis data; server hanya menampilkan hasil pemeriksaan.

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { periksa } = require("./lib/validasi");
const { formulir, berhasil } = require("./lib/halaman");

const PORT = Number(process.env.PORT) || 3000;
const BATAS_BADAN = 10 * 1024;

function kirim(res, status, isi, jenis = "text/html; charset=utf-8") {
  res.writeHead(status, { "Content-Type": jenis });
  res.end(isi);
}

function bacaBadan(req) {
  return new Promise((selesai, gagal) => {
    let badan = "";
    req.on("data", (potong) => {
      badan += potong;
      if (badan.length > BATAS_BADAN) {
        gagal(new Error("terlalu besar"));
        req.destroy();
      }
    });
    req.on("end", () => selesai(badan));
    req.on("error", gagal);
  });
}

function urai(badan) {
  const hasil = {};
  for (const [k, v] of new URLSearchParams(badan)) {
    if (k in hasil) hasil[k] = [].concat(hasil[k], v);
    else hasil[k] = v;
  }
  return hasil;
}

function buatServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/") return kirim(res, 200, formulir());
    if (req.method === "GET" && url.pathname === "/style.css") {
      const css = fs.readFileSync(path.join(__dirname, "public", "style.css"));
      return kirim(res, 200, css, "text/css; charset=utf-8");
    }
    if (req.method === "POST" && url.pathname === "/daftar") {
      let isian;
      try {
        isian = urai(await bacaBadan(req));
      } catch {
        return kirim(res, 413, "Isian terlalu besar.", "text/plain; charset=utf-8");
      }
      const { data, galat } = periksa(isian);
      if (Object.keys(galat).length) return kirim(res, 422, formulir(data, galat));
      return kirim(res, 200, berhasil(data));
    }
    return kirim(res, 404, "Halaman tidak ditemukan.", "text/plain; charset=utf-8");
  });
}

if (require.main === module) {
  buatServer().listen(PORT, () => console.log(`Buka http://localhost:${PORT}`));
}

module.exports = { buatServer };
