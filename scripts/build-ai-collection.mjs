// Builds the final 1:1 collection from the AI-illustrated master artwork (assets/ai → 1024px),
// upsamples to 1080 and writes poster PNG/JPG pairs, a contact sheet and posters/manifest.json.
// Usage: node scripts/build-ai-collection.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const AI_DIR = path.join(ROOT, 'assets', 'ai');
const OUT = path.join(ROOT, 'posters');
const SIZE = 1080;

const ITEMS = [
  { slug: '01-shonar-alo', no: '০১', name: 'বিজয়ের ভোর', nameEn: 'Golden Dawn', src: '01-shonar-alo.png',
    desc: 'পতাকার লাল সূর্য horizon-এ উদিত, স্মৃতিসৌধের সাত ফলক মাঝখানে, আর সোনালি আলোয় পেছন থেকে আলোকিত হয়ে ওসমান হাদি।',
    uses: ['হাদি', 'পতাকা', 'স্মৃতিসৌধ', 'সূর্য'], pal: ['#0B3B2C', '#145C45', '#E8B24C', '#E8253B', '#F6E7C6'] },
  { slug: '02-lino-woodcut', no: '০২', name: 'জয় বাংলা: কাঠখোদাই', nameEn: 'Linocut “Joy Bangla”', src: '02-lino-woodcut.png',
    desc: 'হাতে খোদাই করা কাঠের ব্লকের মতো শক্ত রেখা ও সীমিত ৪ রঙে হাদির প্রতিকৃতি (আঙুল তুলে), মাথার পেছনে লাল সূর্য আর উপরে ঝোলানো পতাকা।',
    uses: ['হাদি', 'পতাকা', 'স্মৃতিসৌধ', 'কাঠখোদাই'], pal: ['#F1E6CE', '#0E2A1F', '#006A4E', '#E8344A', '#F0AE3C'] },
  { slug: '03-55-bochhor', no: '০৩', name: '৫৫ বছরের বিজয়', nameEn: '55 — Years of Victory', src: '03-55-bochhor.png',
    desc: 'বিশাল “৫৫” ফিতের মতো সবুজ অঙ্কের ভেতর পতাকার লাল বৃত্ত, নিচে স্মৃতিসৌধের সাত ফলক আর সামনে আঙুল-তোলা হাদির সিলুয়েট।',
    uses: ['৫৫', 'হাদি', 'পতাকা', 'স্মৃতিসৌধ'], pal: ['#F3EAD5', '#006A4E', '#F42A41', '#0A4A36', '#E8B24C'] },
  { slug: '04-papercut', no: '০৪', name: 'বিজয়ের ৫৫ বছর: কাগজ-কাট', nameEn: 'Paper-cut Diorama', src: '04-papercut.png',
    desc: 'স্তরে স্তরে কাগজ কাটার ডায়োরামায় স্মৃতিসৌধ, সোনালি সূর্য, পতাকা-ফিতা ও শাপলার পুকুর; মাঝখানে কাগজে কাটা হাদি।',
    uses: ['হাদি', 'স্মৃতিসৌধ', 'পতাকা', 'শাপলা'], pal: ['#F8EFD9', '#0A3B2C', '#1C7A55', '#F0AE3C', '#E8344A'] },
  { slug: '05-shroddha', no: '০৫', name: 'শ্রদ্ধা', nameEn: 'Cinematic Tribute', src: '05-shroddha.png',
    desc: 'সিনেমা পোস্টারের নাটকীয় আলোয় হাদির প্রতিকৃতি, মাথার পেছনে সোনালি মণ্ডল ও স্মৃতিসৌধের রেখা, দুই কোণে ওড়ানো পতাকা, নিচে বিশাল “শ্রদ্ধা”।',
    uses: ['হাদি', 'পতাকা', 'স্মৃতিসৌধ', 'সোনালি'], pal: ['#04140F', '#0B3D2E', '#E8B24C', '#E8203A', '#F6EFDF'] },
  { slug: '06-bijoyer-potaka', no: '০৬', name: 'বিজয়ের পতাকা', nameEn: 'Ocean of Flags', src: '06-bijoyer-potaka.png',
    desc: 'ঢেউখেলানো সবুজের সমুদ্র, তার বুকে বিশাল লাল সূর্যবৃত্তের সামনে ক্রিম সিলুয়েটে আঙুল-তোলা হাদি; দুই পাশে স্মৃতিসৌধের সাত ফলক।',
    uses: ['পতাকা', 'হাদি', 'স্মৃতিসৌধ', 'লাল সূর্য'], pal: ['#006A4E', '#073B2B', '#F42A41', '#F6EFDF', '#E8B24C'] },
  { slug: '07-smorok-stamp', no: '০৭', name: 'স্মারক ডাকটিকিট', nameEn: 'Memorial Stamp', src: '07-smorok-stamp.png',
    desc: 'খামের কাগজে পারফোরেটেড ডাকটিকিটে হাদির এনগ্রেভিং প্রতিকৃতি, পেছনে পতাকা, “৫৫” মূল্য আর “শহীদ ওসমান হাদি” ডাক-ছাপ ও “শ্রদ্ধাঞ্জলি”।',
    uses: ['হাদি', 'পতাকা', 'স্মৃতিসৌধ', 'ডাকটিকিট'], pal: ['#F3EAD5', '#0E2A1F', '#006A4E', '#E8344A', '#C99A3C'] },
  { slug: '08-tarunye-alo', no: '০৮', name: 'তারুণ্যের আলো', nameEn: 'Neon of Youth', src: '08-tarunye-neon.png',
    desc: 'রাতের তারার নিচে নিয়ন রেখায় স্মৃতিসৌধ, নিয়ন পতাকা, চাঁদ ও তারুণ্যের আলোয় জ্বলজ্বল করা হাদির নিয়ন প্রতিকৃতি।',
    uses: ['হাদি', 'পতাকা', 'স্মৃতিসৌধ', 'নিয়ন'], pal: ['#04100C', '#28F0A8', '#FF3B55', '#FFD166', '#F6EFDF'] },
  { slug: '09-bijoy-geometric', no: '০৯', name: 'বিজয়: জ্যামিতিক', nameEn: 'Geometric ’71–’26', src: '09-ek-kotha.png',
    desc: 'সুইস/বাউহাউস ঘরানার ফ্ল্যাট জ্যামিতি: বিশাল লাল সূর্যবৃত্ত, সাত সবুজ ত্রিভুজ, উপরে-ডানে পতাকার বৃত্তাকার ফিতা ও বড় “বিজয়” টাইপোগ্রাফি; নিচে ফ্ল্যাট শেপে হাদি।',
    uses: ['বিজয়', 'স্মৃতিসৌধ', 'পতাকা', 'হাদি'], pal: ['#F6EFDF', '#006A4E', '#073B2B', '#F42A41', '#F0AE3C'] },
  { slug: '10-ek-ushat-alo', no: '১০', name: 'এক উষ্ণ আলো', nameEn: 'One Warm Light', src: '10-ek-ushat-alu.png',
    desc: 'গৌচে রং-এ ভোরের আকাশ: horizon-এ পতাকার লাল সূর্য ও স্মৃতিসৌধ, বাঁ-পাশে পতাকা হাতে পিঠ ফিরিয়ে দাঁড়ানো হাদি—এক উষ্ণ আলোর দিকে।',
    uses: ['হাদি', 'পতাকা', 'স্মৃতিসৌধ', 'সূর্য'], pal: ['#0B3B34', '#145C4E', '#F2B84B', '#F7D9A0', '#E8253B'] },
];

fs.mkdirSync(OUT, { recursive: true });

const manifest = {
  project: 'রূপসী বাংলা — মহান বিজয় দিবস ২০২৬',
  occasion: 'মহান বিজয় দিবস (১৬ ডিসেম্বর ২০২৬) — বিজয়ের ৫৫ বছর',
  tribute: 'শহীদ শরিফ ওসমান হাদি (শহাদাত: ১৮ ডিসেম্বর ২০২৫)',
  ratio: '1:1',
  sizes: { primary: '1080x1080', source: '1024x1024 (AI-illustrated master, upsampled)', png: 'lossless', jpg: 'quality 92' },
  note: 'Illustration and Bengali lettering generated with AI (gpt-image / image model), then upsampled and exported here; no hand-placed text.',
  posters: [],
};

for (const it of ITEMS) {
  const src = path.join(AI_DIR, it.src);
  const im = await loadImage(src);
  const c = createCanvas(SIZE, SIZE);
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(im, 0, 0, SIZE, SIZE);
  const png = path.join(OUT, `${it.slug}-1080.png`);
  const jpg = path.join(OUT, `${it.slug}-1080.jpg`);
  fs.writeFileSync(png, c.toBuffer('image/png'));
  fs.writeFileSync(jpg, c.toBuffer('image/jpeg', 92));
  manifest.posters.push({
    no: it.no, slug: it.slug, name: it.name, nameEn: it.nameEn,
    desc: it.desc, uses: it.uses, palette: it.pal,
    png: `posters/${it.slug}-1080.png`, jpg: `posters/${it.slug}-1080.jpg`, src: `assets/ai/${it.src}`,
  });
  console.log(`✓ ${it.slug}`);
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

// contact sheet: 5 cols × 2 rows of 420px cells, 20px padding
const cols = 5, cell = 420, pad = 20;
const rows = Math.ceil(ITEMS.length / cols);
const W = cols * cell + (cols + 1) * pad, H = rows * cell + (rows + 1) * pad;
const sheet = createCanvas(W, H);
const sctx = sheet.getContext('2d');
sctx.fillStyle = '#0F1412';
sctx.fillRect(0, 0, W, H);
for (let i = 0; i < ITEMS.length; i++) {
  const im = await loadImage(path.join(OUT, `${ITEMS[i].slug}-1080.jpg`));
  const x = pad + (i % cols) * (cell + pad), y = pad + Math.floor(i / cols) * (cell + pad);
  sctx.drawImage(im, x, y, cell, cell);
}
fs.writeFileSync(path.join(OUT, 'contact-sheet.jpg'), sheet.toBuffer('image/jpeg', 90));
fs.writeFileSync(path.join(OUT, 'contact-sheet.png'), sheet.toBuffer('image/png'));
console.log(`✓ contact sheet ${W}×${H} · ${ITEMS.length} posters`);
