// KEBUN KEMBAR: Cari Bedanya — mesin permainan.
// 6 scene x 10 perbedaan adil = 60. Klik panel mana pun dalam radius = ketemu.
window.KK = window.KK || {};

KK.game = {
  screen: 'play', // play | map | done | finish
  scene: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  elapsed: 0,
  totalTime: 0,
  wrongCount: 0,
  hintsLeft: KK.HINTS_PER_SCENE,
  hintsUsed: 0,
  wrongs: [],
  hintDiff: null,
  hintUntil: 0,
  message: '',
  messageUntil: 0,
  paused: false,
  lensOn: false,
  lens: null,
  cursorOn: false,
  cursor: { panel: 1, x: 290, y: 251 },
  results: [null, null, null, null, null, null],
  mapRects: [],
  now: 0,
  shakeUntil: 0,
  startedAt: performance.now(),
  lastTick: performance.now(),
};
const G = KK.game;

KK.say = function (msg, ms) {
  G.message = msg;
  G.messageUntil = G.now + (ms || 2600);
};

KK.startScene = function (idx, keepScore) {
  G.scene = KK.clamp(idx, 0, 5);
  G.screen = 'play';
  G.found = new Set();
  G.elapsed = 0;
  G.wrongCount = 0;
  G.hintsLeft = KK.HINTS_PER_SCENE;
  G.hintsUsed = 0;
  G.streak = 0;
  G.wrongs = [];
  G.hintDiff = null;
  G.paused = false;
  if (!keepScore) { /* skor total jalan terus antar-scene */ }
  KK.say('Scene ' + (G.scene + 1) + ': ' + KK.SCENES[G.scene].name + ' — temukan 10 bedanya!');
  KK.updateButtons();
};

KK.resetAll = function () {
  G.score = 0;
  G.totalTime = 0;
  G.bestStreak = 0;
  G.results = [null, null, null, null, null, null];
  KK.startScene(0);
};

KK.starsFor = function () {
  if (G.elapsed <= 150 && G.wrongCount <= 2 && G.hintsUsed === 0) return 3;
  if (G.elapsed <= 300 && G.wrongCount <= 6) return 2;
  return 1;
};

KK.finishScene = function () {
  const bonus = Math.max(0, 300 - Math.floor(G.elapsed)) + G.hintsLeft * 25;
  G.score += bonus;
  G.totalTime += G.elapsed;
  G.results[G.scene] = {
    stars: KK.starsFor(), time: Math.floor(G.elapsed),
    wrong: G.wrongCount, hints: G.hintsUsed,
  };
  KK.sfx('done');
  const allDone = G.results.every(function (r) { return r !== null; });
  G.screen = allDone ? 'finish' : 'done';
  KK.updateButtons();
};

// Inti permainan: tandai titik (panel, x, y lokal panel).
KK.markAt = function (panel, x, y) {
  if (G.screen !== 'play' || G.paused) return 'abaikan';
  const diffs = KK.ALL_DIFFS[G.scene];
  let hit = null;
  diffs.forEach(function (d) {
    if (G.found.has(d.id)) return;
    const dx = x - d.x, dy = y - d.y;
    if (dx * dx + dy * dy <= d.radius * d.radius) hit = d;
  });
  if (hit) {
    G.found.add(hit.id);
    G.streak += 1;
    G.bestStreak = Math.max(G.bestStreak, G.streak);
    let gain = KK.SCORE_FOUND;
    if (G.streak >= 3) gain += (G.streak - 2) * KK.STREAK_BONUS;
    G.score += gain;
    if (G.hintDiff && G.hintDiff.id === hit.id) G.hintDiff = null;
    KK.sfx('found');
    KK.say('Ketemu! ' + hit.label + '  (+' + gain + ')' +
      (G.streak >= 3 ? '  Streak ' + G.streak + '!' : ''));
    if (G.found.size >= 10) KK.finishScene();
    KK.updateButtons();
    return 'ketemu';
  }
  // klik salah: guncang, -25, tanda X sesaat, streak putus
  G.score = Math.max(0, G.score + KK.SCORE_WRONG);
  G.streak = 0;
  G.wrongCount += 1;
  G.wrongs.push({ panel: panel, x: x, y: y, at: G.now });
  G.shakeUntil = G.now + 320;
  KK.sfx('wrong');
  KK.say('Bukan di situ. ' + KK.SCORE_WRONG + ' poin.');
  KK.updateButtons();
  return 'salah';
};

KK.useHint = function () {
  if (G.screen !== 'play' || G.paused) return false;
  if (G.hintsLeft <= 0) { KK.say('Hint habis untuk scene ini.'); return false; }
  const remaining = KK.ALL_DIFFS[G.scene].filter(function (d) { return !G.found.has(d.id); });
  if (!remaining.length) return false;
  G.hintDiff = remaining[0];
  G.hintUntil = G.now + 3200;
  G.hintsLeft -= 1;
  G.hintsUsed += 1;
  G.score = Math.max(0, G.score + KK.SCORE_HINT);
  KK.sfx('hint');
  KK.say('Hint: lingkaran oranye berkedip (' + KK.SCORE_HINT + ' poin). Sisa hint ' + G.hintsLeft + '.');
  KK.updateButtons();
  return true;
};

KK.nextScene = function () {
  if (G.screen === 'done' || G.screen === 'finish') {
    const next = G.results.findIndex(function (r) { return r === null; });
    if (next >= 0) { KK.startScene(next); return; }
    G.screen = 'finish'; KK.updateButtons(); return;
  }
  KK.startScene((G.scene + 1) % 6);
};

KK.toggleLens = function () {
  G.lensOn = !G.lensOn;
  if (G.lensOn && !G.lens) G.lens = { x: G.cursor.x, y: G.cursor.y };
  KK.say(G.lensOn ? 'Lensa 2x aktif — gerakkan kursor di panel mana pun.' : 'Lensa mati.');
  KK.updateButtons();
};

KK.updateButtons = function () {
  const hint = document.getElementById('btn-hint');
  if (hint) hint.textContent = 'Hint (' + G.hintsLeft + 'x, -50)';
  const lens = document.getElementById('btn-lens');
  if (lens) lens.textContent = G.lensOn ? 'Lensa 2x: HIDUP' : 'Lensa 2x (M)';
  const snd = document.getElementById('btn-sound');
  if (snd) snd.textContent = KK.audio.muted ? 'Suara: Mati' : 'Suara: Hidup';
};

KK.draw = function () {
  const canvas = document.getElementById('game');
  const c = canvas.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, KK.H);
  g.addColorStop(0, '#fdf3d8'); g.addColorStop(1, '#f3dfba');
  c.fillStyle = g; c.fillRect(0, 0, KK.W, KK.H);
  if (G.screen === 'map') { G.mapRects = KK.drawMap(c, G); return; }
  if (G.screen === 'done') { KK.drawSceneDone(c, G); return; }
  if (G.screen === 'finish') { KK.drawFinish(c, G); return; }
  c.save();
  if (G.now < G.shakeUntil) {
    const t = (G.shakeUntil - G.now) / 320;
    c.translate(Math.sin(G.now / 18) * 7 * t, 0);
  }
  KK.drawPanel(c, G.scene, 0, KK.PANEL_X[0], KK.PANEL_Y);
  KK.drawPanel(c, G.scene, 1, KK.PANEL_X[1], KK.PANEL_Y);
  KK.drawMarkers(c, G);
  KK.drawMagnifier(c, G);
  KK.drawCursor(c, G);
  c.restore();
  KK.drawHud(c, G);
  if (G.paused) KK.drawPause(c);
};

KK.loop = function (t) {
  G.now = t;
  const dt = Math.min(0.1, (t - G.lastTick) / 1000);
  G.lastTick = t;
  if (G.screen === 'play' && !G.paused) G.elapsed += dt;
  KK.draw();
  requestAnimationFrame(KK.loop);
};

// Kait uji otomatis (autopilot) — membaca data perbedaan yang sama dengan pemain.
window.__kebun = {
  game: G,
  diffs: function (i) { return KK.ALL_DIFFS[i === undefined ? G.scene : i]; },
  markAt: KK.markAt,
  hint: KK.useHint,
  startScene: KK.startScene,
  resetAll: KK.resetAll,
  nextScene: KK.nextScene,
};

document.addEventListener('DOMContentLoaded', function () {
  KK.attachInput();
  KK.startScene(0);
  if (KK.applyShot) KK.applyShot();
  requestAnimationFrame(KK.loop);
});
