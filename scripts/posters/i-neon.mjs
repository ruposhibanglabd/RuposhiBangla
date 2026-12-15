// 09 — বিজয়ের রাত: নিয়ন / Neon Line-Art Night
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, vignette,
  brandMark, polygon, starPath, img, makeCanvas,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster09(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(909);
  const NIGHT = '#050F0C';
  const NEON_G = '#2BFFB0';
  const NEON_R = '#FF3B55';
  const NEON_Y = '#FFD166';
  const CREAM = '#F6EFDF';

  // ---- Night sky ----------------------------------------------------------------
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#020806');
  bg.addColorStop(0.55, '#04140F');
  bg.addColorStop(1, '#061C15');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // stars
  for (let i = 0; i < 160; i++) {
    const sx = r() * W, sy = r() * H * 0.8;
    const rad = 0.6 + r() * 1.8;
    ctx.fillStyle = `rgba(246,239,223,${0.15 + r() * 0.6})`;
    circle(ctx, sx, sy, rad); ctx.fill();
  }
  // a few bigger cross stars
  for (let i = 0; i < 10; i++) {
    const sx = 60 + r() * (W - 120), sy = 60 + r() * 420;
    ctx.strokeStyle = 'rgba(246,239,223,.75)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(sx - 7, sy); ctx.lineTo(sx + 7, sy); ctx.moveTo(sx, sy - 7); ctx.lineTo(sx, sy + 7); ctx.stroke();
  }

  // ---- faint grid floor ------------------------------------------------------------
  ctx.save();
  ctx.strokeStyle = 'rgba(43,255,176,.07)'; ctx.lineWidth = 1.2;
  for (let i = 0; i <= 16; i++) {
    const x = i * (W / 16);
    ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const y = 760 + Math.pow(i / 7, 1.8) * 320;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.restore();

  // ---- glow helper ---------------------------------------------------------------
  const glowStroke = (draw, color, lw, blur1 = 26, blur2 = 70, alpha = 1) => {
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    for (const [b, a] of [[blur2, 0.28], [blur1, 0.5], [0, 1]]) {
      ctx.save();
      ctx.shadowColor = color; ctx.shadowBlur = b;
      ctx.globalAlpha *= a;
      draw(ctx);
      ctx.restore();
    }
    ctx.restore();
  };
  const glowFill = (draw, color, blur1 = 26, blur2 = 70, alpha = 1) => {
    ctx.save();
    ctx.globalAlpha *= alpha;
    for (const [b, a] of [[blur2, 0.25], [blur1, 0.45], [0, 1]]) {
      ctx.save();
      ctx.shadowColor = color; ctx.shadowBlur = b;
      ctx.globalAlpha *= a;
      draw(ctx);
      ctx.restore();
    }
    ctx.restore();
  };

  // ---- Big neon monument line-art, centre -------------------------------------------
  const cx = W / 2, baseY = 774, Hm = 470, Wm = 800;
  const monDraw = (c) => {
    c.beginPath();
    const N = 7;
    for (let i = 0; i < N; i++) {
      const k = i / (N - 1);
      const ph = Hm * (1 - k * 0.66);
      const pw = Wm * (0.18 + k * 0.82);
      c.moveTo(cx, baseY - ph); c.lineTo(cx - pw / 2, baseY);
      c.moveTo(cx, baseY - ph); c.lineTo(cx + pw / 2, baseY);
    }
    c.moveTo(cx - Wm / 2 - 12, baseY); c.lineTo(cx + Wm / 2 + 12, baseY);
    c.moveTo(cx - Wm / 2 - 34, baseY + 16); c.lineTo(cx + Wm / 2 + 34, baseY + 16);
    c.stroke();
  };
  // green under-glow ellipse
  const under = ctx.createRadialGradient(cx, baseY + 20, 10, cx, baseY + 20, 420);
  under.addColorStop(0, 'rgba(43,255,176,.20)');
  under.addColorStop(1, 'rgba(43,255,176,0)');
  ctx.fillStyle = under;
  ctx.fillRect(0, baseY - 120, W, 340);
  glowStroke(monDraw, NEON_G, 4, 18, 60);

  // ---- Neon flag outline (left, waving) ----------------------------------------------
  const flagPath = (c, ox, oy, fw, fh) => {
    const wave = (t) => Math.sin(t * Math.PI * 2 * 1.15 + 0.8) * 16 * t;
    c.beginPath();
    for (let i = 0; i <= 60; i++) { const t = i / 60; const x = ox + t * fw, y = oy + wave(t); i ? c.lineTo(x, y) : c.moveTo(x, y); }
    for (let i = 60; i >= 0; i--) { const t = i / 60; const x = ox + t * fw, y = oy + fh + wave(t) * 1.05; c.lineTo(x, y); }
    c.closePath(); c.stroke();
    c.beginPath(); c.arc(ox + fw * 0.45, oy + fh / 2 + 2, fw * 0.2, 0, Math.PI * 2); c.stroke();
  };
  // pole
  glowStroke((c) => { c.beginPath(); c.moveTo(96, 150); c.lineTo(96, 470); c.stroke(); }, NEON_Y, 5, 12, 40);
  glowStroke((c) => flagPath(c, 100, 168, 310, 186), NEON_R, 4, 16, 56);

  // ---- Neon "৫৫" glowing digits, right ------------------------------------------------
  ctx.save();
  ctx.font = '900 210px Baloo';
  ctx.textAlign = 'right';
  for (const [b, a] of [[80, 0.35], [30, 0.6], [0, 1]]) {
    ctx.save();
    ctx.shadowColor = NEON_R; ctx.shadowBlur = b; ctx.globalAlpha = a;
    ctx.fillStyle = NEON_R;
    ctx.fillText('৫৫', W - 70, 402);
    ctx.restore();
  }
  // hot core
  ctx.save();
  ctx.globalAlpha = 0.85; ctx.fillStyle = '#FFD9DE';
  ctx.font = '900 208px Baloo';
  ctx.fillText('৫৫', W - 72, 400);
  ctx.restore();
  ctx.restore();
  // label under it
  text(ctx, 'বছর পেরিয়ে', W - 76, 448, { family: 'HindSB', weight: 500, size: 24, fill: 'rgba(246,239,223,.8)', align: 'right', ls: 2 });

  text(ctx, '১৬ ডিসেম্বর ২০২৬', 96, 508, { family: 'HindSB', weight: 600, size: 25, fill: 'rgba(246,239,223,.85)', ls: 1 });

  // ---- Headline: neon tube "মহান বিজয় দিবস" -------------------------------------------
  const hl = 'মহান বিজয় দিবস';
  const hs = fitSize(ctx, hl, { family: 'Anek', weight: 800, size: 112 }, W - 140);
  ctx.save();
  ctx.font = `800 ${hs}px Anek`;
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  const drawTube = (txt, y, col, fillCol) => {
    for (const [b, a, lw] of [[80, 0.30, hs * 0.08], [30, 0.55, hs * 0.08], [0, 1, hs * 0.075]]) {
      ctx.save();
      ctx.shadowColor = col; ctx.shadowBlur = b; ctx.globalAlpha = a;
      ctx.strokeStyle = col; ctx.lineWidth = lw;
      ctx.strokeText(txt, W / 2, y);
      ctx.restore();
    }
    ctx.save();
    ctx.shadowColor = col; ctx.shadowBlur = 26;
    ctx.fillStyle = fillCol; ctx.globalAlpha = 0.16;
    ctx.fillText(txt, W / 2, y);
    ctx.restore();
    ctx.save();
    ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.92;
    ctx.fillText(txt, W / 2, y);
    ctx.restore();
  };
  drawTube(hl, 126, NEON_Y, NEON_Y);
  ctx.restore();


  // ---- Foreground: Hadi neon portrait (small, glowing frame) ----------------------------
  const hadi = await img('illu-hadi-1-cutout.png'); // 1264×842
  const [layer, lctx] = makeCanvas(1080, 1080);
  lctx.drawImage(hadi, 0, 0, 1264, 842, 566, 494, 452, 301);
  // tint the layer towards neon palette & add glow
  lctx.globalCompositeOperation = 'source-atop';
  lctx.fillStyle = 'rgba(6,20,15,.18)';
  lctx.fillRect(0, 0, 1080, 1080);
  lctx.fillStyle = 'rgba(255,59,85,.16)';
  lctx.fillRect(0, 0, 1080, 1080);
  ctx.save();
  ctx.shadowColor = NEON_R; ctx.shadowBlur = 34;
  ctx.globalAlpha = 0.9;
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
  ctx.drawImage(layer, 0, 0);

  // ---- Bottom neon caption ---------------------------------------------------------------
  // neon tube underline
  glowStroke((c) => { c.beginPath(); c.moveTo(70, 900); c.lineTo(W - 70, 900); c.stroke(); }, NEON_G, 3, 14, 44);
  text(ctx, 'শ্রদ্ধাঞ্জলি', W / 2, 944, { family: 'HindSB', weight: 600, size: 23, fill: NEON_G, align: 'center', ls: 4 });
  const nm = META.hadiName;
  const ns = fitSize(ctx, nm, { family: 'Anek', weight: 800, size: 64 }, W - 180);
  text(ctx, nm, W / 2, 1010, { family: 'Anek', weight: 800, size: ns, fill: CREAM, align: 'center' });
  text(ctx, 'শহাদাত: ১৮ ডিসেম্বর ২০২৫  •  আলো হয়ে থাকবেন চিরকাল', W / 2, 1050, { family: 'HindSB', weight: 500, size: 24, fill: 'rgba(246,239,223,.78)', align: 'center', ls: 0.5 });

  // neon brand
  ctx.save();
  ctx.shadowColor = NEON_R; ctx.shadowBlur = 16;
  ctx.fillStyle = NEON_R; circle(ctx, 78, 1024, 8); ctx.fill();
  ctx.restore();
  text(ctx, 'রূপসী বাংলা', 96, 1032, { family: 'HindSB', weight: 600, size: 24, fill: 'rgba(246,239,223,.9)' });

  // ---- Finishing ---------------------------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.10, strength: 36, seed: 91 });
  vignette(ctx, W, H, { strength: 0.6, inner: 0.5 });
}
