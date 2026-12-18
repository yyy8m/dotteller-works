/* ================= 記録 #042 千日デパート火災: helpers, places, props, cast =================
   No victims are shown: no falls, no bodies. The story is told by the building cross-section, smoke, the floor plan and the street. */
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
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }
function lightsRow(c, t, n, x0, y, gap = 30) { for (let i = 0; i < n; i++) { const a = 0.55 + 0.15 * Math.sin(t * 2 + i); c.save(); c.globalAlpha = a; glow(c, x0 + i * gap, y, 10, 10, '#f8e8b0', 0.6); E(c, x0 + i * gap, y, 3, 3, '#f8f0d8'); c.restore(); } }
function tag(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const s = textSpr(txt, 12, col); R(c, x - 2, y - 2, s.width + 4, 15, bg); TX(c, txt, x, y, col, 12, null); }
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 16, col); c.save(); c.translate(x, y); c.scale(2, 2); R(c, -3, -2, s.width + 6, 20, '#000000'); c.drawImage(s, 0, 0); c.restore(); }
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
const FIREC = '#f88c2c', SMK = '#2c2c30', WSMK = '#d8d8d0', RED = '#e8442c';
const BG_NIGHT = ['#06080c', '#1c2430'];
function nfloor(c, t, f, x0, x1, k, seed = 0) { // flames along the bottom of one floor band; k 0..1
  if (k <= 0) return; const y = flY(f) + FH - 2, w = x1 - x0;
  c.save(); c.globalAlpha = Math.min(1, 0.35 + 0.5 * k); R(c, x0, flY(f), w, FH - 2, '#7c2c10'); c.restore();
  glow(c, x0 + w / 2, y - 6, w * 0.6, 14, FIREC, 0.35 * k + 0.08 * Math.sin(t * 9 + f));
  const n = Math.max(1, Math.round(w / 7 * k)); for (let i = 0; i < n; i++) { const fx = x0 + 3 + (i + 0.5) * (w - 6) / n, h = (5 + 4 * k) + Math.sin(t * 11 + i * 1.7 + seed) * 2.5; PF(c, [fx - 3, y, fx, y - h, fx + 3, y], '#f8a030'); PF(c, [fx - 1.5, y, fx, y - h * 0.55, fx + 1.5, y], '#f8e890'); }
}
function lockIcon(c, x, y, col = '#e8c040') { R(c, x - 3, y, 7, 6, col); R(c, x - 2, y - 3, 1, 3, col); R(c, x + 2, y - 3, 1, 3, col); R(c, x - 2, y - 4, 5, 1, col); P(c, x, y + 2, '#1c1c1c'); }
function keyIcon(c, x, y, col = '#e8c040') { E(c, x, y, 3, 3, col); E(c, x, y, 1, 1, '#1c1c1c'); R(c, x + 3, y - 1, 8, 2, col); R(c, x + 8, y + 1, 1, 2, col); R(c, x + 10, y + 1, 1, 3, col); }
function xMark(c, x, y, s = 5, col = '#f8604c') { L(c, x - s, y - s, x + s, y + s, col, 2); L(c, x + s, y - s, x - s, y + s, col, 2); }

/* ---- the building cut open: B1 + 1F..7F. Elevator shaft at the left, escalator void in the middle, stairs at the right, an air duct.
   o.lit7 (7F still open, warm), o.fire {f: k}, o.void ('open' = escalator shutters open), o.up 0..1 (smoke climbing the shafts),
   o.fill7 0..1 (smoke filling 7F), o.hl floor to outline, o.alarm (bell icons: which rooms hear the button), o.dark7 (7F blackout) ---- */
const BX0 = 184, BX1 = 300, FH = 13, GY = 140;
const flY = f => GY - FH * f; // top of floor f (1..7); f 0 = B1 sits below the ground line
const SH = { ev: 190, esc: 240, duct: 268, st: 288 };
function bldg(c, t, o = {}) {
  VG(c, 0, 0, W, GY, o.bg || ['#04060c', '#0c1220', '#1c2232']);
  for (let i = 0; i < 26; i++) P(c, hash(i * 7) * 170, 30 + hash(i * 11) * 60, DA('#e8ecf8', 0.25 + 0.3 * hash(i)));
  R(c, 0, GY, W, H - GY, '#101014'); R(c, 0, GY, W, 1, '#3c3c44');
  R(c, BX0 - 3, flY(7) - 4, BX1 - BX0 + 6, GY - flY(7) + FH + 7, '#6c6c74'); R(c, BX0 + 10, flY(7) - 10, 30, 7, '#5c5c64'); R(c, BX0 + 70, flY(7) - 8, 18, 5, '#5c5c64');
  for (let f = 0; f <= 7; f++) {
    const y = f === 0 ? GY : flY(f), lit = f === 7 && !o.dark7 && o.lit7 !== false;
    R(c, BX0, y, BX1 - BX0, FH - 2, lit ? '#6c442c' : '#1c1c24');
    if (lit) for (let i = 0; i < 9; i++) P(c, BX0 + 8 + i * 12, y + 2, '#f8e0a0');
    if (o.dimF && o.dimF[f]) { R(c, BX0, y, BX1 - BX0, FH - 2, '#2c2c34'); }
    R(c, BX0, y + FH - 2, BX1 - BX0, 2, '#9c9ca4');
  }
  // elevator shaft
  R(c, SH.ev - 4, flY(7), 9, GY - flY(7) + FH - 2, '#0c0c10'); L(c, SH.ev, flY(7), SH.ev, GY + FH - 2, '#3c3c44');
  // escalators: a void in each slab from 1F to 6F (shutters normally close it after hours)
  for (let f = 1; f <= 6; f++) { const y = flY(f); L(c, SH.esc - 6, y + FH - 3, SH.esc + 6, y - 1, '#7c7c84'); if (o.void === 'open') R(c, SH.esc - 6, y - 2, 12, 3, '#1c1c24'); else R(c, SH.esc - 6, y - 2, 12, 3, '#c8c8a8'); }
  // stairs
  for (let f = 0; f <= 7; f++) { const y = f === 0 ? GY : flY(f); L(c, SH.st - 5, y + FH - 3, SH.st + 5, y + 1, '#8c8c94'); }
  if (o.duct) { L(c, SH.duct, flY(7) + 4, SH.duct, flY(2), '#a8a8b0', 2); L(c, SH.duct, flY(7) + 4, SH.duct + 10, flY(7) + 4, '#a8a8b0', 2); }
  if (o.fire) for (const f in o.fire) nfloor(c, t, +f, BX0, BX1, o.fire[f], +f);
  if (o.up) { const routes = [SH.ev, SH.st, SH.esc].concat(o.duct ? [SH.duct] : []); routes.forEach((x, r) => { for (let i = 0; i < 7; i++) { const u = fr(t * 0.35 + i / 7 + r * 0.13); if (u > o.up) continue; const yy = lerp(flY(3) + 6, flY(7) + 4, u); c.save(); c.globalAlpha = 0.75 * (1 - u * 0.4); E(c, x + Math.sin(t * 2 + i) * 2, yy, 3 + u * 2, 3, SMK); c.restore(); } }); }
  if (o.fill7) { c.save(); c.globalAlpha = Math.min(0.92, o.fill7); R(c, BX0, flY(7), BX1 - BX0, (FH - 2) * Math.min(1, 0.3 + o.fill7), o.white7 ? WSMK : SMK); c.restore(); }
  if (o.hl != null) { const y = o.hl === 0 ? GY : flY(o.hl); c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); c.strokeStyle = '#f8e060'; c.lineWidth = 1; c.strokeRect(BX0 - 1.5, y - 1.5, BX1 - BX0 + 3, FH + 1); c.restore(); }
  if (o.labels !== false) for (let f = 1; f <= 7; f++) { const y = flY(f); TX(c, f + 'F', BX0 - 20, y + 1, f === 7 ? '#f8e0a0' : '#a8a8b8', 12, null); }
}

/* ---- the street front at night (Sennichimae): the 7-storey block between lower buildings, an arcade roof on the right.
   o.closed (only 7F lit), o.fire {f: k}, o.smoke 0..1 (black smoke from the upper windows), o.wave (cloths waved at 7F windows),
   o.bag 0..1 (the rescue chute hangs from a 7F window), o.ladder 0..1, o.crowd (heads along the street), o.dawn, o.burnt ---- */
const FX0 = 92, FX1 = 222;
function facade(c, t, o = {}) {
  VG(c, 0, 0, W, GY, o.dawn ? ['#3c4c6c', '#8c8ca0', '#d8b8a0'] : ['#02040a', '#0a0e1c', '#1c1c30']);
  if (!o.dawn) for (let i = 0; i < 30; i++) P(c, hash(i * 7) * W, 30 + hash(i * 11) * 40, DA('#e8ecf8', 0.2 + 0.3 * hash(i)));
  // neighbours
  R(c, 10, 92, 76, 60, o.dawn ? '#6c6c74' : '#24242c'); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) R(c, 16 + i * 18, 98 + k * 16, 10, 8, o.dawn ? '#8c8c94' : (hash(i * 3 + k) > 0.5 ? '#c8a860' : '#34343c'));
  if (!o.dawn) { const nc = ['#f84c8c', '#4cd8f8', '#f8d84c']; for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.7 + 0.3 * Math.sin(t * 3 + i * 2); R(c, 20 + i * 22, 82, 14, 8, nc[i]); c.restore(); glow(c, 27 + i * 22, 86, 14, 8, nc[i], 0.25); } }
  R(c, 222, 132, 98, 20, o.dawn ? '#8c8c94' : '#2c2c34'); PF(c, [222, 132, 320, 132, 320, 126, 222, 126], o.dawn ? '#a8a8b0' : '#3c3c48'); for (let i = 0; i < 7; i++) L(c, 226 + i * 14, 126, 226 + i * 14, 132, o.dawn ? '#6c6c74' : '#1c1c24');
  // the block
  const wall = o.dawn ? (o.burnt ? '#5c5854' : '#a8a49c') : '#4c4c54';
  R(c, FX0, flY(7) - 6, FX1 - FX0, GY - flY(7) + 6, wall); R(c, FX0 + 20, flY(7) - 14, 40, 8, wall);
  for (let f = 1; f <= 7; f++) {
    const y = flY(f) + 3, fk = o.fire && o.fire[f] || 0;
    for (let i = 0; i < 7; i++) {
      const x = FX0 + 6 + i * 17; let col = o.dawn ? '#3c3c44' : '#1c1c24';
      if (f === 7 && !o.dark7 && !o.dawn) col = '#e8b870';
      if (!o.closed && !o.dawn && f < 7) col = hash(f * 9 + i) > 0.3 ? '#d8c890' : '#34343c';
      if (o.burnt && f >= 2) col = '#141414';
      R(c, x, y, 12, 9, col);
      if (fk > 0) { c.save(); c.globalAlpha = Math.min(1, fk * (0.7 + 0.3 * Math.sin(t * 10 + i * 2 + f))); R(c, x, y, 12, 9, '#f87c2c'); R(c, x + 2, y + 4, 8, 5, '#f8d070'); c.restore(); }
    }
    R(c, FX0, flY(f) + FH - 2, FX1 - FX0, 1, shadeCol(wall, 0.8));
  }
  R(c, FX0, GY - 12, FX1 - FX0, 12, o.dawn ? '#3c3c44' : '#1c1c24');
  if (o.smoke) for (let i = 0; i < 14; i++) { const u = fr(t * 0.18 + i / 14), x0 = FX0 + 10 + (i % 7) * 17; if (u > o.smoke + 0.05) continue; c.save(); c.globalAlpha = 0.8 * (1 - u) * Math.min(1, o.smoke * 1.5); E(c, x0 + u * 26 + Math.sin(i + t) * 4, flY(5) - u * 70, 6 + u * 20, 4 + u * 12, '#141416'); c.restore(); }
  if (o.wave) for (let i = 0; i < 5; i++) { const x = FX0 + 6 + [0, 2, 3, 5, 6][i] * 17, y = flY(7) + 3; R(c, x, y, 12, 9, '#141418'); E(c, x + 6, y + 6, 2.2, 2.4, '#e8c8ac'); const sw = Math.sin(t * 9 + i * 1.3) * 3; PF(c, [x + 8, y + 2, x + 13 + sw, y - 3, x + 16 + sw, y + 1, x + 10, y + 5], i % 2 ? '#f0f0ec' : '#e8d0d8'); }
  if (o.bag) { const x = FX0 + 6 + 4 * 17 + 6, y0 = flY(7) + 10, y1 = lerp(y0, GY - 2, o.bag); c.save(); c.beginPath(); c.moveTo(x - 4, y0); c.quadraticCurveTo(x - 6 + Math.sin(t * 2) * 2, (y0 + y1) / 2, x - 3, y1); c.lineTo(x + 4, y1); c.quadraticCurveTo(x + 3 + Math.sin(t * 2) * 2, (y0 + y1) / 2, x + 4, y0); c.closePath(); c.fillStyle = '#d8d0b8'; c.fill(); c.restore(); R(c, x - 6, y0 - 2, 12, 3, '#8c8c84'); }
  if (o.ladder) ladderTruck(c, t, 30, 150, o.ladder, FX0 + 6 + 17 + 6, flY(7) + 8);
  if (o.ladder2) ladderTruck(c, t, 250, 150, o.ladder2, FX0 + 6 + 6 * 17 + 6, flY(7) + 8, true);
  if (o.crowd) for (let i = 0; i < o.crowd; i++) { const x = (hash(i * 13) * 340) - 10, y = 160 + hash(i * 7) * 12; E(c, x, y, 3, 3.5, ['#1c1c24', '#2c2420', '#24242c'][i % 3]); R(c, x - 4, y + 3, 8, 10, ['#2c2c38', '#3c3024', '#34343c'][i % 3]); }
}
function ladderTruck(c, t, x, y, k, tx, ty, flip) {
  const d = flip ? -1 : 1; R(c, flip ? x - 50 : x, y - 12, 50, 14, '#c82c24'); R(c, flip ? x - 50 : x, y - 12, 50, 3, '#e8e0d8'); R(c, flip ? x - 14 : x + 4, y - 20, 10, 8, '#c82c24'); R(c, flip ? x - 12 : x + 6, y - 18, 6, 4, '#8cacc4');
  E(c, x + d * 10, y + 2, 4, 4, '#141414'); E(c, x + d * 40, y + 2, 4, 4, '#141414');
  const bx = x + d * 30, by = y - 12, ex = lerp(bx, tx, k), ey = lerp(by, ty, k);
  L(c, bx, by, ex, ey, '#c8c8c0', 2); L(c, bx + 3, by + 1, ex + 3, ey + 1, '#c8c8c0', 2); const n = Math.floor(Math.hypot(ex - bx, ey - by) / 5); for (let i = 1; i < n; i++) { const u = i / n; L(c, lerp(bx, ex, u), lerp(by, ey, u), lerp(bx, ex, u) + 3, lerp(by, ey, u) + 1, '#a8a8a0'); }
  if (Math.sin(t * 8) > 0) glow(c, flip ? x - 9 : x + 9, y - 22, 6, 4, '#f8302c', 0.6);
}

/* ---- 7F inside: the Play Town floor. Lift doors at the left, round tables, a stage with a band at the right, a mirror ball.
   o.wisp 0..1 (white smoke from the lift-door gap and the ceiling), o.black 0..1 (black smoke coming down from the ceiling),
   o.dark (lights out), o.people (guests and hostesses at the tables), o.band, o.rush 0..1 (people turn towards the lifts) ---- */
function club(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#1c0c14', '#3c1c24', '#4c2430']); R(c, 0, 30, W, 6, '#2c1018'); for (let i = 0; i < 8; i++) { R(c, 10 + i * 40, 36, 2, 100, '#5c3038'); }
  for (let i = 0; i < 6; i++) { const x = 30 + i * 52; glow(c, x, 40, 16, 8, '#f8d890', 0.35); E(c, x, 38, 3, 2, '#f8f0c8'); }
  E(c, 200, 46, 7, 7, '#c8c8d0'); for (let i = 0; i < 10; i++) { const a = t * 1.5 + i * 0.63; P(c, 200 + Math.cos(a) * 60, 70 + Math.sin(a * 1.3) * 26, DA('#f8f0f8', 0.6)); }
  // lifts
  R(c, 22, 66, 52, 84, '#6c6c70'); R(c, 26, 72, 21, 78, '#a8a8b0'); R(c, 49, 72, 21, 78, '#a8a8b0'); R(c, 47, 72, 2, 78, '#1c1c1c'); R(c, 34, 58, 28, 6, '#1c1c1c'); TX(c, '▲', 41, 57, '#f8e0a0', 12, null);
  // stage
  R(c, 214, 104, 106, 14, '#7c4c2c'); R(c, 214, 104, 106, 2, '#c8a060'); VG(c, 214, 40, 106, 64, ['#4c1c2c', '#6c2c3c']); for (let i = 0; i < 5; i++) R(c, 218 + i * 22, 40, 10, 64, '#5c2434');
  if (o.band !== false) { for (let i = 0; i < 3; i++) person(c, BAND, 238 + i * 26, 104, { f: o.dark ? -1 : (Math.floor(t * 3 + i) % 2 ? 0 : -1), arm: i === 1 ? 'fwd' : null, s: 0.9, flip: i === 2 }); R(c, 258, 90, 10, 4, '#e8c040'); E(c, 292, 98, 7, 5, '#c8c8d0'); }
  R(c, 0, 150, W, 90, '#2c1418'); for (let i = 0; i < 6; i++) R(c, i * 60 + 20, 150, 30, 1, '#4c2028');
  // tables
  const tbl = [[110, 150], [170, 158], [70, 166], [240, 166]];
  if (o.people !== false) {
    const rush = o.rush || 0;
    const ppl = [[CUST, 98, 150, false], [HOST[0], 124, 150, true], [CUST2, 160, 158, false], [HOST[1], 184, 158, true], [CUST, 58, 168, false], [HOST[2], 86, 168, true], [CUST2, 228, 168, false], [HOST[0], 256, 168, true]];
    ppl.forEach(([st, x, y, fl], i) => { const xx = lerp(x, x - 30 - i * 6, rush); person(c, st, xx, y, { flip: rush > 0.1 ? true : fl, f: rush > 0.05 && rush < 0.99 ? Math.floor(t * 7 + i) % 4 : -1, s: 0.95, k: 'n' }); });
  }
  for (const [x, y] of tbl) { E(c, x, y - 12, 13, 4, '#e8e0d0'); R(c, x - 1, y - 9, 2, 8, '#5c3c2c'); E(c, x - 4, y - 14, 1.5, 2.5, '#f8e0a0'); }
  if (o.wisp) { for (let i = 0; i < 12; i++) { const u = fr(t * 0.3 + i / 12); if (u > o.wisp) continue; c.save(); c.globalAlpha = 0.55 * (1 - u); E(c, 48 + u * (40 + i * 6) + Math.sin(t * 2 + i) * 3, 110 - u * 70 + (i % 3) * 6, 3 + u * 8, 2 + u * 4, WSMK); c.restore(); } c.save(); c.globalAlpha = 0.3 * o.wisp; R(c, 0, 30, W, 14 * o.wisp, WSMK); c.restore(); }
  if (o.black) { const h = 120 * o.black; VG(c, 0, 30, W, h, ['#0c0c0e', 'rgba(20,20,22,0.85)', 'rgba(30,30,34,0.0)']); for (let i = 0; i < 10; i++) { c.save(); c.globalAlpha = 0.8; E(c, ((i * 41 + t * 12) % 360) - 20, 30 + h * 0.85, 20, 8, '#141416'); c.restore(); } }
  if (o.dark) { c.save(); c.globalAlpha = 0.9; R(c, 0, 0, W, H, '#020204'); c.restore(); }
}

/* ---- 7F seen from above: lifts (EV) at the left, four stairs A / B / E / F, the office with the keys, the cloakroom by B.
   o.lock [ids] (padlock on those doors), o.signA (a signboard pasted over A), o.curtainF (curtain + box seats in front of F),
   o.keys (key ring in the office), o.ductSmoke 0..1, o.evSmoke 0..1, o.hl id (ring), o.path [id] (arrow from the floor to that door),
   o.inflow 0..1 (smoke pours in from F) ---- */
const PL7 = { x0: 136, y0: 40, x1: 304, y1: 146 };
const ST7 = { A: [206, 40], E: [304, 72], F: [252, 146], B: [136, 126] };
function plan7(c, t, o = {}) {
  bgF(c, '#0c1018', t); c.save(); c.translate(8, 0);
  const { x0, y0, x1, y1 } = PL7; R(c, x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6, '#a8a8b0'); R(c, x0, y0, x1 - x0, y1 - y0, '#3c2c34');
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) { const x = 186 + i * 12 + (k % 2) * 6, y = 82 + k * 14; if (x > 290) continue; E(c, x, y, 3, 3, '#7c5c4c'); }
  R(c, 200, 50, 60, 16, '#6c3c2c'); tag(c, 212, 52, 'ステージ', '#f4ecd8', '#6c3c2c');
  R(c, x0, y0, 22, 34, '#5c5c64'); R(c, x0 + 3, y0 + 3, 16, 12, '#1c1c24'); R(c, x0 + 3, y0 + 19, 16, 12, '#1c1c24'); TX(c, 'EV', x0 + 4, y0 + 36, '#c8c8d0', 12, null);
  R(c, 266, 104, 38, 26, '#4c4c54'); tag(c, 268, 108, '事務所', '#f4ecd8', '#4c4c54');
  R(c, x0, 110, 28, 12, '#5c4c3c'); TX(c, 'クローク', x0 + 1, 97, '#e8d8b8', 12, null);
  if (o.curtainF) { for (let i = 0; i < 9; i++) R(c, 234 + i * 4, 134, 3, 9, i % 2 ? '#8c2c3c' : '#a83c4c'); R(c, 230, 128, 44, 5, '#6c4c3c'); }
  for (const id of ['A', 'B', 'E', 'F']) { const [x, y] = ST7[id], vert = id === 'E' || id === 'B'; const w = vert ? 6 : 16, h = vert ? 16 : 6; R(c, x - w / 2, y - h / 2, w, h, '#e8e0d0'); const lx = id === 'E' ? x - 16 : id === 'B' ? x + 6 : x - 4, ly = id === 'A' ? y + 5 : id === 'F' ? y - 19 : y - 6; tag(c, lx, ly, id, '#1c1c1c', o.hl === id ? '#f8e060' : '#c8c8c0'); }
  if (o.signA) { R(c, ST7.A[0] - 10, y0 + 2, 20, 9, '#e8c070'); L(c, ST7.A[0] - 7, y0 + 5, ST7.A[0] + 7, y0 + 5, '#5c3c1c'); L(c, ST7.A[0] - 7, y0 + 8, ST7.A[0] + 4, y0 + 8, '#5c3c1c'); }
  for (const id of (o.lock || [])) { const [x, y] = ST7[id]; lockIcon(c, id === 'E' ? x - 26 : id === 'A' ? x + 14 : id === 'F' ? x + 14 : x + 12, id === 'A' ? y + 4 : id === 'F' ? y - 12 : y - 2); }
  if (o.keys) { keyIcon(c, 280, 124); keyIcon(c, 286, 120, '#d8b030'); }
  if (o.ductSmoke) for (let i = 0; i < 8; i++) { const u = fr(t * 0.6 + i / 8); if (u > o.ductSmoke) continue; c.save(); c.globalAlpha = 0.7 * (1 - u); E(c, 262 - u * 26, 112 + Math.sin(i * 2 + t) * 4, 3 + u * 6, 2 + u * 4, '#5c5c60'); c.restore(); }
  if (o.evSmoke) { for (let i = 0; i < 10; i++) { const u = fr(t * 0.4 + i / 10); if (u > o.evSmoke) continue; c.save(); c.globalAlpha = 0.75 * (1 - u * 0.6); E(c, x0 + 26 + u * 40, y0 + 18 + Math.sin(i + t) * 8 + u * 10, 4 + u * 10, 3 + u * 6, '#2c2c30'); c.restore(); } }
  if (o.inflow) { const [x, y] = ST7.F; for (let i = 0; i < 14; i++) { const u = fr(t * 0.5 + i / 14); if (u > o.inflow) continue; c.save(); c.globalAlpha = 0.8 * (1 - u * 0.5); E(c, x + Math.sin(i * 3) * 30 * u, y - 6 - u * 80, 4 + u * 14, 3 + u * 8, '#1c1c20'); c.restore(); } glow(c, x, y - 10, 30, 16, '#f86c2c', 0.25 * o.inflow); }
  if (o.hl) { const [x, y] = ST7[o.hl]; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6); c.strokeStyle = '#f8e060'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.stroke(); c.restore(); }
  for (const [id, k] of (o.path || [])) { if (k <= 0) continue; const [tx, ty] = id === 'EV' ? [x0 + 22, y0 + 17] : ST7[id], sx = 220, sy = 100, ex = lerp(sx, tx, k), ey = lerp(sy, ty, k); L(c, sx, sy, ex, ey, '#f8e060', 2); if (k > 0.95) { const a = Math.atan2(ty - sy, tx - sx); PF(c, [tx - Math.cos(a) * 2, ty - Math.sin(a) * 2, tx - Math.cos(a - 0.5) * 8, ty - Math.sin(a - 0.5) * 8, tx - Math.cos(a + 0.5) * 8, ty - Math.sin(a + 0.5) * 8], '#f8e060'); } }
  c.restore();
}

/* ---- timeline 22:30..22:55 on a bar; marks [[min, label, col]], o.win [from, to] shaded window ---- */
function timeline(c, t, marks, o = {}) {
  bgF(c, '#0c0e14', t); const x0 = 48, x1 = 296, y = 112, m0 = 30, m1 = 52, X = m => lerp(x0, x1, (m - m0) / (m1 - m0));
  R(c, x0, y, x1 - x0, 3, '#8c8c94'); for (let m = m0; m <= m1; m += 2) R(c, X(m), y - 2, 1, 7, '#5c5c64');
  TX(c, '22:30', x0 - 10, y + 8, '#a8a8b0', 12, null); TX(c, '22:50', X(50) - 12, y + 8, '#a8a8b0', 12, null);
  if (o.win) { const [a, b] = o.win, k = o.winK == null ? 1 : o.winK; c.save(); c.globalAlpha = 0.45; R(c, X(a), y - 30, (X(b) - X(a)) * k, 28, '#3c8c5c'); c.restore(); }
  marks.forEach(([m, lb, col, k], i) => { if (k <= 0) return; const x = X(m); R(c, x - 1, y - 8 - (i % 2) * 16, 2, 8 + (i % 2) * 16, col || '#f8e060'); E(c, x, y + 1, 3, 3, col || '#f8e060'); tag(c, Math.min(x - 14, 268), y - 22 - (i % 2) * 16, lb, '#1c1c1c', col || '#f8e060'); });
}

/* ---- the rescue chute as a diagram: the window, the cloth tube to the ground; o.inside (arrow down inside: the right way),
   o.ask ('?' next to the window: nobody knew), o.noTrain (a training sheet with no entries) ---- */
function chute(c, t, o = {}) {
  bgF(c, '#0c1018', t); R(c, 150, 40, 40, 112, '#5c5c64'); R(c, 156, 50, 22, 18, '#1c1c24'); R(c, 156, 50, 22, 2, '#8c8c94'); TX(c, '7F', 160, 72, '#f8e0a0', 12, null);
  R(c, 110, 150, 200, 2, '#8c8c94');
  c.save(); c.beginPath(); c.moveTo(178, 58); c.quadraticCurveTo(236, 80, 252, 146); c.lineTo(270, 146); c.quadraticCurveTo(252, 76, 178, 66); c.closePath(); c.fillStyle = '#d8d0b8'; c.fill(); c.restore();
  E(c, 182, 62, 4, 6, '#3c3c44'); R(c, 252, 146, 18, 4, '#a8a090');
  if (o.inside) { const u = fr(t * 0.5); c.save(); c.globalAlpha = 0.9; const px = lerp(190, 258, u), py = lerp(66, 140, u * u * 0.6 + u * 0.4); PF(c, [px - 4, py - 4, px + 4, py - 4, px, py + 3], '#2c8c4c'); c.restore(); plate(c, 200, 120, '筒の中を滑る', '#8ce0a0'); }
  if (o.ask) { const k = eOut(sg(t, o.ask, o.ask + 0.3)); if (k > 0) { c.save(); c.translate(130, 70); c.scale(k * 2, k * 2); TX(c, '?', -4, -8, '#f8e060', 16, null); c.restore(); } }
}

/* ---- cast (1972) ---- */
const WORKER = { id: 'wk', top: 'uniform', coat: '#5c6c7c', pants: '#4c5c6c', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#1c1814', hairStyle: 'short', hat: 'helmet', hatCol: '#e8e8e0' };
const GUARD = { id: 'gd', top: 'uniform', coat: '#2c3448', pants: '#2c3448', shoes: '#141414', skin: '#e8c8ac', hair: '#1c1814', hairStyle: 'short', hat: 'cap', hatCol: '#2c3448' };
const CUST = { id: 'cu', top: 'jacket', coat: '#3c3c48', shirt: '#e8e8e0', tie: '#7c2c2c', pants: '#3c3c48', shoes: '#141414', skin: '#e8c8ac', hair: '#1c1814', hairStyle: 'short' };
const CUST2 = { id: 'cu2', top: 'jacket', coat: '#5c4c3c', shirt: '#e8e4d0', tie: '#2c3c5c', pants: '#4c3c30', shoes: '#2c1c14', skin: '#e0c0a0', hair: '#2c241c', hairStyle: 'short' };
const HOST = ['#c83c6c', '#3c6cb8', '#e8c040'].map((col, i) => ({ id: 'hs' + i, top: 'dress', coat: col, shoes: '#1c1c1c', skin: ['#f0d0b8', '#ecd0b8', '#f0d8c0'][i], hair: ['#1c1814', '#2c201c', '#3c2c20'][i], hairStyle: 'long' }));
const CLOAK = { id: 'ck', top: 'dress', coat: '#5c3c6c', shoes: '#1c1c1c', skin: '#ecd0b8', hair: '#1c1814', hairStyle: 'long' };
const BAND = { id: 'bd', top: 'jacket', coat: '#e8e4d8', shirt: '#1c1c1c', tie: '#c82c2c', pants: '#1c1c24', shoes: '#141414', skin: '#e8c8ac', hair: '#1c1814', hairStyle: 'short' };
const FIREMAN = { id: 'fm', top: 'uniform', coat: '#2c3040', pants: '#2c3040', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#1c1814', hat: 'helmet', hatCol: '#c8c8c0' };
const MONK = { id: 'mk', top: 'dress', coat: '#2c2c30', shoes: '#2c2c2c', skin: '#e8c8ac', hair: '#e8c8ac', hairStyle: 'short' };
const FACE = {};
const PORTRAITS = {};
function report(c, x, y, title, o = {}) { const w = o.w || 110, h = o.h || 130; R(c, x + 3, y + 3, w, h, '#06080a'); R(c, x, y, w, h, '#f0ece0'); R(c, x, y, w, 4, '#c8c0a8'); TX(c, title, x + 8, y + 10, '#2c2c34', 12, null); for (let i = 0; i < 8; i++) R(c, x + 8, y + 32 + i * 11, w - 16 - (i % 3) * 14, 2, '#8c8c8c'); if (o.year && y + h - 18 < 136) TX(c, o.year, x + 8, y + h - 18, '#5c5c64', 12, null); }
