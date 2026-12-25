/* ================= 記録 #044 洞爺丸事故: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, Math.round(-s.width / 2), -9); c.restore(); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); if (y < 100 && x + s.width > 204) { if (204 - s.width >= 40) x = 204 - s.width; else y = 104; } /* 連絡124: keep plates out of the date card (x 216.., y ..76) */ R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 16, col); c.save(); c.translate(x, y); c.scale(2, 2); R(c, -3, -2, s.width + 6, 20, '#000000'); c.drawImage(s, 0, 0); c.restore(); }

/* ---- weather and sea ---- */
// a stormy evening/night sea: scudding clouds, slanting rain, rows of breaking waves. o: { hz, wave 0..1, rain, night, clear (dusk breaks), gust }
function stormSea(c, t, o = {}) {
  const hz = o.hz || 110, wv = o.wave == null ? 0.6 : o.wave;
  if (o.clear) { VG(c, 0, 0, W, hz, ['#3c4c6c', '#8c8ca0', '#e8b088']); for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha = 0.12; PF(c, [200 + i * 14, 0, 214 + i * 14, 0, 120 + i * 30, hz, 100 + i * 30, hz], '#f8e8c0'); c.restore(); } }
  else VG(c, 0, 0, W, hz, o.night ? ['#04060a', '#0c1018', '#141c24'] : ['#1c2028', '#343c44', '#4c545c']);
  const cl = o.clear ? 0.5 : 1; // clouds: dark rolls dragged by the wind
  for (let i = 0; i < 9; i++) { const sp = 8 + (i % 3) * 6 + (o.gust || 0) * 20, x = (hash(i * 3) * 420 + t * sp) % 420 - 50, y = 8 + hash(i * 7) * (hz * 0.55); c.save(); c.globalAlpha = 0.55 * cl; E(c, x, y, 40 + (i % 4) * 10, 9 + (i % 3) * 3, o.night ? '#0c0e14' : '#2c3038'); E(c, x + 18, y - 4, 26, 7, o.night ? '#14181e' : '#3c4048'); c.restore(); }
  VG(c, 0, hz, W, H - hz, o.night ? ['#0c1418', '#060a0c'] : o.clear ? ['#3c5464', '#1c2c34'] : ['#24343c', '#101c20']);
  for (let r = 0; r < 9; r++) { // wave rows: amplitude grows toward the viewer
    const y = hz + 4 + r * r * 1.6 + r * 3, a = (1 + r * 0.6) * (0.6 + wv * 2.2), sp = 14 + wv * 40;
    c.save(); c.globalAlpha = 0.85; c.fillStyle = o.night ? '#16262c' : '#2c4450'; c.beginPath(); c.moveTo(0, y + 8);
    for (let x = 0; x <= W; x += 4) c.lineTo(x, y - Math.max(0, Math.sin((x + t * sp + r * 37) / (18 + r * 4))) * a); c.lineTo(W, y + 8); c.fill(); c.restore();
    if (wv > 0.3) for (let x = (r * 29) % 40; x < W; x += 40) { const ph = Math.sin((x + t * sp + r * 37) / (18 + r * 4)); if (ph > 0.85) R(c, x - 3, y - a - 1, 7 + r, 1 + (r > 5), DA('#d8e4e8', 0.7)); }
  }
  if (o.rain) { c.save(); c.globalAlpha = 0.35 * o.rain; for (let i = 0; i < 70; i++) { const x = (hash(i) * 380 + t * 260) % 380 - 30, y = (hash(i + 9) * 260 + t * 420) % 260 - 20; L(c, x, y, x - 6 - (o.gust || 0) * 6, y + 10, '#a8b8c8', 1); } c.restore(); }
}
/* ---- the ferry, side view, facing right: dark hull, red bottom, white house, one funnel. The stern (left) has the car door.
   o: { lights: true|'dim'|false, tilt, smoke, door (open car door), list (0..1 visual heel: hull foreshortened) } ---- */
function ferry(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const hull = '#1c2028', white = '#e8e4d8', ls = o.list || 0;
  if (ls) c.scale(1, 1 - ls * 0.35);
  PF(c, [-140, -16, 132, -16, 150, -28, 146, 0, 136, 10, -134, 10, -142, -4], hull); R(c, -132, 4, 266, 6, '#7c2820');
  R(c, -120, -36, 234, 20, white); R(c, -86, -50, 152, 14, white); R(c, 40, -64, 42, 14, white); R(c, 42, -62, 38, 4, '#3c4c5c');
  R(c, -24, -86, 22, 36, '#e8b830'); R(c, -24, -86, 22, 6, '#141414'); R(c, -24, -72, 22, 3, '#c83c2c');
  L(c, 112, -36, 112, -98, '#2c2c30', 1); L(c, -108, -36, -108, -88, '#2c2c30', 1); L(c, -108, -86, 112, -96, '#3c3c44', 1);
  for (let i = 0; i < 5; i++) { R(c, -80 + i * 13, -54, 10, 3, '#f0f0f0'); R(c, 6 + i * 12, -54, 9, 3, '#f0f0f0'); }
  if (o.door) { R(c, -142, -14, 9, 22, '#06080a'); R(c, -140, 6, 6, 2, '#8c8c94'); }
  if (o.lights !== false) { const lc = o.lights === 'dim' ? '#8c7c4c' : '#f8e8a0'; for (let i = 0; i < 22; i++) { if ((i * 7) % 5 === 0) continue; R(c, -114 + i * 10, -30, 4, 4, lc); } for (let i = 0; i < 12; i++) if (i % 4) R(c, -80 + i * 12, -46, 4, 3, lc); for (let i = 0; i < 18; i++) if (i % 3) E(c, -124 + i * 14, -6, 1.5, 1.5, lc); }
  if (o.smoke) { c.save(); c.globalAlpha = 0.35; for (let k = 0; k < 4; k++) E(c, -14 - k * 12 - (o.gust || 0) * k * 4, -94 - k * 4, 8 + k * 3, 4 + k, '#8c8c94'); c.restore(); }
  c.restore();
}
// the capsized ferry: keel up, the red bottom showing, lying along the beach
function capsized(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-140, 0, -132, -14, 130, -14, 146, -4, 150, 0], '#7c2820'); R(c, -130, -16, 256, 3, '#5c1c18'); L(c, -100, -15, 110, -15, '#9c3c30', 1); c.restore(); }
/* ---- maps ---- */
// Tsugaru strait: Honshu (Aomori, Mutsu bay) below, Hokkaido (Oshima peninsula, Hakodate) above. o: { k route 0..1, typh [x,y], back (returning ships), ships }
const AOMORI = [168, 136], HAKO = [196, 62];
function straitMap(c, t, o = {}) {
  bgF(c, '#0c1c30', t);
  PF(c, [0, 0, 320, 0, 320, 44, 250, 60, 214, 70, 196, 64, 176, 58, 150, 80, 120, 96, 96, 92, 80, 70, 60, 40, 40, 30, 0, 36], '#3c4c3c'); // Hokkaido (Oshima peninsula)
  PF(c, [0, 240, 0, 114, 60, 110, 100, 124, 120, 112, 150, 114, 158, 130, 170, 120, 186, 130, 200, 120, 208, 102, 240, 94, 270, 106, 320, 102, 320, 240], '#3c4c3c'); // Honshu: Tsugaru & Shimokita, Mutsu bay between
  R(c, HAKO[0] - 2, HAKO[1] - 2, 4, 4, '#f8e8b0'); R(c, AOMORI[0] - 2, AOMORI[1] - 2, 4, 4, '#f8e8b0');
  const k = o.k == null ? 1 : o.k; c.save(); c.setLineDash([3, 3]); c.strokeStyle = '#f8e8b0'; c.beginPath(); for (let i = 0; i <= 30 * k; i++) { const u = i / 30, xx = lerp(HAKO[0], AOMORI[0], u) + Math.sin(u * Math.PI) * 14, yy = lerp(HAKO[1], AOMORI[1], u); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore();
  if (o.ship != null) { const u = o.ship, xx = lerp(HAKO[0], AOMORI[0], u) + Math.sin(u * Math.PI) * 14, yy = lerp(HAKO[1], AOMORI[1], u); R(c, xx - 4, yy - 2, 8, 4, '#f8f0d8'); }
  if (o.back) for (let i = 0; i < 2; i++) { const u = 0.35 - o.back * 0.3 + i * 0.06, xx = lerp(HAKO[0], AOMORI[0], u) + 10 + i * 8, yy = lerp(HAKO[1], AOMORI[1], u); R(c, xx - 3, yy - 2, 6, 4, '#c8c8d0'); }
  if (o.typh) typhIcon(c, t, o.typh[0], o.typh[1], o.ts || 1);
}
function typhIcon(c, t, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-t * 2); for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * TAU / 3); c.globalAlpha = 0.8; c.strokeStyle = '#e8ecf0'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 14, 0.2, 1.6); c.stroke(); c.restore(); } E(c, 0, 0, 4, 4, '#1c2c4c'); c.restore(); }
// Japan, schematic arc from Kyushu (lower left) to Hokkaido (upper right); the typhoon along a path. o: { k, actual (show the real, west track) }
function japanMap(c, t, o = {}) {
  bgF(c, '#0c1c30', t); c.save(); c.translate(70, 4); c.scale(0.72, 0.72);
  PF(c, [40, 200, 60, 178, 76, 186, 70, 214, 50, 220], '#3c4c3c'); // Kyushu
  PF(c, [70, 176, 120, 160, 170, 150, 200, 132, 222, 104, 236, 84, 250, 92, 244, 120, 226, 150, 196, 170, 150, 180, 110, 186, 84, 190], '#3c4c3c'); // Honshu
  PF(c, [96, 196, 124, 192, 130, 202, 104, 206], '#4c5c44'); // Shikoku
  PF(c, [232, 72, 246, 60, 262, 34, 286, 24, 306, 34, 300, 54, 276, 62, 254, 70, 244, 80], '#3c4c3c'); // Hokkaido
  R(c, 247, 66, 3, 3, '#f8e8b0');
  const path = [[60, 216], [120, 176], [190, 120], [236, 76], [260, 40]];
  const k = o.k == null ? 0 : o.k; c.save(); c.setLineDash([3, 3]); c.strokeStyle = '#f8c8c8'; c.beginPath(); path.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore();
  const seg = Math.min(path.length - 2, Math.floor(k * (path.length - 1))), u = k * (path.length - 1) - seg, p0 = path[seg], p1 = path[seg + 1];
  if (!o.actual) typhIcon(c, t, lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u), 0.9);
  if (o.actual) { const ap = [[190, 120], [200, 90], [214, 66], [222, 44]], ka = o.actual; c.save(); c.strokeStyle = '#f84c4c'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 20 * ka; i++) { const v = i / 20, s2 = Math.min(2, Math.floor(v * 3)), w = v * 3 - s2, a = ap[s2], b = ap[s2 + 1]; const xx = lerp(a[0], b[0], w), yy = lerp(a[1], b[1], w); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); const v = ka, s2 = Math.min(2, Math.floor(v * 3)), w = Math.min(1, v * 3 - s2); typhIcon(c, t, lerp(ap[s2][0], ap[s2 + 1][0], w), lerp(ap[s2][1], ap[s2 + 1][1], w), 1.1); }
  c.restore();
}
// Hakodate bay, top view: the city and the breakwater on the right, Nanaehama along the top, the bay opening to the lower left (SW).
// o: { ship [x,y], anchor [x,y], drift k (0..1 drift from anchor to the beach), wind, other (other ferries outside the port) }
function bayMap(c, t, o = {}) {
  bgF(c, '#0c1c30', t);
  PF(c, [0, 0, 320, 0, 320, 120, 300, 112, 280, 92, 250, 74, 210, 58, 160, 48, 110, 44, 60, 50, 20, 62, 0, 70], '#3c4c3c'); // north and east shore: Nanaehama, the city
  PF(c, [320, 120, 300, 112, 292, 140, 300, 172, 320, 180], '#3c4c3c'); E(c, 306, 160, 20, 26, '#4c5c44'); // Mt Hakodate side
  for (let i = 0; i < 12; i++) R(c, 60 + i * 14, 50 - (i % 3), 10, 2, '#c8b888'); // the sand of Nanaehama
  L(c, 262, 96, 244, 116, '#c8c8d0', 2); L(c, 244, 116, 236, 112, '#c8c8d0', 2); // breakwater
  TX(c, '函館', 272, 64, '#f0e8d8', 16, null);
  const blink = Math.floor(t * 2) % 2; R(c, 243, 115, 3, 3, blink ? '#8cf88c' : '#2c5c2c'); // the green light
  if (o.wind) { c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 6; i++) { const p = (t * 60 + i * 60) % 300; L(c, p - 40, 230 - p * 0.7, p - 20, 216 - p * 0.7, '#c8d8e8', 1); } c.restore(); }
  if (o.anchor) { E(c, o.anchor[0], o.anchor[1], 3, 3, '#f8c8c8'); }
  if (o.drift != null && o.anchor) { const k = o.drift, x = lerp(o.anchor[0], 150, k), y = lerp(o.anchor[1], 64, k); c.save(); c.setLineDash([2, 3]); c.strokeStyle = '#f8c8c8'; c.beginPath(); c.moveTo(o.anchor[0], o.anchor[1]); c.lineTo(x, y); c.stroke(); c.restore(); R(c, x - 5, y - 2, 10, 4, '#f8f0d8'); }
  else if (o.ship) R(c, o.ship[0] - 5, o.ship[1] - 2, 10, 4, '#f8f0d8');
  if (o.other) for (let i = 0; i < 4; i++) { const x = 150 + i * 26 - (i % 2) * 30, y = 106 + (i * 13) % 30; R(c, x - 4, y - 2, 8, 4, o.other > i ? '#f84c4c' : '#c8c8d0'); }
}
/* ---- places ---- */
// the Hakodate pier at dusk: the stern of the ferry on the left with the car door, the movable bridge (rails) from the quay, a baggage car.
// o: { up 0..1 (bridge raised), dark (blackout), car (0..1 car rolling in), rain }
function pier(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#141820', '#2c3038', '#3c4048']); for (let i = 0; i < 5; i++) { const x = (hash(i) * 400 + t * 10) % 400 - 40; c.save(); c.globalAlpha = 0.5; E(c, x, 20 + i * 12, 50, 8, '#20242c'); c.restore(); }
  R(c, 0, 120, W, 120, '#14202a'); for (let i = 0; i < 6; i++) R(c, (i * 70 + t * 12) % 360 - 30, 132 + i * 8, 30, 1, '#2c4450');
  R(c, 0, 40, 120, 100, '#1c2028'); R(c, 0, 40, 120, 18, '#e8e4d8'); R(c, 100, 70, 22, 60, '#06080a'); R(c, 0, 124, 120, 6, '#7c2820'); // the stern, the car door
  const lit = !o.dark; for (let i = 0; i < 5; i++) R(c, 10 + i * 18, 46, 6, 5, lit ? '#f8e8a0' : '#2c2c30');
  R(c, 200, 140, 120, 100, '#3c3c40'); R(c, 200, 140, 120, 4, '#5c5c64'); // quay
  const up = o.up || 0, ang = -0.25 * up; c.save(); c.translate(200, 142); c.rotate(ang); R(c, -84, -4, 84, 8, '#5c5048'); L(c, -84, -2, 0, -2, '#a8a8b0', 1); L(c, -84, 3, 0, 3, '#a8a8b0', 1); c.restore(); // the movable bridge
  R(c, 186, 60, 6, 80, '#2c2c30'); L(c, 189, 60, 140, 128 - up * 22, '#5c5c64', 1); // the bridge's hoist
  if (o.car != null) { const x = lerp(300, 140, o.car); R(c, x - 36, 108, 72, 28, '#3c2c24'); R(c, x - 36, 108, 72, 4, '#2c1c14'); for (let i = 0; i < 4; i++) R(c, x - 30 + i * 16, 116, 8, 6, '#1c1410'); E(c, x - 22, 138, 5, 5, '#141414'); E(c, x + 22, 138, 5, 5, '#141414'); }
  for (const lx of [230, 290]) { R(c, lx, 70, 3, 70, '#2c2c30'); if (lit) { glow(c, lx + 1, 70, 18, 14, '#f8e8a0', 0.5); E(c, lx + 1, 70, 3, 3, '#f8f0d8'); } else E(c, lx + 1, 70, 3, 3, '#3c3c40'); }
  if (o.rain) { c.save(); c.globalAlpha = 0.3; for (let i = 0; i < 40; i++) { const x = (hash(i) * 340 + t * 80) % 340, y = (hash(i + 5) * 260 + t * 300) % 260; L(c, x, y, x - 3, y + 8, '#a8b8c8', 1); } c.restore(); }
  if (o.dark) dim(c, 0.45, '#02030a');
}
// the car deck, cut open: four tracks of railway cars, the open stern on the left with the sea coming in. o: { water 0..1, tilt, leak (water pouring into the vents) }
function carDeck(c, t, o = {}) {
  c.save(); if (o.tilt) { c.translate(160, 120); c.rotate(o.tilt); c.translate(-160, -120); }
  R(c, -40, -40, 400, 320, '#2c3038'); R(c, -40, 40, 400, 6, '#5c5c64'); R(c, -40, 150, 400, 8, '#3c3c44');
  for (let i = 0; i < 8; i++) R(c, 10 + i * 40, 46, 4, 104, '#24282c');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const x = 50 + i * 86, y = 74 + r * 40; R(c, x, y, 78, 30, r ? '#3c2c24' : '#2c3c2c'); R(c, x, y, 78, 3, '#1c1c1c'); for (let w = 0; w < 5; w++) R(c, x + 6 + w * 14, y + 8, 8, 6, '#141814'); E(c, x + 12, y + 31, 4, 3, '#0c0c0c'); E(c, x + 66, y + 31, 4, 3, '#0c0c0c'); }
  R(c, 0, 50, 22, 100, '#06080a'); // the open stern
  for (let i = 0; i < 3; i++) R(c, 120 + i * 70, 146, 12, 4, '#06080a'); // vents down to the boiler room
  const wl = o.water || 0; if (wl > 0) { c.save(); c.globalAlpha = 0.8; const y = 150 - wl * 60; R(c, -40, y, 400, 200, '#1c3c5c'); for (let i = 0; i < 8; i++) R(c, (i * 50 + t * 50) % 400 - 40, y + Math.sin(t * 3 + i) * 2, 24, 2, '#8cacd0'); c.restore();
    for (let i = 0; i < 8; i++) { const p = (t * 1.6 + i / 8) % 1; c.save(); c.globalAlpha = 0.7 * (1 - p); E(c, 14 + p * 40, 100 + Math.sin(i) * 30, 6 + p * 10, 3 + p * 4, '#c8d8e8'); c.restore(); } }
  if (o.leak) for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.7; R(c, 123 + i * 70, 150, 6, 90, '#5c8cc8'); c.restore(); }
  c.restore();
}
function boilerRoom(c, t, o = {}) {
  bgF(c, '#1c1410', t); for (let i = 0; i < 3; i++) { const bx = 30 + i * 96; R(c, bx, 40, 80, 100, '#3c2c24'); E(c, bx + 40, 90, 34, 34, '#2c2018'); R(c, bx + 26, 104, 28, 18, '#141008'); glow(c, bx + 40, 113, 20, 10, '#f87c2c', 0.5 * (1 - (o.wl || 0))); }
  const wl = o.wl || 0; if (wl > 0) { c.save(); c.globalAlpha = 0.8; R(c, 0, 150 - wl * 110, W, H, '#1c3c6c'); for (let i = 0; i < 6; i++) R(c, (i * 60 + t * 40) % 360 - 20, 150 - wl * 110, 24, 2, '#8cacd8'); c.restore(); }
  if (o.pour) { c.save(); c.globalAlpha = 0.8; for (let i = 0; i < 2; i++) R(c, 120 + i * 80, 0, 8, 150 - wl * 110, '#5c8cc8'); c.restore(); }
  if (o.coal) { const k = (t * 1.2) % 1; R(c, 250, 132, 40, 14, '#141414'); L(c, 230, 120 - k * 6, 252, 136 - k * 10, '#8c6c4c', 2); R(c, 248 - k * 10, 134 - k * 12, 6, 4, '#2c2c2c'); }
}
// engine room: two big engines (left, right) with gauges; o.off: [left off, right off]
function engineRoom(c, t, o = {}) {
  bgF(c, '#18181c', t); R(c, 0, 150, W, 90, '#101014');
  for (let i = 0; i < 2; i++) { const x = 40 + i * 140, off = o.off && o.off[i]; R(c, x, 60, 100, 86, '#3c3c44'); R(c, x, 60, 100, 6, '#5c5c64'); for (let k = 0; k < 3; k++) { const yy = 80 + k * 20, ph = off ? 0 : Math.sin(t * 10 + k + i) * 4; R(c, x + 14 + k * 26, yy + ph, 14, 30, '#5c5c64'); } E(c, x + 80, 78, 9, 9, '#f0ece0'); const a = off ? 2.4 : -0.6 + Math.sin(t * 4 + i) * 0.1; L(c, x + 80, 78, x + 80 + Math.cos(a) * 7, 78 + Math.sin(a) * 7, '#c81818', 1); if (off) { c.save(); c.globalAlpha = 0.5; R(c, x, 60, 100, 86, '#000000'); c.restore(); } }
  if (o.wl) { c.save(); c.globalAlpha = 0.75; R(c, 0, 150 - o.wl * 40, W, 120, '#1c3c6c'); c.restore(); }
  for (let i = 0; i < 3; i++) { const on = !o.dark || (i === 0 && Math.floor(t * 3) % 2); E(c, 60 + i * 100, 30, 4, 4, on ? '#f8e8a0' : '#2c2c30'); if (on) glow(c, 60 + i * 100, 30, 16, 10, '#f8e8a0', 0.4); }
}
function radioRoom(c, t, o = {}) {
  bgF(c, '#1c1814', t); R(c, 0, 0, W, 30, '#14100c'); R(c, 0, 150, W, 90, '#14100c');
  R(c, 30, 50, 120, 70, '#3c3024'); R(c, 36, 56, 108, 30, '#2c2c30'); for (let i = 0; i < 5; i++) E(c, 48 + i * 20, 70, 6, 6, '#8c8c94'); for (let i = 0; i < 3; i++) R(c, 44 + i * 34, 92, 24, 16, '#5c4c3c');
  R(c, 20, 120, 280, 8, '#5c4430'); R(c, 24, 128, 6, 30, '#3c2c1c'); R(c, 290, 128, 6, 30, '#3c2c1c');
  R(c, 110, 112, 18, 6, '#2c2c30'); const key = o.key && Math.floor(t * 9) % 2; R(c, 112, key ? 108 : 106, 12, 3, '#c8a048');
  if (key) { glow(c, 60, 62, 30, 20, '#a8c8f8', 0.5); for (let k = 0; k < 3; k++) L(c, 50 + k * 8, 50, 54 + k * 8 + hash(k + Math.floor(t * 20)) * 6, 40, '#c8e0f8', 1); }
  const n = o.slips || 0; for (let i = 0; i < n; i++) { const sx = 170 + (i % 6) * 18, sy = 104 - Math.floor(i / 6) * 4 - (i % 3); R(c, sx, sy, 16, 12, '#f0ece0'); R(c, sx + 2, sy + 3, 10, 1, '#8c8c8c'); R(c, sx + 2, sy + 6, 8, 1, '#8c8c8c'); }
  E(c, 260, 40, 16, 16, '#f0ece0'); E(c, 260, 40, 13, 13, '#e8e4d8'); const hh = o.clock || 0; L(c, 260, 40, 260 + Math.cos(hh - Math.PI / 2) * 9, 40 + Math.sin(hh - Math.PI / 2) * 9, '#1c1c1c', 1); L(c, 260, 40, 260 + Math.cos(hh * 12 - Math.PI / 2) * 11, 40 + Math.sin(hh * 12 - Math.PI / 2) * 11, '#1c1c1c', 1);
  glow(c, 120, 40, 90, 40, '#f8e0a0', o.dark ? 0.05 : 0.15);
  if (o.tilt) { c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#000000'); c.restore(); }
}
// the bridge at night in the storm: wheel, engine telegraph, rain on the windows
function bridge(c, t, o = {}) {
  VG(c, 0, 0, W, 100, ['#04060a', '#0c1018', '#141c24']); for (let i = 0; i < 26; i++) { const x = (hash(i) * 330 + t * 120) % 330, y = (hash(i + 3) * 100 + t * 200) % 100; L(c, x, y, x - 4, y + 7, DA('#8ca0b8', 0.5), 1); }
  if (o.sea) { for (let r = 0; r < 3; r++) { c.save(); c.fillStyle = '#16262c'; c.beginPath(); c.moveTo(0, 100); for (let x = 0; x <= W; x += 6) c.lineTo(x, 80 + r * 6 - Math.max(0, Math.sin((x + t * 50 + r * 40) / 22)) * (6 + r * 3)); c.lineTo(W, 100); c.fill(); c.restore(); } }
  R(c, 0, 20, W, 6, '#3c2c1c'); for (let i = 0; i < 6; i++) R(c, i * 56, 20, 6, 80, '#3c2c1c'); R(c, 0, 96, W, 144, '#2c2018'); R(c, 0, 96, W, 4, '#5c4430');
  E(c, 90, 132, 22, 22, '#5c3c20'); E(c, 90, 132, 16, 16, '#2c2018'); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + (o.spin || 0); L(c, 90, 132, 90 + Math.cos(a) * 26, 132 + Math.sin(a) * 26, '#7c5430', 2); } E(c, 90, 132, 4, 4, '#c8a048');
  R(c, 226, 110, 16, 44, '#8c7c4c'); E(c, 234, 108, 16, 16, '#c8a048'); E(c, 234, 108, 12, 12, '#f0ece0'); const a = o.tele == null ? -0.6 : o.tele; L(c, 234, 108, 234 + Math.cos(a) * 10, 108 + Math.sin(a) * 10, '#c81818', 2);
}
// under water: sandy bottom, the anchor dragging (o.drag 0..1), the chain rising to the surface; o.snap → the chain broken
function underAnchor(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#1c4454', '#10303c', '#08202a']); for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = 0.08 + 0.04 * Math.sin(t + i); PF(c, [40 + i * 70, 0, 70 + i * 70, 0, 100 + i * 70 - 40, 170, 60 + i * 70 - 40, 170], '#a8d0e0'); c.restore(); } for (let i = 0; i < 24; i++) { const y = (hash(i) * 260 - t * 6) % 260; P(c, hash(i + 4) * W, y < 0 ? y + 260 : y, DA('#8ca8c8', 0.3)); }
  PF(c, [0, 170, 90, 164, 200, 172, 320, 166, 320, 240, 0, 240], '#6c5c40'); for (let i = 0; i < 30; i++) R(c, hash(i) * W, 172 + hash(i + 2) * 30, 3, 1, '#8c7c58'); for (let i = 0; i < 5; i++) { const x = 20 + i * 64, y = 166 - (i % 2) * 2; L(c, x, y, x - 3 + Math.sin(t + i) * 3, y - 24, '#3c6c4c', 2); L(c, x + 5, y, x + 7 + Math.sin(t * 1.3 + i) * 3, y - 18, '#4c7c50', 2); }
  const ax = 140 + (o.drag || 0) * 90 + Math.sin(t * 2) * 1; // a furrow behind the anchor
  c.save(); c.globalAlpha = 0.6; R(c, 60, 168, ax - 60, 3, '#2c2418'); c.restore();
  R(c, ax - 2, 136, 4, 30, '#5c5c64'); PF(c, [ax - 16, 158, ax, 170, ax + 16, 158, ax + 12, 156, ax, 164, ax - 12, 156], '#5c5c64'); R(c, ax - 8, 138, 16, 3, '#5c5c64');
  const top = o.snap ? 90 : 0; for (let i = 0; i < 14; i++) { const u = i / 14, x = lerp(ax, ax + 80, u), y = lerp(136, top, u) + Math.sin(u * 3 + t) * 3; if (o.snap && u > 0.55) continue; E(c, x, y, 3, 2, '#6c6c74'); }
  if (o.snap) { for (let i = 0; i < 6; i++) E(c, ax + 50 + i * 6, 40 + i * 6 + Math.sin(t * 3 + i) * 2, 3, 2, '#6c6c74'); }
}
// Nanaehama at night: sand, breakers; the ferry offshore with its lights (o.list heel 0..1)
function beach(c, t, o = {}) {
  stormSea(c, t, { hz: 96, wave: 0.9, night: true, rain: 0.8, gust: 1 });
  if (o.ship !== false) { c.save(); c.beginPath(); c.rect(0, 0, W, 110); c.clip(); ferry(c, 180, 106, 0.42, { lights: o.lights == null ? 'dim' : o.lights, list: o.list || 0, tilt: (o.list || 0) * 0.08 }); c.restore(); }
  PF(c, [0, 168, 120, 156, 240, 162, 320, 154, 320, 240, 0, 240], '#4c4430'); for (let i = 0; i < 4; i++) { const p = (t * 0.5 + i / 4) % 1; c.save(); c.globalAlpha = 0.7 * (1 - p); PF(c, [0, 160 - p * 8, 320, 152 - p * 8, 320, 158 - p * 8, 0, 166 - p * 8], '#c8d4dc'); c.restore(); }
}
// a passenger cabin, rocking; o.vests (0..1 how many wear life jackets), o.tilt
function cabin(c, t, o = {}) {
  c.save(); const tl = (o.tilt || 0) + Math.sin(t * 1.3) * 0.03 * (o.rock == null ? 1 : o.rock); c.translate(160, 120); c.rotate(tl); c.translate(-160, -120);
  R(c, -40, -40, 400, 320, '#5c4c38'); R(c, -40, 40, 400, 4, '#7c6448'); for (let i = 0; i < 9; i++) R(c, -20 + i * 44, 44, 2, 84, '#4c3c2c'); for (let i = 0; i < 4; i++) { E(c, 40 + i * 80, 70, 12, 12, '#0c141c'); E(c, 40 + i * 80, 70, 10, 10, '#141c28'); c.save(); c.globalAlpha = 0.6; L(c, 34 + i * 80, 66, 46 + i * 80, 76, '#5c7c9c', 1); c.restore(); }
  R(c, -40, 150, 400, 120, '#3c2c20'); for (let i = 0; i < 6; i++) { R(c, -20 + i * 60, 128, 44, 22, '#7c3c2c'); R(c, -20 + i * 60, 128, 44, 3, '#9c5c40'); }
  for (let i = 0; i < 3; i++) { E(c, 60 + i * 100, 18, 6, 4, '#f8e8b0'); glow(c, 60 + i * 100, 22, 60, 30, '#f8e0a0', 0.3); } c.restore();
}
function vest(c, x, y) { R(c, x - 6, y - 32, 12, 14, '#e8862c'); R(c, x - 6, y - 26, 12, 2, '#c85c1c'); }
// weather chart: Hakodate dot, the occluded front sweeping across, the low behind it. o: { k front progress 0..1, low (show the low still near), sun }
function frontChart(c, t, o = {}) {
  bgF(c, '#e8e4d8', t); c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 6; i++) { c.strokeStyle = '#8c8c94'; c.beginPath(); c.ellipse(90, 110, 30 + i * 22, 24 + i * 18, 0.3, 0, TAU); c.stroke(); } c.restore();
  PF(c, [150, 0, 320, 0, 320, 80, 260, 96, 220, 84, 200, 70, 170, 52, 150, 30], '#a8b898'); PF(c, [170, 240, 190, 150, 230, 140, 270, 150, 320, 140, 320, 240], '#a8b898');
  R(c, 207, 79, 4, 4, '#1c1c1c'); TX(c, '函館', 214, 70, '#1c1c1c', 16, null);
  TX(c, '低', 82, 100, '#c81818', 32, null);
  const k = o.k || 0, fx = lerp(120, 300, k); c.save(); c.strokeStyle = '#8c2c8c'; c.lineWidth = 3; c.beginPath(); c.moveTo(fx - 40, 30); c.quadraticCurveTo(fx, 110, fx - 20, 200); c.stroke(); c.restore();
  for (let i = 0; i < 6; i++) { const u = i / 6 + 0.06, yy = lerp(30, 200, u), xx = lerp(fx - 40, fx - 20, u) + Math.sin(u * Math.PI) * 30; if (i % 2) E(c, xx + 4, yy, 4, 4, '#8c2c8c'); else PF(c, [xx, yy - 4, xx + 8, yy, xx, yy + 4], '#8c2c8c'); }
  if (o.sun) { const a = 0.6 + 0.4 * Math.sin(t * 3); c.save(); c.globalAlpha = a; E(c, 236, 108, 8, 8, '#f8a82c'); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; L(c, 236 + Math.cos(an) * 11, 108 + Math.sin(an) * 11, 236 + Math.cos(an) * 15, 108 + Math.sin(an) * 15, '#f8a82c', 1); } c.restore(); }
}
// the undersea tunnel: two coasts, the seabed, the tunnel line with a train
function tunnelSec(c, t, o = {}) {
  VG(c, 0, 0, W, 90, ['#3c5c7c', '#8ca8c0']); R(c, 0, 90, W, 50, '#1c3c5c'); PF(c, [0, 70, 60, 74, 90, 90, 230, 90, 260, 72, 320, 66, 320, 240, 0, 240], '#5c4c38'); PF(c, [90, 90, 120, 120, 200, 124, 230, 90], '#4c3c2c');
  TX(c, '本州', 10, 100, '#f0e8d8', 16, null); TX(c, '北海道', 250, 96, '#f0e8d8', 16, null);
  const k = o.k == null ? 1 : o.k; c.save(); c.strokeStyle = '#f8e8b0'; c.lineWidth = 2; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(30, 100); c.quadraticCurveTo(160, 200, lerp(30, 290, k), lerp(100, 96, k)); c.stroke(); c.restore();
}
function memorial(c, t) { VG(c, 0, 0, W, 130, ['#4c5c7c', '#a8a8b8', '#e8c8a8']); stormSea(c, t, { hz: 130, wave: 0.15, clear: true }); PF(c, [0, 170, 320, 164, 320, 240, 0, 240], '#8c7c5c'); R(c, 140, 80, 40, 90, '#6c6c6c'); R(c, 136, 168, 48, 8, '#5c5c5c'); R(c, 146, 92, 28, 60, '#7c7c7c'); for (let i = 0; i < 6; i++) R(c, 150, 98 + i * 9, 20, 2, '#4c4c4c'); for (let i = 0; i < 5; i++) { E(c, 124 + i * 4, 166, 2, 2, ['#f8f0f0', '#f8c8d8', '#f8e8a0'][i % 3]); E(c, 186 + i * 4, 166, 2, 2, ['#f8e8a0', '#f8f0f0', '#f8c8d8'][i % 3]); } }

/* ---- cast (1954) ---- */
const CREW = { id: 'cw', top: 'uniform', coat: '#14182c', pants: '#14182c', shoes: '#0c0c0c', skin: '#e0c0a0', hair: '#1c1814', hat: 'cap', hatCol: '#14182c' };
const KONDO = Object.assign({}, CREW, { id: 'kd', skin: '#dcb898', hair: '#3c3c3c' });
const PAXM = ['#2c2c34', '#3c3428', '#4c4c3c'].map((col, i) => ({ id: 'pm' + i, top: 'jacket', coat: col, shirt: '#e8e4d8', tie: '#1c1c1c', pants: col, shoes: '#141414', skin: ['#e0c0a0', '#dcb898', '#e8c8ac'][i], hair: '#1c1814', hairStyle: 'short', hat: i === 1 ? 'cap' : null, hatCol: '#2c2c2c' }));
const PAXW = ['#6c3c4c', '#3c4c6c'].map((col, i) => ({ id: 'pw' + i, top: 'dress', coat: col, shoes: '#1c1c1c', skin: '#e8c8ac', hair: '#1c1814', hairStyle: 'long' }));
const GI = { id: 'gi', top: 'uniform', coat: '#6c6440', pants: '#6c6440', shoes: '#2c2418', skin: '#ecd0b8', hair: '#8c6c3c', hat: 'cap', hatCol: '#6c6440' };
const LEAPER = { id: 'lp', top: 'jacket', coat: '#3c3c44', shirt: '#e8e8e0', tie: '#3c2c2c', pants: '#3c3c44', shoes: '#141414', skin: '#ecd0b8', hair: '#8c6c3c', hairStyle: 'short' };
const CHILD = { id: 'ch', kid: true, top: 'sweater', coat: '#c8a048', pants: '#3c3428', shoes: '#2c2c2c', skin: '#ecd0b8', hair: '#1c1814', hairStyle: 'short' };
/* faces: one builder — cap (crew), headphones (radio), grey hair (the captain) */
function manFace(id, o = {}) {
  return SPR('mF' + id + (o.blink || 0), 48, 48, c => {
    const sk = o.skin || '#e0c0a0', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], o.coat || '#14182c'); if (o.buttons !== false) { for (const by of [41, 45]) { R(c, 14, by, 2, 2, '#c8a048'); R(c, 32, by, 2, 2, '#c8a048'); } } PF(c, [19, 37, 24, 44, 29, 37], '#f0f0f0'); R(c, 23, 38, 3, 6, o.tie || '#141414');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 14, 10, 20, 7, 30, 7, 35, 11, 35, 18, 32, 13, 22, 12, 16, 15], o.hair || '#1c1814');
    if (o.cap) { R(c, 11, 6, 26, 7, '#14182c'); R(c, 10, 12, 28, 3, '#0c0c14'); R(c, 21, 7, 6, 4, '#c8a048'); }
    if (o.phones) { R(c, 10, 14, 3, 12, '#2c2c30'); R(c, 35, 14, 3, 12, '#2c2c30'); L(c, 12, 14, 24, 5, '#2c2c30', 2); L(c, 36, 14, 24, 5, '#2c2c30', 2); }
    if (o.grey) { R(c, 13, 16, 3, 5, o.grey); R(c, 32, 16, 3, 5, o.grey); }
    L(c, 17, 17, 22, 18, o.brow || o.hair || '#1c1814'); L(c, 26, 18, 31, 17, o.brow || o.hair || '#1c1814');
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    if (o.lines) { R(c, 17, 24, 3, 1, sk2); R(c, 28, 24, 3, 1, sk2); }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2);
    if (o.moustache) R(c, 20, 28, 8, 2, o.moustache); R(c, 20, 31, 8, 1, '#7c4c3c');
  });
}
const FACE = {
  kondo: o => manFace('kd', Object.assign({ hair: '#3c3c3c', grey: '#a8a8a8', cap: true, skin: '#dcb898', lines: true, brow: '#2c2c2c' }, o)),
  oshima: o => manFace('os', Object.assign({ hair: '#1c1814', phones: true, skin: '#e0c0a0' }, o)),
  crew: o => manFace('cw', Object.assign({ hair: '#1c1814', cap: true, skin: '#e8c8ac' }, o)),
  radio: o => manFace('rd', Object.assign({ hair: '#6c5040', phones: true, skin: '#dcb898', coat: '#14182c', moustache: '#3c2c24', brow: '#3c2c24' }, o)),
};
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
