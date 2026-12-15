# KEBUN KEMBAR — 6 scenes, 60 fair differences, magnifier + full keyboard play

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mikaelkarlmax/makefun-spot-difference-game/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mikaelkarlmax/makefun-spot-difference-game/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Entri untuk kompetisi make.fun [Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261215-0400).

## Permainan

Dua panel nyaris identik berdampingan — temukan **10 perbedaan adil** di tiap
scene. **6 scene prosedural padat** (Rumah Kaca, Bengkel Kayu, Dapur Warung,
Perpustakaan Kecil, Stasiun Kecil, Taman Atap) × 10 = **60 perbedaan** total,
semuanya didefinisikan sebagai data (id, x, y, radius, tipe, label) dan
terverifikasi programatis: tiap scene tepat 10, semua di dalam panel.

Tipe perbedaan: warna berubah, benda hilang, benda bertambah, ukuran berubah,
rotasi berubah, teks/angka berubah, posisi bergeser.

- Klik panel **mana pun** dalam radius = ketemu: marker emas + centang di kedua panel.
- Klik salah = guncang, −25 poin, tanda X merah sesaat, streak putus.
- Streak ≥3 memberi bonus poin bertingkat.
- HUD besar: nama scene, **TERSISA n/10**, skor, timer, streak.
- **Hint 3x** per scene (−50 poin, lingkaran petunjuk berkedip).
- **Magnifier 2x** (tombol Lensa / M / klik kanan) mengikuti kursor di kedua panel.
- **Keyboard penuh**: panah = kursor bidik, Enter = tandai, H hint, N scene
  berikut, P jeda, R ulang scene, Esc peta.
- Peta pilihan 6 scene + bintang 1–3 per scene, layar selesai scene
  (waktu/salah/hint/bintang), layar tamat 6/6 (total skor + gelar).
- Suara WebAudio sintesis + mute. Canvas 2D vanilla, tanpa library luar,
  tanpa aset berhak cipta, tanpa network call — offline penuh.

## Menjalankan

Buka `game/index.html` di browser (atau sajikan folder `game/` secara statis).
`main.ts` (Node 22+) menyalin `game/` + `screenshots/` ke folder output dan
menulis `dossier.json` lewat `buildDossier` dari `vendor/makefun-game.ts`.

## Struktur

- `game/index.html` — halaman + tombol kontrol
- `game/src/config.js` — ukuran panggung, panel, skor
- `game/src/scenes.js` — 6 scene prosedural (30 objek per scene)
- `game/src/differences.js` — 60 perbedaan adil sebagai data
- `game/src/render.js` — gambar objek & latar tematik dari primitif canvas
- `game/src/hud.js` — HUD, marker, lensa, peta, layar selesai/tamat
- `game/src/input.js` — mouse + keyboard
- `game/src/audio.js` — suara sintesis WebAudio
- `game/src/main.js` — mesin permainan + kait uji otomatis
- `game/src/shots.js` — pementasan screenshot
- `screenshots/` — 4 render asli dari permainan yang berjalan
