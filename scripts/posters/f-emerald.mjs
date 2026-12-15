// 06 — পান্না সবুজ গৌরব / Emerald Luxe Gold
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, paperFibers, vignette,
  brandMark, polygon, starPath, makeFlag, drawWavingFlag, monument, img, dove,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster06(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(606);
  const GOLD = '#D9A441';
  const GOLD_L = '#F7E3A6';
  const GOLD_D = '#9A6E22';
  const CREAM = '#F6EFDF';
  const G_HI = '#0F5B44';

  // ---- Emerald field --------------------------------------------------------
  const bg = ctx.createRadialGradient(W / 2, 420, 60, W / 2, 500, 760);
  bg.addColorStop(0, '#0E5A43');
  bg.addColorStop(0.45, '#0A4636');
  bg.addColorStop(0.8, '#062E24');
  bg.addColorStop(1, '#041F18');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // subtle damask motif grid
  ctx.save();
  ctx.strokeStyle = 'rgba(217,164,65,.07)';
  ctx.fillStyle = 'rgba(217,164,65,.06)';
  for (let gy = 0; gy < 10; gy++) {
    for (let gx = 0; gx < 10; gx++) {
      const px = 60 + gx * 108 + (gy % 2 ? 54 : 0), py = 60 + gy * 108;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-11, -11, 22, 22);
      circle(ctx, 0, 0, 4); ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
  applyGrain(ctx, W, H, { alpha: 0.10, strength: 40, seed: 61 });

  // ---- Gold frame -------------------------------------------------------------
  const M = 40;
  const goldStroke = (lw) => {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, GOLD_L); g.addColorStop(0.3, GOLD); g.addColorStop(0.55, GOLD_L); g.addColorStop(0.8, GOLD_D); g.addColorStop(1, GOLD);
    ctx.strokeStyle = g; ctx.lineWidth = lw;
  };
  goldStroke(3.5); rr(ctx, M, M, W - M * 2, H - M * 2, 10); ctx.stroke();
  goldStroke(1.4); rr(ctx, M + 12, M + 12, W - M * 2 - 24, H - M * 2 - 24, 6); ctx.stroke();
  // corner ornaments
  const corner = (cx, cy, sx, sy) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    goldStroke(2.4);
    ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(0, 0, 40, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 40); ctx.quadraticCurveTo(14, 14, 40, 14); ctx.stroke();
    ctx.fillStyle = GOLD;
    circle(ctx, 10, 10, 4.5); ctx.fill();
    // leaf
    ctx.beginPath(); ctx.moveTo(40, 0); ctx.quadraticCurveTo(66, 4, 74, 22); ctx.quadraticCurveTo(52, 20, 40, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(4, 66, 22, 74); ctx.quadraticCurveTo(20, 52, 0, 40); ctx.fill();
    ctx.restore();
  };
  corner(M + 12, M + 12, 1, 1);
  corner(W - M - 12, M + 12, -1, 1);
  corner(M + 12, H - M - 12, 1, -1);
  corner(W - M - 12, H - M - 12, -1, -1);

  // ---- Top crest ---------------------------------------------------------------
  // small gold ring with monument glyph
  const crestY = 128;
  ctx.save();
  goldStroke(2.2);
  circle(ctx, W / 2, crestY, 34); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.fillStyle = GOLD;
  for (let i = 0; i < 3; i++) {
    const hgt = [22, 34, 22][i];
    const px = W / 2 + (i - 1) * 14;
    polygon(ctx, [[px, crestY - hgt + 8], [px - 7, crestY + 12], [px + 7, crestY + 12]]);
    ctx.fill();
  }
  ctx.restore();
  // flanking lines
  goldStroke(1.4);
  ctx.beginPath(); ctx.moveTo(140, crestY); ctx.lineTo(W / 2 - 56, crestY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W / 2 + 56, crestY); ctx.lineTo(W - 140, crestY); ctx.stroke();
  ctx.fillStyle = GOLD;
  for (const dx of [-1, 1]) {
    polygon(ctx, [[W / 2 + dx * 108, crestY - 6], [W / 2 + dx * 118, crestY], [W / 2 + dx * 108, crestY + 6], [W / 2 + dx * 98, crestY]]);
    ctx.fill();
  }

  // ---- Gold sun-line + monument ---------------------------------------------
  const sunX = W / 2, sunY = 588, sunR = 236;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 420);
  sunGlow.addColorStop(0, 'rgba(247,227,166,.30)');
  sunGlow.addColorStop(0.5, 'rgba(217,164,65,.10)');
  sunGlow.addColorStop(1, 'rgba(217,164,65,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, W, H);

  // thin gold rays
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const len = (i % 2 ? 150 : 210) + r() * 30;
    const r0 = sunR + 26, r1 = sunR + 26 + len;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(247,227,166,.5)' : 'rgba(217,164,65,.30)';
    ctx.lineWidth = i % 6 === 0 ? 2 : 1.1;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * r0, sunY + Math.sin(a) * r0);
    ctx.lineTo(sunX + Math.cos(a) * r1, sunY + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();
  // sun disc rings
  goldStroke(3); circle(ctx, sunX, sunY, sunR); ctx.stroke();
  goldStroke(1.2); circle(ctx, sunX, sunY, sunR - 12); ctx.stroke();
  ctx.save();
  ctx.strokeStyle = 'rgba(247,227,166,.35)'; ctx.lineWidth = 1;
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * 40, sunY + Math.sin(a) * 40);
    ctx.lineTo(sunX + Math.cos(a) * (sunR - 16), sunY + Math.sin(a) * (sunR - 16));
    ctx.stroke();
  }
  ctx.restore();
  // inner filled disc
  const discG = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
  discG.addColorStop(0, 'rgba(247,227,166,.20)');
  discG.addColorStop(1, 'rgba(217,164,65,.04)');
  circle(ctx, sunX, sunY, sunR - 12); ctx.fillStyle = discG; ctx.fill();

  // monument silhouette + gold edges
  const monBase = 852, monH = 470, monW = 640;
  const monFillL = ctx.createLinearGradient(0, monBase - monH, 0, monBase);
  monFillL.addColorStop(0, '#0C4F3B'); monFillL.addColorStop(1, '#07362A');
  monument(ctx, W / 2, monBase, monH, monW, { front: monFillL, back: '#0A4433', shade: 'rgba(0,0,0,.22)', groove: 'rgba(217,164,65,.30)', plinth: false });
  // gold outline edges
  ctx.save();
  goldStroke(2);
  const planes = 7;
  for (let i = 0; i < planes; i++) {
    const k = i / (planes - 1);
    const ph = monH * (1 - k * 0.70);
    const pw = monW * (0.20 + k * 0.80);
    ctx.beginPath(); ctx.moveTo(W / 2, monBase - ph); ctx.lineTo(W / 2 - pw / 2, monBase); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2, monBase - ph); ctx.lineTo(W / 2 + pw / 2, monBase); ctx.stroke();
  }
  // base line
  goldStroke(3);
  ctx.beginPath(); ctx.moveTo(W / 2 - monW / 2 - 14, monBase); ctx.lineTo(W / 2 + monW / 2 + 14, monBase); ctx.stroke();
  goldStroke(1.2);
  ctx.beginPath(); ctx.moveTo(W / 2 - monW / 2 - 30, monBase + 12); ctx.lineTo(W / 2 + monW / 2 + 30, monBase + 12); ctx.stroke();
  ctx.restore();

  // ---- Flag (top-left, waving, rich) -----------------------------------------
  const flag = makeFlag(1000, { shade: true });
  ctx.save();
  ctx.translate(126, 356);
  ctx.rotate(-0.20);
  drawWavingFlag(ctx, flag, 0, 0, 210, 126, { amp: 8, waves: 1.1, phase: 0.4, pinLeft: true, shadow: 0 });
  goldStroke(2.2); rr(ctx, 0, 0, 210, 126, 3); ctx.stroke();
  ctx.restore();

  // ---- Side years ---------------------------------------------------------------
  ctx.save();
  ctx.translate(104, 560);
  ctx.rotate(-Math.PI / 2);
  text(ctx, '1971', 0, 0, { family: 'Bebas', size: 64, fill: GOLD_L, align: 'center', ls: 10 });
  ctx.restore();
  ctx.save();
  ctx.translate(W - 104, 560);
  ctx.rotate(Math.PI / 2);
  text(ctx, '2026', 0, 0, { family: 'Bebas', size: 64, fill: GOLD_L, align: 'center', ls: 10 });
  ctx.restore();
  ctx.fillStyle = 'rgba(217,164,65,.65)';
  ctx.fillRect(102, 372, 2, 70);
  ctx.fillRect(W - 104, 372, 2, 70);

  // ---- Typography ---------------------------------------------------------------
  const goldGrad = ['#FBEFC4', '#E7BE66', '#B27F2C', '#E9C46F', '#FDF3D2'];
  // Main headline
  const hl = 'মহান বিজয় দিবস';
  const hs = fitSize(ctx, hl, { family: 'NSerif', weight: 800, size: 96 }, W - 190);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  text(ctx, hl, W / 2, 250, { family: 'NSerif', weight: 800, size: hs, grad: goldGrad, align: 'center' });
  ctx.restore();
  text(ctx, 'গৌরবের ৫৫ বছরে', W / 2, 306, { family: 'HindSB', weight: 600, size: 34, fill: 'rgba(246,239,223,.92)', align: 'center', ls: 2 });
  text(ctx, '১৬ ডিসেম্বর ২০২৬  •  বিজয় দিবস', W / 2, 348, { family: 'HindSB', weight: 500, size: 25, fill: 'rgba(247,227,166,.82)', align: 'center', ls: 1 });

  // "৫৫" gold numerals, layered behind the monument apex? place above the bottom area
  // Actually: put large gold "৫৫" centered just above the base
  // (kept subtle so the monument stays the hero)

  // ---- Bottom tribute panel ---------------------------------------------------
  // horizontal gold rule with diamond
  goldStroke(1.6);
  ctx.beginPath(); ctx.moveTo(120, 898); ctx.lineTo(W / 2 - 30, 898); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W / 2 + 30, 898); ctx.lineTo(W - 120, 898); ctx.stroke();
  ctx.fillStyle = GOLD;
  polygon(ctx, [[W / 2, 888], [W / 2 + 10, 898], [W / 2, 908], [W / 2 - 10, 898]]);
  ctx.fill();

  text(ctx, 'শ্রদ্ধাঞ্জলি', W / 2, 936, { family: 'HindSB', weight: 600, size: 22, fill: GOLD_L, align: 'center', ls: 5 });
  text(ctx, META.hadiName, W / 2, 990, { family: 'NSerif', weight: 800, size: 54, grad: goldGrad, align: 'center' });
  text(ctx, 'শহাদাত: ১৮ ডিসেম্বর ২০২৫  •  ১৯৭১-এর চেতনায় অমর', W / 2, 1032, { family: 'HindSB', weight: 500, size: 24, fill: 'rgba(246,239,223,.82)', align: 'center', ls: 0.5 });

  // small brand mark top-left inside frame
  brandMark(ctx, 86, 92, { color: GOLD_L, alpha: 0.9, size: 22 });

  // ---- Finishing ---------------------------------------------------------------
  vignette(ctx, W, H, { strength: 0.55, inner: 0.5 });
  paperFibers(ctx, W, H, { seed: 88, count: 240, alpha: 0.03, color: '#ffe9b0' });
}
