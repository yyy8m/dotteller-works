/* ================= 記録 #040 タイタニック号沈没事故: helpers, places, props, cast ================= */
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
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;

/* ---- the sea at night: starry sky, flat mirror water with star reflections ---- */
function nightSea(c, t, o = {}) {
  const hz = o.hz || 112;
  VG(c, 0, 0, W, hz, o.dawn ? ['#2c3c5c', '#7c8cac', '#e8c8a8'] : ['#02030a', '#060a18', '#0c1428']);
  if (!o.dawn) for (let i = 0; i < 60; i++) { const x = hash(i * 7) * W, y = hash(i * 13) * (hz - 6), tw = 0.5 + 0.5 * Math.sin(t * 2 + i); P(c, x, y, DA('#e8ecf8', 0.4 + 0.5 * tw)); if (o.mirror !== false) P(c, x, hz + (hz - y) * 0.45 + 2, DA('#c8d0e8', 0.25 * tw)); }
  VG(c, 0, hz, W, H - hz, o.dawn ? ['#5c6c8c', '#2c3c5c'] : ['#060a16', '#02040a']);
  for (let i = 0; i < 8; i++) { const y = hz + 6 + i * 9, x = (i * 53 + t * (o.rough ? 20 : 4)) % 380 - 40; R(c, x, y, 30 + (i % 3) * 14, 1, DA(o.dawn ? '#a8b8d0' : '#2c3c5c', 0.5)); }
}
// an iceberg (front silhouette), o.lit = faintly visible
function iceberg(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = o.dark ? '#141c28' : '#dce8f0', sh = o.dark ? '#0c121c' : '#a8bccc';
  PF(c, [-46, 0, -34, -22, -22, -30, -12, -52, 0, -58, 10, -44, 22, -40, 34, -18, 48, 0], col);
  PF(c, [0, -58, 10, -44, 22, -40, 34, -18, 48, 0, 8, 0, 4, -30], sh);
  if (!o.noUnder) { c.globalAlpha = 0.35; PF(c, [-60, 2, 60, 2, 44, 30, -40, 34], o.dark ? '#0c1830' : '#5c7c9c'); }
  c.restore();
}
/* ---- the liner, side view, facing right: black hull, white upper works, four buff funnels with black tops.
   o: { lights, tilt (rad, bow down = +), smoke, cut (0..1 = how far the bow is under water: water line drawn by caller), broken } ---- */
function liner(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const hull = '#14141a', red = '#7c241c', white = '#e8e4d8', buff = '#c8984c';
  PF(c, [-150, -18, 146, -18, 160, -30, 156, 0, 150, 10, -140, 10, -152, -6], hull); R(c, -146, 4, 294, 6, red);
  R(c, -128, -30, 250, 12, white); R(c, -100, -38, 180, 8, white); R(c, 60, -44, 26, 6, '#d8d4c8');
  for (let i = 0; i < 4; i++) { const fx = -82 + i * 46; R(c, fx, -70, 16, 32, buff); R(c, fx, -70, 16, 7, '#141414'); if (o.smoke && i < 3) { c.save(); c.globalAlpha = 0.3; for (let k = 0; k < 3; k++) E(c, fx + 6 - k * 10, -78 - k * 6, 8 + k * 3, 4 + k, '#8c8c94'); c.restore(); } }
  L(c, -136, -30, -136, -96, '#2c2c30', 1); L(c, 130, -30, 130, -100, '#2c2c30', 1); L(c, -136, -94, 130, -98, '#3c3c44', 1); R(c, 127, -82, 6, 4, '#3c3c44');
  for (let i = 0; i < 8; i++) { R(c, -120 + i * 14, -40, 10, 2, '#f0f0f0'); R(c, 20 + i * 12, -40, 9, 2, '#f0f0f0'); } // lifeboats on the boat deck
  if (o.lights !== false) for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) { const lx = -136 + i * 11 + (row & 1) * 4, ly = -14 + row * 6 - (row === 0 ? 14 : 0); if ((i * 7 + row) % 5 === 0) continue; R(c, lx, row === 0 ? -26 : ly, 2, 2, o.lights === 'dim' ? '#8c7c4c' : '#f8e8a0'); }
  if (o.lights !== false && !o.dimGlow) { c.globalAlpha = 0.12; R(c, -140, -40, 290, 50, '#f8e8a0'); c.globalAlpha = 1; }
  c.restore();
}
// distant liner (tiny), lights only
function smallLiner(c, x, y, s = 0.35, o = {}) { liner(c, x, y, s, o); }
// the crow's nest on the foremast, two lookouts (heads), a bell
function crowsNest(c, t, o = {}) {
  nightSea(c, t, { hz: 150 });
  R(c, 150, 60, 6, 160, '#2c2c30'); R(c, 118, 92, 70, 24, '#3c3c44'); R(c, 118, 92, 70, 4, '#5c5c64'); for (let i = 0; i < 6; i++) R(c, 122 + i * 11, 96, 2, 20, '#2c2c34');
  const sw = Math.sin(t * 1.2) * 1;
  for (const [hx, col] of [[136, '#3c3428'], [168, '#5c4430']]) { R(c, hx - 9, 86 + sw, 18, 8, '#1c2434'); E(c, hx, 82 + sw, 7, 8, '#e0c0a0'); R(c, hx - 7, 73 + sw, 14, 6, '#1c1c24'); R(c, hx - 8, 78 + sw, 16, 2, '#1c1c24'); R(c, hx - 4, 81 + sw, 2, 2, '#1c1410'); R(c, hx + 2, 81 + sw, 2, 2, '#1c1410'); R(c, hx - 1, 86 + sw, 3, 1, '#a87c64'); R(c, hx - 9, 88 + sw, 18, 4, '#2c3444'); }
  const ring = o.ring || 0; E(c, 182, 72, 5, 6, '#c8a048'); R(c, 181, 64, 2, 4, '#8c7c4c'); if (ring > 0) for (let k = 0; k < 3; k++) { c.save(); c.globalAlpha = 0.5 * (1 - (ring + k * 0.3) % 1); c.strokeStyle = '#f8e8a0'; c.beginPath(); c.arc(182, 72, 8 + ((ring + k * 0.3) % 1) * 20, 0, TAU); c.stroke(); c.restore(); }
  if (o.phone) { R(c, 126, 100, 6, 8, '#141414'); L(c, 129, 100, 136, 90, '#141414', 1); }
  R(c, 0, 186, W, 54, '#06060a');
}
// radio room: the Marconi set, a sparking key, a desk of telegram slips
function radioRoom(c, t, o = {}) {
  bgF(c, '#1c1814', t); R(c, 0, 0, W, 30, '#14100c'); R(c, 0, 150, W, 90, '#14100c');
  R(c, 30, 50, 120, 70, '#3c3024'); R(c, 36, 56, 108, 30, '#2c2c30'); for (let i = 0; i < 5; i++) E(c, 48 + i * 20, 70, 6, 6, '#8c8c94'); for (let i = 0; i < 3; i++) R(c, 44 + i * 34, 92, 24, 16, '#5c4c3c');
  R(c, 20, 120, 280, 8, '#5c4430'); R(c, 24, 128, 6, 30, '#3c2c1c'); R(c, 290, 128, 6, 30, '#3c2c1c');
  R(c, 110, 112, 18, 6, '#2c2c30'); const key = o.key && Math.floor(t * 9) % 2; R(c, 112, key ? 108 : 106, 12, 3, '#c8a048');
  if (key) { glow(c, 60, 62, 30, 20, '#a8c8f8', 0.5); for (let k = 0; k < 3; k++) L(c, 50 + k * 8, 50, 54 + k * 8 + hash(k + Math.floor(t * 20)) * 6, 40, '#c8e0f8', 1); }
  const n = o.slips == null ? 6 : o.slips; for (let i = 0; i < n; i++) { const sx = 170 + (i % 6) * 18, sy = 104 - Math.floor(i / 6) * 4 - (i % 3); R(c, sx, sy, 16, 12, '#f0ece0'); R(c, sx + 2, sy + 3, 10, 1, '#8c8c8c'); R(c, sx + 2, sy + 6, 8, 1, '#8c8c8c'); }
  E(c, 260, 40, 16, 16, '#f0ece0'); E(c, 260, 40, 13, 13, '#e8e4d8'); L(c, 260, 40, 260, 31, '#1c1c1c', 1); L(c, 260, 40, 267, 42, '#1c1c1c', 1); // a clock
  glow(c, 120, 40, 90, 40, '#f8e0a0', 0.15);
}
// the bridge: wheel, engine telegraph, windows onto the night
function bridge(c, t, o = {}) {
  VG(c, 0, 0, W, 100, ['#02030a', '#060a18', '#0c1428']); for (let i = 0; i < 20; i++) P(c, hash(i) * W, hash(i + 5) * 80, '#c8d0e0');
  R(c, 0, 20, W, 6, '#3c2c1c'); for (let i = 0; i < 6; i++) R(c, i * 56, 20, 6, 80, '#3c2c1c'); R(c, 0, 96, W, 144, '#2c2018'); R(c, 0, 96, W, 4, '#5c4430');
  if (o.berg) iceberg(c, 220 + (o.bx || 0), 96, 0.7 * (o.bs || 1), { dark: true });
  E(c, 90, 132, 22, 22, '#5c3c20'); E(c, 90, 132, 16, 16, '#2c2018'); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + (o.spin || 0); L(c, 90, 132, 90 + Math.cos(a) * 26, 132 + Math.sin(a) * 26, '#7c5430', 2); } E(c, 90, 132, 4, 4, '#c8a048');
  R(c, 226, 110, 16, 44, '#8c7c4c'); E(c, 234, 108, 16, 16, '#c8a048'); E(c, 234, 108, 12, 12, '#f0ece0'); const a = o.tele ? -2.2 : -0.6; L(c, 234, 108, 234 + Math.cos(a) * 10, 108 + Math.sin(a) * 10, '#c81818', 2);
}
// a hull diagram: 16 compartments, the first n flooded (water level wl 0..1)
function compartments(c, t, n, o = {}) {
  bgF(c, '#0c1420', t); const x0 = 30, y0 = 70, w = 260, h = 50;
  PF(c, [x0, y0, x0 + w, y0, x0 + w + 12, y0 - 8, x0 + w + 6, y0 + h, x0 + 10, y0 + h, x0 - 6, y0 + 10], '#2c2c34'); R(c, x0, y0, w, h, '#1c1c24');
  for (let i = 0; i < 16; i++) { const cx = x0 + w - (i + 1) * (w / 16); if (i < n) { const lv = o.wl == null ? 1 : o.wl; R(c, cx + 1, y0 + h - h * lv, w / 16 - 1, h * lv, i < (o.red || 0) ? '#3c6cac' : '#2c5c9c'); } if (i > 0) R(c, cx + w / 16 - 1, y0 + (o.low ? 14 : 4), 2, h - (o.low ? 14 : 4), '#8c8c94'); }
  R(c, x0, y0 - 2, w, 2, '#c8c8d0');
  if (o.label) TX(c, o.label, x0 + w - 50, y0 + h + 6, '#a8b8d0', 16, null);
}
// telegram slip counter for warnings
function slip(c, x, y, txt) { R(c, x, y, 92, 22, '#f0ece0'); R(c, x, y, 92, 3, '#c8c0a8'); TX(c, txt, x + 6, y + 3, '#3c3428', 16, null); }
// a lifeboat (side view), o.n people silhouettes of cap seats, o.lamp
function lifeboat(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  PF(c, [-30, -8, 30, -8, 24, 4, -24, 4], '#e8e4d8'); R(c, -30, -9, 60, 2, '#8c6c4c');
  const cap = o.cap || 12, n = o.n == null ? 6 : o.n; for (let i = 0; i < cap; i++) { const px = -26 + (i % 12) * 4.6; if (i < n) { E(c, px, -13, 2, 2.4, o.dark ? '#0c0c10' : '#3c3428'); R(c, px - 2, -11, 4, 3, o.dark ? '#0c0c10' : '#4c4c5c'); } }
  if (o.lamp) { glow(c, 24, -16, 10, 10, '#f8e8a0', 0.6); E(c, 24, -16, 1.5, 1.5, '#f8f0c8'); }
  if (o.oars) { L(c, -10, -4, -22, 8 + Math.sin(o.oars) * 3, '#8c6c4c', 1); L(c, 10, -4, -2, 8 + Math.sin(o.oars) * 3, '#8c6c4c', 1); }
  c.restore();
}
// the ship's side at night, close: hull wall with portholes, a boat hanging on falls (lowering k 0..1)
function shipSide(c, t, o = {}) {
  nightSea(c, t, { hz: 170, mirror: false });
  R(c, 0, 0, 200, 190, '#14141a'); R(c, 0, 0, 200, 40, '#e8e4d8'); R(c, 0, 40, 200, 3, '#8c8c94'); for (let i = 0; i < 7; i++) for (let r = 0; r < 3; r++) { E(c, 14 + i * 26, 70 + r * 32, 3, 3, (i + r) % 4 ? '#f8e8a0' : '#2c2c34'); }
  R(c, 170, 0, 4, 60, '#8c8c94'); L(c, 172, 30, 228, 34, '#8c8c94', 2); R(c, 226, 30, 4, 20, '#8c8c94');
  const k = o.k || 0, by = lerp(54, 166, k); L(c, 210, 34, 210, by - 12, '#c8c0a8', 1); L(c, 250, 34, 250, by - 12, '#c8c0a8', 1);
  lifeboat(c, 230, by, 1.1, { cap: 12, n: o.n == null ? 5 : o.n, lamp: true });
}
function boatDeck(c, t, o = {}) {
  nightSea(c, t, { hz: 90 }); R(c, 0, 90, W, 150, '#3c3024'); for (let i = 0; i < 12; i++) R(c, i * 28, 90, 1, 150, '#4c3c2c');
  R(c, 0, 80, W, 4, '#e8e4d8'); for (let i = 0; i < 8; i++) R(c, 10 + i * 40, 84, 2, 10, '#c8c4b8');
  if (o.boats !== false) for (let i = 0; i < 3; i++) { const bx = 50 + i * 110; L(c, bx - 26, 30, bx - 26, 56, '#8c8c94', 2); L(c, bx + 26, 30, bx + 26, 56, '#8c8c94', 2); lifeboat(c, bx, 62, 1, { cap: 12, n: 0 }); if (o.covers) { R(c, bx - 30, 50, 60, 6, o.covers > i ? '#e8e4d8' : '#6c6c74'); } }
  if (o.steam) { c.save(); c.globalAlpha = 0.25; for (let k = 0; k < 5; k++) E(c, 260 + k * 8 - (t * 30 % 40), 20 - k * 4, 20, 8, '#c8c8d0'); c.restore(); }
  if (o.ice) for (let i = 0; i < 9; i++) R(c, 30 + hash(i) * 260, 160 + hash(i + 3) * 40, 4, 3, '#dce8f0');
  if (o.water) { c.save(); c.globalAlpha = 0.85; R(c, 0, 240 - o.water * 120, W, o.water * 120, '#0c1830'); c.restore(); }
}
function corridor(c, t, o = {}) {
  bgF(c, '#2c2418', t); for (let i = 0; i < 5; i++) { const s = 1 - i * 0.18, w = 280 * s, h = 180 * s; c.save(); c.strokeStyle = '#5c4c34'; c.lineWidth = 2; c.strokeRect(160 - w / 2, 104 - h / 2, w, h); c.restore(); }
  R(c, 146, 68, 28, 64, '#5c4c34'); R(c, 149, 71, 22, 61, '#4c3824'); R(c, 152, 75, 16, 22, '#3c2c1c'); R(c, 152, 102, 16, 24, '#3c2c1c'); R(c, 165, 100, 3, 3, '#c8a858'); for (const lx of [40, 280]) { glow(c, lx, 88, 16, 12, '#f8d080', 0.35); R(c, lx - 3, 84, 6, 8, '#c8a858'); R(c, lx - 2, 85, 4, 4, '#f8e8b0'); }
  if (o.gate) { for (let i = 0; i < 10; i++) R(c, 118 + i * 9, 46, 2, 110, '#5c5c64'); R(c, 116, 46, 90, 3, '#5c5c64'); R(c, 116, 100, 90, 2, '#5c5c64'); }
  if (o.water) { c.save(); c.globalAlpha = 0.7; R(c, 0, 240 - o.water * 90, W, o.water * 90, '#1c3c6c'); c.restore(); }
}
function boilerRoom(c, t, o = {}) {
  bgF(c, '#1c1410', t); for (let i = 0; i < 3; i++) { const bx = 30 + i * 96; R(c, bx, 40, 80, 100, '#3c2c24'); E(c, bx + 40, 90, 34, 34, '#2c2018'); R(c, bx + 26, 104, 28, 18, '#141008'); glow(c, bx + 40, 113, 20, 10, '#f87c2c', 0.5 * (1 - (o.wl || 0))); }
  const wl = o.wl || 0; if (wl > 0) { c.save(); c.globalAlpha = 0.8; R(c, 0, 150 - wl * 110, W, H, '#1c3c6c'); for (let i = 0; i < 6; i++) R(c, (i * 60 + t * 40) % 360 - 20, 150 - wl * 110, 24, 2, '#8cacd8'); c.restore(); }
  if (o.jet) { c.save(); c.globalAlpha = 0.85; PF(c, [300, 60, 320, 56, 320, 72, 300, 66, 240, 150, 220, 150], '#5c8cc8'); c.restore(); }
  if (o.steam) { c.save(); c.globalAlpha = 0.35; for (let k = 0; k < 6; k++) E(c, 40 + k * 50, 30 - (t * 10 + k * 7) % 20, 24, 10, '#c8c8d0'); c.restore(); }
}
function atlantic(c, t, o = {}) {
  bgF(c, '#0c1c30', t); // ocean
  PF(c, [0, 0, 70, 0, 80, 30, 60, 70, 40, 110, 18, 160, 0, 170], '#3c4c3c'); // North America
  PF(c, [40, 20, 76, 30, 64, 52], '#4c5c44'); // Newfoundland-ish
  PF(c, [270, 0, 320, 0, 320, 90, 300, 96, 286, 80, 270, 60, 262, 30], '#3c4c3c'); PF(c, [250, 40, 266, 32, 270, 56, 256, 62], '#4c5c44'); // British Isles
  const P0 = [288, 74], P1 = [36, 112]; R(c, P0[0] - 2, P0[1] - 2, 4, 4, '#f8e8b0'); R(c, P1[0] - 2, P1[1] - 2, 4, 4, '#f8e8b0');
  const k = o.k == null ? 1 : o.k; c.save(); c.setLineDash([3, 3]); c.strokeStyle = '#f8e8b0'; c.beginPath(); for (let i = 0; i <= 40 * k; i++) { const u = i / 40, x = lerp(P0[0], P1[0], u), y = lerp(P0[1], P1[1], u) - Math.sin(u * Math.PI) * 26 + (o.south && u > 0.5 ? (u - 0.5) * 30 : 0); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
  if (o.ice) for (let i = 0; i < 14; i++) { const x = 70 + hash(i) * 60, y = 50 + hash(i + 7) * 40; PF(c, [x, y, x + 3, y - 5, x + 6, y], '#e8f0f8'); }
  if (o.wreck) { const [wx, wy] = [104, 78]; const pu = 0.5 + 0.5 * Math.sin(t * 5); c.save(); c.globalAlpha = 0.6 + 0.4 * pu; E(c, wx, wy, 4, 4, '#f84c4c'); c.restore(); }
  if (o.carp) { const cx = lerp(130, 108, o.carp), cy = lerp(110, 82, o.carp); R(c, cx - 2, cy - 2, 4, 4, '#8cf88c'); }
  if (o.calif) { R(c, 98, 70, 4, 4, '#c8c8d0'); }
}
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 16, col); c.save(); c.translate(x, y); c.scale(2, 2); R(c, -3, -2, s.width + 6, 20, '#000000'); c.drawImage(s, 0, 0); c.restore(); }
function rocket(c, x, y, k) { if (k <= 0 || k >= 1) return; if (k < 0.4) { const yy = lerp(150, y, k / 0.4); R(c, x, yy, 1, 6, '#f8f0c8'); return; } const r = (k - 0.4) / 0.6; c.save(); c.globalAlpha = 1 - r; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L(c, x + Math.cos(a) * 4 * r, y + Math.sin(a) * 4 * r, x + Math.cos(a) * 22 * r, y + Math.sin(a) * 22 * r + r * 6, '#f8f8f0', 1); } c.restore(); }
function deckChairs(c, x, y) { for (let i = 0; i < 2; i++) { const cx = x + i * 34; L(c, cx, y, cx + 24, y - 6, '#8c6c4c', 3); L(c, cx + 2, y - 2, cx - 4, y - 24, '#8c6c4c', 3); L(c, cx + 4, y, cx + 4, y + 10, '#5c4430', 2); L(c, cx + 22, y - 6, cx + 22, y + 10, '#5c4430', 2); } }
function violin(c, x, y, k) { R(c, x, y, 6, 10, '#8c4c1c'); L(c, x + 3, y, x + 3, y - 8, '#3c2c1c', 1); L(c, x - 6, y + 2 + Math.sin(k) * 2, x + 12, y - 2 - Math.sin(k) * 2, '#d8d0c0', 1); }
function seabed(c, t, o = {}) { VG(c, 0, 0, W, H, ['#020612', '#04101c', '#081420']); for (let i = 0; i < 30; i++) { const y = (hash(i) * 260 - t * 4) % 260; P(c, hash(i + 4) * W, y < 0 ? y + 260 : y, DA('#8ca8c8', 0.3)); } PF(c, [0, 170, 80, 160, 200, 166, 320, 158, 320, 240, 0, 240], '#1c1c18'); if (o.light) { c.save(); c.globalAlpha = 0.18; PF(c, [o.light - 20, 0, o.light + 20, 0, o.light + 90, 200, o.light - 90, 200], '#c8e0f8'); c.restore(); } }
function bowWreck(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-60, 0, -60, -26, 40, -24, 60, -36, 66, -30, 54, 0], '#3c2c24'); R(c, -56, -30, 80, 6, '#4c3c2c'); for (let i = 0; i < 6; i++) E(c, -48 + i * 14, -12, 2, 2, '#1c1410'); L(c, 20, -30, 30, -56, '#3c2c24', 2); for (let i = 0; i < 8; i++) R(c, -60 + hash(i) * 120, -4 - hash(i + 3) * 30, 3, 6, '#8c4c2c'); c.restore(); }
function sternWreck(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-40, 0, -46, -20, -20, -30, 10, -22, 36, -28, 40, 0], '#2c2018'); for (let i = 0; i < 10; i++) R(c, -40 + hash(i * 3) * 80, -hash(i) * 26, 6, 3, '#4c3c2c'); c.restore(); }
function survivalBars(c, t, t0) { bgF(c, '#141c28', t); const rows = [['一等の女性', 0.97], ['二等の女性', 0.86], ['三等の女性', 0.46]]; rows.forEach(([lb, v], i) => { const y = 66 + i * 26, k = eOut(sg(t, t0 + i * 0.4, t0 + i * 0.4 + 0.8)); TX(c, lb, 40, y, '#e8e0d0', 16, null); R(c, 130, y + 2, 150, 12, '#2c2c34'); R(c, 130, y + 2, 150 * v * k, 12, i === 2 ? '#c84c3c' : '#5c8cc8'); }); }

/* ---- cast ---- */
const OFFI = { id: 'of', top: 'uniform', coat: '#14182c', pants: '#14182c', shoes: '#0c0c0c', skin: '#e8c8ac', hair: '#3c2c1c', hat: 'cap', hatCol: '#14182c' };
const OFFI2 = Object.assign({}, OFFI, { id: 'of2', skin: '#e0c0a0', hair: '#1c1814' });
const SMITH = Object.assign({}, OFFI, { id: 'sm', hair: '#e8e8e0', skin: '#e8c8a8' });
const ANDR = { id: 'an', top: 'jacket', coat: '#3c3c44', shirt: '#e8e8e0', tie: '#3c2c2c', pants: '#3c3c44', shoes: '#141414', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short' };
const STEW = { id: 'st', top: 'jacket', coat: '#e8e4d8', shirt: '#e8e8e0', tie: '#141414', pants: '#1c1c24', shoes: '#141414', skin: '#e0c0a0', hair: '#5c4030', hairStyle: 'short' };
const PAXM = ['#2c2c34', '#3c3428', '#4c3c34', '#2c3444'].map((col, i) => ({ id: 'pm' + i, top: 'jacket', coat: col, shirt: '#e8e4d8', tie: '#1c1c1c', pants: col, shoes: '#141414', skin: ['#e8c8ac', '#e0c0a0'][i % 2], hair: ['#1c1814', '#5c4030', '#8c6c3c', '#c8c8c0'][i], hairStyle: 'short', hat: i === 1 ? 'bowler' : null, hatCol: '#1c1c1c' }));
const PAXW = ['#7c3c4c', '#3c4c6c', '#6c5c3c', '#e8e0d0'].map((col, i) => ({ id: 'pw' + i, top: 'dress', coat: col, shoes: '#1c1c1c', skin: ['#ecd0b8', '#e8c8ac'][i % 2], hair: ['#5c4030', '#1c1814', '#8c6c3c', '#c8c8c0'][i], hairStyle: 'long' }));
const THIRD = ['#5c4c3c', '#4c4c3c', '#6c5c4c'].map((col, i) => ({ id: 'th' + i, top: i === 1 ? 'dress' : 'sweater', coat: col, pants: '#3c3428', shoes: '#2c2c2c', skin: '#e0c0a0', hair: ['#3c2c1c', '#8c6c3c', '#1c1814'][i], hairStyle: i === 1 ? 'long' : 'short', hat: i === 2 ? 'cap' : null, hatCol: '#3c3428' }));
const MUSIC = { id: 'mu', top: 'jacket', coat: '#1c2c4c', shirt: '#e8e8e0', tie: '#1c1c1c', pants: '#1c2c4c', shoes: '#141414', skin: '#e8c8ac', hair: '#3c2c1c', hairStyle: 'short' };
/* faces: one builder — hair colour, cap (officer), beard (the captain), headset (radio) */
function manFace(id, o = {}) {
  return SPR('mF' + id + (o.blink || 0), 48, 48, c => {
    const sk = o.skin || '#e8c8ac', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], o.coat || '#14182c'); if (o.coat !== '#3c3c44') { for (const by of [41, 45]) { R(c, 14, by, 2, 2, '#c8a048'); R(c, 32, by, 2, 2, '#c8a048'); } } PF(c, [19, 37, 24, 44, 29, 37], '#f0f0f0'); R(c, 23, 38, 3, 6, o.tie || '#141414');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
    PF(c, [13, 18, 14, 10, 20, 7, 30, 7, 35, 11, 35, 18, 32, 13, 22, 12, 16, 15], o.hair || '#3c2c1c');
    if (o.cap) { R(c, 11, 6, 26, 7, '#14182c'); R(c, 10, 12, 28, 3, '#0c0c14'); R(c, 21, 7, 6, 4, '#c8a048'); }
    if (o.phones) { R(c, 10, 14, 3, 12, '#2c2c30'); R(c, 35, 14, 3, 12, '#2c2c30'); L(c, 12, 14, 24, 5, '#2c2c30', 2); L(c, 36, 14, 24, 5, '#2c2c30', 2); }
    L(c, 17, 17, 22, 17, o.hair || '#3c2c1c'); L(c, 26, 17, 31, 17, o.hair || '#3c2c1c');
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 21, 4, 1, '#3c2c24'); else { R(c, x0, 20, 4, 2, '#f0e8dc'); R(c, x0 + 1, 20, 2, 2, '#2c241c'); } }
    L(c, 24, 21, 23, 27, sk2); R(c, 22, 27, 3, 1, sk2);
    if (o.beard) { PF(c, [14, 24, 18, 30, 24, 36, 30, 30, 34, 24, 33, 34, 24, 40, 15, 34], o.beard); R(c, 20, 28, 8, 2, o.beard); R(c, 21, 31, 6, 1, '#8c5c4c'); }
    else { if (o.moustache) R(c, 20, 28, 8, 2, o.moustache); R(c, 20, 31, 8, 1, '#7c4c3c'); }
  });
}
const FACE = {
  phillips: o => manFace('ph', Object.assign({ hair: '#5c4030', phones: true, coat: '#3c3c44', tie: '#3c2c2c' }, o)),
  fleet: o => manFace('fl', Object.assign({ hair: '#3c2c1c', skin: '#e0c0a0', coat: '#1c1c24' }, o)),
  moody: o => manFace('mo', Object.assign({ hair: '#5c4030', cap: true }, o)),
  andrews: o => manFace('an', Object.assign({ hair: '#3c2c1c', coat: '#3c3c44', tie: '#3c2c2c', moustache: '#3c2c1c' }, o)),
  lightoller: o => manFace('lt', Object.assign({ hair: '#5c4c3c', cap: true, skin: '#e0c0a0' }, o)),
  smith: o => manFace('sm', Object.assign({ hair: '#e8e8e0', cap: true, beard: '#f0f0ec', skin: '#e8c8a8' }, o)),
};
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
function iceIcon() { return SPR('tbIce', 48, 48, c => { VG(c, 0, 0, 48, 48, ['#02030a', '#0c1428', '#0c1428']); for (let i = 0; i < 14; i++) P(c, hash(i * 5) * 48, hash(i * 9) * 26, '#e8ecf8'); R(c, 0, 30, 48, 18, '#060a16'); c.save(); c.translate(30, 31); c.scale(0.5, 0.5); PF(c, [-46, 0, -34, -22, -22, -30, -12, -52, 0, -58, 10, -44, 22, -40, 34, -18, 48, 0], '#dce8f0'); PF(c, [0, -58, 10, -44, 22, -40, 34, -18, 48, 0, 8, 0, 4, -30], '#a8bccc'); c.restore(); R(c, 1, 26, 21, 5, '#14141a'); R(c, 1, 25, 21, 1, '#e8e4d8'); R(c, 0, 26, 1, 3, '#14141a'); for (let i = 0; i < 4; i++) { R(c, 5 + i * 4, 20, 2, 5, '#c8984c'); R(c, 5 + i * 4, 20, 2, 1, '#14141a'); } for (let i = 0; i < 6; i++) P(c, 3 + i * 3, 28, '#f8e8a0'); R(c, 0, 31, 48, 1, '#2c3c5c'); }); }
