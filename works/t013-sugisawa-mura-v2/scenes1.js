/* ================= 都市伝説 #013 杉沢村（作り直し・台本 v7）: helpers, places (from the first version), cast, props ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y, col = '#f8e8b0') => plate(c, 40, y, txt, col);
function yearFlash(c, t, t0, year, x = 216, y = 10, sub, dur = 5) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)) * (1 - sg(t, t0 + dur, t0 + dur + 0.4)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function bgF(c, col) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, c2); return cv; }), 0, 0); }
// an acted modern figure (acting library)
const actor = (c, st, x, y, t, name, o = {}) => actFig(c, st, x, y, t, name, o);
// a figure with a lit flashlight beam (beam drawn first, the figure over it)
function withLight(c, st, x, y, t, name, o = {}) { const dir = o.flip ? -1 : 1, sw = Math.sin(t * (o.sweep || 0.8)) * 10; c.save(); c.globalAlpha = 0.22; PF(c, [x + 8 * dir, y - 32, x + (90 * dir), y - 52 + sw, x + (90 * dir), y - 8 + sw], '#f8f0c8'); c.restore(); E(c, x + 80 * dir, y - 30 + sw, 12, 18, DA('#f8f0c8', 0.12)); return actor(c, st, x, y, t, name, Object.assign({ arm: 'fwd' }, o)); }

/* ---- cast: Kenji (red hoodie, glasses) and me (the blue jacket) ---- */
const KENJI = { id: 'kj2', top: 'sweater', shirt: '#c82828', coat: '#c82828', pants: '#3c4454', shoes: '#2c2c2c', skin: '#e8c4a0', hair: '#2c2018', hairStyle: 'short', glasses: true };
const ORE = { id: 'or', top: 'jacket', coat: '#2c4c9c', shirt: '#e8e4dc', pants: '#2c2c34', shoes: '#1c1c1c', skin: '#e8c8a8', hair: '#1c1814', hairStyle: 'side' };
const POLICE = { id: 'cp', top: 'uniform', coat: '#1c2c4c', pants: '#1c2c4c', shoes: '#0c0c0c', skin: '#e0c0a0', hair: '#1c1814', hat: 'police' };
const OOYA = { id: 'oy', top: 'sweater', shirt: '#7c6c5c', coat: '#7c6c5c', pants: '#4c4438', shoes: '#2c2420', skin: '#dcb898', hair: '#a8a4a0', hairStyle: 'short' };
/* faces (48x48, chest up): Kenji — red hood down on the shoulders, glasses; me — blue jacket */
function kenjiFace(o = {}) { return SPR('kj2F' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => {
  const sk = '#e8c4a0', sk2 = '#c4a07c', red = '#c82828', red2 = '#9c1c1c';
  PF(c, [2, 48, 6, 37, 16, 33, 32, 33, 42, 37, 46, 48], red); PF(c, [12, 36, 16, 31, 32, 31, 36, 36, 30, 40, 18, 40], red2); L(c, 21, 40, 21, 47, '#e8e4dc'); L(c, 27, 40, 27, 47, '#e8e4dc'); R(c, 20, 47, 2, 1, '#e8e4dc'); R(c, 26, 47, 2, 1, '#e8e4dc');
  R(c, 20, 29, 8, 6, sk2); E(c, 24, 20, 10.5, 12.5, sk2); E(c, 23.5, 19.5, 10, 12, sk);
  PF(c, [13, 18, 13, 10, 18, 6, 30, 6, 35, 10, 35, 18, 32, 12, 24, 11, 16, 12], '#2c2018');
  for (const x0 of [16, 25]) { R(c, x0, 17, 8, 6, '#1c1c1c'); R(c, x0 + 1, 18, 6, 4, '#a8c0d0'); } R(c, 23, 18, 3, 1, '#1c1c1c');
  for (const x0 of [18, 27]) { if (o.blink) R(c, x0, 20, 4, 1, '#3c2c24'); else { R(c, x0 + 1, 19, 2, 2, '#1c140c'); if (o.fear) P(c, x0 + 3, 19, '#f8f8f8'); } }
  L(c, 17, 15, 22, o.fear ? 14 : 15, '#2c2018'); L(c, 26, o.fear ? 14 : 15, 31, 15, '#2c2018');
  L(c, 24, 21, 23, 25, sk2); R(c, 22, 25, 3, 1, sk2); R(c, 21, 28, 6, 1, o.fear ? '#5c2c24' : '#8c4c3c');
}); }
function oreFace(o = {}) { return SPR('orF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => {
  const sk = '#e8c8a8', sk2 = '#c4a484', bl = '#2c4c9c', bl2 = '#1c3474';
  PF(c, [2, 48, 6, 37, 16, 33, 32, 33, 42, 37, 46, 48], bl); PF(c, [16, 33, 24, 46, 32, 33, 28, 33, 24, 40, 20, 33], '#e8e4dc'); L(c, 16, 33, 22, 46, bl2); L(c, 32, 33, 26, 46, bl2);
  R(c, 20, 29, 8, 6, sk2); E(c, 24, 20, 10.5, 12.5, sk2); E(c, 23.5, 19.5, 10, 12, sk);
  PF(c, [13, 20, 13, 10, 20, 6, 32, 7, 35, 12, 35, 20, 33, 13, 22, 12, 15, 15], '#1c1814');
  for (const x0 of [18, 26]) { if (o.blink) R(c, x0, 20, 4, 1, '#3c2c24'); else { R(c, x0, 19, 4, 2, '#f0e8dc'); R(c, x0 + 1, 19, 2, 2, '#1c140c'); } }
  L(c, 17, 16, 22, o.fear ? 15 : 16, '#1c1814'); L(c, 26, o.fear ? 15 : 16, 31, 16, '#1c1814');
  L(c, 24, 21, 23, 25, sk2); R(c, 22, 25, 3, 1, sk2); R(c, 21, 28, 6, 1, '#8c4c3c');
}); }
function whiteFace(o = {}) { return SPR('whF' + (o.kenji ? 'k' : '') + (o.clear ? 'c' : ''), 48, 48, c => { if (!o.clear) R(c, 0, 0, 48, 48, '#06060a'); E(c, 24, 24, 11, 14, '#c8ccd4'); E(c, 23.5, 23.5, 10.5, 13.5, '#e8ecf0'); if (o.kenji) for (let k = 0; k < 8; k++) E(c, 14 + k * 2.8, 12 + (k % 2) * 2, 3.4, 3.4, '#2c2420'); for (const x0 of [16, 27]) { E(c, x0 + 2.5, 21, 3, 3.6, '#0c0a0e'); R(c, x0 + 2, 20, 1, 1, '#5c5c64'); } R(c, 21, 31, 6, 2, '#3c3c44'); L(c, 24, 23, 23, 27, '#b8bcc4'); }); }
const SPEAKERS_EXTRA = { ore: { name: '俺', bg: ['#04060c', '#1c2c5c'] }, kenji: { name: 'ケンジ', bg: ['#0c0404', '#5c1414'] } };
const PORTRAITS = { ore: p => withMouth('pmor', oreFace({ blink: p.blink, fear: true }), p, 24, 28), kenji: p => withMouth('pmkj2', kenjiFace({ blink: p.blink, fear: !['L4', 'L10'].includes(p.id) }), p, 24, 28) };
/* ---- places ---- */
// a night mountain road seen from the side, trees scrolling past; o.v speed, o.fog, o.day
function mountainRoad(c, t, o = {}) {
  const v = o.v || 0, day = !!o.day;
  if (day) VG(c, 0, 0, W, 150, ['#7ca8d0', '#a8c8e0', '#d8e4e0']); else nightSky(c, t, 150);
  for (let i = 0; i < 6; i++) { const x = ((i * 70 - t * v * 0.2) % 420 + 420) % 420 - 50; PF(c, [x - 60, 120, x, 60 + (i % 3) * 10, x + 60, 120], day ? '#5c7c5c' : '#141c20'); } // far ridges
  R(c, 0, 118, W, 32, day ? '#3c5c34' : '#0c1210');
  for (let i = 0; i < 14; i++) { const x = ((i * 31 - t * v) % 434 + 434) % 434 - 40, h = 34 + (i * 13 % 20); PF(c, [x - 9, 132, x, 132 - h, x + 9, 132], day ? '#2c4c2c' : '#0a100c'); R(c, x - 1, 128, 2, 6, day ? '#3c2c1c' : '#0a0a08'); }
  R(c, 0, 132, W, 18, day ? '#8c8474' : '#1c1c20'); if (!day) for (let i = 0; i < 6; i++) { const x = ((i * 60 - t * v) % 360 + 360) % 360 - 20; R(c, x, 140, 20, 1, '#3c3c40'); }
  if (o.fog) { c.save(); c.globalAlpha = 0.18; for (let i = 0; i < 4; i++) E(c, (i * 110 + t * 6) % 420 - 50, 118 + i * 3, 90, 10, '#c8ccd4'); c.restore(); }
}
// the students' small car (side view), o.lights: headlight cone, o.flip faces left
function car(c, x, y, t, o = {}) {
  const col = o.col || '#c8c4bc', dk = shadeCol(col, 0.75), dir = o.flip ? -1 : 1, bump = o.v ? (Math.floor(t * 10) % 2) : 0;
  if (o.lights) { c.save(); c.globalAlpha = 0.25; PF(c, [x + 30 * dir, y - 12, x + 150 * dir, y - 34, x + 150 * dir, y + 6], '#f8f0c8'); c.restore(); }
  c.save(); c.translate(x, y - bump); if (o.flip) c.scale(-1, 1);
  R(c, -32, -16, 64, 11, col); R(c, -32, -6, 64, 2, dk); PF(c, [-20, -16, -14, -27, 14, -27, 22, -16], dk); R(c, -14, -25, 13, 8, o.dark ? '#141820' : '#8cacc8'); R(c, 1, -25, 13, 8, o.dark ? '#141820' : '#8cacc8'); R(c, 28, -14, 4, 3, o.lights ? '#f8f0c8' : '#c8c0a8'); R(c, -32, -14, 3, 3, '#c83c3c');
  if (o.hands) for (let k = 0; k < o.hands; k++) handPrint(c, -12 + (k % 4) * 6, -24 + Math.floor(k / 4) * 4, 0.5);
  for (const wx of [-20, 20]) { E(c, wx, -4, 6, 6, '#141414'); E(c, wx, -4, 2.5, 2.5, '#a8a8b0'); }
  c.restore();
}
// a red hand print (s scale)
function handPrint(c, x, y, s = 1, col = '#a8141c') { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 4, 5, 6, col); for (let k = 0; k < 4; k++) R(c, -5 + k * 3, -6 - (k === 1 || k === 2 ? 2 : 0), 2, 8, col); R(c, 4, 2, 5, 2, col); c.restore(); }
// the old torii: weathered red, moss; o.s scale; o.sign: the rotting board beside it; o.skull: the skull-shaped stone at its foot
function torii(c, x, y, o = {}) {
  const s = o.s || 1, col = o.col || '#7c2c24', dk = '#4c1c18';
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -34, -76, 7, 76, col); R(c, 27, -76, 7, 76, col); R(c, -32, -76, 2, 76, '#9c4c3c');
  PF(c, [-48, -84, 48, -84, 52, -90, -52, -90], dk); R(c, -46, -84, 92, 4, col); R(c, -40, -70, 80, 5, col); R(c, -3, -80, 6, 10, dk);
  for (let k = 0; k < 6; k++) R(c, -34 + (k % 2) * 61, -10 - k * 9, 4, 3, '#3c4c2c'); // moss
  c.restore();
  if (o.skull) skullStone(c, x - 26 * s, y, s * 0.9, o.lit);
  if (o.sign) signBoard(c, x + 60 * s, y, s);
}
// the skull-shaped stone: round, two hollows like eyes; o.lit: a flashlight on it
function skullStone(c, x, y, s = 1, lit) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, -9, 11, 10, lit ? '#a8a49c' : '#5c5c58'); E(c, 0, -2, 7, 4, lit ? '#8c8880' : '#4c4c48'); E(c, -4, -11, 3, 3.5, '#0c0c0c'); E(c, 4, -11, 3, 3.5, '#0c0c0c'); PF(c, [-1, -6, 1, -6, 0, -3], '#1c1c1c'); for (let k = 0; k < 3; k++) R(c, -3 + k * 2, -1, 1, 2, '#1c1c1c'); c.restore(); }
// the rotting board with faded red letters
function signBoard(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -2, -40, 3, 40, '#3c2c1c'); R(c, -16, -58, 32, 26, '#5c4c3c'); R(c, -15, -57, 30, 24, '#6c5c48'); for (let k = 0; k < 4; k++) R(c, -12 + (k % 2) * 3, -53 + k * 5, 22 - k * 3, 2, DA('#a82c24', 0.7)); R(c, 10, -58, 6, 6, '#2c2418'); c.restore(); }
// the sign close-up: the warning, handwritten in faded red
function signClose(c, t, k = 1) {
  R(c, 0, 0, W, H, '#0c0c10'); glow(c, 160, 96, 120, 70, '#f8f0c8', 0.16);
  R(c, 70, 40, 180, 106, '#4c3c2c'); R(c, 74, 44, 172, 98, '#6c5c48'); for (let i = 0; i < 7; i++) L(c, 74, 56 + i * 12, 246, 54 + i * 12, '#5c4c3c');
  const rows = ['ここから先へ', '立ち入る者', '命の保証はない'], n = Math.ceil(3 * k);
  for (let i = 0; i < n; i++) { const s = textSpr(rows[i], 16, '#e8483c'); c.drawImage(s, 160 - s.width / 2 + (i - 1) * 3, 56 + i * 26); }
}
// a row of ruined houses; o.lit: how many windows are lit (0..8); o.faces: silhouettes in the lit windows; o.flash: torch beams
const WIN = [[34, 92], [62, 92], [104, 86], [128, 86], [172, 90], [196, 90], [240, 84], [268, 84]];
function village(c, t, o = {}) {
  nightSky(c, t, 150); R(c, 0, 124, W, 30, '#101410');
  const hs = [[20, 128, 64, 48], [94, 128, 56, 54], [160, 128, 52, 50], [228, 128, 60, 56]];
  hs.forEach(([x, y, w, h], i) => { const tilt = i % 2 ? 4 : -3; R(c, x, y - h + 14, w, h - 14, '#2c2824'); PF(c, [x - 6, y - h + 16, x + w / 2 + tilt, y - h - 4, x + w + 6, y - h + 16], '#1c1a18'); if (i === 1) PF(c, [x + 20, y - h - 1, x + 34, y - h + 10, x + 26, y - h + 16], '#06080a'); R(c, x + w / 2 - 6, y - 22, 12, 22, '#141210'); for (let k = 0; k < 3; k++) L(c, x + 4 + k * 7, y - 14, x + 8 + k * 7, y - 2, '#3c3c2c'); });
  const lit = o.lit || 0;
  WIN.forEach(([x, y], i) => { const on = i < lit; R(c, x, y, 12, 12, on ? '#f8d888' : '#0a0a0c'); if (on) { glow(c, x + 6, y + 6, 14, 12, '#f8c868', 0.25); if (o.faces) { E(c, x + 6, y + 5, 3, 3.5, '#1c1410'); R(c, x + 3, y + 8, 6, 4, '#1c1410'); } } else R(c, x + 2, y + 1, 4, 10, DA('#3c3c44', 0.4)); R(c, x + 5, y, 2, 12, on ? '#c8a858' : '#1c1a18'); });
}
// inside a ruined house: pillars, a fallen shoji, the dark stains; o.cal: the calendar on the floor (o.circle); o.beam x of the torch
function ruinIn(c, t, o = {}) {
  R(c, 0, 0, W, H, '#100e0c'); R(c, 0, 0, W, 130, '#1c1814'); for (let i = 0; i < 4; i++) R(c, 30 + i * 80, 0, 10, 130, '#2c241c');
  R(c, 0, 130, W, 60, '#1c1612'); for (let i = 0; i < 8; i++) R(c, 0, 132 + i * 3, W, 1, '#241c16');
  PF(c, [200, 128, 260, 96, 270, 104, 214, 132], '#3c3428'); for (let k = 0; k < 4; k++) L(c, 214 + k * 12, 124 - k * 6, 222 + k * 12, 128 - k * 6, '#2c241c');
  if (o.stains) for (let i = 0; i < 14; i++) { const x = 34 + (i % 4) * 80 + hash(i) * 8, y = 30 + hash(i * 3) * 90; E(c, x, y, 2 + hash(i * 5) * 3, 2 + hash(i * 7) * 3, '#0c0806'); }
  if (o.cal) calendar(c, 140, 140, o.circle);
  const bx = o.beam == null ? 160 : o.beam; c.save(); c.globalAlpha = 0.5; R(c, 0, 0, W, H, '#000000'); c.restore(); glow(c, bx, 80, 46, 38, '#f8f0c8', 0.22); glow(c, bx, 80, 26, 22, '#f8f0c8', 0.18);
}
// a yellowed calendar (Shōwa), one day circled in red
function calendar(c, x, y, circle) { R(c, x - 22, y - 18, 44, 30, '#c8b890'); R(c, x - 22, y - 18, 44, 6, '#a89870'); for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) R(c, x - 19 + k * 6, y - 9 + r * 5, 3, 2, '#7c6c4c'); if (circle) { c.strokeStyle = '#c81818'; c.lineWidth = 1; c.beginPath(); c.ellipse(x - 1 + 6 * 2, y - 8 + 5 * 2, 3.5, 3, 0, 0, TAU); c.stroke(); } }
// the big calendar page (close-up)
function calendarClose(c, t, o = {}) { R(c, 0, 0, W, H, o.wall || '#1c1814'); R(c, 80, 24, 160, 120, o.new ? '#f4f0e8' : '#c8b890'); R(c, 80, 24, 160, 22, o.new ? '#3c5c8c' : '#8c4c3c'); TX(c, o.title || '昭和', 92, 28, '#f4f0e8', 16, null); for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const d = r * 7 + k + 1; if (d > 31) continue; TX(c, String(d), 88 + k * 21, 52 + r * 18, k === 0 ? '#a82c24' : '#3c3428', 12, null); } const [cx, cy] = [88 + 4 * 21 + 6, 52 + 2 * 18 + 6]; if (o.circle) { const k = sg(t, o.circle, o.circle + 0.6); c.strokeStyle = '#c81818'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, 10, 8, 0, -Math.PI / 2, -Math.PI / 2 + TAU * k); c.stroke(); } }
// the view from the driver's seat (dark), the side window on the right: o.hands count, o.inside (the prints are on the inside)
function carInside(c, t, o = {}) {
  R(c, 0, 0, W, H, '#08080c'); R(c, 20, 30, 280, 100, '#0c1014'); nightSky(c, t, 130); dim(c, 0.6, '#04060a'); // the outside dark
  R(c, 0, 0, W, 28, '#14141a'); R(c, 0, 128, W, 62, '#16161c'); R(c, 0, 0, 22, H, '#14141a'); R(c, 298, 0, 22, H, '#14141a'); R(c, 150, 28, 10, 100, '#14141a');
  R(c, 22, 122, 276, 8, '#2c2c36'); R(c, 22, 122, 276, 1, '#4c4c58'); // dashboard edge
  E(c, 80, 152, 48, 22, '#4c4c5c'); E(c, 80, 152, 42, 17, '#16161c'); R(c, 76, 150, 8, 22, '#3c3c48'); // wheel
  for (const gx of [62, 98]) { E(c, gx, 124, 13, 11, '#24242c'); E(c, gx, 124, 11, 9, '#102018'); glow(c, gx, 124, 18, 14, '#58c888', 0.3); for (let k = 0; k < 5; k++) { const a = Math.PI * (0.8 + k * 0.35); R(c, Math.round(gx + Math.cos(a) * 8), Math.round(124 + Math.sin(a) * 7), 1, 1, '#78d8a0'); } L(c, gx, 124, gx - 6, 128, '#e86848'); } // gauges, needles at zero
  const n = o.hands || 0; for (let k = 0; k < n; k++) { const hx = 180 + (k * 37 % 100), hy = 50 + (k * 23 % 60); handPrint(c, hx, hy, 1.1 + (k % 3) * 0.15, o.inside ? '#c81c24' : '#a8141c'); }
  if (o.lights) { c.save(); c.globalAlpha = 0.18; PF(c, [40, 128, 130, 60, 150, 60, 150, 128], '#f8f0c8'); c.restore(); }
}
// a phone screen: o.mode 'map' (no signal, the road disappears), 'photo' (o.faces count, o.front Kenji's face), 'msg' (a message)
function phone(c, t, o = {}) {
  R(c, 0, 0, W, H, o.bg || '#06060a'); glow(c, 160, 90, 110, 80, '#5c6c9c', 0.25); R(c, 104, 8, 112, 140, '#1c1c24'); R(c, 108, 16, 104, 124, '#000000');
  c.save(); c.beginPath(); c.rect(108, 16, 104, 124); c.clip();
  if (o.mode === 'map') { R(c, 108, 16, 104, 124, '#d8d4c8'); const k = o.fade || 0; c.save(); c.globalAlpha = 1 - k; L(c, 120, 140, 150, 90, '#f8f8f8', 4); L(c, 150, 90, 190, 50, '#f8f8f8', 4); c.restore(); E(c, 160, 90, 4, 4, '#3c7cc8'); TX(c, '圏外', 176, 18, '#c81818', 12, null); }
  else if (o.mode === 'photo') { R(c, 108, 16, 104, 124, '#0a0a0e'); c.save(); c.globalAlpha = 0.35; E(c, 160, 110, 50, 30, '#f8f8f0'); c.restore(); torii(c, 160, 128, { s: 0.7, col: '#8c4c40' }); skullStone(c, 142, 128, 0.6, true); const nf = o.faces || 0; for (let i = 0; i < nf; i++) { const fx = 128 + (i % 9) * 8, fy = 90 + Math.floor(i / 9) * 7; E(c, fx, fy, 2.5, 3, '#d8dce4'); R(c, fx - 1, fy - 1, 1, 1, '#000'); R(c, fx + 1, fy - 1, 1, 1, '#000'); } if (o.front) { E(c, 160, 104, 4, 5, '#e8ecf0'); R(c, 158, 103, 1, 1, '#000'); R(c, 161, 103, 1, 1, '#000'); for (let k = 0; k < 4; k++) E(c, 157 + k * 2, 99, 1.5, 1.5, '#2c2420'); } }
  else if (o.mode === 'msg') { R(c, 108, 16, 104, 124, '#e8ecf0'); R(c, 108, 16, 104, 14, '#5c7c9c'); TX(c, 'ユイ', 114, 17, '#ffffff', 12, null); const n = o.n || 1; for (let i = 0; i < n; i++) { R(c, 114, 40 + i * 26, 72, 18, '#ffffff'); R(c, 114, 40 + i * 26, 72, 1, '#c8ccd4'); for (let k = 0; k < 2; k++) R(c, 118, 44 + i * 26 + k * 6, 50 - k * 16, 2, '#8c8c98'); } }
  c.restore(); R(c, 150, 142, 20, 3, '#3c3c44');
}
// a small car radio, the static
function radio(c, t, k) { R(c, 0, 0, W, H, '#0c0c10'); R(c, 70, 50, 180, 70, '#1c1c24'); R(c, 80, 60, 110, 24, k ? '#2c3c2c' : '#4c8c4c'); TX(c, k ? '— — . —' : 'FM 82.5', 90, 64, k ? '#6c8c6c' : '#c8f8c8', 16, null); for (let i = 0; i < 2; i++) E(c, 220, 72 + i * 30, 10, 10, '#3c3c48'); if (k) for (let i = 0; i < 40; i++) R(c, 80 + hash(i * 3 + Math.floor(t * 20)) * 108, 62 + hash(i * 7 + Math.floor(t * 20)) * 20, 2, 1, '#8cac8c'); else for (let i = 0; i < 3; i++) TX(c, '♪', 200 + i * 12, 28 - ((t * 10 + i * 6) % 18), '#c8c8d8', 12, null); }
// the little town at the foot of the mountain (dawn or night)
function town(c, t, o = {}) { if (o.dawn) VG(c, 0, 0, W, 150, ['#3c4c6c', '#8c7c8c', '#e8b88c']); else nightSky(c, t, 150); PF(c, [0, 110, 70, 60, 140, 90, 210, 50, 320, 100, 320, 150, 0, 150], o.dawn ? '#3c4c44' : '#0c1210'); for (let i = 0; i < 10; i++) { const x = 20 + i * 30, h = 14 + (i * 7 % 12); R(c, x, 140 - h, 22, h, o.dawn ? '#4c4c54' : '#14141c'); if (!o.dawn) for (let k = 0; k < 2; k++) R(c, x + 4 + k * 9, 140 - h + 4, 4, 4, (i + k) % 3 ? '#f8d888' : '#2c2c34'); } R(c, 0, 140, W, 10, o.dawn ? '#5c5c5c' : '#1c1c20'); }
// a small, simple map of northern Honshu with a blank spot
function mapAomori(c, t, o = {}) { R(c, 0, 0, W, H, '#1c1814'); R(c, 40, 22, 240, 124, '#d8c8a0'); R(c, 40, 22, 240, 2, '#a8946c'); PF(c, [120, 140, 112, 100, 120, 70, 108, 52, 132, 36, 150, 44, 170, 30, 196, 40, 186, 58, 200, 70, 190, 100, 180, 140], '#b8a478'); PF(c, [132, 36, 140, 30, 150, 36, 150, 44], '#b8a478'); for (let i = 0; i < 7; i++) { const x = 140 + (i % 4) * 10, y = 62 + Math.floor(i / 4) * 12; PF(c, [x - 6, y + 6, x, y - 4, x + 6, y + 6], '#8c7c5c'); } TX(c, '青森県', 238, 128, '#5c4c3c', 12, null); if (o.blank) { const p = 0.6 + 0.4 * Math.sin(t * 3); c.save(); c.globalAlpha = p; c.strokeStyle = '#c81818'; c.setLineDash([2, 2]); c.beginPath(); c.ellipse(156, 74, 16, 12, 0, 0, TAU); c.stroke(); c.restore(); TX(c, '？', 150, 66, '#c81818', 16, null); } }
// breath / cold air wisps
function coldAir(c, t, x, y, k = 1) { c.save(); for (let i = 0; i < 6; i++) { const u = fr(t * 0.4 + i / 6); c.globalAlpha = 0.25 * (1 - u) * k; E(c, x + Math.sin(i * 2 + t) * 20 + u * 40 - 20, y - u * 30, 10 + u * 12, 3 + u * 3, '#c8d4e8'); } c.restore(); }
