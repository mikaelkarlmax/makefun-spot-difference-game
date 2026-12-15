// KEBUN KEMBAR — konfigurasi bersama: ukuran panggung, panel, skor, warna.
window.KK = window.KK || {};
KK.W = 1220;
KK.H = 668;
KK.PANEL_Y = 100;
KK.PANEL_W = 580;
KK.PANEL_H = 502;
KK.PANEL_X = [16, 624];
KK.COLS = 6;
KK.ROWS = 5;
KK.DIFF_RADIUS = 46;
KK.SCORE_FOUND = 100;
KK.SCORE_WRONG = -25;
KK.SCORE_HINT = -50;
KK.HINTS_PER_SCENE = 3;
KK.STREAK_BONUS = 15;
KK.FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
KK.INK = '#2d2118';
KK.PAPER = '#fff6e3';
KK.GOLD = '#f5b301';
KK.RED = '#d64541';
KK.GREEN = '#2e8b57';

// Posisi objek ke-i di dalam panel (koordinat lokal panel, 0..580 x 0..502).
// Kisi 6x5 dengan goyangan tetap supaya terasa digambar tangan, bukan tabel.
KK.JITTER = [
  [0, 0], [9, -6], [-8, 5], [6, 8], [-10, -4], [4, -9],
  [-6, 7], [10, 2], [-4, -8], [8, 6], [-9, 0], [5, -5],
  [7, -7], [-7, 9], [3, 4], [-5, -9], [10, 7], [-3, 1],
  [-9, -3], [6, 9], [0, -7], [9, 4], [-8, -6], [4, 8],
  [5, 3], [-6, -8], [8, -2], [-4, 6], [7, -9], [-10, 4],
];
KK.posOf = function (i) {
  const col = i % KK.COLS;
  const row = Math.floor(i / KK.COLS);
  const j = KK.JITTER[i % KK.JITTER.length];
  return { x: 54 + col * 95 + j[0], y: 60 + row * 94 + j[1] };
};
KK.fmtTime = function (sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + String(s).padStart(2, '0');
};
KK.clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
