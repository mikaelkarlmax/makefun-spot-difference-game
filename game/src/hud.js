// HUD besar + layar peta / selesai scene / tamat. Semua digambar di canvas
// supaya terbaca jelas di screenshot dan tanpa aset luar.
window.KK = window.KK || {};

function pill(c, x, y, w, h, fill, stroke) {
  KK.rr(c, x, y, w, h, h / 2);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.lineWidth = 3; c.strokeStyle = stroke; c.stroke(); }
}
function text(c, s, x, y, size, color, align, weight) {
  c.fillStyle = color;
  c.font = (weight || 'bold') + ' ' + size + 'px ' + KK.FONT;
  c.textAlign = align || 'center'; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
KK.text = text;

KK.drawHud = function (c, g) {
  const scene = KK.SCENES[g.scene];
  // bilah atas
  KK.rr(c, 16, 12, KK.W - 32, 76, 18);
  c.fillStyle = '#2d2118'; c.fill();
  text(c, 'KEBUN KEMBAR', 36, 38, 30, '#ffd166', 'left');
  text(c, 'Cari 10 bedanya di tiap scene', 36, 68, 16, '#f3e2c7', 'left', 'normal');
  text(c, (g.scene + 1) + '/6 · ' + scene.name, 430, 50, 27, '#ffffff');
  const left = 10 - g.found.size;
  pill(c, 618, 24, 196, 52, '#f5b301');
  text(c, 'TERSISA ' + left + '/10', 716, 51, 27, '#2d2118');
  pill(c, 828, 24, 150, 52, '#fff6e3');
  text(c, 'SKOR ' + g.score, 903, 51, 22, '#2d2118');
  pill(c, 990, 24, 100, 52, '#fff6e3');
  text(c, KK.fmtTime(g.elapsed), 1040, 51, 23, '#2d2118');
  pill(c, 1102, 24, 102, 52, g.streak >= 3 ? '#ff8c42' : '#fff6e3');
  text(c, 'STREAK ' + g.streak, 1153, 51, 18, '#2d2118');
  // label panel
  text(c, 'ASLI', KK.PANEL_X[0] + 52, KK.PANEL_Y + 24, 17, 'rgba(45,33,24,0.75)');
  text(c, 'KEMBARANNYA', KK.PANEL_X[1] + 92, KK.PANEL_Y + 24, 17, 'rgba(45,33,24,0.75)');
  // petunjuk bawah
  text(c, 'Klik benda yang beda di panel mana pun · Lensa (M) zoom 2x · Panah + Enter = bidik keyboard · H hint · N berikut · P jeda · R ulang',
    KK.W / 2, KK.H - 26, 17, '#5b4632');
  if (g.message && g.now < g.messageUntil) {
    pill(c, KK.W / 2 - 260, KK.PANEL_Y + KK.PANEL_H - 58, 520, 44, 'rgba(45,33,24,0.92)');
    text(c, g.message, KK.W / 2, KK.PANEL_Y + KK.PANEL_H - 35, 21, '#ffd166');
  }
};

// Marker emas + centang untuk perbedaan ketemu, di KEDUA panel.
KK.drawMarkers = function (c, g) {
  const diffs = KK.ALL_DIFFS[g.scene];
  diffs.forEach(function (d) {
    if (!g.found.has(d.id)) return;
    KK.PANEL_X.forEach(function (ox) {
      const x = ox + d.x, y = KK.PANEL_Y + d.y;
      c.beginPath(); c.arc(x, y, 40, 0, 7);
      c.lineWidth = 6; c.strokeStyle = KK.GOLD; c.stroke();
      c.beginPath(); c.arc(x, y, 46, 0, 7);
      c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,0.85)'; c.stroke();
      circBadge(c, x + 34, y - 34);
    });
  });
  // tanda X klik salah, sesaat
  g.wrongs = g.wrongs.filter(function (w) { return g.now - w.at < 700; });
  g.wrongs.forEach(function (w) {
    const x = KK.PANEL_X[w.panel] + w.x, y = KK.PANEL_Y + w.y;
    c.strokeStyle = KK.RED; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 16, y - 16); c.lineTo(x + 16, y + 16);
    c.moveTo(x + 16, y - 16); c.lineTo(x - 16, y + 16);
    c.stroke();
  });
  // lingkaran hint berkedip
  if (g.hintDiff && g.now < g.hintUntil) {
    const blink = Math.floor(g.now / 220) % 2 === 0;
    KK.PANEL_X.forEach(function (ox) {
      c.beginPath(); c.arc(ox + g.hintDiff.x, KK.PANEL_Y + g.hintDiff.y, 52, 0, 7);
      c.lineWidth = 6; c.strokeStyle = blink ? '#ff8c42' : '#ffffff';
      c.setLineDash([12, 9]); c.stroke(); c.setLineDash([]);
    });
  }
};
function circBadge(c, x, y) {
  KK.circ(c, x, y, 15, KK.GREEN);
  c.lineWidth = 3; c.strokeStyle = '#ffffff'; c.stroke();
  c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x - 2, y + 6); c.lineTo(x + 8, y - 6); c.stroke();
}

// Kursor bidik keyboard.
KK.drawCursor = function (c, g) {
  if (!g.cursorOn) return;
  const x = KK.PANEL_X[g.cursor.panel] + g.cursor.x;
  const y = KK.PANEL_Y + g.cursor.y;
  c.strokeStyle = '#d64541'; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke();
  c.beginPath();
  c.moveTo(x - 42, y); c.lineTo(x - 18, y); c.moveTo(x + 18, y); c.lineTo(x + 42, y);
  c.moveTo(x, y - 42); c.lineTo(x, y - 18); c.moveTo(x, y + 18); c.lineTo(x, y + 42);
  c.stroke();
  KK.circ(c, x, y, 4, '#d64541');
};

// Lensa magnifier 2x mengikuti kursor, tampil di kedua panel sekaligus.
KK.drawMagnifier = function (c, g) {
  if (!g.lensOn || !g.lens) return;
  KK.PANEL_X.forEach(function (ox) {
    const cx = ox + g.lens.x, cy = KK.PANEL_Y + g.lens.y;
    c.save();
    c.beginPath(); c.arc(cx, cy, 104, 0, 7); c.clip();
    c.fillStyle = '#ffffff'; c.fillRect(cx - 104, cy - 104, 208, 208);
    // gambar ulang panel pada zoom 2x terpusat di titik lensa
    c.translate(cx, cy); c.scale(2, 2); c.translate(-g.lens.x, -g.lens.y);
    KK.drawPanelInner(c, g.scene, ox === KK.PANEL_X[0] ? 0 : 1);
    c.restore();
    c.beginPath(); c.arc(cx, cy, 104, 0, 7);
    c.lineWidth = 8; c.strokeStyle = '#2d2118'; c.stroke();
    c.beginPath(); c.arc(cx, cy, 96, 0, 7);
    c.lineWidth = 3; c.strokeStyle = KK.GOLD; c.stroke();
    // gagang
    c.strokeStyle = '#2d2118'; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx + 74, cy + 74); c.lineTo(cx + 112, cy + 112); c.stroke();
    pill(c, cx - 42, cy - 132, 84, 32, '#2d2118');
    text(c, 'LENSA 2x', cx, cy - 115, 16, '#ffd166');
  });
};

function stars(c, x, y, n, size) {
  for (let i = 0; i < 3; i++) {
    c.save(); c.translate(x + (i - 1) * (size * 2.4), y);
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5;
      const r = k % 2 ? size * 0.45 : size;
      if (k === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath();
    c.fillStyle = i < n ? KK.GOLD : 'rgba(45,33,24,0.18)';
    c.fill(); c.restore();
  }
}
KK.stars = stars;

// Peta pilihan 6 scene + bintang progres. Mengembalikan rect kartu.
KK.drawMap = function (c, g) {
  KK.rr(c, 16, 12, KK.W - 32, 76, 18); c.fillStyle = '#2d2118'; c.fill();
  text(c, 'KEBUN KEMBAR — Peta Scene', 36, 50, 30, '#ffd166', 'left');
  pill(c, 980, 24, 224, 52, '#f5b301');
  text(c, 'SKOR TOTAL ' + g.score, 1092, 51, 22, '#2d2118');
  const rects = [];
  KK.SCENES.forEach(function (scene, i) {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 36 + col * 392, y = 116 + row * 252, w = 368, h = 228;
    rects.push({ x: x, y: y, w: w, h: h, scene: i });
    KK.rr(c, x, y, w, h, 18); c.fillStyle = '#fffdf4'; c.fill();
    c.lineWidth = 4; c.strokeStyle = scene.accent; c.stroke();
    // pratinjau mini panel kiri
    c.save();
    KK.rr(c, x + 14, y + 14, w - 28, 118, 12); c.clip();
    const s = (w - 28) / KK.PANEL_W;
    c.translate(x + 14, y + 14 - 150 * s); c.scale(s, s);
    KK.drawPanelInner(c, i, 0);
    c.restore();
    text(c, (i + 1) + '. ' + scene.name, x + w / 2, y + 156, 25, KK.INK);
    text(c, scene.sub + ' · 10 perbedaan', x + w / 2, y + 182, 16, '#7a5c3e', 'center', 'normal');
    const done = g.results[i];
    if (done) stars(c, x + w / 2, y + 208, done.stars, 13);
    else text(c, 'belum dimainkan — klik untuk mulai', x + w / 2, y + 208, 15, '#a98a68', 'center', 'normal');
  });
  text(c, 'Klik kartu scene untuk bermain · Selesaikan 6/6 scene (60 perbedaan) untuk gelar Mata Elang Kebun',
    KK.W / 2, KK.H - 26, 17, '#5b4632');
  return rects;
};

KK.drawSceneDone = function (c, g) {
  const scene = KK.SCENES[g.scene];
  const r = g.results[g.scene] || { stars: 1, time: g.elapsed, wrong: g.wrongCount, hints: g.hintsUsed };
  KK.rr(c, 16, 12, KK.W - 32, 76, 18); c.fillStyle = '#2d2118'; c.fill();
  text(c, 'KEBUN KEMBAR', 36, 50, 30, '#ffd166', 'left');
  pill(c, 880, 24, 324, 52, '#f5b301');
  text(c, 'SKOR ' + g.score, 1042, 51, 24, '#2d2118');
  KK.rr(c, 310, 140, 600, 400, 24); c.fillStyle = '#fffdf4'; c.fill();
  c.lineWidth = 5; c.strokeStyle = scene.accent; c.stroke();
  text(c, 'Scene Selesai!', KK.W / 2, 196, 44, KK.INK);
  text(c, scene.name + ' — 10/10 perbedaan ketemu', KK.W / 2, 240, 23, scene.accent);
  stars(c, KK.W / 2, 296, r.stars, 26);
  text(c, 'Waktu ' + KK.fmtTime(r.time) + '   ·   Salah klik ' + r.wrong + '   ·   Hint dipakai ' + r.hints,
    KK.W / 2, 356, 22, '#5b4632');
  text(c, 'Bonus selesai scene sudah masuk skor.', KK.W / 2, 392, 18, '#7a5c3e', 'center', 'normal');
  pill(c, KK.W / 2 - 190, 428, 380, 62, scene.accent);
  text(c, g.scene < 5 ? 'Scene Berikutnya  (N)' : 'Lihat Hasil Akhir  (N)', KK.W / 2, 460, 24, '#ffffff');
  text(c, 'Atau tekan M untuk peta scene', KK.W / 2, 516, 17, '#7a5c3e', 'center', 'normal');
};

KK.drawFinish = function (c, g) {
  KK.rr(c, 16, 12, KK.W - 32, 76, 18); c.fillStyle = '#2d2118'; c.fill();
  text(c, 'KEBUN KEMBAR', 36, 50, 30, '#ffd166', 'left');
  pill(c, 880, 24, 324, 52, '#f5b301');
  text(c, 'SKOR AKHIR ' + g.score, 1042, 51, 24, '#2d2118');
  // confetti prosedural tetap (deterministik)
  const cols = ['#e4572e', '#f5b301', '#2e8b57', '#4a90d9', '#e88ca0'];
  for (let i = 0; i < 90; i++) {
    const x = (i * 137) % KK.W, y = 110 + ((i * 89) % 470);
    c.save(); c.translate(x, y); c.rotate(i * 0.7);
    c.fillStyle = cols[i % cols.length];
    c.fillRect(-7, -3, 14, 6); c.restore();
  }
  KK.rr(c, 260, 128, 700, 424, 24); c.fillStyle = 'rgba(255,253,244,0.97)'; c.fill();
  c.lineWidth = 5; c.strokeStyle = KK.GOLD; c.stroke();
  text(c, 'TAMAT 6/6 SCENE!', KK.W / 2, 186, 46, KK.INK);
  text(c, '60/60 perbedaan adil ketemu semua', KK.W / 2, 230, 24, '#b3541e');
  const totalStars = g.results.reduce(function (s, r) { return s + (r ? r.stars : 0); }, 0);
  stars(c, KK.W / 2, 282, Math.max(1, Math.round(totalStars / 6)), 24);
  text(c, 'Total bintang ' + totalStars + '/18   ·   Skor akhir ' + g.score, KK.W / 2, 332, 24, '#5b4632');
  const title = g.score >= 6500 ? 'Gelar: MATA ELANG KEBUN' :
    g.score >= 5200 ? 'Gelar: Pemburu Beda Ulung' : 'Gelar: Penjelajah Kebun Kembar';
  pill(c, KK.W / 2 - 270, 362, 540, 56, '#2d2118');
  text(c, title, KK.W / 2, 391, 26, '#ffd166');
  KK.SCENES.forEach(function (scene, i) {
    const r = g.results[i];
    text(c, scene.name + ' ' + (r ? '★'.repeat(r.stars) : '—'),
      392 + (i % 3) * 218, 456 + Math.floor(i / 3) * 34, 16, '#5b4632');
  });
  text(c, 'Tekan R untuk main lagi dari awal · M untuk peta scene', KK.W / 2, 528, 17, '#7a5c3e', 'center', 'normal');
};

KK.drawPause = function (c) {
  c.fillStyle = 'rgba(45,33,24,0.72)';
  c.fillRect(0, 0, KK.W, KK.H);
  text(c, 'JEDA', KK.W / 2, KK.H / 2 - 30, 64, '#ffd166');
  text(c, 'Tekan P untuk lanjut bermain', KK.W / 2, KK.H / 2 + 30, 24, '#ffffff');
};
