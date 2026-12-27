/* ================= 記録 #048 北陸トンネル火災事故: helpers, places, props, cast ================= */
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


/* ---- people walking along the rails in the dark: small figures, pale faces and shirts catching what light there is ---- */
function walkers(c, t, n, y, x0, x1, o = {}) {
  for (let i = 0; i < n; i++) {
    const sp = 6 + hash(i) * 5, x = x1 - ((t * sp + hash(i + 7) * (x1 - x0)) % (x1 - x0)), bob = Math.round(Math.abs(Math.sin(t * 6 + i)));
    const coat = ['#2c2c34', '#3c3428', '#4c3c3c', '#2c3440', '#5c4c3c'][i % 5], h = i % 4 === 3 ? 11 : 13;
    R(c, x - 2, y - h - bob, 5, h - 4, coat); E(c, x, y - h - 2 - bob, 2, 2, '#c8a88c'); R(c, x - 2, y - h - 4 - bob, 5, 2, '#1c1814');
    const lg = Math.sin(t * 6 + i) > 0; R(c, x - 2 + (lg ? 1 : 0), y - 4, 2, 4, '#1c1c20'); R(c, x + 1 - (lg ? 1 : 0), y - 4, 2, 4, '#1c1c20');
    if (o.shirt && i % 3 === 0) R(c, x - 1, y - h + 1 - bob, 3, 3, '#c8c4b8');
  }
}


function courtRoom(c, t, o = {}) {
  bgF(c, '#2c241c', t); R(c, 0, 120, W, 120, '#1c160e'); R(c, 60, 66, 200, 54, '#5c3c24'); R(c, 60, 66, 200, 4, '#7c5434'); R(c, 150, 40, 20, 20, '#c8a048'); E(c, 160, 50, 6, 6, '#8c6c2c');
  for (let i = 0; i < 3; i++) person(c, JUDGE, 110 + i * 50, 110, { f: -1, s: 0.8 });
  R(c, 60, 104, 200, 16, '#4c301c');
}

function memorial(c, t) {
  VG(c, 0, 0, W, 150, ['#1c2438', '#5c5c74', '#a8909c']); R(c, 0, 150, W, 90, '#3c3428');
  R(c, 140, 136, 40, 18, '#7c7c74'); R(c, 132, 150, 56, 8, '#6c6c64');
  E(c, 160, 92, 10, 12, '#a8a8a0'); PF(c, [146, 104, 174, 104, 180, 136, 140, 136], '#a8a8a0'); E(c, 160, 80, 6, 7, '#b8b8b0'); E(c, 160, 70, 3, 3, '#b8b8b0'); E(c, 160, 84, 12, 2, '#8c8c84');
  for (let i = 0; i < 4; i++) { const fx = 112 + i * 32; R(c, fx, 140, 4, 14, '#5c7c3c'); E(c, fx + 2, 138, 4, 3, i % 2 ? '#f8f0f0' : '#f8e060'); }
  for (let i = 0; i < 3; i++) { const sx = 150 + i * 10; R(c, sx, 144, 1, 8, '#c8c0b0'); c.save(); c.globalAlpha = 0.3; L(c, sx, 144, sx + Math.sin(t + i) * 4, 120, '#d8d8d8'); c.restore(); }
}

const RAIL = { id: 'rl', top: 'uniform', coat: '#1c2434', pants: '#1c2434', shoes: '#0c0c0c', skin: '#e0c0a0', hair: '#1c1814', hat: 'cap', hatCol: '#1c2434' };
const RAIL2 = Object.assign({}, RAIL, { id: 'rl2', skin: '#dcb898' });
const JUDGE = { id: 'jd', top: 'jacket', coat: '#141414', shirt: '#e8e4d8', tie: '#141414', pants: '#141414', shoes: '#0c0c0c', skin: '#dcb898', hair: '#3c3c3c', hairStyle: 'short' };
function manFace(id, o = {}) {
  return SPR('mF' + id + (o.blink || 0), 48, 48, c => {
    const sk = o.skin || '#e0c0a0', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], o.coat || '#1c2434'); for (const by of [41, 45]) { R(c, 14, by, 2, 2, '#c8a048'); R(c, 32, by, 2, 2, '#c8a048'); } PF(c, [19, 37, 24, 44, 29, 37], '#f0f0f0'); R(c, 23, 38, 3, 6, '#141414');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 14, 10, 20, 7, 30, 7, 35, 11, 35, 18, 32, 13, 22, 12, 16, 15], o.hair || '#1c1814');
    if (o.cap) { R(c, 11, 6, 26, 7, '#1c2434'); R(c, 10, 12, 28, 3, '#0c0c14'); R(c, 21, 7, 6, 4, '#c8a048'); }
    L(c, 17, 17, 22, 18, '#1c1814'); L(c, 26, 18, 31, 17, '#1c1814');
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2); R(c, 20, 31, 8, 1, '#7c4c3c');
  });
}

/* ---- inside the long tunnel, looking along it: the dark arch, the rails converging, wall lights (o.lit 0..1), smoke (o.smoke 0..1),
   a fire glow far ahead (o.glow), a stopped train's tail lamps (o.train), walkers in the smoke (o.walk) ---- */
function tunnelIn(c, t, o = {}) {
  const vx = 160, vy = 96, lit = o.lit == null ? 0 : o.lit;
  R(c, 0, 0, W, H, '#040406');
  c.save(); c.beginPath(); c.moveTo(20, 200); c.lineTo(20, 70); c.quadraticCurveTo(160, -30, 300, 70); c.lineTo(300, 200); c.closePath(); c.clip();
  VG(c, 0, 0, W, 200, ['#0c0c10', '#141418', '#1c1c20']);
  // ring joints of the lining converging to the far end
  for (let i = 0; i < 10; i++) { const u = (i / 10), k = u * u; c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#26262c'; c.beginPath(); c.ellipse(vx, vy + 10 + k * 40, 6 + k * 150, 4 + k * 110, 0, Math.PI, 2 * Math.PI); c.stroke(); c.restore(); }
  // rails
  for (const [a, b] of [[-0.55, -0.32], [0.32, 0.55]]) { L(c, vx + a * 6, vy + 6, vx + a * 260, 200, '#4c4c48'); L(c, vx + b * 6, vy + 6, vx + b * 260, 200, '#4c4c48'); }
  for (let i = 0; i < 9; i++) { const u = i / 9, yy = vy + 6 + u * u * 100, w = 6 + u * u * 300; R(c, vx - w / 2, yy, w, 1 + u * 3, '#1c1814'); }
  // wall lamps
  for (let i = 0; i < 7; i++) { const u = 0.15 + i * 0.13, k = u * u, lx = vx - (6 + k * 150) * 0.92, rx = vx + (6 + k * 150) * 0.92, ly = vy + 10 + k * 40 - (4 + k * 110) * 0.35;
    const on = lit > i / 7; for (const x of [lx, rx]) { R(c, x - 1, ly, 2 + k * 3, 1 + k * 2, on ? '#f8f0c8' : '#2c2c2c'); if (on) glow(c, x, ly, 8 + k * 20, 6 + k * 12, '#f8f0c8', 0.18); } }
  // the far end: fire glow or the black
  if (o.glow) { glow(c, vx, vy + 4, 40, 24, '#f86020', 0.35 * o.glow * (0.8 + 0.2 * Math.sin(t * 9))); glow(c, vx, vy + 4, 14, 10, '#f8c060', 0.5 * o.glow); }
  if (o.train) { R(c, vx - 14, vy - 6, 28, 16, '#0c1424'); R(c, vx - 11, vy + 6, 3, 2, '#f83030'); R(c, vx + 8, vy + 6, 3, 2, '#f83030'); }
  if (o.walk) { c.save(); c.translate(160, 144); c.scale(1.8, 1.8); walkers(c, t, o.walk, 0, -60, 60, { shirt: true }); c.restore(); }
  if (o.smoke) { for (let i = 0; i < 14; i++) { const u = (t * 0.06 + i / 14) % 1; c.save(); c.globalAlpha = 0.22 * o.smoke * (1 - Math.abs(u - 0.5)); E(c, 40 + hash(i) * 240 + Math.sin(t * 0.4 + i) * 10, 40 + u * 120, 50, 22, '#3c3c40'); c.restore(); } dim(c, 0.4 * o.smoke, '#1c1c1e'); }
  c.restore();
  R(c, 0, 200, W, 40, '#060608');
}

/* ---- the train side-on inside the tunnel wall: EF70 (dark red AC loco) at the right, blue coaches to the left; the diner (car 3) can burn.
   x = front of the loco, y = rail top. o: { fire (0..1 on the diner), dinerAt (index of the diner from the loco side: default 12), gaps [i...] (cut after car i),
   lit (windows), sleep (sleepers: dim berth windows), n (coaches to draw) } ---- */
const COACH = '#1c2c5c', COACH2 = '#141e44';
function tunnelWall(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#0a0a0c', '#121216', '#18181c']); for (let x = -((t * (o.scroll || 0)) % 40); x < W; x += 40) R(c, x, 20, 2, 130, '#1c1c22');
  R(c, 0, 150, W, 90, '#0c0c0e'); R(c, 0, 148, W, 3, '#3c3c38'); R(c, 0, 147, W, 1, '#6c6c68');
  L(c, 0, 62, W, 62, '#3c3c40'); if (o.gutter) { R(c, 0, 52, W, 4, '#4c4c54'); }
  if (o.lamps) for (let x = 30; x < W; x += 70) { R(c, x, 40, 6, 3, '#f8f0c8'); glow(c, x + 3, 42, 16, 10, '#f8f0c8', 0.2); }
}
function ef70(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -84, -38, 80, 30, '#7c2c2c'); R(c, -84, -40, 80, 3, '#5c1c1c'); R(c, -84, -12, 80, 4, '#2c2c2c');
  R(c, -8, -34, 6, 12, '#a8c0d8'); R(c, -82, -34, 6, 12, '#a8c0d8'); for (let i = 0; i < 4; i++) R(c, -66 + i * 14, -32, 8, 6, '#4c1c1c');
  for (const wx of [-74, -62, -26, -14]) { E(c, wx, -5, 5, 5, '#1c1c1c'); E(c, wx, -5, 2, 2, '#5c5c5c'); }
  L(c, -54, -40, -44, -50, '#8c8c8c'); L(c, -34, -40, -44, -50, '#8c8c8c'); R(c, -54, -51, 20, 2, '#a8a8a8');
  c.restore();
}
function coach(c, xR, y, o = {}) {
  const w = 70, xL = xR - w;
  R(c, xL, y - 34, w, 26, o.diner ? '#3c2c2c' : COACH); R(c, xL, y - 36, w, 3, COACH2); R(c, xL, y - 12, w, 2, '#0c0c14');
  for (let i = 0; i < (o.diner ? 5 : 6); i++) { const wx = xL + 5 + i * (o.diner ? 13 : 11); R(c, wx, y - 30, o.diner ? 10 : 8, 8, o.lit ? (o.sleep ? '#5c5448' : '#e8d090') : '#0c0c10'); }
  if (o.diner) R(c, xL + 2, y - 20, w - 4, 1, '#c8a048');
  for (const wx of [8, 18, w - 18, w - 8]) { E(c, xL + wx, y - 4, 3.6, 3.6, '#141414'); }
  R(c, xL - 2, y - 26, 2, 10, '#1c1c1c');
  if (o.fire) { const f = o.fire; for (let i = 0; i < 6; i++) { const fx = xL + 8 + i * 11, fh = (6 + 10 * f) * (0.7 + 0.3 * Math.sin(t2(o.t) * 9 + i)); R(c, fx, y - 22 - fh, 6, fh, i % 2 ? '#f86020' : '#f8a030'); }
    glow(c, xL + w / 2, y - 24, 50 * f + 10, 24, '#f86020', 0.3 * f); for (let i = 0; i < 6; i++) { const u = (t2(o.t) * 0.3 + i / 6) % 1; c.save(); c.globalAlpha = 0.4 * f * (1 - u); E(c, xL + w / 2 + (hash(i) - 0.5) * 50, y - 40 - u * 50, 14 + u * 20, 8 + u * 8, '#2c2c30'); c.restore(); } }
}
const t2 = t => t || 0;
function kitaguni(c, t, x, y, o = {}) {
  ef70(c, x, y); const n = o.n || 6; let xr = x - 86;
  for (let i = 0; i < n; i++) { if ((o.gaps || []).includes(i)) xr -= 16; coach(c, xr, y, { lit: o.lit !== false, sleep: o.sleep && i < 3, diner: i === (o.dinerAt == null ? 99 : o.dinerAt), fire: i === o.dinerAt ? o.fire : 0, t }); xr -= 72; }
}

/* ---- the diner's smoking room: a U-shaped sofa against the wall, the little table, the iron kick plate with slits under the seat,
   the electric heater behind it (o.cut shows it through a cutaway, o.heat 0..1 its glow), fire from under the seat (o.fire 0..1), smoke ---- */
function dinerInt(c, t, o = {}) {
  bgF(c, '#3c3024', t); R(c, 0, 0, W, 34, '#2c2418'); for (let i = 0; i < 4; i++) { R(c, 30 + i * 74, 40, 50, 38, '#0c0c12'); R(c, 30 + i * 74, 40, 50, 2, '#5c4c34'); }
  R(c, 0, 168, W, 72, '#4c3c2c'); for (let x = 0; x < W; x += 24) R(c, x, 168, 1, 72, '#3c2e20');
  // U-shaped sofa (front view): back, seats, iron kick plate
  R(c, 60, 96, 200, 34, '#7c3c34'); R(c, 60, 96, 200, 4, '#9c4c40'); R(c, 50, 128, 220, 14, '#8c4438'); R(c, 50, 128, 220, 3, '#a85448');
  R(c, 50, 142, 220, 26, '#3c3c40'); for (let i = 0; i < 18; i++) R(c, 58 + i * 12, 150, 6, 2, '#141418'); for (let i = 0; i < 18; i++) R(c, 62 + i * 12, 158, 6, 2, '#141418');
  R(c, 34, 110, 18, 58, '#8c4438'); R(c, 268, 110, 18, 58, '#8c4438');
  // table
  R(c, 130, 118, 60, 6, '#a88c5c'); R(c, 156, 124, 8, 44, '#5c4c34');
  if (o.cut) { R(c, 90, 146, 140, 20, '#141010'); R(c, 100, 152, 120, 6, o.heat ? '#5c2c1c' : '#3c3c3c'); for (let i = 0; i < 4; i++) R(c, 104 + i * 30, 153, 22, 4, o.heat ? (Math.sin(t * 3 + i) > 0 ? '#c84c2c' : '#a83c24') : '#5c5c5c'); if (o.heat) glow(c, 160, 156, 70, 12, '#f86020', 0.25 * o.heat); TX(c, '電気暖房', 128, 124, '#f8e8b0', 16, '#000000'); }
  if (o.fire) { const f = o.fire; for (let i = 0; i < 10; i++) { const fx = 70 + i * 18, fh = (4 + 20 * f) * (0.6 + 0.4 * Math.sin(t * 10 + i * 1.7)); if (f * 10 > Math.abs(i - 5) * 1.6) R(c, fx, 146 - fh, 8, fh, i % 2 ? '#f86020' : '#f8b040'); } glow(c, 160, 140, 90 * f + 20, 30, '#f86020', 0.35 * f); }
  if (o.smoke) { for (let i = 0; i < 12; i++) { const u = (t * 0.1 + i / 12) % 1; c.save(); c.globalAlpha = 0.3 * o.smoke * (1 - u * 0.5); E(c, 40 + hash(i) * 240, 90 - u * 60, 40, 16, '#2c2c30'); c.restore(); } dim(c, 0.3 * o.smoke, '#141416'); }
}

/* ---- the fault, as a diagram: the terminal block (screw, nut, no washer), the wire lying on the floor, the floor charring.
   o: { stage: 0 install / 1 loose / 2 hot (1,100 C) / 3 floor / 4 flame, k } ---- */
function faultDiag(c, t, o = {}) {
  bgF(c, '#0c141c', t); const st = o.stage || 0;
  // floor
  R(c, 20, 150, 280, 22, st >= 3 ? '#3c2c1c' : '#8c6c44'); for (let x = 20; x < 300; x += 28) R(c, x, 150, 1, 22, '#5c4428'); R(c, 20, 148, 280, 3, '#6c6c74');
  if (st >= 3) { for (let i = 0; i < 30; i++) P(c, 110 + hash(i) * 100, 150 + hash(i + 4) * 20, '#141010'); E(c, 160, 152, 40, 4, '#1c1410'); }
  // heater body fixed only at both ends
  R(c, 40, 90, 160, 18, '#5c5c64'); R(c, 40, 90, 160, 3, '#7c7c84'); for (const bx of [44, 190]) { R(c, bx, 108, 6, 40, '#3c3c44'); R(c, bx - 4, 144, 14, 4, '#3c3c44'); }
  if (st === 0) { const sh = Math.sin(t * 20) * 1.5; c.save(); c.translate(0, sh); R(c, 90, 108, 60, 2, '#a8a8b0'); c.restore(); TX(c, '両はしだけを固定', 60, 120, '#f8e8b0', 16, '#000000'); for (let i = 0; i < 3; i++) TX(c, '〜', 110 + i * 14, 112 + (i % 2) * 2, '#f8c060', 16, null); }
  // terminal block at the right end
  const hot = st >= 2 ? 1 : 0; R(c, 214, 92, 26, 14, hot ? '#c84c2c' : '#8c8c94'); E(c, 227, 99, 4, 4, '#3c3c44'); R(c, 226, 86, 3, 6, '#a8a8b0');
  if (hot) { glow(c, 227, 99, 30, 20, '#f86020', 0.5 + 0.2 * Math.sin(t * 6)); }
  // wires: the heater lead and the car wiring, lying down to the floor
  c.save(); c.strokeStyle = hot ? '#c8642c' : '#2c2c2c'; c.lineWidth = 3; c.beginPath(); c.moveTo(240, 99); c.quadraticCurveTo(262, 120, 250, 148); c.lineTo(150, 149); c.stroke(); c.restore();
  if (st === 1) { TX(c, 'ワッシャーなし', 190, 120, '#f8c8a0', 16, '#000000'); L(c, 228, 118, 228, 108, '#f8c8a0'); }
  if (st >= 2 && st < 3) { TX(c, '1100度以上', 150, 120, '#f8a060', 16, '#000000'); }
  if (st >= 3 && st < 4) { R(c, 252, 128, 2, 20, '#f8e060'); TX(c, '3cm', 258, 126, '#f8e060', 16, '#000000'); }
  if (st >= 4) { const f = o.k == null ? 1 : o.k; for (let i = 0; i < 8; i++) { const fx = 128 + i * 9, fh = (4 + 16 * f) * (0.6 + 0.4 * Math.sin(t * 10 + i * 1.3)); R(c, fx, 148 - fh, 6, fh, i % 2 ? '#f86020' : '#f8b040'); } glow(c, 160, 140, 60, 24, '#f86020', 0.4 * f); }
}

/* ---- map: Tsuruga – the Hokuriku Tunnel (13,870 m) – Imajo, side section with the mountain above; o: { pos (0..1 along the tunnel, the train), stopAt (5.3 km mark),
   tate (the up train near Kinome signal box), k (draw progress) } ---- */
const TUN_X0 = 50, TUN_X1 = 270, TUN_Y = 120;
function tunnelMap(c, t, o = {}) {
  bgF(c, '#0c1420', t);
  PF(c, [10, TUN_Y + 6, 60, 92, 110, 70, 150, 54, 190, 64, 230, 50, 270, 84, 310, TUN_Y + 6], '#1c2c24'); PF(c, [10, TUN_Y + 6, 310, TUN_Y + 6, 310, 170, 10, 170], '#141c18');
  const k = o.k == null ? 1 : o.k; R(c, TUN_X0, TUN_Y - 4, (TUN_X1 - TUN_X0) * k, 8, '#2c2c34'); R(c, TUN_X0, TUN_Y - 1, (TUN_X1 - TUN_X0) * k, 2, '#6c6c74');
  E(c, TUN_X0, TUN_Y, 6, 7, '#060608'); E(c, TUN_X1, TUN_Y, 6, 7, '#060608');
  TX(c, '敦賀', TUN_X0 - 16, TUN_Y - 34, '#c8d0e0', 16, '#000000'); TX(c, '今庄', TUN_X1 - 16, TUN_Y - 34, '#c8d0e0', 16, '#000000');
  if (o.len) { L(c, TUN_X0, TUN_Y + 12, TUN_X1, TUN_Y + 12, '#f8e8b0'); TX(c, '13,870m', 132, TUN_Y - 24, '#f8e8b0', 16, '#000000'); }
  if (o.pos != null) { const x = lerp(TUN_X0, TUN_X1, o.pos); R(c, x - 14, TUN_Y - 3, 16, 6, '#3c5cc8'); if (o.fire) { glow(c, x - 6, TUN_Y, 16, 10, '#f86020', 0.6); R(c, x - 8, TUN_Y - 3, 4, 6, '#f86020'); } }
  if (o.stopAt) { const x = lerp(TUN_X0, TUN_X1, 5.3 / 13.87); L(c, TUN_X0, TUN_Y - 16, x, TUN_Y - 16, '#f8c060'); TX(c, '5.3km', TUN_X0 + 24, TUN_Y - 34, '#f8c060', 16, '#000000'); }
  if (o.tate) { const x = lerp(TUN_X0, TUN_X1, 7.3 / 13.87); R(c, x, TUN_Y - 3, 14, 6, '#c8a878'); }
}

/* ---- a wall telephone in the tunnel and the man on it; the dispatcher's room in Kanazawa ---- */
function tunnelPhone(c, t, o = {}) {
  tunnelWall(c, t, { lamps: false }); dim(c, 0.2); R(c, 140, 80, 30, 40, '#3c3c34'); R(c, 144, 84, 22, 14, '#1c1c18'); R(c, 148, 100, 14, 16, '#141414');
  person(c, o.man || RAIL, 130, 148, { f: -1, s: 1.3, arm: 'reach' }); if (o.smoke) { dim(c, 0.3 * o.smoke, '#1c1c1e'); }
}
function dispatchRoom(c, t, o = {}) {
  bgF(c, '#1c2024', t); R(c, 20, 30, 280, 60, '#0c1418'); for (let i = 0; i < 6; i++) { R(c, 30 + i * 46, 40, 36, 2, '#3c7c5c'); R(c, 30 + i * 46, 60, 36, 2, '#3c7c5c'); }
  for (let i = 0; i < 9; i++) E(c, 40 + i * 30, 76, 3, 3, i === 4 && Math.sin(t * 6) > 0 ? '#f83030' : '#5c5c5c');
  R(c, 0, 128, W, 112, '#24282c'); R(c, 30, 120, 260, 12, '#4c5054'); R(c, 230, 110, 26, 10, '#141414');
  person(c, RAIL2, 120, 156, { f: -1, s: 1 }); person(c, RAIL, 200, 156, { f: -1, s: 1, arm: 'reach' });
  if (o.no) { TX(c, '×', 250, 92, '#f83030', 32, '#000000'); }
}
// the arc between the catenary and the gutter: sparks, then the wire goes dead
function arcShot(c, t, o = {}) {
  tunnelWall(c, t, { gutter: true }); dim(c, 0.3);
  L(c, 0, 66, W, 66, '#8c8c94', 2); const on = o.arc && Math.sin(t * 30) > -0.2;
  if (on) { for (let i = 0; i < 4; i++) { let x = 150 + i * 6, y = 56; c.save(); c.strokeStyle = '#c8e0f8'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (hash(i * 7 + k + Math.floor(t * 20)) - 0.5) * 8; y += 2.5; c.lineTo(x, y); } c.stroke(); c.restore(); } glow(c, 160, 60, 40, 20, '#c8e0f8', 0.5); for (let i = 0; i < 10; i++) { const u = (t * 2 + hash(i)) % 1; P(c, 160 + (hash(i + 3) - 0.5) * 40 * u, 60 + u * 40, '#f8f0a0'); } }
  if (o.smoke) for (let i = 0; i < 8; i++) { const u = (t * 0.1 + i / 8) % 1; c.save(); c.globalAlpha = 0.3; E(c, 40 + hash(i) * 240, 50 + u * 30, 40, 14, '#3c3c40'); c.restore(); }
  if (o.dead) { dim(c, 0.35); } L(c, 0, 66, W, 66, '#6c6c74'); R(c, 0, 52, W, 3, '#5c5c64');
}
// a lighting switch board: rows of switches, a hand turning them one by one
function switchBoard(c, t, k) {
  bgF(c, '#141418', t); R(c, 40, 40, 240, 120, '#2c2c30'); R(c, 40, 40, 240, 3, '#4c4c54');
  for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) { const on = (r * 12 + i) < k * 60; R(c, 54 + i * 19, 52 + r * 20, 10, 12, '#1c1c1c'); R(c, 57 + i * 19, on ? 53 + r * 20 : 58 + r * 20, 4, 5, on ? '#f8f0c8' : '#8c8c8c'); }
}

/* ---- the up express Tateyama 3 (475 series, cream and red), side-on, doors open, people climbing in ---- */
function tateyama(c, t, x, y, o = {}) {
  for (let i = 0; i < 3; i++) { const xL = x + i * 74; R(c, xL, y - 34, 72, 26, '#e8d8b8'); R(c, xL, y - 20, 72, 6, '#9c2c34'); R(c, xL, y - 36, 72, 3, '#8c8c8c');
    for (let w = 0; w < 5; w++) R(c, xL + 6 + w * 13, y - 31, 9, 8, o.lit === false ? '#141418' : '#e8d090');
    for (const dx of [2, 62]) R(c, xL + dx, y - 31, 8, 22, o.open ? '#e8d090' : '#c8b898'); for (const wx of [10, 22, 50, 62]) E(c, xL + wx, y - 4, 3.6, 3.6, '#141414'); }
  if (o.head) { glow(c, x - 10, y - 30, 40, 10, '#f8f0c8', 0.3); R(c, x, y - 31, 3, 3, '#f8f8e0'); }
}

/* ---- the portal at Tsuruga in the morning: the tunnel mouth, smoke drifting out, ambulances (no people shown hurt) ---- */
function portal(c, t, o = {}) {
  VG(c, 0, 0, W, 140, o.morning ? ['#5c6c84', '#a8a8b0', '#d8c8a8'] : ['#04060c', '#0c1020', '#141828']);
  PF(c, [0, 140, 40, 70, 110, 40, 200, 30, 280, 60, 320, 90, 320, 140], o.morning ? '#3c4c3c' : '#0c140c');
  R(c, 110, 84, 100, 70, '#5c5c58'); R(c, 108, 80, 104, 6, '#6c6c68'); c.save(); c.beginPath(); c.moveTo(124, 154); c.lineTo(124, 112); c.quadraticCurveTo(160, 80, 196, 112); c.lineTo(196, 154); c.closePath(); c.fillStyle = '#040406'; c.fill(); c.restore();
  R(c, 0, 152, W, 88, o.morning ? '#4c4c44' : '#0c0c0c'); R(c, 0, 150, W, 3, '#5c5c58'); L(c, 140, 150, 60, 240, '#5c5c58'); L(c, 180, 150, 260, 240, '#5c5c58');
  if (o.smoke) for (let i = 0; i < 10; i++) { const u = (t * 0.08 + i / 10) % 1; c.save(); c.globalAlpha = 0.5 * o.smoke * (1 - u); E(c, 160 + Math.sin(i + t * 0.3) * 20 + u * 60, 110 - u * 90, 16 + u * 30, 10 + u * 14, o.morning ? '#8c8c90' : '#2c2c30'); c.restore(); }
  if (o.amb) for (let i = 0; i < 3; i++) { const ax = 30 + i * 230 * 0.4; R(c, ax, 180, 36, 18, '#e8e8e8'); R(c, ax, 186, 36, 3, '#c83030'); E(c, ax + 8, 198, 4, 4, '#1c1c1c'); E(c, ax + 28, 198, 4, 4, '#1c1c1c'); if (Math.sin(t * 8 + i) > 0) { R(c, ax + 14, 176, 6, 4, '#f83030'); glow(c, ax + 17, 178, 14, 8, '#f83030', 0.4); } }
}

/* ---- the 1967 letter: a sheet with a stamp, pushed aside under a sign ---- */
function letter1967(c, t, o = {}) {
  bgF(c, '#2c241c', t); R(c, 0, 130, W, 110, '#3c2c1c'); R(c, 0, 130, W, 3, '#5c4428');
  c.save(); c.translate(o.aside ? 236 : 160, o.aside ? 92 : 104); c.rotate(o.aside ? 0.3 : -0.04); R(c, -50, -50, 100, 70, '#ece4cc'); for (let i = 0; i < 5; i++) R(c, -40, -38 + i * 11, 70 - (i % 2) * 18, 2, '#5c5448'); E(c, 30, 8, 9, 9, '#c83c2c'); c.restore();
  if (o.sign) { R(c, 30, 40, 136, 44, '#1c1410'); R(c, 30, 40, 136, 2, '#8c8070'); TX(c, '電化トンネルで', 42, 44, '#f4ecd8', 16, null); TX(c, '火災は起きない', 42, 62, '#f86040', 16, null); }
}
// the 1974 burn test: a burning car running on, out of the tunnel mouth
function burnTest(c, t, k) {
  tunnelWall(c, t, { lamps: true, scroll: 80 });
  const x = lerp(-60, 380, k); coach(c, x, 148, { lit: true, diner: true, fire: 0.6, t }); coach(c, x - 72, 148, { lit: true });
  for (let i = 0; i < 3; i++) { const ax = 30 + i * 50; TX(c, '→', ax + ((t * 50) % 50), 96, '#f8e060', 16, null); }
}
// the flammability scale: six grades, the diner second from the bottom
function scale6(c, t, o = {}) {
  bgF(c, '#141c24', t); const cols = ['#c83c2c', '#d8642c', '#e8a03c', '#c8c840', '#7cb84c', '#3c9c6c'];
  for (let i = 0; i < 6; i++) { const y = 128 - i * 16; R(c, 120, y, 80, 14, cols[i]); if (i === 1) { c.save(); c.strokeStyle = '#f8f0c8'; c.lineWidth = 2; c.strokeRect(118, y - 2, 84, 18); c.restore(); TX(c, '食堂車', 50, y - 2, '#f8e8b0', 16, '#000000'); } }
  TX(c, '燃えやすい', 212, 124, '#f8a080', 16, '#000000'); TX(c, '燃えにくい', 212, 44, '#a8e0c0', 16, '#000000');
}

/* ---- cast (1972) ---- */
const FIREMAN = { id: 'fm', top: 'uniform', coat: '#2c3c5c', pants: '#2c3c5c', shoes: '#0c0c0c', skin: '#dcb898', hair: '#1c1814', hat: 'helmet', hatCol: '#c8c8c8' };
const PASS = { id: 'ps', top: 'jacket', coat: '#4c3c2c', shirt: '#d8d0c0', pants: '#2c2c2c', shoes: '#0c0c0c', skin: '#e0c0a0', hair: '#1c1814', hairStyle: 'short' };
const PASS2 = { id: 'ps2', top: 'jacket', coat: '#5c2c3c', shirt: '#e8e0d0', pants: '#3c3030', shoes: '#0c0c0c', skin: '#e8c8a8', hair: '#2c1c14', hairStyle: 'long' };
// the conductor's face (cap): seen in the video when the fire is reported, the train stops, and the court case
function condFace(id, o = {}) {
  return SPR('cF' + id + (o.blink || 0) + (o.grim ? 'g' : ''), 48, 48, c => {
    const sk = '#e0c0a0', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#1c2434'); for (const by of [41, 45]) { R(c, 14, by, 2, 2, '#c8a048'); R(c, 32, by, 2, 2, '#c8a048'); } PF(c, [19, 37, 24, 44, 29, 37], '#f0f0f0'); R(c, 23, 38, 3, 6, '#141414');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 14, 12, 34, 12, 35, 18, 32, 15, 16, 15], '#1c1814');
    R(c, 11, 6, 26, 7, '#1c2434'); R(c, 10, 12, 28, 3, '#0c0c14'); R(c, 21, 7, 6, 4, '#c8a048');
    if (o.grim) { L(c, 17, 18, 22, 17, '#1c1814'); L(c, 26, 17, 31, 18, '#1c1814'); } else { L(c, 17, 17, 22, 17, '#1c1814'); L(c, 26, 17, 31, 17, '#1c1814'); }
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2); R(c, 21, 31, 6, 1, '#7c4c3c');
  });
}
const FACE = { cond: o => condFace('c', o) };
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
