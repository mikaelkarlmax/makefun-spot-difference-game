// 60 perbedaan adil sebagai data: 6 scene x tepat 10.
// Tipe: warna | hilang | tambah | ukuran | rotasi | teks | geser.
// Klik di panel mana pun dalam radius perbedaan = ketemu.
window.KK = window.KK || {};

// [indeksObjek, tipe, detail, label]  — atau {tambah, x, y, warna, label}
KK.DIFF_SPECS = [
  // 1 Rumah Kaca
  [[2, 'warna', '#e4572e', 'Kupu-kupu berubah warna'],
   [7, 'hilang', null, 'Bunga hilang'],
   [10, 'ukuran', 1.5, 'Pot membesar'],
   [14, 'rotasi', 40, 'Kupu-kupu miring'],
   [4, 'teks', ['7', '9'], 'Angka jendela berubah'],
   [17, 'geser', [30, 0], 'Penyiram bergeser'],
   { tambah: 'butterfly', x: 102, y: 108, warna: '#e88ca0', label: 'Kupu-kupu tambahan' },
   [21, 'warna', '#4a90d9', 'Matahari berubah warna'],
   [25, 'hilang', null, 'Bunga kedua hilang'],
   [28, 'ukuran', 0.58, 'Daun mengecil']],
  // 2 Bengkel Kayu
  [[1, 'rotasi', -42, 'Palu berputar'],
   [6, 'warna', '#2471a3', 'Kotak berubah warna'],
   [11, 'hilang', null, 'Gergaji hilang'],
   [15, 'ukuran', 1.5, 'Lampu membesar'],
   [3, 'teks', ['12', '15'], 'Angka papan berubah'],
   [19, 'geser', [-30, 6], 'Kursi bergeser'],
   { tambah: 'gear', x: 487, y: 108, warna: '#c0392b', label: 'Roda gigi tambahan' },
   [22, 'warna', '#229954', 'Kunci inggris berubah warna'],
   [26, 'hilang', null, 'Lampu hilang'],
   [29, 'rotasi', 38, 'Kursi miring']],
  // 3 Dapur Warung
  [[0, 'teks', ['5', '8'], 'Harga menu berubah'],
   [5, 'warna', '#4a90d9', 'Kue berubah warna'],
   [9, 'hilang', null, 'Botol bumbu hilang'],
   [13, 'ukuran', 1.45, 'Apel membesar'],
   [16, 'rotasi', 44, 'Panci miring'],
   [20, 'geser', [30, -6], 'Botol bergeser'],
   { tambah: 'mug', x: 102, y: 296, warna: '#2e8b57', label: 'Cangkir tambahan' },
   [23, 'warna', '#8e6cc8', 'Apel berubah warna'],
   [27, 'hilang', null, 'Botol kedua hilang'],
   [14, 'teks', ['3', '6'], 'Angka menu berubah']],
  // 4 Perpustakaan Kecil
  [[0, 'teks', ['4', '7'], 'Jam menunjukkan angka lain'],
   [4, 'warna', '#e4572e', 'Globe berubah warna'],
   [8, 'hilang', null, 'Buku hilang'],
   [12, 'ukuran', 1.5, 'Permata membesar'],
   [16, 'rotasi', -40, 'Lilin miring'],
   [21, 'geser', [30, 0], 'Buku bergeser'],
   { tambah: 'star', x: 487, y: 296, warna: '#f2a03d', label: 'Bintang tambahan' },
   [24, 'warna', '#229954', 'Kunci berubah warna'],
   [27, 'hilang', null, 'Buku kedua hilang'],
   [29, 'ukuran', 0.58, 'Jam mengecil']],
  // 5 Stasiun Kecil
  [[0, 'teks', ['9', '6'], 'Papan jadwal berubah'],
   [6, 'warna', '#229954', 'Koper berubah warna'],
   [10, 'hilang', null, 'Layang-layang hilang'],
   [15, 'ukuran', 1.45, 'Kereta membesar'],
   [19, 'rotasi', 42, 'Layang-layang miring'],
   [22, 'geser', [-30, 0], 'Kereta bergeser'],
   { tambah: 'ball', x: 102, y: 484 - 94, warna: '#d64541', label: 'Bola tambahan' },
   [25, 'warna', '#8e6cc8', 'Bola berubah warna'],
   [27, 'hilang', null, 'Lampu hilang'],
   [14, 'teks', ['2', '5'], 'Nomor peron berubah']],
  // 6 Taman Atap
  [[1, 'warna', '#2e8b57', 'Baju berubah warna'],
   [9, 'hilang', null, 'Kucing hilang'],
   [13, 'ukuran', 1.5, 'Bunga membesar'],
   [15, 'rotasi', -38, 'Pot miring'],
   [3, 'teks', ['8', '3'], 'Angka baju berubah'],
   [20, 'geser', [30, 6], 'Pot bergeser'],
   { tambah: 'cat', x: 487, y: 484 - 94, warna: '#5d4037', label: 'Kucing tambahan' },
   [23, 'warna', '#e4572e', 'Kucing berubah warna'],
   [26, 'hilang', null, 'Kucing kedua hilang'],
   [28, 'rotasi', 40, 'Baju miring']],
];

KK.buildDiffs = function (sceneIdx) {
  return KK.DIFF_SPECS[sceneIdx].map(function (spec, n) {
    if (!Array.isArray(spec)) {
      return {
        id: sceneIdx + '-' + n, type: 'tambah', x: spec.x, y: spec.y,
        radius: KK.DIFF_RADIUS, label: spec.label,
        addKind: spec.tambah, addColor: spec.warna, obj: -1, detail: null,
      };
    }
    const p = KK.posOf(spec[0]);
    let x = p.x, y = p.y;
    if (spec[1] === 'geser') { x += spec[2][0] / 2; y += spec[2][1] / 2; }
    return {
      id: sceneIdx + '-' + n, type: spec[1], x: x, y: y,
      radius: spec[1] === 'geser' ? 52 : KK.DIFF_RADIUS,
      label: spec[3], obj: spec[0], detail: spec[2],
    };
  });
};
KK.ALL_DIFFS = KK.SCENES.map(function (_, i) { return KK.buildDiffs(i); });
