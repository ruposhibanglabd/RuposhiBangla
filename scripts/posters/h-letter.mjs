// 08 — চিঠি: প্রিয় বিজয় / Calligraphy Letter & Stamps
import {
  C, SIZE, rng, text, fitSize, measure, rr, circle, applyGrain, paperFibers, vignette,
  img, makeCanvas, brandMark, recolor, polygon, halftone,
} from '../lib/core.mjs';
import { META } from '../lib/content.mjs';

export default async function poster08(ctx) {
  const W = SIZE, H = SIZE;
  const r = rng(808);
  const PAPER = '#EFE4CC';
  const CARD = '#FAF3E2';
  const INK = '#23382F';
  const GREEN = '#0B5A42';
  const RED = '#C02A2E';
  const AIRMAIL_R = '#C8342F';
  const AIRMAIL_G = '#0F6A4E';

  // ---- Kraft paper backdrop ----------------------------------------------------
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  const pg = ctx.createRadialGradient(W / 2, H * 0.45, 180, W / 2, H * 0.45, 800);
  pg.addColorStop(0, 'rgba(255,250,236,.55)');
  pg.addColorStop(1, 'rgba(140,110,60,.35)');
  ctx.fillStyle = pg;
  ctx.fillRect(0, 0, W, H);
  paperFibers(ctx, W, H, { seed: 81, count: 1500, alpha: 0.07, color: '#4a3616' });

  // ---- Airmail striped border ----------------------------------------------------
  const bw = 26;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.rect(bw + 8, bw + 8, W - (bw + 8) * 2, H - (bw + 8) * 2);
  ctx.clip('evenodd');
  ctx.fillStyle = '#F7EFDC';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = AIRMAIL_R;
  for (let x = -H; x < W + H; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 26, 0); ctx.lineTo(x + 26 + H, H); ctx.lineTo(x + H, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = AIRMAIL_G;
  for (let x = -H + 32; x < W + H; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 26, 0); ctx.lineTo(x + 26 + H, H); ctx.lineTo(x + H, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // border frame lines
  ctx.strokeStyle = 'rgba(35,56,47,.55)'; ctx.lineWidth = 2;
  rr(ctx, bw, bw, W - bw * 2, H - bw * 2, 4); ctx.stroke();
  rr(ctx, bw + 8, bw + 8, W - (bw + 8) * 2, H - (bw + 8) * 2, 3); ctx.stroke();

  // ---- Letter card ----------------------------------------------------------------
  const card = { x: 92, y: 112, w: 896, h: 800, r: -0.014 };
  ctx.save();
  ctx.translate(W / 2, card.y + card.h / 2);
  ctx.rotate(card.r);
  ctx.translate(-W / 2, -(card.y + card.h / 2));
  // shadow + card
  ctx.save();
  ctx.shadowColor = 'rgba(40,25,8,.42)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 16; ctx.shadowOffsetX = 4;
  ctx.fillStyle = CARD;
  rr(ctx, card.x, card.y, card.w, card.h, 8);
  ctx.fill();
  ctx.restore();
  // paper creases (a letter folded in thirds)
  ctx.strokeStyle = 'rgba(90,70,30,.16)'; ctx.lineWidth = 2;
  [card.y + card.h / 3, card.y + (card.h * 2) / 3].forEach((yy) => {
    ctx.beginPath(); ctx.moveTo(card.x + 6, yy); ctx.lineTo(card.x + card.w - 6, yy); ctx.stroke();
  });
  // subtle shade along crease
  [card.y + card.h / 3, card.y + (card.h * 2) / 3].forEach((yy) => {
    const cg = ctx.createLinearGradient(0, yy - 12, 0, yy + 12);
    cg.addColorStop(0, 'rgba(90,70,30,0)'); cg.addColorStop(0.5, 'rgba(90,70,30,.10)'); cg.addColorStop(1, 'rgba(90,70,30,0)');
    ctx.fillStyle = cg; ctx.fillRect(card.x + 2, yy - 12, card.w - 4, 24);
  });
  // faint ruled lines
  ctx.strokeStyle = 'rgba(60,90,80,.09)'; ctx.lineWidth = 1.4;
  for (let yy = card.y + 300; yy < card.y + card.h - 60; yy += 46) {
    ctx.beginPath(); ctx.moveTo(card.x + 48, yy + 8); ctx.lineTo(card.x + card.w - 48, yy + 8); ctx.stroke();
  }

  // ---- Postmark (top-left of the card) ---------------------------------------------
  ctx.save();
  ctx.translate(card.x + 150, card.y + 128);
  ctx.rotate(-0.16);
  ctx.strokeStyle = 'rgba(30,50,42,.78)'; ctx.fillStyle = 'rgba(30,50,42,.78)';
  ctx.lineWidth = 3;
  circle(ctx, 0, 0, 64); ctx.stroke();
  ctx.lineWidth = 1.6; circle(ctx, 0, 0, 50); ctx.stroke();
  text(ctx, 'ঢাকা', 0, -8, { family: 'HindSB', weight: 600, size: 22, fill: 'rgba(30,50,42,.85)', align: 'center' });
  text(ctx, '১৬.১২.২৬', 0, 18, { family: 'HindSB', weight: 600, size: 19, fill: 'rgba(30,50,42,.85)', align: 'center' });
  text(ctx, 'বাংলাদেশ', 0, -26, { family: 'HindSB', weight: 500, size: 14, fill: 'rgba(30,50,42,.8)', align: 'center', ls: 1 });
  // wavy cancellation lines to the left
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    const yy = -40 + i * 20;
    ctx.beginPath();
    for (let x = -250; x <= -70; x += 8) {
      const yv = yy + Math.sin(x * 0.09 + i) * 6;
      x === -250 ? ctx.moveTo(x, yv) : ctx.lineTo(x, yv);
    }
    ctx.stroke();
  }
  ctx.restore();

  // ---- Commemorative stamp (top-right of the card) ----------------------------------
  const st = { x: card.x + card.w - 268, y: card.y + 40, w: 208, h: 252 };
  ctx.save();
  ctx.translate(st.x + st.w / 2, st.y + st.h / 2);
  ctx.rotate(0.035);
  ctx.translate(-(st.x + st.w / 2), -(st.y + st.h / 2));
  // perforated stamp body: cream rectangle with punched holes around the edge
  ctx.save();
  ctx.shadowColor = 'rgba(40,25,8,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#F7F1E0';
  rr(ctx, st.x, st.y, st.w, st.h, 4); ctx.fill();
  ctx.restore();
  // stamp inner colour field
  const sf = { x: st.x + 12, y: st.y + 12, w: st.w - 24, h: st.h - 24 };
  ctx.fillStyle = '#0E5C44';
  ctx.fillRect(sf.x, sf.y, sf.w, sf.h);
  // stamp art: Hadi portrait in green duotone
  const hadi = await img('hadi-dark.jpg'); // 995×560
  const [cut, cctx] = makeCanvas(sf.w, sf.h);
  const sc = Math.max(sf.w / 520, sf.h / 560);
  cctx.fillStyle = '#0E5C44'; cctx.fillRect(0, 0, sf.w, sf.h);
  cctx.drawImage(hadi, 360, 0, 520, 560, (sf.w - 520 * sc) / 2, (sf.h - 560 * sc) / 2 - 6, 520 * sc, 560 * sc);
  const src = cctx.getImageData(0, 0, sf.w, sf.h).data;
  const [duo, dctx] = makeCanvas(sf.w, sf.h);
  const did = dctx.createImageData(sf.w, sf.h);
  const dp = did.data;
  for (let i = 0; i < sf.w * sf.h; i++) {
    const rr0 = src[i * 4], gg = src[i * 4 + 1], bb = src[i * 4 + 2];
    const lum = (0.2126 * rr0 + 0.7152 * gg + 0.0722 * bb) / 255;
    // green ink on light cream
    const t = Math.pow(1 - lum, 1.15);
    dp[i * 4] = 250 + (14 - 250) * t;
    dp[i * 4 + 1] = 243 + (92 - 243) * t;
    dp[i * 4 + 2] = 224 + (68 - 224) * t;
    dp[i * 4 + 3] = 255;
  }
  dctx.putImageData(did, 0, 0);
  ctx.drawImage(duo, sf.x, sf.y);
  // stamp text bands
  ctx.fillStyle = 'rgba(6,40,30,.82)';
  ctx.fillRect(sf.x, sf.y + sf.h - 34, sf.w, 34);
  text(ctx, 'বাংলাদেশ', sf.x + 8, sf.y + sf.h - 11, { family: 'HindSB', weight: 600, size: 17, fill: '#FAF3E2' });
  text(ctx, '৫৫', sf.x + sf.w - 8, sf.y + sf.h - 10, { family: 'Baloo', weight: 900, size: 20, fill: '#F5D98C', align: 'right' });
  text(ctx, 'শহীদ ওসমান হাদি', sf.x + sf.w / 2, sf.y + 22, { family: 'HindSB', weight: 600, size: 17, fill: '#FAF3E2', align: 'center' });
  // red sun corner emblem
  ctx.fillStyle = RED; circle(ctx, sf.x + sf.w - 18, sf.y + 16, 8); ctx.fill();
  // perforation punches
  ctx.fillStyle = PAPER;
  const hole = (hx, hy) => { circle(ctx, hx, hy, 6); ctx.globalCompositeOperation = 'destination-out'; ctx.fill(); ctx.globalCompositeOperation = 'source-over'; };
  for (let x = st.x + 14; x < st.x + st.w - 6; x += 20) { hole(x, st.y); hole(x, st.y + st.h); }
  for (let y = st.y + 14; y < st.y + st.h - 6; y += 20) { hole(st.x, y); hole(st.x + st.w, y); }
  ctx.restore();
  // small postmark over stamp corner
  ctx.save();
  ctx.translate(st.x + 20, st.y + st.h - 6);
  ctx.rotate(0.2);
  ctx.strokeStyle = 'rgba(192,42,46,.75)'; ctx.lineWidth = 2.4;
  circle(ctx, 0, 0, 36); ctx.stroke();
  circle(ctx, 0, 0, 27); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'বিজয়', 0, -2, { family: 'HindSB', weight: 600, size: 15, fill: 'rgba(192,42,46,.85)', align: 'center' });
  text(ctx, '১৬.১২', 0, 15, { family: 'HindSB', weight: 600, size: 14, fill: 'rgba(192,42,46,.85)', align: 'center' });
  ctx.restore();

  // ---- Letter body -----------------------------------------------------------------
  const lx = card.x + 56;
  const salY = card.y + 334;
  // "প্রিয় বিজয়," in warm red ink
  text(ctx, 'প্রিয় বিজয়,', lx, salY, { family: 'Atma', weight: 700, size: 62, fill: RED });
  // underline squiggle
  ctx.strokeStyle = 'rgba(192,42,46,.55)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let x = 0; x <= 268; x += 6) {
    const yv = salY + 14 + Math.sin(x * 0.14) * 3.2;
    x === 0 ? ctx.moveTo(lx, yv) : ctx.lineTo(lx + x, yv);
  }
  ctx.stroke();

  const body = 'তোমার ৫৫ বছরে দাঁড়িয়ে আবার তোমাকে চিঠি লিখছি। ১৯৭১-এর এই দিনে তুমি এসেছিলে রক্ত-সাগর পেরিয়ে; ২০২৪-এর জুলাইয়ে তোমার নামে আবার রাজপথ ভরে উঠেছিল লক্ষ কণ্ঠে। এই বছর তোমার সম্ভাষণে যুক্ত হলো আরও একটি নাম — শহীদ শরিফ ওসমান হাদি, যিনি শেষ পর্যন্ত বলেছিলেন, “লড়াই-ই সেখানে সর্বোত্তম ইবাদত।” তোমার পতাকা তাই আজ আমাদের ছাদে, কবরে, মিছিলে — সবখানে। ৫৫ পেরিয়ে ৫৬-এ আমরা তোমাকে আবার ডাকব, প্রতিবার নতুন করে।';
  // manual line breaks at ~34 chars for calligraphic rhythm using wrapLines
  const bOpt = { family: 'Tiro', size: 28.6, fill: INK };
  const lines = [];
  let cur = '';
  for (const word of body.split(' ')) {
    const t = cur ? cur + ' ' + word : word;
    if (measure(ctx, t, bOpt) <= card.w - 130) cur = t; else { lines.push(cur); cur = word; }
  }
  if (cur) lines.push(cur);
  let by = salY + 58;
  const lh = 43;
  lines.forEach((ln, i) => {
    text(ctx, ln, lx, by + i * lh, bOpt);
  });
  by += lines.length * lh;

  // signature
  text(ctx, 'চির আপনার,', lx + 520, by + 4, { family: 'HindSB', weight: 500, size: 25, fill: 'rgba(35,56,47,.8)', align: 'right' });
  text(ctx, 'রূপসী বাংলা', lx + 520, by + 54, { family: 'Atma', weight: 700, size: 44, fill: GREEN, align: 'right' });
  ctx.fillStyle = RED; circle(ctx, lx + 546, by + 38, 7); ctx.fill();

  // small ink monument doodle bottom-left inside card
  ctx.save();
  ctx.translate(card.x + 108, card.y + card.h - 26);
  ctx.strokeStyle = 'rgba(11,90,66,.7)'; ctx.lineWidth = 2; ctx.lineJoin = 'round';
  for (let i = 0; i < 5; i++) {
    const k = i / 4;
    const ph = 46 * (1 - k * 0.66), pw = 70 * (0.2 + k * 0.8);
    ctx.beginPath(); ctx.moveTo(0, -ph); ctx.lineTo(-pw / 2, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -ph); ctx.lineTo(pw / 2, 0); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(48, 0); ctx.stroke();
  ctx.restore();

  ctx.restore(); // end of card transform

  // ---- Outside bottom strip ---------------------------------------------------------
  text(ctx, 'শ্রদ্ধাঞ্জলি — শহীদ শরিফ ওসমান হাদি', 60, 992, { family: 'HindSB', weight: 600, size: 26, fill: INK });
  text(ctx, 'শহাদাত: ১৮ ডিসেম্বর ২০২৫  •  বিজয়ের চেতনায় অমর', 60, 1026, { family: 'HindSB', weight: 500, size: 23, fill: 'rgba(35,56,47,.78)' });
  brandMark(ctx, W - 60, 1018, { align: 'right', color: INK, alpha: 0.88, size: 24 });

  // ---- Finishing ---------------------------------------------------------------------
  applyGrain(ctx, W, H, { alpha: 0.15, strength: 44, seed: 83 });
  vignette(ctx, W, H, { strength: 0.34, inner: 0.55, color: '50,32,8' });
}
