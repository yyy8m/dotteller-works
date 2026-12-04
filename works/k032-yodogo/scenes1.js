/* ================= 記録 #032 よど号ハイジャック事件: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, Math.round(-s.width / 2), -9); c.restore(); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function shadow(c, st, x, y, o = {}) { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, k: 'sh' + (o.k || '') }), o.col || '#06060a', 'shd' + st.id + (o.k || '') + (o.arm || '') + (o.f == null ? -1 : o.f) + (o.col || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function oldCar(c, x, y, o = {}) { const col = o.col || '#5c6c7c', dk = shadeCol(col, 0.75); R(c, x, y - 18, 80, 12, col); E(c, x + 10, y - 12, 10, 6, col); E(c, x + 70, y - 12, 10, 6, col); PF(c, [x + 14, y - 18, x + 22, y - 30, x + 56, y - 30, x + 64, y - 18], col); R(c, x + 24, y - 28, 14, 9, o.lit ? '#f8e8a0' : '#5c7c9c'); R(c, x + 41, y - 28, 14, 9, o.lit ? '#f8e8a0' : '#5c7c9c'); R(c, x, y - 8, 80, 2, dk); R(c, x + 76, y - 12, 4, 3, '#c8c8b8'); for (const wx of [x + 16, x + 64]) { E(c, wx, y - 5, 7, 7, '#141414'); E(c, wx, y - 5, 3, 3, '#8c8c8c'); } if (o.head) { R(c, x + 78, y - 15, 3, 3, '#f8f0c0'); c.save(); c.globalAlpha = 0.18; PF(c, [x + 80, y - 15, x + 200, y - 40, x + 200, y + 10], '#f8f0c0'); c.restore(); } if (o.door) { PF(c, [x + 40, y - 18, x + 52, y - 30, x + 58, y - 6], dk); } if (o.grass) { R(c, x + 20, y - 36, 40, 6, '#5c7c3c'); for (let k = 0; k < 8; k++) L(c, x + 22 + k * 5, y - 36, x + 23 + k * 5, y - 40, '#6c8c44'); } }
function newsroom(c, t, o = {}) { R(c, 0, 0, W, H, o.night ? '#1c1814' : '#3c3428'); for (let x = 0; x < W; x += 40) R(c, x, 0, 2, 150, o.night ? '#24201a' : '#4c4234'); R(c, 220, 20, 80, 50, '#5c5444'); for (let i = 0; i < 4; i++) R(c, 226, 26 + i * 11, 68, 6, '#8c8470'); R(c, 0, 150, W, 90, '#2c2418'); for (let i = 0; i < 3; i++) { const x = 20 + i * 104; R(c, x, 116, 80, 8, '#5c4430'); R(c, x + 4, 124, 4, 26, '#4c3424'); R(c, x + 72, 124, 4, 26, '#4c3424'); R(c, x + 10, 104, 30, 12, '#2c2c2c'); R(c, x + 12, 106, 26, 6, '#5c5c5c'); R(c, x + 16, 96, 18, 8, '#f0ece0'); R(c, x + 50, 110, 22, 6, '#e8e4d8'); } const sw = Math.sin(t * 1.4) * 4; L(c, 160, 0, 160 + sw, 24, '#1c1c1c'); E(c, 160 + sw, 28, 10, 5, '#c8b878'); glow(c, 160 + sw, 40, 60, 40, '#f8e0a0', o.night ? 0.3 : 0.18); }
function phone(c, x, y, ring = 0) { const sh = ring ? Math.round(Math.sin(ring * 60) * 1.5) : 0; R(c, x + sh, y - 14, 30, 14, '#1c1c1c'); R(c, x - 2 + sh, y - 22, 34, 8, '#2c2c2c'); E(c, x + 15 + sh, y - 7, 5, 5, '#e8e4dc'); if (ring) for (let k = 0; k < 3; k++) L(c, x + 34 + k * 4, y - 26 - k * 2, x + 38 + k * 4, y - 30 - k * 3, '#f8e070'); }
function envelope(c, x, y, o = {}) { R(c, x - 70, y - 40, 140, 80, '#c8a868'); R(c, x - 70, y - 40, 140, 2, '#e0c488'); PF(c, [x - 70, y - 40, x, y - 4, x + 70, y - 40], '#b89858'); if (o.gas) { c.save(); c.globalAlpha = 0.35; for (let k = 0; k < 6; k++) E(c, x - 50 + k * 20, y + 10 + (k % 2) * 8, 14, 6, '#8c7c4c'); c.restore(); } if (o.txt) cutLetters(c, x - 62, y + 2, o.txt); }
function cutLetters(c, x, y, txt, n = 99) { const cols = ['#f4f0e4', '#e8e0c8', '#f8f4ec', '#ece4d0']; let xx = x; [...txt].slice(0, n).forEach((ch, i) => { if (ch === ' ') { xx += 8; return; } const dy = (hash(i * 7) - 0.5) * 6; R(c, xx - 1, y + dy - 1, 18, 20, cols[i % 4]); TX(c, ch, xx, y + dy, i % 3 ? '#141414' : '#3c1c1c', 16, null); xx += 18; }); }
function fingerprint(c, x, y, r = 18, col = '#3c3c44', a = 1) { c.save(); c.globalAlpha = a; for (let k = 2; k < r; k += 3) { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.ellipse(x, y, k * 0.75, k, 0, 0.3, Math.PI * 2 - 0.3); c.stroke(); } c.restore(); }
function printCard(c, x, y, title, o = {}) { R(c, x, y, 120, 80, '#f0ece0'); R(c, x, y, 120, 18, '#d8d0b8'); TX(c, title, x + 6, y + 1, '#2c2c2c', 16, null); for (let i = 0; i < 4; i++) { R(c, x + 6 + i * 28, y + 26, 24, 30, '#e4dcc8'); fingerprint(c, x + 18 + i * 28, y + 41, 12, '#3c3c44', o.fade ? 0.25 : 1); } for (let i = 0; i < 2; i++) R(c, x + 8, y + 62 + i * 7, 90 - i * 30, 2, '#8c8c84'); }
function frontPage(c, x, y, head, o = {}) { R(c, x, y, 150, 110, '#f0ece0'); R(c, x + 6, y + 4, 138, 14, '#2c2c2c'); TX(c, o.mast || 'EXAMINER', x + 10, y + 3, '#f0ece0', 16, null); TX(c, head, x + 8, y + 24, '#141414', 16, null); if (o.sub) TX(c, o.sub, x + 8, y + 44, '#5c1c1c', 16, null); for (let i = 0; i < 6; i++) { R(c, x + 8, y + 66 + i * 6, 60, 2, '#8c8c84'); R(c, x + 80, y + 66 + i * 6, 60, 2, '#8c8c84'); } }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }
function lightsRow(c, t, n, x0, y, gap = 30) { for (let i = 0; i < n; i++) { const a = 0.55 + 0.15 * Math.sin(t * 2 + i); c.save(); c.globalAlpha = a; glow(c, x0 + i * gap, y, 10, 10, '#f8e8b0', 0.6); E(c, x0 + i * gap, y, 3, 3, '#f8f0d8'); c.restore(); } }

/* ---- cast (1998; residents are generic; the accused appears only as a silhouette) ---- */

/* ---- places ---- */
// open sky; o.eve (orange dusk), o.night; clouds drift
function skyBg(c, t, o = {}) {
  const cols = o.night ? ['#0c1028', '#1c2444', '#2c3454'] : o.eve ? ['#3c4c7c', '#c87c5c', '#f0b878'] : ['#4c8cd0', '#8cbce8', '#cce0f0'];
  VG(c, 0, 0, W, H, cols);
  if (o.night) { for (let i = 0; i < 30; i++) { const a = 0.4 + 0.4 * Math.sin(t * 2 + i); c.save(); c.globalAlpha = a; R(c, hash(i) * W, 20 + hash(i + 9) * 90, 1, 1, '#f8f8f0'); c.restore(); } return; }
  for (let i = 0; i < 5; i++) { const x = ((i * 83 - t * (6 + i * 2)) % 400 + 400) % 400 - 40, y = 40 + i * 17; c.save(); c.globalAlpha = 0.75; E(c, x, y, 26, 6, '#f4f8fc'); E(c, x + 14, y - 4, 16, 6, '#f8fcfc'); c.restore(); }
}
// a Boeing 727 in profile (three tail engines, T-tail); facing right unless o.flip
function plane727(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(o.flip ? -s : s, s); if (o.tilt) c.rotate(o.tilt);
  const body = '#eceef0', sh = '#b8bcc4';
  E(c, 0, 0, 62, 9, body); R(c, -62, 2, 124, 7, sh); E(c, 58, 1, 8, 7, body); // fuselage + nose
  R(c, -56, -1, 112, 2, o.stripe || '#c81818'); // a plain cheat line
  for (let i = 0; i < 16; i++) R(c, -44 + i * 6, -4, 3, 3, '#3c4c6c'); // windows
  PF(c, [56, -5, 62, -3, 60, -1, 55, -1], '#2c3c5c'); // cockpit glass
  PF(c, [-48, -6, -62, -30, -52, -30, -36, -6], '#dcdee4'); R(c, -68, -32, 24, 4, '#dcdee4'); // fin + T-tail
  E(c, -46, -10, 10, 4, '#c8ccd4'); E(c, -40, 5, 9, 3, '#a8acb4'); // engines (centre + side)
  PF(c, [-6, 4, 22, 4, -14, 16, -24, 16], '#c8ccd4'); // wing
  if (o.gear) { R(c, 30, 8, 2, 7, '#3c3c3c'); E(c, 31, 15, 3, 3, '#1c1c1c'); R(c, -8, 8, 2, 7, '#3c3c3c'); E(c, -7, 15, 3, 3, '#1c1c1c'); }
  c.restore();
}
function fighter(c, x, y, s = 1, flip = false, col = '#7c848c') { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); E(c, 0, 0, 20, 4, col); PF(c, [18, -2, 26, 0, 18, 2], col); PF(c, [-4, 0, 6, 0, -8, 10, -12, 10], shadeCol(col, 0.8)); PF(c, [-14, -2, -22, -12, -16, -12, -8, -2], col); R(c, 6, -4, 6, 2, '#2c3c5c'); c.restore(); }
function fuji(c, x, y, w = 160) { PF(c, [x - w / 2, y, x - 14, y - w * 0.36, x + 14, y - w * 0.36, x + w / 2, y], '#5c6c8c'); PF(c, [x - 30, y - w * 0.22, x - 14, y - w * 0.36, x + 14, y - w * 0.36, x + 30, y - w * 0.22, x + 12, y - w * 0.25, x, y - w * 0.2, x - 12, y - w * 0.26], '#f4f8fc'); }
// the cabin looking forward: rows of seat backs, heads, windows on both sides; o.dark for fear
function cabin(c, t, o = {}) {
  R(c, 0, 0, W, H, o.dark ? '#3c3c44' : '#c8c4b8'); R(c, 0, 0, W, 34, o.dark ? '#2c2c34' : '#e8e4dc');
  for (let i = 0; i < 4; i++) { R(c, 8 + i * 12, 50 + i * 8, 6, 9, '#8cbce8'); R(c, W - 14 - i * 12, 50 + i * 8, 6, 9, '#8cbce8'); }
  R(c, 140, 40, 40, 100, o.dark ? '#4c4444' : '#a87c5c'); // aisle carpet
  for (let r = 0; r < 4; r++) { const y = 60 + r * 22, sc = 0.7 + r * 0.12; for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const x = 160 + side * (34 + k * 26) * sc; R(c, x - 11 * sc, y, 22 * sc, 20 * sc, o.dark ? '#2c3c5c' : '#3c5c8c'); R(c, x - 11 * sc, y, 22 * sc, 4 * sc, '#e8e4dc'); if (hash(r * 7 + k + side * 3 + 11) < 0.8) E(c, x, y - 2 * sc, 6 * sc, 6 * sc, ['#1c1814', '#3c2c24', '#5c4c3c', '#8c8c84'][(r + k) % 4]); } }
}
// the cockpit from behind: windscreen with sky, panel, two pilots (backs only)
function cockpit(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c1c24');
  const cols = o.eve ? ['#3c4c7c', '#c87c5c', '#e8a878'] : o.night ? ['#0c1028', '#1c2444', '#2c3454'] : ['#4c8cd0', '#8cbce8', '#cce0f0'];
  c.save(); c.beginPath(); c.moveTo(40, 40); c.lineTo(280, 40); c.lineTo(300, 96); c.lineTo(20, 96); c.closePath(); c.clip(); VG(c, 0, 40, W, 60, cols); if (o.land) { R(c, 0, 82, W, 14, '#5c6c4c'); PF(c, [150, 82, 170, 82, 200, 96, 120, 96], '#6c6c6c'); } if (!o.night) for (let i = 0; i < 3; i++) { const x = ((i * 110 - t * 30) % 360 + 360) % 360 - 20; E(c, x, 60 + i * 9, 20, 4, '#f4f8fc'); } c.restore();
  L(c, 160, 40, 160, 96, '#2c2c34', 4); R(c, 0, 96, W, 50, '#2c2c34');
  for (let i = 0; i < 9; i++) { const x = 70 + i * 22; E(c, x, 108, 7, 7, '#141418'); L(c, x, 108, x + 4 * Math.cos(t * 2 + i), 108 + 4 * Math.sin(t * 2 + i), '#e8e8e0'); }
  for (const x of [90, 230]) { E(c, x, 128, 26, 20, '#2c3444'); E(c, x, 112, 12, 13, '#1c1814'); R(c, x - 14, 104, 28, 5, '#1c2434'); }
  if (o.hij) shadow(c, HIJ[0], 300, 170, { col: '#0c0c10', flip: true });
}
function runway(c, t, o = {}) {
  const sky = o.night ? ['#0c1028', '#1c2444', '#2c3454'] : o.eve ? ['#3c4c7c', '#c87c5c', '#f0b878'] : ['#6c9cd0', '#9cc4e8', '#d4e4f0'];
  VG(c, 0, 0, W, 110, sky); R(c, 0, 96, W, 60, o.night ? '#1c2018' : '#7c8c5c'); R(c, 0, 112, W, 26, o.night ? '#24242c' : '#6c6c6c');
  for (let i = 0; i < 8; i++) R(c, ((i * 48 - (o.roll || 0) * t * 60) % 384 + 384) % 384 - 32, 124, 22, 2, '#e8e8e0');
  if (o.term !== false) { R(c, 20, 66, 120, 32, o.night ? '#2c2c34' : '#c8c4b8'); for (let i = 0; i < 8; i++) R(c, 26 + i * 14, 74, 8, 10, o.night ? '#e8d888' : '#5c7c9c'); R(c, 120, 46, 14, 22, o.night ? '#3c3c44' : '#a8a8a0'); R(c, 114, 40, 26, 8, o.night ? '#e8d888' : '#5c7c9c'); }
}
function atlasPage(c, x, y, o = {}) {
  c.save(); c.translate(x, y); c.scale(0.8, 0.8);
  PF(c, [0, 0, 130, 2, 128, 100, 6, 98, 2, 60, -3, 30], '#f0ece0');
  for (let i = 0; i < 6; i++) L(c, 4 - (i % 2) * 3, i * 17, 1 + (i % 2) * 3, i * 17 + 17, '#c8c0a8');
  PF(c, [60, 14, 76, 10, 82, 30, 78, 56, 70, 72, 62, 66, 64, 44, 56, 30], '#a8c88c'); // the peninsula
  PF(c, [96, 70, 116, 62, 124, 80, 104, 92], '#a8c88c'); // Kyushu corner
  R(c, 6, 6, 40, 1, '#8c8c8c'); R(c, 6, 10, 30, 1, '#8c8c8c');
  c.restore();
  if (o.note) { c.save(); c.globalAlpha = Math.min(1, o.note); TX(c, '121.5MC', x + 6, y + 56, '#2c2c8c', 16, null); c.restore(); }
}
function radioSet(c, x, y, t, freq = '121.5') { R(c, x, y, 90, 36, '#2c2c2c'); R(c, x + 6, y + 6, 54, 18, '#0c1c0c'); TX(c, freq, x + 10, y + 7, '#7cf87c', 16, null); for (let i = 0; i < 2; i++) { E(c, x + 72, y + 10 + i * 14, 5, 5, '#5c5c5c'); L(c, x + 72, y + 10 + i * 14, x + 72 + 4 * Math.cos(t + i), y + 10 + i * 14 + 4 * Math.sin(t + i), '#e8e8e0'); } }
function nkFlag(c, x, y, t = 0) { const w = Math.round(Math.sin(t * 3) * 2); R(c, x - 2, y - 4, 2, 60, '#5c5c5c'); R(c, x, y + w, 48, 30, '#2c4c9c'); R(c, x, y + 5 + w, 48, 20, '#f0f0f0'); R(c, x, y + 7 + w, 48, 16, '#c81818'); E(c, x + 16, y + 15 + w, 6, 6, '#f0f0f0'); PF(c, [x + 16, y + 10 + w, x + 18, y + 14 + w, x + 21, y + 14 + w, x + 19, y + 17 + w, x + 20, y + 20 + w, x + 16, y + 18 + w, x + 12, y + 20 + w, x + 13, y + 17 + w, x + 11, y + 14 + w, x + 14, y + 14 + w], '#c81818'); }
function placard(c, x, y, txt, col = '#c81818') { const s = textSpr(txt, 16, '#f8f8f0'); R(c, x - 6, y - 4, s.width + 12, 24, col); R(c, x - 6 + 4, y + 20, 2, 18, '#5c4c3c'); R(c, x + s.width + 2, y + 20, 2, 18, '#5c4c3c'); TX(c, txt, x, y, '#f8f8f0', 16, null); }
function stairs(c, x, y) { PF(c, [x, y, x + 40, y - 40, x + 48, y - 40, x + 12, y], '#5c5c68'); for (let i = 0; i < 8; i++) R(c, x + 4 + i * 5, y - 5 - i * 5, 10, 2, '#e8e8f0'); L(c, x, y - 10, x + 40, y - 50, '#e8e8f0', 1); L(c, x + 40, y - 50, x + 40, y - 40, '#e8e8f0', 1); R(c, x - 6, y - 2, 24, 6, '#3c3c44'); }
function truck(c, x, y, col = '#e8c820') { R(c, x, y - 22, 46, 16, col); R(c, x + 46, y - 18, 18, 12, col); R(c, x + 50, y - 16, 10, 6, '#5c7c9c'); E(c, x + 10, y - 4, 5, 5, '#1c1c1c'); E(c, x + 54, y - 4, 5, 5, '#1c1c1c'); }
function bottles(c, x, y, n) { for (let i = 0; i < n; i++) { const bx = x + (i % 10) * 10, by = y + Math.floor(i / 10) * 30; R(c, bx, by - 24, 7, 24, '#4c6c4c'); R(c, bx + 2, by - 28, 3, 4, '#8c8c8c'); } }
function paperCupNote(c, x, y, k = 1) { c.save(); c.translate(x, y); c.rotate(k * 0.6); c.scale(1.4, 1.4); PF(c, [-9, -12, 9, -12, 6, 10, -6, 10], '#f4f0e8'); E(c, 0, -12, 9, 2, '#d8d4c8'); R(c, -6, -6, 12, 1, '#3c3c8c'); R(c, -5, -2, 10, 1, '#3c3c8c'); R(c, -5, 2, 8, 1, '#3c3c8c'); c.restore(); }

/* ---- cast (1970). Real people are drawn as small generic figures or silhouettes; the hijackers only as dark silhouettes ---- */
const HIJ = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ id: 'hj' + i, top: 'jacket', coat: '#2c2c34', shirt: '#e8e4d8', pants: '#1c1c24', shoes: '#141414', skin: '#2c2c34', hair: '#141418', hairStyle: i % 3 ? 'side' : 'short' }));
const PILOT = { id: 'pl', top: 'uniform', coat: '#1c2c4c', pants: '#1c2c4c', shoes: '#141414', skin: '#e0c0a0', hair: '#1c1814', hat: 'police', hatCol: '#1c2434' };
const PAX = ['#6c5c4c', '#4c5c6c', '#8c6c5c', '#5c6c5c', '#7c5c6c', '#5c5c7c'].map((col, i) => ({ id: 'px' + i, top: i % 3 === 1 ? 'dress' : 'jacket', coat: col, shirt: '#e8e4d8', pants: '#3c3c44', shoes: '#1c1c1c', skin: ['#e8c8ac', '#e0c0a0', '#ecd0b8'][i % 3], hair: i === 3 ? '#c8c8c0' : ['#1c1814', '#3c2c24', '#5c5c5c'][i % 3], hairStyle: i % 2 ? 'side' : 'short', kid: i === 1 }));
const SOLD = { id: 'sd', top: 'uniform', coat: '#5c6c4c', pants: '#5c6c4c', shoes: '#141414', skin: '#d8ac88', hair: '#1c1814', hat: 'police', hatCol: '#4c5c3c' };
const OFFICIAL = { id: 'of', top: 'jacket', coat: '#2c2c34', shirt: '#f0f0f0', pants: '#2c2c34', shoes: '#141414', skin: '#e0c0a0', hair: '#1c1814', hairStyle: 'short' };
const STEW = { id: 'st', top: 'dress', coat: '#3c5c9c', skin: '#ecd0b8', hair: '#1c1814', shoes: '#1c1c1c' };
// the controller who answers as "Pyongyang": a dark headset silhouette (no face)
function radioFace(o = {}) { return SPR('rdF' + (o.blink || 0), 48, 48, c => { R(c, 0, 0, 48, 48, '#4c6c4c'); E(c, 24, 26, 14, 16, '#7c9c7c'); E(c, 24, 26, 13, 15, '#0c140c'); PF(c, [6, 48, 12, 38, 36, 38, 42, 48], '#0c140c'); L(c, 11, 22, 24, 8, '#a8c8a8', 3); L(c, 24, 8, 37, 22, '#a8c8a8', 3); R(c, 7, 19, 7, 11, '#c8d8c8'); R(c, 34, 19, 7, 11, '#c8d8c8'); L(c, 12, 30, 22, 36, '#c8d8c8', 2); E(c, 23, 36, 3, 2, '#e8e8e8'); }); }
// the hijacker asking (silhouette in the cabin door light) and the man on the tarmac (cap, shadowed)
function hijFace(o = {}) { return SPR('hjF' + (o.blink || 0), 48, 48, c => { R(c, 0, 0, 48, 48, '#3c3c44'); PF(c, [4, 48, 10, 38, 38, 38, 44, 48], '#0c0c10'); E(c, 24, 24, 12, 14, '#0c0c10'); E(c, 24, 14, 13, 8, '#0c0c10'); }); }
function manFace(o = {}) { return SPR('mnF' + (o.blink || 0), 48, 48, c => { R(c, 0, 0, 48, 48, '#5c6c4c'); PF(c, [4, 48, 10, 38, 38, 38, 44, 48], '#3c4c2c'); E(c, 24, 25, 11, 13, '#c8a07c'); R(c, 10, 10, 28, 8, '#3c4c2c'); R(c, 8, 17, 32, 3, '#2c3c1c'); R(c, 13, 20, 22, 6, 'rgba(0,0,0,0.35)'); R(c, 17, 23, 3, 3, '#1c1410'); R(c, 28, 23, 3, 3, '#1c1410'); R(c, 20, 31, 8, 1, '#7c4c3c'); }); }
const PORTRAITS = { kansei: p => radioFace({}), hannin: p => hijFace({}), otoko: p => withMouth('pmmn', manFace({ blink: p.blink }), p, 24, 31) };
// East Asia map: Japan, the Korean peninsula; o.route = [[x,y],...] drawn to progress o.k; o.pts = [[name,x,y,col]]
function eaMap(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c3c5c'); for (let y = 0; y < H; y += 6) R(c, 0, y, W, 1, '#24486c');
  PF(c, [40, 0, 160, 0, 150, 30, 130, 44, 100, 40, 70, 30, 40, 24], '#4c6c3c'); // the continent
  PF(c, [100, 40, 130, 44, 128, 60, 136, 76, 132, 100, 122, 116, 110, 118, 104, 104, 108, 90, 98, 78, 104, 62], '#5c7c4c'); // peninsula
  L(c, 100, 84, 134, 80, '#c8c8c8', 1); // the line between north and south
  PF(c, [150, 112, 168, 104, 176, 116, 164, 126, 150, 124], '#5c7c4c'); // Kyushu
  PF(c, [170, 104, 200, 98, 232, 92, 252, 78, 262, 60, 270, 64, 266, 86, 250, 102, 226, 108, 196, 110, 176, 112], '#5c7c4c'); // Honshu
  PF(c, [262, 30, 292, 26, 300, 44, 276, 52, 266, 44], '#5c7c4c'); // Hokkaido
  for (const [nm, x, y, col, left] of (o.pts || [])) { E(c, x, y, 3, 3, col || '#f8e8b0'); TX(c, nm, left ? x - 5 - textSpr(nm, 16, '#fff').width : x + 5, left ? y + 2 : y - 8, col || '#f8e8b0', 16, '#0c1c2c'); }
  const rt = o.route; if (rt) { const k = o.k == null ? 1 : o.k, n = rt.length - 1, upto = k * n; for (let i = 0; i < n; i++) { if (upto <= i) break; const f = Math.min(1, upto - i), [x0, y0] = rt[i], [x1, y1] = rt[i + 1]; L(c, x0, y0, lerp(x0, x1, f), lerp(y0, y1, f), o.col || '#f84c4c', 2); } const i = Math.min(n - 1, Math.floor(upto)), f = Math.min(1, upto - i), x = lerp(rt[i][0], rt[i + 1][0], f), y = lerp(rt[i][1], rt[i + 1][1], f); E(c, x, y, 4, 4, '#f8f8f0'); }
}
function emptyFrame(c, x, y) { R(c, x, y, 70, 86, '#8c6c2c'); R(c, x + 6, y + 6, 58, 74, '#2c2c34'); TX(c, '？', x + 27, y + 34, '#f8e8b0', 16, null); }
function toyGun(c, x, y) { R(c, x, y, 30, 8, '#5c5c64'); R(c, x + 4, y + 8, 8, 12, '#4c4c54'); R(c, x + 30, y + 2, 4, 3, '#c8c820'); }
function sword(c, x, y) { L(c, x, y, x + 60, y - 20, '#d8d8e0', 2); R(c, x - 2, y - 2, 6, 6, '#c8a838'); L(c, x - 18, y + 6, x - 2, y, '#5c3c1c', 3); }
function bomb(c, x, y) { R(c, x, y, 20, 14, '#8c6c4c'); R(c, x + 2, y + 2, 16, 2, '#5c4c3c'); L(c, x + 20, y + 2, x + 28, y - 6, '#c8c8c8', 1); }
function planeIcon() { return SPR('yodoIcon', 48, 48, c => { c.save(); c.translate(25, 26); c.scale(0.33, 0.33); E(c, 0, 0, 62, 10, '#eceef0'); R(c, -56, -1, 112, 3, '#c81818'); for (let i = 0; i < 10; i++) R(c, -40 + i * 9, -5, 4, 4, '#3c4c6c'); PF(c, [-48, -6, -62, -34, -50, -34, -34, -6], '#dcdee4'); R(c, -70, -36, 28, 5, '#dcdee4'); PF(c, [-6, 4, 26, 4, -14, 22, -26, 22], '#c8ccd4'); E(c, -44, -12, 12, 5, '#c8ccd4'); PF(c, [56, -6, 64, -3, 60, -1, 54, -1], '#2c3c5c'); c.restore(); }); }
