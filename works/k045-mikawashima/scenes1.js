/* ================= 記録 #045 三河島事故: helpers, places, props, cast ================= */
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

/* ---- the night embankment, side view: dark sky (no moon: the night before the new moon), the bank with two tracks on top
   (far = the down main line, near = the up main line), houses of the town below with a few lit windows.
   o: { lit (houses), ladder (residents' ladders against the bank), glow (sparks / fire light at x) } ---- */
const BANK_Y = 112; // top of the rails (near track)
function nightBank(c, t, o = {}) {
  c.drawImage(cached('nbSky', () => { const [cv, x] = mk(W, H); VG(x, 0, 0, W, 130, ['#02030a', '#060a16', '#0c1222']); for (let i = 0; i < 60; i++) { const a = hash(i * 5) * 0.5 + 0.2; x.globalAlpha = a; P(x, hash(i) * W, hash(i + 3) * 90, '#c8d0e8'); } x.globalAlpha = 1; return cv; }), 0, 0);
  // town behind: low roofs, a factory chimney
  for (let i = 0; i < 12; i++) { const hx = i * 30 - 6 + (i % 3) * 4, hh = 18 + (i * 7) % 14; R(c, hx, 110 - hh, 26, hh, '#0a0c14'); PF(c, [hx - 2, 110 - hh, hx + 13, 102 - hh, hx + 28, 110 - hh], '#0c0e18'); if (o.lit !== false && (i * 5) % 3 === 0) R(c, hx + 8, 112 - hh + 6, 4, 3, (i % 2) ? '#c8a860' : '#a89058'); }
  R(c, 268, 58, 8, 52, '#0c0e16');
  // the bank
  PF(c, [-10, BANK_Y + 4, W + 10, BANK_Y + 4, W + 10, 168, -10, 168], '#141a14'); PF(c, [-10, BANK_Y + 4, W + 10, BANK_Y + 4, W + 10, BANK_Y + 10, -10, BANK_Y + 10], '#2c2c28');
  for (let i = 0; i < 40; i++) P(c, hash(i * 3) * W, BANK_Y + 12 + hash(i * 9) * 40, '#1c241c');
  R(c, 0, 168, W, H - 168, '#0a0c0c');
  // ballast and the two tracks (far: down main, near: up main)
  R(c, 0, BANK_Y - 10, W, 3, '#3c3c38'); R(c, 0, BANK_Y - 11, W, 1, '#6c6c68'); // far rails
  R(c, 0, BANK_Y + 1, W, 3, '#4c4c48'); R(c, 0, BANK_Y, W, 1, '#8c8c88'); // near rails
  for (let x = 0; x < W; x += 12) { R(c, x, BANK_Y + 3, 8, 2, '#24201c'); R(c, x + 4, BANK_Y - 8, 6, 1, '#1c1a16'); }
  // catenary poles
  for (let x = 20; x < W; x += 100) { R(c, x, BANK_Y - 52, 3, 50, '#2c2c2c'); R(c, x - 14, BANK_Y - 50, 34, 2, '#2c2c2c'); }
  L(c, 0, BANK_Y - 44, W, BANK_Y - 44, '#3c3c40'); L(c, 0, BANK_Y - 40, W, BANK_Y - 40, '#2c2c30');
  if (o.ladder) for (const lx of o.ladder) { L(c, lx, 166, lx + 10, BANK_Y + 6, '#8c6c44', 2); L(c, lx + 8, 166, lx + 18, BANK_Y + 6, '#8c6c44', 2); for (let k = 1; k < 6; k++) { const u = k / 6; L(c, lerp(lx, lx + 10, u), lerp(166, BANK_Y + 6, u), lerp(lx + 8, lx + 18, u), lerp(166, BANK_Y + 6, u), '#8c6c44'); } }
}
// sparks thrown from a derailing wheel at (x, y)
function sparks(c, t, x, y, k = 1) { if (k <= 0) return; for (let i = 0; i < 18; i++) { const u = (t * 3 + hash(i)) % 1, a = -0.4 - hash(i + 5) * 2.4, r = u * 26 * k; P(c, x + Math.cos(a) * r, y + Math.sin(a) * r + u * u * 10, u < 0.5 ? '#f8f0a0' : '#f8a040'); } glow(c, x, y, 24, 14, '#f8c060', 0.35 * k); }

/* ---- D51 steam locomotive, side view, facing right; x = front buffer, y = rail top. o: { tilt, smoke, lamp, tender (default true) } ---- */
function d51(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const bk = '#2c2c34', bk2 = '#4c4c58', rd = '#9c3020';
  // tender (behind the cab)
  if (o.tender !== false) { R(c, -132, -30, 40, 24, bk); R(c, -130, -32, 36, 3, bk2); R(c, -128, -36, 30, 5, '#0c0c0c'); for (const wx of [-122, -110, -100]) { E(c, wx, -3, 5, 5, bk2); E(c, wx, -3, 2, 2, '#5c5c5c'); } }
  // running board, boiler, smokebox, dome, chimney
  R(c, -92, -10, 92, 4, bk2); R(c, -92, -6, 92, 2, rd);
  R(c, -60, -30, 58, 20, bk); R(c, -60, -30, 58, 3, bk2); R(c, -6, -32, 6, 24, bk2); E(c, -1, -20, 3, 11, '#0c0c0c');
  R(c, -48, -38, 8, 8, bk); R(c, -49, -39, 10, 2, bk2); R(c, -30, -36, 10, 6, bk); R(c, -14, -44, 7, 14, bk); R(c, -15, -45, 9, 2, bk2);
  R(c, -4, -12, 6, 4, '#3c3c3c'); // buffer
  // cab
  R(c, -92, -44, 30, 36, bk); R(c, -94, -46, 34, 3, bk2); R(c, -86, -38, 10, 10, o.lamp === false ? '#0c0c10' : '#3c3424');
  // wheels: 4 big drivers + small leading
  for (const wx of [-80, -64, -48, -32]) { E(c, wx, -3, 7, 7, bk2); E(c, wx, -3, 7, 7, '#0c0c0c'); E(c, wx, -3, 6, 6, bk2); E(c, wx, -3, 2, 2, '#8c8c8c'); const a = (o.spin || 0); P(c, wx + Math.cos(a) * 4, -3 + Math.sin(a) * 4, '#c8c8c8'); }
  E(c, -14, -2, 4, 4, bk2); E(c, -14, -2, 1.5, 1.5, '#8c8c8c');
  L(c, -80, -4, -32, -4, '#a8a8a8');
  if (o.lamp !== false) { R(c, -4, -36, 4, 4, '#f8f0c8'); glow(c, 4, -34, 30, 10, '#f8f0c8', 0.25); }
  c.restore();
  if (o.smoke) for (let i = 0; i < 6; i++) { const u = (o.smoke * 0.4 + i / 6) % 1; c.save(); c.globalAlpha = 0.35 * (1 - u); E(c, x + (-10 - u * 60) * s, y + (-48 - u * 30) * s, (5 + u * 12) * s, (4 + u * 8) * s, '#3c3c44'); c.restore(); }
}
// freight wagons behind the locomotive (to the left of xR). n wagons, dark boxcars and one tank car first.
function wagons(c, xR, y, n = 4, s = 1) { for (let i = 0; i < n; i++) { const x = xR - i * 46 * s; if (x < -50) break; if (i === 0) { R(c, x - 42 * s, y - 24 * s, 40 * s, 16 * s, '#1c1c1c'); E(c, x - 22 * s, y - 16 * s, 20 * s, 8 * s, '#242424'); } else { R(c, x - 42 * s, y - 28 * s, 40 * s, 22 * s, '#3c2c20'); R(c, x - 42 * s, y - 28 * s, 40 * s, 2 * s, '#5c4430'); R(c, x - 26 * s, y - 24 * s, 10 * s, 16 * s, '#241a14'); } for (const wx of [-36, -8]) E(c, x + wx * s, y - 3 * s, 4 * s, 4 * s, '#141414'); } }

/* ---- 1960s Tokyo commuter electric car (brown 'grape' colour), side view; x = front end (facing right unless o.flip), y = rail top.
   o: { lit (windows lit), head (headlight), panto (pantograph up), cars (number of cars), flip, tilt, crushed (front car shown as a bent outline only) } ---- */
const EMU_BODY = '#5c3024', EMU_DARK = '#3c1c14';
function emuCar(c, x0, y, lit, front, panto, flip, head) {
  const w = 76, d = flip ? 1 : -1, xL = flip ? x0 : x0 - w;
  R(c, xL, y - 34, w, 26, EMU_BODY); R(c, xL, y - 36, w, 3, EMU_DARK); R(c, xL, y - 12, w, 2, EMU_DARK);
  for (let i = 0; i < 6; i++) { const wx = xL + 6 + i * 11; R(c, wx, y - 30, 8, 8, lit ? '#f0d890' : '#141418'); if (lit) R(c, wx, y - 30, 8, 2, '#f8f0c0'); }
  for (const dx of [18, 50]) R(c, xL + dx, y - 31, 6, 21, EMU_DARK);
  if (front) { const fx = flip ? xL : xL + w - 6; R(c, fx, y - 34, 6, 26, EMU_DARK); R(c, fx + 1, y - 30, 4, 7, lit ? '#d8c080' : '#141418'); if (head) { R(c, fx + 1, y - 37, 4, 3, '#f8f8e0'); } }
  for (const wx of [10, 22, w - 22, w - 10]) { E(c, xL + wx, y - 4, 4, 4, '#141414'); E(c, xL + wx, y - 4, 1.5, 1.5, '#5c5c5c'); }
  R(c, xL + 4, y - 8, w - 8, 3, '#1c1c1c');
  if (panto) { const px = xL + w / 2; L(c, px - 8, y - 37, px, y - 46, '#8c8c8c'); L(c, px + 8, y - 37, px, y - 46, '#8c8c8c'); R(c, px - 10, y - 47, 20, 2, '#a8a8a8'); }
}
function emu(c, x, y, o = {}) {
  const n = o.cars || 3, flip = !!o.flip; c.save(); if (o.tilt) { c.translate(x, y); c.rotate(o.tilt); c.translate(-x, -y); }
  for (let i = 0; i < n; i++) { const cx = flip ? x + i * 78 : x - i * 78; emuCar(c, cx, y, o.lit && !(o.darkFirst && i < 2), i === 0, o.panto != null ? (i % 2 === 0 && o.panto) : i % 2 === 0, flip, o.head && i === 0); }
  if (o.head) { const hx = flip ? x : x; glow(c, hx + (flip ? -20 : 20), y - 30, 50, 12, '#f8f0c8', 0.28); }
  c.restore();
}

/* ---- railway signal: mast with a lamp head; col = 'R' | 'Y' | 'G'; big = close-up ---- */
function signalPost(c, x, y, col, s = 1, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -2, -60, 4, 60, '#3c3c40'); R(c, -9, -76, 18, 26, '#141416'); R(c, -10, -77, 20, 2, '#2c2c30');
  const cols = { R: '#f83030', Y: '#f8c030', G: '#40e8a0' }, pos = { G: -70, Y: -63, R: -56 };
  for (const k of ['G', 'Y', 'R']) { E(c, 0, pos[k], 4, 3.4, '#0a0a0a'); if (k === col) { E(c, 0, pos[k], 3.4, 3, cols[k]); } }
  c.restore();
  if (col) { const cy = y + ({ G: -70, Y: -63, R: -56 })[col] * s; glow(c, x, cy, 18 * s, 14 * s, ({ R: '#f83030', Y: '#f8c030', G: '#40e8a0' })[col], 0.4 + 0.1 * Math.sin(t * 3)); }
}

/* ---- the junction diagram (seen from above): the freight line comes up from the lower left, the safety siding with its sand stop,
   the down main and up main lines on the bank. o: { stage 0..3, k (progress), dist (show 475 m / 250 m), label } ---- */
function junction(c, t, o = {}) {
  bgF(c, '#0c1420', t); const st = o.stage || 0;
  const yD = 96, yU = 120, col = '#a8b0c0'; c.save(); c.translate(0, -18);
  L(c, 0, yD, W, yD, col, 2); L(c, 0, yU, W, yU, col, 2);
  c.save(); c.strokeStyle = '#8c8070'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 168); c.quadraticCurveTo(110, 160, 170, 108); c.lineTo(196, yD); c.stroke(); c.restore(); // freight line merging into the down main
  L(c, 170, 108, 214, 82, '#8c8070', 2); R(c, 212, 74, 10, 10, '#c8b078'); // safety siding + sand stop
  TX(c, '下り本線', 6, yD + 3, '#c8d0e0', 16, null); TX(c, '上り本線', 6, yU + 3, '#c8d0e0', 16, null); TX(c, '貨物線', 70, 148, '#c8b890', 16, null);
  signalDot(c, 150, 118, 'R'); // freight departure signal 2RB (red)
  if (st >= 1) { const k = o.k == null ? 1 : o.k, fx = lerp(120, 214, k), fy = lerp(126, 80, k); R(c, fx - 10, fy - 4, 14, 8, '#e8e0c8'); if (k > 0.9) sparksTop(c, t, 214, 80); }
  if (st >= 2) { R(c, 230, yD - 5, 40, 10, '#c88c5c'); R(c, 232, yD + 5, 18, 14, '#c88c5c'); } // 2117H: two cars knocked over onto the up line
  if (st >= 3) { const k = o.k3 == null ? 1 : o.k3; R(c, lerp(W + 10, 262, k), yU - 5, 60, 10, '#c8c8a8'); }
  c.restore();
  if (o.dist) { L(c, 150, 40, 300, 40, '#f8e8b0'); TX(c, '駅から約475m', 196, 20, '#f8e8b0', 16, null); }
}
function signalDot(c, x, y, col) { E(c, x, y, 5, 5, '#0a0a0a'); E(c, x, y, 3.5, 3.5, ({ R: '#f83030', Y: '#f8c030', G: '#40e8a0' })[col]); }
function sparksTop(c, t, x, y) { for (let i = 0; i < 8; i++) { const a = hash(i) * 6.28, r = ((t * 2 + hash(i + 3)) % 1) * 10; P(c, x + Math.cos(a) * r, y + Math.sin(a) * r, '#f8d060'); } }

/* ---- a signal box at night: a long desk of levers, a telephone, a window onto the dark yard. o: { man (style), phone (ringing), lamp, red (desk lamp turns red) } ---- */
function signalBox(c, t, o = {}) {
  bgF(c, '#1c1a14', t); R(c, 0, 0, W, 30, '#14120e');
  R(c, 20, 36, 280, 50, '#04060c'); for (let i = 0; i < 4; i++) R(c, 20 + i * 70, 36, 3, 50, '#2c2820'); R(c, 20, 84, 280, 4, '#2c2820');
  for (let i = 0; i < 9; i++) P(c, 30 + hash(i) * 260, 44 + hash(i + 2) * 30, i % 3 ? '#a89060' : '#f84040');
  R(c, 0, 128, W, 112, '#24201a'); R(c, 0, 128, W, 2, '#3c3428');
  R(c, 30, 116, 260, 14, '#5c4830'); R(c, 30, 116, 260, 2, '#7c6440');
  for (let i = 0; i < 14; i++) { const lx = 44 + i * 17, up = (i * 3) % 4 === 0; R(c, lx, up ? 98 : 104, 3, up ? 18 : 12, i % 4 === 1 ? '#c83c2c' : '#a8a8a8'); R(c, lx - 1, up ? 96 : 102, 5, 3, '#d8d8d8'); }
  // telephone on the right of the desk
  R(c, 244, 106, 26, 10, '#141414'); R(c, 246, 100, 22, 6, '#1c1c1c'); if (o.phone) { const sh = Math.sin(t * 40) > 0 ? 1 : 0; R(c, 244 + sh, 98, 26, 4, '#2c2c2c'); for (let i = 0; i < 3; i++) L(c, 274 + i * 4, 98 - i * 3, 278 + i * 4, 94 - i * 4, '#f8e8b0'); }
  if (o.lamp !== false) { glow(c, 160, 30, 60, 20, '#f8e0a0', 0.2); R(c, 156, 24, 8, 6, '#f8e8b0'); }
  if (o.man) person(c, o.man, o.manX || 200, 152, { f: o.f == null ? -1 : o.f, s: 1, arm: o.arm || null });
}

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

/* ---- a train-cab view at night: the dark window frame, the rails converging, a signal far ahead. o: { sig ('R'|'G'|'Y'), sig2 (a second signal beyond), k (approach) } ---- */
function cabView(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#02030a', '#060a14', '#0c1220']); R(c, 0, 120, W, 120, '#08090a');
  const vx = 160, vy = 104, k = o.k || 0;
  for (const [a, b] of [[-0.9, -0.55], [0.55, 0.9]]) { L(c, vx + a * 4, vy, vx + a * 200, 200, '#5c5c58'); L(c, vx + b * 4, vy, vx + b * 200, 200, '#5c5c58'); }
  for (let i = 0; i < 8; i++) { const u = ((i / 8) + t * 0.3) % 1, yy = vy + u * u * 100, w = 4 + u * u * 300; R(c, vx - w / 2, yy, w, 1 + u * 3, '#1c1814'); }
  if (o.sig) { const s = 0.18 + k * 0.5; signalPost(c, vx + 40 + k * 60, vy + 4 + k * 20, o.sig, s, t); }
  if (o.sig2) signalPost(c, vx - 30, vy + 2, o.sig2, 0.16, t);
  R(c, 0, 0, W, 16, '#0c0c0c'); R(c, 0, 0, 22, H, '#0c0c0c'); R(c, W - 22, 0, 22, H, '#0c0c0c'); R(c, 0, 168, W, 72, '#121212'); R(c, 0, 168, W, 3, '#242424');
  for (let i = 0; i < 4; i++) { E(c, 70 + i * 50, 196, 10, 10, '#1c1c1c'); E(c, 70 + i * 50, 196, 7, 7, '#e8e0c8'); L(c, 70 + i * 50, 196, 70 + i * 50 + 5, 192, '#c82c2c'); }
}

/* ---- maps and boards ---- */
function joubanMap(c, t, o = {}) {
  bgF(c, '#0c1824', t); c.save(); c.globalAlpha = 0.45; PF(c, [0, 160, 60, 150, 120, 170, 200, 166, 250, 180, 320, 176, 320, 240, 0, 240], '#1c3c5c'); c.restore();
  const pts = [[50, 150, '上野'], [86, 130, '三河島'], [110, 116, '南千住'], [200, 82, '取手'], [258, 54, '水戸']];
  c.save(); c.strokeStyle = '#3c7cc8'; c.lineWidth = 3; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.restore();
  const k = o.k == null ? 1 : o.k;
  pts.forEach(([x, y, nm], i) => { if (i / (pts.length - 1) > k + 0.01) return; E(c, x, y, 4, 4, '#f0f0f0'); E(c, x, y, 2, 2, '#3c7cc8'); if (nm !== '南千住' || o.minami) TX(c, nm, x + 8, y - 8, nm === '三河島' ? '#f8e8b0' : '#c8d0e0', 16, '#000000'); });
  if (o.focus) { const [x, y] = pts[1]; c.save(); c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 4); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.strokeRect(x - 10, y - 10, 20, 20); c.restore(); }
}
function quakeMap(c, t) {
  bgF(c, '#0c1420', t); c.save(); c.globalAlpha = 0.5; PF(c, [150, 20, 190, 30, 210, 70, 200, 110, 170, 150, 140, 200, 110, 230, 90, 210, 120, 150, 140, 90], '#2c4c3c'); c.restore();
  const x = 160, y = 96, r = (t * 30) % 40; for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.5 * (1 - ((r + i * 13) % 40) / 40); c.strokeStyle = '#f8a040'; c.beginPath(); c.arc(x, y, (r + i * 13) % 40, 0, 6.28); c.stroke(); c.restore(); }
  E(c, x, y, 3, 3, '#f84030'); TX(c, '宮城県北部', x - 92, y - 8, '#f8c8a0', 16, '#000000'); E(c, 130, 150, 3, 3, '#f8e8b0'); TX(c, '東京', 138, 142, '#c8d0e0', 16, '#000000');
}
function delayBoard(c, t, o = {}) {
  bgF(c, '#14181c', t); R(c, 40, 50, 240, 110, '#0c0c0c'); R(c, 40, 50, 240, 3, '#3c3c3c');
  const rows = [['21:20', '取手', '遅れ'], ['21:31', '取手', '遅れ'], ['21:33', '水戸', '遅れ']];
  rows.forEach(([tm, ds, st], i) => { const y = 58 + i * 22; TX(c, tm, 52, y, '#f8c040', 16, null); TX(c, ds, 132, y, '#f0e8d8', 16, null); if (Math.sin(t * 4 + i) > -0.3) TX(c, st, 214, y, '#f86040', 16, null); });
}
// the timeline bar of the six minutes: 21:37 → 21:43
function sixMinutes(c, t, k, o = {}) {
  bgF(c, '#0c0c14', t); const x0 = 50, x1 = 270, y = 92;
  R(c, x0, y, x1 - x0, 6, '#2c2c34'); R(c, x0, y, (x1 - x0) * k, 6, '#c83c2c');
  TX(c, '21:37', x0 - 20, y + 10, '#f8e8b0', 16, null); TX(c, '21:43', x1 - 20, y + 10, '#f8e8b0', 16, null);
  E(c, x0, y + 3, 5, 5, '#f8e8b0'); if (k >= 1) E(c, x1, y + 3, 5, 5, '#f83030');
  const sec = Math.floor(k * 360), s = Math.floor(sec / 60) + '分' + String(sec % 60).padStart(2, '0') + '秒'; const sp = textSpr(s, 32, '#f8e8b0'); c.drawImage(sp, 160 - sp.width / 2, 46);
}
function courtRoom(c, t, o = {}) {
  bgF(c, '#2c241c', t); R(c, 0, 120, W, 120, '#1c160e'); R(c, 60, 66, 200, 54, '#5c3c24'); R(c, 60, 66, 200, 4, '#7c5434'); R(c, 150, 40, 20, 20, '#c8a048'); E(c, 160, 50, 6, 6, '#8c6c2c');
  for (let i = 0; i < 3; i++) person(c, JUDGE, 110 + i * 50, 110, { f: -1, s: 0.8 });
  R(c, 60, 104, 200, 16, '#4c301c');
}
// ATS: the cab warning bell box with a red lamp, and the trackside coil
function atsBox(c, t, o = {}) {
  bgF(c, '#141c24', t); R(c, 90, 56, 140, 90, '#3c4448'); R(c, 90, 56, 140, 4, '#5c6468'); R(c, 106, 74, 108, 28, '#0c0c0c');
  TX(c, 'ATS', 140, 78, '#f8e8b0', 16, null); const on = Math.sin(t * 6) > 0; E(c, 130, 124, 9, 9, on ? '#f83030' : '#5c1c1c'); if (on) glow(c, 130, 124, 20, 16, '#f83030', 0.4); E(c, 190, 124, 9, 9, '#c8c8c8'); E(c, 190, 124, 6, 6, '#8c8c8c');
  R(c, 40, 156, 240, 6, '#5c5c58'); R(c, 140, 150, 40, 8, '#c8a830'); TX(c, '地上の装置', 200, 130, '#c8d0e0', 16, null);
}
function memorial(c, t) {
  VG(c, 0, 0, W, 150, ['#1c2438', '#5c5c74', '#a8909c']); R(c, 0, 150, W, 90, '#3c3428');
  R(c, 140, 136, 40, 18, '#7c7c74'); R(c, 132, 150, 56, 8, '#6c6c64');
  E(c, 160, 92, 10, 12, '#a8a8a0'); PF(c, [146, 104, 174, 104, 180, 136, 140, 136], '#a8a8a0'); E(c, 160, 80, 6, 7, '#b8b8b0'); E(c, 160, 70, 3, 3, '#b8b8b0'); E(c, 160, 84, 12, 2, '#8c8c84');
  for (let i = 0; i < 4; i++) { const fx = 112 + i * 32; R(c, fx, 140, 4, 14, '#5c7c3c'); E(c, fx + 2, 138, 4, 3, i % 2 ? '#f8f0f0' : '#f8e060'); }
  for (let i = 0; i < 3; i++) { const sx = 150 + i * 10; R(c, sx, 144, 1, 8, '#c8c0b0'); c.save(); c.globalAlpha = 0.3; L(c, sx, 144, sx + Math.sin(t + i) * 4, 120, '#d8d8d8'); c.restore(); }
}
// the unknown victim: an outline with a string of beads in the hand (no face)
function unknownMan(c, t) {
  bgF(c, '#0c0c12', t); c.save(); c.globalAlpha = 0.85; E(c, 160, 70, 16, 18, '#2c2c34'); PF(c, [134, 92, 186, 92, 196, 170, 124, 170], '#2c2c34'); c.restore();
  c.save(); c.strokeStyle = '#8c8c9c'; c.setLineDash([2, 2]); c.strokeRect(130, 50, 60, 124); c.restore();
  TX(c, '?', 154, 60, '#8c8c9c', 32, null);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; E(c, 196 + Math.cos(a) * 8, 140 + Math.sin(a) * 6, 2, 2, '#c8a878'); }
}
// a stage microphone and a curtain (the manzai pair)
function manzaiStage(c, t) {
  VG(c, 0, 0, W, H, ['#3c0c10', '#1c0608']); for (let i = 0; i < 10; i++) R(c, i * 32, 0, 16, 170, '#4c1014'); R(c, 0, 160, W, 80, '#3c2818'); R(c, 0, 160, W, 3, '#5c4028');
  R(c, 158, 96, 4, 64, '#8c8c8c'); E(c, 160, 92, 6, 8, '#3c3c3c'); E(c, 160, 92, 4, 6, '#5c5c5c'); c.save(); c.globalAlpha = 0.18; PF(c, [140, 0, 180, 0, 230, 160, 90, 160], '#f8f0d0'); c.restore();
}

/* ---- cast (1962) ---- */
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
const FACE = { phone: o => manFace('ph', Object.assign({ cap: true, skin: '#e0c0a0' }, o)) };
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
