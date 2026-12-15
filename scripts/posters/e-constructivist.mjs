// 05 — বিপ্লবের লাল পোস্টার / Constructivist Red
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, paperFibers, vignette,
  img, makeCanvas, keyBackground, brandMark, polygon, starPath, drawWavingFlag, makeFlag,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster05(ctx) {
  const W = SIZE, H = SIZE;
  const RED = '#C9252C';
  const RED_DEEP = '#A31B25';
  const CREAM = '#F3E6CB';
  const GREEN = '#006A4E';
  const INK = '#0B1F1A';

  // ---- Cream paper base ---------------------------------------------------
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, W, H);
  paperFibers(ctx, W, H, { seed: 51, count: 900, alpha: 0.06, color: '#5a4322' });

  // ---- Red constructivist wedge (top) --------------------------------------
  ctx.fillStyle = RED;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, 470);
  ctx.lineTo(0, 640);
  ctx.closePath();
  ctx.fill();
  // darker red parallelogram
  ctx.fillStyle = RED_DEEP;
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.lineTo(W, 470);
  ctx.lineTo(W, 512);
  ctx.lineTo(0, 682);
  ctx.closePath();
  ctx.fill();
  // thin cream + green + ink beams
  ctx.fillStyle = CREAM;
  ctx.beginPath(); ctx.moveTo(0, 690); ctx.lineTo(W, 520); ctx.lineTo(W, 526); ctx.lineTo(0, 696); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GREEN;
  ctx.beginPath(); ctx.moveTo(0, 704); ctx.lineTo(W, 534); ctx.lineTo(W, 542); ctx.lineTo(0, 712); ctx.closePath(); ctx.fill();

  // ---- Hadi illustration (cutout, right side on the cream field) ------------
  const hadi = await img('illu-hadi-1-cutout.png'); // 1264×842
  const hW = 640, hH = (hadi.height / hadi.width) * hW;
  const hX = W - hW + 120, hY = 380;
  // green ring behind the figure (aligned with the red disc of the cutout)
  const sc = hW / hadi.width;
  const dcx = hX + 651 * sc, dcy = hY + 237 * sc, dR = 300 * sc;
  ctx.strokeStyle = GREEN; ctx.lineWidth = 6;
  circle(ctx, dcx, dcy, dR + 22); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  circle(ctx, dcx, dcy, dR + 36); ctx.stroke();
  ctx.drawImage(hadi, hX, hY, hW, hH);

  // ---- Flag ribbon behind the headline (upper-right diagonal) ---------------
  const flag = makeFlag(1000, { shade: true });
  ctx.save();
  ctx.translate(W - 120, 96);
  ctx.rotate(0.30);
  drawWavingFlag(ctx, flag, -340, -150, 560, 336, { amp: 22, waves: 1.2, phase: 0.5, pinLeft: true, shadow: 0 });
  ctx.restore();

  // ---- Headline -------------------------------------------------------------
  // top strip
  text(ctx, 'মহান বিজয় দিবস', 56, 62, { family: 'HindSB', weight: 600, size: 27, fill: CREAM, ls: 1.5 });
  text(ctx, '১৬ ডিসেম্বর ২০২৬', 56, 96, { family: 'HindSB', weight: 600, size: 23, fill: 'rgba(243,230,203,.75)', ls: 1 });

  const hl = 'জয় বাংলা';
  const hs = fitSize(ctx, hl, { family: 'Baloo', weight: 900, size: 208 }, 690);
  ctx.save();
  ctx.translate(54, 352);
  ctx.rotate(-0.045);
  ctx.shadowColor = 'rgba(30,8,5,.45)'; ctx.shadowBlur = 0; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 8;
  text(ctx, hl, 0, 0, { family: 'Baloo', weight: 900, size: hs, fill: CREAM });
  ctx.restore();

  // year block under the headline
  text(ctx, '১৯৭১ — ২০২৬', 58, 424, { family: 'HindSB', weight: 600, size: 36, fill: CREAM, ls: 2.5 });
  // red stamp: ৫৫
  ctx.save();
  ctx.translate(392, 414);
  ctx.rotate(-0.045);
  ctx.fillStyle = CREAM;
  rr(ctx, -78, -40, 156, 80, 6); ctx.fill();
  text(ctx, '৫৫ বছর', 0, 14, { family: 'Baloo', weight: 900, size: 46, fill: RED, align: 'center' });
  ctx.restore();

  // ---- Bottom-left text block ------------------------------------------------
  text(ctx, 'বিজয়ের', 58, 836, { family: 'Baloo', weight: 900, size: 108, fill: GREEN });
  text(ctx, 'শুভেচ্ছা', 58, 936, { family: 'Baloo', weight: 900, size: 108, fill: INK });
  ctx.fillStyle = RED;
  rr(ctx, 58, 960, 360, 8, 4); ctx.fill();

  text(ctx, 'শ্রদ্ধাঞ্জলি', 58, 1002, { family: 'HindSB', weight: 600, size: 22, fill: RED, ls: 3 });
  text(ctx, META.hadiName, 58, 1044, { family: 'NSerif', weight: 800, size: 36, fill: INK });

  // ---- Right-bottom star + slogan ---------------------------------------------
  starPath(ctx, W - 96, 922, 5, 34, 14, -Math.PI / 2);
  ctx.fillStyle = RED; ctx.fill();
  ctx.save();
  ctx.translate(W - 56, 980);
  ctx.rotate(-0.02);
  text(ctx, 'বাংলাদেশ', 0, 0, { family: 'Baloo', weight: 900, size: 40, fill: GREEN, align: 'right' });
  text(ctx, 'অমর হোক', 0, 42, { family: 'Baloo', weight: 900, size: 40, fill: INK, align: 'right' });
  ctx.restore();

  brandMark(ctx, W - 56, 1052, { align: 'right', color: INK, alpha: 0.8, size: 22 });

  // ---- Finishing ---------------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.15, strength: 50, seed: 23 });
  vignette(ctx, W, H, { strength: 0.30, inner: 0.55, color: '30,10,5' });
}
