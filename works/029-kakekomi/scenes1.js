/* ================= 文庫 #029 駈込み訴え: helpers, places, props, cast & portraits ================= */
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
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; };
const step = t => Math.floor(t * 5) % 4;

/* ---- cast ---- */
const OTOKO = { id: 'ot', robe: '#5c3c2c', robe2: '#4c3024', trim: '#8c6c48', sash: '#2c1c14', skin: '#d8b090', skin2: '#b89070', hair: '#1c1410', hat: 'zukin', hatCol: '#8c6c4c' };
const ANO = { id: 'an', robe: '#ece8dc', robe2: '#ccc8bc', trim: '#a8443c', sash: '#a8443c', skin: '#e0bc98', skin2: '#c09c78', hair: '#4c3020' };
const DISC = [['#3c5c4c', '#c8b898'], ['#5c4c6c', '#d8c8a8'], ['#6c5c3c', '#c8c0a8'], ['#3c4c6c', '#e0d8c0'], ['#6c3c3c', '#c8b8a0'], ['#4c4c3c', '#d0c8b0']]
  .map(([r, h], i) => ({ id: 'd' + i, robe: r, robe2: shadeCol(r, 0.8), trim: '#a89878', sash: '#2c241c', skin: i % 2 ? '#d8b494' : '#c8a080', skin2: '#a88464', hair: '#2c1c14', hat: i % 3 === 0 ? 'zukin' : null, hatCol: h }));
const PETER = Object.assign({}, DISC[2], { id: 'pe', old: true });
const MARY = { id: 'my', robe: '#3c4c7c', robe2: '#2c3c6c', trim: '#c8c0a8', sash: '#c8c0a8', skin: '#ecc8a8', skin2: '#ccA888', hair: '#2c1c14', hat: 'zukin', hatCol: '#6c7cac' };
const OFFI = { id: 'of', robe: '#6c1c1c', robe2: '#5c1414', trim: '#c8a048', sash: '#c8a048', skin: '#dcb898', skin2: '#bc9878', hair: '#1c1410' };
const PRIEST = { id: 'pr', robe: '#2c2c4c', robe2: '#1c1c3c', trim: '#c8a048', sash: '#c8a048', skin: '#d8b494', skin2: '#b89474', hair: '#6c6c6c', hat: 'zukin', hatCol: '#e8e4dc' };
const FATHER = { id: 'fa', robe: '#7c6c54', robe2: '#6c5c44', trim: '#a89878', sash: '#3c3024', skin: '#d0a888', skin2: '#b08868', hair: '#c8c4bc', old: true };
const MOTHER = { id: 'mo', robe: '#6c5c6c', robe2: '#5c4c5c', trim: '#b8a8b0', sash: '#3c3034', skin: '#d8b498', skin2: '#b89478', hair: '#c8c4bc', hat: 'zukin', hatCol: '#a89c98' };

/* the two faces (48x48, chest up): the man — dark headcloth, short beard, hard eyes; that man — long hair, beard, calm eyes */
function otokoFace(o = {}) {
  return SPR('otF' + (o.blink ? 1 : 0) + (o.grim ? 'g' : '') + (o.tear ? 't' : ''), 48, 48, c => {
    const sk = '#d8b090', sk2 = '#b89070', hair = '#1c1410', cl = '#8c6c4c', cl2 = '#6c5038';
    PF(c, [0, 48, 4, 38, 14, 34, 34, 34, 44, 38, 48, 48], '#5c3c2c'); PF(c, [16, 34, 24, 44, 32, 34], '#4c3024'); L(c, 16, 34, 24, 44, '#8c6c48'); L(c, 32, 34, 24, 44, '#8c6c48');
    R(c, 19, 29, 10, 7, sk2); E(c, 24, 21, 10.5, 12.5, sk2); E(c, 23.5, 20.5, 10, 12, sk);
    PF(c, [12, 22, 12, 10, 18, 5, 30, 5, 36, 10, 36, 22, 34, 14, 14, 14], cl); PF(c, [10, 22, 12, 22, 12, 40, 8, 40], cl2); PF(c, [38, 22, 36, 22, 36, 40, 40, 40], cl2); R(c, 13, 13, 22, 2, cl2);
    PF(c, [15, 24, 17, 30, 21, 34, 27, 34, 31, 30, 33, 24, 30, 28, 18, 28], hair);
    L(c, 16, 16, 22, 17, hair); L(c, 26, 17, 32, 16, hair); if (o.grim) { L(c, 17, 15, 22, 16, hair); L(c, 26, 16, 31, 15, hair); }
    for (const x0 of [18, 26]) { if (o.blink) R(c, x0, 20, 4, 1, '#3c2c24'); else { R(c, x0, 19, 4, 2, '#f0e8dc'); R(c, x0 + 1, 19, 2, 2, '#1c140c'); } }
    if (o.tear) R(c, 27, 22, 1, 4, '#a8d0f0');
    L(c, 24, 20, 23, 25, sk2); R(c, 22, 25, 3, 1, sk2); R(c, 21, 30, 6, 1, '#6c3c30');
  });
}
function anohitoFace(o = {}) {
  return SPR('anF' + (o.blink ? 1 : 0) + (o.sad ? 's' : ''), 48, 48, c => {
    const sk = '#e0bc98', sk2 = '#c09c78', hair = '#4c3020', h2 = '#3c2414';
    PF(c, [0, 48, 4, 38, 14, 34, 34, 34, 44, 38, 48, 48], '#ece8dc'); PF(c, [0, 48, 4, 38, 8, 37, 6, 48], '#a8443c'); L(c, 18, 34, 24, 40, '#ccc8bc'); L(c, 30, 34, 24, 40, '#ccc8bc');
    PF(c, [11, 20, 12, 8, 18, 3, 30, 3, 36, 8, 37, 20, 38, 38, 32, 36, 16, 36, 10, 38], hair);
    R(c, 19, 29, 10, 7, sk2); E(c, 24, 21, 10, 12.5, sk2); E(c, 23.5, 20.5, 9.5, 12, sk);
    PF(c, [14, 16, 16, 8, 24, 6, 32, 8, 34, 16, 30, 11, 24, 10, 18, 11], hair); L(c, 24, 7, 24, 11, h2);
    PF(c, [15, 24, 16, 31, 20, 36, 28, 36, 32, 31, 33, 24, 30, 28, 18, 28], hair);
    L(c, 17, 16, 22, 16, h2); L(c, 26, 16, 31, 16, h2);
    for (const x0 of [18, 26]) { if (o.blink || o.sad) R(c, x0, 20, 4, 1, '#3c2c24'); else { R(c, x0, 19, 4, 2, '#f4ece0'); R(c, x0 + 1, 19, 2, 2, '#3c2414'); } }
    L(c, 24, 20, 23, 25, sk2); R(c, 22, 25, 3, 1, sk2); R(c, 21, 30, 6, 1, '#8c4c3c');
  });
}
const SPEAKERS_EXTRA = { otoko: { name: '男', bg: ['#140c08', '#4c3020'] }, anohito: { name: 'あの人', bg: ['#1c1810', '#6c5c3c'] } };
const PORTRAITS = { otoko: p => withMouth('pmot', otokoFace({ blink: p.blink }), p, 24, 30), anohito: p => withMouth('pman', anohitoFace({ blink: p.blink }), p, 24, 30) };
// a close-up of a face, big, in the middle of the scene (for the man's outbursts)
function bigFace(c, t, face, x = 160, y = 96, s = 2.4) { const br = Math.round(Math.sin(t * 2) * 0.6); blit(c, face, x, y + 14 + br, 24, 24, { s }); }

/* ---- places ---- */
function nightSky(c, t, o = {}) { VG(c, 0, 0, W, 150, o.col || ['#02030c', '#0c1028', '#1c1c34']); for (let i = 0; i < 40; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); if (tw > 0.3) P(c, hash(i) * W, hash(i + 9) * 110, i % 5 ? '#8c8ca8' : '#e8e8f8'); } if (o.moon) { E(c, o.moon[0], o.moon[1], 12, 12, '#f0ecd8'); glow(c, o.moon[0], o.moon[1], 40, 40, '#f0ecd8', 0.12); } }
function torch(c, x, y, t) { R(c, x - 1, y, 3, 18, '#3c2c1c'); const f = 0.8 + 0.2 * Math.sin(t * 13 + x); PF(c, [x - 4, y + 1, x, y - 10 * f, x + 4, y + 1], '#f8a030'); PF(c, [x - 2, y + 1, x, y - 5 * f, x + 2, y + 1], '#f8e080'); glow(c, x, y - 2, 40, 30, '#f8a030', 0.18); }
// the governor's office at night: stone gate with torches (o.inside: the hall, an official seated high, the man kneeling below)
function office(c, t, o = {}) {
  if (!o.inside) { nightSky(c, t, {}); R(c, 0, 50, W, 104, '#3c3430'); for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) R(c, i * 28 + (r % 2) * 14, 52 + r * 15, 26, 13, r % 2 ? '#4c443c' : '#463e36');
    R(c, 110, 60, 100, 94, '#0c0806'); PF(c, [104, 62, 160, 34, 216, 62], '#5c544c'); R(c, 104, 60, 112, 4, '#6c645c'); torch(c, 96, 76, t); torch(c, 224, 76, t);
    R(c, 0, 152, W, 88, '#2c2420'); return; }
  VG(c, 0, 0, W, 150, ['#1c140c', '#2c2014', '#3c2c1c']); for (const x of [30, 110, 210, 290]) { R(c, x - 8, 20, 16, 132, '#5c4c3c'); R(c, x - 10, 18, 20, 6, '#6c5c4c'); R(c, x - 10, 146, 20, 6, '#6c5c4c'); }
  torch(c, 70, 64, t); torch(c, 250, 64, t); R(c, 0, 150, W, 90, '#4c3c2c'); for (let x = 0; x < W; x += 32) R(c, x, 150, 1, 90, '#3c2c20');
  R(c, 196, 104, 90, 46, '#6c5440'); R(c, 196, 104, 90, 4, '#8c7458'); sit(c, OFFI, 240, 106, { f: -1, flip: true, s: 1.1 });
}
function seaside(c, t, o = {}) {
  VG(c, 0, 0, W, 100, ['#8cb8e0', '#b8d4ec', '#e8ecf0']); R(c, 0, 92, W, 40, '#4c88b8'); for (let i = 0; i < 14; i++) { const x = (hash(i) * W + t * 6) % W; R(c, x, 98 + (i % 4) * 8, 12, 1, '#a8d0f0'); }
  R(c, 0, 130, W, 110, '#e0d0a8'); R(c, 0, 128, W, 4, '#f0ecd8'); for (let i = 0; i < 30; i++) P(c, hash(i + 2) * W, 136 + hash(i + 5) * 100, '#c8b890');
}
function village(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#a8c8e8', '#d8e4ec', '#f0ecdc']); PF(c, [0, 110, 80, 80, 170, 96, 260, 74, 320, 100, 320, 130, 0, 130], '#a8b88c');
  R(c, 0, 128, W, 112, '#c8b07c'); R(c, 40, 90, 60, 40, '#d8c8a8'); R(c, 36, 86, 68, 6, '#a89878'); R(c, 62, 106, 14, 24, '#5c4c3c'); R(c, 46, 98, 10, 8, '#3c3024');
  for (let i = 0; i < 9; i++) { const x = 130 + (i % 5) * 38 + (i > 4 ? 18 : 0), y = i > 4 ? 136 : 118; R(c, x - 1, y - 10, 3, 14, '#5c3c2c'); for (let k = 0; k < 9; k++) { const a = hash(i * 9 + k) * 6.28, r = 4 + hash(k + i) * 8; E(c, x + Math.cos(a) * r, y - 16 + Math.sin(a) * r * 0.6, 4, 3, k % 3 ? '#f4b8c8' : '#f8d8e0'); } }
  for (let i = 0; i < 10; i++) { const u = (t * 0.08 + i / 10) % 1; P(c, 120 + hash(i) * 200 + u * 30, 80 + u * 80, '#f8c8d8'); }
}
// a room with a low table and an oil lamp; o.upper: the dim upper room of the old inn (the supper)
function room(c, t, o = {}) {
  const wall = o.upper ? ['#1c140c', '#2c2014'] : ['#3c3024', '#4c3c2c']; VG(c, 0, 0, W, 150, wall); for (let x = 0; x < W; x += 40) R(c, x, 0, 2, 150, o.upper ? '#140c08' : '#342818');
  if (o.upper) { R(c, 240, 30, 30, 40, '#0c0c1c'); R(c, 254, 30, 2, 40, '#2c2014'); for (let i = 0; i < 6; i++) P(c, 244 + hash(i) * 22, 34 + hash(i + 3) * 30, '#c8c8e0'); }
  R(c, 0, 150, W, 90, o.upper ? '#2c2014' : '#5c4834'); R(c, 40, 140, 240, 10, '#6c5038'); R(c, 40, 138, 240, 3, '#8c6c4c');
  const lx = 160, ly = 130; E(c, lx, ly, 8, 3, '#a8803c'); PF(c, [lx + 6, ly - 1, lx + 12, ly - 3, lx + 8, ly + 1], '#a8803c'); const f = 0.85 + 0.15 * Math.sin(t * 11); PF(c, [lx + 10, ly - 3, lx + 12, ly - 10 * f, lx + 14, ly - 3], '#f8c048'); glow(c, lx + 12, ly - 6, 110, 70, '#f8c060', o.upper ? 0.2 : 0.14);
}
function road(c, t, o = {}) {
  VG(c, 0, 0, W, 110, ['#7ca8d8', '#c8d8e8', '#f0e8d0']); R(c, 180, 50, 140, 60, '#c8b088'); for (let i = 0; i < 7; i++) R(c, 184 + i * 20, 42, 12, 10, '#c8b088'); R(c, 230, 76, 30, 34, '#5c4c3c');
  for (const x of [40, 120]) { R(c, x - 2, 60, 4, 50, '#7c5c3c'); for (let k = 0; k < 6; k++) { const a = -2.6 + k * 0.45; L(c, x, 60, x + Math.cos(a) * 24, 60 + Math.sin(a) * 14 + 8, '#4c7c3c', 2); } }
  R(c, 0, 110, W, 130, '#c8a878'); PF(c, [120, 240, 150, 110, 190, 110, 260, 240], '#d8bc8c');
  if (o.cloth) for (let i = 0; i < 8; i++) R(c, 136 + i * 6 - i * 2, 150 + i * 10, 40 + i * 8, 6, ['#c83c3c', '#3c6cc8', '#e8c848', '#4c9c5c'][i % 4]);
}
function temple(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#d8c8a0', '#e8dcc0', '#f0e8d4']); for (let i = 0; i < 6; i++) { const x = 20 + i * 56; R(c, x, 20, 16, 130, '#f0e8d0'); R(c, x + 2, 20, 2, 130, '#c8bc9c'); R(c, x - 4, 16, 24, 6, '#d8ccac'); }
  R(c, 0, 10, W, 8, '#c8b890'); R(c, 0, 150, W, 90, '#b8a888'); for (let x = 0; x < W; x += 40) R(c, x, 150, 1, 90, '#a89878');
}
function table(c, x, y, o = {}) { if (o.over) { c.save(); c.translate(x, y); c.rotate(o.over); R(c, -22, -4, 44, 5, '#7c5c3c'); R(c, -18, 1, 4, 12, '#5c4028'); R(c, 14, 1, 4, 12, '#5c4028'); c.restore(); return; } R(c, x - 22, y - 12, 44, 5, '#7c5c3c'); R(c, x - 18, y - 7, 4, 12, '#5c4028'); R(c, x + 14, y - 7, 4, 12, '#5c4028'); }
function coins(c, x, y, n, t, o = {}) { for (let i = 0; i < n; i++) { const cx = x + (hash(i) - 0.5) * (o.spread || 30), cy = y - (o.fly ? (hash(i + 4) * 30) * (o.fly) : 0) + (hash(i + 7) - 0.5) * 6; E(c, cx, cy, 3, 2, '#d8d8e0'); P(c, cx - 1, cy - 1, '#f8f8ff'); } }
function bag(c, x, y) { E(c, x, y, 10, 9, '#8c6c3c'); R(c, x - 3, y - 12, 6, 4, '#6c4c28'); L(c, x - 6, y - 10, x + 6, y - 10, '#3c2c18'); }
function loaves(c, x, y) { for (let i = 0; i < 5; i++) { E(c, x + i * 14, y, 6, 4, '#c8904c'); R(c, x + i * 14 - 3, y - 2, 6, 1, '#e8b870'); } for (let i = 0; i < 2; i++) { const fx = x + 18 + i * 26, fy = y + 14; E(c, fx, fy, 8, 3, '#8ca0b0'); PF(c, [fx + 7, fy, fx + 12, fy - 3, fx + 12, fy + 3], '#8ca0b0'); P(c, fx - 5, fy - 1, '#141414'); } }
function oilJar(c, x, y, o = {}) { c.save(); c.translate(x, y); c.rotate(o.tilt || 0); E(c, 0, 0, 8, 10, '#e8e0f0'); R(c, -3, -14, 6, 5, '#d8d0e0'); R(c, -4, -15, 8, 2, '#c8a048'); c.restore(); if (o.pour) { for (let i = 0; i < 6; i++) R(c, x + 8, y - 8 + i * 4, 1, 3, '#f8e8a0'); glow(c, x + 8, y + 10, 16, 8, '#f8e8a0', 0.3); } }
function basin(c, x, y) { E(c, x, y, 16, 5, '#8c6c4c'); E(c, x, y - 1, 13, 3, '#6c9cc8'); R(c, x - 16, y, 32, 4, '#6c4c34'); }
function olive(c, x, y, s = 1, col = '#1c2c1c') { R(c, x - 2 * s, y - 20 * s, 4 * s, 20 * s, '#2c241c'); for (let k = 0; k < 7; k++) E(c, x + (hash(k + x) - 0.5) * 30 * s, y - 24 * s - hash(k * 3 + x) * 14 * s, 10 * s, 6 * s, col); }
function garden(c, t, o = {}) { nightSky(c, t, { moon: [260, 30], col: ['#02040c', '#0c1424', '#1c2434'] }); PF(c, [0, 120, 90, 96, 200, 110, 320, 92, 320, 160, 0, 160], '#0c1410'); for (const [x, y, s] of [[40, 140, 1.4], [120, 126, 1], [250, 132, 1.2], [300, 150, 1.6]]) olive(c, x, y, s); R(c, 0, 150, W, 90, '#0c140c');
  if (o.brook) { PF(c, [0, 168, 120, 160, 320, 172, 320, 180, 120, 168, 0, 176], '#2c3c5c'); } }
function scroll(c, t, x, y, o = {}) { R(c, x - 50, y - 30, 100, 60, '#ece0c0'); R(c, x - 56, y - 34, 6, 68, '#8c6c48'); R(c, x + 50, y - 34, 6, 68, '#8c6c48'); for (let k = 0; k < 6; k++) R(c, x - 40, y - 22 + k * 8, 80 - (k % 3) * 14, 2, '#5c4c3c'); }
// the name, written large (the reveal)
function nameReveal(c, t, t0) { const k = eOut(sg(t, t0, t0 + 1.6)); bgF(c, '#06040a', t); if (k <= 0) return; c.save(); c.globalAlpha = k; const s1 = textSpr('イスカリオテの', 16, '#c8b8a0'), s2 = textSpr('ユダ', 32, '#f8e8c0'); c.drawImage(s1, 160 - s1.width / 2, 70); c.drawImage(s2, 160 - s2.width / 2, 94); glow(c, 160, 110, 60, 30, '#c84020', 0.25 * k); c.restore(); coins(c, 160, 140, 30, t, { spread: 160 }); }
