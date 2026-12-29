/* ================= 記録 #050 アポロ13号: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
// a black plate with one line of 16px text. Kept left of the date card (x 216.., y ..76) and above the dialog window (y <= 120).
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); if (y < 100 && x + s.width > 204 && 204 - s.width >= 40) x = 204 - s.width; R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 10) + ')'; for (let i = 0; i < 900; i++) P(x, hash(i) * W, hash(i + 7) * H, c2); return cv; }), 0, 0); }
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 32, col); R(c, x - 6, y - 4, s.width + 12, 40, '#000000'); c.drawImage(s, x, y); }
function arrow(c, x0, y0, x1, y1, col = '#f8e060', w = 2) { L(c, x0, y0, x1, y1, col, w); const a = Math.atan2(y1 - y0, x1 - x0); PF(c, [x1, y1, x1 - Math.cos(a - 0.5) * 7, y1 - Math.sin(a - 0.5) * 7, x1 - Math.cos(a + 0.5) * 7, y1 - Math.sin(a + 0.5) * 7], col); }
function xMark(c, x, y, s = 8, col = '#f84040') { c.save(); c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s); c.moveTo(x + s, y - s); c.lineTo(x - s, y + s); c.stroke(); c.restore(); }
function tag(c, x, y, txt, col = '#f8e8b0') { const s = textSpr(txt, 16, col); R(c, x - 3, y - 2, s.width + 6, 20, '#000000'); TX(c, txt, x, y, col, 16, null); }

/* ---- deep space: stars (slow drift), o.earth [x, y, r], o.moon [x, y, r], o.sun (a glare from the left) ---- */
function space(c, t, o = {}) {
  c.drawImage(cached('spc', () => { const [cv, x] = mk(W, H); VG(x, 0, 0, W, H, ['#000004', '#02030c', '#04061a']); for (let i = 0; i < 160; i++) P(x, hash(i) * W, hash(i + 11) * H, i % 9 ? (i % 3 ? '#5c6480' : '#8c94b0') : '#f0f0f8'); for (let i = 0; i < 10; i++) { const px = hash(i + 300) * W, py = hash(i + 301) * H; R(x, px - 1, py, 3, 1, '#c8d0e8'); R(x, px, py - 1, 1, 3, '#c8d0e8'); } return cv; }), 0, 0);
  if (o.earth) { const [ex, ey, er] = o.earth; earthDisc(c, t, ex, ey, er); }
  if (o.moon) { const [mx, my, mr] = o.moon; moonDisc(c, mx, my, mr); }
  if (o.sun) glow(c, -20, 40, 160, 120, '#f8f0d8', 0.18);
}
function earthDisc(c, t, x, y, r) {
  glow(c, x, y, r * 1.5, r * 1.5, '#5c8cf8', 0.25); E(c, x, y, r, r, '#1c4ca8');
  c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  for (let i = 0; i < 6; i++) { const a = i * 1.1 + t * 0.02; E(c, x + Math.cos(a) * r * 0.5, y + Math.sin(a * 1.3) * r * 0.4, r * 0.32, r * 0.22, '#3c7c3c'); }
  for (let i = 0; i < 7; i++) { const a = i * 0.9 - t * 0.03; E(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a * 1.7) * r * 0.6, r * 0.35, r * 0.08, '#e8ecf4'); }
  c.globalAlpha = 0.55; E(c, x + r * 0.45, y + r * 0.2, r * 0.9, r * 1.1, '#000008'); c.restore();
}
function moonDisc(c, x, y, r) {
  E(c, x, y, r, r, '#a8a49c'); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  for (let i = 0; i < 9; i++) E(c, x + (hash(i + 40) - 0.5) * r * 1.5, y + (hash(i + 41) - 0.5) * r * 1.5, r * (0.1 + hash(i + 42) * 0.18), r * (0.1 + hash(i + 42) * 0.18), '#8c887c');
  c.globalAlpha = 0.5; E(c, x - r * 0.4, y - r * 0.1, r * 0.9, r * 1.1, '#000008'); c.restore();
}

/* ---- the Apollo stack, side view, nose to the right: service module (SM) | command module (CM, cone) | lunar module (LM) docked at the nose.
   x = the joint between SM and CM, y = centre. o: { noLM, noSM, burst (0..1 explosion from the SM's bay 4), bay (the panel gone), dark (power off), vent (gas venting) } ---- */
function apollo(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (!o.noSM) { R(c, -66, -13, 66, 26, '#c8ccd0'); for (let i = 0; i < 6; i++) R(c, -64 + i * 11, -13, 1, 26, '#a8acb0'); R(c, -66, -13, 66, 3, '#e8ecf0');
    PF(c, [-66, -8, -80, -12, -80, 12, -66, 8], '#5c5c60'); PF(c, [-80, -12, -84, -14, -84, 14, -80, 12], '#3c3c40'); // engine bell
    R(c, -40, -18, 4, 5, '#a8acb0'); L(c, -38, -18, -38, -26, '#8c8c8c'); // antenna stub
    if (o.bay) { R(c, -52, -13, 30, 26, '#2c2c30'); for (let i = 0; i < 5; i++) L(c, -50 + i * 6, -12, -48 + i * 6, 12, '#8c6c3c'); E(c, -37, -2, 6, 6, '#5c5c5c'); }
  }
  PF(c, [0, -14, 26, -5, 28, -3, 28, 3, 26, 5, 0, 14], o.dark ? '#8c9094' : '#d8dce0'); R(c, 0, -14, 2, 28, '#a8acb0'); R(c, 10, -6, 4, 3, o.dark ? '#1c1c24' : '#3c4c6c');
  if (!o.noLM) { R(c, 28, -3, 6, 6, '#a8acb0'); // the docking tunnel
    PF(c, [34, -10, 44, -16, 58, -16, 62, -8, 62, 8, 58, 14, 44, 14, 34, 10], '#c8a83c'); R(c, 44, -16, 14, 4, '#d8b84c'); for (let i = 0; i < 3; i++) R(c, 38 + i * 8, -6, 6, 12, i % 2 ? '#b8983c' : '#a88c34');
    PF(c, [58, 10, 72, 20, 74, 20, 60, 8], '#8c8c8c'); PF(c, [58, -10, 72, -20, 74, -20, 60, -8], '#8c8c8c'); R(c, 70, 18, 6, 3, '#8c8c8c'); R(c, 70, -21, 6, 3, '#8c8c8c'); }
  if (o.burst) { const k = o.burst; glow(c, -37, -16, 40 * k, 30 * k, '#f8e8c8', 0.7 * (1 - k * 0.5)); for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (hash(i) - 0.5) * 2.2, d = 6 + k * (30 + hash(i + 3) * 50); R(c, -37 + Math.cos(a) * d, -14 + Math.sin(a) * d, 2 + (i % 3), 2, ['#c8ccd0', '#8c6c3c', '#e8ecf0'][i % 3]); } }
  if (o.vent) { c.save(); for (let i = 0; i < 10; i++) { const u = (t * 0.7 + i / 10) % 1; c.globalAlpha = 0.5 * (1 - u); E(c, -37 + Math.sin(i * 3) * 6 * u, -16 - u * 40, 3 + u * 10, 2 + u * 6, '#e8ecf4'); } c.restore(); }
  c.restore();
}

/* ---- the Saturn V: white, black roll pattern; standing at x (centre), base at y. o.fire: the engines lit, rising by o.rise px ---- */
function saturnV(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y - (o.rise || 0)); c.scale(s, s);
  if (o.fire) { for (let i = 0; i < 3; i++) { const fl = 22 + Math.sin(t * 30 + i) * 4; PF(c, [-9 + i * 9 - 3, 0, -9 + i * 9 + 3, 0, -9 + i * 9, fl], i % 2 ? '#f8f0c8' : '#f8c040'); } glow(c, 0, 10, 26, 24, '#f8a040', 0.6); }
  R(c, -11, -76, 22, 76, '#f0f0ec'); for (const yy of [-70, -46, -20]) R(c, -11, yy, 22, 4, '#1c1c1c'); R(c, -11, -6, 11, 6, '#1c1c1c'); R(c, 0, -76, 11, 8, '#1c1c1c');
  R(c, -8, -104, 16, 28, '#f0f0ec'); R(c, -8, -92, 16, 3, '#1c1c1c'); PF(c, [-8, -104, -5, -114, 5, -114, 8, -104], '#e8ecf0'); L(c, 0, -114, 0, -126, '#e8e8e0', 1); R(c, -2, -126, 4, 4, '#c81818');
  PF(c, [-11, 0, -16, 6, -16, 0], '#1c1c1c'); PF(c, [11, 0, 16, 6, 16, 0], '#1c1c1c');
  c.restore();
}
/* ---- Kennedy Space Center: the launch tower, the flat Florida coast, morning sky; o.lift (0..1) takes the rocket up with smoke ---- */
function launchPad(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#3c6ca8', '#8cb8e0', '#e8d8b8']); R(c, 0, 150, W, 90, '#5c6c3c'); R(c, 0, 150, W, 3, '#8c9c5c'); R(c, 0, 168, W, 72, '#3c5c7c');
  const k = o.lift || 0, rx = 176;
  R(c, 140, 40, 12, 112, '#c83c1c'); for (let i = 0; i < 10; i++) { L(c, 140, 44 + i * 11, 152, 54 + i * 11, '#8c2c14'); } for (let i = 0; i < 5; i++) R(c, 152, 52 + i * 20, 12 - (k > 0.1 ? 8 : 0), 3, '#c83c1c');
  R(c, 120, 148, 80, 6, '#8c8c84');
  if (k > 0) { c.save(); for (let i = 0; i < 18; i++) { const a = hash(i) * Math.PI, d = 10 + k * 60 * hash(i + 2); c.globalAlpha = 0.85; E(c, rx + Math.cos(a) * d * (i % 2 ? 1 : -1), 150 - Math.sin(a) * d * 0.3, 12 + k * 14, 8 + k * 8, ['#f0ece4', '#d8d4cc', '#e8e4dc'][i % 3]); } c.restore(); }
  saturnV(c, t, rx, 150, 1, { fire: k > 0, rise: k * k * 130 });
}

/* ---- the three crew, chest-up portraits side by side; o.swap: the middle card turns from Mattingly to Swigert ---- */
const SUIT = '#e8e8e0';
function astroFace(id, o = {}) {
  const P0 = { lovell: { hair: '#3c2c1c', sk: '#e8c4a4', brow: 1 }, swigert: { hair: '#5c3c24', sk: '#ecc8a8', brow: 0 }, haise: { hair: '#2c2018', sk: '#e0bc9c', brow: 0 }, matt: { hair: '#8c6c3c', sk: '#ecccb0', brow: 0 } }[id];
  return SPR('as' + id + (o.blink || 0) + (o.worry ? 'w' : ''), 48, 48, c => {
    const sk = P0.sk, sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 5, 37, 43, 37, 48, 48], SUIT); R(c, 6, 40, 36, 2, '#c8c8c0'); R(c, 30, 41, 8, 5, '#3c4c8c'); R(c, 31, 42, 3, 1, '#f8f8f8'); R(c, 34, 43, 3, 1, '#c81818'); E(c, 13, 43, 3, 3, '#c8c8c0');
    PF(c, [17, 36, 24, 41, 31, 36], '#c8c8c0'); R(c, 19, 31, 10, 6, sk2);
    E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    if (id === 'swigert') PF(c, [13, 19, 13, 10, 19, 6, 30, 6, 35, 10, 35, 19, 33, 12, 22, 10, 15, 14], P0.hair);
    else if (id === 'haise') PF(c, [13, 17, 14, 9, 20, 6, 29, 6, 34, 9, 35, 17, 31, 11, 18, 11], P0.hair);
    else PF(c, [13, 18, 13, 10, 19, 6, 30, 6, 35, 10, 35, 18, 32, 12, 26, 13, 20, 11, 16, 14], P0.hair);
    if (o.worry) { L(c, 17, 18, 22, 16, '#2c2018'); L(c, 26, 16, 31, 18, '#2c2018'); } else { L(c, 17, 17, 22, 17, '#2c2018'); L(c, 26, 17, 31, 17, '#2c2018'); }
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2); R(c, 21, 31, 6, 1, '#8c4c3c');
  });
}
function crewRow(c, t, o = {}) {
  bgF(c, '#141a2c', t);
  const ids = ['lovell', o.swap ? 'swigert' : 'matt', 'haise'];
  for (let i = 0; i < 3; i++) { const x = 60 + i * 100, y = 118; const k = i === 1 && o.flip != null ? Math.abs(Math.cos(o.flip * Math.PI)) : 1;
    R(c, x - 36, y - 30, 72, 70, '#2c3450'); R(c, x - 34, y - 28, 68, 66, '#1c2238');
    c.save(); c.translate(x, y + 6); c.scale(k, 1); blit(c, astroFace(i === 1 && o.flip != null && o.flip < 0.5 ? 'matt' : ids[i], { blink: Math.sin(t * 0.7 + i * 2) > 0.97 ? 1 : 0 }), 0, 0, 24, 24, { s: 1.2 }); c.restore(); }
}

/* ---- the spacecraft explained: the three modules apart, labelled (k: how many shown) ---- */
function modulesDiag(c, t, k = 3) {
  space(c, t, {}); if (k <= 0) { apollo(c, t, 170, 124, 1.3, {}); return; }
  apollo(c, t, 170, 124, 1.3, { noSM: k < 2, noLM: k < 3 });
  if (k === 1) glow(c, 188, 124, 30, 20, '#f8e8b0', 0.2); if (k === 2) glow(c, 126, 124, 40, 20, '#c8d8f8', 0.2); if (k === 3) glow(c, 236, 124, 30, 24, '#f8d880', 0.25);
}

/* ---- the S-II second stage from below: five engines in a cross; o.out: the centre one goes dark; o.shake: vibration ---- */
function engines5(c, t, o = {}) {
  space(c, t, { earth: [160, 330, 160] }); const cx = 240, cy = 92, sh = o.shake ? Math.sin(t * 40) * 2 : 0;
  E(c, cx + sh, cy, 54, 54, '#c8ccd0'); E(c, cx + sh, cy, 50, 50, '#2c2c30');
  const pos = [[0, 0], [-27, -27], [27, -27], [-27, 27], [27, 27]];
  pos.forEach(([dx, dy], i) => { const lit = !(i === 0 && o.out); E(c, cx + dx + sh, cy + dy, 12, 12, '#5c5c60'); E(c, cx + dx + sh, cy + dy, 9, 9, lit ? '#f8c040' : '#141418'); if (lit) { E(c, cx + dx + sh, cy + dy, 5, 5, '#f8f0c8'); glow(c, cx + dx + sh, cy + dy, 18, 18, '#f8a040', 0.35 + 0.1 * Math.sin(t * 20 + i)); } });
}

/* ---- the oxygen quantity gauge: a vertical meter 0..100 %; o.v value (0..1), o.odd: the needle jumps wildly past 100 ---- */
function o2Gauge(c, t, o = {}) {
  bgF(c, '#1c1e24', t); R(c, 0, 0, W, 16, '#141418');
  for (let i = 0; i < 2; i++) { const x = 214 + i * 52; R(c, x - 4, 38, 40, 108, '#3c3c44'); R(c, x, 42, 32, 100, '#0c0c0c');
    for (let j = 0; j <= 8; j++) R(c, x + 2, 60 + j * 10, j % 4 ? 6 : 12, 1, '#c8c8c0'); TX(c, String(i + 1), x + 12, 43, '#f8e060', 16, null);
    let v = i === 0 ? (o.v1 == null ? 0.85 : o.v1) : (o.v2 == null ? 0.85 : o.v2); if (o.odd && i === 1) v = 0.9 + Math.sin(t * 9) * 0.18 + Math.sin(t * 23) * 0.06; v = Math.max(0, Math.min(1.08, v));
    const ny = 139 - v * 80; R(c, x + 12, ny, 18, 3, v < 0.25 ? '#f84040' : '#f8e8b0'); }
}

/* ---- the oxygen tank in section: a sphere with the fan (stirrer), the heater and its wires; o.heat (0..1 red glow), o.bare (wires bare), o.spark, o.burst ---- */
function tankDiag(c, t, o = {}) {
  bgF(c, '#10141c', t); const cx = 244, cy = 104, r = 40;
  E(c, cx, cy, r + 4, r + 4, '#8c9094'); E(c, cx, cy, r, r, '#1c3c6c'); for (let i = 0; i < 18; i++) P(c, cx + (hash(i) - 0.5) * r * 1.4, cy + (hash(i + 2) - 0.5) * r * 1.4, '#3c6ca8');
  if (o.heat) { c.save(); c.globalAlpha = o.heat * 0.85; E(c, cx, cy, r, r, '#c83c14'); c.restore(); glow(c, cx, cy, r * 1.3, r * 1.3, '#f86020', 0.3 * o.heat); }
  R(c, cx - 2, cy - r - 14, 4, r + 14, '#a8acb0'); // the probe tube
  for (const fy of [cy - 22, cy + 14]) { c.save(); c.translate(cx, fy); c.rotate(o.spin ? t * 12 : 0); R(c, -10, -1, 20, 3, '#c8ccd0'); R(c, -1, -10, 3, 20, '#c8ccd0'); c.restore(); }
  R(c, cx - 3, cy - 4, 6, 8, '#d8a040'); // heater
  const wc = o.bare ? '#d88c3c' : '#e8e8e0'; c.save(); c.strokeStyle = wc; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 2, cy - r - 10); c.lineTo(cx + 10, cy - 30); c.lineTo(cx + 8, cy - 22); c.moveTo(cx - 2, cy - r - 10); c.lineTo(cx - 12, cy - 10); c.lineTo(cx - 3, cy); c.stroke(); c.restore();
  if (!o.bare) { c.save(); c.globalAlpha = 0.6; c.strokeStyle = '#f8f8f8'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx + 2, cy - r - 10); c.lineTo(cx + 10, cy - 30); c.stroke(); c.restore(); }
  if (o.spark) { const on = Math.sin(t * 30) > 0; if (on) { glow(c, cx + 9, cy - 28, 16, 16, '#f8f8c8', 0.8); for (let i = 0; i < 6; i++) L(c, cx + 9, cy - 28, cx + 9 + Math.cos(i) * 10, cy - 28 + Math.sin(i * 2) * 10, '#f8f8c8', 1); } }
  if (o.burst) { const k = o.burst; glow(c, cx, cy, r * 2 * k, r * 2 * k, '#f8e8c8', 0.8 * (1 - k * 0.4)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, d = r + k * 60; R(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 4, 3, '#8c9094'); } }
}

/* ---- Mission Control, Houston: rows of consoles with green screens, the big wall screen (earth, moon, the dotted path), controllers.
   o: { alarm (red lights), stand (the flight director standing), map (k of the path), smoke (cigarette haze) } ---- */
const FD = { id: 'fd', top: 'shirt', coat: '#f0f0ec', shirt: '#f0f0ec', tie: '#2c2c3c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c4a4', hair: '#2c2018', hairStyle: 'short' };
const MC = ['#e8e8e0', '#d8dce8', '#e8e4d0'].map((col, i) => ({ id: 'mc' + i, top: 'shirt', coat: col, shirt: col, tie: ['#3c3c5c', '#5c2c2c', '#2c4c3c'][i], pants: '#3c3c44', shoes: '#1c1c1c', skin: i === 1 ? '#dcb898' : '#e8c4a4', hair: ['#1c1814', '#5c4c3c', '#8c8c8c'][i], hairStyle: 'short', glasses: i === 2 }));
function missionCtl(c, t, o = {}) {
  bgF(c, '#1c2024', t); R(c, 0, 0, W, 16, '#141618');
  R(c, 208, 20, 104, 70, '#0c1420'); R(c, 208, 20, 104, 2, '#3c4c5c'); E(c, 226, 56, 9, 9, '#2c5cb8'); E(c, 296, 52, 5, 5, '#a8a49c');
  c.save(); c.strokeStyle = '#5cf88c'; c.lineWidth = 1; c.setLineDash([2, 3]); c.beginPath(); const k = o.map == null ? 1 : o.map; const N = 60; for (let i = 0; i <= N * k; i++) { const u = i / N, a = u * TAU; const px = 260 + Math.sin(a) * 40, py = 56 + Math.sin(a * 2) * 12; if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); } c.stroke(); c.restore();
  if (o.pos != null) { const a = o.pos * TAU; R(c, 260 + Math.sin(a) * 40 - 2, 56 + Math.sin(a * 2) * 12 - 2, 4, 4, '#f8f0c8'); }
  for (let r = 0; r < 2; r++) { const y = 104 + r * 28; R(c, 0, y, W, 20, r ? '#3c4048' : '#34383e'); R(c, 0, y, W, 2, '#5c6068'); for (let i = 0; i < 9; i++) { const sx = 10 + i * 34 + r * 12; R(c, sx, y + 4, 22, 12, '#0c1c14'); R(c, sx + 2, y + 6, 14 - (i % 3) * 3, 1, '#5cf88c'); R(c, sx + 2, y + 10, 10 + (i % 2) * 6, 1, '#5cf88c'); if (o.alarm && (i + r) % 4 === 1 && Math.sin(t * 6) > 0) R(c, sx + 18, y + 5, 3, 3, '#f84040'); } }
  for (let i = 0; i < 4; i++) person(c, MC[i % 3], 40 + i * 76, 126, { f: -1, s: 0.8, flip: i % 2 === 0 });
  if (o.stand) person(c, FD, 160, 178, { f: -1, s: 1.05, arm: o.point ? 'point' : null, flip: true });
  if (o.smoke) { c.save(); c.globalAlpha = 0.08; for (let i = 0; i < 5; i++) E(c, (hash(i) * W + t * 3) % W, 30 + i * 18, 80, 10, '#c8c8c8'); c.restore(); }
}

/* ---- inside the lunar module: a cramped cabin, two triangular windows (stars / the earth), panels; the crew of three; o.cold (frost, breath),
   o.drops (water beads on the panel), o.dark (power down), o.mailbox (the box on the wall), o.three (show three) ---- */
const AST = { lovell: { id: 'al', top: 'uniform', coat: '#e8e8e0', pants: '#e8e8e0', shoes: '#c8c8c0', skin: '#e8c4a4', hair: '#3c2c1c', hairStyle: 'short' }, swigert: { id: 'as', top: 'uniform', coat: '#e8e8e0', pants: '#e8e8e0', shoes: '#c8c8c0', skin: '#ecc8a8', hair: '#5c3c24', hairStyle: 'short' }, haise: { id: 'ah', top: 'uniform', coat: '#e8e8e0', pants: '#e8e8e0', shoes: '#c8c8c0', skin: '#e0bc9c', hair: '#2c2018', hairStyle: 'short' } };
function lmCabin(c, t, o = {}) {
  bgF(c, o.dark ? '#14161c' : '#2c2e34', t); R(c, 0, 0, W, 14, '#1c1c20');
  for (const wx of [150, 236]) { PF(c, [wx, 18, wx + 60, 18, wx + 42, 54, wx + 4, 54], '#000006'); for (let i = 0; i < 6; i++) P(c, wx + 10 + hash(i + wx) * 36, 22 + hash(i + wx + 1) * 26, '#c8d0e8'); R(c, wx - 2, 16, 64, 3, '#5c5c60'); }
  if (o.earth) earthDisc(c, t, 262, 36, 9);
  R(c, 0, 60, W, 34, '#3c3e44'); for (let i = 0; i < 16; i++) { const px = 10 + i * 19; R(c, px, 64, 14, 9, '#1c1c20'); R(c, px + 3, 66, 8, 2, o.dark ? '#2c2c2c' : (i % 3 ? '#5cf88c' : '#f8c040')); R(c, px + 4, 78, 4, 8, '#8c8c8c'); }
  if (o.drops) { for (let i = 0; i < 46; i++) { const dx = hash(i + 70) * W, dy = 60 + hash(i + 71) * 32; R(c, dx, dy, 2, 2 + (i % 2), '#c8e0f8'); } }
  const mb = !!o.mailbox; if (mb) { const mx = 248, my = 98; R(c, mx, my, 40, 30, '#c8b080'); R(c, mx + 2, my + 2, 36, 26, '#b89c6c'); R(c, mx - 2, my + 5, 44, 4, '#8c8c8c'); R(c, mx - 2, my + 19, 44, 4, '#8c8c8c'); PF(c, [mx + 40, my + 5, mx + 54, my + 1, mx + 54, my + 27, mx + 40, my + 27], '#d8e0e8'); L(c, mx + 20, my, mx + 26, my - 8, '#3c3c3c', 2); }
  const n = o.three === false ? 2 : 3; const crew = [AST.lovell, AST.haise, AST.swigert];
  for (let i = 0; i < n; i++) person(c, crew[i], (mb ? 56 : 80) + i * (mb ? 66 : 80), 176, { f: -1, s: 1, flip: i === 2 });
  if (o.cold) { for (let i = 0; i < n; i++) { const u = (t * 0.5 + i * 0.3) % 1; c.save(); c.globalAlpha = 0.45 * (1 - u); E(c, 92 + i * 80 + u * 10, 108 - u * 12, 3 + u * 6, 2 + u * 3, '#e8f0f8'); c.restore(); }
    c.save(); c.globalAlpha = 0.18; R(c, 0, 0, W, H, '#8cb8f8'); c.restore(); for (let i = 0; i < 26; i++) P(c, hash(i + 90) * W, 14 + hash(i + 91) * 6, '#e8f0f8'); }
}

/* ---- the filter mismatch: a square cartridge (CM) and a round socket (LM), a red X; o.k slides the square toward the hole ---- */
function filterDiag(c, t, o = {}) {
  bgF(c, '#141a24', t); const k = o.k || 0;
  E(c, 248, 92, 30, 30, '#5c5c60'); E(c, 248, 92, 23, 23, '#141418'); tag(c, 220, 128, '着陸船', '#f8e8b0');
  const sx = lerp(120, 196, k); R(c, sx, 70, 46, 46, '#8c8c94'); R(c, sx + 4, 74, 38, 38, '#c8c8c0'); for (let i = 0; i < 4; i++) R(c, sx + 8, 80 + i * 8, 30, 2, '#8c8c94'); if (k < 0.5) tag(c, sx - 2, 128, '司令船', '#f8e8b0');
  if (o.x) xMark(c, 230, 92, 14);
}

/* ---- the earth–moon map: the earth on the left, the moon on the right; the free-return figure eight (o.free 0..1), the direct abort (o.direct, crossed),
   the craft's dot (o.pos 0..1 along the path), o.hybrid: the off-course loop that misses the earth ---- */
function emMap(c, t, o = {}) {
  space(c, t, {}); c.save(); c.translate(0, 12); earthDisc(c, t, 52, 120, 22); moonDisc(c, 268, 120, 10);
  const path = u => { // the free return: out along the top, round the back of the moon, home along the bottom
    if (u < 0.45) { const v = u / 0.45; return [lerp(74, 256, v), 120 - Math.sin(v * Math.PI) * 30]; }
    if (u < 0.6) { const a = -Math.PI / 2 + (u - 0.45) / 0.15 * Math.PI; return [268 + Math.cos(a) * 22, 120 + Math.sin(a) * 22]; }
    const v = (u - 0.6) / 0.4; return [lerp(268, 74, v), 142 + Math.sin(v * Math.PI) * 6 - v * 22]; };
  if (o.hybrid) { c.save(); c.strokeStyle = '#f8a060'; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(268, 142); c.quadraticCurveTo(160, 220, 40, 200); c.stroke(); c.restore(); }
  if (o.direct) { c.save(); c.strokeStyle = '#8cb8f8'; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(168, 92); c.quadraticCurveTo(150, 140, 78, 126); c.stroke(); c.restore(); if (o.directX) xMark(c, 140, 120, 9); }
  const f = o.free == null ? 0 : o.free; if (f > 0) { c.save(); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 80 * f; i++) { const [px, py] = path(i / 80); if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); } c.stroke(); c.restore(); }
  if (o.pos != null) { const [px, py] = path(o.pos); R(c, px - 3, py - 3, 6, 6, '#f8f0c8'); glow(c, px, py, 10, 10, '#f8f0c8', 0.5); }
  if (o.burn) { const [px, py] = path(o.burn); for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = '#f8a040'; c.beginPath(); c.arc(px, py, 4 + u * 12, 0, TAU); c.stroke(); c.restore(); } }
  c.restore();
}

/* ---- the far side of the moon, close: the grey limb below, the spacecraft passing high (o.alt shows the extra height) ---- */
function farSide(c, t, o = {}) {
  space(c, t, {}); c.save(); c.beginPath(); c.arc(160, 420, 280, 0, TAU); c.fillStyle = '#8c887c'; c.fill(); c.clip(); for (let i = 0; i < 26; i++) E(c, hash(i) * W, 150 + hash(i + 1) * 90, 6 + hash(i + 2) * 16, 3 + hash(i + 2) * 6, '#6c6860'); c.restore();
  const x = lerp(40, 280, sg(t, o.t0 || 0, (o.t0 || 0) + 12)); apollo(c, t, x, o.alt ? 78 : 112, 0.5, {});
  if (o.alt) { L(c, x, 92, x, 132, '#f8e060', 1); arrow(c, x, 132, x, 94, '#f8e060', 1); }
}

/* ---- jettison: the SM drifting away with its side panel gone (o.k distance), seen from the window; o.lm: the LM drifting instead ---- */
function jettison(c, t, o = {}) {
  space(c, t, { earth: [270, 200, 70] }); const k = o.k || 0;
  if (o.lm) { apollo(c, t, 110, 104, 1.2, { noSM: true, noLM: true }); c.save(); c.translate(k * 90, k * 12); apollo(c, t, 110, 104, 1.2, { noSM: true }); c.restore(); apollo(c, t, 110, 104, 1.2, { noSM: true, noLM: true }); return; }
  c.save(); c.translate(-k * 90, k * 20); c.translate(200, 96); c.rotate(-k * 0.6); c.translate(-200, -96); apollo(c, t, 200, 96, 1.2, { noLM: true, bay: true }); c.restore();
  apollo(c, t, 200, 96, 1.2, { noSM: true });
}
/* ---- splashdown: the Pacific, three red-and-white parachutes, the capsule in the water; the ship far off ---- */
function splash(c, t, o = {}) {
  VG(c, 0, 0, W, 130, ['#3c74c0', '#8cc0e8']); R(c, 0, 130, W, 110, '#1c4c8c'); for (let i = 0; i < 40; i++) { const wx = (hash(i) * W + t * 6) % W, wy = 134 + hash(i + 2) * 100; R(c, wx, wy, 8, 1, '#3c6cac'); }
  const d = o.down == null ? 1 : o.down, cy = lerp(40, 134, d);
  if (d < 1) { for (let i = 0; i < 3; i++) { const px = 140 + (i - 1) * 30, py = cy - 56 - (i % 2) * 6; E(c, px, py, 18, 10, '#f0f0ec'); for (let j = 0; j < 3; j++) R(c, px - 15 + j * 10, py - 6, 5, 8, '#c83c2c'); L(c, px - 16, py + 4, 160, cy - 6, '#e8e8e0', 1); L(c, px + 16, py + 4, 160, cy - 6, '#e8e8e0', 1); } }
  PF(c, [148, cy, 172, cy, 166, cy - 16, 154, cy - 16], '#a8acb0'); R(c, 154, cy - 18, 12, 2, '#8c9094');
  if (d >= 1) { for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; c.save(); c.globalAlpha = 0.6 * (1 - u); c.strokeStyle = '#e8f0f8'; c.beginPath(); c.ellipse(160, cy + 2, 14 + u * 30, 3 + u * 6, 0, 0, TAU); c.stroke(); c.restore(); } }
  R(c, 250, 120, 50, 12, '#5c6068'); R(c, 262, 108, 24, 12, '#6c7078'); R(c, 272, 98, 3, 10, '#5c6068');
}

/* ---- voltage card: two boxes "ヒーター" and "サーモスタット", with 28V / 65V labels; o.heater65 (heater switched), o.melt (the thermostat welded, red) ---- */
function voltDiag(c, t, o = {}) {
  bgF(c, '#141820', t);
  const box = (x, y, lab, v, col) => { R(c, x, y, 104, 56, '#2c3040'); R(c, x + 2, y + 2, 100, 52, '#1c2030'); TX(c, lab, x + 8, y + 8, '#f8e8b0', 16, null); const s = textSpr(v, 16, col); c.drawImage(s, x + 8, y + 30); };
  box(48, 96, 'ヒーター', o.heater65 ? '65ボルト' : '28ボルト', o.heater65 ? '#f8c060' : '#8cb8f8');
  box(176, 96, 'サーモ', '28ボルト', '#8cb8f8');
  if (o.melt) { glow(c, 228, 124, 50, 30, '#f84020', 0.4 + 0.2 * Math.sin(t * 8)); R(c, 182, 128, 92, 2, '#f84040'); }
  if (o.pad) { tag(c, 104, 164, '発射台の電源 65ボルト', '#f8c060'); }
}
/* ---- the shelf drop: a crane hook lifting the tank shelf a little, then it falls back (o.k 0..1 time through); the pipe knocked loose ---- */
function shelfDrop(c, t, o = {}) {
  bgF(c, '#24262a', t); R(c, 0, 168, W, 72, '#3c3c40'); R(c, 0, 168, W, 2, '#5c5c60');
  const k = o.k || 0, lift = k < 0.5 ? eOut(k * 2) * 18 : (k < 0.6 ? 18 * (1 - (k - 0.5) * 10) : 0);
  R(c, 80, 110, 160, 58, '#5c6068'); R(c, 80, 110, 160, 3, '#8c9094'); // the bay
  const sy = 120 - lift; R(c, 100, sy, 120, 40, '#a8acb0'); E(c, 130, sy + 20, 16, 16, '#c8ccd0'); E(c, 190, sy + 20, 16, 16, '#c8ccd0');
  L(c, 160, 0, 160, sy - 10, '#3c3c3c', 2); R(c, 150, sy - 12, 20, 6, '#c8a030'); L(c, 152, sy - 6, 108, sy, '#3c3c3c'); L(c, 168, sy - 6, 212, sy, '#3c3c3c');
  R(c, 214, sy + 8, 4, 4, '#f84040'); // the bolt left in
  if (k > 0.6) { L(c, 188, sy + 36, o.pipe ? 200 : 190, sy + 46, '#d8a040', 2); if (o.pipe) xMark(c, 196, sy + 44, 6); }
}
/* ---- the thermometer that stopped at 38: a scale card; the real temperature off the top (o.k 0..1) ---- */
function thermoCard(c, t, o = {}) {
  bgF(c, '#141010', t); const x = 236, y0 = 140, y1 = 64;
  R(c, x - 6, y1 - 6, 28, y0 - y1 + 12, '#3c3c44'); R(c, x, y1, 16, y0 - y1, '#0c0c0c'); TX(c, '38度', x + 26, y1 - 6, '#f8e8b0', 16, '#000000');
  const k = o.k || 0; R(c, x + 4, lerp(y0, y1, Math.min(1, k * 1.2)), 8, y0 - lerp(y0, y1, Math.min(1, k * 1.2)), '#f84040');
  if (k > 0.85) { c.save(); c.globalAlpha = 0.6; R(c, x + 4, 20, 8, y1 - 20, '#f84040'); c.restore(); glow(c, x + 8, 30, 30, 20, '#f86020', 0.4); }
}
/* ---- the medal and the words: a star medal on a blue ribbon; or the "successful failure" plaque ---- */
function medal(c, t, o = {}) {
  bgF(c, '#141a2c', t); R(c, 140, 30, 40, 50, '#1c3c8c'); R(c, 150, 30, 20, 50, '#e8e8e0'); E(c, 160, 104, 26, 26, '#d8b84c'); E(c, 160, 104, 20, 20, '#f0d060');
  const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 7 : 16; pts.push(160 + Math.cos(a) * r, 104 + Math.sin(a) * r); } PF(c, pts, '#f8f0c8');
}

/* ---- cast faces for portraits (no dialog speakers; used for the thumbnail) ---- */
const FACE = { lovell: o => astroFace('lovell', o) };
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
