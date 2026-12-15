// Render prosedural: latar tematik + 30 objek primitif per panel.
// Panel kanan = panel kiri dengan 10 perbedaan data diterapkan.
window.KK = window.KK || {};

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill, rot) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 7); c.fillStyle = fill; c.fill();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w || 3; c.lineCap = 'round'; c.stroke();
}
KK.rr = rr; KK.circ = circ;

// Satu objek ikonik, digambar di (0,0) dengan ukuran dasar ~64px.
KK.drawKind = function (c, kind, color, accent) {
  const ink = 'rgba(45,33,24,0.55)';
  c.lineWidth = 2.4; c.strokeStyle = ink;
  switch (kind) {
    case 'sun':
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        line(c, Math.cos(a) * 20, Math.sin(a) * 20, Math.cos(a) * 30, Math.sin(a) * 30, color, 5);
      }
      circ(c, 0, 0, 19, color); c.stroke();
      circ(c, -6, -3, 2.6, ink); circ(c, 6, -3, 2.6, ink);
      c.beginPath(); c.arc(0, 3, 8, 0.3, Math.PI - 0.3); c.stroke();
      break;
    case 'cloud':
      ell(c, -14, 6, 17, 12, '#ffffff'); ell(c, 4, -4, 20, 16, '#ffffff'); ell(c, 18, 7, 15, 11, '#ffffff');
      break;
    case 'butterfly':
      ell(c, -15, -11, 16, 11, color, -0.6); ell(c, 15, -11, 16, 11, color, 0.6);
      ell(c, -13, 11, 13, 9, accent, 0.6); ell(c, 13, 11, 13, 9, accent, -0.6);
      ell(c, 0, 0, 5, 17, '#3a2a1c');
      line(c, 0, -16, -10, -27, ink, 2.4); line(c, 0, -16, 10, -27, ink, 2.4);
      circ(c, -15, -11, 4, '#ffffff'); circ(c, 15, -11, 4, '#ffffff');
      break;
    case 'leaf':
      c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(28, -8, 0, 28);
      c.quadraticCurveTo(-28, -8, 0, -30); c.fillStyle = color; c.fill(); c.stroke();
      line(c, 0, -28, 0, 30, ink, 2.6);
      line(c, 0, -10, 13, -18, ink, 2); line(c, 0, 6, -13, -2, ink, 2);
      break;
    case 'flower':
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        ell(c, Math.cos(a) * 15, Math.sin(a) * 15 - 6, 11, 8, color, a);
      }
      circ(c, 0, -6, 9, '#f7c948'); c.stroke();
      line(c, 0, 4, 0, 30, '#2e8b57', 4);
      ell(c, -10, 20, 10, 5, '#2e8b57', -0.5); ell(c, 10, 24, 10, 5, '#3aa655', 0.5);
      break;
    case 'pot':
      tri(c, -20, -4, 20, -4, 14, 28, color); tri(c, -20, -4, -14, 28, 14, 28, color);
      rr(c, -23, -13, 46, 11, 4); c.fillStyle = accent; c.fill(); c.stroke();
      ell(c, 0, -22, 8, 13, '#2e8b57', -0.4); ell(c, -13, -18, 7, 11, '#3aa655', -0.9);
      ell(c, 13, -18, 7, 11, '#27854d', 0.9);
      break;
    case 'can':
      c.beginPath(); c.arc(2, -12, 15, Math.PI, 0);
      c.lineWidth = 6; c.strokeStyle = accent; c.stroke();
      rr(c, -14, -10, 36, 38, 8); c.fillStyle = color; c.fill(); c.stroke();
      tri(c, -12, 6, -36, -12, -27, -18, accent);
      ell(c, -31, -15, 8, 6, accent, -0.7);
      circ(c, 4, 9, 8, '#ffffff');
      circ(c, -34, 2, 2.6, '#4a90d9'); circ(c, -38, 13, 2.6, '#4a90d9'); circ(c, -29, 16, 2.6, '#4a90d9');
      break;
    case 'window':
      rr(c, -22, -28, 44, 56, 5); c.fillStyle = '#bfe3f2'; c.fill(); c.stroke();
      line(c, 0, -28, 0, 28, color, 5); line(c, -22, 0, 22, 0, color, 5);
      rr(c, -22, -28, 44, 56, 5); c.strokeStyle = color; c.lineWidth = 6; c.stroke();
      circ(c, -11, -14, 6, '#f7c948');
      break;
    case 'bird':
      ell(c, 0, 4, 20, 14, color, -0.25);
      circ(c, 16, -10, 10, color); c.stroke();
      tri(c, 25, -12, 36, -8, 25, -4, '#f2a03d');
      circ(c, 18, -12, 2.4, ink);
      ell(c, -4, 2, 12, 7, accent, -0.5);
      tri(c, -18, 8, -32, 16, -16, 16, accent);
      line(c, -2, 17, -2, 26, ink, 2.4); line(c, 7, 16, 7, 26, ink, 2.4);
      break;
    case 'tree':
      rr(c, -5, 8, 10, 24, 3); c.fillStyle = '#7a4a21'; c.fill();
      circ(c, 0, -16, 22, color); circ(c, -17, 0, 16, accent); circ(c, 17, 0, 16, color);
      circ(c, -9, -20, 4, '#d64541'); circ(c, 11, -8, 4, '#d64541'); circ(c, 2, 2, 4, '#f2a03d');
      break;
    case 'hammer':
      c.save(); c.rotate(0.7);
      rr(c, -4, -6, 9, 38, 4); c.fillStyle = '#a9744f'; c.fill(); c.stroke();
      rr(c, -20, -24, 42, 18, 5); c.fillStyle = color; c.fill(); c.stroke();
      c.restore();
      break;
    case 'saw':
      c.beginPath(); c.moveTo(-32, -8); c.lineTo(16, -14); c.lineTo(16, 8);
      for (let x = 16; x > -32; x -= 8) { c.lineTo(x - 4, 14); c.lineTo(x - 8, 8); }
      c.closePath(); c.fillStyle = '#cfd8dc'; c.fill(); c.stroke();
      rr(c, 14, -16, 18, 30, 6); c.fillStyle = color; c.fill(); c.stroke();
      break;
    case 'plank':
      rr(c, -34, -12, 68, 24, 4); c.fillStyle = color; c.fill(); c.stroke();
      line(c, -30, -3, 30, -5, 'rgba(90,55,25,0.5)', 2.4);
      line(c, -30, 6, 28, 4, 'rgba(90,55,25,0.5)', 2.4);
      circ(c, -24, 0, 3, ink); circ(c, 24, 0, 3, ink);
      break;
    case 'lamp':
      tri(c, -8, -28, 8, -28, 24, -2, color); tri(c, -8, -28, -24, -2, 24, -2, color);
      circ(c, 0, 4, 9, '#ffe08a'); c.stroke();
      line(c, 0, 13, 0, 26, ink, 4);
      rr(c, -14, 25, 28, 6, 3); c.fillStyle = accent; c.fill();
      break;
    case 'bulb':
      circ(c, 0, -6, 19, '#ffe08a'); c.stroke();
      rr(c, -8, 12, 16, 12, 3); c.fillStyle = color; c.fill(); c.stroke();
      line(c, -6, -14, 0, -2, '#f2a03d', 3); line(c, 6, -14, 0, -2, '#f2a03d', 3);
      break;
    case 'wrench':
      c.save(); c.rotate(0.6);
      rr(c, -5, -8, 10, 40, 5); c.fillStyle = color; c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -18, 15, 0.7, 5.6); c.lineWidth = 10; c.strokeStyle = color; c.stroke();
      c.restore();
      break;
    case 'box':
      rr(c, -26, -16, 52, 42, 4); c.fillStyle = color; c.fill(); c.stroke();
      line(c, -26, -2, 26, -2, ink, 3); line(c, 0, -16, 0, 26, ink, 3);
      rr(c, -9, -22, 18, 10, 3); c.fillStyle = accent; c.fill();
      break;
    case 'gear':
      for (let i = 0; i < 8; i++) {
        c.save(); c.rotate(i * Math.PI / 4);
        rr(c, -6, -31, 12, 14, 3); c.fillStyle = color; c.fill(); c.restore();
      }
      circ(c, 0, 0, 21, color); c.stroke();
      circ(c, 0, 0, 9, '#fff6e3'); c.stroke();
      break;
    case 'chair':
      rr(c, -20, -32, 40, 26, 9); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, -13, -26, 26, 14, 6); c.fillStyle = accent; c.fill();
      rr(c, -24, -2, 48, 11, 5); c.fillStyle = color; c.fill(); c.stroke();
      line(c, -17, 9, -19, 30, ink, 6); line(c, 17, 9, 19, 30, ink, 6);
      line(c, -18, 21, 18, 21, ink, 4);
      break;
    case 'table':
      rr(c, -34, -14, 68, 10, 4); c.fillStyle = color; c.fill(); c.stroke();
      line(c, -26, -4, -26, 28, ink, 6); line(c, 26, -4, 26, 28, ink, 6);
      rr(c, -12, -26, 24, 12, 3); c.fillStyle = accent; c.fill();
      break;
    case 'pan':
      circ(c, -6, 0, 24, color); c.stroke();
      circ(c, -6, 0, 17, '#3a3a3a');
      circ(c, -10, -3, 8, '#fff3d6'); circ(c, -10, -3, 4, '#f2a03d');
      rr(c, 16, -4, 22, 8, 4); c.fillStyle = accent; c.fill(); c.stroke();
      break;
    case 'bottle':
      rr(c, -11, -8, 22, 38, 6); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, -5, -26, 10, 20, 3); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, -7, -32, 14, 8, 2); c.fillStyle = accent; c.fill();
      rr(c, -11, 4, 22, 15, 2); c.fillStyle = '#fff6e3'; c.fill();
      circ(c, 0, 11, 4.5, accent);
      break;
    case 'menu':
      rr(c, -22, -30, 44, 60, 5); c.fillStyle = '#fffdf4'; c.fill(); c.stroke();
      rr(c, -22, -30, 44, 14, 5); c.fillStyle = color; c.fill();
      line(c, -15, -4, 15, -4, ink, 3); line(c, -15, 6, 9, 6, ink, 3);
      line(c, -15, 16, 13, 16, ink, 3); line(c, -15, 25, 5, 25, ink, 3);
      break;
    case 'mug':
      rr(c, -17, -18, 34, 42, 6); c.fillStyle = color; c.fill(); c.stroke();
      c.beginPath(); c.arc(20, 2, 12, -1.2, 1.2); c.strokeStyle = color; c.lineWidth = 6; c.stroke();
      ell(c, 0, -18, 17, 5, '#6f4e37');
      circ(c, 0, 4, 7, '#ffffff');
      break;
    case 'cake':
      rr(c, -28, 2, 56, 24, 5); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, -21, -16, 42, 19, 5); c.fillStyle = accent; c.fill(); c.stroke();
      circ(c, -13, -20, 5, '#d64541'); circ(c, 0, -23, 5, '#d64541'); circ(c, 13, -20, 5, '#d64541');
      line(c, 0, -28, 0, -34, ink, 2.4); circ(c, 0, -36, 3.4, '#f7c948');
      break;
    case 'apple':
      circ(c, -9, 4, 16, color); circ(c, 9, 4, 16, color); c.stroke();
      line(c, 0, -10, 3, -24, '#7a4a21', 4);
      ell(c, 13, -20, 11, 6, '#2e8b57', -0.5);
      ell(c, -11, -2, 5, 9, 'rgba(255,255,255,0.45)', -0.4);
      break;
    case 'fish':
      ell(c, -2, 0, 26, 15, color);
      tri(c, 20, 0, 36, -15, 36, 15, accent);
      circ(c, -16, -4, 3.4, ink);
      c.beginPath(); c.arc(-8, 2, 10, -1, 1); c.stroke();
      ell(c, 4, 8, 9, 5, accent, 0.5);
      break;
    case 'book':
      rr(c, -17, -28, 34, 56, 4); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, -17, -28, 8, 56, 4); c.fillStyle = accent; c.fill();
      rr(c, -4, -18, 16, 20, 2); c.fillStyle = '#fff6e3'; c.fill();
      line(c, -4, 10, 12, 10, '#ffffff', 3); line(c, -4, 18, 9, 18, '#ffffff', 3);
      break;
    case 'clock':
      circ(c, 0, 0, 27, '#fffdf4'); c.lineWidth = 6; c.strokeStyle = color; c.stroke();
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        circ(c, Math.cos(a) * 21, Math.sin(a) * 21, 1.8, ink);
      }
      line(c, 0, 0, 0, -16, ink, 4); line(c, 0, 0, 12, 7, ink, 4);
      circ(c, 0, 0, 3.6, color);
      break;
    case 'ladder':
      line(c, -14, -32, -14, 32, color, 6); line(c, 14, -32, 14, 32, color, 6);
      [-22, -8, 6, 20].forEach(function (y) { line(c, -14, y, 14, y, accent, 5); });
      break;
    case 'globe':
      circ(c, 0, -8, 24, '#7fc4e8'); c.stroke();
      ell(c, -9, -16, 10, 7, color, -0.4); ell(c, 10, -2, 9, 12, color, 0.4);
      ell(c, -6, 6, 7, 5, accent, 0.3);
      line(c, 0, 16, 0, 26, ink, 4);
      rr(c, -17, 25, 34, 6, 3); c.fillStyle = accent; c.fill();
      break;
    case 'candle':
      rr(c, -10, -8, 20, 36, 4); c.fillStyle = '#fff3d6'; c.fill(); c.stroke();
      ell(c, 0, -22, 7, 13, '#f7c948'); ell(c, 0, -18, 3.4, 7, '#e4572e');
      rr(c, -17, 27, 34, 6, 3); c.fillStyle = color; c.fill();
      break;
    case 'key':
      c.beginPath(); c.arc(-14, 0, 14, 0, 7); c.lineWidth = 8; c.strokeStyle = color; c.stroke();
      line(c, -2, 0, 32, 0, color, 8);
      line(c, 20, 0, 20, 13, color, 7); line(c, 31, 0, 31, 16, color, 7);
      break;
    case 'gem':
      tri(c, -24, -10, 24, -10, 0, 28, color);
      tri(c, -24, -10, -10, -24, 10, -24, accent); tri(c, 24, -10, 10, -24, -10, -24, color);
      line(c, -24, -10, 24, -10, 'rgba(255,255,255,0.7)', 3);
      line(c, 0, 28, -10, -10, 'rgba(255,255,255,0.5)', 2.4);
      break;
    case 'star':
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const r = i % 2 ? 13 : 29;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.closePath(); c.fillStyle = color; c.fill(); c.stroke();
      break;
    case 'train':
      rr(c, -34, -18, 52, 34, 7); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, 12, -30, 20, 46, 6); c.fillStyle = accent; c.fill(); c.stroke();
      rr(c, 16, -25, 12, 13, 3); c.fillStyle = '#bfe3f2'; c.fill();
      rr(c, -28, -11, 13, 13, 3); c.fillStyle = '#bfe3f2'; c.fill();
      rr(c, -10, -11, 13, 13, 3); c.fillStyle = '#bfe3f2'; c.fill();
      circ(c, -20, 20, 9, '#333'); circ(c, 4, 20, 9, '#333'); circ(c, 24, 20, 9, '#333');
      circ(c, -20, 20, 3.6, '#fff'); circ(c, 4, 20, 3.6, '#fff'); circ(c, 24, 20, 3.6, '#fff');
      break;
    case 'suitcase':
      rr(c, -28, -16, 56, 42, 8); c.fillStyle = color; c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -16, 13, Math.PI, 0); c.lineWidth = 6; c.strokeStyle = accent; c.stroke();
      line(c, -12, -16, -12, 26, accent, 6); line(c, 12, -16, 12, 26, accent, 6);
      rr(c, -7, -2, 14, 11, 2); c.fillStyle = '#f7c948'; c.fill();
      break;
    case 'sign':
      line(c, 0, -4, 0, 32, '#7a4a21', 7);
      rr(c, -32, -30, 64, 30, 6); c.fillStyle = color; c.fill(); c.stroke();
      tri(c, 32, -30, 42, -15, 32, 0, color);
      line(c, -24, -15, 18, -15, '#ffffff', 5);
      break;
    case 'kite':
      tri(c, 0, -34, 24, -4, 0, 26, color); tri(c, 0, -34, -24, -4, 0, 26, accent);
      line(c, 0, 26, -8, 40, ink, 2.4);
      tri(c, -8, 34, 2, 38, -6, 44, '#d64541');
      break;
    case 'car':
      rr(c, -34, -4, 68, 20, 8); c.fillStyle = color; c.fill(); c.stroke();
      rr(c, -20, -22, 40, 20, 8); c.fillStyle = accent; c.fill(); c.stroke();
      rr(c, -15, -18, 13, 13, 3); c.fillStyle = '#bfe3f2'; c.fill();
      rr(c, 3, -18, 13, 13, 3); c.fillStyle = '#bfe3f2'; c.fill();
      circ(c, -19, 17, 10, '#333'); circ(c, 19, 17, 10, '#333');
      circ(c, -19, 17, 4, '#fff'); circ(c, 19, 17, 4, '#fff');
      break;
    case 'ball':
      circ(c, 0, 0, 26, color); c.stroke();
      c.beginPath(); c.arc(0, 0, 26, -0.6, 0.9); c.strokeStyle = '#ffffff'; c.lineWidth = 7; c.stroke();
      c.beginPath(); c.arc(0, 0, 15, 2.2, 4.4); c.strokeStyle = accent; c.lineWidth = 6; c.stroke();
      break;
    case 'shirt':
      c.beginPath();
      c.moveTo(-12, -26); c.lineTo(-30, -14); c.lineTo(-20, 0); c.lineTo(-15, -4);
      c.lineTo(-15, 28); c.lineTo(15, 28); c.lineTo(15, -4); c.lineTo(20, 0);
      c.lineTo(30, -14); c.lineTo(12, -26); c.quadraticCurveTo(0, -17, -12, -26);
      c.closePath(); c.fillStyle = color; c.fill(); c.stroke();
      line(c, -15, 12, 15, 12, accent, 5);
      break;
    case 'cat':
      ell(c, -4, 12, 27, 15, color);
      circ(c, 20, -2, 15, color); c.stroke();
      tri(c, 9, -13, 12, -27, 19, -15, color); tri(c, 24, -15, 31, -27, 33, -12, color);
      c.beginPath(); c.arc(15, -3, 4, 0.2, Math.PI - 0.2); c.strokeStyle = ink; c.lineWidth = 2.4; c.stroke();
      c.beginPath(); c.arc(27, -3, 4, 0.2, Math.PI - 0.2); c.stroke();
      c.beginPath(); c.arc(-28, 8, 13, 2.6, 5.6); c.lineWidth = 7; c.strokeStyle = color; c.stroke();
      line(c, -16, 6, -16, 18, accent, 4); line(c, -4, 4, -4, 20, accent, 4);
      break;
    default:
      circ(c, 0, 0, 24, color); c.stroke();
      circ(c, 0, 0, 10, accent);
  }
};

// Latar tematik per scene (identik di kedua panel).
KK.drawDecor = function (c, scene, w, h) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[1]);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save();
  if (scene.decor === 'glass') {
    c.strokeStyle = 'rgba(46,139,87,0.35)'; c.lineWidth = 5;
    for (let x = 72; x < w; x += 116) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x - 40, h - 70); c.stroke(); }
    c.beginPath(); c.arc(w / 2, h - 40, 330, Math.PI, 0); c.stroke();
    c.beginPath(); c.arc(w / 2, h - 40, 230, Math.PI, 0); c.stroke();
  } else if (scene.decor === 'workshop' || scene.decor === 'library') {
    c.fillStyle = 'rgba(122,74,33,0.28)';
    [104, 198, 292, 386].forEach(function (y) { c.fillRect(14, y, w - 28, 9); });
    c.strokeStyle = 'rgba(90,55,25,0.25)'; c.lineWidth = 3;
    for (let x = 30; x < w; x += 58) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h - 66); c.stroke(); }
  } else if (scene.decor === 'kitchen') {
    c.strokeStyle = 'rgba(179,84,30,0.28)'; c.lineWidth = 3;
    for (let x = 0; x < w; x += 58) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h - 66); c.stroke(); }
    for (let y = 0; y < h - 66; y += 58) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.fillStyle = 'rgba(179,84,30,0.35)'; c.fillRect(0, 150, w, 10); c.fillRect(0, 338, w, 10);
  } else if (scene.decor === 'station') {
    c.fillStyle = 'rgba(51,82,110,0.22)';
    c.beginPath(); c.moveTo(0, 120); c.lineTo(w / 2, 30); c.lineTo(w, 120); c.lineTo(w, 150);
    c.lineTo(0, 150); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(51,82,110,0.4)'; c.lineWidth = 4;
    [150, 338].forEach(function (y) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); });
  } else if (scene.decor === 'roof') {
    c.fillStyle = 'rgba(156,102,68,0.3)';
    for (let x = 10; x < w; x += 92) c.fillRect(x, h - 150, 62, 84);
    c.strokeStyle = 'rgba(90,55,25,0.55)'; c.lineWidth = 3;
    [52, 240].forEach(function (y) {
      c.beginPath(); c.moveTo(0, y);
      c.quadraticCurveTo(w / 2, y + 34, w, y); c.stroke();
    });
  }
  // lantai + karpet
  c.fillStyle = scene.ground; c.fillRect(0, h - 66, w, 66);
  c.fillStyle = 'rgba(255,246,227,0.35)';
  ell(c, w / 2, h - 32, 210, 24, 'rgba(255,246,227,0.35)');
  c.strokeStyle = 'rgba(45,33,24,0.18)'; c.lineWidth = 3;
  for (let x = 0; x < w; x += 72) { c.beginPath(); c.moveTo(x, h - 66); c.lineTo(x - 22, h); c.stroke(); }
  c.restore();
};

// Isi panel saja (origin = pojok kiri-atas panel), untuk lensa & pratinjau peta.
KK.drawPanelInner = function (c, sceneIdx, variant) {
  const scene = KK.SCENES[sceneIdx];
  const diffs = KK.ALL_DIFFS[sceneIdx];
  const byObj = {};
  diffs.forEach(function (d) { if (d.obj >= 0) byObj[d.obj] = d; });
  KK.drawDecor(c, scene, KK.PANEL_W, KK.PANEL_H);
  scene.kinds.forEach(function (kind, i) {
    const d = byObj[i];
    if (variant === 1 && d && d.type === 'hilang') return;
    const p = KK.posOf(i);
    let x = p.x, y = p.y, scale = 1, rot = 0;
    let color = scene.palette[i % scene.palette.length];
    const accent = scene.palette[(i + 2) % scene.palette.length];
    let badge = null;
    if (d && d.type === 'teks') badge = variant === 1 ? d.detail[1] : d.detail[0];
    if (variant === 1 && d) {
      if (d.type === 'warna') color = d.detail;
      else if (d.type === 'ukuran') scale = d.detail;
      else if (d.type === 'rotasi') rot = d.detail * Math.PI / 180;
      else if (d.type === 'geser') { x += d.detail[0]; y += d.detail[1]; }
    }
    // bayangan tanah
    ell(c, x, y + 33 * scale, 30 * scale, 7, 'rgba(45,33,24,0.16)');
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(scale, scale);
    KK.drawKind(c, kind, color, accent);
    c.restore();
    if (badge !== null) {
      circ(c, x + 27, y - 27, 14, '#fffdf4');
      c.lineWidth = 3; c.strokeStyle = scene.accent; c.stroke();
      c.fillStyle = KK.INK; c.font = 'bold 16px ' + KK.FONT;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(badge, x + 27, y - 26);
    }
  });
  if (variant === 1) {
    diffs.forEach(function (d) {
      if (d.type !== 'tambah') return;
      ell(c, d.x, d.y + 33, 30, 7, 'rgba(45,33,24,0.16)');
      c.save(); c.translate(d.x, d.y);
      KK.drawKind(c, d.addKind, d.addColor, scene.accent);
      c.restore();
    });
  }
};

// Gambar satu panel berbingkai. variant 0 = kiri (asli), 1 = kanan (10 perbedaan).
KK.drawPanel = function (c, sceneIdx, variant, ox, oy) {
  const scene = KK.SCENES[sceneIdx];
  c.save();
  c.translate(ox, oy);
  rr(c, 0, 0, KK.PANEL_W, KK.PANEL_H, 18); c.clip();
  KK.drawPanelInner(c, sceneIdx, variant);
  c.restore();
  rr(c, ox, oy, KK.PANEL_W, KK.PANEL_H, 18);
  c.lineWidth = 5; c.strokeStyle = scene.accent; c.stroke();
};
