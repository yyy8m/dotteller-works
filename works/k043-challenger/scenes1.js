/* ================= 記録 #043 チャレンジャー号爆発事故: helpers, places, diagrams, cast =================
   Nobody is shown hurt. The breakup is a cloud far up in a blue sky; the crew cabin is told by a chart and a diagram.
   Every label is DotGothic16 at 16 px (Muse 連絡75). */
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
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function tag(c, x, y, txt, col = '#1c1c1c', bg = '#e8e0c8') { const s = textSpr(txt, 16, col); x = Math.max(4, Math.min(x, 316 - s.width)); R(c, x - 3, y - 2, s.width + 6, 20, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2, dec = 0) { if (t < t0) return; const v = (n * eOut(sg(t, t0, t0 + dur))).toFixed(dec); const s = textSpr(v + suf, 16, col); c.save(); c.translate(x, y); c.scale(2, 2); R(c, -3, -2, s.width + 6, 20, '#000000'); c.drawImage(s, 0, 0); c.restore(); }
function xMark(c, x, y, s = 6, col = '#f8604c') { L(c, x - s, y - s, x + s, y + s, col, 2); L(c, x + s, y - s, x - s, y + s, col, 2); }
function arrow(c, x0, y0, x1, y1, col = '#f8e060', w = 2) { L(c, x0, y0, x1, y1, col, w); const a = Math.atan2(y1 - y0, x1 - x0); PF(c, [x1, y1, x1 - Math.cos(a - 0.5) * 7, y1 - Math.sin(a - 0.5) * 7, x1 - Math.cos(a + 0.5) * 7, y1 - Math.sin(a + 0.5) * 7], col); }
function puff(c, x, y, rx, ry, col, a = 0.9) { c.save(); c.globalAlpha = a; E(c, x, y, rx, ry, col); E(c, x - rx * 0.5, y + ry * 0.3, rx * 0.7, ry * 0.7, shadeCol(col, 0.86)); E(c, x + rx * 0.3, y - ry * 0.35, rx * 0.6, ry * 0.6, '#ffffff'); c.restore(); }
const D = 1.0;
const shake = (t, a = 1) => ({ sx: Math.round(Math.sin(t * 37) * 2 * a), sy: Math.round(Math.cos(t * 29) * 1.5 * a) });
const SKY = '#4c8cd8', ORANGE = '#c8702c', SRBW = '#ecece6', COLDC = '#8cc8f8', HOT = '#f8902c';

/* ---- the stack, side view: external tank (orange), the orbiter on its left, one booster in front at the right.
   (x, y) = bottom of the booster nozzle; s = 1 or 2. o.fire 0..1 (plumes), o.puff 0..1 (a black puff at the aft joint of the booster),
   o.leak 0..1 (a plume leaking from the joint), o.frost (white frost on the tank) ---- */
function stack(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (o.fire) { const k = o.fire; for (const [px, w, len, col] of [[7, 4, 34, '#f8e8a0'], [-15, 3, 18, '#c8d8f8']]) { glow(c, px, 12 * k, 10, 18 * k, HOT, 0.5 * k); PF(c, [px - w, 0, px + w, 0, px + 1 + Math.sin(t * 30) * 1, len * k + Math.sin(t * 40) * 2], col); PF(c, [px - w * 0.5, 0, px + w * 0.5, 0, px, len * 0.55 * k], '#ffffff'); } }
  R(c, -6, -84, 12, 74, o.frost ? '#d8a070' : ORANGE); PF(c, [-6, -84, 0, -94, 6, -84], o.frost ? '#d8a070' : ORANGE); R(c, 3, -84, 3, 74, shadeCol(ORANGE, 0.8)); for (let i = 0; i < 4; i++) R(c, -6, -76 + i * 18, 12, 1, shadeCol(ORANGE, 0.75));
  if (o.frost) { c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 14; i++) R(c, -6 + (i * 5) % 11, -84 + i * 5, 2, 1, '#ffffff'); c.restore(); }
  // orbiter
  R(c, -20, -60, 13, 46, '#f4f4f0'); PF(c, [-20, -60, -13.5, -70, -7, -60], '#f4f4f0'); PF(c, [-17, -66, -13.5, -70, -10, -66], '#1c1c1c'); R(c, -8, -60, 1, 46, '#1c1c1c');
  PF(c, [-20, -34, -30, -16, -20, -16], '#3c3c40'); PF(c, [-20, -24, -26, -10, -20, -12], '#e8e8e4'); R(c, -19, -14, 11, 3, '#3c3c40'); for (let i = 0; i < 3; i++) PF(c, [-18 + i * 3.5, -11, -15.5 + i * 3.5, -11, -15 + i * 3.5, -7, -18.5 + i * 3.5, -7], '#8c8c94');
  R(c, -16, -52, 4, 3, '#1c1c24');
  // booster
  R(c, 4, -74, 6, 70, SRBW); PF(c, [4, -74, 7, -82, 10, -74], SRBW); R(c, 9, -74, 1, 70, '#b8b8b4'); for (const jy of [-60, -46, -32, -18]) R(c, 4, jy, 6, 1, '#8c8c8c'); PF(c, [4.5, -4, 9.5, -4, 11, 0, 3, 0], '#6c6c70');
  if (o.puff) { const k = o.puff; for (let i = 0; i < 4; i++) puff(c, 12 + i * 2 * k, -18 + i * 2 - 6 * k, 2 + 3 * k, 1.6 + 2 * k, '#1c1c20', 0.9 * k); }
  if (o.leak) { const k = o.leak; glow(c, 12, -20, 8, 6, HOT, 0.6 * k); for (let i = 0; i < 6; i++) { const u = fr(t * 2 + i / 6); puff(c, 12 + u * 12 * k, -20 + u * 26, 1.5 + u * 3, 1.2 + u * 2, u < 0.3 && k > 0.5 ? HOT : '#5c5c60', (1 - u) * k); } }
  c.restore();
}

/* ---- blue Florida sky, sea at the horizon; o.cold (paler, frosty), o.dusk ---- */
function sky(c, t, o = {}) {
  const cols = o.dusk ? ['#1c2448', '#5c4c78', '#c87c6c'] : o.cold ? ['#5c94d0', '#9cc4e8', '#d8ecf8'] : ['#2c6cc8', '#4c8cd8', '#9cc8f0'];
  VG(c, 0, 0, W, o.hz || 150, cols);
  if (o.sea !== false) { R(c, 0, o.hz || 150, W, H, o.dusk ? '#1c2440' : '#2c5c8c'); for (let i = 0; i < 12; i++) R(c, (i * 37 + t * 6) % 340 - 10, (o.hz || 150) + 6 + (i % 4) * 9, 14, 1, o.dusk ? '#3c4468' : '#6c9cc8'); }
  if (o.stars) for (let i = 0; i < 40; i++) P(c, hash(i * 7) * W, hash(i * 13) * 110, DA('#f8f8f0', 0.3 + 0.5 * hash(i * 3)));
}

/* ---- pad 39B: the service tower (lattice), the stack beside it. o.ice 0..1 (icicles on the girders), o.fire, o.lift (px the stack has risen),
   o.dawn (low golden light), o.empty (no stack), o.puff, o.steam 0..1 ---- */
function padSite(c, t, o = {}) {
  if (o.dawn) VG(c, 0, 0, W, 150, ['#3c4c7c', '#c88c7c', '#f8c890']); else sky(c, t, { cold: o.ice > 0, sea: false });
  R(c, 0, 132, W, H - 132, '#5c6c4c'); R(c, 0, 150, W, H - 150, '#4c5c3c'); PF(c, [110, 150, 140, 128, 236, 128, 266, 150], '#8c8c84'); R(c, 140, 126, 96, 3, '#a8a8a0');
  const tx = 196; for (let y = 40; y < 128; y += 8) { L(c, tx, y, tx + 26, y + 8, '#c8402c'); L(c, tx + 26, y, tx, y + 8, '#c8402c'); R(c, tx, y, 27, 1, '#a83424'); } R(c, tx, 40, 2, 88, '#a83424'); R(c, tx + 25, 40, 2, 88, '#a83424'); R(c, tx + 8, 30, 10, 10, '#8c3424');
  for (const ay of [56, 82]) R(c, tx - 14, ay, 15, 3, '#a83424');
  if (o.ice) { const k = o.ice; c.save(); c.globalAlpha = 0.6 * k; R(c, tx, 40, 27, 88, '#e8f4fc'); c.restore(); for (let i = 0; i < 16; i++) { const x = tx + (i * 7) % 28, y = 48 + Math.floor(i / 4) * 20, h = (4 + hash(i * 3) * 8) * k; PF(c, [x - 1.5, y, x + 1.5, y, x, y + h], '#f0f8ff'); } }
  if (!o.empty) stack(c, t, 170, 126 - (o.lift || 0), 1, { fire: o.fire, puff: o.puff, frost: o.ice > 0 });
  if (o.steam) { const k = o.steam; for (let i = 0; i < 14; i++) { const u = fr(t * 0.35 + i / 14), side = i % 2 ? 1 : -1; puff(c, 170 + side * (10 + u * 120), 128 - u * 20 - (i % 3) * 4, 8 + u * 22, 5 + u * 10, '#f0ece4', 0.85 * k * (1 - u * 0.4)); } }
}

/* ---- the stack climbing in a blue sky, a white trail below it. (x, y) = the stack, k = how far up the trail goes ---- */
function ascent(c, t, x, y, o = {}) {
  sky(c, t, { sea: o.sea !== false, hz: 190 });
  for (let i = 0; i < 26; i++) { const u = i / 26, px = lerp(x + 6, o.x0 == null ? x + 40 : o.x0, u * u), py = lerp(y + 10, 200, u); puff(c, px + Math.sin(i * 1.7) * 2, py, 4 + u * 6, 3 + u * 4, '#f4f4f0', 0.95); }
  stack(c, t, x, y, o.s || 1, { fire: 1, leak: o.leak, puff: o.puff });
}

/* ---- the breakup seen from far below: a cloud with two booster trails curving away (the Y shape); o.k 0..1 grows it, debris specks fall ---- */
function breakup(c, t, cx, cy, k, o = {}) {
  sky(c, t, { sea: o.sea !== false, hz: 190 });
  for (let i = 0; i < 24; i++) { const u = i / 24; puff(c, lerp(cx + 2, cx + 50, u * u), lerp(cy + 8, 200, u), 4 + u * 6, 3 + u * 4, '#f0f0ec', 0.9); }
  if (k <= 0) return;
  for (const d of [-1, 1]) for (let i = 0; i < 18; i++) { const u = i / 18 * Math.min(1, k * 1.3); const px = cx + d * (u * 60 + Math.sin(u * 3) * 10 * d), py = cy - u * 50 + u * u * 30 * (d > 0 ? 0.2 : 0.6); puff(c, px, py, 3 + u * 3, 2.5 + u * 2, '#f4f0ec', 0.9); }
  const r = 10 + 26 * eOut(Math.min(1, k * 1.6)); glow(c, cx, cy, r * 1.4, r, '#f8b060', 0.25 * (1 - k * 0.6));
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; puff(c, cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.45, r * 0.5, r * 0.38, i % 3 ? '#f4f0ec' : '#e8c8a0', 0.95); }
  puff(c, cx, cy, r * 0.7, r * 0.5, '#f8f4f0', 0.95);
  if (o.debris) for (let i = 0; i < 16; i++) { const u = fr(t * 0.08 + hash(i)), px = cx + (hash(i * 7) - 0.5) * 120, py = cy + u * 150; c.save(); c.globalAlpha = 0.8 * (1 - u); L(c, px, py - 8, px, py, '#e8e4dc'); R(c, px, py, 1, 1, '#5c5c60'); c.restore(); }
}

/* ---- the booster, cut open at a field joint. Left: the whole booster with the joint marked. Right: the joint enlarged —
   tang and clevis, the gap, the O-rings. o.cold (rings stiff, blue), o.gas 0..1 (hot gas pushing in), o.blow 0..1 (gas gets past),
   o.plug 0..1 (aluminium oxide plugs the gap), o.rings (2 or 3), o.heat (a heater band) ---- */
function joint(c, t, o = {}) {
  bgF(c, '#0c1018', t);
  R(c, 48, 36, 12, 112, SRBW); PF(c, [48, 36, 54, 24, 60, 36], SRBW); for (const jy of [60, 84, 108, 128]) R(c, 48, jy, 12, 2, '#8c8c8c'); PF(c, [49, 148, 59, 148, 62, 156, 46, 156], '#6c6c70');
  const jy = 128; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); c.strokeStyle = '#f8e060'; c.strokeRect(44.5, jy - 5.5, 20, 12); c.restore(); L(c, 66, jy, 104, 60, '#f8e060'); L(c, 66, jy, 104, 148, '#f8e060');
  R(c, 104, 62, 196, 80, '#1c2028');
  const X0 = 130, X1 = 290;
  R(c, X0, 66, X1 - X0, 12, '#a8a8b0'); R(c, X0, 126, X1 - X0, 12, '#a8a8b0'); R(c, X0, 78, 70, 48, '#8c8c94'); R(c, X0 + 90, 78, X1 - X0 - 90, 48, '#8c8c94');
  R(c, X0 + 70, 78, 20, 48, '#1c2028'); R(c, X0 + 76, 66, 8, 72, '#c8c8d0');
  const n = o.rings || 2, ry = n === 2 ? [92, 108] : [88, 102, 116], cols = o.cold ? COLDC : '#2c2c2c';
  ry.forEach(y => { E(c, X0 + 73, y, 3, 3, cols); E(c, X0 + 73, y, 1.5, 1.5, o.cold ? '#c8e8ff' : '#5c5c5c'); });
  L(c, X0 + 76, ry[0], X0 + 112, 86, '#f8e060'); tag(c, X0 + 114, 78, 'Oリング', '#1c1c1c', o.cold ? COLDC : '#e8e0c8');
  if (o.heat) { R(c, X0 + 66, 62, 28, 4, '#f87c2c'); glow(c, X0 + 80, 64, 20, 6, '#f87c2c', 0.4); }
  tag(c, 108, 66, '外', '#1c1c1c', '#c8c8d0'); tag(c, 108, 120, '中', '#1c1c1c', '#f8b070');
  if (o.gas) { const k = o.gas; for (let i = 0; i < 4; i++) { const u = fr(t * 1.2 + i / 4); arrow(c, X0 + 80, 140, X0 + 80, lerp(140, 126, u * k), HOT, 2); } glow(c, X0 + 80, 138, 16, 6, HOT, 0.4 * k); }
  if (o.blow) { const k = o.blow; glow(c, X0 + 80, 100, 10, 36 * k, HOT, 0.5); L(c, X0 + 80, 126, X0 + 80, lerp(126, 66, k), HOT, 3); if (k > 0.9) for (let i = 0; i < 5; i++) puff(c, X0 + 80 + i * 4, 60 - i * 3 - fr(t * 2 + i / 5) * 10, 3, 2, '#1c1c20', 0.9); }
  if (o.plug) { c.save(); c.globalAlpha = Math.min(1, o.plug); R(c, X0 + 72, 112, 16, 12, '#6c6c74'); for (let i = 0; i < 6; i++) P(c, X0 + 74 + (i * 5) % 12, 114 + (i * 3) % 8, '#9c9ca4'); c.restore(); }
}

/* ---- a thermometer in degrees Celsius, -5..15. marks [[deg, label, col, k]] ---- */
function thermo(c, t, marks, o = {}) {
  bgF(c, o.bg || '#0c1220', t); const x = 96, y0 = 48, y1 = 136, /* 連絡121 QC: the top label clear of the top edge */ Y = d => lerp(y1, y0, (d + 5) / 20);
  R(c, x - 5, y0 - 4, 10, y1 - y0 + 8, '#e8ecf0'); E(c, x, y1 + 8, 9, 9, '#e8ecf0'); E(c, x, y1 + 8, 6, 6, '#d83c2c');
  const lv = o.level == null ? 10 : o.level; R(c, x - 2, Y(lv), 4, y1 + 4 - Y(lv), '#d83c2c');
  for (let d = -5; d <= 15; d += 5) { R(c, x + 6, Y(d), 6, 1, '#8c8c94'); TX(c, String(d), x - 34 + (d < 0 ? -4 : d < 10 ? 8 : 0), Y(d) - 8, '#a8b0c0', 16, null); }
  marks.forEach(([d, lb, col, k]) => { if (!k) return; L(c, x + 8, Y(d), 128, Y(d), col, 1); tag(c, 134, Y(d) - 9, lb, '#1c1c1c', col); });
}

/* ---- a calendar strip 22..28 January; crossed: {day: k}; notes [[day, label]] ---- */
function calendar(c, t, crossed, notes = [], o = {}) {
  bgF(c, '#0c1018', t); tag(c, 196, 36, '1986年1月', '#1c1c1c', '#f8e8b0');
  for (let i = 0; i < 7; i++) { const d = 22 + i, x = 22 + i * 40, y = 66; R(c, x, y, 34, 36, d === 28 ? '#f8e0a0' : '#e8e4d8'); R(c, x, y, 34, 6, '#c83c2c'); TX(c, String(d), x + 9, y + 12, '#1c1c1c', 16, null); const k = crossed[d] || 0; if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 2); xMark(c, x + 17, y + 20, 10, '#c81818'); c.restore(); } }
  notes.forEach(([d, lb], j) => { const x = 22 + (d - 22) * 40 + 17; L(c, x, 104, x, 108 + (j % 2) * 18, '#f8e060'); tag(c, x - 24, 110 + (j % 2) * 18, lb, '#1c1c1c', '#f8e060'); });
}

/* ---- the 73 seconds on a bar. marks [[sec, label, col, k]] ---- */
function bar73(c, t, marks, o = {}) {
  bgF(c, '#0c0e14', t); const x0 = 30, x1 = 296, y = 96, X = s => lerp(x0, x1, s / 73);
  R(c, x0, y, x1 - x0, 3, '#8c8c94'); for (let s = 0; s <= 70; s += 10) { R(c, X(s), y - 3, 1, 9, '#5c5c64'); }
  TX(c, '0秒', x0 - 6, y + 10, '#a8a8b0', 16, null); TX(c, '73秒', x1 - 30, y + 10, '#f8a8a0', 16, null);
  if (o.prog != null) R(c, x0, y, (x1 - x0) * o.prog, 3, '#f8e060');
  marks.forEach(([s, lb, col, k], i) => { if (!k) return; const x = X(s), up = i % 2 === 0; R(c, x - 1, up ? y - 22 : y + 4, 2, 18, col); E(c, x, y + 1, 3, 3, col); tag(c, Math.min(x - 16, 250), up ? y - 44 : y + 26 + (i % 4 === 3 ? 20 : 0), lb, '#1c1c1c', col); });
}

/* ---- the crew cabin after the breakup: altitude (km) against seconds after the breakup ---- */
function cabinChart(c, t, k, o = {}) {
  bgF(c, '#0c1018', t); const x0 = 64, x1 = 296, y0 = 52, y1 = 128, X = s => lerp(x0, x1, s / 170), Y = h => lerp(y1, y0, h / 20);
  R(c, x0, y0, 1, y1 - y0, '#8c8c94'); R(c, x0, y1, x1 - x0, 1, '#8c8c94'); R(c, x0, y1 + 1, x1 - x0, 6, '#2c5c8c');
  for (const h of [0, 10, 20]) TX(c, h + 'km', x0 - 44, Y(h) - 8, '#a8b0c0', 16, null);
  
  const f = s => s <= 25 ? 14.6 + 5.2 * (1 - Math.pow(1 - s / 25, 2)) : Math.max(0, 19.8 - 19.8 * Math.pow((s - 25) / 140, 1.6));
  const sEnd = 165 * k; let px = X(0), py = Y(14.6); for (let s = 2; s <= sEnd; s += 2) { const nx = X(s), ny = Y(f(s)); L(c, px, py, nx, ny, '#f8e060', 2); px = nx; py = ny; }
  E(c, X(0), Y(14.6), 3, 3, '#f8a8a0'); if (o.l1) tag(c, X(0) + 6, Y(14.6) + 4, '1万4600m', '#1c1c1c', '#f8a8a0');
  if (k > 0.16 && o.l2) { E(c, X(25), Y(19.8), 3, 3, '#f8e060'); tag(c, X(25) + 8, Y(19.8) - 6, '1万9800m　25秒後', '#1c1c1c', '#f8e060'); }
  if (k >= 1 && o.l3) tag(c, X(165) - 84, Y(0) - 44, '2分45秒', '#1c1c1c', '#c8e8f8');
}

/* ---- control room: consoles in rows, the big screens on the far wall. o.screen fn(c, x, y, w, h), o.lock (door locked), o.tapes ---- */
const CTRL = { id: 'ct', top: 'jacket', coat: '#e8e8e0', shirt: '#e8e8e0', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short' };
const CTRL2 = { id: 'ct2', top: 'jacket', coat: '#c8d0dc', shirt: '#e8e8e0', tie: '#5c2c2c', pants: '#2c2c34', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#6c5c4c', hairStyle: 'short' };
function control(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c2028'); R(c, 0, 30, W, 4, '#2c3038'); R(c, 40, 36, 240, 70, '#0c0c10');
  const sw = 74; for (let i = 0; i < 3; i++) { const x = 46 + i * 78; R(c, x, 40, sw, 60, '#06140c'); if (o.screen && i === 1) o.screen(c, x, 40, sw, 60); else for (let k = 0; k < 6; k++) R(c, x + 4, 46 + k * 9, 20 + hash(i * 9 + k) * 40, 2, '#3cc86c'); }
  if (o.lock) { R(c, 290, 60, 26, 90, '#5c5c64'); R(c, 292, 62, 22, 86, '#7c7c84'); E(c, 296, 106, 2, 2, '#e8c040'); }
  R(c, 0, 132, W, H - 132, '#2c2c34');
  for (let row = 0; row < 2; row++) { const y = 128 + row * 26; for (let i = 0; i < 5; i++) { const x = 10 + i * 62 + row * 18; person(c, (i + row) % 2 ? CTRL : CTRL2, x + 24, y + 2, { flip: false, f: -1, s: 0.9 }); R(c, x, y, 56, 16, '#4c5060'); R(c, x + 4, y - 10, 22, 12, '#2c3038'); R(c, x + 6, y - 8, 18, 8, '#1c3c2c'); P(c, x + 40, y + 5, Math.sin(t * 3 + i + row) > 0 ? '#f8402c' : '#3c3c3c'); } }
  if (o.tapes) for (let i = 0; i < 3; i++) { E(c, 252 + i * 20, 70, 7, 7, '#2c2c34'); E(c, 252 + i * 20, 70, 2, 2, '#a8a8b0'); }
}

/* ---- a classroom from the back: rows of heads, a TV on a cart. o.tv fn(c, x, y, w, h) ---- */
function classroom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#c8b890'); R(c, 0, 0, W, 30, '#a89870'); R(c, 30, 36, 120, 60, '#2c4c3c'); R(c, 30, 36, 120, 2, '#8c6c4c'); for (let i = 0; i < 3; i++) R(c, 40 + i * 30, 50 + i * 10, 20, 2, '#e8e8e0');
  R(c, 190, 104, 70, 6, '#5c5c64'); R(c, 196, 110, 4, 40, '#5c5c64'); R(c, 250, 110, 4, 40, '#5c5c64'); R(c, 186, 50, 78, 56, '#2c2c30'); R(c, 192, 56, 66, 44, '#0c1c2c'); if (o.tv) o.tv(c, 192, 56, 66, 44);
  R(c, 0, 132, W, H - 132, '#8c7c5c');
  const hairs = ['#3c2c1c', '#c8a050', '#1c1814', '#8c5c2c', '#e8c870', '#5c3c24'];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) { const x = 14 + i * 46 + (row % 2) * 20, y = 132 + row * 16; R(c, x - 14, y + 8, 30, 6, '#a88c5c'); E(c, x, y, 8, 8, hairs[(i * 3 + row) % 6]); R(c, x - 7, y + 6, 14, 6, ['#c84c4c', '#4c6cc8', '#4ca86c', '#e8c040'][(i + row) % 4]); }
}

/* ---- a conference by phone on the night of the 27th: left room (the booster maker in Utah), right room (NASA in Florida / Alabama).
   o.chart (a temperature chart on the left wall), o.mute 0..1 (the left room's engineers greyed out), o.talk ('L' / 'R') ---- */
const ENGR = { id: 'eg', top: 'jacket', coat: '#e8e8e0', shirt: '#e8e8e0', tie: '#2c3c6c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8ac', hair: '#5c4c3c', hairStyle: 'short' };
const ENGR2 = { id: 'eg2', top: 'jacket', coat: '#d8dce4', shirt: '#e8e8e0', tie: '#6c2c2c', pants: '#2c2c34', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#2c241c', hairStyle: 'short' };
const MGR = { id: 'mg', top: 'jacket', coat: '#2c3040', shirt: '#e8e8e0', tie: '#8c2c2c', pants: '#2c3040', shoes: '#141414', skin: '#e8c8ac', hair: '#8c8c8c', hairStyle: 'short' };
const MGR2 = { id: 'mg2', top: 'jacket', coat: '#3c3428', shirt: '#e8e8e0', tie: '#2c4c2c', pants: '#3c3428', shoes: '#141414', skin: '#e0c0a0', hair: '#3c2c1c', hairStyle: 'short' };
function conference(c, t, o = {}) {
  for (const [x0, col, lb] of [[0, '#3c3c4c', 'ユタ州'], [162, '#2c3c4c', 'NASA']]) { R(c, x0, 0, 158, H, col); R(c, x0, 132, 158, H - 132, shadeCol(col, 0.7)); } // 連絡121: no floating desk band; the room names go on the front of the low table (below)
  R(c, 158, 0, 4, H, '#06060a');
  if (o.chart) { R(c, 70, 40, 80, 54, '#f0ece0'); L(c, 76, 88, 144, 88, '#2c2c2c'); for (let i = 0; i < 7; i++) E(c, 84 + i * 9, 84 - (6 - i) * 6 * (i > 4 ? 0.2 : 1), 2, 2, i > 4 ? '#c82c2c' : '#2c2c2c'); }
  const L0 = [[ENGR, 36], [ENGR2, 66], [ENGR, 96], [MGR2, 126]]; L0.forEach(([st, x], i) => { const g = o.mute && i < 3 ? o.mute : 0; if (g > 0.5) shadow(c, st, x, 132, { col: '#5c5c68' }); else person(c, st, x, 132, { arm: o.talk === 'L' && i === 0 ? 'up' : null, f: -1 }); });
  [[MGR, 200], [MGR2, 236], [MGR, 272]].forEach(([st, x], i) => person(c, st, x, 132, { flip: true, arm: o.talk === 'R' && i === 1 ? 'fwd' : null }));
  for (const [x, lb] of [[80, 'ユタ州'], [240, 'NASA']]) { R(c, x - 32, 122, 64, 20, '#6c4c34'); R(c, x - 32, 122, 64, 2, '#8c6c4c'); R(c, x - 8, 116, 16, 6, '#1c1c1c'); E(c, x, 116, 4, 2, '#3c3c3c'); if (Math.sin(t * 6) > 0) P(c, x + 6, 117, '#3cf86c'); tag(c, x - 23, 126, lb, '#1c1c1c', '#e8e0c8'); } // the speakerphone on a low table in front, the room's name card on its front
}

/* ---- the hearing: a long table, name cards, a glass of ice water; o.dip 0..1 (a piece of O-ring in a clamp goes into the glass) ---- */
function iceGlass(c, t, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -10, -28, 20, 28, '#c8e4f4'); R(c, -9, -20, 18, 19, '#8cc4e8'); for (let i = 0; i < 3; i++) R(c, -7 + i * 5, -20 + (i % 2) * 4, 5, 5, '#e8f8ff'); R(c, -10, -28, 1, 28, '#f0f8ff');
  if (o.dip != null) { const d = o.dip; const yy = lerp(-50, -16, d); R(c, -2, yy - 14, 4, 18, '#2c2c2c'); R(c, -6, yy - 18, 12, 4, '#8c8c94'); R(c, 4, yy - 18, 3, 12, '#8c8c94'); }
  c.restore();
}
function hearing(c, t, o = {}) {
  R(c, 0, 0, W, H, '#5c4434'); R(c, 0, 0, W, 30, '#3c2c20'); for (let i = 0; i < 6; i++) R(c, 10 + i * 54, 36, 40, 70, '#6c5040');
  const ppl = [[MGR, 56], [ENGR2, 120], [FEYN, 190], [MGR2, 256]]; ppl.forEach(([st, x]) => person(c, st, x, 140, { f: -1 }));
  R(c, 0, 116, W, 14, '#7c5c3c'); R(c, 0, 128, W, H - 128, '#4c3424'); for (let i = 0; i < 4; i++) { R(c, 44 + i * 68, 108, 26, 8, '#e8e4d8'); R(c, 54 + i * 68, 96, 2, 12, '#2c2c2c'); E(c, 55 + i * 68, 95, 2, 2, '#3c3c3c'); }
  iceGlass(c, t, 206, 116, 0.6, { dip: o.dip });
}

/* ---- the oval office (a desk, two flags, tall windows) ---- */
function oval(c, t) {
  VG(c, 0, 0, W, H, ['#e8dcc0', '#d8c8a0']); for (let i = 0; i < 3; i++) { R(c, 96 + i * 46, 36, 34, 72, '#c8dcec'); L(c, 113 + i * 46, 36, 113 + i * 46, 108, '#f0ece0'); }
  for (const [x, cl] of [[60, '#e8e8e0'], [256, '#2c3c7c']]) { R(c, x, 40, 2, 92, '#c8a040'); for (let k = 0; k < 6; k++) R(c, x + 2, 44 + k * 4, 22, 4, x === 60 ? (k % 2 ? '#e8e8e0' : '#c82c2c') : cl); if (x === 60) R(c, x + 2, 44, 10, 12, '#2c3c7c'); }
  person(c, PRES, 160, 132, { f: -1 }); R(c, 100, 118, 120, 30, '#6c3c24'); R(c, 100, 118, 120, 3, '#8c5c34'); R(c, 0, 148, W, H - 148, '#2c3c6c');
}

/* ---- the sea, a navy ship, sonar rings to the bottom (o.find) ---- */
function seaShip(c, t, o = {}) {
  VG(c, 0, 0, W, 70, ['#8cb4d8', '#c8dcec']); VG(c, 0, 70, W, H - 70, ['#2c5c8c', '#143454', '#0c1c2c']);
  const x = 150; PF(c, [x - 50, 66, x + 50, 66, x + 42, 78, x - 44, 78], '#6c7480'); R(c, x - 20, 52, 30, 14, '#8c949c'); R(c, x - 6, 40, 6, 12, '#8c949c'); R(c, x + 20, 58, 14, 8, '#8c949c');
  for (let i = 0; i < 4; i++) { const u = fr(t * 0.4 + i / 4); c.save(); c.globalAlpha = 0.5 * (1 - u); c.strokeStyle = '#8ce0f8'; c.beginPath(); c.arc(x, 80, 10 + u * 80, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); c.restore(); }
  R(c, 0, 150, W, H - 150, '#3c3424'); for (let i = 0; i < 10; i++) E(c, hash(i * 5) * W, 152, 10, 3, '#4c4030');
  if (o.find) { const k = o.find; c.save(); c.globalAlpha = k; PF(c, [140, 150, 150, 138, 172, 140, 178, 150], '#8c8c84'); c.restore(); c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); c.strokeStyle = '#f8e060'; c.strokeRect(134.5, 132.5, 50, 22); c.restore(); }
}

/* ---- papers: a memo with a year, a report ---- */
function memo(c, x, y, head, o = {}) { const w = o.w || 110, h = o.h || 120; R(c, x + 3, y + 3, w, h, '#06080a'); R(c, x, y, w, h, '#f0ece0'); R(c, x, y, w, 4, '#c8c0a8'); TX(c, head, x + 8, y + 10, '#2c2c34', 16, null); for (let i = 0; i < 7; i++) R(c, x + 8, y + 36 + i * 11, w - 16 - (i % 3) * 14, 2, '#8c8c8c'); }

/* ---- the crew as seven small figures in blue flight suits (no likeness intended) ---- */
const CREW = ['#3c2c1c', '#2c241c', '#1c1814', '#1c1814', '#4c3424', '#6c4c2c', '#8c5c34'].map((h, i) => ({ id: 'cw' + i, top: 'uniform', coat: '#5c7cb8', pants: '#5c7cb8', shoes: '#1c1c1c', skin: ['#e8c8ac', '#e8c8ac', '#8c5c3c', '#e0c0a0', '#e8c8ac', '#ecd0b8', '#ecd0b8'][i], hair: h, hairStyle: i >= 5 ? 'long' : 'short' }));
const TEACHER = { id: 'tc', top: 'dress', coat: '#5c7cb8', shoes: '#1c1c1c', skin: '#ecd0b8', hair: '#6c4424', hairStyle: 'long' };
const PRES = { id: 'pr', top: 'jacket', coat: '#1c2440', shirt: '#e8e8e0', tie: '#8c1c1c', pants: '#1c2440', shoes: '#141414', skin: '#e8c0a0', hair: '#4c3424', hairStyle: 'short' };
const FEYN = { id: 'fy', top: 'jacket', coat: '#6c5c4c', shirt: '#e8e8e0', tie: '#6c5c4c', pants: '#3c3c44', shoes: '#141414', skin: '#e8c8ac', hair: '#a8a8a8', hairStyle: 'short' };
const BOIS = { id: 'bj', top: 'jacket', coat: '#4c5c6c', shirt: '#e8e8e0', tie: '#2c2c3c', pants: '#3c3c44', shoes: '#141414', skin: '#e8c8ac', hair: '#8c8c8c', hairStyle: 'short' };

/* ---- 48x48 portraits for the voices ---- */
function manFace(id, o = {}) {
  return SPR('mF' + id + (o.blink || 0), 48, 48, c => {
    const sk = o.skin || '#e8c8ac', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], o.coat || '#e8ece4'); PF(c, [19, 37, 24, 44, 29, 37], o.shirt || '#c8ccd0'); if (o.tie) R(c, 23, 38, 3, 6, o.tie);
    if (o.patch) { R(c, 32, 40, 6, 5, '#e8e8e0'); R(c, 33, 41, 4, 3, '#2c4c9c'); }
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    if (o.curly) { for (let i = 0; i < 9; i++) E(c, 14 + i * 2.5, 10 + (i % 2) * 1.5, 3.5, 3, o.hair); E(c, 13, 15, 3, 4, o.hair); E(c, 35, 15, 3, 4, o.hair); }
    else PF(c, [13, 18, 14, 10, 20, 7, 30, 7, 35, 11, 35, 18, 32, 13, 22, 12, 16, 15], o.hair || '#3c2c1c');
    if (o.pomp) PF(c, [14, 12, 18, 5, 28, 4, 34, 8, 35, 14, 30, 10, 20, 10], o.hair);
    L(c, 17, 17, 22, 17, o.brow || o.hair || '#3c2c1c'); L(c, 26, 17, 31, 17, o.brow || o.hair || '#3c2c1c');
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2);
    if (o.lines) { L(c, 17, 25, 18, 28, sk2); L(c, 30, 25, 29, 28, sk2); }
    if (o.glasses) { L(c, 18, 19, 23, 19, '#2c2c2c'); L(c, 18, 23, 23, 23, '#2c2c2c'); L(c, 25, 19, 30, 19, '#2c2c2c'); L(c, 25, 23, 30, 23, '#2c2c2c'); L(c, 23, 20, 25, 20, '#2c2c2c'); }
    if (o.headset) { R(c, 12, 8, 24, 2, '#2c2c2c'); R(c, 11, 18, 3, 7, '#2c2c2c'); L(c, 13, 25, 19, 30, '#2c2c2c'); R(c, 19, 29, 3, 2, '#2c2c2c'); }
    if (o.moustache) R(c, 20, 28, 8, 2, o.moustache);
    R(c, 20, 31, 8, 1, '#7c4c3c');
  });
}
const FACE = {
  scobee: o => manFace('sc', Object.assign({ hair: '#5c4430', coat: '#5c7cb8', shirt: '#5c7cb8', patch: true, headset: true }, o)),
  smith: o => manFace('sm', Object.assign({ hair: '#2c241c', coat: '#5c7cb8', shirt: '#5c7cb8', patch: true, headset: true }, o)),
  fido: o => manFace('fd', Object.assign({ hair: '#3c2c1c', coat: '#e8e8e0', shirt: '#e8e8e0', tie: '#2c3c6c', headset: true, glasses: true }, o)),
  nesbitt: o => manFace('nb', Object.assign({ hair: '#7c7c7c', coat: '#c8d0dc', shirt: '#e8e8e0', tie: '#5c2c2c', headset: true }, o)),
  overmyer: o => manFace('ov', Object.assign({ hair: '#5c4c3c', coat: '#3c4c5c', shirt: '#e8e8e0', tie: '#2c2c3c' }, o)),
  reagan: o => manFace('rg', Object.assign({ hair: '#4c3424', pomp: true, coat: '#1c2440', shirt: '#e8e8e0', tie: '#8c1c1c', skin: '#e8c0a0' }, o)),
  feynman: o => manFace('fy', Object.assign({ hair: '#a8a8a8', curly: true, coat: '#6c5c4c', shirt: '#e8e8e0', tie: null, lines: true }, o)),
};
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
const BG_CTRL = ['#0c1c2c', '#1c3c5c'], BG_DARK = ['#0c0c14', '#2c2c3c'], BG_OFF = ['#2c241c', '#6c5434'];

function clockFace(c, x, y, r, h, m) { E(c, x, y, r + 2, r + 2, '#3c3c44'); E(c, x, y, r, r, '#f0ece0'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; R(c, x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3), 1, 1, '#2c2c2c'); } const ah = (h % 12 + m / 60) / 12 * TAU - Math.PI / 2, am = m / 60 * TAU - Math.PI / 2; L(c, x, y, x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5, '#1c1c1c', 2); L(c, x, y, x + Math.cos(am) * r * 0.8, y + Math.sin(am) * r * 0.8, '#1c1c1c', 1); }
