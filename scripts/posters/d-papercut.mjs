// 04 — কাগজ-কাট সূর্যোদয় / Layered Paper-cut
import {
  C, SIZE, rng, text, fitSize, rr, circle, applyGrain, paperFibers, img, brandMark, polygon, shapla, dove,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster04(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(404);
  const NIGHT = '#0B2E24';
  const CREAM = '#F5EBD4';

  // ---- Deep green paper background with cut-out rays ---------------------
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#06231B');
  bg.addColorStop(0.55, '#0C3529');
  bg.addColorStop(1, '#123E2F');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // concentric paper-cut arcs radiating from the top centre
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,.045)';
  for (let i = 0; i < 22; i++) {
    ctx.lineWidth = 2;
    circle(ctx, W / 2, -140, 300 + i * 64);
    ctx.stroke();
  }
  ctx.restore();
  // corner paper "leaves"
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(a);
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.028)' : 'rgba(0,0,0,.10)';
    polygon(ctx, [[0, 0], [1400, -70], [1400, 70]]);
    ctx.fill();
    ctx.restore();
  }
  applyGrain(ctx, W, H, { alpha: 0.13, strength: 44, seed: 31 });

  // ---- Paper frame card ---------------------------------------------------
  const cardX = 76, cardY = 262, cardW = W - 152, cardH = 548;
  ctx.save();
  // drop shadow of card
  ctx.shadowColor = 'rgba(0,0,0,.55)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 22;
  ctx.fillStyle = CREAM;
  rr(ctx, cardX, cardY, cardW, cardH, 26);
  ctx.fill();
  ctx.restore();

  // illustration inside the frame (cover)
  const art = await img('illu-papercut-monument.png'); // 928 × 1152
  ctx.save();
  rr(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
  ctx.clip();
  const sc = Math.max((cardW - 32) / art.width, (cardH - 32) / art.height);
  const dw = art.width * sc, dh = art.height * sc;
  ctx.drawImage(art, cardX + 16 + ((cardW - 32) - dw) / 2, cardY + 16 - 10, dw, dh);
  // warm inner vignette
  const vg = ctx.createRadialGradient(W / 2, cardY + cardH / 2, 120, W / 2, cardY + cardH / 2, 560);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(20,8,0,.35)');
  ctx.fillStyle = vg;
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.restore();
  // inner paper mat line
  ctx.strokeStyle = 'rgba(11,46,36,.22)'; ctx.lineWidth = 2;
  rr(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
  ctx.stroke();
  // torn-paper corner accents (gold)
  for (const [px, py, sx, sy] of [[cardX, cardY, 1, 1], [cardX + cardW, cardY, -1, 1], [cardX, cardY + cardH, 1, -1], [cardX + cardW, cardY + cardH, -1, -1]]) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(sx, sy);
    ctx.fillStyle = C.gold;
    polygon(ctx, [[0, -8], [64, -8], [0, 64]]);
    ctx.fill();
    ctx.fillStyle = C.red;
    polygon(ctx, [[0, 10], [40, 10], [0, 50]]);
    ctx.fill();
    ctx.restore();
  }

  // ---- Top header ---------------------------------------------------------
  // small paper ribbon
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
  ctx.fillStyle = C.red;
  rr(ctx, 76, 64, 380, 56, 28); ctx.fill();
  ctx.restore();
  text(ctx, 'মহান বিজয় দিবস', 104, 102, { family: 'HindSB', weight: 600, size: 28, fill: CREAM });
  text(ctx, '১৬ ডিসেম্বর ২০২৬  •  ৫৫ বছর', W - 80, 102, { family: 'HindSB', weight: 600, size: 27, fill: 'rgba(245,235,212,.92)', align: 'right' });

  // ---- Headline over the top -------------------------------------------------
  const big = 'মহান বিজয় দিবস';
  const bs = fitSize(ctx, big, { family: 'NSerif', weight: 800, size: 92 }, W - 160);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  text(ctx, big, 78, 228, { family: 'NSerif', weight: 800, size: bs, grad: ['#FFF7E2', '#F0CE85', '#D9A441'] });
  ctx.restore();
  // right-hand mini caption beside the ribbon
  text(ctx, 'সূর্য ওঠে স্বাধীনতা হয়ে', W - 80, 196, { family: 'TiroI', size: 26, fill: 'rgba(245,235,212,.0)', align: 'right' });

  // ---- Bottom area: paper-cut strips ----------------------------------------
  const stripY = 836;
  // layered torn paper strips
  const strip = (y, color, amp, seed, alpha = 1) => {
    const sr = rng(seed);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(0,0,0,.4)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = -6;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, y);
    let x = 0;
    while (x < W) {
      const step = 70 + sr() * 90;
      const nx = Math.min(W, x + step);
      ctx.quadraticCurveTo((x + nx) / 2, y + (sr() - 0.5) * amp, nx, y + (sr() - 0.5) * amp * 0.5);
      x = nx;
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  strip(stripY + 44, '#0E3A2C', 26, 7);
  strip(stripY + 12, '#14503C', 22, 5);
  strip(stripY - 16, '#1C614A', 26, 3);

  // ---- Bottom content ------------------------------------------------------
  // left: heading + tribute
  text(ctx, 'শ্রদ্ধাঞ্জলি', 78, 900, { family: 'HindSB', weight: 600, size: 24, fill: C.goldLight, ls: 3 });
  text(ctx, META.hadiName, 78, 962, { family: 'NSerif', weight: 800, size: 58, fill: '#FFF8E8' });
  text(ctx, 'শহাদাত: ১৮ ডিসেম্বর ২০২৫  •  বিজয়ের চেতনায় অমর', 80, 1004, { family: 'HindSB', weight: 500, size: 27, fill: 'rgba(245,235,212,.85)' });
  text(ctx, '“' + META.hadiQuote + '”', 80, 1054, { family: 'TiroI', size: 22, fill: 'rgba(245,235,212,.72)' });

  // right: waving flag (paper-cut)
  ctx.save();
  ctx.translate(W - 250, 880);
  ctx.rotate(-0.08);
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
  ctx.fillStyle = C.green;
  rr(ctx, 0, 0, 200, 120, 10); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = C.red;
  circle(ctx, 92, 60, 40); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3;
  rr(ctx, 0, 0, 200, 120, 10); ctx.stroke();
  ctx.restore();
  // pole
  ctx.fillStyle = '#D9A441';
  rr(ctx, W - 258, 880, 8, 150, 4); ctx.fill();

  brandMark(ctx, W - 80, 1056, { align: 'right', color: CREAM, alpha: 0.9, size: 24 });

  // ---- Finishing ----------------------------------------------------------
  paperFibers(ctx, W, H, { seed: 77, count: 420, alpha: 0.035, color: '#ffffff' });
}
