// 03 — রাইসোগ্রাফ হাফটোন / Risograph Halftone
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, paperFibers,
  img, makeCanvas, brandMark,
} from '../lib/core.mjs';

export default async function poster03(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(303);
  const PAPER = '#F4EBD7';
  const ORANGE = '#FF5A3C';   // riso fluorescent orange
  const GREEN = '#0F7B5B';    // riso teal-green
  const INK = '#153B31';

  // ---- Paper -----------------------------------------------------------
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  paperFibers(ctx, W, H, { seed: 44, count: 1100, alpha: 0.06, color: '#5b4322' });

  // ---- Giant riso disc (ghost green + orange, multiply) -------------------
  const cx = 540, cy = 540, R = 296;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = 'rgba(15,123,91,.88)';
  circle(ctx, cx - 12, cy + 10, R);
  ctx.fill();
  ctx.fillStyle = ORANGE;
  circle(ctx, cx, cy, R);
  ctx.fill();
  ctx.restore();
  // riso drum streaks inside the disc
  ctx.save();
  circle(ctx, cx, cy, R);
  ctx.clip();
  for (let i = 0; i < 56; i++) {
    const yy = cy - R + i * (R * 2 / 56);
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(120,20,10,.06)';
    ctx.fillRect(cx - R, yy, R * 2, R * 2 / 56);
  }
  ctx.restore();

  // ---- Hadi cutout (duotone riso) ----------------------------------------
  const hadi = await img('illu-hadi-1-cutout.png'); // 1264×842, red disc, figure centered
  const S = 660;
  const [cut, cctx] = makeCanvas(S, S);
  cctx.fillStyle = PAPER; cctx.fillRect(0, 0, S, S);
  const sc = (S / 842) * 1.04;
  cctx.drawImage(hadi, (S - hadi.width * sc) / 2 - 34 * sc, (S - hadi.height * sc) / 2 + 8, hadi.width * sc, hadi.height * sc);
  const src = cctx.getImageData(0, 0, S, S).data;
  const [duo, dctx] = makeCanvas(S, S);
  const did = dctx.createImageData(S, S);
  const dp = did.data;
  const ramp = [[0.0, [13, 58, 45]], [0.3, [15, 110, 84]], [0.5, [232, 92, 54]], [0.7, [255, 150, 104]], [0.86, [244, 235, 215]], [1.0, [244, 235, 215]]];
  const pick = (t) => {
    for (let i = 0; i < ramp.length - 1; i++) {
      if (t <= ramp[i + 1][0]) {
        const a = ramp[i], b = ramp[i + 1];
        const k = (t - a[0]) / (b[0] - a[0]);
        return [a[1][0] + (b[1][0] - a[1][0]) * k, a[1][1] + (b[1][1] - a[1][1]) * k, a[1][2] + (b[1][2] - a[1][2]) * k];
      }
    }
    return ramp[ramp.length - 1][1];
  };
  for (let i = 0; i < S * S; i++) {
    const rr0 = src[i * 4], gg = src[i * 4 + 1], bb = src[i * 4 + 2], aa = src[i * 4 + 3];
    if (aa < 40) { dp[i * 4] = 244; dp[i * 4 + 1] = 235; dp[i * 4 + 2] = 215; dp[i * 4 + 3] = 255; continue; }
    const lum = (0.2126 * rr0 + 0.7152 * gg + 0.0722 * bb) / 255;
    const col = pick(1 - lum);
    dp[i * 4] = col[0]; dp[i * 4 + 1] = col[1]; dp[i * 4 + 2] = col[2]; dp[i * 4 + 3] = 255;
  }
  dctx.putImageData(did, 0, 0);

  ctx.save();
  circle(ctx, cx, cy, R);
  ctx.clip();
  ctx.fillStyle = '#F6D9B8';
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.drawImage(duo, cx - R + 12, cy - R - 4, R * 2, R * 2);
  ctx.restore();
  // keyline, slightly misregistered
  ctx.strokeStyle = INK; ctx.lineWidth = 5;
  circle(ctx, cx + 4, cy + 4, R + 14); ctx.stroke();

  // ---- Riso grain + speckle over the whole piece --------------------------
  applyGrain(ctx, W, H, { alpha: 0.20, strength: 58, seed: 14 });
  const sp = rng(55);
  ctx.save();
  for (let i = 0; i < 700; i++) {
    ctx.globalAlpha = 0.05 + sp() * 0.09;
    ctx.fillStyle = i % 2 ? '#1b3a30' : '#ff6a4d';
    circle(ctx, sp() * W, sp() * H, 0.8 + sp() * 1.8);
    ctx.fill();
  }
  ctx.restore();

  // ---- Printer's marks ---------------------------------------------------
  const reg = (x, y) => {
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    circle(ctx, x, y, 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 18, y); ctx.lineTo(x + 18, y); ctx.moveTo(x, y - 18); ctx.lineTo(x, y + 18); ctx.stroke();
    ctx.fillStyle = ORANGE; circle(ctx, x - 24, y, 5.5); ctx.fill();
    ctx.fillStyle = GREEN; circle(ctx, x + 24, y, 5.5); ctx.fill();
    ctx.restore();
  };
  reg(66, 66); reg(W - 66, 66);

  // ---- Top header --------------------------------------------------------
  ctx.fillStyle = INK;
  rr(ctx, 112, 50, 372, 50, 25); ctx.fill();
  text(ctx, 'মহান বিজয় দিবস  •  ১৬.১২.২০২৬', 298, 83, { family: 'HindSB', weight: 600, size: 23, fill: PAPER, align: 'center', ls: 0.5 });
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  rr(ctx, W - 112 - 232, 50, 232, 50, 25); ctx.stroke();
  text(ctx, 'বিজয়ের ৫৫ বছর', W - 112 - 116, 83, { family: 'HindSB', weight: 600, size: 23, fill: INK, align: 'center' });

  // ---- Headline "বিজয়" across the top of the disc ------------------------
  const hl = 'বিজয়';
  const hs = fitSize(ctx, hl, { family: 'Baloo', weight: 900, size: 236 }, 600);
  // green misregistered shadow
  text(ctx, hl, 70, 352, { family: 'Baloo', weight: 900, size: hs, fill: 'rgba(15,123,91,.92)' });
  // cream fill with ink keyline
  text(ctx, hl, 60, 340, { family: 'Baloo', weight: 900, size: hs, fill: PAPER, stroke: INK, strokeW: 9 });
  // orange offset pinstripe
  text(ctx, hl, 60, 340, { family: 'Baloo', weight: 900, size: hs, fill: 'rgba(255,90,60,.30)' });

  // stamp "৫৫" in the free corner right of the disc
  ctx.save();
  ctx.translate(W - 178, 612);
  ctx.rotate(0.12);
  ctx.fillStyle = ORANGE;
  circle(ctx, 0, 0, 82); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  circle(ctx, 0, 0, 82); ctx.stroke();
  text(ctx, '৫৫', 0, 8, { family: 'Baloo', weight: 900, size: 72, fill: PAPER, align: 'center' });
  text(ctx, 'বছর', 0, 46, { family: 'HindSB', weight: 600, size: 19, fill: PAPER, align: 'center' });
  ctx.restore();

  // small riso flag block, left of the disc
  ctx.save();
  ctx.translate(66, 700);
  ctx.rotate(-0.06);
  ctx.fillStyle = GREEN; rr(ctx, 0, 0, 150, 90, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,90,60,.95)'; circle(ctx, 70, 50, 31); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; rr(ctx, -7, -7, 164, 104, 4); ctx.stroke();
  ctx.restore();
  text(ctx, '১৬ ডিসেম্বর', 70, 662, { family: 'HindSB', weight: 600, size: 26, fill: INK, ls: 1 });
  text(ctx, '১৯৭১ — ২০২৬', 70, 840, { family: 'HindSB', weight: 600, size: 25, fill: INK, ls: 1 });

  // vertical caption right edge
  ctx.save();
  ctx.translate(W - 44, 380);
  ctx.rotate(Math.PI / 2);
  text(ctx, 'অবিরাম এগিয়ে চলা', 0, 0, { family: 'HindSB', weight: 600, size: 25, fill: 'rgba(21,59,49,.8)', align: 'left', ls: 2 });
  ctx.restore();

  // ---- Bottom band ---------------------------------------------------------
  ctx.fillStyle = INK;
  ctx.fillRect(0, 872, W, H - 872);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, 872, W, 10);
  // headline in band
  text(ctx, 'শুভেচ্ছা ও শ্রদ্ধা', 66, 966, { family: 'Baloo', weight: 900, size: 70, fill: PAPER });
  text(ctx, 'অসাম্প্রদায়িক, গণতান্ত্রিক বাংলাদেশ গড়ার অঙ্গীকার', 68, 1008, { family: 'HindSB', weight: 500, size: 23, fill: 'rgba(244,235,215,.82)' });
  text(ctx, 'বিজয়ের ৫৫ বছরে', 68, 1040, { family: 'HindSB', weight: 500, size: 23, fill: 'rgba(244,235,215,.82)' });
  // tribute, right side
  text(ctx, 'শ্রদ্ধাঞ্জলি', W - 66, 930, { family: 'HindSB', weight: 600, size: 20, fill: ORANGE, align: 'right', ls: 2.5 });
  text(ctx, 'শহীদ শরিফ ওসমান হাদি', W - 66, 970, { family: 'NSerif', weight: 800, size: 32, fill: PAPER, align: 'right' });
  brandMark(ctx, W - 66, 1034, { align: 'right', color: PAPER, alpha: 0.92, size: 24 });
}
