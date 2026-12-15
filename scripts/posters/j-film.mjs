// 10 — শ্রদ্ধা: সিনেমা পোস্টার / Cinematic Tribute Poster
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, vignette, paperFibers,
  brandMark, polygon, starPath, img, makeCanvas, monument, drawWavingFlag, makeFlag,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster10(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(1010);
  const GOLD = '#E8B64C';
  const GOLD_L = '#FFE3A0';
  const GOLD_D = '#9C6B1F';
  const CREAM = '#F6EFDF';
  const RED = '#E8203A';

  // ---- Deep cinematic field ------------------------------------------------------
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#03110D');
  bg.addColorStop(0.45, '#0A2A20');
  bg.addColorStop(0.75, '#071C15');
  bg.addColorStop(1, '#020A08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // ---- Warm spot glow behind the hero --------------------------------------------
  const heroX = W / 2, heroY = 420;
  const glow = ctx.createRadialGradient(heroX, heroY, 40, heroX, heroY, 560);
  glow.addColorStop(0, 'rgba(255,196,110,.42)');
  glow.addColorStop(0.35, 'rgba(232,130,60,.18)');
  glow.addColorStop(0.7, 'rgba(232,60,60,.06)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // god rays from above
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI * 0.5 + (i - 7.5) * 0.11 + (r() - 0.5) * 0.03;
    const spread = 0.02 + r() * 0.035;
    const g = ctx.createLinearGradient(heroX, -80, heroX + Math.cos(a) * 900, -80 + Math.sin(a) * 900 + 700);
    g.addColorStop(0, 'rgba(255,214,140,.16)');
    g.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(heroX, -80);
    ctx.lineTo(heroX + Math.cos(a - spread) * 1400, -80 + Math.sin(a - spread) * 1400 + 700);
    ctx.lineTo(heroX + Math.cos(a + spread) * 1400, -80 + Math.sin(a + spread) * 1400 + 700);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // ---- Thin gold monument outline far behind --------------------------------------
  ctx.save();
  const monBase = 800, monH = 500, monW = 720;
  ctx.strokeStyle = 'rgba(232,182,76,.42)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 7; i++) {
    const k = i / 6;
    const ph = monH * (1 - k * 0.66);
    const pw = monW * (0.18 + k * 0.82);
    ctx.beginPath(); ctx.moveTo(heroX, monBase - ph); ctx.lineTo(heroX - pw / 2, monBase); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(heroX, monBase - ph); ctx.lineTo(heroX + pw / 2, monBase); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232,182,76,.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(heroX - monW / 2 - 18, monBase); ctx.lineTo(heroX + monW / 2 + 18, monBase); ctx.stroke();
  ctx.restore();
  // horizon glow line
  const hline = ctx.createLinearGradient(0, 0, W, 0);
  hline.addColorStop(0, 'rgba(232,182,76,0)');
  hline.addColorStop(0.5, 'rgba(255,214,140,.75)');
  hline.addColorStop(1, 'rgba(232,182,76,0)');
  ctx.fillStyle = hline;
  ctx.fillRect(0, monBase, W, 2.4);

  // ---- Waving flags framing the top corners ----------------------------------------
  const flag = makeFlag(1000, { shade: true });
  drawWavingFlag(ctx, flag, -70, 78, 330, 198, { amp: 16, waves: 1.15, phase: 1.2, pinLeft: true, angle: -0.12 });
  drawWavingFlag(ctx, flag, W - 260, 78, 330, 198, { amp: 16, waves: 1.15, phase: 2.1, pinLeft: false, angle: 0.12 });

  // ---- Hero illustration (papercut-style Hadi with red disc halo) --------------------
  const hadi = await img('illu-hadi-1-cutout.png'); // 1264×842
  const hW = 780, hH = (842 / 1264) * hW;
  const hX = (W - hW) / 2 - 8, hY = 292;
  // halo ring behind the disc
  ctx.save();
  ctx.strokeStyle = 'rgba(255,227,160,.5)'; ctx.lineWidth = 2;
  circle(ctx, hX + 651 * (hW / 1264), hY + 237 * (hW / 1264), 300 * (hW / 1264) + 26); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,182,76,.3)'; ctx.lineWidth = 1.2;
  circle(ctx, hX + 651 * (hW / 1264), hY + 237 * (hW / 1264), 300 * (hW / 1264) + 46); ctx.stroke();
  ctx.restore();
  // soft dark shadow under the figure
  const figShadow = ctx.createRadialGradient(W / 2, hY + hH - 40, 60, W / 2, hY + hH - 40, 420);
  figShadow.addColorStop(0, 'rgba(0,0,0,.5)');
  figShadow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = figShadow;
  ctx.fillRect(0, hY + hH - 200, W, 360);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 22;
  ctx.drawImage(hadi, hX, hY, hW, hH);
  ctx.restore();
  // warm rim light over the figure (screen)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const rim = ctx.createRadialGradient(hX + 560, hY + 220, 20, hX + 560, hY + 220, 300);
  rim.addColorStop(0, 'rgba(255,190,100,.22)');
  rim.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(hX - 100, hY - 100, hW + 200, hH + 200);
  ctx.restore();

  // ---- Top billing strip ---------------------------------------------------------------
  text(ctx, 'রূপসী বাংলা প্রযোজিত', W / 2, 66, { family: 'HindSB', weight: 500, size: 22, fill: 'rgba(255,227,160,.8)', align: 'center', ls: 4 });
  text(ctx, 'মহান বিজয় দিবস  •  ১৯৭১ — ২০২৬  •  ৫৫ বছর', W / 2, 104, { family: 'HindSB', weight: 600, size: 27, fill: CREAM, align: 'center', ls: 1.2 });

  // ---- dark scrim so the title reads over the figure base ---------------------------------
  const scrim = ctx.createLinearGradient(0, 630, 0, 900);
  scrim.addColorStop(0, 'rgba(3,17,13,0)');
  scrim.addColorStop(0.45, 'rgba(3,17,13,.78)');
  scrim.addColorStop(1, 'rgba(3,17,13,.96)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 600, W, 320);

  // ---- Title ----------------------------------------------------------------------------
  const title = 'শ্রদ্ধা';
  const ts = fitSize(ctx, title, { family: 'Baloo', weight: 900, size: 196 }, 470);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
  text(ctx, title, W / 2, 820, { family: 'Baloo', weight: 900, size: ts, grad: ['#FFF3CF', '#F0C868', '#C68A2C', '#F3D382'], align: 'center', stroke: 'rgba(20,10,2,.55)', strokeW: 9 });
  ctx.restore();
  // thin red underline flourish
  ctx.fillStyle = RED;
  rr(ctx, W / 2 - 90, 846, 180, 5, 2.5); ctx.fill();
  ctx.fillStyle = GOLD;
  circle(ctx, W / 2, 848.5, 5); ctx.fill();

  text(ctx, META.hadiName, W / 2, 926, { family: 'NSerif', weight: 800, size: 52, fill: CREAM, align: 'center' });
  text(ctx, 'শহীদ  •  ১৯৭১-এর চেতনার উত্তরসূরি  •  ১৮ ডিসেম্বর ২০২৫', W / 2, 962, { family: 'HindSB', weight: 500, size: 24, fill: 'rgba(246,239,223,.78)', align: 'center', ls: 0.5 });

  // ---- Credits block ------------------------------------------------------------------------
  ctx.save();
  ctx.strokeStyle = 'rgba(232,182,76,.45)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(74, 990); ctx.lineTo(W - 74, 990); ctx.stroke();
  ctx.restore();
  // 3-column credit line
  const colY = 1020;
  text(ctx, 'মহান বিজয় দিবস', 74, colY, { family: 'HindSB', weight: 600, size: 23, fill: GOLD_L, ls: 1 });
  text(ctx, '১৬ ডিসেম্বর ২০২৬', 74, 1046, { family: 'HindSB', weight: 500, size: 22, fill: 'rgba(246,239,223,.82)' });
  text(ctx, 'বিজয়ের ৫৫ বছর', W / 2, colY, { family: 'HindSB', weight: 600, size: 24, fill: GOLD_L, align: 'center' });
  text(ctx, 'অসাম্প্রদায়িক বাংলাদেশ', W / 2, 1046, { family: 'HindSB', weight: 500, size: 22, fill: 'rgba(246,239,223,.82)', align: 'center' });
  text(ctx, 'রূপসী বাংলা', W - 74, colY, { family: 'HindSB', weight: 600, size: 24, fill: GOLD_L, align: 'right' });
  text(ctx, 'শ্রদ্ধাঞ্জলি  •  ২০২৬', W - 74, 1046, { family: 'HindSB', weight: 500, size: 22, fill: 'rgba(246,239,223,.82)', align: 'right' });

  // ---- Finishing ---------------------------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.13, strength: 46, seed: 101 });
  vignette(ctx, W, H, { strength: 0.62, inner: 0.45 });
  paperFibers(ctx, W, H, { seed: 111, count: 220, alpha: 0.028, color: '#ffd98c' });
}
