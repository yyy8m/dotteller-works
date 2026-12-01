/* ================= 都市伝説 #010 くねくね: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function shadow(c, st, x, y, o = {}) { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, k: 'sh' + (o.k || '') }), o.col || '#06060a', 'shd' + st.id + (o.k || '') + (o.arm || '') + (o.f == null ? -1 : o.f) + (o.col || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }

/* ---- cast (the present day) ---- */
const ANI = { id: 'an', top: 'shirt', coat: '#5c7c9c', pants: '#c8b890', shoes: '#5c4c3c', skin: '#e8c4a0', hair: '#2c2018', hairStyle: 'side' };
const SHONEN = { id: 'sn', top: 'tee', coat: '#e8e8e0', pants: '#3c4c6c', shoes: '#2c2c2c', skin: '#e8c4a0', hair: '#141418', hairStyle: 'short' };
const SOBO = { id: 'sb', top: 'dress', coat: '#6c6474', skin: '#d8b898', hair: '#c8c8c0', hairStyle: 'curly' };
const PAPA = { id: 'pp', top: 'shirt', coat: '#8c8c84', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#d8b090', hair: '#1c1814', hairStyle: 'short' };
const MAMA = { id: 'mm', top: 'dress', coat: '#8c6c7c', skin: '#e8c8ac', hair: '#3c2c24', hairStyle: 'long' };

/* ---- portraits (48x48) ---- */
// the elder brother, a university student: side-parted hair, the binocular strap at the neck; o.pale drained of colour, eyes unfocused
function aniFace(o = {}) { return SPR('anF' + (o.blink || 0) + (o.pale ? 'p' : ''), 48, 48, c => { const sk = o.pale ? '#d8ccc4' : '#e8c4a0', sk2 = o.pale ? '#b0a49c' : '#c4a080'; PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#5c7c9c'); PF(c, [19, 38, 24, 44, 29, 38], '#e8e4d8'); L(c, 14, 40, 20, 48, '#2c2c2c', 2); L(c, 34, 40, 28, 48, '#2c2c2c', 2); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 11.5, 13.5, sk2); E(c, 23.5, 21.5, 11, 13, sk); PF(c, [12, 19, 12, 9, 18, 5, 30, 5, 36, 9, 36, 17, 30, 11, 20, 12, 15, 15], '#2c2018'); L(c, 15, 16, 21, 16, '#2c2018', 2); L(c, 27, 16, 33, 16, '#2c2018', 2); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, 4, '#f4f0ec'); if (o.pale) { P(c, x0 + 2, 21, '#2c2c2c'); } else { R(c, x0 + 2, 19, 2, 4, '#2c1c14'); } } L(c, 24, 22, 23, 27, sk2); if (o.pale) { R(c, 20, 30, 8, 1, '#8c6c6c'); L(c, 19, 29, 20, 30, '#8c6c6c'); L(c, 28, 30, 29, 29, '#8c6c6c'); E(c, 16, 28, 3, 2, '#c8b8b4'); } else R(c, 21, 30, 6, 2, '#a05c4c'); if (o.pale) { c.save(); c.globalAlpha = 0.15; R(c, 0, 0, 48, 48, '#8c9cb0'); c.restore(); } }); }
function shonenFace(o = {}) { return SPR('snF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#e8c4a0'; PF(c, [4, 48, 10, 38, 38, 38, 44, 48], '#e8e8e0'); R(c, 21, 32, 6, 7, sk); E(c, 24, 22, 11, 13, sk); PF(c, [12, 18, 12, 9, 18, 6, 32, 6, 36, 10, 36, 18, 32, 12, 16, 13], '#141418'); for (const x0 of [17, 27]) { if (o.blink === 2) { L(c, x0, 22, x0 + 4, 22, '#2c2020'); continue; } R(c, x0, 20, 4, 5, '#141018'); P(c, x0 + 1, 20, '#f8f8f8'); } L(c, 16, o.fear ? 15 : 17, 21, 16, '#141418'); L(c, 27, 16, 32, o.fear ? 15 : 17, '#141418'); if (o.fear) E(c, 24, 31, 2, 3, '#5c2c2c'); else E(c, 24, 31, 2.5, 2, '#8c4c4c'); }); }
// the grandmother: white hair in a bun, deep lines, a dark work smock; o.fear
function soboFace(o = {}) { return SPR('sbF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#d8b898', sk2 = '#b09474'; PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#6c6474'); PF(c, [18, 38, 24, 43, 30, 38], '#d8d0c0'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 7, 6, 5, '#c8c8c0'); E(c, 24, 20, 13, 11, '#d0d0c8'); E(c, 24, 23, 11, 13, sk2); E(c, 23.5, 22.5, 10.5, 12.5, sk); PF(c, [13, 18, 15, 11, 24, 9, 33, 11, 35, 18, 30, 14, 18, 14], '#d0d0c8'); L(c, 15, 18, 21, 18, '#a8a8a0', 2); L(c, 27, 18, 33, 18, '#a8a8a0', 2); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 22, x0 + 5, 22, '#2c1c14'); continue; } R(c, x0, 21, 5, o.fear ? 3 : 2, '#f0e8dc'); R(c, x0 + 2, 21, 2, 2, '#141010'); } L(c, 24, 23, 23, 28, sk2); R(c, 21, 32, 6, 1, '#6c3c2c'); L(c, 14, 27, 17, 29, sk2); L(c, 34, 27, 31, 29, sk2); L(c, 18, 15, 30, 15, sk2); }); }
const PORTRAITS = {
  ani: p => withMouth('pman', aniFace({ blink: p.blink, pale: p.id === 'A3' }), p, 24, 31),
  shonen: p => withMouth('pmsn', shonenFace({ blink: p.blink, fear: true }), p, 24, 31),
  sobo: p => withMouth('pmsb', soboFace({ blink: p.blink }), p, 24, 32),
};

/* ---- the white thing: a pale shape that twists where no joint should bend; drawn small and far (o.s scale, o.a alpha, o.col white/black); never a face ---- */
function kune(c, t, x, y, o = {}) {
  const s = o.s || 1, a = o.a == null ? 1 : o.a, col = o.col || '#f4f4f0', sp = o.sp || 1; if (a <= 0) return;
  c.save(); c.globalAlpha = a;
  const n = 9, h = 34 * s; let px = x, py = y;
  for (let i = 0; i <= n; i++) { const u = i / n, off = Math.sin(t * 3.1 * sp + u * 5.2) * (4 + u * 9) * s + Math.sin(t * 1.7 * sp - u * 3) * 3 * s * u; const yy = y - u * h, xx = x + off, w = (i === n ? 3.4 : 2.6 - u * 0.6) * s; E(c, xx, yy, w, 2.6 * s, col); if (i > 0) L(c, px, py, xx, yy, col, Math.max(1, Math.round(4 * s))); px = xx; py = yy; }
  for (const side of [-1, 1]) { const u = 0.62, bx = x + Math.sin(t * 3.1 * sp + u * 5.2) * (4 + u * 9) * s, by = y - u * h; let ax = bx, ay = by; for (let k = 1; k <= 4; k++) { const ang = side * (0.6 + Math.sin(t * 4.3 * sp + k * 1.3 + side) * 1.4) - Math.PI / 2 * (1 - side) * 0.2; const nx = ax + Math.cos(ang + (side < 0 ? Math.PI : 0)) * 4 * s, ny = ay + Math.sin(ang) * 4 * s; L(c, ax, ay, nx, ny, col, Math.max(1, Math.round(2 * s))); ax = nx; ay = ny; } }
  c.restore();
}
// heat haze: wobble horizontal strips of the canvas between y0 and y1
function haze(c, t, y0, y1, amp = 1.5) { const im = c.getImageData(0, y0, W, y1 - y0); const tmp = cached('hazeTmp', () => mk(W, H)); const [cv, x] = tmp; x.putImageData(im, 0, 0); for (let y = 0; y < y1 - y0; y += 2) { const dx = Math.round(Math.sin(t * 4 + y * 0.35) * amp); c.drawImage(cv, 0, y, W, 2, dx, y0 + y, W, 2); } }

/* ---- places ---- */
// the rice fields in high summer: mountains, the paddies in rows of green, a raised path (o.path y), utility poles; o.dusk, o.still (no wind in the rice), o.far (x of the thing), o.fs its scale
function paddy(c, t, o = {}) {
  const dk = !!o.dusk;
  VG(c, 0, 0, W, 100, dk ? ['#2c1c3c', '#a85c4c', '#f0a860'] : ['#4c8cd8', '#8cc0e8', '#e0f0f4']);
  if (!dk) for (let i = 0; i < 3; i++) { const x = (i * 130 + t * 3) % 380 - 40; E(c, x, 26 + i * 8, 26, 8, '#f8f8f8'); E(c, x + 16, 22 + i * 8, 16, 8, '#f8f8f8'); }
  PF(c, [0, 70, 50, 42, 110, 60, 180, 30, 260, 58, 320, 44, 320, 96, 0, 96], dk ? '#2c1c24' : '#3c6c4c'); PF(c, [0, 86, 80, 64, 160, 80, 240, 66, 320, 82, 320, 100, 0, 100], dk ? '#3c2c2c' : '#5c8c4c');
  R(c, 0, 96, W, 94, dk ? '#4c5c2c' : '#6cac3c');
  for (let r = 0; r < 12; r++) { const y = 98 + r * r * 0.62 + r * 2, sp = 1 + r * 0.9, sw = o.still ? 0 : Math.sin(t * 2 + r) * (0.5 + r * 0.1); for (let x = (r % 2) * sp; x < W; x += sp * 3) L(c, x, y, x + sw, y - 1 - r * 0.4, dk ? '#3c4c24' : (r % 3 ? '#5c9c34' : '#7cbc44')); }
  for (let r = 0; r < 6; r++) { const y = 100 + r * r * 2.6 + r * 4; R(c, 0, y, W, 1 + (r > 3 ? 1 : 0), dk ? '#5c5434' : '#9cbc5c'); }
  for (let i = 0; i < 5; i++) { const x = 30 + i * 70 + (i % 2) * 14; R(c, x, 88, 12, 8, dk ? '#2c241c' : '#c8b490'); PF(c, [x - 2, 88, x + 6, 82, x + 14, 88], dk ? '#1c1814' : '#5c5c64'); E(c, x + 26, 86, 9, 7, dk ? '#1c2414' : '#2c5c2c'); }
  for (let i = 0; i < 3; i++) { const x = 40 + i * 120; R(c, x, 60, 2, 40, '#5c4c3c'); R(c, x - 6, 62, 14, 2, '#5c4c3c'); } L(c, 41, 63, 161, 63, '#2c2c2c'); L(c, 161, 63, 281, 63, '#2c2c2c');
  if (o.path != null) { PF(c, [0, o.path - 6, W, o.path - 4, W, o.path + 8, 0, o.path + 10], dk ? '#5c4c34' : '#a8946c'); for (let i = 0; i < 20; i++) R(c, (i * 31) % W, o.path - 6 + (i % 2), 3, 2, '#5c8c3c'); }
  if (o.far != null) kune(c, t, o.far, o.fy || 102, { s: o.fs || 0.35, a: o.fa == null ? 1 : o.fa });
  if (!dk && o.cicada !== false) for (let i = 0; i < 2; i++) R(c, 290 + i * 10, 56 + Math.sin(t * 9 + i) * 1, 3, 2, '#3c3c2c');
}
// the grandmother's farmhouse: a thatched-tile roof, the long veranda (engawa), the rice fields in front; o.night lit windows; o.shut the rain shutters closed
function farmhouse(c, t, o = {}) {
  const n = !!o.night; VG(c, 0, 0, W, 110, n ? ['#04040c', '#0c0c1c', '#14142a'] : ['#4c8cd8', '#8cc0e8', '#e0f0f4']);
  if (n) for (let i = 0; i < 30; i++) P(c, hash(i * 7) * W, hash(i * 3) * 60, '#c8c8d8');
  PF(c, [0, 70, 60, 40, 140, 60, 220, 34, 320, 56, 320, 100, 0, 100], n ? '#0c140c' : '#3c6c4c');
  PF(c, [40, 70, 160, 30, 280, 70], n ? '#1c1c24' : '#4c4c54'); for (let i = 0; i < 8; i++) L(c, 60 + i * 26, 70 - (i < 4 ? i * 9 : (7 - i) * 9) * 0.5, 60 + i * 26, 70, n ? '#24242c' : '#5c5c64');
  R(c, 56, 70, 208, 60, n ? '#2c241c' : '#c8b490'); for (let i = 0; i < 8; i++) { const x = 60 + i * 25; const lit = n && !o.shut && (i === 2 || i === 3); R(c, x, 78, 22, 40, o.shut ? (n ? '#3c3024' : '#7c6444') : lit ? '#f8e0a0' : n ? '#141410' : '#f0ece0'); if (!o.shut) { R(c, x + 10, 78, 1, 40, n ? '#2c241c' : '#8c7c64'); R(c, x, 96, 22, 1, n ? '#2c241c' : '#8c7c64'); } else for (let k = 0; k < 5; k++) R(c, x, 80 + k * 8, 22, 1, '#5c4c34'); if (lit) glow(c, x + 11, 98, 22, 22, '#f8e0a0', 0.25); }
  R(c, 50, 124, 220, 6, n ? '#3c3024' : '#8c6c44'); R(c, 50, 130, 220, 4, n ? '#1c1814' : '#5c4430'); for (let i = 0; i < 5; i++) R(c, 58 + i * 50, 130, 4, 14, n ? '#1c1814' : '#5c4430');
  R(c, 0, 144, W, 46, n ? '#1c2410' : '#6cac3c'); for (let r = 0; r < 4; r++) for (let x = (r % 2) * 4; x < W; x += 10) L(c, x, 150 + r * 10, x, 147 + r * 10, n ? '#141c0c' : '#5c9c34');
}
// an old storehouse (kura): white plaster, a heavy door
function kura(c, t, o = {}) { VG(c, 0, 0, W, 110, ['#5c6c7c', '#8c9cac', '#c8ccd0']); R(c, 0, 140, W, 50, '#7c7464'); PF(c, [90, 50, 160, 20, 230, 50], '#3c3c44'); R(c, 100, 50, 120, 92, '#e8e4dc'); R(c, 100, 120, 120, 22, '#4c4c54'); for (let i = 0; i < 6; i++) PF(c, [100 + i * 20, 120, 110 + i * 20, 130, 100 + i * 20, 140], '#e8e4dc'); R(c, 142, 76, 36, 50, o.open ? '#14100c' : '#3c3024'); if (o.open) glow(c, 160, 100, 20, 24, '#f8e0a0', 0.15); R(c, 150, 60, 20, 8, '#3c3024'); }
// the binoculars (o.wrap: bound in a tenugui towel)
function binoculars(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); if (o.wrap) { R(c, -12, -8, 10, 16, '#2c2c2c'); R(c, 2, -8, 10, 16, '#2c2c2c'); E(c, -7, 8, 5, 3, '#5c7c9c'); E(c, 7, 8, 5, 3, '#5c7c9c'); E(c, 0, -1, 17, 9, '#e8e4dc'); for (let k = -2; k <= 2; k++) L(c, k * 6, -9, k * 6 + 3, 7, '#3c5c8c', 2); L(c, -17, -1, 17, -1, '#3c5c8c', 2); c.restore(); return; } R(c, -12, -8, 10, 16, '#2c2c2c'); R(c, 2, -8, 10, 16, '#2c2c2c'); R(c, -2, -4, 4, 6, '#3c3c3c'); E(c, -7, 8, 5, 3, '#5c7c9c'); E(c, 7, 8, 5, 3, '#5c7c9c'); c.restore(); }
// the view through the binoculars: two joined circles; inside, fn draws the magnified field
function scopeView(c, t, fn) { R(c, 0, 0, W, H, '#000000'); c.save(); c.beginPath(); c.arc(124, 100, 70, 0, Math.PI * 2); c.arc(196, 100, 70, 0, Math.PI * 2); c.clip(); fn(c, t); c.restore(); }
