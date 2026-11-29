/* ================= 都市伝説 #009 八尺様: helpers, places, props, cast & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }
function shadow(c, st, x, y, o = {}) { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, k: 'sh' + (o.k || '') }), o.col || '#06060a', 'shd' + st.id + (o.k || '') + (o.arm || '') + (o.f == null ? -1 : o.f)), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function lampPost(c, t, x, y = 160, o = {}) { R(c, x, y - 110, 3, 110, '#4c4c54'); R(c, x - 12, y - 112, 16, 3, '#4c4c54'); glow(c, x - 6, y - 106, 40, 60, '#f8d890', 0.3 + 0.03 * Math.sin(t * 2)); R(c, x - 10, y - 109, 9, 2, '#f8f0c0'); c.save(); c.globalAlpha = 0.12; PF(c, [x - 8, y - 106, x - 50, y, x + 36, y], '#f8e8b0'); c.restore(); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, Math.round(-s.width / 2), -9); c.restore(); }

function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
function jizo(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -14, -6, 28, 6, '#7c7c74'); E(c, 0, -22, 10, 16, '#a8a8a0'); E(c, 0, -42, 8, 8, '#a8a8a0'); L(c, -3, -42, -1, -42, '#5c5c54'); L(c, 2, -42, 4, -42, '#5c5c54'); R(c, -10, -14, 20, 4, '#c83c3c'); c.restore(); }
function rojinFace(o = {}) { // an old man of the hamlet: white cropped hair, deep lines, a gentle mouth
  return SPR('rjF' + (o.blink || 0), 48, 48, c => { const sk = '#c8a080', sk2 = '#a07c5c'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#5c5444'); R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 11.5, 14, sk2); E(c, 23.5, 21.5, 11, 13.5, sk); R(c, 13, 8, 22, 6, '#d8d8d0'); E(c, 24, 10, 10, 4, '#e8e8e0');
    L(c, 15, 17, 21, 17, '#a8a8a0', 2); L(c, 27, 17, 33, 17, '#a8a8a0', 2); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 21, x0 + 5, 21, '#2c1c14'); continue; } R(c, x0, 20, 5, 2, '#f0e8dc'); R(c, x0 + 2, 20, 2, 2, '#141010'); }
    L(c, 24, 22, 23, 27, sk2); R(c, 21, 31, 6, 1, '#6c3c2c'); L(c, 14, 26, 17, 28, sk2); L(c, 34, 26, 31, 28, sk2); L(c, 18, 13, 30, 13, sk2); });
}

/* ---- places ---- */
// the old farmhouse garden: the veranda on the left, the tall hedge (2 m) across the back, rice fields and mountains beyond (o.night)
function garden(c, t, o = {}) {
  const n = !!o.night; VG(c, 0, 0, W, 110, n ? ['#04040c', '#0c0c1c', '#14142a'] : ['#6c9cd8', '#a8c8e8', '#e8eef0']);
  PF(c, [0, 70, 60, 34, 130, 56, 210, 24, 290, 50, 320, 40, 320, 90, 0, 90], n ? '#0c140c' : '#4c7c4c'); R(c, 0, 86, W, 14, n ? '#14200c' : '#8cb04c');
  R(c, 60, 62, 260, 56, n ? '#0c1c0c' : '#2c5c2c'); for (let i = 0; i < 26; i++) E(c, 64 + i * 10, 62, 7, 5, n ? '#10200c' : '#3c6c34'); // the hedge (2 m)
  R(c, 0, 118, W, 72, n ? '#1c1c14' : '#a8987c'); for (let i = 0; i < 10; i++) R(c, (i * 37) % W, 130 + (i % 4) * 14, 12, 3, n ? '#141410' : '#8c7c64');
  R(c, 0, 40, 56, 150, n ? '#141010' : '#5c4430'); R(c, 0, 116, 60, 10, n ? '#2c241c' : '#8c6c44'); R(c, 0, 30, 64, 12, n ? '#0c0c0c' : '#3c3430');
  if (o.cicada !== false && !n) for (let i = 0; i < 3; i++) R(c, 270 + i * 12, 20 + Math.sin(t * 8 + i) * 2, 3, 2, '#3c3c2c');
}
// the hat gliding along the top of the hedge (x), with the white shoulders under it (o.shoulders)
function hatOnHedge(c, t, x, o = {}) { const y = 54; if (o.shoulders) { R(c, x - 11, y + 4, 22, 9, '#f0f0ec'); R(c, x - 4, y + 2, 8, 4, '#e8d8c8'); } E(c, x, y + 2, 16, 4, '#f4f4f0'); E(c, x, y - 2, 8, 6, '#f4f4f0'); R(c, x - 8, y, 16, 2, '#d8d8d0'); }
// the upstairs room: newspaper on the windows, salt piles in the corners (o.black: blackened), a small Buddha, the door (o.door: a voice behind it)
function sealedRoom(c, t, o = {}) { bgF(c, '#2c241c', t); R(c, 0, 118, W, 72, '#6c6448'); for (let x = 0; x < W; x += 54) R(c, x, 118, 2, 72, '#5c5438'); R(c, 40, 30, 90, 60, '#d8d0b8'); for (let i = 0; i < 5; i++) R(c, 46, 36 + i * 10, 78 - (i % 2) * 18, 3, '#5c5c5c'); TX(c, '新聞', 66, 72, '#3c3c3c', 16, null);
  if (o.knock) { const k = Math.max(0, Math.sin(t * 3)); c.save(); c.globalAlpha = 0.25 * k; E(c, 85, 60, 30 + k * 6, 24 + k * 4, '#000000'); c.restore(); }
  R(c, 220, 40, 60, 92, '#5c4430'); R(c, 226, 46, 48, 80, '#6c5038'); E(c, 266, 90, 3, 3, '#c8a048'); if (o.door) glow(c, 250, 130, 30, 6, '#f8e8b0', 0.2);
  for (const [x, y] of [[30, 136], [290, 136], [70, 146], [200, 146]]) { R(c, x - 8, y, 16, 2, '#a8a090'); PF(c, [x - 6, y, x, y - 9, x + 6, y], o.black ? '#1c1c1c' : '#f8f8f0'); }
  R(c, 146, 124, 28, 6, '#8c6c2c'); E(c, 160, 100, 12, 16, '#a8802c'); E(c, 160, 116, 11, 7, '#c8a048'); PF(c, [151, 120, 160, 100, 169, 120], '#c8a048'); E(c, 160, 96, 5, 5, '#c8a048'); E(c, 160, 91, 2, 2, '#c8a048'); L(c, 158, 108, 162, 108, '#8c6c2c'); glow(c, 160, 104, 22, 22, '#f8d870', 0.18); }
// the village road between summer fields, the jizo at the border (o.jizo x), cars (o.cars: list of x)
function villageRoad(c, t, o = {}) { VG(c, 0, 0, W, 110, ['#6c9cd8', '#a8c8e8', '#e8eef0']); PF(c, [0, 80, 70, 40, 150, 66, 240, 30, 320, 60, 320, 100, 0, 100], '#4c7c4c'); R(c, 0, 96, W, 30, '#8cb04c'); for (let i = 0; i < 20; i++) L(c, (i * 17 - t * (o.v || 0)) % 340 + 10, 96, (i * 17 - t * (o.v || 0)) % 340 + 12, 88, '#5c8c3c');
  R(c, 0, 126, W, 34, '#8c8478'); R(c, 0, 160, W, 30, '#8cb04c'); if (o.jizo != null) jizo(c, o.jizo, 128, 0.8); (o.cars || []).forEach(([x, col], i) => car(c, x, 158, col)); }
function car(c, x, y, col = '#5c6c7c') { R(c, x, y - 15, 64, 10, col); R(c, x + 12, y - 25, 38, 10, shadeCol(col, 0.85)); R(c, x + 15, y - 23, 14, 7, '#8cacc8'); R(c, x + 32, y - 23, 14, 7, '#8cacc8'); for (const wx of [x + 12, x + 52]) { E(c, wx, y - 4, 6, 6, '#141414'); E(c, wx, y - 4, 2.5, 2.5, '#a8a8b0'); } }
// the woman: a very tall white figure in a sun hat (never a clear face); x, y = feet; o.a alpha, o.s scale
function hasshakuSpr(f) { return SPR('hsk' + f, 40, 112, c => { const sw = [0, 1, 0, -1][f]; c.translate(20, 110);
  PF(c, [-9, 0, -6, -70, 6, -70, 9, 0], '#f0f0ec'); PF(c, [-6, -70, -4, -88, 4, -88, 6, -70], '#f0f0ec'); L(c, -7, -66, -12 + sw, -30, '#e8e4dc', 2); L(c, 7, -66, 12 - sw, -30, '#e8e4dc', 2); R(c, -9, -40, 18, 1, '#d8d8d0');
  E(c, 0, -94, 5, 7, '#e8d8c8'); R(c, -5, -96, 3, 12, '#1c1814'); R(c, 2, -96, 3, 12, '#1c1814'); R(c, -14, -99, 28, 3, '#f8f8f4'); E(c, 0, -102, 7, 5, '#f8f8f4'); R(c, -4, -96, 8, 3, '#3c3c40'); E(c, 0, -88, 2, 1, '#8c4c4c'); }); }
// the woman: a very tall white figure in a sun hat (never a clear face); x, y = feet; o.a alpha, o.s scale (pre-drawn sprite, so any scale stays solid)
function hasshaku(c, t, x, y, o = {}) { blit(c, hasshakuSpr(Math.floor(t * 1.5) & 3), x, y, 20, 110, { s: o.s || 1, alpha: o.a == null ? 1 : o.a }); }

/* ---- cast ---- */
const BOY = { id: 'by', top: 'tee', coat: '#e8e8e0', pants: '#3c4c6c', shoes: '#2c2c2c', skin: '#e8c4a0', hair: '#1c1814', hairStyle: 'short' };
const OJI = { id: 'oj', top: 'shirt', coat: '#8c8474', pants: '#4c4438', shoes: '#2c2018', skin: '#c8a080', hair: '#c8c8c0', hairStyle: 'short' };
const OBA = { id: 'ob', top: 'dress', coat: '#6c6c7c', skin: '#d8b898', hair: '#a8a8a0', hairStyle: 'long' };
const KIN = ['#5c6c7c', '#7c5c4c', '#4c6c4c'].map((col, i) => ({ id: 'kn' + i, top: 'jacket', coat: col, shirt: '#e8e4d8', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#d0a07c', hair: '#1c1814', hairStyle: 'short' }));

/* ---- portraits (48x48) ---- */
function hasshakuFace(o = {}) { // a pale face under a wide white brim: the eyes lost in the hat's shadow, a thin smile
  return SPR('hsF' + (o.dark ? 'd' : ''), 48, 48, c => { const sk = o.dark ? '#b8a898' : '#e8d8c8', hat = o.dark ? '#c8c8c0' : '#f8f8f4';
    PF(c, [6, 48, 12, 38, 36, 38, 42, 48], o.dark ? '#c8c8c0' : '#f0f0ec'); R(c, 21, 31, 6, 8, sk); E(c, 24, 25, 10, 12, sk); R(c, 14, 24, 4, 16, '#1c1814'); R(c, 30, 24, 4, 16, '#1c1814');
    R(c, 14, 17, 20, 7, o.dark ? '#141418' : '#3c3c44'); R(c, 18, 21, 3, 1, '#6c6c74'); R(c, 27, 21, 3, 1, '#6c6c74'); E(c, 24, 15, 22, 5, hat); E(c, 24, 10, 11, 7, hat); R(c, 13, 13, 22, 2, o.dark ? '#a8a8a0' : '#d8d8d0');
    L(c, 19, 31, 29, 31, '#8c3c3c'); L(c, 18, 30, 19, 31, '#8c3c3c'); L(c, 29, 31, 30, 30, '#8c3c3c'); });
}
function boyFace(o = {}) { // a high-school boy, short black hair, a white T-shirt
  return SPR('byF' + (o.blink || 0), 48, 48, c => { const sk = '#e8c4a0'; PF(c, [4, 48, 10, 38, 38, 38, 44, 48], '#e8e8e0'); R(c, 21, 32, 6, 7, sk); E(c, 24, 22, 11, 13, sk); PF(c, [12, 18, 12, 9, 18, 6, 32, 6, 36, 10, 36, 18, 32, 12, 16, 13], '#141418');
    for (const x0 of [17, 27]) { if (o.blink === 2) { L(c, x0, 22, x0 + 4, 22, '#2c2020'); continue; } R(c, x0, 20, 4, 5, '#141018'); P(c, x0 + 1, 20, '#f8f8f8'); } L(c, 16, 17, 21, 16, '#141418'); L(c, 27, 16, 32, 17, '#141418'); E(c, 24, 31, 2.5, 2, '#8c4c4c'); });
}
const PORTRAITS = { hasshaku: p => hasshakuFace({}), oji: p => withMouth('pmoj', rojinFace({ blink: p.blink }), p, 24, 31) };
