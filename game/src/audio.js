// Suara sintesis WebAudio — tanpa berkas audio, tanpa jaringan.
window.KK = window.KK || {};
KK.audio = { ctx: null, muted: false };
KK.beep = function (freq, dur, type, gain, when) {
  if (KK.audio.muted) return;
  try {
    if (!KK.audio.ctx) KK.audio.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = KK.audio.ctx;
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + (when || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain || 0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch (e) { /* audio opsional */ }
};
KK.sfx = function (name) {
  if (name === 'found') { KK.beep(880, 0.14, 'sine', 0.09); KK.beep(1318, 0.2, 'sine', 0.08, 0.09); }
  else if (name === 'wrong') { KK.beep(180, 0.22, 'square', 0.05); }
  else if (name === 'hint') { KK.beep(660, 0.12, 'triangle', 0.07); KK.beep(990, 0.16, 'triangle', 0.07, 0.1); }
  else if (name === 'done') { [523, 659, 784, 1046].forEach(function (f, i) { KK.beep(f, 0.28, 'triangle', 0.09, i * 0.13); }); }
  else if (name === 'click') { KK.beep(520, 0.06, 'sine', 0.04); }
};
