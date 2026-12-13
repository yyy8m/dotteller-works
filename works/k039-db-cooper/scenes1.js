/* ================= 記録 #039 D.B.クーパー事件: helpers, places, props, cast ================= */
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
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function oldCar(c, x, y, o = {}) { const col = o.col || '#5c6c7c', dk = shadeCol(col, 0.75); R(c, x, y - 18, 80, 12, col); E(c, x + 10, y - 12, 10, 6, col); E(c, x + 70, y - 12, 10, 6, col); PF(c, [x + 14, y - 18, x + 22, y - 30, x + 56, y - 30, x + 64, y - 18], col); R(c, x + 24, y - 28, 14, 9, o.lit ? '#f8e8a0' : '#5c7c9c'); R(c, x + 41, y - 28, 14, 9, o.lit ? '#f8e8a0' : '#5c7c9c'); R(c, x, y - 8, 80, 2, dk); R(c, x + 76, y - 12, 4, 3, '#c8c8b8'); for (const wx of [x + 16, x + 64]) { E(c, wx, y - 5, 7, 7, '#141414'); E(c, wx, y - 5, 3, 3, '#8c8c8c'); } if (o.head) { R(c, x + 78, y - 15, 3, 3, '#f8f0c0'); c.save(); c.globalAlpha = 0.18; PF(c, [x + 80, y - 15, x + 200, y - 40, x + 200, y + 10], '#f8f0c0'); c.restore(); } if (o.door) { PF(c, [x + 40, y - 18, x + 52, y - 30, x + 58, y - 6], dk); } if (o.grass) { R(c, x + 20, y - 36, 40, 6, '#5c7c3c'); for (let k = 0; k < 8; k++) L(c, x + 22 + k * 5, y - 36, x + 23 + k * 5, y - 40, '#6c8c44'); } }
function newsroom(c, t, o = {}) { R(c, 0, 0, W, H, o.night ? '#1c1814' : '#3c3428'); for (let x = 0; x < W; x += 40) R(c, x, 0, 2, 150, o.night ? '#24201a' : '#4c4234'); R(c, 220, 20, 80, 50, '#5c5444'); for (let i = 0; i < 4; i++) R(c, 226, 26 + i * 11, 68, 6, '#8c8470'); R(c, 0, 150, W, 90, '#2c2418'); for (let i = 0; i < 3; i++) { const x = 20 + i * 104; R(c, x, 116, 80, 8, '#5c4430'); R(c, x + 4, 124, 4, 26, '#4c3424'); R(c, x + 72, 124, 4, 26, '#4c3424'); R(c, x + 10, 104, 30, 12, '#2c2c2c'); R(c, x + 12, 106, 26, 6, '#5c5c5c'); R(c, x + 16, 96, 18, 8, '#f0ece0'); R(c, x + 50, 110, 22, 6, '#e8e4d8'); } const sw = Math.sin(t * 1.4) * 4; L(c, 160, 0, 160 + sw, 24, '#1c1c1c'); E(c, 160 + sw, 28, 10, 5, '#c8b878'); glow(c, 160 + sw, 40, 60, 40, '#f8e0a0', o.night ? 0.3 : 0.18); }
function fingerprint(c, x, y, r = 18, col = '#3c3c44', a = 1) { c.save(); c.globalAlpha = a; for (let k = 2; k < r; k += 3) { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.ellipse(x, y, k * 0.75, k, 0, 0.3, Math.PI * 2 - 0.3); c.stroke(); } c.restore(); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }
function lightsRow(c, t, n, x0, y, gap = 30) { for (let i = 0; i < n; i++) { const a = 0.55 + 0.15 * Math.sin(t * 2 + i); c.save(); c.globalAlpha = a; glow(c, x0 + i * gap, y, 10, 10, '#f8e8b0', 0.6); E(c, x0 + i * gap, y, 3, 3, '#f8f0d8'); c.restore(); } }

/* ---- places (from 記録 #032, adapted) ---- */

/* ---- places ---- */
// open sky; o.eve (orange dusk), o.night; clouds drift
function skyBg(c, t, o = {}) {
  const cols = o.night ? ['#0c1028', '#1c2444', '#2c3454'] : o.eve ? ['#3c4c7c', '#c87c5c', '#f0b878'] : ['#4c8cd0', '#8cbce8', '#cce0f0'];
  VG(c, 0, 0, W, H, cols);
  if (o.night) { for (let i = 0; i < 30; i++) { const a = 0.4 + 0.4 * Math.sin(t * 2 + i); c.save(); c.globalAlpha = a; R(c, hash(i) * W, 20 + hash(i + 9) * 90, 1, 1, '#f8f8f0'); c.restore(); } return; }
  for (let i = 0; i < 5; i++) { const x = ((i * 83 - t * (6 + i * 2)) % 400 + 400) % 400 - 40, y = 40 + i * 17; c.save(); c.globalAlpha = 0.75; E(c, x, y, 26, 6, '#f4f8fc'); E(c, x + 14, y - 4, 16, 6, '#f8fcfc'); c.restore(); }
}
// a Boeing 727 in profile (three tail engines, T-tail); facing right unless o.flip
// a Boeing 727-100 in profile (three tail engines, T-tail, red fin); facing right unless o.flip
// o.stair 0..1 lowers the aft airstair under the tail; o.night darkens it (lit windows unless o.blind); o.gear; o.vane shows the small vane by the stair
function plane727(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(o.flip ? -s : s, s); if (o.tilt) c.rotate(o.tilt);
  const nt = !!o.night, body = nt ? '#5c6070' : '#eceef0', sh = nt ? '#3c404c' : '#b8bcc4', fin = nt ? '#6c2424' : '#c81c1c';
  const k = o.stair || 0;
  if (k > 0) { c.save(); c.translate(-52, 7); c.rotate(0.15 + k * 0.75); R(c, -24, -2, 24, 4, nt ? '#2c2c34' : '#5c5c68'); for (let i = 0; i < 5; i++) R(c, -22 + i * 5, -3, 2, 2, nt ? '#8c8c9c' : '#e8e8f0'); c.restore(); }
  E(c, 0, 0, 62, 9, body); R(c, -62, 2, 124, 7, sh); E(c, 58, 1, 8, 7, body); // fuselage + nose
  R(c, -56, -1, 112, 2, fin); // cheat line
  for (let i = 0; i < 16; i++) R(c, -44 + i * 6, -4, 3, 3, nt ? (o.blind ? '#2c2c34' : '#e8d888') : '#3c4c6c'); // windows
  PF(c, [56, -5, 62, -3, 60, -1, 55, -1], nt ? '#8c8c58' : '#2c3c5c'); // cockpit glass
  PF(c, [-48, -6, -62, -30, -52, -30, -36, -6], fin); R(c, -68, -32, 24, 4, fin); // fin + T-tail
  E(c, -46, -10, 10, 4, nt ? '#4c505c' : '#c8ccd4'); E(c, -40, 5, 9, 3, nt ? '#3c404c' : '#a8acb4'); // engines (centre + side)
  PF(c, [-6, 4, 22, 4, -14, 16, -24, 16], nt ? '#4c505c' : '#c8ccd4'); // wing
  if (o.vane) { R(c, -50, 8, 2, 5, '#f8c838'); PF(c, [-50, 13, -44, 13, -48, 9], '#f8c838'); }
  if (o.gear) { R(c, 30, 8, 2, 7, '#3c3c3c'); E(c, 31, 15, 3, 3, '#1c1c1c'); R(c, -8, 8, 2, 7, '#3c3c3c'); E(c, -7, 15, 3, 3, '#1c1c1c'); }
  if (nt) { R(c, -66, -34, 2, 2, '#f84c4c'); R(c, 4, 15, 2, 2, '#4cf84c'); }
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
  if (o.hij) shadow(c, COOP, 300, 170, { col: "#0c0c10", flip: true }); if (o.warn) { const a = 0.5 + 0.5 * Math.sin(t * 9); glow(c, 160, 118, 14, 8, "#f83c1c", 0.5 * a * o.warn); R(c, 152, 114, 16, 8, a > 0.5 ? "#f83c1c" : "#5c1c14"); }
}
function runway(c, t, o = {}) {
  const sky = o.night ? ['#0c1028', '#1c2444', '#2c3454'] : o.eve ? ['#3c4c7c', '#c87c5c', '#f0b878'] : ['#6c9cd0', '#9cc4e8', '#d4e4f0'];
  VG(c, 0, 0, W, 110, sky); R(c, 0, 96, W, 60, o.night ? '#1c2018' : '#7c8c5c'); R(c, 0, 112, W, 26, o.night ? '#24242c' : '#6c6c6c');
  for (let i = 0; i < 8; i++) R(c, ((i * 48 - (o.roll || 0) * t * 60) % 384 + 384) % 384 - 32, 124, 22, 2, '#e8e8e0');
  if (o.term !== false) { R(c, 20, 66, 120, 32, o.night ? '#2c2c34' : '#c8c4b8'); for (let i = 0; i < 8; i++) R(c, 26 + i * 14, 74, 8, 10, o.night ? '#e8d888' : '#5c7c9c'); R(c, 120, 46, 14, 22, o.night ? '#3c3c44' : '#a8a8a0'); R(c, 114, 40, 26, 8, o.night ? '#e8d888' : '#5c7c9c'); }
}
function stairs(c, x, y) { PF(c, [x, y, x + 40, y - 40, x + 48, y - 40, x + 12, y], '#5c5c68'); for (let i = 0; i < 8; i++) R(c, x + 4 + i * 5, y - 5 - i * 5, 10, 2, '#e8e8f0'); L(c, x, y - 10, x + 40, y - 50, '#e8e8f0', 1); L(c, x + 40, y - 50, x + 40, y - 40, '#e8e8f0', 1); R(c, x - 6, y - 2, 24, 6, '#3c3c44'); }
function truck(c, x, y, col = '#e8c820') { R(c, x, y - 22, 46, 16, col); R(c, x + 46, y - 18, 18, 12, col); R(c, x + 50, y - 16, 10, 6, '#5c7c9c'); E(c, x + 10, y - 4, 5, 5, '#1c1c1c'); E(c, x + 54, y - 4, 5, 5, '#1c1c1c'); }

/* ---- cast (1971). The hijacker was never identified: drawn after the description and the FBI sketch (dark suit, black tie, later dark glasses).
   Crew and passengers are small generic figures. ---- */
const COOP = { id: 'cp', top: 'jacket', coat: '#1c1c24', shirt: '#f0f0f0', tie: '#0c0c0c', pants: '#1c1c24', shoes: '#141414', skin: '#d0a884', hair: '#2c241c', hairStyle: 'side' };
const COOPG = Object.assign({}, COOP, { id: 'cpg', glasses: true });
const SHAF = { id: 'sf', top: 'dress', coat: '#3c5c8c', skin: '#ecd0b8', hair: '#8c5c34', hairStyle: 'long', shoes: '#1c1c1c' };
const MUCK = { id: 'mk', top: 'dress', coat: '#3c5c8c', skin: '#f0d4bc', hair: '#c8a060', hairStyle: 'long', shoes: '#1c1c1c' };
const PILOT = { id: 'pl', top: 'uniform', coat: '#1c2c4c', pants: '#1c2c4c', shoes: '#141414', skin: '#e0c0a0', hair: '#5c4c3c', hat: 'police', hatCol: '#1c2434' };
const AGENT = { id: 'ag', top: 'jacket', coat: '#4c4c54', shirt: '#e8e8e0', tie: '#5c2c2c', pants: '#3c3c44', shoes: '#141414', skin: '#e0c0a0', hair: '#3c2c1c', hat: 'fedora', hatCol: '#3c3c44' };
const ALLEE = { id: 'al', top: 'sweater', coat: '#7c5c3c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short' };
const SOLD = { id: 'sd', top: 'uniform', coat: '#4c5c3c', pants: '#4c5c3c', shoes: '#141414', skin: '#d8ac88', hair: '#1c1814', hat: 'helmet', hatCol: '#3c4c2c' };
const BOY = { id: 'by', kid: true, top: 'sweater', coat: '#c84c2c', pants: '#3c4c6c', shoes: '#2c2c2c', skin: '#f0d0b0', hair: '#8c6c3c', hairStyle: 'short' };
const DAD = { id: 'dd', top: 'jacket', coat: '#5c6c4c', shirt: '#e8e4d8', pants: '#3c3c44', shoes: '#2c2c2c', skin: '#e8c8ac', hair: '#5c4030', hairStyle: 'short' };
const PAX = ['#6c5c4c', '#4c5c6c', '#8c6c5c', '#5c6c5c', '#7c5c6c', '#5c5c7c'].map((col, i) => ({ id: 'px' + i, top: i % 3 === 1 ? 'dress' : 'jacket', coat: col, shirt: '#e8e4d8', pants: '#3c3c44', shoes: '#1c1c1c', skin: ['#e8c8ac', '#e0c0a0', '#ecd0b8'][i % 3], hair: ['#1c1814', '#5c4030', '#8c6c3c', '#c8c8c0'][i % 4], hairStyle: i % 3 === 1 ? 'long' : 'short' }));

/* ---- portraits 48x48 (mouth at 24,31) ---- */
// the man who called himself Dan Cooper: after the composite sketch — side-parted dark hair, close-set eyes, dark suit, white shirt, black tie; o.sg dark glasses
function cooperFace(o = {}) {
  return SPR('cpF' + (o.sg ? 1 : 0) + (o.blink || 0), 48, 48, c => {
    VG(c, 0, 0, 48, 48, ['#2c3444', '#3c4454', '#2c3444']);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#16161c'); PF(c, [18, 37, 24, 46, 30, 37], '#f0f0f0'); R(c, 23, 38, 3, 10, '#0a0a0a'); R(c, 22, 42, 5, 1, '#e8e4d8'); // suit, shirt, tie, pearl clip
    R(c, 19, 31, 10, 7, '#a88460'); E(c, 24, 22, 11, 13, '#a88460'); E(c, 23.5, 21.5, 10.5, 12.5, '#d0a884'); E(c, 13, 22, 2, 3, '#c09474'); E(c, 35, 22, 2, 3, '#c09474'); // neck, face, ears
    PF(c, [13, 16, 14, 9, 20, 6, 30, 6, 35, 10, 35, 16, 32, 12, 22, 11, 16, 14], '#2c241c'); R(c, 20, 7, 12, 2, '#3c3024'); // hair, side part
    L(c, 17, 17, 22, 17, '#2c241c'); L(c, 26, 17, 31, 17, '#2c241c'); // brows
    if (o.sg) { R(c, 15, 18, 18, 5, '#0c0c10'); R(c, 16, 19, 6, 3, '#1c2434'); R(c, 26, 19, 6, 3, '#1c2434'); R(c, 17, 19, 2, 1, '#5c6c8c'); R(c, 27, 19, 2, 1, '#5c6c8c'); }
    else { const bl = o.blink; for (const x0 of [19, 25]) { if (bl) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#3c2c1c'); } } }
    L(c, 24, 21, 23, 27, '#a88460'); R(c, 22, 27, 3, 1, '#a88460'); R(c, 20, 31, 8, 1, '#7c4c3c'); R(c, 19, 34, 10, 1, '#c09474'); // nose, mouth, chin line
  });
}
// the flight attendant: brown hair, navy uniform with a red scarf
function shafFace(o = {}) {
  return SPR('sfF' + (o.blink || 0) + (o.k || ''), 48, 48, c => {
    VG(c, 0, 0, 48, 48, ['#1c2c44', '#3c5474', '#1c2c44']);
    PF(c, [0, 48, 6, 38, 42, 38, 48, 48], '#2c4474'); PF(c, [18, 38, 24, 44, 30, 38], '#c82c2c'); // uniform, scarf
    R(c, 20, 31, 8, 7, '#c8a88c'); E(c, 24, 22, 10, 12, '#c8a88c'); E(c, 23.5, 21.5, 9.5, 11.5, '#ecd0b8');
    PF(c, [12, 30, 11, 16, 16, 8, 26, 6, 34, 9, 37, 17, 36, 30, 33, 22, 32, 14, 24, 12, 18, 14, 15, 22], '#8c5c34'); R(c, 16, 12, 16, 3, '#a06c40'); // bob with fringe
    L(c, 18, 17, 22, 16, '#5c3c24'); L(c, 26, 16, 30, 17, '#5c3c24');
    for (const x0 of [18, 26]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 19, 4, 3, '#f8f0e8'); R(c, x0 + 1, 19, 2, 3, '#3c5c7c'); R(c, x0, 18, 4, 1, '#2c1c14'); } }
    L(c, 24, 21, 23, 26, '#d8b498'); R(c, 21, 31, 6, 1, '#c84c4c'); E(c, 18, 26, 2, 1, '#f0c0b0'); E(c, 30, 26, 2, 1, '#f0c0b0');
  });
}
// the crew on the interphone: only the handset and the speaker grille (no face)
function interFace() { return SPR('itF', 48, 48, c => { VG(c, 0, 0, 48, 48, ['#14181c', '#2c3438', '#14181c']); R(c, 8, 10, 32, 28, '#3c4448'); for (let y = 14; y < 34; y += 4) R(c, 12, y, 24, 2, '#1c2024'); PF(c, [30, 6, 42, 14, 38, 18, 28, 10], '#1c1c1c'); E(c, 9, 40, 5, 3, '#c83c2c'); }); }
const PORTRAITS = { cooper: p => withMouth('pmcp' + (p.sg ? 1 : 0), cooperFace({ blink: p.blink, sg: p.sg }), p, 24, 31), shafner: p => withMouth('pmsf', shafFace({ blink: p.blink }), p, 24, 31), scott: p => interFace() };

/* ---- props ---- */
// the folded note; o.open 0..1 unfolds it to rows of careful capitals (the wording is not known, so no words are shown)
function noteCard(c, x, y, o = {}) {
  const k = o.open || 0;
  c.save(); c.translate(x, y); c.rotate(o.rot || -0.06);
  if (k < 0.5) { R(c, -26, -16, 52, 32, '#f4f0e4'); R(c, -26, -16, 52, 2, '#d8d0c0'); L(c, -26, 0, 26, 0, '#c8c0b0'); }
  else { R(c, -50, -34, 100, 68, '#f8f4ec'); R(c, -50, 0, 100, 1, '#e0d8c8'); for (let r = 0; r < 5; r++) for (let i = 0; i < 9 - (r % 3); i++) { const h = hash(r * 13 + i); R(c, -42 + i * 10, -26 + r * 11, 7, 7, '#141434'); R(c, -40 + i * 10, -24 + r * 11, 3 + Math.round(h * 2), 3, '#f8f4ec'); } }
  c.restore();
}
// the attaché case; o.open 0..1 lifts the lid on eight red cylinders, red wires and a big battery
function briefcase(c, x, y, o = {}) {
  const k = o.open || 0;
  R(c, x - 40, y - 26, 80, 30, '#141418'); R(c, x - 40, y - 26, 80, 2, '#3c3c44'); R(c, x - 8, y - 30, 16, 4, '#2c2c34'); R(c, x - 30, y - 22, 4, 4, '#a8a8b0'); R(c, x + 26, y - 22, 4, 4, '#a8a8b0');
  if (k <= 0) return;
  R(c, x - 40, y - 26 - 34 * k, 80, 34 * k, '#1c1c24'); R(c, x - 36, y - 24, 72, 24, '#2c2420');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const cx = x - 30 + i * 12, cy = y - 18 + r * 9; R(c, cx, cy, 10, 7, '#c81c1c'); R(c, cx, cy, 10, 2, '#e84c3c'); }
  L(c, x - 26, y - 20, x + 18, y - 12, '#f83c2c', 1); L(c, x - 14, y - 10, x + 18, y - 16, '#f83c2c', 1);
  R(c, x + 20, y - 22, 12, 20, '#2c3c6c'); R(c, x + 22, y - 24, 8, 2, '#a8a8b0');
}
// a knapsack of money and a bundle of 20s
function moneyBag(c, x, y) { E(c, x, y - 16, 18, 18, '#8c7c5c'); R(c, x - 18, y - 16, 36, 18, '#8c7c5c'); R(c, x - 14, y - 32, 28, 8, '#7c6c4c'); L(c, x - 6, y - 30, x - 10, y - 2, '#5c4c3c', 2); L(c, x + 6, y - 30, x + 10, y - 2, '#5c4c3c', 2); }
function billBundle(c, x, y, o = {}) { const g = o.worn ? '#8c9c7c' : '#7cac7c'; R(c, x, y, 34, 16, shadeCol(g, 0.8)); R(c, x, y, 34, 14, g); R(c, x + 3, y + 3, 28, 8, shadeCol(g, 0.85)); E(c, x + 17, y + 7, 4, 4, shadeCol(g, 0.7)); R(c, x + 14, y, 5, 14, o.band || '#c8b878'); if (!o.worn) TX(c, '20', x + 2, y - 1, '#2c4c2c', 16, null); }
function chutePack(c, x, y, o = {}) { const col = o.col || '#5c6c4c'; R(c, x - 14, y - 26, 28, 26, col); R(c, x - 14, y - 26, 28, 3, shadeCol(col, 1.2)); R(c, x - 10, y - 20, 20, 14, shadeCol(col, 0.85)); L(c, x - 14, y - 14, x - 22, y - 2, '#c8c8c0', 1); L(c, x + 14, y - 14, x + 22, y - 2, '#c8c8c0', 1); if (o.cut) { L(c, x - 4, y - 6, x - 10, y + 6, '#e8e8e0', 1); L(c, x + 2, y - 6, x + 6, y + 8, '#e8e8e0', 1); } }
function canopy(c, x, y, w, col = '#e8e4d8') { PF(c, [x - w, y, x - w * 0.8, y - w * 0.45, x - w * 0.3, y - w * 0.62, x + w * 0.3, y - w * 0.62, x + w * 0.8, y - w * 0.45, x + w, y], col); for (let i = -2; i <= 2; i++) L(c, x + i * w * 0.4, y, x, y + w * 0.9, '#a8a8a0', 1); }
function tieClip(c, x, y) { PF(c, [x - 6, y - 40, x + 6, y - 40, x + 9, y + 20, x, y + 30, x - 9, y + 20], '#0c0c10'); R(c, x - 8, y - 44, 16, 6, '#141418'); R(c, x - 12, y - 6, 24, 3, '#c8c8d0'); E(c, x - 10, y - 5, 3, 3, '#f0ece8'); }
function sled(c, x, y) { R(c, x - 14, y - 8, 28, 8, '#8c6c4c'); L(c, x - 16, y + 2, x + 16, y + 2, '#5c5c5c', 2); L(c, x + 16, y + 2, x + 20, y - 4, '#5c5c5c', 2); }
function fileStack(c, x, y, n) { for (let i = 0; i < n; i++) { const bx = x + (i % 12) * 13, by = y - Math.floor(i / 12) * 22; R(c, bx, by - 20, 11, 20, ['#5c4c3c', '#4c5c6c', '#6c5c3c'][i % 3]); R(c, bx + 2, by - 16, 7, 3, '#e8e0c8'); } }
// a WANTED poster with the composite sketch
function wantedPoster(c, x, y, o = {}) { R(c, x, y, 110, 120, '#f0ece0'); R(c, x, y, 110, 3, '#c8c0a8'); TX(c, 'WANTED', x + 26, y + 4, '#1c1c1c', 16, null); c.save(); c.globalAlpha = 0.9; blit(c, cooperFace({ sg: o.sg }), x + 55, y + 64, 24, 24, { s: 1.6 }); c.restore(); for (let i = 0; i < 2; i++) R(c, x + 12, y + 104 + i * 6, 86 - i * 20, 2, '#8c8c8c'); }
function docJD(c, x, y) { R(c, x, y, 150, 100, '#f0ece0'); R(c, x, y, 150, 3, '#c8c0a8'); TX(c, 'JOHN DOE', x + 34, y + 10, '#1c1c1c', 16, null); TX(c, 'aka DAN COOPER', x + 14, y + 34, '#1c1c1c', 16, null); for (let i = 0; i < 3; i++) R(c, x + 14, y + 64 + i * 8, 120 - i * 26, 2, '#8c8c8c'); }
// the vane under the tail (Cooper vane): drawn big
function vaneClose(c, t, k = 1) { R(c, 0, 0, W, H, '#8cb4d8'); R(c, 0, 120, W, 30, '#7c8c6c'); PF(c, [20, 40, 300, 40, 300, 84, 20, 96], '#e4e6ea'); R(c, 20, 84, 280, 12, '#b8bcc4'); PF(c, [220, 84, 258, 84, 250, 92, 226, 92], '#7c7c84'); const a = 0.6 * (1 - k); c.save(); c.translate(238, 92); c.rotate(a); R(c, -3, 0, 6, 16, '#f8c838'); PF(c, [-3, 16, 14, 16, 0, 6], '#f8c838'); c.restore(); }
function securityGate(c, x, y) { R(c, x - 22, y - 70, 6, 70, '#a8a8b0'); R(c, x + 16, y - 70, 6, 70, '#a8a8b0'); R(c, x - 22, y - 74, 44, 8, '#8c8c94'); E(c, x, y - 70, 3, 2, '#4cf84c'); R(c, x + 34, y - 24, 70, 6, '#7c6c5c'); R(c, x + 40, y - 34, 26, 10, '#5c3c2c'); }

/* ---- places ---- */
// a stormy night sky with rain; o.flash 0..1 lightning
function rainSky(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#06080e', '#10141e', '#181c28']);
  for (let i = 0; i < 7; i++) { const x = ((i * 71 - t * (4 + i)) % 420 + 420) % 420 - 60, y = 30 + (i % 4) * 22; c.save(); c.globalAlpha = 0.55; E(c, x, y, 50, 10, '#1c2230'); E(c, x + 30, y - 6, 34, 9, '#222838'); c.restore(); }
  if (o.flash) { c.save(); c.globalAlpha = o.flash * 0.5; R(c, 0, 0, W, H, '#c8d0f0'); c.restore(); }
  rain(c, t, o.n || 70, o.a || 0.45);
}
function rain(c, t, n = 70, a = 0.45) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const x = (hash(i) * 380 + t * 40) % 360 - 20, y = (hash(i + 99) * 260 + t * 260) % 260 - 20; L(c, x, y, x - 3, y + 9, '#8c9cbc', 1); } c.restore(); }
// conifer forest ridge at ground y; o.dark for night
function forest(c, t, y, o = {}) {
  const c1 = o.dark ? '#0c140e' : '#2c4c34', c2 = o.dark ? '#141e16' : '#3c5c40';
  PF(c, [0, y - 18, 60, y - 34, 130, y - 22, 200, y - 40, 270, y - 26, 320, y - 36, 320, H, 0, H], c2);
  for (let i = 0; i < 26; i++) { const x = (i * 13 + hash(i) * 8) % 340 - 10, h = 22 + hash(i + 7) * 18, by = y + (i % 3) * 6; PF(c, [x, by - h, x + 7, by, x - 7, by], c1); }
  R(c, 0, y + 14, W, H - y - 14, c1);
}
// the Pacific Northwest (stylised, not to scale): coast, Puget Sound, the Columbia; o.pts = [[name,x,y,col,left]], o.route [[x,y]...] drawn to o.k
const NW = { seattle: [134, 52], tacoma: [126, 70], portland: [136, 150], vancouver: [140, 140], merwin: [166, 118], tena: [118, 138], washougal: [168, 140], reno: [228, 196] };
function nwMap(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c3c5c'); for (let y = 0; y < H; y += 6) R(c, 0, y, W, 1, '#24486c');
  PF(c, [70, 0, 320, 0, 320, 240, 96, 240, 92, 200, 84, 160, 80, 130, 72, 100, 76, 70, 66, 40, 72, 20], '#3c5c3c');
  PF(c, [118, 40, 128, 36, 132, 60, 126, 84, 118, 80, 122, 60], '#1c3c5c'); // Puget Sound
  c.save(); c.strokeStyle = '#3c6c9c'; c.lineWidth = 3; c.beginPath(); c.moveTo(320, 128); c.lineTo(230, 134); c.lineTo(170, 140); c.lineTo(140, 144); c.lineTo(112, 134); c.lineTo(84, 128); c.stroke(); c.restore(); // the Columbia
  L(c, 140, 144, 136, 170, '#3c6c9c', 2); L(c, 162, 114, 132, 138, '#3c6c9c', 1); // Willamette, Lewis
  E(c, 168, 118, 6, 3, '#3c6c9c'); // Lake Merwin
  L(c, 78, 146, 320, 146, '#5c7c5c', 1); // the state line (along the river, roughly)
  if (o.labels !== false) { TX(c, 'ワシントン州', 200, 30, '#a8c8a8', 16, null); TX(c, 'オレゴン州', 196, 168, '#a8c8a8', 16, null); }
  if (o.zone) { c.save(); c.globalAlpha = 0.35 + 0.1 * Math.sin(t * 3); E(c, o.zone[0], o.zone[1], o.zone[2], o.zone[3], '#f84c4c'); c.restore(); }
  const rt = o.route; if (rt) { const k = o.k == null ? 1 : o.k, n = rt.length - 1, upto = k * n; for (let i = 0; i < n; i++) { if (upto <= i) break; const f = Math.min(1, upto - i), [x0, y0] = rt[i], [x1, y1] = rt[i + 1]; L(c, x0, y0, lerp(x0, x1, f), lerp(y0, y1, f), o.col || '#f8c84c', 2); } }
  for (const [nm, x, y, col, left] of (o.pts || [])) { E(c, x, y, 3, 3, col || '#f8e8b0'); TX(c, nm, left ? x - 5 - textSpr(nm, 16, '#fff').width : x + 5, y - 8, col || '#f8e8b0', 16, '#0c1c2c'); }
}
// the gate area / ticket counter at Portland, 1971
function counterBg(c, t) {
  R(c, 0, 0, W, H, '#c8c0a8'); R(c, 0, 0, W, 30, '#e8e0cc'); for (let x = 0; x < W; x += 64) R(c, x, 30, 2, 90, '#b8b098');
  R(c, 150, 36, 150, 26, '#1c2c5c'); TX(c, '305  SEATTLE', 166, 40, '#f8f0d0', 16, null);
  R(c, 140, 96, 170, 34, '#7c5c3c'); R(c, 140, 96, 170, 4, '#a07c54'); R(c, 0, 130, W, 40, '#8c8478');
  R(c, 10, 40, 90, 60, '#8cb4d8'); R(c, 10, 70, 90, 30, '#5c6c5c'); plane727(c, 56, 70, 0.45, { gear: true });
}
// the river bank at Tena Bar: sand, the Columbia, the far shore
function riverBank(c, t) {
  VG(c, 0, 0, W, 70, ['#8ca4bc', '#b4c4d0', '#c8d0d4']); R(c, 0, 58, W, 14, '#4c5c4c');
  R(c, 0, 70, W, 40, '#4c6c84'); for (let i = 0; i < 8; i++) R(c, ((i * 47 + t * 8) % 360) - 20, 78 + (i % 4) * 7, 18, 1, '#7c9cb4');
  R(c, 0, 108, W, 62, '#c8b48c'); for (let i = 0; i < 30; i++) R(c, hash(i) * W, 112 + hash(i + 5) * 50, 2, 1, '#a8946c');
}
// the aft cabin looking back to the airstair door; o.open 0..1 (the door to the rain); o.dark
function aftCabin(c, t, o = {}) {
  const dk = o.dark;
  R(c, 0, 0, W, H, dk ? '#24242c' : '#c8c4b8'); R(c, 0, 0, W, 34, dk ? '#1c1c24' : '#e8e4dc');
  PF(c, [60, 34, 260, 34, 300, 170, 20, 170], dk ? '#2c2c34' : '#b8b4a8');
  R(c, 120, 50, 80, 100, dk ? '#141418' : '#8c8c94'); R(c, 126, 56, 68, 94, dk ? '#1c1c24' : '#a8a8b0');
  const k = o.open || 0; if (k > 0) { c.save(); c.beginPath(); c.rect(126, 56 + 94 * (1 - k), 68, 94 * k); c.clip(); VG(c, 126, 56, 68, 94, ['#06080e', '#10141e']); rain(c, t * 1.6, 40, 0.6); for (let i = 0; i < 6; i++) R(c, 132 + i * 2, 70 + i * 12, 56 - i * 4, 3, '#4c4c58'); c.restore(); }
  for (let r = 0; r < 3; r++) { const y = 150 - r * 26, sc = 1 - r * 0.15; for (const side of [-1, 1]) { const x = 160 + side * (96 - r * 14); R(c, x - 18 * sc, y - 30 * sc, 36 * sc, 30 * sc, dk ? '#1c2c4c' : '#3c5c8c'); R(c, x - 18 * sc, y - 30 * sc, 36 * sc, 5 * sc, dk ? '#3c3c44' : '#e8e4dc'); } }
  R(c, 216, 128, 20, 8, dk ? '#3c3c44' : '#8c8c84'); // the jump seat by the door
}
// a security search line in the woods
function searchers(c, t, n, y, o = {}) { for (let i = 0; i < n; i++) person(c, o.st || SOLD, 30 + i * 46 + (t * 6 % 46), y + (i % 2) * 4, { f: Math.floor(t * 3 + i) % 4, s: 0.8 }); }
function planeIcon() { return SPR('cpIcon', 48, 48, c => { c.save(); c.translate(26, 22); c.scale(0.36, 0.36); plane727(c, 0, 0, 1, { night: true, stair: 1 }); c.restore(); }); }
