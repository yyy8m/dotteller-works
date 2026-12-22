/* ================= 記録 #041 チェルノブイリ原子力発電所事故: helpers, places, props, cast ================= */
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
const BG_CTRL = ['#0c1410', '#24342c'], BG_DARK = ['#06080c', '#1c2430'];
const RED = '#e8442c', GLOWC = '#f8b048';

/* ---- the plant from outside: four reactor blocks in a row, the tall striped stack between 3 and 4, the cooling pond.
   o.night, o.burst (unit 4 broken open, glowing), o.fire (small fires on roofs), o.smoke, o.sarc (the sarcophagus), o.arch (the new arch), o.dawn ---- */
function plant(c, t, o = {}) {
  const sky = o.night ? ['#02040a', '#08101c', '#141c2c'] : o.dawn ? ['#2c344c', '#7c6c7c', '#d8a88c'] : ['#6c8cac', '#a8bccc', '#d8dcd8'];
  VG(c, 0, 0, W, 150, sky);
  if (o.night) for (let i = 0; i < 40; i++) P(c, hash(i * 7) * W, hash(i * 11) * 90, DA('#e8ecf8', 0.3 + 0.4 * hash(i)));
  PF(c, [0, 136, 60, 128, 140, 132, 220, 126, 320, 134, 320, 150, 0, 150], o.night ? '#0c1410' : '#4c5c44');
  R(c, 0, 148, W, 92, o.night ? '#141814' : '#5c6450');
  const g = o.night ? '#3c4048' : '#b8b4a8', g2 = o.night ? '#2c3038' : '#8c887c', win = o.night ? '#f8e0a0' : '#5c6470';
  // turbine hall: long low block behind
  R(c, 20, 112, 280, 36, g2); R(c, 20, 110, 280, 3, shadeCol(g2, 0.8));
  for (let u = 0; u < 4; u++) { const x = 30 + u * 68; if (u === 3 && (o.sarc || o.arch)) continue; R(c, x, 88, 52, 60, g); R(c, x, 86, 52, 3, shadeCol(g, 0.8)); for (let k = 0; k < 4; k++) R(c, x + 6 + k * 12, 100, 6, 4, o.night && hash(u * 5 + k) > 0.4 ? win : shadeCol(g, 0.75)); }
  // the stack (red and white)
  const sx = 232; for (let i = 0; i < 8; i++) R(c, sx, 26 + i * 8, 10, 8, i % 2 ? '#e8e4dc' : '#b83c2c'); R(c, sx - 2, 24, 14, 3, '#3c3c3c'); L(c, sx - 8, 90, sx, 40, '#5c5c5c'); L(c, sx + 18, 90, sx + 10, 40, '#5c5c5c');
  if (o.burst) { const x = 234; PF(c, [x, 148, x, 96, x + 10, 84, x + 18, 98, x + 30, 80, x + 40, 96, x + 52, 90, x + 52, 148], '#2c2c30'); glow(c, x + 26, 92, 40, 30, GLOWC, 0.5 + 0.15 * Math.sin(t * 7)); E(c, x + 26, 94, 12, 5, '#f8d890'); }
  if (o.fire) for (let i = 0; i < 5; i++) { const fx = 220 + i * 14 + (i % 2) * 6, fy = 86 + (i % 3) * 8, h = 5 + Math.sin(t * 9 + i) * 2; PF(c, [fx - 3, fy, fx, fy - h, fx + 3, fy], '#f8a030'); P(c, fx, fy - h + 2, '#f8f0a0'); }
  if (o.smoke) for (let i = 0; i < 9; i++) { const u = fr(t * 0.12 + i / 9); c.save(); c.globalAlpha = 0.55 * (1 - u); E(c, 260 + u * 40 + Math.sin(i) * 6, 84 - u * 80, 6 + u * 18, 4 + u * 12, o.night ? '#3c3c44' : '#7c7c80'); c.restore(); }
  if (o.sarc) { PF(c, [230, 148, 236, 92, 270, 80, 290, 96, 290, 148], '#6c6c68'); for (let i = 0; i < 5; i++) L(c, 238 + i * 10, 148, 240 + i * 10, 90 - i * 2, '#5c5c58'); R(c, 252, 76, 24, 8, '#5c5c58'); }
  if (o.arch) { c.save(); c.beginPath(); c.ellipse(262, 148, 60, 70, 0, Math.PI, 2 * Math.PI); c.closePath(); c.fillStyle = '#c8ccd0'; c.fill(); c.restore(); for (let i = 1; i < 6; i++) { c.save(); c.beginPath(); c.ellipse(262, 148, 60 - i * 2, 70 - i * 2, 0, Math.PI, 2 * Math.PI); c.strokeStyle = i % 2 ? '#a8acb4' : '#dcdfe4'; c.stroke(); c.restore(); } for (let k = 0; k < 7; k++) L(c, 206 + k * 18, 148, 210 + k * 16, 92 + Math.abs(k - 3) * 10, '#9ca0a8'); }
  // cooling pond in front
  R(c, 0, 176, W, 64, o.night ? '#0c1420' : '#5c7c94'); for (let i = 0; i < 6; i++) R(c, ((i * 61 + t * 6) % 360) - 20, 184 + i * 8, 30, 1, o.night ? '#1c2c3c' : '#8cacc4');
  if (o.dawn || o.night) { c.save(); c.globalAlpha = o.night ? 0.25 : 0.12; R(c, 0, 0, W, H, '#06080c'); c.restore(); }
}

/* ---- the control room of unit 4: panel wall with gauges, the round core display, the desk; o.alarm (red flashing), o.press (finger on AZ-5) ---- */
function controlRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c2420'); R(c, 0, 0, W, 16, '#0c100e'); for (let i = 0; i < 6; i++) R(c, 20 + i * 54, 4, 40, 4, '#e8f0e0');
  R(c, 0, 16, W, 110, '#7c8c80'); R(c, 0, 124, W, 4, '#4c5c50');
  for (let i = 0; i < 14; i++) for (let k = 0; k < 4; k++) { const x = 8 + i * 22, y = 24 + k * 24; if (x > 120 && x < 200) continue; R(c, x, y, 16, 14, '#e8ece4'); E(c, x + 8, y + 8, 5, 5, '#2c3430'); L(c, x + 8, y + 8, x + 8 + Math.cos(t * 0.5 + i + k) * 4, y + 8 - Math.abs(Math.sin(t * 0.5 + i * k)) * 4, o.alarm ? RED : '#1c1c1c'); }
  // the round core map: a grid of small lamps inside a circle
  E(c, 160, 70, 40, 40, '#2c3430'); for (let i = -6; i <= 6; i++) for (let k = -6; k <= 6; k++) { if (i * i + k * k > 38) continue; const on = hash(i * 31 + k * 7 + Math.floor(t * (o.alarm ? 4 : 0.5))) > 0.5; R(c, 160 + i * 6 - 2, 70 + k * 6 - 2, 4, 4, on ? (o.alarm ? '#f86c4c' : '#f8e8a0') : '#4c5c50'); }
  R(c, 0, 150, W, 90, '#3c4840'); PF(c, [0, 150, W, 150, W, 132, 0, 132], '#5c6c60'); for (let i = 0; i < 18; i++) R(c, 10 + i * 17, 136, 8, 5, ['#e8e0c0', '#5c7c5c', '#c8c0a0'][i % 3]);
  // AZ-5: a red button under a cover at the right of the desk
  R(c, 248, 134, 22, 12, '#2c2c2c'); E(c, 259, 140, 7, 4, o.pressed ? '#a81c14' : RED); TX(c, 'AZ-5', 270, 132, '#f8e8b0', 16, null); // 連絡102: right of the button, clear of the operator, 16px
  if (o.alarm) { c.save(); c.globalAlpha = 0.18 + 0.14 * Math.sin(t * 12); R(c, 0, 0, W, H, '#c81818'); c.restore(); }
}

/* ---- the reactor cut open, as a diagram: graphite stack (grey), water channels (blue), control rods (black) with graphite tips (light);
   o.rods: 0 (pulled out) .. 1 (fully in); o.rodsIn: how many of the 7 rods are still in (0..7); o.boil 0..1 (steam bubbles);
   o.hotLow 0..1 (the bottom glows red); o.xenon 0..1 (purple dots); o.boom (the lid flies) ---- */
function coreDiag(c, t, o = {}) {
  bgF(c, '#0c1018', t); const x0 = 196, y0 = 76, w = 104, h = 68, sp = w / 8;
  R(c, x0 - 5, y0 - 5, w + 10, h + 10, '#3c4048'); R(c, x0, y0, w, h, '#5c5c60');
  for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) R(c, x0 + 1 + i * sp, y0 + 1 + k * (h / 4), sp - 2, h / 4 - 2, (i + k) % 2 ? '#6c6c70' : '#646468');
  const nCh = 7; for (let i = 0; i < nCh; i++) R(c, x0 + sp * (i + 0.5) - 1, y0, 3, h, '#2c5c9c');
  if (o.boil) for (let i = 0; i < 30 * o.boil; i++) { const ch = i % nCh, x = x0 + sp * (ch + 0.5), u = fr(t * (0.5 + hash(i) * 0.5) + hash(i * 3)); E(c, x + 0.5, y0 + h - u * h, 1.5, 1.5, '#e8f0f8'); }
  if (o.xenon) for (let i = 0; i < 30 * o.xenon; i++) P(c, x0 + hash(i * 7) * w, y0 + hash(i * 13) * h, '#c87cf8');
  if (o.hotLow) { c.save(); c.globalAlpha = Math.min(1, 0.6 * o.hotLow + 0.15 * Math.sin(t * 10) * o.hotLow); VG(c, x0, y0 + h * 0.55, w, h * 0.45, ['rgba(0,0,0,0)', '#f8602c', '#f8d060']); c.restore(); }
  const nR = 7, inN = o.rodsIn == null ? 7 : o.rodsIn, d = o.rods == null ? 0.5 : o.rods;
  for (let i = 0; i < nR; i++) { const x = x0 + sp * (i + 1) - 2, isIn = i < inN, k = isIn ? Math.max(d, 0.5) : d * 0.3, tipY = y0 - 26 + k * (h + 6); R(c, x, y0 - 32, 4, tipY - (y0 - 32), '#1c1c20'); R(c, x, tipY, 4, 10, '#c8c8c0'); if (o.glowTips) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 8); R(c, x - 1, tipY - 1, 6, 12, '#f8f060'); c.restore(); } if (tipY + 10 < y0 + h) R(c, x + 1, Math.max(y0, tipY + 10), 2, y0 + h - Math.max(y0, tipY + 10), '#4c8cd8'); }
  R(c, x0 - 8, y0 - 36, w + 16, 5, '#3c3c44');
  if (o.boom) { const k = eOut(o.boom), cx = x0 + w / 2; c.save(); c.translate(cx, y0 - 34 - k * 30); c.rotate(k * 0.6); R(c, -w / 2 - 6, -4, w + 12, 7, '#5c5c64'); c.restore(); for (let i = 0; i < 14; i++) { const a = -Math.PI * hash(i * 3), r = k * (20 + hash(i) * 60); R(c, cx + Math.cos(a) * r, y0 - Math.abs(Math.sin(a)) * r, 4, 4, i % 2 ? '#6c6c70' : '#f8a030'); } glow(c, cx, y0, 70 * k, 40 * k, GLOWC, 0.6 * (1 - k * 0.5)); }
  if (o.label !== false) { tag(c, 150, 96, '黒鉛', '#f4ecd8', '#5c5c60'); tag(c, 150, 114, '冷却水', '#f4ecd8', '#2c5c9c'); tag(c, 150, 132, '制御棒', '#f4ecd8', '#1c1c20'); }
}

/* ---- power graph: a line over time with a dashed band "normal" ---- */
function powerGraph(c, t, pts, k, o = {}) {
  bgF(c, '#0c1410', t); R(c, 30, 40, 260, 104, '#142018'); for (let i = 0; i < 5; i++) R(c, 30, 40 + i * 24, 260, 1, '#24342c');
  L(c, 30, 144, 290, 144, '#a8b8a8'); L(c, 30, 40, 30, 144, '#a8b8a8'); TX(c, '出力', 260, 42, '#a8c8a8', 12, null);
  const n = Math.max(2, Math.floor(pts.length * k)), sub = pts.slice(0, n); PL(c, sub.flatMap(([x, y]) => [30 + x * 2.6, 144 - y * 0.98]), o.col || '#f8d860', 2);
  const [lx, ly] = sub[sub.length - 1]; E(c, 30 + lx * 2.6, 144 - ly * 0.98, 3, 3, '#f8f0c0');
  for (const [x, lb] of (o.marks || [])) { L(c, 30 + x * 2.6, 144, 30 + x * 2.6, 134, '#e8e0c0'); tag(c, 30 + x * 2.6 - 10, 118, lb, '#f4ecd8', '#24342c'); }
}

/* ---- Pripyat: apartment blocks, birches, a street; o.empty (no people, still), o.buses (n buses along the street), o.wedding ---- */
function town(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.dusk ? ['#3c4460', '#8c7c84', '#d8a88c'] : ['#7c9cbc', '#b8c8d8', '#e0e4e0']);
  for (let i = 0; i < 5; i++) { const x = 10 + i * 66, h = 54 + (i % 3) * 14; R(c, x, 118 - h, 50, h, '#d8d4c8'); for (let r = 0; r < Math.floor(h / 12); r++) for (let k = 0; k < 4; k++) R(c, x + 5 + k * 11, 118 - h + 6 + r * 12, 6, 6, o.empty ? '#4c5058' : (hash(i * 9 + r * 4 + k) > 0.7 ? '#e8d8a8' : '#6c7c8c')); }
  R(c, 0, 118, W, 12, '#5c7c4c'); for (let i = 0; i < 9; i++) { const x = 18 + i * 36; L(c, x, 130, x, 100, '#e8e8e0', 2); E(c, x, 100, 9, 10, '#5c8c4c'); }
  R(c, 0, 130, W, 110, '#7c7c78'); R(c, 0, 150, W, 2, '#e8e4d0');
  if (o.buses) for (let i = 0; i < o.buses; i++) { const x = ((i * 70 + (o.move || 0)) % 420) - 60; R(c, x, 120, 56, 22, '#e8c040'); R(c, x, 138, 56, 4, '#3c3c3c'); for (let k = 0; k < 5; k++) R(c, x + 4 + k * 10, 124, 7, 7, '#6c8cac'); E(c, x + 10, 144, 4, 4, '#1c1c1c'); E(c, x + 44, 144, 4, 4, '#1c1c1c'); }
}
// a Soviet helicopter seen from the side, dropping a sack; k drop progress
function heli(c, x, y, t, o = {}) { const s = o.s || 1; c.save(); c.translate(x, y); c.scale(s, s); R(c, -20, -6, 34, 14, '#4c5c3c'); PF(c, [14, -4, 40, -2, 40, 2, 14, 4], '#4c5c3c'); R(c, 36, -8, 4, 8, '#4c5c3c'); R(c, -18, -3, 10, 6, '#8cacc4'); L(c, -14, 8, -14, 12, '#2c2c2c'); L(c, 6, 8, 6, 12, '#2c2c2c'); L(c, -18, 12, 10, 12, '#2c2c2c'); const r = Math.sin(t * 40) * 30; L(c, -2 - r, -10, -2 + r, -10, '#1c1c1c', 2); R(c, -3, -10, 2, 4, '#1c1c1c'); c.restore(); }
// a dark flooded basement: pipes, a valve wheel, torch beams
function basement(c, t, o = {}) { R(c, 0, 0, W, H, '#06080a'); for (let i = 0; i < 3; i++) { R(c, 0, 40 + i * 22, W, 8, '#1c2024'); R(c, 0, 40 + i * 22, W, 2, '#2c3034'); } R(c, 0, 150, W, 90, '#0c1418'); for (let i = 0; i < 6; i++) R(c, ((i * 53 + t * 5) % 360) - 20, 156 + i * 6, 24, 1, '#1c2c34'); if (o.torch) { glow(c, o.torch[0], o.torch[1], 70, 40, '#f8f0c8', 0.35); } E(c, 220, 92, 18, 18, '#3c3c40'); E(c, 220, 92, 14, 14, '#06080a'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + (o.turn || 0); L(c, 220 - Math.cos(a) * 14, 92 - Math.sin(a) * 14, 220 + Math.cos(a) * 14, 92 + Math.sin(a) * 14, '#5c5c64', 2); } R(c, 216, 106, 8, 44, '#3c3c40'); }
// Europe, very simplified: the plume spreads from Chernobyl; o.k 0..1; o.marks [[x, y, label, col]]
const EU = { チェルノブイリ: [222, 112], スウェーデン: [104, 54] };
function europe(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#1c3048', '#24384c', '#1c3048']); const land = '#a8a080', land2 = '#98906c';
  PF(c, [0, 96, 40, 92, 70, 100, 96, 92, 118, 82, 136, 74, 160, 72, 186, 60, 214, 54, 250, 40, 320, 34, 320, 240, 0, 240], land);
  PF(c, [44, 24, 76, 14, 112, 16, 134, 30, 138, 50, 126, 66, 108, 76, 94, 70, 84, 52, 70, 40], land);
  PF(c, [146, 20, 176, 16, 190, 34, 182, 54, 160, 58, 150, 44], land2);
  for (let i = 0; i < 6; i++) R(c, 20 + i * 50, 150 + (i % 2) * 20, 40, 1, land2);
  tag(c, 270, 46, 'ソ連', '#f4ecd8', '#5c4c34');
  if (o.k) { c.save(); c.globalAlpha = 0.4; const k = o.k; for (let i = 0; i < 16; i++) { const u = hash(i * 7), bx = lerp(222, 104, u * k) + (hash(i * 3) - 0.5) * 40 * k, by = lerp(112, 56, u * k) + (hash(i * 5) - 0.5) * 30 * k; E(c, bx, by, 8 + k * 10, 5 + k * 7, '#e8d84c'); } c.restore(); }
  for (const [x, y, lb, col] of (o.marks || [])) { E(c, x, y, 3, 3, col || RED); E(c, x, y, 1.5, 1.5, '#f4ecd8'); if (lb) tag(c, x + 5, y - 7, lb, '#f4ecd8', col || '#5c1c14'); }
}
// a hospital ward: beds in a row, a window; patients lying under sheets (no injuries shown)
function ward(c, t, o = {}) { R(c, 0, 0, W, H, '#c8ccc4'); R(c, 0, 0, W, 10, '#a8aca4'); R(c, 120, 20, 80, 60, '#8cacc8'); L(c, 160, 20, 160, 80, '#e8ece4', 2); R(c, 0, 130, W, 110, '#8c948c'); for (let i = 0; i < 3; i++) { const x = 30 + i * 100; R(c, x, 120, 70, 24, '#f0f0ec'); R(c, x, 144, 4, 16, '#5c5c5c'); R(c, x + 66, 144, 4, 16, '#5c5c5c'); R(c, x, 108, 4, 36, '#5c5c5c'); E(c, x + 14, 116, 8, 6, '#e8c8ac'); R(c, x + 8, 110, 14, 4, '#3c2c1c'); R(c, x + 4, 116, 62, 8, '#dce4ec'); } if (o.dim) dim(c, o.dim, '#0c1018'); }
// a document: paper with title and lines, optional red stamp text
function report(c, x, y, title, o = {}) { const w = o.w || 110, h = o.h || 130; R(c, x + 3, y + 3, w, h, '#06080a'); R(c, x, y, w, h, '#f0ece0'); R(c, x, y, w, 4, '#c8c0a8'); TX(c, title, x + 8, y + 10, '#2c2c34', 12, null); for (let i = 0; i < 8; i++) R(c, x + 8, y + 32 + i * 11, w - 16 - (i % 3) * 14, 2, '#8c8c8c'); if (o.year && y + h - 18 < 136) TX(c, o.year, x + 8, y + h - 18, '#5c5c64', 12, null); }
// bar pair (before / after)
function barsAB(c, t, a, b, la, lb, k = 1, o = {}) { bgF(c, '#141c24', t); L(c, 60, 128, 270, 128, '#a8b0b8'); const mx = Math.max(a, b), ha = Math.max(2, a / mx * 52 * k), hb = Math.max(2, b / mx * 52 * k); R(c, 90, 128 - ha, 50, ha, '#5c7c9c'); R(c, 190, 128 - hb, 50, hb, o.col || '#c84c3c'); tag(c, 90, 131, la, '#f4ecd8', '#24303c'); tag(c, 190, 131, lb, '#f4ecd8', '#24303c'); if (k > 0.95) { tag(c, 100, 112 - ha, a + (o.suf || ''), '#f8e8b0', '#000'); tag(c, 196, 112 - hb, b + (o.suf || ''), '#f8e8b0', '#000'); } }

/* ---- cast ---- */
const OPER = { id: 'op', top: 'jacket', coat: '#e8ece4', shirt: '#c8ccd0', tie: '#3c4c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short', hat: 'cap', hatCol: '#e8ece4' };
const OPER2 = Object.assign({}, OPER, { id: 'op2', hair: '#8c6c3c', skin: '#e0c0a0' });
const BOSS = { id: 'bo', top: 'jacket', coat: '#3c3c44', shirt: '#e8e8e0', tie: '#5c2c2c', pants: '#3c3c44', shoes: '#141414', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short' };
const FIRE = { id: 'fi', top: 'uniform', coat: '#3c3c34', pants: '#3c3c34', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#3c2c1c', hat: 'helmet', hatCol: '#8c8c84' };
const ENG = { id: 'en', top: 'sweater', coat: '#4c5c4c', pants: '#2c2c34', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#1c1814', hairStyle: 'short', hat: 'helmet', hatCol: '#e8c040' };
const SWE = { id: 'sw', top: 'jacket', coat: '#3c5c8c', shirt: '#e8e8e0', tie: '#1c1c1c', pants: '#2c2c34', shoes: '#5c3c2c', skin: '#ecd0b8', hair: '#c8a870', hairStyle: 'short' };
const RES = ['#7c3c4c', '#3c4c6c', '#6c5c3c', '#4c6c4c', '#8c7c5c'].map((col, i) => ({ id: 'rs' + i, top: i % 2 ? 'dress' : 'sweater', coat: col, pants: '#3c3c44', shoes: '#2c2c2c', skin: ['#ecd0b8', '#e8c8ac'][i % 2], hair: ['#5c4030', '#1c1814', '#8c6c3c', '#c8a870', '#3c2c1c'][i], hairStyle: i % 2 ? 'long' : 'short' }));
const BRIDE = { id: 'br', top: 'dress', coat: '#f4f4f0', shoes: '#e8e8e8', skin: '#ecd0b8', hair: '#8c6c3c', hairStyle: 'long' };
const GROOM = { id: 'gr', top: 'jacket', coat: '#1c1c24', shirt: '#f0f0f0', tie: '#8c1c1c', pants: '#1c1c24', shoes: '#141414', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short' };
function manFace(id, o = {}) {
  return SPR('mF' + id + (o.blink || 0), 48, 48, c => {
    const sk = o.skin || '#e8c8ac', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], o.coat || '#e8ece4'); PF(c, [19, 37, 24, 44, 29, 37], o.shirt || '#c8ccd0'); R(c, 23, 38, 3, 6, o.tie || '#3c4c5c');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 14, 10, 20, 7, 30, 7, 35, 11, 35, 18, 32, 13, 22, 12, 16, 15], o.hair || '#3c2c1c');
    if (o.cap) { R(c, 12, 4, 24, 9, '#f0f2ec'); R(c, 11, 11, 26, 3, '#d8dcd4'); }
    L(c, 17, 17, 22, 17, o.brow || o.hair || '#3c2c1c'); L(c, 26, 17, 31, 17, o.brow || o.hair || '#3c2c1c');
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2);
    if (o.glasses) { R(c, 18, 19, 6, 4, 'rgba(0,0,0,0)'); L(c, 18, 19, 23, 19, '#2c2c2c'); L(c, 18, 23, 23, 23, '#2c2c2c'); L(c, 25, 19, 30, 19, '#2c2c2c'); L(c, 25, 23, 30, 23, '#2c2c2c'); L(c, 23, 20, 25, 20, '#2c2c2c'); }
    if (o.moustache) R(c, 20, 28, 8, 2, o.moustache); R(c, 20, 31, 8, 1, '#7c4c3c');
  });
}
const FACE = {
  akimov: o => manFace('ak', Object.assign({ hair: '#3c2c1c', cap: true, coat: '#e8ece4' }, o)),
  bryukhanov: o => manFace('bk', Object.assign({ hair: '#5c4c3c', coat: '#3c3c44', shirt: '#e8e8e0', tie: '#5c2c2c', brow: '#2c2014' }, o)),
};
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 16, col); c.save(); c.translate(x, y); c.scale(2, 2); R(c, -3, -2, s.width + 6, 20, '#000000'); c.drawImage(s, 0, 0); c.restore(); }
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
