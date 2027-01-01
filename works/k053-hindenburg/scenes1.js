/* ================= 記録 #053 ヒンデンブルク号爆発事故: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
// a black plate with one line of 16px text. Kept left of the date card (x 216.., y ..76: 連絡124) and above the dialog window.
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); if (y < 100 && x + s.width > 204 && 204 - s.width >= 40) x = 204 - s.width; R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 10) + ')'; for (let i = 0; i < 900; i++) P(x, hash(i) * W, hash(i + 7) * H, c2); return cv; }), 0, 0); }
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 32, col); R(c, x - 6, y - 4, s.width + 12, 40, '#000000'); c.drawImage(s, x, y); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- cast (1937 / 1997) ---- */
const CREW = { id: 'crew', top: 'uniform', coat: '#e8e4d8', pants: '#e8e4d8', shoes: '#2c2c2c', skin: '#e0c0a0', hair: '#3c2c1c', hairStyle: 'short', hat: 'cap', hatCol: '#e8e4d8' };
const NAVY = { id: 'navy', top: 'uniform', coat: '#1c2440', pants: '#1c2440', shoes: '#141414', skin: '#e0c0a0', hair: '#2c2418', hairStyle: 'short', hat: 'police', hatCol: '#1c2440', badge: true };
const RADIO = { id: 'rad', top: 'jacket', coat: '#5c4c3c', shirt: '#e8e4d8', tie: '#7c2c2c', pants: '#4c4034', shoes: '#2c1c14', skin: '#e4c4a4', hair: '#3c2c1c', hairStyle: 'side', hat: 'fedora', hatCol: '#3c3428' };
const CAM = { id: 'cam', top: 'jacket', coat: '#3c3c44', shirt: '#e8e4d8', pants: '#34343c', shoes: '#141414', skin: '#e0c0a0', hair: '#2c2418', hairStyle: 'short', hat: 'fedora', hatCol: '#2c2c30' };
const BAIN = { id: 'bain', top: 'jacket', coat: '#4c5c6c', shirt: '#e8e4d8', tie: '#2c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8a8', hair: '#c8c8c8', hairStyle: 'side', glasses: true };
const ENG = { id: 'eng', top: 'jacket', coat: '#5c5448', shirt: '#e8e4d8', pants: '#4c4438', shoes: '#2c241c', skin: '#e0c0a0', hair: '#4c3c2c', hairStyle: 'side' };
const FOLK = [
  { id: 'f1', top: 'jacket', coat: '#5c5c64', shirt: '#e8e4d8', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#3c3c3c', hairStyle: 'short', hat: 'fedora', hatCol: '#3c3c44' },
  { id: 'f2', top: 'dress', coat: '#8c4c4c', skin: '#ecd0b8', hair: '#2c1c14', hairStyle: 'long', shoes: '#1c1c1c' },
  { id: 'f3', top: 'jacket', coat: '#6c5c44', shirt: '#e8e4d8', pants: '#4c4438', shoes: '#1c1c1c', skin: '#dcb898', hair: '#1c1c1c', hairStyle: 'short', hat: 'fedora', hatCol: '#5c4c34' },
  { id: 'f4', top: 'dress', coat: '#4c5c8c', skin: '#e4c8b0', hair: '#8c5c2c', hairStyle: 'curly', shoes: '#1c1c1c' },
  { id: 'f5', top: 'shirt', coat: '#d8d0b8', shirt: '#e8e4d8', pants: '#5c5444', shoes: '#1c1c1c', skin: '#d8b490', hair: '#2c2824', hairStyle: 'side' },
];
function crowd(c, t, y = 160, n = 5, x0 = 40, gap = 52, o = {}) { for (let i = 0; i < n; i++) person(c, FOLK[i % 5], x0 + i * gap, y + (i % 2) * 2, { flip: o.flip != null ? o.flip : i % 2 === 1, expr: o.expr || 'normal', blink: (Math.floor(t * 0.7 + i) % 5 === 0) ? 1 : 0 }); }

/* ---- faces (48x48): Addison Bain, the hydrogen program manager ---- */
function bainFace(o = {}) {
  return SPR('bnF' + (o.blink || 0), 48, 48, c => {
    const sk = '#e8c8a8', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#4c5c6c'); PF(c, [18, 37, 24, 45, 30, 37], '#e8e4d8'); R(c, 22, 39, 4, 8, '#2c3c5c');
    R(c, 20, 30, 8, 8, sk2); E(c, 24, 22, 10.5, 13, sk2); E(c, 23.5, 21.5, 10, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 13, 10, 19, 6, 31, 6, 35, 10, 35, 18, 31, 11, 18, 12], '#c8c8c8'); L(c, 19, 8, 31, 9, '#e8e8e8');
    R(c, 16, 19, 7, 5, '#2c2c34'); R(c, 25, 19, 7, 5, '#2c2c34'); R(c, 17, 20, 5, 3, '#dce8f0'); R(c, 26, 20, 5, 3, '#dce8f0'); L(c, 23, 21, 25, 21, '#2c2c34');
    if (o.blink) { R(c, 18, 21, 3, 1, '#3c2c24'); R(c, 27, 21, 3, 1, '#3c2c24'); } else { R(c, 19, 21, 2, 2, '#1c1410'); R(c, 28, 21, 2, 2, '#1c1410'); }
    L(c, 17, 17, 22, 17, '#a8a8a8'); L(c, 26, 17, 31, 17, '#a8a8a8');
    L(c, 24, 24, 23, 28, sk2); R(c, 21, 31, 7, 1, '#8c4c3c');
  });
}
const FACE = { bain: o => bainFace(o) };
const PORTRAITS = { bain: p => withMouth('pmbn', bainFace({ blink: p.blink }), p, 24, 31) };
function closeFace(c, t, face, o = {}) { return closeUp(c, t, face, Object.assign({ bg: ['#0c0c14', '#2c3444'], glow: '#c8d8f0' }, o)); }

/* ---- the airship: nose to the right. s = scale (1 = 200px long). o.fire 0..1 burns from the tail forward; o.frame shows the bare ribs; o.tilt (radians, tail down); o.lit (cabin windows at night) ---- */
function airship(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(-(o.tilt || 0)); c.scale(s, s);
  const Lh = 100, Hh = 17, fire = o.fire || 0, night = !!o.night;
  const body = [], N = 24; for (let i = 0; i <= N; i++) { const u = i / N, xx = -Lh + u * 2 * Lh, r = Hh * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08 + 0.02)), 0.55) * (u < 0.15 ? 0.6 + u * 2.6 : 1); body.push([xx, -r]); } for (let i = N; i >= 0; i--) body.push([body[i][0], -body[i][1]]);
  const burnX = Lh - 2 * Lh * (1 - fire); // everything left of burnX has burned (tail first)
  const shell = night ? ['#8c9098', '#4c5058'] : ['#d8dce0', '#8c9098'];
  // fins
  PF(c, [-Lh + 8, -Hh + 6, -Lh - 6, -Hh - 12, -Lh + 24, -Hh + 2], o.frame ? 'rgba(0,0,0,0)' : '#a8acb4'); PF(c, [-Lh + 8, Hh - 6, -Lh - 6, Hh + 12, -Lh + 24, Hh - 2], o.frame ? 'rgba(0,0,0,0)' : '#a8acb4');
  if (!o.frame) { c.save(); c.beginPath(); body.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.clip(); R(c, -Lh - 2, -Hh - 2, 2 * Lh + 4, 2 * Hh + 4, shell[1]); R(c, -Lh - 2, -Hh - 2, 2 * Lh + 4, Hh + 4, shell[0]); for (let k = -Lh + 10; k < Lh; k += 12) L(c, k, -Hh, k, Hh, night ? '#6c7078' : '#b8bcc4'); L(c, -Lh, -Hh * 0.45, Lh, -Hh * 0.45, night ? '#9ca0a8' : '#eceef0'); if (fire > 0) R(c, -Lh - 4, -Hh - 4, burnX + Lh + 4, 2 * Hh + 8, '#1c1410'); c.restore(); }
  if (o.frame || fire > 0) { const x1 = o.frame ? Lh : burnX; c.save(); for (let k = -Lh + 10; k < x1; k += 12) { const r = Hh * 0.95; L(c, k, -r, k, r, '#2c2420'); } L(c, -Lh + 4, 0, x1, 0, '#2c2420'); L(c, -Lh + 8, -Hh * 0.7, x1, -Hh * 0.8, '#2c2420'); L(c, -Lh + 8, Hh * 0.7, x1, Hh * 0.8, '#2c2420'); c.restore(); }
  // gondola
  if (!o.frame) { R(c, 30, Hh - 1, 26, 6, night ? '#5c6068' : '#b8bcc4'); for (let k = 0; k < 5; k++) R(c, 33 + k * 5, Hh + 1, 3, 2, night || o.lit ? '#f8d890' : '#384c5c'); }
  // flames: a moving front at burnX, with the burnt part still smouldering
  if (fire > 0 && fire < 1.05) { for (let i = 0; i < 18; i++) { const fx = burnX - hash(i) * 40 * Math.min(1, fire * 2), fy = (hash(i + 9) - 0.5) * Hh * 2, fl = 6 + 6 * Math.sin(t * 17 + i * 3); E(c, fx, fy - fl * 0.4, 7 + hash(i + 2) * 6, fl, i % 3 ? '#f88c28' : '#f8d050'); E(c, fx, fy - fl * 0.5, 3, fl * 0.5, '#fff0b0'); } glow(c, burnX - 10, 0, 90, 60, '#f8a040', 0.45); }
  c.restore();
}
function smoke(c, t, x, y, n = 8, a = 0.5) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const p = (t * 0.2 + i / n) % 1; E(c, x + Math.sin(i * 2 + t) * 10 + p * 20, y - p * 60, 10 + p * 18, 8 + p * 12, '#3c3834'); } c.restore(); }

/* ---- props ---- */
function mast(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const col = o.night ? '#3c3c44' : '#6c6c74'; L(c, -14, 0, -2, -70, col, 2); L(c, 14, 0, 2, -70, col, 2); for (let k = 0; k < 7; k++) { const yy = -k * 10, w = 14 - k * 1.7; L(c, -w, yy, w, yy, col); L(c, -w, yy, w - 1.7, yy - 10, col); } R(c, -4, -76, 8, 6, col); P(c, 0, -78, '#f83030'); c.restore(); }
function hangar(c, x, y, w = 160, o = {}) { const col = o.night ? '#2c2c34' : '#8c8c94'; E(c, x + w / 2, y, w / 2, 46, col); R(c, x, y, w, 40, col); for (let k = 1; k < 8; k++) L(c, x + k * w / 8, y - 44 * Math.sin(Math.PI * k / 8), x + k * w / 8, y + 40, o.night ? '#24242c' : '#7c7c84'); }
function micStand(c, x, y) { L(c, x, y, x, y - 40, '#2c2c2c', 2); E(c, x, y - 44, 4, 5, '#5c5c64'); R(c, x - 3, y - 46, 6, 2, '#8c8c94'); R(c, x - 8, y - 1, 16, 2, '#2c2c2c'); }
function newsCam(c, x, y) { L(c, x - 10, y, x, y - 30, '#3c3024', 2); L(c, x + 10, y, x, y - 30, '#3c3024', 2); L(c, x, y, x, y - 30, '#3c3024', 2); R(c, x - 10, y - 44, 22, 14, '#2c2c30'); E(c, x - 4, y - 48, 6, 6, '#3c3c44'); E(c, x + 8, y - 48, 6, 6, '#3c3c44'); R(c, x + 12, y - 40, 8, 5, '#5c5c64'); }
function radioSet(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -20, -30, 40, 30, '#6c4424'); E(c, 0, -30, 20, 8, '#6c4424'); R(c, -14, -26, 28, 14, '#c8b48c'); for (let k = -12; k < 14; k += 3) L(c, k, -26, k, -12, '#8c7c5c'); E(c, -8, -6, 2.5, 2.5, '#2c1c14'); E(c, 8, -6, 2.5, 2.5, '#2c1c14'); c.restore(); }
function ship(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-60, 0, 60, 0, 70, -14, -66, -14], '#1c1c24'); R(c, -60, -20, 110, 6, '#e8e4d8'); R(c, -40, -26, 70, 6, '#e8e4d8'); for (const k of [-24, -4, 16]) { R(c, k, -40, 10, 14, '#c83c2c'); R(c, k, -40, 10, 3, '#1c1c1c'); } c.restore(); }
function plane(c, x, y, s = 1, col = '#5c5c4c') { c.save(); c.translate(x, y); c.scale(s, s); R(c, -10, -2, 20, 4, col); R(c, -2, -10, 4, 20, col); R(c, -12, -5, 3, 10, col); R(c, 9, -1, 3, 2, '#c8c8c8'); c.restore(); }
function sparks(c, t, x, y, n = 6) { for (let i = 0; i < n; i++) { if (Math.sin(t * 30 + i * 7) < 0.2) continue; const a = hash(i + Math.floor(t * 10)) * Math.PI * 2, r = 4 + hash(i + 3) * 8; L(c, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, '#c8e8ff', 1); } glow(c, x, y, 14, 14, '#a8d8ff', 0.4); }
function paintChip(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-20, -10, 18, -14, 22, 10, -16, 14], '#b8bcc4'); PF(c, [-20, -10, 18, -14, 20, -4, -18, 0], '#8c4c34'); for (let k = 0; k < 6; k++) P(c, -14 + k * 6, -6 + (k % 2), '#c8ccd4'); c.restore(); }
function balloon(c, x, y, col, lbl) { E(c, x, y, 14, 17, col); E(c, x - 4, y - 6, 4, 5, '#ffffff'); L(c, x, y + 17, x, y + 40, '#8c8c8c'); TX(c, lbl, x - 8, y - 8, '#1c1c24', 16, null); }

/* ---- places ---- */
function field(c, t, o = {}) {
  if (o.night) VG(c, 0, 0, W, 160, ['#0c1024', '#2c3454']); else if (o.storm) VG(c, 0, 0, W, 160, ['#2c3038', '#5c6068']); else if (o.dusk) VG(c, 0, 0, W, 160, ['#2c3458', '#c87c5c']); else VG(c, 0, 0, W, 160, ['#7cacd8', '#d0e0ec']);
  if (o.night) for (let i = 0; i < 30; i++) P(c, hash(i) * W, hash(i + 4) * 80, '#c8c8d8');
  R(c, 0, 140, W, 20, o.night || o.dusk ? '#2c3424' : '#6c8c4c'); R(c, 0, 160, W, 80, o.night || o.dusk ? '#24281c' : '#5c7c44');
  if (o.hangar !== false) hangar(c, 10, 132, 110, { night: o.night || o.dusk });
  if (o.mast !== false) mast(c, o.mx || 250, 160, 1, { night: o.night || o.dusk });
  if (o.storm) for (let i = 0; i < 40; i++) { const x = (hash(i) * W + t * 60) % W, y = (hash(i + 7) * 160 + t * 240) % 160; L(c, x, y, x - 3, y + 8, '#9ca4b0'); }
}
function skyOnly(c, t, o = {}) { if (o.night) VG(c, 0, 0, W, H, ['#0c1024', '#2c3454']); else if (o.dusk) VG(c, 0, 0, W, H, ['#2c3458', '#c87c5c']); else VG(c, 0, 0, W, H, ['#6ca0d0', '#d8e8f0']); for (let i = 0; i < 5; i++) { const x = (hash(i) * 400 - t * 6 * (1 + i % 2)) % 400; E(c, x < -40 ? x + 400 : x, 40 + i * 24, 30, 8, o.night ? '#343c5c' : '#f4f8fc'); } }
function sea(c, t, o = {}) { skyOnly(c, t, o); R(c, 0, 150, W, 90, o.night ? '#142038' : '#3c6c9c'); for (let i = 0; i < 20; i++) { const x = (hash(i) * 340 + t * 10) % 340 - 10, y = 154 + hash(i + 5) * 80; R(c, x, y, 12, 1, o.night ? '#2c4c6c' : '#8cb4d8'); } }
function atlas(c, t, o = {}) { bgF(c, '#0c1c30', t); PF(c, [0, 30, 60, 40, 90, 80, 70, 150, 30, 170, 0, 160], '#3c5c3c'); PF(c, [320, 20, 250, 30, 230, 60, 250, 90, 236, 130, 270, 160, 320, 170], '#3c5c3c'); const k = o.k == null ? 1 : o.k, a = [262, 70], b = [70, 80]; const px = lerp(a[0], b[0], k), py = lerp(a[1], b[1], k) - Math.sin(Math.PI * k) * 24; c.save(); c.setLineDash([4, 4]); c.strokeStyle = '#f8e060'; c.lineWidth = 1; c.beginPath(); for (let i = 0; i <= 20; i++) { const q = i / 20 * k, xx = lerp(a[0], b[0], q), yy = lerp(a[1], b[1], q) - Math.sin(Math.PI * q) * 24; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); E(c, a[0], a[1], 3, 3, '#f8f0d0'); E(c, b[0], b[1], 3, 3, '#f8f0d0'); airship(c, t, px, py, 0.16, {}); if (o.labels !== false) { TX(c, 'フランクフルト', 184, 96, '#f8f0d0', 16, null); TX(c, 'レイクハースト', 44, 100, '#f8f0d0', 16, null); } }
function lab(c, t, o = {}) { bgF(c, '#1c2430', t); R(c, 0, 160, W, 80, '#2c3440'); R(c, 160, 130, 150, 8, '#8c949c'); R(c, 170, 138, 6, 22, '#5c646c'); R(c, 294, 138, 6, 22, '#5c646c'); R(c, 200, 20, 100, 60, '#0c1420'); R(c, 204, 24, 92, 52, '#2c4c6c'); for (let k = 0; k < 4; k++) L(c, 210, 66 - k * 10, 290, 58 - k * 11 + (k % 2) * 6, '#8cc8f0'); }
function museum(c, t, o = {}) { bgF(c, '#2c2820', t); R(c, 0, 160, W, 80, '#4c4034'); for (let x = 20; x < W; x += 70) { R(c, x, 20, 12, 140, '#c8bca4'); R(c, x - 3, 18, 18, 4, '#d8ccb4'); } }
function theater(c, t, o = {}) { bgF(c, '#140c0c', t); R(c, 50, 24, 220, 110, '#e8e4d8'); glow(c, 160, 80, 140, 80, '#f8f0e0', 0.2); PF(c, [30, 10, 60, 10, 60, 150, 30, 160], '#7c1c1c'); PF(c, [290, 10, 260, 10, 260, 150, 290, 160], '#7c1c1c'); for (let i = 0; i < 7; i++) E(c, 40 + i * 42, 172, 14, 12, '#0c0808'); }
