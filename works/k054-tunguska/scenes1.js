/* ================= 記録 #054 ツングースカ大爆発: helpers (shared with 記録 #053), places, props, cast ================= */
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

/* ---- cast (1908 / 1921-1939 / today) ---- */
const KULIK = { id: 'kul', top: 'jacket', coat: '#5c5444', shirt: '#e8e4d8', pants: '#4c4438', shoes: '#2c241c', skin: '#e4c4a4', hair: '#5c4c3c', hairStyle: 'short', hat: 'cap', hatCol: '#4c4434' };
const HELPER = { id: 'hlp', top: 'jacket', coat: '#4c5c4c', shirt: '#d8d4c8', pants: '#3c4434', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#2c2418', hairStyle: 'short', hat: 'cap', hatCol: '#3c4434' };
const SUSLOV = { id: 'sus', top: 'jacket', coat: '#3c4c5c', shirt: '#e8e4d8', pants: '#2c3440', shoes: '#1c1c1c', skin: '#e4c4a4', hair: '#3c2c1c', hairStyle: 'side' };
const TUNG = [
  { id: 'tg1', top: 'dress', coat: '#8c5c3c', skin: '#d8b088', hair: '#1c1814', hairStyle: 'long', shoes: '#3c2c1c' },
  { id: 'tg2', top: 'jacket', coat: '#7c5c3c', shirt: '#c8b090', pants: '#5c4430', shoes: '#3c2c1c', skin: '#d4ac84', hair: '#1c1814', hairStyle: 'short', hat: 'cap', hatCol: '#5c3c24' },
];
const SCI = [
  { id: 'sc1', top: 'coat', coat: '#e8e8e4', shirt: '#c8d8e8', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8a8', hair: '#8c6c4c', hairStyle: 'short' },
  { id: 'sc2', top: 'coat', coat: '#e8e8e4', shirt: '#e8d8c8', pants: '#34343c', shoes: '#1c1c1c', skin: '#dcb898', hair: '#2c2418', hairStyle: 'long' },
  { id: 'sc3', top: 'coat', coat: '#e8e8e4', shirt: '#d8e8d8', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e4c4a4', hair: '#c8c8c8', hairStyle: 'side' },
];
const LONDON = [
  { id: 'ln1', top: 'jacket', coat: '#3c3c44', shirt: '#e8e4d8', tie: '#5c2c2c', pants: '#2c2c34', shoes: '#141414', skin: '#ecd0b8', hair: '#5c4c3c', hairStyle: 'short', hat: 'fedora', hatCol: '#2c2c34' },
  { id: 'ln2', top: 'dress', coat: '#5c4c6c', skin: '#f0d4bc', hair: '#8c5c2c', hairStyle: 'long', shoes: '#1c1c1c' },
];
/* Leonid Kulik (48x48): round glasses, a short beard, a cap */
function kulikFace(o = {}) {
  return SPR('kuF' + (o.blink || 0), 48, 48, c => {
    const sk = '#e4c4a4', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#5c5444'); PF(c, [18, 37, 24, 45, 30, 37], '#e8e4d8');
    R(c, 20, 30, 8, 8, sk2); E(c, 24, 22, 10.5, 13, sk2); E(c, 23.5, 21.5, 10, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 16, 14, 8, 24, 5, 34, 8, 35, 16], '#4c4434'); R(c, 11, 14, 26, 3, '#3c3428');
    E(c, 24, 31, 8, 5, '#6c5c4c'); R(c, 20, 29, 8, 1, '#8c4c3c');
    R(c, 16, 19, 7, 5, '#2c2c34'); R(c, 25, 19, 7, 5, '#2c2c34'); R(c, 17, 20, 5, 3, '#dce8f0'); R(c, 26, 20, 5, 3, '#dce8f0'); L(c, 23, 21, 25, 21, '#2c2c34');
    if (o.blink) { R(c, 18, 21, 3, 1, '#3c2c24'); R(c, 27, 21, 3, 1, '#3c2c24'); } else { R(c, 19, 21, 2, 2, '#1c1410'); R(c, 28, 21, 2, 2, '#1c1410'); }
    L(c, 24, 24, 23, 27, sk2);
  });
}
const FACE = { kulik: o => kulikFace(o) };
function closeFace(c, t, face, o = {}) { return closeUp(c, t, face, Object.assign({ bg: ['#0c0c14', '#2c3444'], glow: '#c8d8f0' }, o)); }

/* ---- places ---- */
function sky(c, o = {}) { const g = o.night ? ['#04060c', '#0c1424', '#18203a'] : o.dawn ? ['#2c3450', '#8c7c8c', '#e8b89c'] : o.glow ? ['#2c3c6c', '#8ca0c8', '#e8e0c8'] : ['#6c9cc8', '#a8c4dc', '#dce4e0']; VG(c, 0, 0, W, 150, g); if (o.night) for (let i = 0; i < 24; i++) P(c, (i * 83) % 320, (i * 41) % 70, i % 3 ? '#6c7488' : '#d8dce8'); }
function pine(c, x, y, h, col = '#1c3c2c', lean = 0) { if (lean) { c.save(); c.translate(x, y); c.rotate(lean); L(c, 0, 0, 0, -h, '#4c3424', 2); c.restore(); return; } R(c, x - 1, y - h * 0.3, 2, h * 0.3, '#4c3424'); PF(c, [x - h * 0.22, y - h * 0.25, x, y - h, x + h * 0.22, y - h * 0.25], col); PF(c, [x - h * 0.28, y - h * 0.08, x, y - h * 0.6, x + h * 0.28, y - h * 0.08], col); }
// the taiga: o.fall 0..1 (trees flattened, lying away from o.cx), o.burn (red glow), o.bare (a few dead snags stay)
function log(c, x, y, len, dir) { const x2 = x + dir * len, y2 = y + len * 0.18; L(c, x, y + 1, x2, y2 + 1, '#3c3024', 3); L(c, x, y, x2, y2, '#8c7c64', 2); for (let k = 1; k < 4; k++) { const bx = x + dir * len * k / 4, by = y + len * 0.18 * k / 4; L(c, bx, by, bx + dir * 3, by - 3, '#5c4c3c'); } E(c, x2, y2, 2, 2, '#4c3c2c'); }
function snag(c, x, y, h) { L(c, x, y, x, y - h, '#5c5044', 2); L(c, x, y - h * 0.6, x + 4, y - h * 0.7, '#5c5044'); L(c, x, y - h * 0.4, x - 3, y - h * 0.5, '#5c5044'); }
function taiga(c, t, o = {}) {
  sky(c, o); const cx = o.cx != null ? o.cx : 160, f = o.fall || 0; R(c, 0, 116, W, 34, o.night ? '#0c140c' : (f > 0 ? '#4c5034' : '#2c4c34'));
  for (let row = 0; row < 3; row++) for (let i = 0; i < 18; i++) { const x = i * 19 + (row % 2) * 9 - 6, y = 122 + row * 12, h = 30 + row * 8 + (hash(i * 7 + row) * 10 | 0);
    const down = f > 0 && hash(i * 13 + row * 5) < f * 1.05;
    if (down) { const dir = x < cx ? -1 : 1; log(c, x, y - 2, 10 + h * 0.35, dir); if (o.bare && hash(i * 3 + row) > 0.85) snag(c, x + 4, y, h * 0.6); }
    else pine(c, x, y, h, row === 2 ? '#1c3424' : '#24442c'); }
  R(c, 0, 150, W, 90, o.night ? '#141810' : '#3c4c2c');
  if (o.burn) { glow(c, cx, 120, 160, 50, '#f86c1c', 0.35 * o.burn); for (let i = 0; i < 8; i++) { const x = (i * 43 + 17) % 320, fl = Math.sin(t * 9 + i) * 3, y = 124 + (i % 3) * 11; PF(c, [x - 4, y, x, y - 10 + fl, x + 4, y], '#f8a83c'); PF(c, [x - 2, y, x, y - 5 + fl, x + 2, y], '#f8e070'); } }
  if (o.dim) dim(c, o.dim);
}
// the fireball: k 0..1 along its path from the upper right; flash after k=1
function fireball(c, t, k, o = {}) { const x = lerp(340, o.x || 150, k), y = lerp(-10, o.y || 70, k); for (let i = 1; i < 12; i++) { c.save(); c.globalAlpha = 0.6 - i * 0.045; E(c, x + i * 12, y - i * 5, 14 - i * 0.9, 11 - i * 0.7, i < 4 ? '#f8e8b0' : '#f8a860'); c.restore(); } glow(c, x, y, 80, 60, '#f8e8c0', 0.6); E(c, x, y, 12, 12, '#fff8e0'); E(c, x - 2, y - 2, 6, 6, '#ffffff'); }
function flash(c, a) { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); R(c, 0, 0, W, H, '#fff8e8'); c.restore(); }
function mushroom(c, t, x, y, k) { c.save(); c.globalAlpha = 0.85; const h = 90 * k; R(c, x - 6, y - h, 12, h, '#a89c8c'); E(c, x, y - h, 30 + 20 * k, 14 + 8 * k, '#c8bcac'); E(c, x - 10, y - h - 6, 20, 10, '#d8ccbc'); c.restore(); }
// map of Eurasia (rough): o.marks [[x,y,label]]; o.ring (radius in px around Tunguska)
const SIB = { ツングースカ: [196, 86], イルクーツク: [226, 122], ロンドン: [40, 80], モスクワ: [96, 84], トムスク: [168, 100], クラスノヤルスク: [184, 104] };
function sibMap(c, t, o = {}) { bgF(c, '#0c1c30', t); PF(c, [10, 60, 60, 40, 140, 30, 240, 24, 310, 40, 316, 100, 280, 130, 220, 140, 150, 136, 100, 120, 60, 118, 20, 100], '#3c5c3c'); PF(c, [30, 70, 40, 60, 48, 76, 36, 86], '#4c6c4c'); R(c, 180, 60, 2, 60, '#4c7cac');
  if (o.ring) { c.save(); c.globalAlpha = 0.35 + 0.1 * Math.sin(t * 4); c.strokeStyle = '#f8c060'; c.lineWidth = 2; c.beginPath(); c.arc(196, 86, o.ring, 0, 7); c.stroke(); c.restore(); }
  (o.marks || []).forEach(k => { const [x, y] = SIB[k]; E(c, x, y, 3, 3, k === 'ツングースカ' ? '#f8c040' : '#e8e4d8'); if (o.labels !== false) tag(c, Math.min(x + 6, 300 - textSpr(k, 16, '#fff').width), Math.max(y - 20, 44), k, '#f4ecd8', '#1c2430'); }); }
function tag(c, x, y, txt, fg = '#f4ecd8', bg = '#1c2430') { const s = textSpr(txt, 16, fg); R(c, x - 2, y - 1, s.width + 4, s.height + 2, bg); c.drawImage(s, x, y); }
function london(c, t, o = {}) { VG(c, 0, 0, W, 150, ['#1c2c5c', '#6c84b8', '#d8d4c0']); for (let i = 0; i < 8; i++) { const x = i * 42, h = 40 + (hash(i * 3) * 40 | 0); R(c, x, 150 - h, 38, h, '#1c1c24'); for (let k = 0; k < 3; k++) R(c, x + 6 + k * 10, 150 - h + 8, 4, 6, '#f8d890'); } R(c, 250, 60, 8, 90, '#1c1c24'); R(c, 246, 50, 16, 14, '#1c1c24'); E(c, 254, 56, 4, 4, '#e8e4c8'); R(c, 0, 150, W, 90, '#2c2c30'); }
function newspaper(c, x, y) { R(c, x - 14, y - 10, 28, 20, '#e8e4d8'); for (let k = 0; k < 4; k++) R(c, x - 11, y - 7 + k * 4, 22, 1, '#6c6c6c'); }
function camp(c, t, o = {}) { taiga(c, t, { fall: 1, bare: true, glow: o.glow, cx: o.cx != null ? o.cx : 360 }); PF(c, [200, 150, 230, 112, 260, 150], '#8c7c5c'); PF(c, [224, 150, 230, 122, 236, 150], '#2c241c'); }
function bog(c, t, o = {}) { sky(c, {}); R(c, 0, 110, W, 40, '#3c4c34'); for (let i = 0; i < 14; i++) pine(c, i * 24, 128, 24, '#2c2c24', 0.0001); R(c, 0, 128, W, 112, '#5c5c3c'); const lv = o.drain || 0; E(c, 160, 160, 90, 22, '#2c3c2c'); E(c, 160, 160, 84 * (1 - lv * 0.7), 18 * (1 - lv * 0.7), '#3c5c6c'); if (o.mag) { L(c, 110, 150, 110, 128, '#8c8c94', 2); E(c, 110, 126, 5, 3, '#c8c8d0'); } }
function butterfly(c, t, k) { bgF(c, '#1c2418', t); const cx = 160, cy = 100; for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, r = (36 + 34 * Math.abs(Math.cos(a))) * Math.min(1, k * 1.5); if (i / 90 > k) continue; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.7; L(c, cx + Math.cos(a) * 8, cy + Math.sin(a) * 6, x, y, '#8c7c5c'); } E(c, cx, cy, 4, 4, '#f8c040'); }
function labMin(c, t, o = {}) { bgF(c, '#1c2430', t); R(c, 0, 160, W, 80, '#2c3440'); R(c, 150, 136, 160, 8, '#8c949c'); R(c, 160, 144, 6, 16, '#5c646c'); R(c, 294, 144, 6, 16, '#5c646c'); R(c, 184, 130, 36, 6, '#2c2c34'); L(c, 212, 130, 212, 100, '#3c3c44', 4); L(c, 212, 100, 198, 92, '#3c3c44', 4); R(c, 192, 84, 8, 12, '#1c1c24'); R(c, 194, 80, 4, 4, '#8c8c94'); R(c, 198, 108, 10, 10, '#4c4c54'); R(c, 201, 118, 4, 8, '#8c949c'); R(c, 190, 126, 24, 3, '#c8d8e0'); if (o.crystal) { for (let i = 0; i < 5; i++) { const x = 250 + i * 10, y = 136 - (i % 2) * 3; PF(c, [x, y, x + 4, y - 8, x + 8, y], ['#d8e8f0', '#a8c8e8', '#3c3c3c', '#c8a84c', '#8c8c94'][i]); } } }
function bookShelf(c, t, books) { bgF(c, '#2c2018', t); R(c, 0, 150, W, 90, '#3c2c1c'); const bx0 = 306 - books.length * 40; books.forEach(([title, col], i) => { const x = bx0 + i * 40; R(c, x, 62, 38, 88, col); R(c, x + 3, 66, 32, 80, shadeCol(col, 1.2)); [...title].forEach((ch, k) => TX(c, ch, x + 11, 70 + k * 18, '#1c140c', 16, null)); }); }
function meteor(c, t, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-14, -4, -8, -12, 6, -12, 14, -2, 10, 10, -6, 12, -14, 4], '#6c645c'); E(c, -4, -4, 3, 2, '#4c443c'); E(c, 5, 4, 3, 2, '#4c443c'); c.restore(); }
function yearCardX(c, t, t0, y1, sub) { yearFlash(c, t, t0, y1, 216, 10, sub); }

function computer(c, t) { bgF(c, '#1c2430', t); R(c, 0, 160, W, 80, '#2c3440'); for (let k = 0; k < 3; k++) { const x = 150 + k * 52; R(c, x, 70, 46, 90, '#2c2c34'); for (let j = 0; j < 8; j++) R(c, x + 6, 76 + j * 10, 34, 4, Math.sin(t * 6 + j + k * 3) > 0 ? '#3cc86c' : '#1c4c2c'); } R(c, 60, 112, 60, 40, '#141418'); R(c, 64, 116, 52, 32, '#0c2c3c'); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.28, r = 6 + 8 * Math.abs(Math.cos(a)); P(c, 90 + Math.cos(a) * r, 132 + Math.sin(a) * r * 0.6, '#8cd8f8'); } E(c, 90, 132, 2, 2, '#f8c040'); }
