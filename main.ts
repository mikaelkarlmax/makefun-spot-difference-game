// KEBUN KEMBAR: Cari Bedanya — entrypoint make.fun.
// Menyalin game/ + screenshots/ ke folder output lalu menulis dossier.json
// lewat buildDossier dari vendor resmi. Deterministik: dua kali jalan,
// hasil byte-identical. Folder /output sendiri tidak pernah dihapus —
// hanya isinya yang dibersihkan (grader berjalan sebagai uid nobody).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

for (const part of ['game', 'screenshots']) {
  const src = join(here, part);
  if (!existsSync(src)) throw new Error('folder wajib hilang: ' + part);
  cpSync(src, join(outDir, part), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('KEBUN KEMBAR: dossier.json tertulis (' + dossier.length + ' byte).');
