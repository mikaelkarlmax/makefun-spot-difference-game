// Pementasan screenshot (?shot=1..4) — keadaan permainan asli, bukan gambar tempel.
window.KK = window.KK || {};
KK.applyShot = function () {
  const q = new URLSearchParams(location.search).get('shot');
  if (!q) return;
  const G = KK.game;
  if (q === '1') {
    // Rumah Kaca mid-play: 4 marker emas, TERSISA 6/10, skor/timer/streak hidup.
    KK.startScene(0);
    G.elapsed = 74; G.score = 0; G.streak = 0;
    KK.ALL_DIFFS[0].slice(0, 4).forEach(function (d) { KK.markAt(1, d.x, d.y); });
    G.elapsed = 74;
    KK.say('Ketemu! ' + KK.ALL_DIFFS[0][3].label + '  (+100)  Streak 4!');
  } else if (q === '2') {
    // Bengkel Kayu: lensa 2x aktif + kursor bidik keyboard + 2 marker.
    KK.startScene(1);
    G.elapsed = 96;
    KK.ALL_DIFFS[1].slice(0, 2).forEach(function (d) { KK.markAt(0, d.x, d.y); });
    G.elapsed = 96;
    const focus = KK.ALL_DIFFS[1][5];
    G.lensOn = true;
    G.lens = { x: focus.x, y: focus.y };
    G.cursorOn = true;
    G.cursor = { panel: 1, x: 150, y: 392 };
    KK.say('Lensa 2x aktif — periksa detail kecilnya!');
    KK.updateButtons();
  } else if (q === '3') {
    // Peta 6 scene dengan bintang progres.
    G.score = 3420;
    G.results = [
      { stars: 3, time: 132, wrong: 1, hints: 0 },
      { stars: 2, time: 214, wrong: 4, hints: 1 },
      { stars: 3, time: 118, wrong: 0, hints: 0 },
      { stars: 2, time: 260, wrong: 5, hints: 1 },
      null, null,
    ];
    G.screen = 'map';
    KK.updateButtons();
  } else if (q === '4') {
    // Layar tamat 6/6 + total skor.
    G.score = 6840;
    G.results = [
      { stars: 3, time: 132, wrong: 1, hints: 0 },
      { stars: 3, time: 141, wrong: 2, hints: 0 },
      { stars: 2, time: 205, wrong: 3, hints: 1 },
      { stars: 3, time: 128, wrong: 1, hints: 0 },
      { stars: 2, time: 238, wrong: 4, hints: 1 },
      { stars: 3, time: 119, wrong: 0, hints: 0 },
    ];
    G.screen = 'finish';
    KK.updateButtons();
  }
};
