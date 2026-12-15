// Input mouse + keyboard penuh.
window.KK = window.KK || {};

KK.attachInput = function () {
  const canvas = document.getElementById('game');
  const G = KK.game;

  function toCanvas(ev) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * KK.W / r.width,
      y: (ev.clientY - r.top) * KK.H / r.height,
    };
  }
  function panelAt(p) {
    for (let i = 0; i < 2; i++) {
      const lx = p.x - KK.PANEL_X[i], ly = p.y - KK.PANEL_Y;
      if (lx >= 0 && lx <= KK.PANEL_W && ly >= 0 && ly <= KK.PANEL_H) {
        return { panel: i, x: lx, y: ly };
      }
    }
    return null;
  }

  canvas.addEventListener('mousemove', function (ev) {
    const hit = panelAt(toCanvas(ev));
    if (hit) G.lens = { x: hit.x, y: hit.y };
  });
  canvas.addEventListener('contextmenu', function (ev) {
    ev.preventDefault();
    if (G.screen === 'play') KK.toggleLens();
  });
  canvas.addEventListener('click', function (ev) {
    const p = toCanvas(ev);
    if (G.screen === 'map') {
      const card = G.mapRects.find(function (r) {
        return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
      });
      if (card) { KK.sfx('click'); KK.startScene(card.scene); }
      return;
    }
    if (G.screen === 'done' || G.screen === 'finish') { KK.nextScene(); return; }
    const hit = panelAt(p);
    if (hit) {
      G.cursor = { panel: hit.panel, x: hit.x, y: hit.y };
      KK.markAt(hit.panel, hit.x, hit.y);
    }
  });

  document.addEventListener('keydown', function (ev) {
    const k = ev.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
    if (k === 'p') { G.paused = !G.paused; return; }
    if (k === 'r') {
      if (G.screen === 'finish') KK.resetAll();
      else KK.startScene(G.scene);
      return;
    }
    if (k === 'n') { KK.nextScene(); return; }
    if (k === 'h') { KK.useHint(); return; }
    if (k === 'm') {
      if (G.screen === 'play') KK.toggleLens();
      else { G.screen = 'map'; KK.updateButtons(); }
      return;
    }
    if (k === 'escape') { G.screen = 'map'; KK.updateButtons(); return; }
    const step = ev.shiftKey ? 42 : 16;
    if (k.startsWith('arrow')) {
      G.cursorOn = true;
      if (k === 'arrowleft') {
        G.cursor.x -= step;
        if (G.cursor.x < 20 && G.cursor.panel === 1) { G.cursor.panel = 0; G.cursor.x = KK.PANEL_W - 24; }
      }
      if (k === 'arrowright') {
        G.cursor.x += step;
        if (G.cursor.x > KK.PANEL_W - 20 && G.cursor.panel === 0) { G.cursor.panel = 1; G.cursor.x = 24; }
      }
      if (k === 'arrowup') G.cursor.y -= step;
      if (k === 'arrowdown') G.cursor.y += step;
      G.cursor.x = KK.clamp(G.cursor.x, 16, KK.PANEL_W - 16);
      G.cursor.y = KK.clamp(G.cursor.y, 16, KK.PANEL_H - 16);
      G.lens = { x: G.cursor.x, y: G.cursor.y };
      return;
    }
    if (k === 'enter' || k === ' ') {
      G.cursorOn = true;
      if (G.screen === 'play') KK.markAt(G.cursor.panel, G.cursor.x, G.cursor.y);
      else KK.nextScene();
    }
  });

  const bind = function (id, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', function () { KK.sfx('click'); fn(); });
  };
  bind('btn-hint', KK.useHint);
  bind('btn-lens', KK.toggleLens);
  bind('btn-map', function () { G.screen = 'map'; KK.updateButtons(); });
  bind('btn-next', KK.nextScene);
  bind('btn-pause', function () { G.paused = !G.paused; });
  bind('btn-restart', function () { KK.startScene(G.scene); });
  bind('btn-sound', function () {
    KK.audio.muted = !KK.audio.muted;
    KK.updateButtons();
  });
};
