// 02 — কালি ও কাঠখোদাই / Ink & Woodcut
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, vignette, paperFibers,
  img, makeCanvas, halftone, recolor, brandMark, polygon,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster02(ctx) {
  const W = SIZE, H = SIZE;
  const PAPER = '#F1E6CE';
  const INK = '#1E3B2C';
  const RED = '#C5372E';
  const GREEN = '#0F6A4E';

  // ---- Paper -----------------------------------------------------------
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  const pg = ctx.createRadialGradient(W / 2, H * 0.45, 200, W / 2, H * 0.45, 840);
  pg.addColorStop(0, 'rgba(255,250,235,.6)');
  pg.addColorStop(1, 'rgba(146,116,66,.32)');
  ctx.fillStyle = pg;
  ctx.fillRect(0, 0, W, H);
  paperFibers(ctx, W, H, { seed: 33, count: 1500, alpha: 0.07, color: '#4a3416' });

  // ---- Frame (woodcut border) -------------------------------------------
  const M = 44;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  rr(ctx, M, M, W - M * 2, H - M * 2, 6);
  ctx.stroke();
  ctx.lineWidth = 2.2;
  rr(ctx, M + 14, M + 14, W - M * 2 - 28, H - M * 2 - 28, 4);
  ctx.stroke();
  for (const [cx, cy] of [[M + 14, M + 14], [W - M - 14, M + 14], [M + 14, H - M - 14], [W - M - 14, H - M - 14]]) {
    polygon(ctx, [[cx, cy - 13], [cx + 13, cy], [cx, cy + 13], [cx - 13, cy]]);
    ctx.fillStyle = RED; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }

  // ---- Top strip ---------------------------------------------------------
  ctx.fillStyle = INK;
  ctx.fillRect(M + 14, 80, W - M * 2 - 28, 58);
  text(ctx, 'মহান বিজয় দিবস  •  ১৬ ডিসেম্বর ২০২৬  •  বিজয়ের ৫৫ বছর', W / 2, 119, { family: 'HindSB', weight: 600, size: 26, fill: PAPER, align: 'center', ls: 1 });

  // ---- Sunburst disc behind the medallion ---------------------------------
  const cx = 540, cy = 634, R = 238;
  const discR = 312;
  ctx.save();
  circle(ctx, cx, cy, discR);
  ctx.clip();
  for (let i = 0; i < 44; i++) {
    if (i % 2) continue;
    const a0 = (i / 44) * Math.PI * 2, a1 = ((i + 1.15) / 44) * Math.PI * 2;
    ctx.fillStyle = 'rgba(197,55,46,.17)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a0) * 520, cy + Math.sin(a0) * 520);
    ctx.lineTo(cx + Math.cos(a1) * 520, cy + Math.sin(a1) * 520);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = i % 2 ? 'rgba(197,55,46,.55)' : 'rgba(30,59,44,.5)';
    ctx.lineWidth = i === 0 ? 7 : 2.2;
    circle(ctx, cx, cy, R + 16 + i * 26);
    ctx.stroke();
  }
  for (let i = 0; i < 54; i++) {
    const a = (i / 54) * Math.PI * 2;
    ctx.fillStyle = i % 4 === 0 ? RED : INK;
    circle(ctx, cx + Math.cos(a) * discR, cy + Math.sin(a) * discR, i % 4 === 0 ? 6.5 : 3.2);
    ctx.fill();
  }

  // ---- Hadi portrait — 3-tone woodcut (paper / red / ink) ----------------
  const hadi = await img('hadi-dark.jpg'); // 995×560; face ≈ x 460–770, y 10–300
  const S2 = 640;
  const crop = { x: 350, y: 0, w: 600, h: 560 };
  const [cut, cctx] = makeCanvas(S2, S2);
  cctx.fillStyle = '#f4efe2'; cctx.fillRect(0, 0, S2, S2);
  const sc = Math.max(S2 / crop.w, S2 / crop.h);
  cctx.drawImage(hadi, crop.x, crop.y, crop.w, crop.h, (S2 - crop.w * sc) / 2, (S2 - crop.h * sc) / 2, crop.w * sc, crop.h * sc);
  const src = cctx.getImageData(0, 0, S2, S2).data;
  // posterize into tones: INK (dark), RED (mid), paper (light)
  const [toned, tctx] = makeCanvas(S2, S2);
  const tid = tctx.createImageData(S2, S2);
  const tp = tid.data;
  const inkRGB = [30, 59, 44];
  const redRGB = [197, 55, 46];
  for (let i = 0; i < S2 * S2; i++) {
    const r0 = src[i * 4], g0 = src[i * 4 + 1], b0 = src[i * 4 + 2];
    const lum = (0.2126 * r0 + 0.7152 * g0 + 0.0722 * b0) / 255;
    let col = null;
    if (lum < 0.30) col = inkRGB;
    else if (lum < 0.52) col = redRGB;
    else if (lum < 0.64) col = [236, 206, 190];
    if (col) { tp[i * 4] = col[0]; tp[i * 4 + 1] = col[1]; tp[i * 4 + 2] = col[2]; tp[i * 4 + 3] = 255; }
  }
  tctx.putImageData(tid, 0, 0);
  // halftone dots for the mid band (texture)
  const gray = recolor(cut, [[0, '#000000'], [0.3, '#111111'], [0.55, '#c8c8c8'], [0.7, '#ffffff'], [1, '#ffffff']]);
  const dots = halftone(gray, S2, S2, { cell: 6.2, color: INK, angle: Math.PI / 5, threshold: 0.7 });
  ctx.save();
  circle(ctx, cx, cy, R);
  ctx.clip();
  ctx.fillStyle = '#EADFC6';
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.drawImage(toned, cx - R, cy - R, R * 2, R * 2);
  ctx.globalAlpha = 0.32;
  ctx.drawImage(dots, cx - R, cy - R, R * 2, R * 2);
  ctx.globalAlpha = 1;
  ctx.restore();
  // medallion border
  ctx.strokeStyle = INK; ctx.lineWidth = 10;
  circle(ctx, cx, cy, R); ctx.stroke();
  ctx.strokeStyle = RED; ctx.lineWidth = 2.6;
  circle(ctx, cx, cy, R + 10); ctx.stroke();

  // ---- Hand-drawn flag (left side, under the medallion) -----------------
  ctx.save();
  ctx.translate(88, 664);
  ctx.scale(0.62, 0.62);
  ctx.rotate(-0.10);
  ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -96); ctx.lineTo(-16, 286); ctx.stroke();
  ctx.fillStyle = RED; circle(ctx, -16, -106, 13); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  const cloth = () => {
    ctx.beginPath();
    ctx.moveTo(-12, -88);
    ctx.bezierCurveTo(64, -112, 140, -64, 222, -86);
    ctx.bezierCurveTo(210, -34, 238, 16, 222, 68);
    ctx.bezierCurveTo(140, 90, 64, 40, -12, 60);
    ctx.closePath();
  };
  cloth(); ctx.fillStyle = GREEN; ctx.fill();
  ctx.save(); cloth(); ctx.clip();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(108, -12, 55, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(11,40,28,.5)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(10 + i * 24, -120 + (i % 3) * 8);
    ctx.quadraticCurveTo(16 + i * 24, -10, 4 + i * 22, 100);
    ctx.stroke();
  }
  ctx.restore();
  cloth(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();

  // ---- Headline -----------------------------------------------------------
  const hl = 'বিজয় দিবস';
  const hlSize = fitSize(ctx, hl, { family: 'Atma', weight: 700, size: 158 }, 880);
  ctx.save();
  ctx.shadowColor = RED; ctx.shadowBlur = 0; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 6;
  text(ctx, hl, W / 2, 262, { family: 'Atma', weight: 700, size: hlSize, fill: RED, align: 'center' });
  ctx.restore();
  text(ctx, hl, W / 2, 262, { family: 'Atma', weight: 700, size: hlSize, fill: INK, align: 'center' });
  text(ctx, 'বিজয়ের ৫৫ বছরে শ্রদ্ধা ও অঙ্গীকার  •  ১৬ ডিসেম্বর ২০২৬', W / 2, 304, { family: 'HindSB', weight: 500, size: 26, fill: 'rgba(30,59,44,.88)', align: 'center', ls: 0.5 });

  // vertical side note on the right edge
  ctx.save();
  ctx.translate(W - 78, 640);
  ctx.rotate(Math.PI / 2);
  text(ctx, 'মহান মুক্তিযুদ্ধের চেতনায়', 0, 0, { family: 'Tiro', size: 24, fill: 'rgba(30,59,44,.72)', align: 'center', ls: 2 });
  ctx.restore();

  // ---- Bottom plaque --------------------------------------------------------
  ctx.fillStyle = INK;
  rr(ctx, M + 14, 1004, W - M * 2 - 28, 0, 0); // no-op guard
  ctx.fillRect(M + 14, 982, W - M * 2 - 28, 54);
  text(ctx, 'শ্রদ্ধাঞ্জলি — শহীদ শরিফ ওসমান হাদি', 88, 1017, { family: 'HindSB', weight: 600, size: 26, fill: PAPER });
  text(ctx, 'শহাদাত: ১৮ ডিসেম্বর ২০২৫', W - 88, 1017, { family: 'HindSB', weight: 500, size: 23, fill: 'rgba(241,230,206,.78)', align: 'right' });

  // ---- Finishing -------------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.16, strength: 46, seed: 9 });
  vignette(ctx, W, H, { strength: 0.30, inner: 0.55, color: '40,25,8' });
}
