/* ================= 記録 #049 全日空羽田沖墜落事故: helpers, places, props, cast ================= */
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

function b727(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const wh = '#f0f0ec', gy = '#b8bcc0', bl = '#2c4c9c';
  PF(c, [0, 0, -6, -5, -16, -7, -86, -7, -96, -4, -96, 4, -86, 6, -14, 6, -4, 4], wh); // fuselage
  R(c, -86, -1, 80, 2, bl); PF(c, [0, 0, -6, -5, -12, -6, -10, -2], '#3c4c5c'); // cheat line, cockpit glass
  for (let i = 0; i < 14; i++) R(c, -20 - i * 5, -4, 2, 2, '#3c4c5c');
  PF(c, [-40, 3, -58, 3, -70, 10, -62, 10], gy); // wing (far side, swept)
  PF(c, [-76, -7, -92, -7, -100, -26, -94, -26], wh); R(c, -100, -27, 14, 2, gy); // fin + T-tail
  if (!o.noStab) PF(c, [-98, -27, -108, -27, -104, -24, -94, -24], gy); else PF(c, [-98, -27, -102, -27, -100, -24, -94, -24], gy);
  R(c, -90, -6, 16, 5, gy); E(c, -74, -3.5, 2, 2.5, '#3c3c3c'); // side engine pod + intake
  R(c, -88, -11, 10, 4, gy); // centre engine intake on top
  c.restore();
  if (o.trail) for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = 0.5 - i * 0.1; R(c, x - (100 + i * 30) * s, y - 4 * s, 30 * s, 2, '#ffffff'); c.restore(); }
}
/* ---- F-86F Sabre, side view, nose to the right. x = nose, y = centre. o: { tilt, noWing } ---- */
// the 727 at night: the same body, darkened, with lit cabin windows, red/green nav lights and the flashing beacon
function b727N(c, t, x, y, s = 1, o = {}) {
  b727(c, x, y, s, o); c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  c.globalAlpha = 0.55; PF(c, [0, 0, -6, -5, -16, -7, -86, -7, -96, -4, -96, 4, -86, 6, -14, 6, -4, 4], '#06081c'); PF(c, [-76, -7, -92, -7, -100, -26, -94, -26], '#06081c'); c.globalAlpha = 1;
  for (let i = 0; i < 14; i++) R(c, -20 - i * 5, -4, 2, 2, '#f8e8a0');
  R(c, -66, 9, 2, 2, '#f83030'); if (Math.sin(t * 6) > 0.6) { R(c, -50, -9, 2, 2, '#f84040'); glow(c, -49, -8, 8, 6, '#f84040', 0.5); }
  if (o.land) { glow(c, 6, 2, 30, 8, '#f8f0c8', 0.35); }
  c.restore();
}

/* ---- night over Tokyo Bay, side view: deep sky with stars, a thin band of city lights at the horizon, the dark sea with glints.
   o: { sea (y of the horizon, default 132), fire (a fireball on the sea at x), calm } ---- */
function nightBay(c, t, o = {}) {
  const hy = o.sea || 132;
  c.drawImage(cached('nB' + hy, () => { const [cv, x] = mk(W, H);
    VG(x, 0, 0, W, hy, ['#02040c', '#060c20', '#101c38']); for (let i = 0; i < 60; i++) P(x, hash(i) * W, hash(i + 9) * (hy - 30), i % 7 ? '#8c94b0' : '#e8ecf8');
    R(x, 0, hy, W, H - hy, '#04070e'); for (let i = 0; i < 160; i++) { const px = hash(i + 50) * W, py = hy - 1 - hash(i + 80) * 4; P(x, px, py, ['#f8e0a0', '#f8f0d0', '#e8a060', '#c8d8f8'][i % 4]); }
    for (let i = 0; i < 14; i++) R(x, hash(i + 3) * W, hy - 8 - hash(i + 5) * 10, 2, 8 + hash(i + 6) * 10, '#0c1428');
    return cv; }), 0, 0);
  for (let i = 0; i < 30; i++) { const gx = (hash(i) * W + t * 4) % W, gy = hy + 6 + hash(i + 2) * (H - hy - 10); if (Math.sin(t * 2 + i) > 0.4) R(c, gx, gy, 3, 1, '#1c2c4c'); }
  if (o.fire != null) { const fx = o.fire, k = o.fk == null ? 1 : o.fk; glow(c, fx, hy + 2, 40 * k, 16 * k, '#f86020', 0.5 * k); E(c, fx, hy, 8 * k, 4 * k, '#f8a040'); c.save(); c.globalAlpha = 0.5 * k; for (let i = 0; i < 6; i++) R(c, fx - 14 + Math.sin(t * 3 + i) * 4 - i, hy + 4 + i * 4, 28 - i * 3, 1, '#f8a040'); c.restore(); }
}

/* ---- Tokyo Bay from above (map). Points: Haneda (with runway 33R), Chiba, Kisarazu, the Edogawa point; the IFR way round by Kisarazu (dashed),
   the VFR short cut over the bay (o.cut), the flight's dot (o.pos 0..1 along the short cut), the place the wing was found (o.wing), the blip lost (o.lost) ---- */
const BAY = { 羽田: [100, 84], 千葉: [236, 70], 木更津: [214, 134], 江戸川: [150, 50], 東: [304, 78] };
function bayMap(c, t, o = {}) {
  c.drawImage(cached('bayM2', () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, '#0c2440');
    PF(x, [0, 0, 320, 0, 320, 56, 262, 62, 246, 72, 236, 70, 214, 58, 190, 52, 150, 44, 124, 52, 106, 70, 98, 84, 86, 100, 70, 122, 54, 146, 36, 170, 0, 186], '#2c3c2c');
    PF(x, [320, 56, 320, 200, 230, 190, 218, 160, 210, 140, 220, 120, 228, 100, 244, 82, 262, 66], '#2c3c2c');
    for (let i = 0; i < 50; i++) P(x, 110 + hash(i) * 100, 70 + hash(i + 4) * 90, '#14304c'); return cv; }), 0, 0);
  // Haneda: two crossing runways
  c.save(); c.translate(BAY.羽田[0], BAY.羽田[1]); c.rotate(-0.5); R(c, -16, -2, 32, 4, '#8c8c84'); c.restore(); R(c, BAY.羽田[0] - 2, BAY.羽田[1] - 12, 4, 24, '#a8a8a0');
  for (const k of ['羽田', '千葉', '木更津']) { const [px, py] = BAY[k]; E(c, px, py, 3, 3, '#f8e8b0'); }
  TX(c, '羽田', BAY.羽田[0] - 44, BAY.羽田[1] + 8, '#f8e8b0', 16, '#000000'); if (o.chiba !== false) TX(c, '千葉', BAY.千葉[0] + 4, BAY.千葉[1] - 22, '#f8e8b0', 16, '#000000'); TX(c, '木更津', BAY.木更津[0] + 8, BAY.木更津[1] - 10, '#f8e8b0', 16, '#000000');
  if (o.edo) { const [px, py] = BAY.江戸川; R(c, px - 3, py - 3, 6, 6, '#f8c060'); TX(c, '江戸川', px + 6, py + 2, '#f8c060', 16, '#000000'); }
  const dash = (pts, col, k = 1) => { c.save(); c.strokeStyle = col; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); const n = pts.length - 1; for (let i = 1; i <= n; i++) { const u = Math.min(1, Math.max(0, k * n - (i - 1))); if (u <= 0) break; c.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); } c.stroke(); c.restore(); };
  if (o.ifr) dash([BAY.東, BAY.千葉, [248, 108], BAY.木更津, [150, 116], BAY.羽田], '#8cb8f8', o.ifr);
  if (o.cut) { const k = o.cut, a = BAY.千葉, b = [124, 96]; c.save(); c.strokeStyle = '#f8a060'; c.lineWidth = 2; c.beginPath(); c.moveTo(BAY.東[0], BAY.東[1]); c.lineTo(a[0], a[1]); c.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); c.stroke(); c.restore(); }
  if (o.pos != null) { const a = BAY.千葉, b = [124, 96], u = o.pos, px = u < 0 ? lerp(BAY.東[0], a[0], u + 1) : lerp(a[0], b[0], u), py = u < 0 ? lerp(BAY.東[1], a[1], u + 1) : lerp(a[1], b[1], u);
    if (!o.lost || Math.sin(t * 8) > 0) { R(c, px - 3, py - 3, 6, 6, o.lost ? '#f84040' : '#f8f0c8'); glow(c, px, py, 10, 10, o.lost ? '#f84040' : '#f8f0c8', 0.4); } }
  if (o.wing) { const wx = 186, wy = 116; c.save(); c.strokeStyle = '#f84040'; c.lineWidth = 2; c.beginPath(); c.moveTo(wx - 5, wy - 5); c.lineTo(wx + 5, wy + 5); c.moveTo(wx + 5, wy - 5); c.lineTo(wx - 5, wy + 5); c.stroke(); c.restore(); }
}

/* ---- the control tower cab at night: slanted windows on the dark airfield (runway edge lights), a console, the controller at the mic.
   o: { call (radio waves from the mic), look (the controller standing, looking out), lights (the runway lights row) } ---- */
const CTRL = { id: 'ct', top: 'jacket', coat: '#2c3444', shirt: '#e8e4d8', tie: '#1c2434', pants: '#2c2c34', shoes: '#141414', skin: '#e0c0a0', hair: '#1c1814', hairStyle: 'short' };
const CTRL2 = Object.assign({}, CTRL, { id: 'ct2', coat: '#3c3c44', skin: '#dcb898', hair: '#3c3c3c' });
function towerCab(c, t, o = {}) {
  VG(c, 0, 0, W, 110, ['#02040c', '#08102a']); for (let i = 0; i < 30; i++) P(c, hash(i) * W, hash(i + 3) * 60, '#8c94b0');
  R(c, 0, 96, W, 16, '#06080c'); for (let i = 0; i < 28; i++) { const x = 10 + i * 11; R(c, x, 100, 2, 1, i % 2 ? '#f8e8a0' : '#f8f0c8'); } for (let i = 0; i < 14; i++) R(c, 30 + i * 20, 106, 2, 1, '#5cc85c');
  if (o.jal) { const u = (t * 0.06) % 1; R(c, lerp(300, 200, u), 58 + u * 20, 2, 2, '#f8f0c8'); if (Math.sin(t * 6) > 0.5) R(c, lerp(300, 200, u) + 3, 56 + u * 20, 2, 2, '#f84040'); }
  for (const mx of [0, 80, 160, 240]) R(c, mx, 0, 4, 112, '#1c1c22'); R(c, 0, 0, W, 6, '#1c1c22');
  R(c, 0, 112, W, 128, '#1c1e24'); R(c, 0, 118, W, 30, '#2c3038'); R(c, 0, 118, W, 2, '#4c5058');
  for (let i = 0; i < 12; i++) R(c, 20 + i * 24, 124, 14, 6, i === 5 && Math.sin(t * 5) > 0 ? '#f8c040' : '#3c6c4c');
  R(c, 186, 104, 3, 16, '#3c3c3c'); E(c, 187, 102, 4, 3, '#5c5c5c');
  if (o.look) person(c, CTRL, 150, 158, { f: -1, s: 1.05, flip: true }); else person(c, CTRL, 172, 160, { f: -1, s: 1.05, arm: 'reach', flip: true });
  if (o.two) person(c, CTRL2, 250, 160, { f: -1, s: 1, flip: true });
  if (o.call) waves(c, t, 194, 100, '#f8e060', 4);
}
function waves(c, t, x, y, col = '#f8e060', n = 4) { for (let i = 0; i < n; i++) { const u = (t * 0.8 + i / n) % 1; c.save(); c.globalAlpha = 0.7 * (1 - u); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 6 + u * 50, -0.8, 0.8); c.stroke(); c.restore(); } }

/* ---- the 727 cockpit by night, from behind the pilots: dark windows with the city lights and the bay, glowing instruments ---- */
function cockpit(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#02040c', '#0c1428']); R(c, 0, 92, W, 30, '#04070e'); for (let i = 0; i < 90; i++) P(c, hash(i) * W, 90 + hash(i + 3) * 4, ['#f8e0a0', '#f8f0d0', '#e8a060'][i % 3]);
  PF(c, [0, 0, 320, 0, 320, 30, 250, 40, 160, 34, 70, 40, 0, 30], '#141418'); PF(c, [0, 120, 70, 100, 250, 100, 320, 120, 320, 240, 0, 240], '#1c1c22');
  R(c, 60, 34, 6, 70, '#141418'); R(c, 254, 34, 6, 70, '#141418'); R(c, 157, 34, 6, 70, '#141418');
  for (let i = 0; i < 10; i++) { E(c, 90 + i * 16, 114, 5, 5, '#0c0c0c'); E(c, 90 + i * 16, 114, 3, 3, '#c8e8a0'); glow(c, 90 + i * 16, 114, 6, 6, '#a8f8a0', 0.15); }
  for (const yx of [110, 210]) { E(c, yx, 150, 12, 14, '#2c241c'); R(c, yx - 12, 162, 24, 30, '#2c3444'); R(c, yx - 9, 136, 18, 6, '#141414'); }
}
/* ---- a radar scope: green disc, rotating sweep, range rings, the blip at (bx, by) relative to the centre; o.lost hides it ---- */
function radarScope(c, t, o = {}) {
  bgF(c, '#0c1010', t); R(c, 0, 150, W, 90, '#141818'); const cx = 160, cy = 98, r = 54;
  E(c, cx, cy, r + 8, r + 8, '#2c3030'); E(c, cx, cy, r, r, '#041c0c'); for (const k of [0.33, 0.66, 1]) { c.save(); c.strokeStyle = '#0c4c24'; c.beginPath(); c.arc(cx, cy, r * k, 0, Math.PI * 2); c.stroke(); c.restore(); }
  L(c, cx - r, cy, cx + r, cy, '#0c4c24'); L(c, cx, cy - r, cx, cy + r, '#0c4c24');
  const a = t * 1.6; c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#5cf88c'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.stroke(); c.restore();
  E(c, cx, cy, 2, 2, '#5cf88c');
  if (!o.lost && o.blip) { const [bx, by] = o.blip, ang = Math.atan2(by, bx), d = ((a - ang) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2), fade = Math.max(0.25, 1 - d / 5); c.save(); c.globalAlpha = fade; R(c, cx + bx - 2, cy + by - 2, 4, 4, '#c8f8c8'); c.restore(); }
  if (o.other) { const [bx, by] = o.other; R(c, cx + bx - 1, cy + by - 1, 3, 3, '#7cc88c'); }
}

/* ---- Chitose in the snow, evening: terminal, the 727 at the gate, snowfall; o.sculpt: a snow sculpture of the festival instead ---- */
function chitose(c, t, o = {}) {
  VG(c, 0, 0, W, 130, ['#1c2440', '#4c5478', '#8c8ca8']); R(c, 0, 128, W, 112, '#c8ccd8'); R(c, 0, 128, W, 2, '#e8ecf0');
  if (o.sculpt) { for (let i = 0; i < 3; i++) { const sx = 60 + i * 100, h = 30 + (i % 2) * 18; PF(c, [sx - 30, 130, sx - 24, 130 - h, sx - 8, 128 - h - 14, sx + 10, 128 - h - 10, sx + 24, 130 - h + 4, sx + 30, 130], '#e8ecf4'); R(c, sx - 34, 128, 68, 4, '#d8dce8'); glow(c, sx, 130 - h / 2, 40, 20, '#f8e0a0', 0.15); }
    for (let i = 0; i < 8; i++) person(c, i % 2 ? PASS1 : PASS2, 20 + i * 40, 176, { f: -1, s: 0.7, flip: i % 3 === 0 }); }
  else { R(c, 10, 88, 130, 40, '#8c8478'); R(c, 10, 88, 130, 4, '#5c5448'); for (let i = 0; i < 10; i++) R(c, 16 + i * 12, 98, 8, 10, '#f8e0a0'); R(c, 104, 64, 14, 24, '#8c8478'); R(c, 100, 60, 22, 6, '#3c4c5c');
    b727(c, o.x == null ? 300 : o.x, 128, 1.2, {}); for (let i = 0; i < 8; i++) R(c, i * 44 + ((-t * 10) % 44), 160, 22, 2, '#e8d040'); }
  for (let i = 0; i < 60; i++) { const sx = (hash(i) * W + Math.sin(t + i) * 6) % W, sy = (hash(i + 7) * H + t * 18) % H; P(c, sx, sy, '#f0f4f8'); }
}

/* ---- the cabin, looking aft: rows of seats, passengers' heads, the night windows ---- */
function cabin(c, t, o = {}) {
  bgF(c, '#2c2c34', t); R(c, 0, 0, W, 40, '#e8e4d8'); PF(c, [0, 40, 320, 40, 290, 70, 30, 70], '#d8d4c8');
  for (const sx of [0, 1]) for (let i = 0; i < 4; i++) R(c, sx ? 270 - i * 6 : 30 + i * 6, 70 + i * 18, 14, 10, '#0c1020');
  for (let r = 0; r < 4; r++) { const y = 150 - r * 22, k = 1 - r * 0.15; for (let i = 0; i < 3; i++) { const x1 = 160 - 30 * k - i * 34 * k, x2 = 160 + 30 * k + i * 34 * k; for (const x of [x1, x2]) { R(c, x - 14 * k, y - 26 * k, 28 * k, 30 * k, '#3c5c9c'); R(c, x - 14 * k, y - 26 * k, 28 * k, 6 * k, '#e8e4d8'); E(c, x, y - 30 * k, 6 * k, 7 * k, ['#1c1814', '#3c2c1c', '#5c5c5c'][(r + i) % 3]); } } }
  R(c, 150, 70, 20, 100, '#4c4c58'); R(c, 0, 168, W, 72, '#3c3c4c');
}

/* ---- the clock on the flight engineer's panel, stopped at 19:05:12 (a photograph-style card, sepia) ---- */
function clockStop(c, t, o = {}) {
  bgF(c, '#141210', t); R(c, 80, 40, 160, 120, '#3c3830'); R(c, 84, 44, 152, 112, '#2c2824');
  const cx = 160, cy = 100; E(c, cx, cy, 44, 44, '#1c1a18'); E(c, cx, cy, 40, 40, '#d8d0b8'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; R(c, cx + Math.sin(a) * 34 - 1, cy - Math.cos(a) * 34 - 1, 3, 3, '#1c1814'); }
  const hand = (a, len, w, col) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); c.stroke(); c.restore(); };
  hand((7 + 5 / 60) / 12 * Math.PI * 2, 20, 3, '#1c1814'); hand(5.2 / 60 * Math.PI * 2, 30, 2, '#1c1814'); hand(12 / 60 * Math.PI * 2, 34, 1, '#c83c2c'); E(c, cx, cy, 3, 3, '#1c1814');
  c.save(); c.globalAlpha = 0.18; R(c, 80, 40, 160, 120, '#c8a060'); c.restore();
}

/* ---- the sea by night: searchlights sweeping, boats with lamps; o.wing: a piece of wing with the airline mark floating ---- */
function searchSea(c, t, o = {}) {
  nightBay(c, t, { sea: 100 });
  for (let i = 0; i < 3; i++) { const bx = 40 + i * 110 + Math.sin(t * 0.3 + i) * 6; R(c, bx, 112, 40, 10, '#2c2c34'); R(c, bx + 10, 102, 16, 10, '#3c3c44'); R(c, bx + 24, 100, 3, 3, '#f8f0c8');
    const a = -2.2 + Math.sin(t * 0.7 + i * 2) * 0.6; c.save(); c.globalAlpha = 0.18; c.fillStyle = '#f8f0c8'; c.beginPath(); c.moveTo(bx + 25, 101); c.lineTo(bx + 25 + Math.cos(a - 0.12) * 200, 101 + Math.sin(a - 0.12) * 200); c.lineTo(bx + 25 + Math.cos(a + 0.12) * 200, 101 + Math.sin(a + 0.12) * 200); c.closePath(); c.fill(); c.restore(); }
  if (o.heli) { const hx = 240 + Math.sin(t * 0.4) * 30; R(c, hx - 12, 40, 24, 8, '#3c3c44'); L(c, hx - 24, 37, hx + 24, 37, '#8c8c8c'); c.save(); c.globalAlpha = 0.15; c.fillStyle = '#f8f0c8'; c.beginPath(); c.moveTo(hx, 48); c.lineTo(hx - 30, 140); c.lineTo(hx + 30, 140); c.closePath(); c.fill(); c.restore(); }
  if (o.wing) { const wx = 170, wy = 150 + Math.sin(t * 1.5) * 2; PF(c, [wx - 40, wy, wx + 40, wy - 6, wx + 44, wy + 2, wx - 36, wy + 8], '#c8ccd0'); R(c, wx - 6, wy - 2, 18, 4, '#2c4c9c'); glow(c, wx, wy, 50, 14, '#f8f0c8', 0.25); }
}
/* ---- salvage by day: grey rough sea, a crane barge lifting a piece of the fuselage, divers' bubbles ---- */
function salvage(c, t, o = {}) {
  VG(c, 0, 0, W, 110, ['#5c6474', '#8c94a0']); R(c, 0, 110, W, 130, '#3c4c5c'); for (let i = 0; i < 30; i++) { const wx = (hash(i) * W + t * 10) % W, wy = 116 + hash(i + 2) * 110; R(c, wx, wy, 10, 1, '#7c8c9c'); }
  R(c, 40, 120, 150, 18, '#4c4c4c'); R(c, 40, 118, 150, 3, '#6c6c6c'); L(c, 140, 118, 210, 40, '#c8a030', 3); L(c, 210, 40, 210, 90, '#3c3c3c');
  const lift = o.k == null ? 0.5 : o.k; R(c, 196, lerp(120, 82, lift), 30, 14, '#b8bcc0'); R(c, 196, lerp(120, 82, lift) + 5, 30, 2, '#2c4c9c');
  for (let i = 0; i < 6; i++) { const u = (t * 0.6 + i / 6) % 1; E(c, 250 + (i % 3) * 8, 200 - u * 80, 2, 2, '#a8c0d8'); }
  for (let i = 0; i < 3; i++) person(c, i ? CREW : DIVER, 60 + i * 30, 120, { f: -1, s: 0.7 });
}
const DIVER = { id: 'dv', top: 'uniform', coat: '#141414', pants: '#141414', shoes: '#141414', skin: '#d8b090', hair: '#141414', hat: 'cap', hatCol: '#141414' };
const CREW = { id: 'cw', top: 'uniform', coat: '#2c3c5c', pants: '#2c3c5c', shoes: '#141414', skin: '#d8b090', hair: '#1c1814', hat: 'helmet', hatCol: '#e8e8e8' };
/* ---- the hangar: wreckage laid out in rows on the floor under lamps; o.years: dust and a calendar going by ---- */
function hangar(c, t, o = {}) {
  bgF(c, '#24262a', t); PF(c, [0, 0, 320, 0, 320, 40, 160, 10, 0, 40], '#1c1e22'); R(c, 0, 130, W, 110, '#3c3c3c');
  for (let i = 0; i < 4; i++) { R(c, 40 + i * 74, 34, 20, 4, '#8c8c84'); c.save(); c.globalAlpha = 0.12; c.fillStyle = '#f8f0c8'; c.beginPath(); c.moveTo(42 + i * 74, 38); c.lineTo(10 + i * 74, 200); c.lineTo(90 + i * 74, 200); c.closePath(); c.fill(); c.restore(); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x = 30 + i * 40 + r * 8, y = 140 + r * 22, w = 14 + hash(i + r * 7) * 18; PF(c, [x, y, x + w, y - 4 - hash(i) * 4, x + w + 4, y + 6, x + 2, y + 8], ['#b8bcc0', '#a8acb0', '#8c9094'][(i + r) % 3]); if ((i + r) % 4 === 0) R(c, x + 3, y, w - 4, 2, '#2c4c9c'); }
  R(c, 150, 96, 28, 34, '#8c9094'); E(c, 164, 96, 14, 10, '#6c7074'); E(c, 164, 96, 8, 6, '#2c2c2c');
  if (o.dust) { c.save(); c.globalAlpha = 0.25 * o.dust; R(c, 0, 130, W, 110, '#8c8478'); c.restore(); }
}
/* ---- the investigation room: a long table, the team; o.split: two sides, o.leave: one man walking out the door ---- */
const INV = ['#3c3c44', '#4c4438', '#2c3440', '#44443c', '#3c3440'].map((col, i) => ({ id: 'iv' + i, top: 'jacket', coat: col, shirt: '#e8e4d8', tie: ['#5c2c2c', '#2c3c5c', '#3c3c3c'][i % 3], pants: '#2c2c30', shoes: '#141414', skin: i % 2 ? '#dcb898' : '#e0c0a0', hair: i === 2 ? '#8c8c8c' : '#1c1814', hairStyle: 'short', glasses: i === 0 || i === 3 }));
function teamRoom(c, t, o = {}) {
  bgF(c, '#3c3428', t); R(c, 0, 128, W, 112, '#2c241c'); R(c, 230, 50, 40, 78, '#5c4c34'); R(c, 232, 52, 36, 76, o.leave ? '#141008' : '#4c3c28');
  R(c, 30, 60, 120, 50, '#e8e4d8'); for (let i = 0; i < 4; i++) R(c, 38, 68 + i * 9, 80 - i * 10, 2, '#5c5448'); b727Top(c, 128, 96, -0.4, 0.8, '#5c6c8c');
  const n = o.leave ? 4 : 5; for (let i = 0; i < n; i++) person(c, INV[i], 40 + i * 40 + (o.split && i >= 2 ? 24 : 0), 160, { f: -1, s: 0.95, arm: o.split && i === 1 ? 'point' : null, flip: o.split && i >= 2 });
  R(c, 20, 142, 200, 8, '#5c4430'); for (let i = 0; i < 5; i++) R(c, 30 + i * 40, 138, 18, 4, '#e8e4d8');
  if (o.leave) person(c, INV[4], 250, 130, { f: Math.floor(t * 3) % 2, s: 0.85, flip: false });
}
function b727Top(c, x, y, a, s = 1, col = '#f0f0ec') { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); R(c, -16, -1.5, 18, 3, col); PF(c, [-2, 0, -9, -12, -11, -12, -7, 0, -11, 12, -9, 12], col); PF(c, [-13, 0, -16, -5, -17, -5, -16, 0, -17, 5, -16, 5], col); c.restore(); }

/* ---- the black box that was not there: an orange box drawn in dashed outline, a red cross ---- */
function noBox(c, t, o = {}) {
  bgF(c, '#141820', t); c.save(); c.strokeStyle = '#f8a040'; c.lineWidth = 2; c.setLineDash([5, 4]); c.strokeRect(110, 64, 100, 64); c.restore();
  c.save(); c.globalAlpha = 0.25; R(c, 110, 64, 100, 64, '#f8a040'); c.restore(); TX(c, 'FLIGHT', 132, 76, '#f8c080', 16, null); TX(c, 'RECORDER', 124, 96, '#f8c080', 16, null);
  if (o.have) { c.save(); R(c, 110, 64, 100, 64, '#e87c20'); R(c, 110, 64, 100, 4, '#f8a040'); c.restore(); TX(c, 'FLIGHT', 132, 76, '#1c1814', 16, null); TX(c, 'RECORDER', 124, 96, '#1c1814', 16, null); }
  if (o.cross) { const k = eOut(sg(t, o.cross, o.cross + 0.3)); c.save(); c.globalAlpha = k; c.strokeStyle = '#f83030'; c.lineWidth = 5; c.beginPath(); c.moveTo(100, 54); c.lineTo(220, 138); c.moveTo(220, 54); c.lineTo(100, 138); c.stroke(); c.restore(); }
}
/* ---- the final report: a bound cover, then the stamp; o.stamp time ---- */
function reportDoc(c, t, o = {}) {
  bgF(c, '#1c1814', t); R(c, 0, 140, W, 100, '#2c2418'); R(c, 100, 44, 120, 110, '#d8d0b8'); R(c, 100, 44, 120, 4, '#8c8470'); R(c, 100, 44, 4, 110, '#a89c84');
  if (!o.drafts) { TX(c, '事故調査', 128, 56, '#1c1814', 16, null); TX(c, '報告書', 136, 76, '#1c1814', 16, null); } for (let i = 0; i < 4; i++) R(c, 116, 104 + i * 9, 88 - (i % 2) * 20, 2, '#8c8470');
  if (o.drafts) for (let i = 0; i < 5; i++) { R(c, 16 + i * 12, 150 - i * 6, 70, 46, '#ece4cc'); R(c, 16 + i * 12, 150 - i * 6, 70, 3, '#c8c0a8'); }
  if (o.stamp != null && t > o.stamp) { const k = eOut(sg(t, o.stamp, o.stamp + 0.25)); c.save(); c.translate(160, 118); c.rotate(-0.12); c.scale(2 - k, 2 - k); c.globalAlpha = k; c.strokeStyle = '#c81818'; c.lineWidth = 3; c.strokeRect(-46, -15, 92, 30); TX(c, '原因不明', -32, -9, '#c81818', 16, null); c.restore(); }
}
/* ---- the three engines seen from behind (a rear view of the tail), engine 3 (right on the aircraft, left on screen from behind? keep: right of screen) pulled away ---- */
function enginesRear(c, t, o = {}) {
  bgF(c, '#101820', t); const cx = 160, cy = 100;
  R(c, cx - 4, cy - 70, 8, 70, '#b8bcc0'); R(c, cx - 50, cy - 72, 100, 5, '#a8acb0'); E(c, cx, cy, 24, 22, '#d8dce0'); E(c, cx, cy - 22, 12, 10, '#c8ccd0'); E(c, cx, cy - 22, 7, 6, '#2c2c2c');
  const eng = (x, y, lab, off) => { c.save(); c.translate(x + off, y + off * 0.3); E(c, 0, 0, 14, 12, '#c8ccd0'); E(c, 0, 0, 9, 8, '#2c2c2c'); E(c, 0, 0, 4, 3, '#5c5c5c'); c.restore(); TX(c, lab, x + off - 6, y + 18 + off * 0.3, '#f8e8b0', 16, '#000000'); };
  eng(cx - 44, cy, '1', 0); TX(c, '2', cx - 4, cy + 26, '#f8e8b0', 16, '#000000');
  const off = o.off ? 40 * eOut(sg(t, o.off, o.off + 1.2)) : 0; if (!off) { R(c, cx + 24, cy - 3, 8, 6, '#a8acb0'); } eng(cx + 44, cy, '3', off);
  if (o.shake) { for (let i = 0; i < 3; i++) TX(c, '〜', cx + 64 + i * 10, cy - 30 + (i % 2) * 4, '#f8c060', 16, null); }
}
/* ---- the wing in section from the side, the ground spoiler panel rising (k 0..1); airflow lines breaking up behind it ---- */
function spoilerDiag(c, t, k = 0) {
  bgF(c, '#0c1420', t); const y = 104;
  PF(c, [60, y, 80, y - 10, 140, y - 14, 220, y - 8, 270, y, 220, y + 4, 140, y + 6, 80, y + 4], '#c8ccd0');
  c.save(); c.translate(200, y - 9); c.rotate(-k * 0.9); R(c, 0, -2, 34, 4, '#f8a040'); c.restore();
  for (let i = 0; i < 5; i++) { const ly = y - 40 + i * 9; c.save(); c.strokeStyle = '#8cb8f8'; c.globalAlpha = 0.7; c.beginPath(); c.moveTo(20, ly); for (let x = 20; x < 300; x += 6) { const behind = x > 210 && i < 3; c.lineTo(x, ly + (behind ? Math.sin(x * 0.3 + t * 8 + i) * 6 * k : 0) + (x > 60 && x < 270 ? -Math.sin((x - 60) / 210 * Math.PI) * (6 - i) : 0)); } c.stroke(); c.restore(); }
  TX(c, 'スポイラー', 100, 68, '#f8c080', 16, '#000000'); L(c, 180, 78, 204, 92, '#f8c080');
}
/* ---- the airline advert: a poster with the jet and big numbers ---- */
function adPoster(c, t, o = {}) {
  bgF(c, '#2c2420', t); R(c, 0, 150, W, 90, '#1c1814'); R(c, 70, 40, 180, 110, '#e8e0c8'); R(c, 70, 40, 180, 26, '#2c4c9c');
  TX(c, 'ジェットで', 80, 44, '#f8f8f0', 16, null); b727(c, 200, 84, 0.8, {});
  TX(c, o.osaka ? '東京−大阪' : '東京−札幌', 84, 102, '#1c1814', 16, null); const s = textSpr(o.osaka ? '30分' : '60分', 32, '#c81818'); c.drawImage(s, 160, 110);
  if (o.cross) { c.save(); c.strokeStyle = '#c81818'; c.lineWidth = 4; c.beginPath(); c.moveTo(64, 36); c.lineTo(256, 154); c.stroke(); c.restore(); }
}
/* ---- a pressure altimeter dial: the needle reads high, a ghost needle shows the true height lower (o.k shows the gap) ---- */
function altimeter(c, t, o = {}) {
  bgF(c, '#141414', t); const cx = 160, cy = 98; E(c, cx, cy, 50, 50, '#2c2c2c'); E(c, cx, cy, 44, 44, '#0c0c0c');
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; R(c, cx + Math.sin(a) * 36 - 1, cy - Math.cos(a) * 36 - 1, 3, 3, '#e8e8e0'); }
  const nd = (a, col) => { c.save(); c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * 34, cy - Math.cos(a) * 34); c.stroke(); c.restore(); };
  const k = o.k || 0; if (k > 0) { c.save(); c.globalAlpha = k; nd(0.9 - 0.5 * k, '#f84040'); c.restore(); } nd(0.9, '#e8e8e0'); E(c, cx, cy, 4, 4, '#5c5c5c');
}
/* ---- 1966, five accidents: a strip of five small cards; o.n how many shown, the first highlighted ---- */
function fiveCards(c, t, n = 5) {
  bgF(c, '#141820', t); const lab = ['2月', '3月', '3月', '8月', '11月'];
  for (let i = 0; i < Math.min(5, n); i++) { const x = 44 + i * 50, y = 100; R(c, x, y, 40, 54, i === 0 ? '#e8d8b0' : '#8c8c94'); b727Top(c, x + 24, y + 22, -0.6, 0.9, i === 0 ? '#2c4c9c' : '#3c3c44'); TX(c, lab[i], x + 4, y + 34, '#1c1814', 16, null); }
}

/* ---- cast (1966) ---- */
const PASS1 = { id: 'pa1', top: 'jacket', coat: '#5c5c64', shirt: '#e8e4d8', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#3c3c3c', hairStyle: 'short' };
const PASS2 = { id: 'pa2', top: 'jacket', coat: '#7c6c5c', shirt: '#e8e4d8', tie: '#5c3c3c', pants: '#4c4438', shoes: '#1c1c1c', skin: '#dcb898', hair: '#8c8c8c', hairStyle: 'short' };
const PASS3 = { id: 'pa3', top: 'dress', coat: '#8c3c4c', skin: '#ecd0b8', hair: '#2c1c14', hairStyle: 'long', shoes: '#1c1c1c' };
// the tower controller with his headset: the one who keeps calling (seen in the tower scenes and the thumbnail)
function ctrlFace(id, o = {}) {
  return SPR('ctF' + id + (o.blink || 0) + (o.worry ? 'w' : ''), 48, 48, c => {
    const sk = '#e0c0a0', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#2c3444'); PF(c, [19, 37, 24, 46, 29, 37], '#e8e4d8'); R(c, 23, 39, 3, 7, '#1c2434');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 13, 10, 19, 6, 30, 6, 35, 10, 35, 18, 32, 12, 22, 11, 16, 14], '#1c1814');
    c.strokeStyle = '#2c2c2c'; c.lineWidth = 2; c.beginPath(); c.arc(24, 16, 12, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); R(c, 10, 18, 4, 8, '#2c2c2c'); R(c, 34, 18, 4, 8, '#2c2c2c'); L(c, 12, 26, 20, 30, '#3c3c3c'); R(c, 19, 29, 3, 2, '#3c3c3c');
    if (o.worry) { L(c, 17, 18, 22, 16, '#1c1814'); L(c, 26, 16, 31, 18, '#1c1814'); } else { L(c, 17, 17, 22, 17, '#1c1814'); L(c, 26, 17, 31, 17, '#1c1814'); }
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2); R(c, 21, 31, 6, 1, '#7c4c3c');
  });
}
const FACE = { ctrl: o => ctrlFace('c', o) };
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
