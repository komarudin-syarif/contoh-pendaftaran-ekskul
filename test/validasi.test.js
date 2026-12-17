const test = require("node:test");
const assert = require("node:assert/strict");
const { periksa } = require("../lib/validasi");
const { buatServer } = require("../server");

const BENAR = { panggilan: "Raka", kelas: "xi tkj 2", posisi: "Pivot", hari: ["Senin", "Jumat"], turnamen: "belum" };

test("isian benar lolos dan kelas dirapikan", () => {
  const { data, galat } = periksa(BENAR);
  assert.deepEqual(galat, {});
  assert.equal(data.kelas, "XI TKJ 2");
});

test("kelas tanpa pola tingkat-jurusan-rombel ditolak", () => {
  for (const kelas of ["11 TKJ 2", "XI-TKJ-2", "XI TKJ", "XIII TKJ 1"]) {
    const { galat } = periksa({ ...BENAR, kelas });
    assert.match(galat.kelas, /XI TKJ 2/, kelas);
  }
});

test("isian kosong menghasilkan pesan untuk setiap isian", () => {
  const { galat } = periksa({});
  assert.deepEqual(Object.keys(galat).sort(), ["hari", "kelas", "panggilan", "posisi", "turnamen"]);
});

test("nilai di luar pilihan ditolak walau browser dilewati", () => {
  const { galat } = periksa({ ...BENAR, posisi: "Striker", hari: ["Minggu"] });
  assert.ok(galat.posisi);
  assert.ok(galat.hari);
});

test("server membalas 422 dengan pesan dan 200 untuk isian benar", async () => {
  const server = buatServer().listen(0);
  const { port } = server.address();
  try {
    const salah = await fetch(`http://localhost:${port}/daftar`, {
      method: "POST",
      body: new URLSearchParams({ panggilan: "R", kelas: "11 TKJ" }),
    });
    assert.equal(salah.status, 422);
    assert.match(await salah.text(), /Tulis kelas seperti contoh/);

    const badan = new URLSearchParams({ panggilan: "Raka", kelas: "XI TKJ 2", posisi: "Pivot", turnamen: "ya" });
    badan.append("hari", "Rabu");
    const benar = await fetch(`http://localhost:${port}/daftar`, { method: "POST", body: badan });
    assert.equal(benar.status, 200);
    assert.match(await benar.text(), /Pendaftaran diterima/);
  } finally {
    server.close();
  }
});
