/* ================= 記録 #047 ホテルニュージャパン火災: helpers, places, props, cast ================= */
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


/* ---- the hotel at night, front view: ten floors, rows of windows, the roof sign. o: { fire (0..1: 9-10F burning), smoke, trucks, sheet (a knotted sheet from a 9F window), people (figures at 9F windows), ruin (dark, empty), lit } ---- */
const HX = 70, HW = 180, HB = 150, FH = 8; // left, width, ground line, floor height
const floorY = f => HB - f * FH; // top of floor f (1..10)
function hotelExt(c, t, o = {}) {
  c.drawImage(cached('hxSky', () => { const [cv, x] = mk(W, H); VG(x, 0, 0, W, 170, ['#04060e', '#0a1022', '#141a30']); for (let i = 0; i < 40; i++) { x.globalAlpha = hash(i * 3) * 0.5 + 0.2; P(x, hash(i) * W, hash(i + 7) * 90, '#e8e8f8'); } x.globalAlpha = 1;
    for (let i = 0; i < 9; i++) { const bx = i * 40 - 10, bh = 30 + (i * 13) % 40; R(x, bx, HB - bh, 34, bh, '#0c1018'); } R(x, 0, 150, W, H - 150, '#1c1c20'); R(x, 0, 150, W, 2, '#3c3c40'); return cv; }), 0, 0);
  const ruin = o.ruin;
  R(c, HX, floorY(10) - 4, HW, HB - floorY(10) + 4, ruin ? '#2c2a28' : '#8c8478'); R(c, HX, floorY(10) - 6, HW, 3, ruin ? '#3c3834' : '#a89c8c');
  R(c, HX + 70, floorY(10) - 18, 40, 13, ruin ? '#24221e' : '#5c564c'); if (!ruin) TX(c, 'HNJ', HX + 77, floorY(10) - 19, '#f8d060', 16, null);
  for (let f = 1; f <= 10; f++) for (let i = 0; i < 12; i++) {
    const wx = HX + 6 + i * 14.5, wy = floorY(f) + 2; let col = ruin ? '#141210' : (hash(f * 31 + i) < 0.25 && o.lit !== false ? '#e8c870' : '#2c3444');
    if (o.fire && f >= 9) { const k = o.fire * (0.6 + 0.4 * hash(f * 7 + i)); if (k > 0.35) col = (Math.sin(t * 9 + i * 1.7 + f) > -0.2) ? '#f8a030' : '#f86020'; }
    R(c, wx, wy, 9, 5, col);
  }
  if (o.fire) { for (let i = 0; i < 12; i++) { const fx = HX + 10 + i * 14.5; if (hash(i * 3) < o.fire * 0.8) { c.save(); c.globalAlpha = 0.5; PF(c, [fx - 4, floorY(9) + 2, fx + 2, floorY(9) - 10 - 6 * Math.sin(t * 7 + i), fx + 8, floorY(9) + 2], '#f8c040'); c.restore(); } } glow(c, HX + HW / 2, floorY(10) + 6, 130, 30, '#f86020', 0.25 * o.fire); }
  if (o.smoke) for (let i = 0; i < 10; i++) { const u = (t * 0.08 + i / 10) % 1; c.save(); c.globalAlpha = 0.45 * (1 - u) * o.smoke; E(c, HX + 40 + i * 12 + u * 40, floorY(10) - 10 - u * 60, 14 + u * 20, 8 + u * 10, '#3c3c44'); c.restore(); }
  if (o.sheet) { const sx = HX + 6 + 4 * 14.5 + 4; R(c, sx, floorY(9) + 9, 2, 26, '#e8e8e0'); for (let k = 0; k < 3; k++) R(c, sx - 1, floorY(9) + 14 + k * 8, 4, 2, '#d8d8d0'); }
  if (o.people) for (const i of [2, 5, 8, 10]) { const wx = HX + 6 + i * 14.5; R(c, wx + 3, floorY(9) + 3, 3, 4, '#1c1410'); E(c, wx + 4.5, floorY(9) + 3, 1.6, 1.6, '#1c1410'); }
  if (o.trucks) { for (const [x, lad] of [[30, 1], [262, 1], [140, 0]]) { R(c, x, HB - 10, 40, 10, '#c82828'); R(c, x + 30, HB - 16, 10, 6, '#c82828'); E(c, x + 8, HB, 3, 3, '#141414'); E(c, x + 32, HB, 3, 3, '#141414'); if (Math.sin(t * 8 + x) > 0) R(c, x + 33, HB - 18, 4, 2, '#f84040'); if (lad) { c.save(); c.strokeStyle = '#c8c8c8'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 20, HB - 12); c.lineTo(x < 150 ? HX + 4 : HX + HW - 4, floorY(9) + 8); c.stroke(); c.restore(); } } }
}

/* ---- the Y-shaped floor plan (top view): three wings at 120 degrees around a central hall, rooms along both sides of each corridor.
   o: { mark938, smoke (0..1 spread from 938), dead (mark dead ends), lift (show lift hall), fire } ---- */
const YC = [160, 100], YA = [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6]; // wing directions: up, lower-right, lower-left
const R938 = [YC[0] + Math.cos(Math.PI / 6) * 52 + 6, YC[1] + Math.sin(Math.PI / 6) * 52 - 8];
function floorPlan(c, t, o = {}) {
  bgF(c, '#0c1420', t);
  for (const a of YA) { c.save(); c.translate(YC[0], YC[1]); c.rotate(a); R(c, 0, -14, 84, 28, '#2c3c54'); for (let k = 0; k < 6; k++) { R(c, 10 + k * 12, -13, 10, 9, '#3c5474'); R(c, 10 + k * 12, 4, 10, 9, '#3c5474'); } R(c, 0, -4, 84, 8, '#c8c0a8'); c.restore(); }
  E(c, YC[0], YC[1], 12, 12, '#c8c0a8'); if (o.lift) { R(c, YC[0] - 4, YC[1] - 4, 8, 8, '#f8e060'); }
  if (o.dead) for (const a of YA) { const ex = YC[0] + Math.cos(a) * 84, ey = YC[1] + Math.sin(a) * 84; c.save(); c.strokeStyle = '#f86040'; c.lineWidth = 2; c.beginPath(); c.moveTo(ex - 4, ey - 4); c.lineTo(ex + 4, ey + 4); c.moveTo(ex + 4, ey - 4); c.lineTo(ex - 4, ey + 4); c.stroke(); c.restore(); }
  if (o.mark938) { c.save(); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.globalAlpha = 0.7 + 0.3 * Math.sin(t * 5); c.strokeRect(R938[0] - 6, R938[1] - 5, 12, 10); c.restore(); }
  if (o.fire) glow(c, R938[0], R938[1], 14, 12, '#f86020', 0.6);
  if (o.smoke) { const k = o.smoke; for (let i = 0; i < 40; i++) { const a = YA[i % 3], r = hash(i) * 84 * Math.min(1, k * (i % 3 === 1 ? 1.4 : 0.9)), d = (hash(i + 9) - 0.5) * 20; const px = YC[0] + Math.cos(a) * r - Math.sin(a) * d, py = YC[1] + Math.sin(a) * r + Math.cos(a) * d; c.save(); c.globalAlpha = 0.35; E(c, px, py, 6, 5, '#8c8c94'); c.restore(); } }
}

/* ---- a hotel corridor, side view: carpet, doors with numbers, ceiling; a smoke layer under the ceiling (o.smoke 0..1); o.fire glow from a door (x); o.lift (lift doors at left) ---- */
function corridor(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 0, W, 34, '#5c5448'); R(c, 0, 150, W, 90, '#6c2c24'); for (let x = 0; x < W; x += 16) R(c, x, 152, 8, 1, '#7c3c30');
  for (let i = 0; i < 5; i++) { const dx = 30 + i * 64; R(c, dx, 78, 30, 72, '#6c4c30'); R(c, dx + 2, 80, 26, 68, '#7c5c3c'); E(c, dx + 24, 116, 2, 2, '#c8a848'); if (i < 3) { R(c, dx + 2, 104, 26, 16, '#2c2418'); TX(c, String(934 + i * 2), dx + 3, 103, '#e8d8b0', 16, null); } }
  if (o.lift) { R(c, 0, 72, 22, 78, '#8c8c8c'); L(c, 11, 72, 11, 150, '#5c5c5c'); }
  for (let x = 20; x < W; x += 80) { R(c, x, 34, 14, 3, '#e8e0c0'); }
  if (o.fireX != null) { glow(c, o.fireX + 15, 114, 30, 40, '#f86020', 0.5 + 0.2 * Math.sin(t * 9)); }
  if (o.smoke) { const k = o.smoke; c.save(); c.globalAlpha = 0.75; for (let i = 0; i < 14; i++) { const u = (t * 0.06 + i / 14) % 1; E(c, u * (W + 60) - 30, 34 + 8 * k + Math.sin(i) * 4, 30, 6 + 22 * k, i % 2 ? '#6c6c70' : '#5c5c64'); } R(c, 0, 34, W, 30 * k, '#5c5c64'); c.restore(); }
}
/* ---- inside room 938: the bed on fire (o.fire 0..1), an open door at left, an extinguisher spray (o.spray) ---- */
function room938(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c3024'); R(c, 0, 150, W, 90, '#5c3c2c'); R(c, 220, 50, 60, 40, '#1c2434'); R(c, 220, 50, 60, 2, '#8c7c64');
  R(c, 120, 120, 120, 30, '#e8e4d8'); R(c, 120, 110, 26, 14, '#f0ece4'); R(c, 116, 104, 6, 46, '#6c4c30');
  R(c, 0, 60, 40, 90, '#6c4c30'); R(c, 40, 60, 6, 90, '#1c1410');
  const f = o.fire || 0; if (f > 0) { for (let i = 0; i < 10; i++) { const fx = 128 + i * 11, h = (20 + 60 * f) * (0.6 + 0.4 * Math.sin(t * 9 + i * 1.3)); PF(c, [fx - 6, 122, fx, 122 - h, fx + 6, 122], i % 2 ? '#f8a030' : '#f86020'); } glow(c, 180, 100, 120, 70, '#f86020', 0.35 * f); if (f > 0.6) { c.save(); c.globalAlpha = 0.6; R(c, 0, 0, W, 30 + 20 * f, '#2c2c30'); c.restore(); } }
  if (o.spray) { c.save(); c.globalAlpha = 0.7; for (let i = 0; i < 14; i++) { const u = (t * 2 + i / 14) % 1; E(c, lerp(70, 170, u), lerp(110, 126, u) + Math.sin(i) * 4, 4 + u * 8, 3 + u * 5, '#f0f0f0'); } c.restore(); R(c, 56, 112, 10, 18, '#d82020'); }
}
/* ---- a hose cabinet on the corridor wall: the hose leaps (o.drop 0..1: the hose writhing on the floor, water spraying) ---- */
function hoseCab(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 150, W, 90, '#6c2c24'); R(c, 120, 50, 80, 70, '#b82020'); R(c, 124, 54, 72, 62, '#c83030');
  E(c, 160, 96, 16, 12, '#8c1c1c'); E(c, 160, 96, 10, 7, '#5c1010');
  if (o.drop) { c.save(); c.strokeStyle = '#d8d0b0'; c.lineWidth = 4; c.beginPath(); c.moveTo(160, 108); for (let k = 0; k <= 10; k++) { const u = k / 10; c.lineTo(160 + (u * 90) * Math.cos(t * 4 + u * 5) * 0.9, 108 + u * 40 + Math.sin(t * 6 + u * 8) * 10 * u); } c.stroke(); c.restore(); for (let i = 0; i < 12; i++) { const u = (t * 2 + i / 12) % 1; c.save(); c.globalAlpha = 0.6 * (1 - u); E(c, 220 + Math.sin(t * 5) * 30 + u * 40, 140 - u * 40, 3, 3, '#a8d0f0'); c.restore(); } }
}
/* ---- the front desk at night: counter, key rack, a phone; o.ring (the phone lifted) ---- */
function frontDesk(c, t, o = {}) {
  bgF(c, '#2c2418', t); R(c, 0, 150, W, 90, '#3c3024'); R(c, 40, 40, 240, 50, '#4c3c28'); for (let i = 0; i < 24; i++) R(c, 50 + (i % 12) * 19, 46 + Math.floor(i / 12) * 20, 12, 14, '#5c4c34'); for (let i = 0; i < 24; i++) R(c, 54 + (i % 12) * 19, 50 + Math.floor(i / 12) * 20, 3, 6, '#c8a848');
  R(c, 20, 120, 280, 34, '#6c5038'); R(c, 20, 118, 280, 4, '#8c6c48'); R(c, 200, 110, 20, 9, '#1c1c1c'); if (o.ring) R(c, 204, 100, 12, 5, '#1c1c1c');
}
/* ---- the guard room: a panel of alarm lamps (all dark), a phone, a manual bell switch with a question mark (o.q) ---- */
function guardRoom(c, t, o = {}) {
  bgF(c, '#1c2024', t); R(c, 0, 150, W, 90, '#24282c'); R(c, 40, 40, 160, 80, '#3c444c'); for (let i = 0; i < 24; i++) { R(c, 50 + (i % 8) * 18, 50 + Math.floor(i / 8) * 18, 10, 8, '#1c2024'); E(c, 55 + (i % 8) * 18, 54 + Math.floor(i / 8) * 18, 2, 2, '#3c2c2c'); }
  R(c, 220, 60, 50, 50, '#c8c0a8'); E(c, 245, 85, 14, 14, '#b82020'); E(c, 245, 85, 8, 8, '#d83030'); TX(c, '非常ベル', 214, 40, '#f8e8b0', 16, '#000000');
  R(c, 60, 124, 30, 10, '#141414'); if (o.q) TX(c, '？', 270, 70, '#f8e060', 32, '#000000');
}
/* ---- a broken PA amplifier: a rack with a dead meter and a loose cable ---- */
function paRack(c, t) {
  bgF(c, '#1c1c20', t); R(c, 100, 40, 120, 110, '#2c2c30'); for (let k = 0; k < 4; k++) { R(c, 106, 46 + k * 26, 108, 22, '#3c3c40'); E(c, 124, 57 + k * 26, 6, 6, '#141414'); R(c, 140, 52 + k * 26, 60, 10, '#1c2c1c'); }
  L(c, 200, 140, 240, 160, '#c8a030'); L(c, 240, 160, 260, 150, '#c8a030'); if (Math.sin(t * 7) > 0.6) { P(c, 241, 159, '#f8f8a0'); P(c, 243, 158, '#f8f8a0'); }
}
/* ---- a ceiling sprinkler head with its pipe cut short (o.gap: the missing pipe outlined) ---- */
function sprinkler(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 0, W, 60, '#d8d0c0'); R(c, 0, 60, W, 3, '#a8a090');
  R(c, 150, 60, 20, 6, '#c8c8c8'); R(c, 156, 66, 8, 10, '#d8d8d8'); PF(c, [148, 78, 172, 78, 164, 74, 156, 74], '#e8e8e8'); E(c, 160, 79, 3, 2, '#d82020');
  R(c, 154, 20, 12, 40, '#8c8c8c'); if (o.gap) { c.save(); c.setLineDash([3, 3]); c.strokeStyle = '#f86040'; c.lineWidth = 2; c.strokeRect(150, 0, 20, 20); c.restore(); }
  R(c, 154, 34, 12, 3, '#5c5c5c');
}
/* ---- a fire door held open by the corridor carpet ---- */
function fireDoor(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 0, W, 34, '#5c5448'); R(c, 0, 150, W, 90, '#6c2c24'); for (let x = 0; x < W; x += 16) R(c, x, 152, 8, 1, '#7c3c30');
  R(c, 110, 50, 90, 100, '#5c5c60'); R(c, 116, 56, 78, 94, '#1c1a18'); // the door frame and the dark opening
  PF(c, [194, 56, 250, 66, 250, 148, 194, 150], '#9c9ca0'); PF(c, [200, 62, 244, 70, 244, 142, 200, 144], '#acacb0'); R(c, 214, 96, 10, 14, '#c8d8e0'); E(c, 238, 104, 2, 2, '#3c3c3c'); // the open steel door
  PF(c, [120, 152, 270, 152, 276, 160, 114, 160], '#a83c30'); for (let k = 0; k < 3; k++) E(c, 214 + k * 10, 149, 6, 4, '#b84c3c'); // the carpet bunched under the door
  c.save(); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.strokeRect(200, 138, 44, 18); c.restore();
}
/* ---- the fire inspector hands over a paper (o.order: an order sheet) across a desk to the hotel ---- */
function inspection(c, t, o = {}) {
  bgF(c, '#2c2820', t); R(c, 0, 140, W, 100, '#3c3020'); R(c, 60, 110, 200, 30, '#5c4430'); R(c, 60, 108, 200, 4, '#7c5c40');
  person(c, FIRE_INS, 70, 150, { f: -1, s: 1 }); person(c, CLERK, 262, 150, { f: -1, s: 1, flip: true });
  if (o.paper) { const k = sg(t, 0, 1); R(c, lerp(110, 160, k), 96, 26, 16, '#f0ece0'); for (let i = 0; i < 3; i++) R(c, lerp(110, 160, k) + 3, 100 + i * 4, 18, 1, '#5c5c5c'); if (o.order) E(c, lerp(110, 160, k) + 20, 108, 3, 3, '#c83c2c'); }
}
/* ---- the roof: firefighters in orange pulling a guest up by hand over the parapet ---- */
function roofRescue(c, t) {
  VG(c, 0, 0, W, 150, ['#1c0c0c', '#3c1c14', '#6c2c1c']); for (let i = 0; i < 8; i++) { const u = (t * 0.1 + i / 8) % 1; c.save(); c.globalAlpha = 0.4 * (1 - u); E(c, 40 + i * 34, 140 - u * 100, 20, 10, '#2c2c30'); c.restore(); }
  R(c, 0, 128, W, 112, '#4c4844'); R(c, 0, 124, W, 6, '#6c6864'); glow(c, 160, 160, 160, 30, '#f86020', 0.3);
  const k = (Math.sin(t * 1.2) + 1) / 2; person(c, FIREMAN, 130, 128, { f: -1, s: 1, arm: 'up' }); person(c, FIREMAN, 170, 128, { f: -1, s: 1, arm: 'up', flip: true }); person(c, GUEST, 150, 160 - k * 18, { f: -1, s: 0.9, arm: 'up' });
  R(c, 0, 130, W, 2, '#2c2c2c');
}
/* ---- the owner in a bow tie with a loudhailer before the burnt building (small figure) ---- */
function owner(c, t, x, y, s = 1, o = {}) { person(c, OWNER, x, y, { f: -1, s, flip: o.flip }); R(c, x - 3 * s, y - 31 * s, 6 * s, 2 * s, '#c82020'); if (o.horn) { PF(c, [x + 6 * s, y - 34 * s, x + 18 * s, y - 40 * s, x + 18 * s, y - 28 * s], '#e8e8e8'); } }
function courtRoom(c, t) {
  bgF(c, '#2c241c', t); R(c, 0, 120, W, 120, '#1c160e'); R(c, 60, 66, 200, 54, '#5c3c24'); R(c, 60, 66, 200, 4, '#7c5434'); R(c, 150, 40, 20, 20, '#c8a048'); E(c, 160, 50, 6, 6, '#8c6c2c');
  for (let i = 0; i < 3; i++) person(c, JUDGE, 110 + i * 50, 126, { f: -1, s: 0.8 });
  R(c, 60, 104, 200, 16, '#4c301c');
}
/* ---- a Diet committee room: a speaker at a microphone ---- */
function dietRoom(c, t) { bgF(c, '#2c2418', t); R(c, 0, 130, W, 110, '#3c2c1c'); for (let i = 0; i < 9; i++) R(c, 20 + i * 34, 60, 28, 40, '#4c3c28'); R(c, 130, 112, 60, 24, '#6c4c30'); L(c, 160, 112, 160, 98, '#8c8c8c'); E(c, 160, 96, 3, 3, '#2c2c2c'); owner(c, t, 160, 140, 1); }
/* ---- Zojoji: the temple gate roof, a stone base and the Kannon statue ---- */
function kannon(c, t) {
  VG(c, 0, 0, W, 150, ['#7ca0c8', '#c8d8e0']); R(c, 0, 150, W, 90, '#8c8478'); PF(c, [0, 96, 60, 80, 120, 96], '#3c2c24'); R(c, 10, 96, 100, 54, '#8c2c20'); R(c, 50, 116, 20, 34, '#4c1c14');
  const x = 180; R(c, x - 26, 128, 52, 22, '#a8a49c'); R(c, x - 20, 122, 40, 8, '#b8b4ac');
  E(c, x, 70, 16, 16, '#d8c878'); E(c, x, 70, 13, 13, '#c8d8e0'); // the halo
  PF(c, [x - 7, 82, x + 7, 82, x + 12, 120, x - 12, 120], '#9c9484'); PF(c, [x - 4, 84, x + 4, 84, x + 2, 118, x - 2, 118], '#aca494'); L(c, x - 5, 92, x - 1, 100, '#7c7464'); L(c, x + 5, 92, x + 1, 100, '#7c7464');
  E(c, x, 74, 6, 7, '#aca494'); E(c, x, 68, 4, 3, '#9c9484');
  for (let i = 0; i < 3; i++) E(c, x - 20 + i * 20, 150, 4, 3, '#f8e060');
}
/* ---- the site today: a tall glass tower ---- */
function tower(c, t) {
  VG(c, 0, 0, W, 170, ['#5c8cc8', '#a8c8e0']); R(c, 0, 168, W, 72, '#5c5c58'); R(c, 120, 20, 80, 148, '#6c8cac'); for (let i = 0; i < 14; i++) R(c, 124, 26 + i * 10, 72, 1, '#9cb8d0'); for (let i = 0; i < 6; i++) R(c, 132 + i * 11, 22, 1, 146, '#8cacc8');
  R(c, 40, 120, 60, 48, '#8c8c88'); R(c, 220, 110, 70, 58, '#7c7c78');
}
/* ---- Osaka 1972 (a reference): a department store with smoke, labelled ---- */
function sennichi(c, t) { bgF(c, '#0c0c14', t); R(c, 100, 60, 120, 110, '#5c5448'); for (let f = 0; f < 7; f++) for (let i = 0; i < 8; i++) R(c, 106 + i * 14, 66 + f * 14, 8, 7, f < 3 ? '#f86020' : '#2c2c30'); for (let i = 0; i < 6; i++) { const u = (t * 0.1 + i / 6) % 1; c.save(); c.globalAlpha = 0.5 * (1 - u); E(c, 140 + i * 8, 60 - u * 50, 20, 10, '#3c3c40'); c.restore(); } R(c, 0, 170, W, 70, '#141418'); }

/* ---- cast (1982) ---- */
const CLERK = { id: 'cl', top: 'jacket', coat: '#2c2c3c', shirt: '#e8e4d8', tie: '#8c1c1c', pants: '#2c2c3c', shoes: '#0c0c0c', skin: '#e0c0a0', hair: '#1c1814', hairStyle: 'short' };
const GUARD = { id: 'gd', top: 'uniform', coat: '#3c4c64', pants: '#3c4c64', shoes: '#0c0c0c', skin: '#dcb898', hair: '#2c241c', hat: 'police', hatCol: '#2c3c54' };
const FIREMAN = { id: 'fm', top: 'uniform', coat: '#e86c1c', pants: '#e86c1c', shoes: '#1c1c1c', skin: '#dcb898', hair: '#1c1814', hat: 'helmet' };
const FIRE_INS = { id: 'fi', top: 'uniform', coat: '#2c3c5c', pants: '#2c3c5c', shoes: '#0c0c0c', skin: '#dcb898', hair: '#2c241c', hat: 'cap', hatCol: '#2c3c5c' };
const GUEST = { id: 'gu', top: 'shirt', coat: '#e8e4dc', pants: '#5c5c6c', shoes: '#3c3c3c', skin: '#e8c8a8', hair: '#6c4c2c', hairStyle: 'short' };
const OWNER = { id: 'ow', top: 'jacket', coat: '#1c1c24', shirt: '#f0ece4', pants: '#1c1c24', shoes: '#0c0c0c', skin: '#dcb898', hair: '#5c5c5c', hairStyle: 'short' };
const JUDGE = { id: 'jd', top: 'jacket', coat: '#141414', shirt: '#e8e4d8', tie: '#141414', pants: '#141414', shoes: '#0c0c0c', skin: '#dcb898', hair: '#3c3c3c', hairStyle: 'short' };
const FACE = {};
const PORTRAITS = {};
// a taxi at a phone box on the street at night (the first 119 call)
function phoneBox(c, t) {
  bgF(c, '#0a0c16', t); R(c, 0, 160, W, 80, '#1c1c20'); R(c, 0, 158, W, 3, '#3c3c40');
  R(c, 50, 130, 70, 22, '#e8c020'); R(c, 64, 118, 40, 14, '#e8c020'); R(c, 68, 121, 14, 9, '#3c4c6c'); R(c, 86, 121, 14, 9, '#3c4c6c'); E(c, 62, 152, 6, 6, '#141414'); E(c, 108, 152, 6, 6, '#141414'); R(c, 78, 114, 12, 4, '#f8f0c0');
  R(c, 146, 80, 40, 80, '#c82828'); R(c, 150, 84, 32, 66, '#f0e8c8'); R(c, 160, 100, 12, 18, '#3c3c3c'); glow(c, 166, 110, 30, 40, '#f8f0c0', 0.25);
  person(c, CLERK_D, 166, 160, { f: -1, s: 1, arm: 'reach' });
  glow(c, 290, 40, 60, 40, '#f86020', 0.3 + 0.1 * Math.sin(t * 5));
}
const CLERK_D = { id: 'td', top: 'jacket', coat: '#4c4c3c', shirt: '#e8e4d8', pants: '#3c3c34', shoes: '#141414', skin: '#dcb898', hair: '#1c1814', hairStyle: 'short' };
