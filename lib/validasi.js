// Aturan validasi formulir pendaftaran ekskul futsal.
// Dijalankan di server: validasi di browser bisa dilewati, jadi server tetap memeriksa setiap isian.

const POSISI = ["Kiper", "Anchor", "Flank", "Pivot", "Belum tahu"];
const HARI = ["Senin", "Rabu", "Jumat"];
const POLA_KELAS = /^(X|XI|XII) [A-Z]{2,4} [1-9]$/;

function teks(v) {
  return typeof v === "string" ? v.trim() : "";
}

function daftar(v) {
  if (Array.isArray(v)) return v.map(teks).filter(Boolean);
  const t = teks(v);
  return t ? [t] : [];
}

/**
 * Memeriksa isian formulir.
 * @param {Record<string, string | string[]>} isian data dari formulir
 * @returns {{ data: object, galat: Record<string, string> }}
 */
function periksa(isian) {
  const data = {
    panggilan: teks(isian.panggilan),
    kelas: teks(isian.kelas).toUpperCase().replace(/\s+/g, " "),
    posisi: teks(isian.posisi),
    hari: daftar(isian.hari),
    turnamen: teks(isian.turnamen),
  };
  const galat = {};

  if (data.panggilan.length < 2 || data.panggilan.length > 30) {
    galat.panggilan = "Nama panggilan diisi 2 sampai 30 huruf.";
  } else if (!/^[A-Za-z' ]+$/.test(data.panggilan)) {
    galat.panggilan = "Nama panggilan hanya boleh huruf, spasi, dan tanda petik.";
  }

  if (!data.kelas) {
    galat.kelas = "Kelas wajib diisi.";
  } else if (!POLA_KELAS.test(data.kelas)) {
    galat.kelas = "Tulis kelas seperti contoh: XI TKJ 2 (tingkat, jurusan, nomor rombel).";
  }

  if (!POSISI.includes(data.posisi)) {
    galat.posisi = "Pilih satu posisi dari daftar. Kalau ragu, pilih \"Belum tahu\".";
  }

  if (data.hari.length === 0) {
    galat.hari = "Centang minimal satu hari latihan yang bisa kamu ikuti.";
  } else if (data.hari.some((h) => !HARI.includes(h))) {
    galat.hari = "Hari latihan hanya Senin, Rabu, atau Jumat.";
  }

  if (data.turnamen !== "ya" && data.turnamen !== "belum") {
    galat.turnamen = "Pilih ya atau belum.";
  }

  return { data, galat };
}

module.exports = { periksa, POSISI, HARI, POLA_KELAS };
