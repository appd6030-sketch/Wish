/* ====================== سیٹنگز (یہاں سے بدلیں) ====================== */
const LINES = ["ایک ہی چاند کے نیچے،", "دو دل، ایک کہانی۔"];   // اوپر کی لکھائی
const SCENE_FONT = '"Noto Nastaliq Urdu","Jameel Noori Nastaleeq","Noto Naskh Arabic",serif';
/* ===================================================================== */

const STAGE_W = 540, STAGE_H = 900, GROUND = 770;      // اسٹیج کا سائز
const GX = 165, BX = 392;                               // لڑکی اور لڑکے کی جگہ
const GIRL_HAND = [262, 509];                           // لڑکی کا ہاتھ (یہاں سے پھول شروع)
const BOY_HAND = [298, 505];                            // لڑکے کا ہاتھ (یہاں پھول پہنچتا ہے)
const MOON_C = [440, 240];
const TOP_Y = 366;                                      // دونوں کے سروں کی اونچائی

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = p => 1 - Math.pow(1 - clamp(p), 3);
const easeIO = p => { p = clamp(p); return p * p * (3 - 2 * p); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;

/* ---------------- کینوس (صفحے کے اندر، پوری اسکرین) ---------------- */
const section = document.getElementById('moon');
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
let vw = 0, vh = 0, DPR = 1, S = 1, OX = 0, OY = 0, K = 1;
let silhouette, moonSprite;

function mk(w, h, k) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * k); c.height = Math.ceil(h * k);
  const x = c.getContext('2d');
  x.scale(k, k);
  return [c, x];
}

function resize() {
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return;
  DPR = Math.min(2.5, window.devicePixelRatio || 1);
  vw = Math.round(r.width); vh = Math.round(r.height);
  canvas.width = Math.round(vw * DPR);
  canvas.height = Math.round(vh * DPR);
  S = Math.min(vw / STAGE_W, vh / STAGE_H);        // اسٹیج ہر اسکرین میں فٹ
  OX = (vw - STAGE_W * S) / 2;
  OY = (vh - STAGE_H * S) / 2;
  K = S * DPR;
  silhouette = buildSilhouette(K);
  moonSprite = buildMoon(K);
  buildField();
}

/* ---------------- دونوں کے سائے (گلابی سے نیلا) ---------------- */
function bodyGradient(x) {
  const g = x.createLinearGradient(0, TOP_Y, 0, GROUND);
  g.addColorStop(0, '#f3a6e6');
  g.addColorStop(0.5, '#bba0ff');
  g.addColorStop(1, '#6e9cff');
  return g;
}

function buildSilhouette(k) {
  const [c, x] = mk(STAGE_W, STAGE_H, k);
  x.fillStyle = bodyGradient(x); x.strokeStyle = x.fillStyle;
  x.lineCap = 'round'; x.lineJoin = 'round';
  x.shadowColor = 'rgba(214,170,255,.55)'; x.shadowBlur = 16 * k;

  const shape = fn => { x.beginPath(); fn(); x.closePath(); x.fill(); };
  const oval = (cx, cy, rx, ry, rot = 0) => shape(() => x.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2));
  const limb = (w, pts) => {
    x.lineWidth = w; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
    x.stroke();
  };

  /* ===== لڑکی (بائیں، کھلے بالوں کے بغیر؛ بال الگ سے لہراتے ہیں) ===== */
  const g = GX;
  oval(g + 4, 406, 21, 27, 0.08);                                   // چہرہ
  oval(g + 24, 411, 4.5, 4.5);                                      // ناک
  oval(g + 20, 428, 6, 5);                                          // ٹھوڑی
  shape(() => { x.moveTo(g - 2, 426); x.lineTo(g + 14, 426); x.lineTo(g + 12, 456); x.lineTo(g, 456); }); // گردن
  shape(() => {                                                     // اوپر کا حصہ اور لمبا گاؤن
    x.moveTo(g - 30, 466);
    x.bezierCurveTo(g - 18, 452, g + 22, 452, g + 38, 466);          // کندھے
    x.bezierCurveTo(g + 40, 490, g + 30, 508, g + 28, 528);          // کمر دائیں
    x.bezierCurveTo(g + 40, 600, g + 92, 690, g + 142, 764);         // گاؤن دائیں سے فرش تک
    x.bezierCurveTo(g + 70, 782, g - 70, 782, g - 120, 764);         // گھیر
    x.bezierCurveTo(g - 66, 690, g - 30, 600, g - 22, 528);          // گاؤن بائیں
    x.bezierCurveTo(g - 24, 508, g - 32, 490, g - 30, 466);          // کمر بائیں
  });
  limb(12, [[g + 32, 472], [g + 66, 500], GIRL_HAND]);               // بڑھا ہوا بازو
  oval(GIRL_HAND[0] + 2, GIRL_HAND[1], 8, 6, -0.3);
  limb(11, [[g - 24, 474], [g - 38, 530], [g - 30, 592]]);           // لٹکتا بازو

  /* ===== لڑکا (دائیں) ===== */
  const b = BX;
  oval(b, 396, 24, 29);                                             // سر
  oval(b - 24, 402, 4.8, 4.8);                                      // ناک
  oval(b - 4, 377, 27, 16, -0.08);                                  // بال
  shape(() => { x.moveTo(b - 10, 420); x.lineTo(b + 10, 420); x.lineTo(b + 12, 450); x.lineTo(b - 12, 450); }); // گردن
  shape(() => {                                                     // کوٹ
    x.moveTo(b - 52, 478);
    x.bezierCurveTo(b - 50, 456, b - 26, 448, b, 450);
    x.bezierCurveTo(b + 26, 448, b + 50, 456, b + 52, 478);
    x.lineTo(b + 44, 640);
    x.lineTo(b - 44, 640);
  });
  shape(() => {                                                     // پتلون
    x.moveTo(b - 42, 626); x.lineTo(b + 42, 626);
    x.lineTo(b + 36, 768); x.lineTo(b + 6, 768);
    x.lineTo(b + 1, 676); x.lineTo(b - 4, 768);
    x.lineTo(b - 38, 768);
  });
  oval(b - 24, 768, 24, 7); oval(b + 22, 768, 24, 7);               // جوتے
  limb(17, [[b - 44, 482], [b - 70, 524], BOY_HAND]);                // بڑھا ہوا بازو
  oval(BOY_HAND[0] - 2, BOY_HAND[1], 9, 7, 0.3);
  limb(17, [[b + 48, 484], [b + 60, 556], [b + 54, 622]]);           // لٹکتا بازو
  oval(b + 54, 628, 8, 10);
  return c;
}

/* ---------------- لڑکی کے کھلے بال (ہوا میں لہراتے) ---------------- */
function drawHair() {
  const g = GX;
  const w1 = Math.sin(t * 1.3) * 5 + Math.pow(Math.max(0, Math.sin(t * .55)), 3) * 10;     // آہستہ لہر
  const w2 = Math.sin(t * 1.9 + 1) * 4;
  ctx.save();
  ctx.fillStyle = bodyGradient(ctx);
  ctx.shadowColor = 'rgba(214,170,255,.55)'; ctx.shadowBlur = 16 * K;
  ctx.beginPath();                                                   // پیچھے بہتے لمبے بال
  ctx.moveTo(g + 24, 392);
  ctx.bezierCurveTo(g + 22, 368, g - 6, 362, g - 20, 380);
  ctx.bezierCurveTo(g - 38, 404, g - 40, 440, g - 40 + w1 * .3, 482);
  ctx.bezierCurveTo(g - 46 + w1 * .6, 524, g - 38 + w1, 566, g - 50 + w1 * 1.5, 606);
  ctx.bezierCurveTo(g - 30 + w1 * 1.3, 618, g - 6 + w1, 598, g - 2 + w2, 560);
  ctx.bezierCurveTo(g + 2 + w2 * .6, 528, g - 10, 496, g - 6, 458);
  ctx.bezierCurveTo(g, 440, g - 16, 424, g - 12, 410);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();                                                   // کندھے کے آگے گرتی لٹ
  ctx.moveTo(g + 10, 432);
  ctx.bezierCurveTo(g + 30, 456, g + 38 + w2 * .4, 500, g + 30 + w2, 552);
  ctx.bezierCurveTo(g + 22 + w2, 556, g + 14, 520, g + 8, 482);
  ctx.bezierCurveTo(g + 4, 462, g + 2, 446, g + 4, 436);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- چاند ---------------- */
function buildMoon(k) {
  const s = 260, m = s / 2;
  const [c, x] = mk(s, s, k);
  for (let r = 120; r > 50; r -= 3) {
    const a = 0.2 * Math.pow(1 - (r - 50) / 70, 2);
    x.fillStyle = `rgba(255,240,190,${a})`;
    x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.fill();
  }
  const [c2, x2] = mk(s, s, k);
  x2.fillStyle = '#fff4cd';
  x2.beginPath(); x2.arc(m, m, 52, 0, Math.PI * 2); x2.fill();
  x2.globalCompositeOperation = 'destination-out';
  x2.beginPath(); x2.arc(m + 24, m - 12, 46, 0, Math.PI * 2); x2.fill();
  x.drawImage(c2, 0, 0, s, s);
  return c;
}

/* ---------------- دل (اوپر سے بارش) ---------------- */
const HEART_COLORS = ['#ff4678', '#ff78aa', '#ffaad2', '#c878ff', '#ff325a'];
const heartSprites = HEART_COLORS.map(col => {
  const R = 128, [c, x] = mk(R, R, 1);
  x.shadowColor = col; x.shadowBlur = 14; x.fillStyle = col;
  x.beginPath();
  for (let d = 0; d <= 360; d += 5) {
    const a = d * Math.PI / 180;
    const hx = 16 * Math.pow(Math.sin(a), 3);
    const hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
    const px = R / 2 + hx * (R * 0.36) / 17, py = R / 2 - hy * (R * 0.36) / 17 + 4;
    d ? x.lineTo(px, py) : x.moveTo(px, py);
  }
  x.closePath(); x.fill();
  return c;
});

/* ---------------- ہاتھ میں دیا جانے والا گلاب ---------------- */
function drawRose(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#b79cff'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(-22, 44); ctx.quadraticCurveTo(-12, 20, 0, 6); ctx.stroke();
  ctx.fillStyle = '#9c86f0';
  ctx.beginPath(); ctx.ellipse(-16, 28, 9, 4, -0.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-8, 36, 8, 3.5, 0.5, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(0, -4, 1, 0, -4, 16);
  g.addColorStop(0, '#ff7fb6'); g.addColorStop(1, '#ff4f93');
  ctx.fillStyle = g;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + 0.3;
    ctx.beginPath(); ctx.arc(Math.cos(a) * 8, -4 + Math.sin(a) * 8, 8.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#d02c75'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -4, 6, 0.4, 5.2); ctx.stroke();
  ctx.beginPath(); ctx.arc(1, -4, 2.8, 1, 6); ctx.stroke();
  ctx.restore();
}

/* ====================== گلابوں کا باغ ====================== */
const FIELD = { rows: 28, horizon: 655 };      // rows = قطاریں | horizon = افق کی اونچائی (اسٹیج پر)
let roseRows = [], fireflies = [], trees = [], horizonY = 0;

function rng(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let r = Math.imul(seed ^ seed >>> 15, 1 | seed);
    r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r;
    return ((r ^ r >>> 14) >>> 0) / 4294967296;
  };
}

const ROSE_PALETTE = [
  ['#ff4a5e', '#c1121f', '#6e0a14'], ['#ff2d55', '#b3092f', '#5e061c'],
  ['#ee3a46', '#a50f1c', '#560810'], ['#ff6a7a', '#d1213a', '#7a0d20']
];
const roseHeads = ROSE_PALETTE.map(([hi, mid, lo]) => {
  const R = 96, [c, x] = mk(R, R, 1), m = R / 2;
  const glow = x.createRadialGradient(m, m, R * 0.1, m, m, R * 0.5);
  glow.addColorStop(0, 'rgba(255,60,80,.35)'); glow.addColorStop(1, 'rgba(255,60,80,0)');
  x.fillStyle = glow; x.fillRect(0, 0, R, R);
  const petal = (px, py, r, c1, c2) => {
    const g = x.createRadialGradient(px - r * .3, py - r * .3, r * .1, px, py, r);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
  };
  for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7 + .2; petal(m + Math.cos(a) * R * .2, m + Math.sin(a) * R * .2, R * .2, mid, lo); }
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 + .7; petal(m + Math.cos(a) * R * .12, m + Math.sin(a) * R * .12, R * .15, hi, mid); }
  petal(m, m, R * .11, hi, mid);
  x.strokeStyle = 'rgba(70,0,12,.55)'; x.lineWidth = R * .022; x.lineCap = 'round';
  x.beginPath();
  for (let a = .5; a < 7.5; a += .2) { const r = a * 1.7; x.lineTo(m + Math.cos(a + .5) * r, m + Math.sin(a + .5) * r); }
  x.stroke();
  return c;
});

const leafSprite = (() => {
  const [c, x] = mk(48, 20, 1);
  const g = x.createLinearGradient(0, 0, 48, 0);
  g.addColorStop(0, '#1c6b45'); g.addColorStop(1, '#34a56f');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, 10);
  x.quadraticCurveTo(22, -4, 48, 10); x.quadraticCurveTo(22, 24, 0, 10); x.fill();
  return c;
})();

const ffSprite = (() => {
  const [c, x] = mk(40, 40, 1);
  const g = x.createRadialGradient(20, 20, 1, 20, 20, 20);
  g.addColorStop(0, 'rgba(230,255,150,1)'); g.addColorStop(.3, 'rgba(190,255,110,.55)'); g.addColorStop(1, 'rgba(190,255,110,0)');
  x.fillStyle = g; x.fillRect(0, 0, 40, 40);
  return c;
})();

function buildField() {
  const rand = rng(7);
  horizonY = OY + FIELD.horizon * S;
  const span = Math.max(60, vh + 70 * S - horizonY);
  const feetY = OY + (GROUND - 6) * S;
  const density = vw < 500 ? 0.8 : 1;
  roseRows = [];
  for (let r = 0; r < FIELD.rows; r++) {
    const u = (r + 1) / FIELD.rows;
    const y = horizonY + span * Math.pow(u, 1.7);
    const sc = S * (0.16 + 1.55 * Math.pow(u, 1.25));
    const spacing = Math.max(8, 30 * sc / density);
    const n = Math.min(90, Math.ceil((vw + 80) / spacing));
    const items = [];
    for (let i = 0; i < n; i++) {
      items.push({
        x: -40 + (i + rand() * .9) * ((vw + 80) / n), dy: (rand() - .5) * spacing * .8,
        v: Math.floor(rand() * 4), ph: rand() * 6.28, lean: (rand() - .5) * .18,
        h: .8 + rand() * .5, sz: .85 + rand() * .35, leaf: rand() < .7, side: rand() < .5 ? 1 : -1
      });
    }
    roseRows.push({ u, y, sc, items, front: y >= feetY });
  }
  fireflies = Array.from({ length: 26 }, () => ({
    x: rand() * vw, y: horizonY + rand() * span * .9, ph: rand() * 6.28, sp: .8 + rand() * 1.4, r: .6 + rand() * .8
  }));
  trees = [];
  for (let x = -10; x < vw + 20; x += 8 + rand() * 12) trees.push({ x, w: (6 + rand() * 7) * S, h: (18 + rand() * 30 + (rand() < .15 ? 26 : 0)) * S });
}

function windAt(x, u) {
  return Math.sin(t * 1.15 + x * .011 + u * 2.2) * .55 + Math.sin(t * 2.4 + x * .027) * .22
       + Math.pow(Math.max(0, Math.sin(t * .55 - x * .0045)), 3) * .9;
}

function drawRoseRow(row) {
  const col = [26 - 6 * row.u, 66 + 38 * row.u, 96 - 38 * row.u].map(Math.round);
  const heads = [];
  ctx.globalAlpha = .45 + .55 * row.u;
  ctx.strokeStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
  ctx.lineWidth = Math.max(.8, row.sc * 3.2); ctx.lineCap = 'round';
  ctx.beginPath();
  for (const it of row.items) {
    const start = 2 + row.u * 2.5;
    const g = easeOut(seg(t, start, start + 1.6));
    if (g <= 0) continue;
    const bx = it.x, by = row.y + it.dy, len = row.sc * 120 * it.h * g;
    const th = windAt(bx, row.u) * .30 + it.lean;
    const hx = bx + Math.sin(th) * len, hy = by - Math.cos(th) * len;
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + Math.sin(th) * len * .28, by - len * .6, hx, hy);
    heads.push([hx, hy, th, it, g, bx, by, len]);
  }
  ctx.stroke();

  for (const [hx, hy, th, it, g, bx, by, len] of heads) {
    if (!it.leaf || len < 16) continue;
    const s = .45, lx = (1 - s) * (1 - s) * bx + 2 * (1 - s) * s * (bx + Math.sin(th) * len * .28) + s * s * hx;
    const ly = (1 - s) * (1 - s) * by + 2 * (1 - s) * s * (by - len * .6) + s * s * hy;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(th - it.side);
    if (it.side < 0) ctx.scale(-1, 1);
    const lw = len * .32; ctx.drawImage(leafSprite, 0, -lw * .21, lw, lw * .42);
    ctx.restore();
  }
  for (const [hx, hy, th, it, g] of heads) {
    const size = row.sc * 52 * it.sz * g;
    if (size < 5) { ctx.fillStyle = '#a8132a'; ctx.fillRect(hx - size / 2, hy - size / 2, size, size * .9); continue; }
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(th * .9 + Math.sin(t * 2 + it.ph) * .08);
    ctx.drawImage(roseHeads[it.v], -size / 2, -size / 2, size, size);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function drawField(front) {
  if (!roseRows.length) return;
  const show = seg(t, 1.5, 3.5);
  if (show <= 0) return;
  if (!front) {
    ctx.globalAlpha = show;
    const g = ctx.createLinearGradient(0, horizonY, 0, vh);
    g.addColorStop(0, '#102b44'); g.addColorStop(.35, '#0a2a22'); g.addColorStop(1, '#041510');
    ctx.fillStyle = g; ctx.fillRect(0, horizonY, vw, vh - horizonY + 2);
    ctx.fillStyle = '#060a26'; ctx.beginPath();
    trees.forEach(tr => { ctx.moveTo(tr.x - tr.w, horizonY + 2); ctx.lineTo(tr.x, horizonY - tr.h); ctx.lineTo(tr.x + tr.w, horizonY + 2); });
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  roseRows.forEach(row => { if (row.front === front) drawRoseRow(row); });
  if (!front) {
    const f = ctx.createLinearGradient(0, horizonY - 50 * S, 0, horizonY + 120 * S);
    f.addColorStop(0, 'rgba(140,110,230,0)'); f.addColorStop(.4, `rgba(150,120,240,${.22 * show})`); f.addColorStop(1, 'rgba(140,110,230,0)');
    ctx.fillStyle = f; ctx.fillRect(0, horizonY - 50 * S, vw, 170 * S);
  } else {
    fireflies.forEach(ff => {
      const x = ff.x + Math.sin(t * .6 + ff.ph) * 30 * S, y = ff.y + Math.cos(t * .8 + ff.ph * 1.3) * 18 * S;
      ctx.globalAlpha = (.3 + .7 * Math.max(0, Math.sin(t * ff.sp + ff.ph))) * show;
      const s = 26 * S * ff.r;
      ctx.drawImage(ffSprite, x - s / 2, y - s / 2, s, s);
    });
    ctx.globalAlpha = 1;
  }
}

/* ---------------- حالت ---------------- */
let started = false, visible = false, t = 0;
let hearts = [], shoot = null, nextShoot = 3;
const stars = Array.from({ length: 150 }, () => ({
  u: Math.random(), v: Math.random(),
  r: [0.8, 1, 1.2, 1.6, 2.2][Math.floor(Math.random() * 5)],
  ph: Math.random() * 6.28, sp: 1.2 + Math.random() * 2.8,
  big: Math.random() < 0.4
}));

function update(dt) {
  if (!started) return;
  t += dt;
  const rate = clamp((vw * vh) / (540 * 900), 0.8, 2) * 0.22;
  if (t > 6.5 && Math.random() < rate) {                          // اوپر سے دلوں کی بارش
    hearts.push({
      x: Math.random() * vw, y: -30 * S,
      v: (90 + Math.random() * 160) * S,
      size: (7 + Math.random() * 15) * S,
      ci: Math.floor(Math.random() * 5),
      ph: Math.random() * 6.28, amp: (8 + Math.random() * 24) * S,
      rot: (Math.random() - 0.5) * 0.6, a: 0.55 + Math.random() * 0.45
    });
  }
  hearts.forEach(h => h.y += h.v * dt);
  hearts = hearts.filter(h => h.y < vh + 60);

  if (t > nextShoot && !shoot) {
    shoot = { x: vw * (0.45 + Math.random() * 0.5), y: vh * 0.04, vx: -vw * 0.8, vy: vh * 0.4, l: 0 };
    nextShoot = t + 6 + Math.random() * 6;
  }
  if (shoot) {
    shoot.l += dt; shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt;
    if (shoot.l > 0.9) shoot = null;
  }
}

/* ---------------- ڈرائنگ ---------------- */
function drawText() {
  let fs = 46;
  ctx.font = `${fs}px ${SCENE_FONT}`;
  const widest = Math.max(...LINES.map(l => ctx.measureText(l).width));
  if (widest > 490) { fs = Math.floor(fs * 490 / widest); ctx.font = `${fs}px ${SCENE_FONT}`; }
  ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = '#b69cff'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#f7f2ff';

  const allWords = LINES.map(l => l.split(' '));
  const total = allWords.reduce((n, w) => n + w.length, 0);
  const wf = total * seg(t, 4.5, 8.5);
  let offset = 0;
  allWords.forEach((words, i) => {
    const shown = clamp(wf - offset, 0, words.length);
    offset += words.length;
    if (shown <= 0) return;
    const full = Math.floor(shown), frac = shown - full;
    const right = (STAGE_W + ctx.measureText(LINES[i]).width) / 2;
    const y = 98 + i * (fs * 1.75);
    if (full < words.length && frac > 0) {
      ctx.globalAlpha = frac;
      ctx.fillText(words.slice(0, full + 1).join(' '), right, y);
    }
    ctx.globalAlpha = 1;
    if (full > 0) ctx.fillText(words.slice(0, full).join(' '), right, y);
  });
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  ctx.direction = 'ltr';
}

function draw() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = '#030210';
  ctx.fillRect(0, 0, vw, vh);
  const groundY = OY + (GROUND - 30) * S;

  // چمکتے تارے
  const shown = Math.floor(stars.length * seg(t, 0, 3));
  for (let i = 0; i < shown; i++) {
    const s = stars[i];
    const b = 0.5 + 0.5 * Math.sin(t * s.sp + s.ph);
    const x = s.u * vw, y = s.v * groundY;
    ctx.fillStyle = ctx.strokeStyle = `rgba(255,255,255,${0.3 + 0.7 * b})`;
    ctx.beginPath(); ctx.arc(x, y, s.r * Math.max(0.8, S * 0.9), 0, Math.PI * 2); ctx.fill();
    if (s.big) {
      const L = (3 + s.r * 3 * b) * Math.max(0.8, S);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - L, y); ctx.lineTo(x + L, y);
      ctx.moveTo(x, y - L); ctx.lineTo(x, y + L);
      ctx.stroke();
    }
  }
  if (shoot) {
    const a = 1 - shoot.l / 0.9;
    const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 0.18, shoot.y - shoot.vy * 0.18);
    g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y);
    ctx.lineTo(shoot.x - shoot.vx * 0.18, shoot.y - shoot.vy * 0.18); ctx.stroke();
  }

  drawField(false);                                                    // گلابوں کی پچھلی قطاریں

  ctx.save();
  ctx.translate(OX, OY); ctx.scale(S, S);

  const halo = ctx.createRadialGradient(275, 600, 20, 275, 600, 330);
  halo.addColorStop(0, 'rgba(150,100,255,.20)'); halo.addColorStop(1, 'rgba(150,100,255,0)');
  ctx.globalAlpha = easeOut(seg(t, 1, 4));
  ctx.fillStyle = halo; ctx.fillRect(-300, 250, STAGE_W + 600, 700);

  ctx.globalAlpha = easeOut(seg(t, 0.3, 2.5));                         // چاند
  ctx.drawImage(moonSprite, MOON_C[0] - 130, MOON_C[1] - 130, 260, 260);
  ctx.globalAlpha = 1;

  const hgt = Math.floor((GROUND - (TOP_Y - 14)) * easeOut(seg(t, 1.5, 5.0)));   // نیچے سے اوپر بھرتے ہیں
  if (hgt > 0) {
    const sy = GROUND - hgt;
    ctx.drawImage(silhouette, 0, sy * K, STAGE_W * K, (hgt + 20) * K, 0, sy, STAGE_W, hgt + 20);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, sy, STAGE_W, hgt + 20); ctx.clip();
    drawHair();                                                         // کھلے بال
    ctx.restore();
  }

  if (t > 4.8) {                                                        // لڑکی لڑکے کو گلاب دیتی ہے
    const pop = easeOut(seg(t, 4.8, 5.6));
    const e = easeIO(seg(t, 6.0, 8.0));
    const fx = lerp(GIRL_HAND[0], BOY_HAND[0], e);
    const fy = lerp(GIRL_HAND[1], BOY_HAND[1], e) - Math.sin(Math.PI * e) * 22;
    drawRose(fx, fy - 12, pop);
  }

  drawText();
  ctx.restore();

  drawField(true);                                                      // آگے کی قطاریں اور جگنو

  hearts.forEach(h => {                                                 // دلوں کی بارش
    const x = h.x + Math.sin(t * 2 + h.ph) * h.amp;
    ctx.save();
    ctx.globalAlpha = h.a;
    ctx.translate(x, h.y);
    ctx.rotate(h.rot + Math.sin(t * 1.5 + h.ph) * 0.25);
    ctx.drawImage(heartSprites[h.ci], -h.size * 1.4, -h.size * 1.4, h.size * 2.8, h.size * 2.8);
    ctx.restore();
  });
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (visible && vw) { update(dt); draw(); }
  requestAnimationFrame(frame);
}

/* ---------------- شروع: جب یہ حصہ اسکرین پر آئے ---------------- */
new IntersectionObserver(entries => {
  const e = entries[0];
  visible = e.isIntersecting;
  if (e.intersectionRatio >= 0.45) started = true;                      // ایک بار شروع ہو کر چلتی رہتی ہے
}, { threshold: [0, 0.45] }).observe(section);

new ResizeObserver(resize).observe(canvas);
resize();
requestAnimationFrame(frame);