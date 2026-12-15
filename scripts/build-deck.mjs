// Builds showcase/SrijonShuvo-BijoyTheme-2026.pptx (16:9 deck, one 4:5 poster per slide)
// AND showcase/presentation.json (payload for the Google Slides connector).
// Usage: node scripts/build-deck.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ROOT } from './lib/core.mjs';
import { POSTERS, META, bn } from './lib/content.mjs';

const require = createRequire(import.meta.url);
const OUT = path.join(ROOT, 'showcase');
fs.mkdirSync(OUT, { recursive: true });
const PPTX_PATH = path.join(OUT, 'SrijonShuvo-BijoyTheme-2026.pptx');
const PPTXGENJS = process.env.PPTXGENJS_DIR || '/tmp/pptx/node_modules/pptxgenjs';
const PptxGenJS = require(PPTXGENJS);
const pptx = new PptxGenJS();
pptx.defineLayout({ name: 'W16x9', width: 13.333, height: 7.5 });
pptx.layout = 'W16x9';
pptx.author = 'RuposhiBangla';
pptx.company = 'রূপসী বাংলা';
pptx.subject = 'মহান বিজয় দিবস ২০২৬ — ১০টি থিম';
pptx.title = 'সৃজনশূভ — বিজয় থিম ২০২৬';
pptx.theme = { headFontFace: 'Hind Siliguri', bodyFontFace: 'Hind Siliguri', lang: 'bn-BD' };

const GREEN = '006A4E';
const GREEN_D = '04241B';
const RED = 'F42A41';
const CREAM = 'F6EFDF';
const GOLD = 'D9A441';

// Cover
{
  const s = pptx.addSlide();
  s.background = { color: GREEN_D };
  s.addShape(pptx.ShapeType.ellipse, { x: 7.2, y: 0.9, w: 5.2, h: 5.2, fill: { color: GREEN }, line: { color: GOLD, width: 1 } });
  s.addShape(pptx.ShapeType.ellipse, { x: 8.6, y: 2.3, w: 2.4, h: 2.4, fill: { color: RED }, line: { color: RED, width: 0 } });
  s.addText('মহান বিজয় দিবস ২০২৬', { x: 0.7, y: 1.0, w: 7.4, h: 1.2, fontSize: 46, bold: true, color: CREAM, fontFace: 'Hind Siliguri' });
  s.addText('সৃজনশূভ — ১০টি ইলাস্ট্রেটেড থিম', { x: 0.7, y: 2.15, w: 7.6, h: 0.8, fontSize: 30, color: GOLD, fontFace: 'Hind Siliguri' });
  s.addText('শহীদ শরিফ ওসমান হাদি · বাংলাদেশের পতাকা · জাতীয় স্মৃতিসৌধ — সব মিলিয়ে ১০টি স্টাইলে শ্রদ্ধা ও শুভেচ্ছা', { x: 0.7, y: 3.05, w: 6.9, h: 1.4, fontSize: 17, color: CREAM, fontFace: 'Hind Siliguri' });
  s.addText('১৬ ডিসেম্বর ২০২৬ · বিজয়ের ৫৫ বছর · রূপসী বাংলা', { x: 0.7, y: 6.5, w: 7.5, h: 0.5, fontSize: 14, color: '9ED3BD', fontFace: 'Hind Siliguri' });
}

// One slide per style
POSTERS.forEach((p, i) => {
  const s = pptx.addSlide();
  s.background = { color: '0A1A14' };
  const img = path.join(ROOT, 'posters', `${p.slug}-1080.jpg`);
  s.addImage({ path: img, x: 0.5, y: 0.62, w: 5.7, h: 5.7 });
  s.addText(`${p.no}  ${p.name}`, { x: 6.6, y: 0.55, w: 6.2, h: 0.75, fontSize: 30, bold: true, color: CREAM, fontFace: 'Hind Siliguri' });
  s.addText(p.nameEn, { x: 6.6, y: 1.28, w: 6.2, h: 0.42, fontSize: 15, color: GOLD, fontFace: 'Space Grotesk', charSpacing: 1.5 });
  s.addText(p.style, { x: 6.6, y: 1.78, w: 6.2, h: 0.42, fontSize: 15, color: '9ED3BD', fontFace: 'Hind Siliguri' });
  s.addText(p.desc, { x: 6.6, y: 2.35, w: 6.1, h: 2.2, fontSize: 15, color: CREAM, fontFace: 'Hind Siliguri', lineSpacingMultiple: 1.25 });
  s.addText('প্যালেট', { x: 6.6, y: 4.75, w: 2, h: 0.3, fontSize: 12, color: '9ED3BD', fontFace: 'Hind Siliguri' });
  p.palette.forEach((c, k) => {
    s.addShape(pptx.ShapeType.roundRect, { x: 6.6 + k * 0.62, y: 5.12, w: 0.52, h: 0.52, fill: { color: c.replace('#', '') }, line: { color: 'FFFFFF', width: 0.75 }, rectRadius: 0.08 });
  });
  s.addText(`উপাদান: ${p.uses.join(' · ')}`, { x: 6.6, y: 5.85, w: 6.2, h: 0.35, fontSize: 12, color: '9ED3BD', fontFace: 'Hind Siliguri' });
  s.addText(`ফাইল: posters/${p.slug}-1080.png  (১০৮০×১০৮০) · ${p.slug}-2160.jpg (২১৬০)`, { x: 6.6, y: 6.55, w: 6.2, h: 0.35, fontSize: 11, color: '6FA894', fontFace: 'Space Grotesk' });
  s.addText(`${i + 1} / 10`, { x: 11.9, y: 0.25, w: 1.0, h: 0.3, fontSize: 11, color: '6FA894', fontFace: 'Space Grotesk', align: 'right' });
});

// Closing
{
  const s = pptx.addSlide();
  s.background = { color: GREEN };
  s.addText('জয় বাংলা', { x: 0.5, y: 1.5, w: 12.3, h: 2.2, fontSize: 110, bold: true, color: CREAM, align: 'center', fontFace: 'Hind Siliguri' });
  s.addText('শহীদ শরিফ ওসমান হাদি ও সব শহীদের প্রতি চির শ্রদ্ধা', { x: 0.5, y: 4.05, w: 12.3, h: 0.7, fontSize: 28, color: 'FFE3A0', align: 'center', fontFace: 'Hind Siliguri' });
  s.addText('লড়াই-ই সেখানে সর্বোত্তম ইবাদত। — ওসমান হাদি', { x: 0.5, y: 5.0, w: 12.3, h: 0.6, fontSize: 20, color: CREAM, align: 'center', fontFace: 'Hind Siliguri' });
  s.addText('রূপসী বাংলা · ১৬ ডিসেম্বর ২০২৬', { x: 0.5, y: 6.6, w: 12.3, h: 0.5, fontSize: 14, color: 'BFE6D6', align: 'center', fontFace: 'Hind Siliguri' });
}

await pptx.writeFile({ fileName: PPTX_PATH });
console.log('✓', PPTX_PATH);
console.log('  bytes:', fs.statSync(PPTX_PATH).size);
