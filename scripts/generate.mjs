// Renders all posters to /posters (PNG + JPG at 1080×1080, optional 2160×2160 @2x, plus contact sheet).
// Usage: node scripts/generate.mjs [slugFilter] [--2x] [--sheet]
import fs from 'node:fs';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { registerFonts, makeCanvas, savePNG, saveJPG, SIZE, OUT_DIR, loadImage } from './lib/core.mjs';
import { POSTERS } from './lib/content.mjs';

registerFonts();

const args = process.argv.slice(2);
const filter = args.find((a) => !a.startsWith('--'));
const want2x = args.includes('--2x');
const onlySheet = args.includes('--sheet');

const loaders = {
  '01-shonali-suborno': () => import('./posters/a-golden-dawn.mjs'),
  '02-ink-woodcut': () => import('./posters/b-woodcut.mjs'),
  '03-risograph': () => import('./posters/c-riso.mjs'),
  '04-papercut': () => import('./posters/d-papercut.mjs'),
  '05-constructivist': () => import('./posters/e-constructivist.mjs'),
  '06-emerald-luxe': () => import('./posters/f-emerald.mjs'),
  '07-editorial-noir': () => import('./posters/g-editorial.mjs'),
  '08-calligraphy-letter': () => import('./posters/h-letter.mjs'),
  '09-neon-night': () => import('./posters/i-neon.mjs'),
  '10-tribute-film': () => import('./posters/j-film.mjs'),
};

async function render(scale) {
  for (const p of POSTERS) {
    if (filter && !p.slug.includes(filter)) continue;
    const loader = loaders[p.slug];
    if (!loader) continue;
    const t0 = Date.now();
    try {
      const mod = await loader();
      const [c, ctx] = makeCanvas(SIZE * scale, SIZE * scale);
      ctx.scale(scale, scale);
      await mod.default(ctx);
      const suffix = scale === 1 ? '-1080' : `-${SIZE * scale}`;
      savePNG(c, path.join(OUT_DIR, `${p.slug}${suffix}.png`));
      saveJPG(c, path.join(OUT_DIR, `${p.slug}${suffix}.jpg`), 90);
      console.log(`✓ ${p.slug}${suffix}  (${Date.now() - t0} ms)`);
    } catch (e) {
      console.error(`✗ ${p.slug}:`, e);
      process.exitCode = 1;
    }
  }
}

async function sheet() {
  const files = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('-1080.jpg')).sort();
  const cols = 5, cell = 420, pad = 20;
  const rows = Math.ceil(files.length / cols);
  const W = cols * cell + (cols + 1) * pad, H = rows * cell + (rows + 1) * pad;
  const c = createCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0F1412';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < files.length; i++) {
    const im = await loadImage(path.join(OUT_DIR, files[i]));
    const x = pad + (i % cols) * (cell + pad), y = pad + Math.floor(i / cols) * (cell + pad);
    ctx.drawImage(im, x, y, cell, cell);
  }
  fs.writeFileSync(path.join(OUT_DIR, 'contact-sheet.jpg'), c.toBuffer('image/jpeg', 88));
  fs.writeFileSync(path.join(OUT_DIR, 'contact-sheet.png'), c.toBuffer('image/png'));
  console.log(`✓ contact sheet (${W}×${H}, ${files.length} posters)`);
}

if (!onlySheet) await render(1);
if (want2x && !onlySheet) await render(2);
await sheet();
