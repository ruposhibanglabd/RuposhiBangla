// 07 — ম্যাগাজিন নואר / Editorial Noir
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, paperFibers, vignette,
  img, makeCanvas, brandMark, recolor, polygon, halftone,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster07(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(707);
  const BG = '#111312';
  const PAPER = '#F4F0E6';
  const RED = '#F42A41';
  const GREY = '#9AA39C';

  // ---- Charcoal field ---------------------------------------------------------
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, W, H);
  const bgG = ctx.createLinearGradient(0, 0, W, H);
  bgG.addColorStop(0, 'rgba(255,255,255,.05)');
  bgG.addColorStop(0.5, 'rgba(255,255,255,0)');
  bgG.addColorStop(1, 'rgba(0,0,0,.35)');
  ctx.fillStyle = bgG;
  ctx.fillRect(0, 0, W, H);

  // ---- Giant B/W portrait, full-bleed right -------------------------------------
  const hadi = await img('hadi-white.jpg'); // 1412×941, figure right, white panjabi, navy curtain left
  // crop to a square 941×941 around the figure: x 471..1412
  const [mono, mctx] = makeCanvas(941, 941);
  mctx.drawImage(hadi, 471, 0, 941, 941, 0, 0, 941, 941);
  const gray = recolor(mono, [[0, '#060707'], [0.25, '#2b2e2c'], [0.5, '#7d837e'], [0.75, '#d9d6cc'], [1, '#ffffff']], { gamma: 1.12 });
  // layer: place right side at 700px, fade to bg on the left with a gradient mask
  const [layer, lctx] = makeCanvas(1080, 1080);
  lctx.drawImage(gray, 1080 - 760, 60, 760, 760);
  // fade the left edge of the portrait into the charcoal
  lctx.globalCompositeOperation = 'destination-out';
  const fade = lctx.createLinearGradient(280, 0, 620, 0);
  fade.addColorStop(0, 'rgba(0,0,0,1)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  lctx.fillStyle = fade;
  lctx.fillRect(0, 0, 1080, 1080);
  // fade the bottom edge too
  const fadeB = lctx.createLinearGradient(0, 760, 0, 860);
  fadeB.addColorStop(0, 'rgba(0,0,0,0)');
  fadeB.addColorStop(1, 'rgba(0,0,0,1)');
  lctx.fillStyle = fadeB;
  lctx.fillRect(0, 700, 1080, 380);
  lctx.globalCompositeOperation = 'source-over';
  ctx.drawImage(layer, 0, 0);
  // red duotone tint over the portrait's shadow areas (screen red gradient)
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  const tint = ctx.createLinearGradient(400, 0, 1080, 0);
  tint.addColorStop(0, 'rgba(244,42,65,0)');
  tint.addColorStop(1, 'rgba(244,42,65,.28)');
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // ---- Issue strip (top) --------------------------------------------------------
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, 64);
  text(ctx, 'বিশেষ সংখ্যা', 46, 42, { family: 'HindSB', weight: 600, size: 24, fill: BG, ls: 2 });
  ctx.fillStyle = RED;
  ctx.fillRect(214, 20, 6, 26);
  text(ctx, 'মহান বিজয় দিবস', 232, 42, { family: 'HindSB', weight: 600, size: 24, fill: BG, ls: 1 });
  text(ctx, '১৬.১২.২০২৬  •  ঢাকা', W - 46, 42, { family: 'HindSB', weight: 500, size: 23, fill: BG, align: 'right', ls: 1 });

  // ---- Kicker ---------------------------------------------------------------------
  ctx.fillStyle = RED;
  ctx.fillRect(46, 118, 10, 10);
  text(ctx, 'প্রচ্ছদ প্রতিবেদন', 70, 130, { family: 'HindSB', weight: 600, size: 24, fill: RED, ls: 3 });
  text(ctx, 'NOIR EDITION — VOL. 55', 70, 162, { family: 'BarlowSemi', weight: 600, size: 20, fill: GREY, ls: 3 });

  // ---- Headline: big white serif ------------------------------------------------
  text(ctx, 'মহান', 42, 300, { family: 'NSerif', weight: 800, size: 156, fill: PAPER });
  text(ctx, 'বিজয়', 42, 456, { family: 'NSerif', weight: 800, size: 156, fill: PAPER });
  // "দিবস" with red period
  const wD = text(ctx, 'দিবস', 42, 612, { family: 'NSerif', weight: 800, size: 156, fill: PAPER });
  ctx.fillStyle = RED;
  circle(ctx, 42 + wD + 26, 596, 17);
  ctx.fill();

  // dek
  text(ctx, 'স্বাধীনতার ৫৫ বছরে', 46, 680, { family: 'TiroI', size: 46, fill: PAPER });
  text(ctx, 'শহীদ ওসমান হাদির স্মরণে', 46, 734, { family: 'TiroI', size: 46, fill: RED });

  // rule + date block
  ctx.fillStyle = 'rgba(244,240,230,.45)';
  ctx.fillRect(46, 772, 330, 1.5);
  text(ctx, '16', 46, 838, { family: 'Bebas', size: 60, fill: PAPER, ls: 3 });
  text(ctx, 'DECEMBER', 128, 838, { family: 'Bebas', size: 60, fill: PAPER, ls: 3 });
  text(ctx, 'victory day of bangladesh', 46, 866, { family: 'BarlowSemi', weight: 600, size: 21, fill: GREY, ls: 3 });

  // small flag chip
  ctx.save();
  ctx.translate(46, 892);
  ctx.fillStyle = '#0A6A4E';
  rr(ctx, 0, 0, 96, 58, 4); ctx.fill();
  ctx.fillStyle = RED;
  circle(ctx, 44, 29, 19); ctx.fill();
  ctx.restore();
  text(ctx, '১৯৭১ — ২০২৬  •  ৫৫ বছর', 162, 930, { family: 'HindSB', weight: 600, size: 27, fill: PAPER });
  text(ctx, 'মহান মুক্তিযুদ্ধের চেতনায়', 162, 964, { family: 'HindSB', weight: 500, size: 23, fill: GREY });

  // ---- Quote block (bottom-right white slab) --------------------------------------
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  ctx.fillStyle = PAPER;
  rr(ctx, 520, 800, 514, 234, 6);
  ctx.fill();
  ctx.restore();
  // red quote bar
  ctx.fillStyle = RED;
  ctx.fillRect(520, 800, 8, 234);
  text(ctx, '“', 560, 890, { family: 'Playfair', weight: 700, size: 130, fill: RED });
  text(ctx, 'দাসত্বই যে জমিনের নিশ্চল নিয়তি,', 606, 862, { family: 'NSerif', weight: 700, size: 34, fill: BG });
  text(ctx, 'লড়াই-ই সেখানে সর্বোত্তম ইবাদত।”', 606, 906, { family: 'NSerif', weight: 700, size: 34, fill: BG });
  text(ctx, '— শহীদ শরিফ ওসমান হাদি', 606, 960, { family: 'HindSB', weight: 600, size: 25, fill: RED });
  text(ctx, 'মুখপাত্র, ইনকিলাব মঞ্চ  •  শহাদাত: ১৮ ডিসেম্বর ২০২৫', 562, 1000, { family: 'HindSB', weight: 500, size: 21, fill: 'rgba(17,19,18,.72)' });

  // brand
  brandMark(ctx, 46, 1014, { color: PAPER, alpha: 0.85, size: 24 });
  text(ctx, 'রূপসী বাংলা  •  বিজয় সংখ্যা', 46, 1044, { family: 'HindSB', weight: 500, size: 20, fill: GREY });

  // ---- Finishing ---------------------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.16, strength: 44, seed: 71 });
  vignette(ctx, W, H, { strength: 0.42, inner: 0.55 });
}
