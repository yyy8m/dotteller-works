/* ================= 文庫 #014 高野聖: helpers, cast, places, props & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }

/* ---- cast ---- */
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.08); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }

/* ---- cast ---- */
const SHO = { id: 'sh', spk: 'sho', robe: '#1c1c24', robe2: '#2c2c34', trim: '#c8c0b0', sash: '#5c4c3c', skin: '#e0c0a0', skin2: '#c09c7c', hair: '#c8a888', hat: 'cap', hatCol: '#c8b078' };
const SHO_B = { id: 'sb', spk: 'sho', robe: '#1c1c24', robe2: '#2c2c34', trim: '#c8c0b0', sash: '#5c4c3c', skin: '#e0c0a0', skin2: '#c09c7c', hair: '#c8a888' }; // bare-headed (indoors)
const OLD_SHO = { id: 'os', spk: 'sho', robe: '#24242c', robe2: '#2c2c34', trim: '#c8c0b0', sash: '#5c4c3c', skin: '#d8b898', skin2: '#b89878', hair: '#b8a088' };
const ME = { id: 'me', robe: '#3c4c5c', robe2: '#2c3c4c', trim: '#c8c0b0', sash: '#2c2c34', skin: '#ecd0b8', skin2: '#c8ac94', hair: '#141418' };
const KUSURI = { id: 'ku', spk: 'kusuri', robe: '#5c6c4c', robe2: '#4c5c3c', trim: '#c8c0a8', sash: '#2c2c24', skin: '#d8b090', skin2: '#b89070', hair: '#1c1814', hat: 'bun' };
const ONNA = { id: 'on', spk: 'onna', robe: '#e8e4f0', robe2: '#c8c4d8', trim: '#a8a4c8', sash: '#5c5c8c', skin: '#f4e4d8', skin2: '#dcc4b8', hair: '#0c0c14', female: true };
const OYAJI = { id: 'oy', spk: 'oyaji', robe: '#6c5c3c', robe2: '#5c4c2c', trim: '#a89c7c', sash: '#2c2418', skin: '#c89c74', skin2: '#a87c58', hair: '#a8a8a0', old: true };
const BOY = { id: 'by', robe: '#7c7c84', robe2: '#6c6c74', trim: '#a8a8b0', sash: '#3c3c44', skin: '#e0ccb8', skin2: '#c0a890', hair: '#2c2420' };
const FARMER = { id: 'fm', robe: '#7c6c4c', robe2: '#6c5c3c', trim: '#a89c7c', sash: '#3c3020', skin: '#c89c74', skin2: '#a87c58', hair: '#1c1814', hat: 'cap', hatCol: '#c8b078' };

/* ---- places & props ---- */
// mountain ranges layered; o.time: 'dawn' | 'noon' | 'dusk' | 'night' | 'storm'
function mountains(c, t, o = {}) {
  const tm = o.time || 'noon';
  const sky = { dawn: ['#8cb0d0', '#e8d0b0', '#f8e8c8'], noon: ['#5c9cdc', '#9cc8ec', '#d8ecf4'], dusk: ['#2c2c54', '#8c4c5c', '#e88c5c'], night: ['#0c0c1c', '#141c34', '#24304c'], storm: ['#2c2c34', '#4c4c54', '#6c6c6c'] }[tm];
  VG(c, 0, 0, W, 110, sky);
  if (tm === 'night') { glow(c, 250, 36, 40, 30, '#e8e4d0', 0.25); E(c, 250, 36, 9, 9, '#e8e4d0'); }
  const L1 = { dawn: '#7c8cac', noon: '#6c8cac', dusk: '#4c3c5c', night: '#1c2434', storm: '#3c3c44' }[tm], L2 = { dawn: '#4c6c5c', noon: '#3c6c4c', dusk: '#2c2c3c', night: '#141c24', storm: '#2c342c' }[tm], L3 = { dawn: '#2c4c3c', noon: '#2c5c3c', dusk: '#1c1c2c', night: '#0c1018', storm: '#1c241c' }[tm];
  PF(c, [0, 80, 40, 50, 90, 70, 140, 40, 200, 66, 250, 36, 320, 70, 320, 110, 0, 110], L1);
  PF(c, [0, 96, 60, 66, 110, 86, 170, 60, 230, 90, 290, 64, 320, 80, 320, 130, 0, 130], L2);
  PF(c, [0, 116, 50, 92, 120, 110, 190, 88, 260, 112, 320, 96, 320, 190, 0, 190], L3);
  if (o.mist) { c.save(); c.globalAlpha = 0.35; for (let i = 0; i < 4; i++) E(c, ((i * 100 + t * 5) % 420) - 50, 90 + i * 8, 70, 6, '#e8ecf0'); c.restore(); }
}
// a mountain path through grass; o.fork draws the parting of the ways with the great cypress and rocks
function path(c, t, o = {}) {
  mountains(c, t, { time: o.time || 'noon' });
  R(c, 0, 112, W, 78, o.dark ? '#2c3c24' : '#5c7c3c');
  PF(c, [100, 190, 140, 112, 180, 112, 240, 190], o.dark ? '#5c5040' : '#a8946c');
  for (let i = 0; i < 30; i++) { const x = (i * 23) % W, y = 116 + (i * 37) % 60; L(c, x, y, x + Math.sin(t * 2 + i) * 2, y - 8, o.dark ? '#3c5c2c' : '#7c9c4c'); }
  if (o.fork) { PF(c, [180, 112, 196, 112, 300, 60, 284, 60], '#8c7c5c'); E(c, 210, 96, 26, 18, '#6c6c64'); E(c, 240, 86, 20, 16, '#5c5c54'); R(c, 160, 40, 12, 74, '#4c3424'); E(c, 166, 38, 34, 22, '#2c4c2c'); E(c, 150, 52, 24, 14, '#2c4c2c'); E(c, 186, 50, 22, 14, '#24442c'); }
}
function snake(c, x, y, t, len = 90) { for (let i = 0; i < len; i += 3) { const yy = y + Math.sin(i * 0.12 + t * 1.5) * 3; R(c, x + i, yy, 4, 5, i % 9 < 3 ? '#4c5c2c' : '#3c4c24'); R(c, x + i, yy + 4, 4, 1, '#c8c088'); } E(c, x + len + 2, y + Math.sin(len * 0.12 + t * 1.5) * 3 + 2, 4, 3, '#4c5c2c'); }
// the dark forest of great trees; o.leech: number of leeches hanging / falling
function forest(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c140c'); for (let i = 0; i < 9; i++) { const x = i * 40 - 10; R(c, x, 0, 18 + (i % 3) * 6, 150, i % 2 ? '#1c241c' : '#24301c'); }
  for (let i = 0; i < 14; i++) E(c, (i * 47) % W, 10 + (i * 13) % 40, 40, 16, '#142014');
  R(c, 0, 128, W, 62, '#1c1c14'); for (let i = 0; i < 10; i++) E(c, (i * 61) % W, 140 + (i * 7) % 20, 18, 3, '#2c2c1c');
  const n = o.leech || 0; for (let i = 0; i < n; i++) { const x = (i * 53 + 17) % W, fall = o.rain ? ((t * 40 + i * 37) % 150) : 0, y = 30 + (i * 29) % 60 + fall; R(c, x, y, 3, 7, '#2c1c1c'); R(c, x, y + 1, 1, 4, '#5c3c3c'); }
  if (o.red) { c.save(); c.globalAlpha = o.red; c.fillStyle = '#5c0c14'; c.fillRect(0, 0, W, H); c.restore(); }
}
// the lone house in the valley: thatched roof, porch, lamp; o.time; o.horse
function house(c, t, o = {}) {
  mountains(c, t, { time: o.time || 'dusk', mist: o.mist });
  R(c, 0, 120, W, 70, o.time === 'night' ? '#141a14' : '#2c3424');
  const hx = 70; R(c, hx, 74, 150, 54, o.time === 'night' ? '#2c241c' : '#5c4c3c'); PF(c, [hx - 16, 76, hx + 75, 30, hx + 166, 76], o.time === 'night' ? '#3c3424' : '#8c7c4c'); for (let i = 0; i < 6; i++) L(c, hx - 10 + i * 30, 74, hx + 40 + i * 14, 40, '#6c5c3c');
  R(c, hx + 10, 116, 130, 6, '#4c3c2c'); R(c, hx + 60, 88, 30, 28, o.lamp ? '#f0c878' : '#1c1410'); if (o.lamp) glow(c, hx + 75, 102, 40, 26, '#f0c878', 0.3);
  if (o.horse) horse(c, o.horseX || 250, 132, t, o.horseF);
}
function horse(c, x, y, t, f = 0, flip = false) { // a dapple-grey (蘆毛) horse: thick neck, big head, mane and tail
  c.save(); c.translate(x, y); if (flip) c.scale(-1, 1); const b = Math.round(Math.sin(t * 2) * 1), g0 = '#d8d8d0', g1 = '#a8a8a0', g2 = '#7c7c74';
  for (const [lx, bk] of [[-16, 0], [-10, 1], [12, 0], [18, 1]]) { R(c, lx, -16 + b, 4, 16 - (f && bk ? 2 : 0), bk ? g2 : g1); R(c, lx - 1, -2 - (f && bk ? 2 : 0), 6, 2, '#2c2420'); }
  E(c, 0, -24 + b, 24, 11, g1); E(c, 0, -26 + b, 23, 9, g0);
  for (const [dx, dy] of [[-12, -26], [-4, -30], [6, -24], [14, -28], [-16, -20], [2, -20]]) E(c, dx, dy + b, 2.5, 2, '#9c9c94');
  PF(c, [14, -32 + b, 26, -48 + b, 34, -46 + b, 28, -22 + b, 18, -18 + b], g0); PF(c, [14, -32 + b, 26, -48 + b, 22, -50 + b, 10, -34 + b], '#5c5c58');
  PF(c, [24, -50 + b, 40, -46 + b, 44, -38 + b, 38, -34 + b, 30, -38 + b], g0); E(c, 42, -38 + b, 3, 3, g1); R(c, 28, -54 + b, 2, 4, g1); P(c, 33, -46 + b, '#141414'); P(c, 43, -37 + b, '#4c4c48');
  PF(c, [-22, -28 + b, -30, -20 + b, -32, -6 + b, -26, -8 + b, -24, -20 + b], '#6c6c68');
  c.restore(); }
function riverNight(c, t) { R(c, 0, 0, W, H, '#0c1018'); glow(c, 250, 30, 40, 30, '#e8e4d0', 0.25); E(c, 250, 30, 9, 9, '#e8e4d0'); for (let i = 0; i < 5; i++) E(c, i * 80, 90 + (i % 2) * 6, 50, 26, '#1c2028'); VG(c, 0, 110, W, 80, ['#2c3c5c', '#1c2844']); for (let i = 0; i < 18; i++) { const x = ((i * 31 + t * 30) % 340) - 10, y = 114 + (i * 13) % 40; R(c, x, y, 10 + (i % 3) * 5, 1, '#c8d8f0'); } }
function bat(c, x, y, t) { const w = Math.sin(t * 14) * 6; PF(c, [x, y, x - 12, y - 4 - w, x - 6, y + 2], '#1c1c24'); PF(c, [x, y, x + 12, y - 4 - w, x + 6, y + 2], '#1c1c24'); E(c, x, y, 3, 4, '#2c2c34'); }
function monkey(c, x, y) { E(c, x, y, 7, 8, '#6c4c34'); E(c, x, y - 10, 5, 5, '#6c4c34'); E(c, x, y - 9, 3, 3, '#d8a888'); L(c, x + 6, y + 4, x + 12, y - 4, '#6c4c34', 2); }
function toad(c, x, y) { E(c, x, y, 9, 6, '#5c5c34'); E(c, x - 4, y - 4, 2, 2, '#c8c060'); E(c, x + 4, y - 4, 2, 2, '#c8c060'); }
function eyes(c, t, n, a = 1, g = false) { for (let i = 0; i < n; i++) { let x = (i * 71 + 13) % W, y = 60 + (i * 37) % 70; if (g && x > 54 && x < 236) y = 128 + (i * 13) % 22; const bl = Math.sin(t * 1.3 + i * 2) > 0.92; if (bl) continue; c.save(); c.globalAlpha = a * (0.6 + 0.4 * Math.sin(t + i)); R(c, x, y, 2, 2, '#e8d850'); R(c, x + 5, y, 2, 2, '#e8d850'); c.restore(); } }
function carp(c, x, y, t, sc = 1) { c.save(); c.translate(x, y); c.scale(sc, sc); x = 0; y = 0; const w = Math.sin(t * 4) * 2; E(c, x, y, 14, 5, '#c8a038'); E(c, x, y - 1, 12, 3, '#e8c858'); PF(c, [x - 14, y, x - 22, y - 5 + w, x - 22, y + 5 + w], '#c8a038'); P(c, x + 10, y - 1, '#141414'); c.restore(); }
function waterfall(c, t) { mountains(c, t, { time: 'noon' }); R(c, 200, 20, 40, 120, '#c8dcf0'); for (let i = 0; i < 8; i++) R(c, 204 + i * 4, ((t * 80 + i * 17) % 120) + 20, 2, 10, '#f8fcfc'); R(c, 0, 120, W, 70, '#3c5c3c'); E(c, 220, 140, 50, 10, '#e8f0f8'); E(c, 120, 128, 40, 14, '#6c6c64'); }
function inn(c, t, o = {}) { R(c, 0, 0, W, H, '#1c1610'); for (let x = 0; x < W; x += 40) R(c, x, 0, 3, 150, '#2c2218'); R(c, 0, 130, W, 60, '#5c4c34'); R(c, 220, 40, 70, 60, '#c8c0a8'); for (let i = 0; i < 3; i++) R(c, 220 + i * 23, 40, 2, 60, '#5c4c34'); if (o.snow) for (let i = 0; i < 16; i++) { const y = 40 + ((t * 10 + i * 13) % 58); P(c, 224 + (i * 17) % 62, y, '#f8f8f8'); } R(c, 40, 80, 4, 30, '#3c2c1c'); R(c, 34, 66, 16, 16, '#f0d898'); glow(c, 42, 74, 40, 30, '#f0d898', 0.25); }
function futon(c, x, y) { R(c, x, y, 80, 14, '#a8a8b8'); R(c, x, y, 80, 3, '#c8c8d8'); R(c, x + 2, y - 5, 18, 7, '#e8e4dc'); }
function trainCar(c, t) { R(c, 0, 0, W, H, '#5c4434'); R(c, 0, 0, W, 30, '#3c2c24'); for (let i = 0; i < 3; i++) { R(c, 30 + i * 100, 44, 70, 40, '#8cb0c8'); const sx = ((t * 80 + i * 90) % 360) - 20; R(c, 30 + i * 100, 70, 70, 14, '#5c7c4c'); R(c, sx, 60, 3, 24, '#3c3c34'); R(c, 28 + i * 100, 42, 74, 3, '#2c2018'); } R(c, 0, 108, W, 40, '#6c3c34'); R(c, 0, 108, W, 4, '#8c5c4c'); }
function teahouse(c, t) { mountains(c, t, { time: 'dawn' }); R(c, 0, 118, W, 72, '#8c7c5c'); R(c, 140, 70, 160, 50, '#6c5034'); PF(c, [130, 72, 220, 44, 310, 72], '#4c3c2c'); R(c, 150, 104, 120, 6, '#8c6c44'); R(c, 180, 80, 24, 12, '#c83c3c'); TX(c, '茶', 184, 77, '#f8f0e0', 16, null); }
function rainFx(c, t, n = 60) { c.save(); c.globalAlpha = 0.6; for (let i = 0; i < n; i++) { const x = (i * 37 + t * 60) % W, y = (i * 53 + t * 300) % 190; L(c, x, y, x - 3, y + 8, '#a8b8c8'); } c.restore(); }
function lightning(c, t, t0) { const k = t - t0; if (k > 0 && k < 0.25 && Math.floor(k * 20) % 2 === 0) { c.save(); c.globalAlpha = 0.6; c.fillStyle = '#f8f8ff'; c.fillRect(0, 0, W, H); c.restore(); } }
function flood(c, t) { R(c, 0, 0, W, H, '#2c2c34'); VG(c, 0, 60, W, 130, ['#4c4c3c', '#3c3424']); for (let i = 0; i < 20; i++) { const x = ((i * 41 - t * 50) % 360 + 360) % 360 - 20, y = 70 + (i * 19) % 90; R(c, x, y, 20, 2, '#6c6c54'); } for (const [rx, ry] of [[70, 92], [190, 100], [262, 88]]) { const sk = Math.min(8, t * 0.6); PF(c, [rx - 26, ry + sk, rx, ry - 16 + sk, rx + 26, ry + sk], '#4c3c2c'); R(c, rx - 22, ry + sk, 44, 3, '#3c2c1c'); } VG(c, 0, 100, W, 90, ['#4c4c3c', '#3c3424']); rainFx(c, t, 50); }

/* ---- portraits (48x48) ---- */
function shoFace(o = {}) { // the monk: shaven head, calm brows; o.young
  return SPR('shF' + (o.blink || 0) + (o.old ? 'o' : ''), 48, 48, c => {
    const sk = o.old ? '#dcbc9c' : '#e8c8a8', sk2 = o.old ? '#b89878' : '#c8a484'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#1c1c24'); PF(c, [16, 37, 24, 46, 32, 37], '#c8c0b0'); R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 20, 12, 15, sk2); E(c, 23.5, 19.5, 11.5, 14.5, sk); E(c, 24, 10, 10, 6, sk); E(c, 11.5, 21, 2, 3, sk2); E(c, 36.5, 21, 2, 3, sk2);
    L(c, 16, 15, 21, 15, '#5c4c3c'); L(c, 27, 15, 32, 15, '#5c4c3c');
    for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 19, x0 + 4, 19, '#2c2020'); continue; } R(c, x0, 18, 4, 3, '#141010'); P(c, x0 + 1, 18, '#f8f8f0'); }
    L(c, 24, 20, 23, 25, sk2); if (o.old) { L(c, 15, 27, 17, 29, sk2); L(c, 33, 27, 31, 29, sk2); } R(c, 21, 29, 6, 1, '#8c5c4c');
  });
}
function kusuriFace(o = {}) { // the Toyama medicine peddler: topknot, a sneer
  return SPR('kuF' + (o.blink || 0), 48, 48, c => {
    const sk = '#e0b890', sk2 = '#c09870'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#5c6c4c'); R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, 12, 14, sk2); E(c, 23.5, 21.5, 11.5, 13.5, sk); R(c, 13, 7, 22, 5, '#1c1814'); R(c, 16, 10, 16, 3, '#c8a888'); R(c, 21, 2, 6, 5, '#1c1814'); E(c, 11.5, 22, 2, 3, sk2); E(c, 36.5, 22, 2, 3, sk2);
    L(c, 15, 15, 21, 17, '#1c1814', 2); L(c, 27, 17, 33, 15, '#1c1814', 2);
    for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c2020'); continue; } R(c, x0, 19, 5, 2, '#f0e8dc'); R(c, x0 + 2, 19, 2, 2, '#141010'); }
    L(c, 24, 21, 23, 27, sk2); L(c, 20, 31, 28, 30, '#7c4c3c'); L(c, 28, 30, 30, 28, '#7c4c3c');
  });
}
function onnaFace(o = {}) { // the woman of the mountain house: pale, long black hair, calm eyes
  return SPR('onF' + (o.blink || 0), 48, 48, c => {
    const sk = '#f4e4d8', sk2 = '#d8c4b8'; R(c, 0, 0, 48, 48, 'rgba(0,0,0,0)'); PF(c, [8, 48, 6, 20, 14, 6, 34, 6, 42, 20, 40, 48], '#0c0c14'); PF(c, [6, 48, 10, 40, 38, 40, 42, 48], '#e8e4f0'); PF(c, [18, 40, 24, 46, 30, 40], '#a8a4c8'); R(c, 20, 32, 8, 8, sk2);
    E(c, 24, 23, 10, 13, sk2); E(c, 23.5, 22.5, 9.5, 12.5, sk); PF(c, [13, 22, 16, 9, 32, 9, 35, 22, 30, 12, 18, 12], '#0c0c14');
    for (const x0 of [17, 27]) { if (o.blink === 2) { L(c, x0, 21, x0 + 4, 21, '#2c2020'); continue; } L(c, x0, 19, x0 + 4, 19, '#0c0c14'); R(c, x0 + 1, 20, 3, 2, '#141018'); P(c, x0 + 1, 20, '#e8e8f0'); }
    L(c, 24, 22, 23.5, 26, sk2); R(c, 22, 30, 4, 1, '#c84c5c'); E(c, 18, 27, 2, 1, '#f0c8c8'); E(c, 30, 27, 2, 1, '#f0c8c8');
  });
}
function oyajiFace(o = {}) { // the old man: grey stubble, wrinkles, a crooked grin
  return SPR('oyF' + (o.blink || 0), 48, 48, c => {
    const sk = '#c89c74', sk2 = '#a87c58'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#6c5c3c'); R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, 12, 14, sk2); E(c, 23.5, 21.5, 11.5, 13.5, sk); R(c, 13, 8, 22, 4, '#a8a8a0'); E(c, 11.5, 22, 2, 3, sk2); E(c, 36.5, 22, 2, 3, sk2);
    L(c, 15, 15, 21, 16, '#c8c8c0', 2); L(c, 27, 16, 33, 15, '#c8c8c0', 2); L(c, 16, 12, 22, 12, sk2); L(c, 26, 12, 32, 12, sk2);
    for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 4, 20, '#2c2020'); continue; } R(c, x0, 19, 4, 2, '#141010'); L(c, x0, 22, x0 + 4, 22, sk2); }
    L(c, 24, 21, 23, 27, sk2); for (let i = 0; i < 10; i++) P(c, 16 + (i * 7) % 16, 30 + (i * 3) % 5, '#8c8c84'); L(c, 20, 31, 28, 30, '#5c3c2c');
  });
}
const PORTRAITS = { sho: p => withMouth('pmsh', shoFace({ blink: p.blink, old: true }), p, 24, 29), kusuri: p => withMouth('pmku', kusuriFace({ blink: p.blink }), p, 24, 30), onna: p => withMouth('pmon', onnaFace({ blink: p.blink }), p, 24, 30), oyaji: p => withMouth('pmoy', oyajiFace({ blink: p.blink }), p, 24, 30) };
