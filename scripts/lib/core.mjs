// ---------------------------------------------------------------------------
// RuposhiBangla — core drawing utilities (canvas via @napi-rs/canvas)
// Victory Day 2026 · Shaheed Sharif Osman Hadi · Flag of Bangladesh
// ---------------------------------------------------------------------------
import { createCanvas, GlobalFonts, loadImage, Path2D } from '@napi-rs/canvas';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const FONT_DIR = path.join(ROOT, 'assets', 'fonts');
export const SRC_DIR = path.join(ROOT, 'assets', 'source');
export const OUT_DIR = path.join(ROOT, 'posters');
export const SIZE = 1080;

export const C = {
  green: '#006A4E',        // national flag bottle green (statute colour family)
  greenDeep: '#053326',
  greenNight: '#041D17',
  greenSoft: '#0C5A43',
  greenMid: '#0A4636',
  greenLight: '#8FD3B6',
  greenPale: '#D7EFE3',
  red: '#F42A41',          // national flag bright red
  redHot: '#FF3B4F',
  redDeep: '#C81E35',
  redDark: '#8C1425',
  cream: '#F6EFDF',
  creamSoft: '#EFE3C8',
  paper: '#F3EAD5',
  ink: '#0B1F1A',
  gold: '#D9A441',
  goldLight: '#F5D98C',
  goldDeep: '#8F671E',
  white: '#FFFFFF',
  night: '#050F0C',
};

// --------------------------------------------------------------------------
// Fonts
// --------------------------------------------------------------------------
let fontsReady = false;
export function registerFonts() {
  if (fontsReady) return;
  const list = [
    ['BalooDa2-Variable.ttf', 'Baloo'],
    ['NotoSerifBengali-Variable.ttf', 'NSerif'],
    ['NotoSansBengali-Variable.ttf', 'NSans'],
    ['AnekBangla-Variable.ttf', 'Anek'],
    ['HindSiliguri-Regular.ttf', 'HindR'],
    ['HindSiliguri-Medium.ttf', 'HindM'],
    ['HindSiliguri-SemiBold.ttf', 'HindSB'],
    ['HindSiliguri-Bold.ttf', 'HindB'],
    ['Atma-Bold.ttf', 'Atma'],
    ['Atma-SemiBold.ttf', 'AtmaSB'],
    ['TiroBangla-Regular.ttf', 'Tiro'],
    ['TiroBangla-Italic.ttf', 'TiroI'],
    ['Anton-Regular.ttf', 'Anton'],
    ['ArchivoBlack-Regular.ttf', 'Archivo'],
    ['BarlowCondensed-Black.ttf', 'BarlowBlack'],
    ['BarlowCondensed-Bold.ttf', 'BarlowBold'],
    ['BarlowCondensed-SemiBold.ttf', 'BarlowSemi'],
    ['BarlowCondensed-Medium.ttf', 'BarlowMed'],
    ['BebasNeue-Regular.ttf', 'Bebas'],
    ['PlayfairDisplay-Variable.ttf', 'Playfair'],
    ['PlayfairDisplay-Italic-Variable.ttf', 'Playfair'],
    ['SpaceGrotesk-Variable.ttf', 'Grotesk'],
    ['Cinzel-Variable.ttf', 'Cinzel'],
    ['Oswald-Variable.ttf', 'Oswald'],
    ['Caveat-Variable.ttf', 'Caveat'],
    ['DMMono-Regular.ttf', 'Mono'],
    ['DMMono-Medium.ttf', 'MonoMed'],
    ['Mina-Regular.ttf', 'Mina'],
    ['Mina-Bold.ttf', 'MinaB'],
    ['Galada-Regular.ttf', 'Galada'],
  ];
  for (const [file, alias] of list) {
    const p = path.join(FONT_DIR, file);
    if (fs.existsSync(p)) GlobalFonts.registerFromPath(p, alias);
  }
  fontsReady = true;
}

export function makeCanvas(w = SIZE, h = SIZE) {
  const c = createCanvas(w, h);
  return [c, c.getContext('2d')];
}

// --------------------------------------------------------------------------
// Images & data
// --------------------------------------------------------------------------
const imgCache = new Map();
export async function img(name) {
  if (!imgCache.has(name)) imgCache.set(name, await loadImage(path.join(SRC_DIR, name)));
  return imgCache.get(name);
}
const mapCache = { data: null };
export function loadMap() {
  if (!mapCache.data) mapCache.data = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'bd-map.json'), 'utf8'));
  return mapCache.data;
}

// --------------------------------------------------------------------------
// Random
// --------------------------------------------------------------------------
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// --------------------------------------------------------------------------
// Text
// --------------------------------------------------------------------------
function fontString(o) {
  const fam = (o.family || 'Baloo').includes(' ') ? `"${o.family}"` : o.family;
  return `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${o.size ?? 48}px ${fam}`;
}

export function measure(ctx, str, o = {}) {
  ctx.save();
  ctx.font = fontString(o);
  ctx.letterSpacing = (o.ls ?? 0) + 'px';
  const w = ctx.measureText(str).width;
  ctx.restore();
  return w;
}

/** Fit a font size so `str` fits `maxWidth`. Returns the fitted size. */
export function fitSize(ctx, str, o = {}, maxWidth = 900, minSize = 10) {
  let size = o.size ?? 48;
  const w = measure(ctx, str, { ...o, size });
  if (w <= maxWidth) return size;
  size = Math.max(minSize, size * (maxWidth / w));
  // second pass (letterSpacing is not scaled linearly)
  const w2 = measure(ctx, str, { ...o, size });
  if (w2 > maxWidth) size = Math.max(minSize, size * (maxWidth / w2) * 0.995);
  return size;
}

/**
 * Draw one line of text. Options: family, weight, size, italic, fill, stroke,
 * strokeW, align, base, ls, alpha, shadow, grad (stops), rot, maxWidth.
 */
export function text(ctx, str, x, y, o = {}) {
  ctx.save();
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  let size = o.size ?? 48;
  const opt = { ...o, size };
  if (o.maxWidth != null) size = fitSize(ctx, str, opt, o.maxWidth);
  ctx.font = fontString({ ...opt, size });
  ctx.letterSpacing = (o.ls ?? 0) + 'px';
  ctx.textAlign = o.align ?? 'left';
  ctx.textBaseline = o.base ?? 'alphabetic';
  if (o.shadow) {
    ctx.shadowColor = o.shadow.color ?? 'rgba(0,0,0,.5)';
    ctx.shadowBlur = o.shadow.blur ?? 0;
    ctx.shadowOffsetX = o.shadow.x ?? 0;
    ctx.shadowOffsetY = o.shadow.y ?? 0;
  }
  let fill = o.fill ?? C.white;
  if (Array.isArray(o.grad)) {
    const g = ctx.createLinearGradient(0, y - size * 0.82, 0, y + size * 0.18);
    o.grad.forEach((s, i) => g.addColorStop(Array.isArray(s) ? s[0] : i / (o.grad.length - 1), Array.isArray(s) ? s[1] : s));
    fill = g;
  }
  if (o.stroke) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = o.stroke;
    ctx.lineWidth = o.strokeW ?? Math.max(2, size * 0.08);
    if (o.strokeAlpha != null) { ctx.save(); ctx.globalAlpha *= o.strokeAlpha; ctx.strokeText(str, x, y); ctx.restore(); } else ctx.strokeText(str, x, y);
  }
  if (fill !== false) {
    ctx.fillStyle = fill;
    ctx.fillText(str, x, y);
  }
  const w = ctx.measureText(str).width;
  ctx.restore();
  return w;
}

/** Word-wrap a string into lines that fit maxWidth. */
export function wrapLines(ctx, str, o = {}, maxWidth = 900) {
  const words = String(str).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (measure(ctx, t, o) <= maxWidth || !cur) cur = t;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Draw wrapped paragraph; returns the y after the last line. */
export function paragraph(ctx, str, x, y, o = {}) {
  const lh = o.lineHeight ?? (o.size ?? 32) * 1.45;
  const lines = wrapLines(ctx, str, o, o.maxWidth ?? 800);
  lines.forEach((ln, i) => text(ctx, ln, x, y + i * lh, { ...o, maxWidth: null }));
  return y + lines.length * lh;
}

/** Text set along a circle. centerAngle: -PI/2 is top, PI/2 bottom. */
export function arcText(ctx, str, cx, cy, r, centerAngle, o = {}) {
  const seg = new Intl.Segmenter('bn', { granularity: 'grapheme' });
  const chars = [...seg.segment(str)].map((s) => s.segment);
  ctx.save();
  ctx.font = fontString(o);
  ctx.fillStyle = o.fill ?? C.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const gap = o.gap ?? 0;
  const widths = chars.map((ch) => ctx.measureText(ch).width + gap);
  const totalAngle = widths.reduce((a, b) => a + b, 0) / r;
  let ang = centerAngle - totalAngle / 2;
  for (let i = 0; i < chars.length; i++) {
    const half = widths[i] / r / 2;
    const a0 = ang + half;
    ctx.save();
    ctx.translate(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r);
    const flip = Math.abs(a0 - Math.PI / 2) < Math.PI / 2 && o.autoFlip !== false;
    ctx.rotate(a0 + (flip ? -Math.PI / 2 : Math.PI / 2));
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
    ang += widths[i] / r;
  }
  ctx.restore();
}

// --------------------------------------------------------------------------
// Shapes
// --------------------------------------------------------------------------
export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(typeof r === 'number' ? r : 0, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, rad);
}

export function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

export function starPath(ctx, cx, cy, n, R, r, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = rot + (i * Math.PI) / n;
    const px = cx + Math.cos(a) * rad;
    const py = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export function polygon(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

// --------------------------------------------------------------------------
// Textures
// --------------------------------------------------------------------------
export function applyGrain(ctx, w, h, { alpha = 0.14, strength = 52, seed = 7, tile = 192 } = {}) {
  const r = rng(seed);
  const [tc, tx] = makeCanvas(tile, tile);
  const id = tx.createImageData(tile, tile);
  for (let i = 0; i < tile * tile; i++) {
    const v = 128 + (r() * 2 - 1) * strength;
    id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v;
    id.data[i * 4 + 3] = 255;
  }
  tx.putImageData(id, 0, 0);
  const pat = ctx.createPattern(tc, 'repeat');
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function vignette(ctx, w, h, { strength = 0.55, color = '0,0,0', inner = 0.45 } = {}) {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * inner * 0.55, w / 2, h / 2, Math.hypot(w, h) * 0.62);
  g.addColorStop(0, `rgba(${color},0)`);
  g.addColorStop(1, `rgba(${color},${strength})`);
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function paperFibers(ctx, w, h, { seed = 11, count = 900, alpha = 0.05, color = '#5a4a2e' } = {}) {
  const r = rng(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = r() * w, y = r() * h;
    ctx.globalAlpha = alpha * (0.4 + r() * 0.8);
    if (r() < 0.5) {
      const len = 6 + r() * 26;
      const a = r() * Math.PI;
      ctx.lineWidth = 0.6 + r() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 0.6 + r() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Subtle diagonal hatch / linen weave for backgrounds */
export function hatch(ctx, w, h, { color = 'rgba(255,255,255,.05)', step = 14, angle = -Math.PI / 4, lw = 1.2, x0 = 0, y0 = 0, cw = w, ch = h } = {}) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, cw, ch);
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  const diag = Math.hypot(cw, ch);
  const cx = x0 + cw / 2, cy = y0 + ch / 2;
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  for (let x = -diag; x <= diag; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, -diag);
    ctx.lineTo(x, diag);
    ctx.stroke();
  }
  ctx.restore();
}

// --------------------------------------------------------------------------
// Halftone & recolor
// --------------------------------------------------------------------------
export function halftone(source, w, h, { cell = 9, color = '#000', angle = Math.PI / 4, minLum = 0.06, maxLum = 0.92, gamma = 1, scale = 1, offsetX = 0, offsetY = 0, threshold = 0.64 } = {}) {
  const [tmp, tctx] = makeCanvas(w, h);
  tctx.drawImage(source, 0, 0, w, h);
  const d = tctx.getImageData(0, 0, w, h).data;
  const [out, octx] = makeCanvas(w, h);
  octx.fillStyle = color;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const diag = Math.hypot(w, h);
  for (let gy = -diag; gy <= diag; gy += cell) {
    for (let gx = -diag; gx <= diag; gx += cell) {
      const px = w / 2 + gx * cos - gy * sin;
      const py = h / 2 + gx * sin + gy * cos;
      const sx = px * scale + offsetX, sy = py * scale + offsetY;
      if (sx < 0 || sy < 0 || sx >= w - 1 || sy >= h - 1) continue;
      const i = ((sy | 0) * w + (sx | 0)) * 4;
      const lum = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      if (lum > maxLum) continue;
      const dark = Math.pow(Math.min(1, Math.max(0, (1 - lum - minLum) / (1 - minLum))), gamma);
      const rad = Math.min(cell * 0.62, dark * cell * threshold);
      if (rad < 0.35) continue;
      octx.beginPath();
      octx.arc(px, py, rad, 0, Math.PI * 2);
      octx.fill();
    }
  }
  return out;
}

/** Map the luminance of a canvas through a color ramp (array of [stop, '#color']). */
export function recolor(source, ramp, { w, h, gamma = 1, alphaFromSource = true, invert = false } = {}) {
  const W = w ?? source.width, H = h ?? source.height;
  const [src, sctx] = makeCanvas(W, H);
  sctx.drawImage(source, 0, 0, W, H);
  const d = sctx.getImageData(0, 0, W, H);
  const p = d.data;
  const stops = ramp.map(([s, c]) => {
    let hex = c.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map((x) => x + x).join('');
    return [s, parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  });
  const lookup = (t) => {
    t = Math.min(1, Math.max(0, t));
    for (let i = 0; i < stops.length - 1; i++) {
      if (t <= stops[i + 1][0]) {
        const a = stops[i], b = stops[i + 1];
        const k = (t - a[0]) / Math.max(1e-6, b[0] - a[0]);
        return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k];
      }
    }
    return stops[stops.length - 1].slice(1);
  };
  for (let i = 0; i < p.length; i += 4) {
    let lum = (0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2]) / 255;
    if (invert) lum = 1 - lum;
    lum = Math.pow(lum, gamma);
    const [r, g, b] = lookup(lum);
    p[i] = r; p[i + 1] = g; p[i + 2] = b;
    if (!alphaFromSource) p[i + 3] = 255;
  }
  sctx.putImageData(d, 0, 0);
  return src;
}

/** Flood-fill flood-key a flat background colour from the edges → transparent. */
export function keyBackground(source, { tolerance = 30, sample = [4, 4] } = {}) {
  const w = source.width, h = source.height;
  const [c, ctx] = makeCanvas(w, h);
  ctx.drawImage(source, 0, 0);
  const id = ctx.getImageData(0, 0, w, h);
  const p = id.data;
  const si = (sample[1] * w + sample[0]) * 4;
  const br = p[si], bg = p[si + 1], bb = p[si + 2];
  const tol2 = tolerance * tolerance * 3;
  const seen = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    const idx = y * w + x;
    if (seen[idx]) return;
    const i = idx * 4;
    const dr = p[i] - br, dg = p[i + 1] - bg, db = p[i + 2] - bb;
    if (dr * dr + dg * dg + db * db < tol2) { seen[idx] = 1; stack.push(idx); }
  };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) {
    const idx = stack.pop();
    const x = idx % w, y = (idx / w) | 0;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }
  for (let i = 0; i < w * h; i++) if (seen[i]) p[i * 4 + 3] = 0;
  ctx.putImageData(id, 0, 0);
  return c;
}

// --------------------------------------------------------------------------
// Symbols
// --------------------------------------------------------------------------
/** Accurate national flag (length:width = 10:6, red disc r = L/5, centre at 9/20 L). */
export function makeFlag(w = 1000, { withDisc = true, green = C.green, red = C.red, shade = false } = {}) {
  const h = Math.round((w * 6) / 10);
  const [c, x] = makeCanvas(w, h);
  x.fillStyle = green;
  x.fillRect(0, 0, w, h);
  if (withDisc) {
    x.fillStyle = red;
    x.beginPath();
    x.arc(w * 0.45, h * 0.5, w * 0.2, 0, Math.PI * 2);
    x.fill();
  }
  if (shade) {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,.10)');
    g.addColorStop(0.5, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,.20)');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  }
  return c;
}

/** Draw the flag as rippling cloth using vertical slices. */
export function drawWavingFlag(ctx, flag, x, y, w, h, { amp = 34, waves = 1.35, phase = 0, light = 0.30, dark = 0.34, pinLeft = true, shadow = 0, angle = 0 } = {}) {
  ctx.save();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  if (angle) {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(angle);
    ctx.translate(-(x + w / 2), -(y + h / 2));
  }
  if (shadow) {
    ctx.save();
    ctx.shadowColor = `rgba(0,0,0,${shadow})`;
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = 'rgba(0,0,0,.9)';
    ctx.fillRect(x + 6, y + h * 0.1, w - 12, h * 0.85);
    ctx.restore();
  }
  const off = (t) => {
    const env = pinLeft ? Math.pow(t, 0.9) : 1;
    return Math.sin(t * Math.PI * 2 * waves + phase) * amp * env;
  };
  for (let i = 0; i < w; i++) {
    const t = i / w;
    const dy = off(t);
    const sx = (i / w) * flag.width;
    const sw = Math.max(0.5, flag.width / w);
    const stretch = 1 + Math.cos(t * Math.PI * 2 * waves + phase) * 0.06;
    const hh = h * stretch;
    ctx.drawImage(flag, sx, 0, sw, flag.height, x + i, y + dy - (hh - h) / 2, 1.6, hh);
  }
  // cloth shading
  for (let i = 0; i < w; i += 2) {
    const t = i / w;
    const cval = Math.cos(t * Math.PI * 2 * waves + phase);
    const dy = off(t);
    if (cval > 0) {
      ctx.fillStyle = `rgba(255,255,255,${(cval * light).toFixed(3)})`;
      ctx.fillRect(x + i, y + dy - h * 0.04, 2.5, h * 1.08);
    } else {
      ctx.fillStyle = `rgba(0,10,8,${(-cval * dark).toFixed(3)})`;
      ctx.fillRect(x + i, y + dy - h * 0.04, 2.5, h * 1.08);
    }
  }
  ctx.restore();
}

/**
 * Jatiyo Smriti Soudho (National Martyrs' Memorial) — front elevation.
 * Seven folded triangular plates: the tallest, narrowest plate stands in front;
 * each plate behind is shorter and wider. Returns { top: [x, y] } (apex of the tallest plate).
 */
export function monument(ctx, cx, baseY, H, W, { front = C.cream, back = C.goldLight, shade = 'rgba(0,0,0,.22)', groove = 'rgba(60,30,10,.24)', plinth = true } = {}) {
  const planes = 7;
  const f0 = typeof front === 'string' ? front : '#FFF3D2';
  const f1 = typeof front === 'string' ? front : '#E7A34A';
  const b0 = typeof back === 'string' ? back : '#FFF3D2';
  const b1 = typeof back === 'string' ? back : '#C2702B';
  const geo = [];
  for (let i = planes - 1; i >= 0; i--) {
    const k = i / (planes - 1);            // 0 front .. 1 back
    const ph = H * (1 - k * 0.70);
    const pw = W * (0.20 + k * 0.80);
    geo.push({ k, ph, pw });
    const lx = cx - pw / 2, rx = cx + pw / 2;
    // left facet
    ctx.beginPath();
    ctx.moveTo(cx, baseY - ph);
    ctx.lineTo(lx, baseY);
    ctx.lineTo(cx, baseY);
    ctx.closePath();
    const lg = ctx.createLinearGradient(lx, 0, cx, 0);
    lg.addColorStop(0, b0); lg.addColorStop(1, f0);
    ctx.fillStyle = lg;
    ctx.fill();
    // right facet (shaded)
    ctx.beginPath();
    ctx.moveTo(cx, baseY - ph);
    ctx.lineTo(rx, baseY);
    ctx.lineTo(cx, baseY);
    ctx.closePath();
    const rg = ctx.createLinearGradient(cx, 0, rx, 0);
    rg.addColorStop(0, f1); rg.addColorStop(1, b1);
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.fillStyle = shade;
    ctx.fill();
  }
  // grooves: edges of every plate converging to the apexes
  ctx.save();
  ctx.lineJoin = 'round';
  for (const { ph, pw } of geo) {
    const lx = cx - pw / 2, rx = cx + pw / 2;
    ctx.strokeStyle = groove;
    ctx.lineWidth = Math.max(1.4, H * 0.006);
    ctx.beginPath();
    ctx.moveTo(cx, baseY - ph);
    ctx.lineTo(lx, baseY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, baseY - ph);
    ctx.lineTo(rx, baseY);
    ctx.stroke();
  }
  // central ridge
  ctx.strokeStyle = 'rgba(255,255,255,.20)';
  ctx.lineWidth = Math.max(1.2, H * 0.004);
  ctx.beginPath();
  ctx.moveTo(cx, baseY - H);
  ctx.lineTo(cx, baseY);
  ctx.stroke();
  ctx.restore();
  if (plinth) {
    ctx.save();
    ctx.fillStyle = 'rgba(34,16,4,.38)';
    ctx.fillRect(cx - W * 0.46, baseY - H * 0.03, W * 0.92, H * 0.03);
    ctx.restore();
  }
  return { top: [cx, baseY - H] };
}

/** Simple dove silhouette. dir: 1 flies right, -1 flies left. */
export function dove(ctx, x, y, s, { color = C.white, dir = 1, rot = 0 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s * dir, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-0.02, 0.06);
  ctx.bezierCurveTo(0.12, -0.04, 0.32, -0.34, 0.62, -0.52); // upper wing
  ctx.bezierCurveTo(0.48, -0.22, 0.38, -0.02, 0.34, 0.08);
  ctx.bezierCurveTo(0.56, 0.02, 0.78, 0.04, 0.98, 0.22);     // head/beak
  ctx.bezierCurveTo(0.72, 0.2, 0.56, 0.24, 0.42, 0.3);
  ctx.bezierCurveTo(0.3, 0.58, 0.12, 0.74, -0.16, 0.7);      // tail fan
  ctx.bezierCurveTo(0.02, 0.56, 0.04, 0.38, -0.02, 0.24);
  ctx.bezierCurveTo(-0.14, 0.22, -0.22, 0.16, -0.26, 0.08);
  ctx.bezierCurveTo(-0.14, 0.1, -0.06, 0.1, -0.02, 0.06);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Shapla — the water lily (national flower). */
export function shapla(ctx, cx, cy, R, { petal = '#FBE7E0', petalDark = '#F1B6B1', core = C.gold, rot = 0, petals = 12 } = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  for (let layer = 0; layer < 2; layer++) {
    const n = petals + layer * 2;
    const rr2 = layer === 0 ? R : R * 0.68;
    const off = layer === 0 ? 0 : Math.PI / n;
    for (let i = 0; i < n; i++) {
      const a = off + (i / n) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      const g = ctx.createLinearGradient(0, 0, 0, -rr2);
      g.addColorStop(0, petalDark);
      g.addColorStop(0.55, petal);
      g.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(rr2 * 0.42, -rr2 * 0.22, rr2 * 0.34, -rr2 * 0.8, 0, -rr2);
      ctx.bezierCurveTo(-rr2 * 0.34, -rr2 * 0.8, -rr2 * 0.42, -rr2 * 0.22, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.fillStyle = core;
  circle(ctx, 0, 0, R * 0.16);
  ctx.fill();
  ctx.restore();
}

/** Leaf-shaped ribbon / petal used for flourishes. */
export function ribbonPetal(ctx, x, y, len, width, rot, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.3, -width, len * 0.8, -width * 0.75, len, 0);
  ctx.bezierCurveTo(len * 0.8, width * 0.75, len * 0.3, width, 0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// --------------------------------------------------------------------------
// Bangladesh map (upazila rings, normalised: x ∈ [0, aspect], y ∈ [0, 1])
// --------------------------------------------------------------------------
export function mapPath(map, ox, oy, H) {
  const p = new Path2D();
  for (const ring of map.rings) {
    ring.forEach(([x, y], i) => (i ? p.lineTo(ox + x * H, oy + y * H) : p.moveTo(ox + x * H, oy + y * H)));
    p.closePath();
  }
  return p;
}
export function drawMap(ctx, map, ox, oy, H, { fill = C.green, stroke = null, lw = 1, strokeAlpha = 1 } = {}) {
  const p = mapPath(map, ox, oy, H);
  if (stroke) {
    ctx.save();
    ctx.globalAlpha *= strokeAlpha;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke(p);
    ctx.restore();
  }
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
  return { x: ox, y: oy, w: H * map.aspect, h: H, path: p };
}
/** Convert lon/lat → poster coords for a map drawn with (ox, oy, H). */
export function mapPoint(map, ox, oy, H, lon, lat) {
  const { minLon, maxLon, minLat, maxLat } = map.bbox;
  const kx = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
  const x = ((lon - minLon) * kx) / (maxLat - minLat);
  const y = 1 - (lat - minLat) / (maxLat - minLat);
  return [ox + x * H, oy + y * H];
}

// --------------------------------------------------------------------------
// Reusable brand mark (tiny corner wordmark)
// --------------------------------------------------------------------------
export function brandMark(ctx, x, y, { color = C.cream, alpha = 0.85, size = 24, align = 'left' } = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const dotR = size * 0.22;
  const gap = size * 0.5;
  const label = 'রূপসী বাংলা';
  ctx.font = `600 ${size}px HindSB`;
  const w = ctx.measureText(label).width;
  let x0 = x;
  if (align === 'right') x0 = x - w - dotR * 2 - gap;
  if (align === 'center') x0 = x - (w + dotR * 2 + gap) / 2;
  ctx.fillStyle = C.red;
  circle(ctx, x0 + dotR, y - size * 0.32, dotR);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(label, x0 + dotR * 2 + gap, y);
  ctx.restore();
}

// --------------------------------------------------------------------------
// Save
// --------------------------------------------------------------------------
export function savePNG(canvas, file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, canvas.toBuffer('image/png'));
}
export function saveJPG(canvas, file, quality = 90) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, canvas.toBuffer('image/jpeg', quality));
}

export { createCanvas, GlobalFonts, loadImage, Path2D };
