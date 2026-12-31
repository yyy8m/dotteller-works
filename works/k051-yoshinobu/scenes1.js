/* ================= 記録 #051 吉展ちゃん誘拐殺人事件: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
// a black plate with one line of 16px text. Kept left of the date card (x 216.., y ..76: 連絡124) and above the dialog window.
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); if (y < 100 && x + s.width > 204 && 204 - s.width >= 40) x = 204 - s.width; R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 10) + ')'; for (let i = 0; i < 900; i++) P(x, hash(i) * W, hash(i + 7) * H, c2); return cv; }), 0, 0); }
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 32, col); R(c, x - 6, y - 4, s.width + 12, 40, '#000000'); c.drawImage(s, x, y); }

/* ---- cast (modern figures, 1963) ---- */
const DETV = { id: 'det', top: 'jacket', coat: '#3c3830', shirt: '#e8e4d8', tie: '#2c2418', pants: '#34302a', shoes: '#141414', skin: '#d8b490', hair: '#2c2824', hairStyle: 'short', hat: 'fedora', hatCol: '#2c2820' };
const HIRA = { id: 'hira', top: 'jacket', coat: '#2c2c30', shirt: '#e8e4d8', tie: '#4c1c1c', pants: '#2c2c30', shoes: '#141414', skin: '#d4ac88', hair: '#1c1c1c', hairStyle: 'short', heavy: true };
const DET2 = { id: 'det2', top: 'jacket', coat: '#4c4c50', shirt: '#e8e4d8', tie: '#1c2434', pants: '#3c3c40', shoes: '#141414', skin: '#e0c0a0', hair: '#3c3c3c', hairStyle: 'side' };
const OHARA = { id: 'oh', top: 'jacket', coat: '#5c5448', shirt: '#d8d4c8', pants: '#4c4438', shoes: '#2c241c', skin: '#d8b898', hair: '#141414', hairStyle: 'side' };
const SUIT = { id: 'suit', top: 'jacket', coat: '#1c1c20', shirt: '#9c9c9c', pants: '#1c1c20', shoes: '#0c0c0c', skin: '#3c3c40', hair: '#0c0c0c', hairStyle: 'short', hat: 'fedora', hatCol: '#0c0c0c' };
const MOTHER = { id: 'mo', top: 'dress', coat: '#7c6c8c', skin: '#ecd0b8', hair: '#1c1410', hairStyle: 'long', shoes: '#1c1c1c' };
const FATHER = { id: 'fa', top: 'shirt', coat: '#c8c0a8', shirt: '#e8e4d8', pants: '#4c4c44', shoes: '#1c1c1c', skin: '#d8b490', hair: '#1c1814', hairStyle: 'short' };
const GRANNY = { id: 'gr', top: 'dress', coat: '#5c5c6c', skin: '#e4c8b0', hair: '#c8c8c8', hairStyle: 'bald', shoes: '#1c1c1c' };
const POL = { id: 'pol', top: 'uniform', coat: '#2c3450', pants: '#2c3450', shoes: '#141414', skin: '#e0c0a0', hair: '#1c1c1c', hairStyle: 'short', hat: 'police', hatCol: '#1c2440', badge: true };
const REP = { id: 'rep', top: 'jacket', coat: '#6c5c44', shirt: '#e8e4d8', tie: '#8c2c2c', pants: '#4c4438', shoes: '#2c1c14', skin: '#e0c0a0', hair: '#2c241c', hairStyle: 'side', glasses: true };
const PROF = { id: 'prof', top: 'jacket', coat: '#4c4c5c', shirt: '#e8e4d8', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e4c4a4', hair: '#8c8c8c', hairStyle: 'side', glasses: true };
const CHIEF = { id: 'chief', top: 'uniform', coat: '#1c2034', pants: '#1c2034', shoes: '#141414', skin: '#dcb898', hair: '#5c5c5c', hairStyle: 'short', badge: true };
const FOLK = [
  { id: 'f1', top: 'jacket', coat: '#5c5c64', shirt: '#e8e4d8', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#3c3c3c', hairStyle: 'short' },
  { id: 'f2', top: 'dress', coat: '#8c4c4c', skin: '#ecd0b8', hair: '#2c1c14', hairStyle: 'long', shoes: '#1c1c1c' },
  { id: 'f3', top: 'sweater', coat: '#4c6c5c', pants: '#3c3c34', shoes: '#1c1c1c', skin: '#dcb898', hair: '#1c1c1c', hairStyle: 'short' },
  { id: 'f4', top: 'dress', coat: '#4c5c8c', skin: '#e4c8b0', hair: '#3c2c1c', hairStyle: 'curly', shoes: '#1c1c1c' },
  { id: 'f5', top: 'shirt', coat: '#d8d0b8', shirt: '#e8e4d8', pants: '#5c5444', shoes: '#1c1c1c', skin: '#d8b490', hair: '#2c2824', hairStyle: 'side' },
];
function crowd(c, t, y = 160, n = 5, x0 = 40, gap = 52) { for (let i = 0; i < n; i++) person(c, FOLK[i % 5], x0 + i * gap, y + (i % 2) * 2, { flip: i % 2 === 1, blink: (Math.floor(t * 0.7 + i) % 5 === 0) ? 1 : 0 }); }

/* ---- faces (48x48) ---- */
// 平塚八兵衛: the veteran detective — square jaw, crew cut, thick brows
function hiraFace(id, o = {}) {
  return SPR('hiF' + id + (o.blink || 0) + (o.hard ? 'h' : ''), 48, 48, c => {
    const sk = '#d4ac88', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 5, 37, 43, 37, 48, 48], '#2c2c30'); PF(c, [18, 37, 24, 46, 30, 37], '#e8e4d8'); R(c, 22, 39, 4, 8, '#4c1c1c');
    R(c, 18, 30, 12, 8, sk2); PF(c, [12, 14, 13, 30, 18, 35, 30, 35, 35, 30, 36, 14], sk2); PF(c, [13, 14, 14, 29, 19, 34, 29, 34, 34, 29, 35, 14], sk); E(c, 12, 22, 2, 3, sk2); E(c, 36, 22, 2, 3, sk2);
    PF(c, [12, 16, 12, 9, 17, 5, 31, 5, 36, 9, 36, 16, 33, 11, 15, 11], '#1c1c1c'); for (let x = 14; x < 35; x += 3) P(c, x, 6, '#3c3c3c');
    const by = o.hard ? 1 : 0; R(c, 16, 16 + by, 7, 2, '#1c1c1c'); R(c, 26, 16 + by, 7, 2, '#1c1c1c'); if (o.hard) { P(c, 22, 16, '#1c1c1c'); P(c, 26, 16, '#1c1c1c'); }
    for (const x0 of [17, 27]) { if (o.blink) R(c, x0, 21, 5, 1, '#3c2c24'); else { R(c, x0, 20, 5, 2, '#f0e8dc'); R(c, x0 + 2, 20, 2, 2, '#1c1410'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 21, 27, 5, 1, sk2); R(c, 20, 31, 8, 1, '#6c3c2c'); L(c, 16, 28, 18, 31, sk2); L(c, 32, 28, 30, 31, sk2);
  });
}
// 小原保: thin face, hair combed to the side, tired eyes
function oharaFace(id, o = {}) {
  return SPR('ohF' + id + (o.blink || 0) + (o.down ? 'd' : '') + (o.shade ? 's' : ''), 48, 48, c => {
    const sk = o.shade ? '#a89078' : '#d8b898', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#5c5448'); PF(c, [19, 37, 24, 44, 29, 37], '#d8d4c8');
    R(c, 20, 30, 8, 8, sk2); E(c, 24, 22, 10, 13, sk2); E(c, 23.5, 21.5, 9.5, 12.5, sk); E(c, 14, 22, 2, 3, sk2); E(c, 34, 22, 2, 3, sk2);
    PF(c, [14, 18, 14, 10, 20, 6, 31, 7, 34, 11, 34, 16, 29, 11, 20, 12, 16, 15], '#141414'); L(c, 20, 8, 30, 10, '#3c3c3c');
    L(c, 18, 17, 22, 17, '#141414'); L(c, 26, 17, 30, 17, '#141414');
    for (const x0 of [18, 26]) { if (o.blink || o.down) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#e8e0d4'); R(c, x0 + 1, 20, 2, 2, '#1c1410'); R(c, x0, 22, 4, 1, sk2); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2); R(c, 21, 31, 6, 1, '#7c4c3c'); L(c, 17, 25, 17, 29, sk2); L(c, 31, 25, 31, 29, sk2);
  });
}
const FACE = { hira: o => hiraFace('c', o), ohara: o => oharaFace('c', o) };
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
function closeFace(c, t, face, o = {}) { return closeUp(c, t, face, Object.assign({ bg: ['#0c0c10', '#34343c'], glow: '#c8ccd8' }, o)); }

/* ---- props ---- */
function blackPhone(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); const sh = o.ring ? Math.sin(o.t * 60) * 1 : 0; c.translate(sh, 0);
  PF(c, [-14, 6, -10, -4, 10, -4, 14, 6], '#141418'); R(c, -14, 6, 28, 3, '#0c0c0c'); E(c, 0, 1, 6, 4, '#2c2c34'); E(c, 0, 1, 3, 2, '#e8e4d8');
  if (!o.off) { R(c, -16, -9, 32, 4, '#141418'); E(c, -14, -6, 4, 3, '#141418'); E(c, 14, -6, 4, 3, '#141418'); }
  c.restore(); if (o.ring) for (let i = 0; i < 3; i++) { const a = (o.t * 3 + i * 0.33) % 1; c.save(); c.globalAlpha = 1 - a; L(c, x + 18 * s + a * 10, y - 10 * s - a * 6, x + 22 * s + a * 10, y - 14 * s - a * 6, '#f8e060'); L(c, x - 18 * s - a * 10, y - 10 * s - a * 6, x - 22 * s - a * 10, y - 14 * s - a * 6, '#f8e060'); c.restore(); }
}
function reelDeck(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -34, -20, 68, 34, '#5c5c64'); R(c, -34, -20, 68, 3, '#7c7c84'); R(c, -32, 8, 64, 6, '#3c3c44'); for (let i = 0; i < 4; i++) R(c, -24 + i * 10, 9, 6, 3, i === 1 && o.rec ? '#e83030' : '#c8c8c8');
  for (const rx of [-17, 17]) { E(c, rx, -6, 12, 12, '#2c2c34'); E(c, rx, -6, 10, 10, '#8c6c4c'); E(c, rx, -6, 3, 3, '#d8d8d8'); const a = (o.spin === false ? 0 : t * 3) + (rx > 0 ? 1 : 0); for (let k = 0; k < 3; k++) { const aa = a + k * 2.09; L(c, rx + Math.cos(aa) * 3, -6 + Math.sin(aa) * 3, rx + Math.cos(aa) * 9, -6 + Math.sin(aa) * 9, '#4c3c2c'); } }
  L(c, -17, 5, 17, 5, '#2c2418'); if (o.rec && Math.sin(t * 5) > 0) { R(c, 24, -17, 4, 4, '#f83030'); glow(c, 26, -15, 6, 5, '#f83030', 0.5); }
  c.restore();
}
function tvSet(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -26, -20, 52, 38, '#6c4c2c'); R(c, -26, -20, 52, 3, '#8c6c44'); R(c, -22, -16, 34, 28, '#0c1410'); R(c, 15, -14, 8, 22, '#4c341c'); E(c, 19, -8, 2, 2, '#c8b890'); E(c, 19, 0, 2, 2, '#c8b890'); R(c, -20, 18, 4, 6, '#3c2c1c'); R(c, 16, 18, 4, 6, '#3c2c1c');
  c.save(); c.beginPath(); c.rect(-22, -16, 34, 28); c.clip();
  const scr = o.scr || 'wave';
  if (scr === 'wave') { R(c, -22, -16, 34, 28, '#1c2c24'); for (let i = 0; i < 32; i++) { const h = (Math.abs(Math.sin(i * 0.9 + t * 9)) * 8 + 1) * (o.talk === false ? 0.2 : 1); R(c, -21 + i, -2 - h / 2, 1, h, '#a8f0c0'); } }
  else if (scr === 'fire') { R(c, -22, -16, 34, 28, '#1c140c'); R(c, -22, 4, 34, 8, '#2c241c'); for (let i = 0; i < 6; i++) { const h = 6 + Math.abs(Math.sin(t * 7 + i)) * 6; R(c, -18 + i * 5, 4 - h, 4, h, i % 2 ? '#f8a030' : '#f86020'); } R(c, -22, -16, 34, 8, '#3c3430'); }
  else if (scr === 'pct') { R(c, -22, -16, 34, 28, '#24283c'); }
  else if (scr === 'news') { R(c, -22, -16, 34, 28, '#3c3c44'); R(c, -12, -10, 12, 16, '#2c2c34'); E(c, -6, -8, 3, 3, '#d8b898'); }
  for (let y2 = -16; y2 < 12; y2 += 2) { c.globalAlpha = 0.12; R(c, -22, y2, 34, 1, '#000'); } c.restore();
  c.restore();
}
function radio(c, t, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -18, -12, 36, 22, '#8c5c34'); R(c, -18, -12, 36, 2, '#ac7c4c'); R(c, -14, -8, 18, 14, '#d8c8a0'); for (let i = 0; i < 6; i++) L(c, -13, -7 + i * 2.4, 3, -7 + i * 2.4, '#8c7c5c'); E(c, 11, -2, 4, 4, '#3c2c1c'); E(c, 11, -2, 2, 2, '#c8b890'); c.restore(); for (let i = 0; i < 2; i++) { const a = (t * 1.5 + i * 0.5) % 1; c.save(); c.globalAlpha = 1 - a; c.strokeStyle = '#f8e8b0'; c.beginPath(); c.arc(x + 20 * s, y - 2 * s, 4 + a * 10, -0.7, 0.7); c.stroke(); c.restore(); } }
function smallShoe(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-6, 0, -6, -3, -2, -4, 2, -3, 6, -1, 7, 1, -6, 1], '#c84c3c'); R(c, -6, 1, 13, 1, '#f0ece0'); R(c, -3, -3, 3, 1, '#f0ece0'); c.restore(); }
function envelope(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -9, -6, 18, 12, '#e8dcc0'); L(c, -9, -6, 0, 1, '#b8a888'); L(c, 9, -6, 0, 1, '#b8a888'); c.restore(); }
function threeWheel(c, x, y, s = 1) { // a small three-wheeled truck (side view, facing right)
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -40, -18, 46, 4, '#7c8c9c'); R(c, -40, -14, 46, 6, '#5c6c7c'); PF(c, [6, -8, 6, -28, 14, -32, 22, -24, 24, -8], '#4c7cac'); R(c, 9, -26, 9, 8, '#a8c8e0'); R(c, -40, -8, 50, 4, '#2c2c34');
  for (const wx of [-30, -16]) { E(c, wx, -2, 6, 6, '#141414'); E(c, wx, -2, 2, 2, '#8c8c8c'); } L(c, 22, -14, 24, -2, '#2c2c34', 2); E(c, 24, -1, 5, 5, '#141414'); E(c, 24, -1, 2, 2, '#8c8c8c'); L(c, 16, -26, 22, -30, '#1c1c1c', 2); c.restore();
}
function memoNote(c, x, y, txt) { R(c, x - 4, y - 4, textSpr(txt, 16, '#2c2418').width + 8, 24, '#f4ecd4'); R(c, x - 4, y - 4, 3, 24, '#d8c8a0'); TX(c, txt, x, y, '#2c2418', 16, null); }
function calSheet(c, x, y, m, d, o = {}) { R(c, x, y, 40, 44, '#f4f0e8'); R(c, x, y, 40, 12, '#c82c2c'); TX(c, m + '月', x + 20 - textSpr(m + '月', 16, '#f8f8f8').width / 2, y - 3, '#f8f8f8', 16, null); const s = textSpr(String(d), 32, '#2c2418'); TX(c, String(d), x + 20 - s.width / 2, y + 10, '#2c2418', 32, null); if (o.cross) { L(c, x + 4, y + 16, x + 36, y + 40, '#e02020', 2); L(c, x + 36, y + 16, x + 4, y + 40, '#e02020', 2); } }

/* ---- places ---- */
function shitamachi(c, t, o = {}) { // Iriya, 1963: low wooden houses, power poles, dusk or night
  const night = !!o.night; VG(c, 0, 0, W, 120, night ? ['#04060e', '#141c30'] : ['#3c3c6c', '#d88c5c']);
  if (night) for (let i = 0; i < 25; i++) P(c, hash(i) * W, hash(i + 5) * 70, '#8c94b0');
  for (let i = 0; i < 7; i++) { const x = i * 50 - 10, h = 46 + (i % 3) * 10; R(c, x, 120 - h, 46, h + 48, night ? '#1c1814' : '#4c3c2c'); PF(c, [x - 4, 120 - h, x + 23, 104 - h, x + 50, 120 - h], night ? '#14141c' : '#3c3434'); for (let k = 0; k < 2; k++) { const lit = night ? (hash(i * 3 + k) > 0.4) : false; R(c, x + 8 + k * 18, 132 - h, 10, 10, lit ? '#f8d890' : (night ? '#0c0c10' : '#6c5c48')); if (lit) glow(c, x + 13 + k * 18, 137 - h, 8, 6, '#f8d890', 0.3); } }
  R(c, 0, 168, W, 72, night ? '#14141c' : '#5c5450'); R(c, 0, 166, W, 3, night ? '#24242c' : '#7c7470');
  for (const px of [70, 230]) { R(c, px, 40, 3, 128, night ? '#1c1814' : '#3c2c1c'); R(c, px - 10, 46, 23, 2, night ? '#1c1814' : '#3c2c1c'); }
  L(c, 0, 50, 70, 48, night ? '#2c2c34' : '#2c2420'); L(c, 73, 48, 230, 49, night ? '#2c2c34' : '#2c2420'); L(c, 233, 49, 320, 52, night ? '#2c2c34' : '#2c2420');
  if (night) { R(c, 228, 60, 8, 6, '#f8f0c0'); glow(c, 232, 70, 40, 30, '#f8f0c0', 0.2); }
}
function park(c, t, o = {}) { // the little neighbourhood park, empty: a swing still moving a little
  VG(c, 0, 0, W, 120, o.dark ? ['#0c0c1c', '#3c2c3c'] : ['#3c3c6c', '#e8946c']); for (let i = 0; i < 6; i++) { E(c, 20 + i * 60, 108, 30, 22, '#2c3c24'); R(c, 18 + i * 60, 110, 4, 30, '#3c2c1c'); }
  R(c, 0, 128, W, 112, '#8c7c64'); for (let i = 0; i < 60; i++) P(c, hash(i) * W, 130 + hash(i + 9) * 40, '#a8987c');
  // swing frame
  R(c, 190, 76, 4, 92, '#5c3c2c'); R(c, 266, 76, 4, 92, '#5c3c2c'); R(c, 186, 74, 88, 4, '#7c4c2c');
  const sw = Math.sin(t * 1.6) * (o.still ? 0.04 : 0.12); for (const sx of [212, 246]) { const bx = sx + Math.sin(sw) * 60, by = 78 + Math.cos(sw) * 60; L(c, sx - 6, 78, bx - 6, by, '#3c3c3c'); L(c, sx + 6, 78, bx + 6, by, '#3c3c3c'); R(c, bx - 9, by, 18, 3, '#8c5c3c'); }
  R(c, 40, 150, 70, 14, '#c8b48c'); R(c, 40, 148, 70, 3, '#7c5c3c');
  if (o.dark) dim(c, 0.3, '#0c0818');
}
function koban(c, t, o = {}) { // police box at the corner, evening
  shitamachi(c, t, { night: false }); dim(c, 0.25, '#1c1424');
  R(c, 100, 92, 70, 76, '#c8c0b0'); PF(c, [94, 92, 135, 78, 176, 92], '#3c3c44'); R(c, 114, 112, 40, 56, '#2c2c34'); R(c, 116, 114, 36, 30, '#f8e8b0'); E(c, 135, 84, 4, 4, '#e02020'); glow(c, 135, 84, 10, 8, '#f83030', 0.4);
  R(c, 104, 92, 62, 20, '#f0ece0'); TX(c, 'KOBAN', 114, 94, '#2c2c34', 16, null);
}
function homeRoom(c, t, o = {}) { // the family's front room: tatami, a low shelf, the black phone; night
  bgF(c, '#5c4c3c', t); R(c, 0, 0, W, 30, '#3c2c20'); for (let i = 0; i < 6; i++) R(c, 10 + i * 54, 30, 3, 138, '#3c2c1c');
  R(c, 200, 50, 80, 56, '#c8c0a0'); for (let k = 0; k < 4; k++) L(c, 200 + k * 20, 50, 200 + k * 20, 106, '#8c8470'); L(c, 200, 78, 280, 78, '#8c8470'); dim(c, 0.0);
  R(c, 0, 168, W, 72, '#b8a878'); for (let i = 0; i < 8; i++) L(c, i * 44, 168, i * 44, 240, '#8c7c54');
  R(c, 120, 128, 70, 8, '#5c3c24'); R(c, 124, 136, 4, 32, '#4c2c1c'); R(c, 182, 136, 4, 32, '#4c2c1c');
  if (o.night) { dim(c, 0.35, '#08081c'); glow(c, 155, 60, 70, 50, '#f8e8b0', 0.18); R(c, 152, 30, 6, 10, '#3c3c3c'); E(c, 155, 44, 10, 6, '#f8e8c0'); }
}
function hqRoom(c, t, o = {}) { // the investigation headquarters: a board with a map, desks, smoke
  bgF(c, '#4c4c44', t); R(c, 0, 0, W, 24, '#2c2c28'); R(c, 40, 30, 150, 80, '#3c4c3c'); R(c, 40, 30, 150, 3, '#6c5c44');
  if (o.board === 'list') { const items = o.items || []; items.forEach((s, i) => { TX(c, s[0], 52, 38 + i * 22, '#f0ece0', 16, null); if (s[1]) { L(c, 160, 42 + i * 22, 172, 54 + i * 22, '#f86060', 2); L(c, 172, 42 + i * 22, 160, 54 + i * 22, '#f86060', 2); } }); }
  else { R(c, 50, 38, 70, 64, '#e8dcc0'); for (let i = 0; i < 6; i++) L(c, 52, 44 + i * 10, 118, 40 + i * 11, '#9c8c6c'); E(c, 86, 70, 4, 4, '#e02020'); R(c, 130, 40, 50, 6, '#e8e4d8'); R(c, 130, 52, 40, 6, '#e8e4d8'); R(c, 130, 64, 46, 6, '#e8e4d8'); }
  R(c, 220, 120, 90, 8, '#5c4430'); R(c, 226, 128, 4, 40, '#3c2c1c'); R(c, 300, 128, 4, 40, '#3c2c1c'); blackPhone(c, 290, 116, 0.6, {});
  R(c, 0, 168, W, 72, '#3c3830'); for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.12; E(c, 200 + i * 30 + Math.sin(t + i) * 10, 40 + i * 8, 30, 8, '#d8d8d8'); c.restore(); }
}
function uenoBooth(c, t, o = {}) { // Ueno, dawn: a station front, a red-roofed phone box
  VG(c, 0, 0, W, 130, ['#1c2440', '#8c8cac']); R(c, 0, 60, 200, 108, '#6c6c74'); for (let i = 0; i < 8; i++) R(c, 10 + i * 24, 80, 14, 40, '#3c3c48'); R(c, 0, 56, 200, 8, '#4c4c54'); TX(c, '上野駅', 70, 36, '#f0ece0', 16, null);
  R(c, 0, 168, W, 72, '#4c4c54'); R(c, 0, 166, W, 3, '#6c6c74');
  R(c, 236, 92, 34, 76, '#c8d8e0'); R(c, 238, 94, 30, 72, '#a8c0cc'); PF(c, [232, 92, 253, 82, 274, 92], '#c83030'); R(c, 240, 98, 26, 8, '#f0ece0'); TX(c, '電話', 245, 94, '#c83030', 16, null); blackPhone(c, 253, 128, 0.5, {});
  if (o.memo) { R(c, 246, 138, 14, 10, '#f8f0d0'); }
}
function dealerLot(c, t, o = {}) { // night, 300 m from the house: a car dealer's yard, a small three-wheeled truck
  shitamachi(c, t, { night: true }); R(c, 140, 96, 170, 72, '#24242c'); R(c, 140, 92, 170, 8, '#3c3c44'); TX(c, '自動車', 196, 94, '#c8c8d0', 16, null);
  threeWheel(c, 210, 166, 1.2); if (o.shoe) smallShoe(c, 178, 141, 1.3); if (o.env) envelope(c, 196, 140, 0.9);
  glow(c, 232, 70, 50, 40, '#f8f0c0', 0.12);
}
function pressRoom(c, t, o = {}) { // the superintendent before microphones, flash bulbs
  bgF(c, '#3c3c44', t); R(c, 0, 0, W, 30, '#24242c'); R(c, 60, 140, 200, 10, '#5c4430'); R(c, 60, 150, 200, 18, '#4c3424'); for (let i = 0; i < 4; i++) { R(c, 120 + i * 24, 118, 3, 24, '#2c2c2c'); E(c, 121 + i * 24, 116, 4, 5, '#1c1c1c'); }
  R(c, 0, 168, W, 72, '#2c2c34'); if (Math.sin(t * 3.1) > 0.85) { glow(c, 60, 120, 60, 50, '#ffffff', 0.5); } if (Math.sin(t * 2.3 + 1) > 0.9) glow(c, 270, 110, 60, 50, '#ffffff', 0.5);
}
function storeTV(c, t, o = {}) { // a department-store floor: rows of TVs all showing the same voice, people stopping
  bgF(c, '#5c544c', t); R(c, 0, 0, W, 26, '#3c342c'); R(c, 0, 26, W, 4, '#c8b890'); R(c, 20, 100, 280, 8, '#7c5c3c');
  for (let i = 0; i < 5; i++) tvSet(c, t, 52 + i * 54, 76, 0.9, { scr: 'wave', talk: o.talk });
  R(c, 0, 168, W, 72, '#6c5c4c'); for (let i = 0; i < 8; i++) L(c, i * 44, 168, i * 44 - 30, 240, '#5c4c3c');
}
function tohokuMap(c, t, o = {}) { // a schematic map of Tohoku and north Kanto, the guessed region glowing (kept above the dialog window)
  bgF(c, '#1c2834', t); for (let i = 0; i < 14; i++) L(c, 0, 20 + i * 16, W, 20 + i * 16, '#24303c');
  const M = (x, y) => [60 + x * 0.66, 10 + y * 0.66], Q = a => a.map(([x, y]) => M(x, y)).flat();
  const P0 = [[150, 20], [190, 30], [200, 70], [210, 110], [206, 150], [196, 190], [176, 210], [150, 196], [140, 160], [130, 120], [122, 80], [132, 40]];
  PF(c, Q(P0), '#6c7c5c'); for (let i = 0; i < P0.length; i++) { const a = M(...P0[i]), b = M(...P0[(i + 1) % P0.length]); L(c, a[0], a[1], b[0], b[1], '#a8b88c'); }
  for (const [x1, y1, x2, y2] of [[126, 100, 206, 96], [132, 140, 208, 132], [140, 166, 202, 164]]) { const a = M(x1, y1), b = M(x2, y2); L(c, a[0], a[1], b[0], b[1], '#4c5c40'); }
  if (o.area === 'wide') { c.save(); c.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3); PF(c, Q([[128, 100], [206, 96], [196, 190], [176, 210], [150, 196], [140, 160], [130, 120]]), '#f8c040'); c.restore(); }
  if (o.area === 'narrow') { c.save(); c.globalAlpha = 0.45 + 0.15 * Math.sin(t * 3); PF(c, Q([[134, 148], [207, 142], [196, 190], [176, 210], [150, 196], [140, 160]]), '#f86040'); c.restore(); const a = M(132, 148), b = M(208, 142); L(c, a[0], a[1], b[0], b[1], '#f8e060', 2); }
  const lab = [['宮城', 252, 52], ['福島', 252, 76], ['栃木', 252, 100], ['茨城', 252, 124]], pin = [[176, 100], [170, 130], [160, 166], [186, 186]];
  lab.forEach(([s, x, y], i) => { const p = M(...pin[i]); L(c, p[0], p[1], x - 4, y + 8, '#8c9c7c'); TX(c, s, x, y, '#f0ece0', 16, null); });
  if (o.kori) { const p = M(176, 140); E(c, p[0], p[1], 3, 3, '#f8f8f8'); TX(c, '郡山', 60, 128, '#f8e060', 16, null); L(c, 94, 136, p[0] - 3, p[1], '#f8e060'); }
}
function kissaten(c, t, o = {}) { // a coffee shop (or, with o.bar, a small drinking place) in the evening
  bgF(c, o.bar ? '#3c2c24' : '#5c4434', t); R(c, 0, 0, W, 28, '#2c1c14'); for (let i = 0; i < 4; i++) { E(c, 50 + i * 74, 34, 8, 6, '#f8d890'); glow(c, 50 + i * 74, 40, 24, 18, '#f8d890', 0.2); }
  if (o.bar) { for (let i = 0; i < 4; i++) { R(c, 30 + i * 70, 40, 34, 22, '#e8dcb8'); TX(c, ['おでん', '焼き鳥', '酒', 'ビール'][i], 34 + i * 70, 42, '#3c2418', 16, null); } R(c, 0, 124, W, 10, '#7c5434'); R(c, 0, 134, W, 34, '#5c3c24'); for (let i = 0; i < 5; i++) { R(c, 40 + i * 60, 112, 8, 12, '#d8e0d8'); } }
  else { R(c, 30, 46, 80, 50, '#a8c0c8'); L(c, 70, 46, 70, 96, '#5c4434'); R(c, 180, 120, 60, 6, '#7c5434'); R(c, 206, 126, 6, 40, '#4c2c1c'); E(c, 196, 116, 6, 3, '#f0ece0'); E(c, 222, 116, 6, 3, '#f0ece0'); }
  R(c, 0, 168, W, 72, o.bar ? '#2c1c14' : '#4c3424');
}
function prisonWall(c, t, o = {}) { VG(c, 0, 0, W, 100, ['#2c3448', '#7c8498']); R(c, 0, 60, W, 108, '#8c8880'); for (let i = 0; i < 16; i++) L(c, i * 22, 60, i * 22, 168, '#7c7870'); R(c, 0, 56, W, 6, '#5c5850'); for (let i = 0; i < 40; i++) L(c, i * 8, 50, i * 8 + 4, 56, '#3c3c3c'); R(c, 130, 100, 60, 68, '#3c3c44'); for (let i = 0; i < 6; i++) R(c, 134 + i * 10, 100, 3, 68, '#5c5c64'); R(c, 0, 168, W, 72, '#5c5850'); }
function snowField(c, t, o = {}) { // Fukushima in early spring: snow on the fields, a farmhouse, a bridge
  VG(c, 0, 0, W, 110, ['#7c8ca8', '#d8dce8']); PF(c, [0, 100, 60, 64, 120, 90, 190, 56, 260, 86, 320, 70, 320, 110, 0, 110], '#9ca8bc');
  R(c, 0, 108, W, 132, '#e8ecf0'); for (let i = 0; i < 40; i++) P(c, hash(i) * W, 112 + hash(i + 1) * 50, '#c8d0dc');
  if (o.house !== false) { R(c, 30, 84, 70, 40, '#5c4434'); PF(c, [22, 86, 65, 58, 108, 86], '#3c3430'); PF(c, [24, 86, 65, 60, 106, 86, 100, 82, 65, 64, 30, 82], '#f0f4f8'); R(c, 56, 100, 14, 24, '#2c1c14'); }
  if (o.bridge) { R(c, 180, 132, 120, 6, '#6c5c4c'); for (let i = 0; i < 6; i++) R(c, 184 + i * 22, 122, 3, 12, '#5c4c3c'); R(c, 180, 122, 120, 2, '#5c4c3c'); R(c, 170, 138, 140, 30, '#4c6c8c'); }
  if (o.wara) for (let i = 0; i < 3; i++) { const x = 140 + i * 26; PF(c, [x, 160, x + 8, 128, x + 16, 160], '#c8a85c'); L(c, x + 8, 128, x + 8, 124, '#8c6c3c'); }
  R(c, 0, 168, W, 72, '#d8dce4');
  for (let i = 0; i < 20; i++) { const x = (hash(i) * 340 + t * 10) % 330 - 5, y = (hash(i + 7) * 180 + t * 24) % 180; P(c, x, y, '#ffffff'); }
}
function kura(c, t, o = {}) { // the family storehouse with its door and the lock
  VG(c, 0, 0, W, 120, ['#8c94a8', '#d8dce8']); R(c, 80, 40, 160, 128, '#e8e4dc'); PF(c, [70, 44, 160, 14, 250, 44], '#3c3c44'); R(c, 80, 130, 160, 38, '#3c3c44'); R(c, 130, 70, 60, 98, '#4c3c2c'); R(c, 158, 70, 4, 98, '#2c1c14');
  if (o.lock) { R(c, 152, 110, 16, 12, '#c8a040'); c.strokeStyle = '#8c8c8c'; c.lineWidth = 2; c.beginPath(); c.arc(160, 110, 5, Math.PI, 0); c.stroke(); glow(c, 160, 116, 16, 12, '#f8e080', 0.3); }
  R(c, 0, 168, W, 72, '#d8dce4');
}
function interrogation(c, t, o = {}) { // a bare room, a table, a hanging lamp, a barred window
  bgF(c, '#4c4840', t); R(c, 230, 40, 50, 40, '#8c94a0'); for (let i = 0; i < 5; i++) R(c, 234 + i * 10, 40, 2, 40, '#2c2c2c');
  R(c, 157, 0, 2, 40, '#2c2c2c'); PF(c, [146, 40, 170, 40, 164, 48, 152, 48], '#3c3c34'); glow(c, 158, 100, 110, 80, '#f8e8b0', 0.22);
  R(c, 0, 168, W, 72, '#3c3830'); R(c, 100, 136, 120, 8, '#6c5434'); R(c, 106, 144, 5, 24, '#4c3424'); R(c, 209, 144, 5, 24, '#4c3424');
  if (o.calendar) calSheet(c, 40, 56, o.calendar[0], o.calendar[1], {});
}
function trainWindow(c, t, o = {}) { // seen from a train: the city sliding past, a column of smoke far away
  bgF(c, '#2c2c34', t); c.save(); c.beginPath(); c.rect(40, 34, 240, 110); c.clip();
  VG(c, 40, 34, 240, 110, ['#5c6c8c', '#c8b8a8']); const sx = (t * 60) % 80;
  for (let i = -1; i < 5; i++) { const x = 40 + i * 80 - sx; R(c, x, 100, 60, 44, '#5c544c'); R(c, x + 6, 106, 10, 8, '#3c3830'); R(c, x + 30, 106, 10, 8, '#3c3830'); }
  if (o.smoke) { for (let i = 0; i < 8; i++) { const a = (t * 0.3 + i / 8) % 1; c.save(); c.globalAlpha = 0.6 * (1 - a); E(c, 210 + a * 20, 96 - a * 70, 10 + a * 18, 8 + a * 10, '#3c3434'); c.restore(); } R(c, 200, 92, 20, 8, '#f86020'); glow(c, 210, 96, 24, 10, '#f86020', 0.5); }
  c.restore(); R(c, 36, 30, 248, 4, '#8c8c94'); R(c, 36, 144, 248, 4, '#8c8c94'); R(c, 158, 34, 4, 110, '#8c8c94'); R(c, 0, 168, W, 72, '#3c3c44');
}
function templeGate(c, t, o = {}) { // Entsuji at dawn: the gate, gravestones, lanterns of the police
  VG(c, 0, 0, W, 130, ['#0c1020', '#3c4468']); R(c, 110, 60, 100, 108, '#2c2420'); PF(c, [96, 64, 160, 36, 224, 64], '#1c1c24'); R(c, 132, 96, 56, 72, '#0c0c10');
  for (let i = 0; i < 6; i++) { const x = 20 + i * 15, h = 18 + (i % 3) * 6; R(c, x, 168 - h, 9, h, '#5c5c64'); R(c, 230 + i * 14, 168 - h, 9, h, '#5c5c64'); }
  R(c, 0, 168, W, 72, '#1c1c24'); if (o.lamps) for (let i = 0; i < 3; i++) { const x = 60 + i * 100 + Math.sin(t + i) * 4; R(c, x, 140, 6, 8, '#f8d890'); glow(c, x + 3, 144, 14, 10, '#f8d890', 0.4); }
}
function courtroom(c, t, o = {}) { bgF(c, '#5c4430', t); R(c, 0, 0, W, 30, '#3c2c1c'); R(c, 80, 70, 160, 40, '#7c5434'); R(c, 80, 66, 160, 6, '#9c7444'); R(c, 0, 168, W, 72, '#4c3424'); for (let i = 0; i < 3; i++) { E(c, 120 + i * 40, 56, 7, 8, '#d8b898'); R(c, 112 + i * 40, 62, 16, 10, '#141418'); } }
function jizo(c, t, x, y, s = 1, o = {}) { // the Yoshinobu Jizo: a small stone figure with a red bib, flowers before it
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -16, -6, 32, 8, '#7c7c84'); E(c, 0, -26, 11, 18, '#9c9ca4'); E(c, 0, -46, 9, 9, '#a8a8b0'); PF(c, [-11, -34, 11, -34, 8, -24, -8, -24], '#c83030'); L(c, -3, -46, -1, -46, '#5c5c64'); L(c, 2, -46, 4, -46, '#5c5c64'); R(c, -1, -41, 3, 1, '#5c5c64');
  for (const fx of [-22, 22]) { R(c, fx - 3, -10, 6, 10, '#5c6c5c'); for (let k = 0; k < 3; k++) E(c, fx - 3 + k * 3, -14 - (k % 2) * 3, 2.5, 2.5, ['#f8f8f0', '#f8c8d8', '#f8e060'][k]); }
  c.restore(); if (o.glow) glow(c, x, y - 30 * s, 40 * s, 40 * s, '#f8e8c0', 0.25);
}
function templeYard(c, t, o = {}) { VG(c, 0, 0, W, 130, o.dusk ? ['#2c2c4c', '#d8a07c'] : ['#6c8cb8', '#d8e0e8']); for (let i = 0; i < 4; i++) { E(c, 30 + i * 90, 100, 34, 26, '#3c5c3c'); } R(c, 0, 120, W, 120, '#c8bca0'); for (let i = 0; i < 30; i++) P(c, hash(i) * W, 124 + hash(i + 2) * 44, '#a89c80'); R(c, 0, 168, W, 72, '#b8ac90'); }
function newspaper(c, t, o = {}) { bgF(c, '#2c2c30', t); c.save(); c.translate(160, 110); c.rotate(-0.04); R(c, -110, -70, 220, 130, '#e8e4d8'); for (let i = 0; i < 10; i++) R(c, -100, -10 + i * 7, 120, 2, '#9c988c'); for (let i = 0; i < 6; i++) R(c, 30, -10 + i * 9, 70, 2, '#9c988c'); const s = textSpr(o.head || '', 32, '#141414'); TX(c, o.head || '', -s.width / 2, -60, '#141414', 32, null); c.restore(); }
function movieHouse(c, t, o = {}) { bgF(c, '#1c1418', t); R(c, 40, 30, 240, 110, '#e8e4d8'); c.save(); c.globalAlpha = 0.5 + 0.1 * Math.sin(t * 13); R(c, 44, 34, 232, 102, o.scr || '#8c9cac'); c.restore(); for (let i = 0; i < 9; i++) E(c, 30 + i * 33, 176, 12, 14, '#0c0c10'); R(c, 0, 186, W, 54, '#0c0c10'); }
