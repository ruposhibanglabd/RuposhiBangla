// 01 — সোনালি সূর্যোদয় / Golden-Hour Dawn
import {
  C, SIZE, rng, text, fitSize, rr, circle, applyGrain, vignette, paperFibers,
  makeFlag, drawWavingFlag, monument, dove, shapla, img, brandMark,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster01(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(101);

  // ---- Sky -------------------------------------------------------------
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0B241A');
  sky.addColorStop(0.30, '#143D2D');
  sky.addColorStop(0.47, '#3A5B36');
  sky.addColorStop(0.56, '#B9772C');
  sky.addColorStop(0.63, '#F2B24A');
  sky.addColorStop(0.70, '#FBE0A6');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const horizon = 690;
  // subtle vertical rays behind the sun
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 26; i++) {
    const a = -Math.PI + (i / 25) * Math.PI;
    const spread = 0.035 + r() * 0.03;
    const g = ctx.createLinearGradient(W / 2, horizon, W / 2 + Math.cos(a) * 900, horizon + Math.sin(a) * 900);
    g.addColorStop(0, 'rgba(255,214,130,.15)');
    g.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(540, horizon);
    ctx.lineTo(540 + Math.cos(a - spread) * 1200, horizon + Math.sin(a - spread) * 1200);
    ctx.lineTo(540 + Math.cos(a + spread) * 1200, horizon + Math.sin(a + spread) * 1200);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // ---- Sun -------------------------------------------------------------
  const sunX = 540, sunY = 636, sunR = 222;
  const glow = ctx.createRadialGradient(sunX, sunY, 40, sunX, sunY, 500);
  glow.addColorStop(0, 'rgba(255,236,180,.95)');
  glow.addColorStop(0.22, 'rgba(255,196,90,.55)');
  glow.addColorStop(0.55, 'rgba(244,120,60,.18)');
  glow.addColorStop(1, 'rgba(244,120,60,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const sg = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
  sg.addColorStop(0, '#FFF6DC');
  sg.addColorStop(0.55, '#FFD98A');
  sg.addColorStop(1, '#F08A3C');
  circle(ctx, sunX, sunY, sunR);
  ctx.fillStyle = sg;
  ctx.fill();

  // halo rings
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(255,236,190,${0.30 - i * 0.08})`;
    ctx.lineWidth = 1.5;
    circle(ctx, sunX, sunY, sunR + 24 + i * 24);
    ctx.stroke();
  }
  // rays inside sun
  ctx.save();
  circle(ctx, sunX, sunY, sunR);
  ctx.clip();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const w2 = 0.022 + (i % 3) * 0.012;
    ctx.fillStyle = `rgba(255,255,255,${i % 2 ? 0.10 : 0.17})`;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(a - w2) * sunR * 1.3, sunY + Math.sin(a - w2) * sunR * 1.3);
    ctx.lineTo(sunX + Math.cos(a + w2) * sunR * 1.3, sunY + Math.sin(a + w2) * sunR * 1.3);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // ---- Flat clouds -----------------------------------------------------
  const cloud = (y, alpha, color, seed, scale = 1) => {
    const cr = rng(seed);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    let x = -120;
    while (x < W + 200) {
      const cw = (160 + cr() * 220) * scale;
      const ch = (26 + cr() * 34) * scale;
      rr(ctx, x, y - ch / 2, cw, ch, ch / 2);
      ctx.fill();
      rr(ctx, x + cw * 0.22, y - ch, cw * 0.55, ch, ch / 2);
      ctx.fill();
      x += cw * (0.62 + cr() * 0.3);
    }
    ctx.restore();
  };
  cloud(452, 0.20, '#F2C46E', 11, 1.0);
  cloud(532, 0.24, '#E89A46', 13, 0.8);
  cloud(592, 0.28, '#B85E2A', 17, 0.66);

  // far birds
  for (let i = 0; i < 8; i++) {
    const bx = 700 + i * 30 + r() * 24;
    const by = 330 + Math.sin(i * 1.7) * 40 - i * 5;
    dove(ctx, bx, by, 0.09 + r() * 0.05, { color: 'rgba(20,40,28,.62)', dir: 1, rot: -0.12 + r() * 0.2 });
  }

  // ---- Monument --------------------------------------------------------
  const waterY = 872;
  const monH = 470, monW = 690;
  const monFront = ctx.createLinearGradient(0, waterY - monH, 0, waterY);
  monFront.addColorStop(0, '#FFF3D2');
  monFront.addColorStop(1, '#E7A34A');
  monument(ctx, 540, waterY, monH, monW, { front: monFront, back: '#C2702B', shade: 'rgba(70,25,5,.20)' });

  // ---- Water -----------------------------------------------------------
  const wg = ctx.createLinearGradient(0, waterY, 0, H);
  wg.addColorStop(0, '#D69340');
  wg.addColorStop(0.2, '#7C4E28');
  wg.addColorStop(0.55, '#123D2D');
  wg.addColorStop(1, '#082018');
  ctx.fillStyle = wg;
  ctx.fillRect(0, waterY, W, H - waterY);

  // reflection
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, waterY, W, H - waterY);
  ctx.clip();
  ctx.translate(0, waterY);
  ctx.scale(1, -0.34);
  ctx.translate(0, -waterY);
  ctx.globalAlpha = 0.24;
  monument(ctx, 540, waterY, monH, monW, { front: '#F2B24A', back: '#9C5220', shade: 'rgba(70,25,5,.1)', slit: false });
  ctx.restore();

  // sun glitter
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 54; i++) {
    const yy = waterY + 8 + i * 2.6 + r() * 2;
    const spread = 40 + i * 7.2;
    const alpha = 0.5 * (1 - i / 54) + 0.05;
    const ww = spread * (0.45 + r() * 0.5);
    const gx = 540 + (r() - 0.5) * spread * 0.5;
    ctx.fillStyle = `rgba(255,222,150,${alpha.toFixed(3)})`;
    rr(ctx, gx - ww / 2, yy, ww, 2 + r() * 2.4, 2);
    ctx.fill();
  }
  ctx.restore();

  // ripples
  ctx.strokeStyle = 'rgba(255,235,190,.13)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 12; i++) {
    const yy = waterY + 18 + i * 14;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 24) {
      const yv = yy + Math.sin(x * 0.02 + i * 1.3) * 3;
      x === -20 ? ctx.moveTo(x, yv) : ctx.lineTo(x, yv);
    }
    ctx.stroke();
  }

  // lily pads
  for (let i = 0; i < 24; i++) {
    const px = r() * W, py = waterY + 14 + r() * 86;
    const rx = 14 + r() * 30;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(28,84,58,.95)' : i % 3 === 1 ? 'rgba(18,62,44,.95)' : 'rgba(38,104,72,.95)';
    ctx.beginPath();
    ctx.ellipse(px, py, rx, rx * 0.32, (r() - 0.5) * 0.3, 0.25, Math.PI * 2 - 0.1);
    ctx.lineTo(px, py);
    ctx.closePath();
    ctx.fill();
  }

  // ---- Hadi portrait (left, multiply-blended into the sunset) ----------
  const hadi = await img('illu-hadi-2.png');
  const cropX = Math.round(hadi.width * 0.20), cropW = hadi.width - cropX;
  const hW = 560, hh = (hadi.height / cropW) * hW;
  const hX = 10, hY = waterY - hh + 18;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(hadi, cropX, 0, cropW, hadi.height, hX, hY, hW, hh);
  ctx.restore();
  // rim glow behind his head
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const rim = ctx.createRadialGradient(hX + hW * 0.58, hY + hh * 0.32, 30, hX + hW * 0.58, hY + hh * 0.32, 250);
  rim.addColorStop(0, 'rgba(255,196,104,.30)');
  rim.addColorStop(1, 'rgba(255,196,104,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(hX - 120, hY - 140, hW + 200, hh + 220);
  ctx.restore();

  // ---- Flag, top right --------------------------------------------------
  const flag = makeFlag(1000, { shade: true });
  drawWavingFlag(ctx, flag, 606, 128, 500, 300, { amp: 26, waves: 1.15, phase: 1.0, pinLeft: true, shadow: 0.30, angle: 0.045 });

  // ---- Typography -------------------------------------------------------
  // top-left kicker
  ctx.save();
  ctx.fillStyle = 'rgba(6,24,18,.46)';
  rr(ctx, 60, 56, 462, 54, 27);
  ctx.fill();
  ctx.strokeStyle = 'rgba(246,218,150,.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = C.red;
  circle(ctx, 88, 83, 8.5);
  ctx.fill();
  text(ctx, 'মহান বিজয় দিবস  •  ১৬ ডিসেম্বর ২০২৬', 108, 92, { family: 'HindSB', weight: 600, size: 25, fill: '#F8E7BF', ls: 0.4 });

  text(ctx, '1971 — 2026', 60, 152, { family: 'Bebas', size: 30, fill: 'rgba(248,231,191,.66)', ls: 5 });
  text(ctx, 'বিজয়ের ৫৫ বছর', 60, 190, { family: 'HindSB', weight: 600, size: 27, fill: 'rgba(248,231,191,.9)' });

  // Headline
  ctx.save();
  ctx.shadowColor = 'rgba(3,20,14,.55)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 10;
  const hlSize = fitSize(ctx, 'জয় বাংলা', { family: 'Baloo', weight: 900, size: 218 }, 640);
  text(ctx, 'জয় বাংলা', 54, 330, { family: 'Baloo', weight: 900, size: hlSize, grad: ['#FFF6DA', '#F6D27A', '#E39A3A'], stroke: 'rgba(16,40,28,.55)', strokeW: 10 });
  ctx.restore();
  text(ctx, 'মহান বিজয় দিবসের শুভেচ্ছা', 62, 392, { family: 'HindSB', weight: 600, size: 35, fill: '#FFF1D2', stroke: 'rgba(8,30,22,.72)', strokeW: 7, ls: 0.4 });

  // ---- Shapla on the water ---------------------------------------------
  shapla(ctx, 112, 922, 56, { rot: 0.2 });
  shapla(ctx, 982, 916, 58, { rot: -0.24, petal: '#F9D9D2', petalDark: '#E79A98' });

  // ---- Bottom tribute bar ------------------------------------------------
  ctx.fillStyle = '#041D17';
  ctx.fillRect(0, 962, W, H - 962);
  ctx.fillStyle = 'rgba(242,178,74,.85)';
  ctx.fillRect(0, 962, W, 2);
  ctx.fillStyle = C.red;
  rr(ctx, 60, 992, 7, 56, 3.5);
  ctx.fill();
  text(ctx, 'শ্রদ্ধাঞ্জলি', 82, 1008, { family: 'HindSB', weight: 600, size: 21, fill: '#F2B24A', ls: 2.5 });
  text(ctx, META.hadiName, 82, 1046, { family: 'NSerif', weight: 800, size: 38, fill: '#FFF6DF' });
  brandMark(ctx, W - 60, 1042, { align: 'right', color: C.cream, alpha: 0.92, size: 26 });

  // ---- Finishing --------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.12, strength: 48, seed: 5 });
  vignette(ctx, W, H, { strength: 0.5, inner: 0.42 });
  paperFibers(ctx, W, H, { seed: 21, count: 260, alpha: 0.035, color: '#2a1a08' });
}
