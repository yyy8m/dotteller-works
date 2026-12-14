/* ================= 文庫 #021 雪女: helpers, cast, places, props & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 4) % 4;

const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; }; // 0..1 through a line
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });

const blizz = (c, t, k = 1) => { snowfall(c, t, Math.round(90 * k), 3, 60 * k, 30 + 20 * k, '#f4f8ff'); if (k > 0.6) { c.save(); c.globalAlpha = 0.12 * k; R(c, 0, 0, W, H, '#e8f0f8'); c.restore(); } };

/* ---- cast (Musashi province; a ferry, a hut, a farmhouse) ---- */
const MOSAKU = { id: 'ms', robe: '#6c5c44', robe2: '#5c4c38', trim: '#a89878', sash: '#3c3024', skin: '#d8b490', skin2: '#b8946c', hair: '#c8c8c0', hat: 'bun', hatCol: '#a8a8a0', old: true };
const MINO = { id: 'mi', spk: 'minokichi', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#a8b0b8', sash: '#2c3440', skin: '#e4c09c', skin2: '#c4a07c', hair: '#1c1c24', hat: 'bun' };
const MINO_M = { id: 'mm', spk: 'minokichi', robe: '#8c7c4c', robe2: '#7c6c3c', trim: '#a89c6c', sash: '#4c4428', skin: '#e4c09c', skin2: '#c4a07c', hair: '#1c1c24', hat: 'bun' }; // under the straw raincoat
const YUKI = { id: 'yk', spk: 'yukionna', robe: '#f4f8ff', robe2: '#d8e4f4', trim: '#b8cce8', sash: '#c8d8f0', skin: '#f4f8ff', skin2: '#d0dcec', hair: '#0c0c14', female: true, long: true };
const OYUKI = { id: 'oy', spk: 'oyuki', robe: '#7c8ca8', robe2: '#6c7c98', trim: '#e8ecf4', sash: '#c84c5c', skin: '#f8eeec', skin2: '#dcd0d0', hair: '#0c0c14', female: true, long: true };
const HAHA = { id: 'hh', robe: '#6c4c4c', robe2: '#5c3c3c', trim: '#d8c8b8', sash: '#3c2c2c', skin: '#e4c4a4', skin2: '#c4a484', hair: '#b8b8b0', female: true, long: true, old: true };
const WATA = { id: 'wt', robe: '#5c5448', robe2: '#4c4438', trim: '#b8b0a0', sash: '#2c2c2c', skin: '#d8b48c', skin2: '#b8946c', hair: '#1c1c24', hat: 'bun' }; // the ferryman
const KID = (i) => ({ id: 'kd' + (i % 3), robe: ['#c86c6c', '#6c8cc8', '#c8a84c'][i % 3], robe2: ['#a85c5c', '#5c7cb8', '#a8903c'][i % 3], trim: '#f4ecdc', sash: '#3c3c44', skin: '#f8f0f0', skin2: '#dcd4d4', hair: '#0c0c14', hat: i % 2 ? 'bun' : null, female: i % 2 === 0, long: i % 2 === 0 });

/* ---- props ---- */
// a straw raincoat (mino) draped over a lying figure: x,y = centre
function minoCoat(c, x, y, w = 40) { E(c, x, y, w / 2, 7, '#8c7c4c'); for (let i = 0; i < w; i += 3) L(c, x - w / 2 + i, y - 5, x - w / 2 + i + 1, y + 6, i % 2 ? '#6c5c34' : '#a89c64'); }
// a lying person under a raincoat; o.face 'warm'|'ice'
function lying(c, x, y, st, o = {}) { R(c, x - 26, y + 4, 52, 3, '#3c2c1c'); minoCoat(c, x, y, 44); E(c, x - 26, y - 2, 6, 6, o.ice ? '#d8e4f0' : st.skin); R(c, x - 30, y - 8, 10, 4, st.hair); }
function andon(c, x, y, t, a = 1) { R(c, x - 2, y - 2, 4, 6, '#3c2c1c'); R(c, x - 8, y - 22, 16, 20, '#f4e4b0'); R(c, x - 8, y - 22, 16, 2, '#3c2c1c'); R(c, x - 8, y - 4, 16, 2, '#3c2c1c'); L(c, x, y - 22, x, y - 4, '#c8b080'); glow(c, x, y - 12, 70, 50, '#f8d888', (0.3 + 0.04 * Math.sin(t * 6)) * a); }
function boat(c, x, y, t) { const b = Math.sin(t * 1.6 + x) * 1.5; PF(c, [x - 30, y + b, x + 30, y + b, x + 22, y + 8 + b, x - 24, y + 8 + b], '#5c3c24'); L(c, x - 30, y + b, x + 30, y + b, '#8c6440'); }
// the white mist (a glittering haze)
function mist(c, x, y, t, k = 1, r = 30) { c.save(); for (let i = 0; i < 26; i++) { const u = fr(t * 0.3 + hash(i)), a = hash(i * 3) * TAU, d = r * hash(i * 7); c.globalAlpha = k * (0.7 - u * 0.5); R(c, x + Math.cos(a) * d + Math.sin(t + i) * 3, y + Math.sin(a) * d * 0.6 - u * 20, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#f4f8ff'); } c.globalAlpha = 0.25 * k; glow(c, x, y, r * 1.6, r, '#e8f0ff', 0.4); c.restore(); }
// the breath (a stream of white smoke from the lips)
function breathStream(c, x0, y0, x1, y1, t, k = 1) { c.save(); for (let i = 0; i < 18; i++) { const u = fr(t * 0.8 + i / 18); c.globalAlpha = k * 0.7 * (1 - u); E(c, lerp(x0, x1, u) + Math.sin(u * 9 + t) * 3, lerp(y0, y1, u) + Math.sin(u * 7) * 2, 2 + u * 4, 1.5 + u * 2, '#f4f8ff'); } c.restore(); }

/* ---- places ---- */
// a winter landscape: o.night, o.dusk, o.snow (falling amount 0..1), o.village (houses), o.forest
function winter(c, t, o = {}) {
  if (o.night) nightSky(c, t, 120); else VG(c, 0, 0, W, 120, o.dusk ? ['#3c4460', '#8c7c8c', '#d8a890'] : ['#9cb4cc', '#c4d4e0', '#e8ecf0']);
  PF(c, [0, 96, 70, 70, 140, 88, 220, 64, 320, 86, 320, 120, 0, 120], o.night ? '#1c2434' : '#8c9cb0'); PL(c, [0, 96, 70, 70, 140, 88, 220, 64, 320, 86], '#e8f0f8', 1);
  snowGround(c, 118);
  if (o.forest) for (let i = 0; i < 9; i++) bareTree(c, 12 + i * 38, 122 + (i % 2) * 4, 60 + (i * 13 % 20), i + 3, o.night ? '#1c1814' : '#4c3c2c');
  if (o.village) { house(c, 30, 124, 50, 24, { snow: true }); house(c, 230, 122, 56, 26, { snow: true, windows: o.night || o.dusk ? [[14, 10, true]] : [] }); }
  if (o.snow) blizz(c, t, o.snow);
  if (o.night) dim(c, 0.15);
}
// the big river and the ferry: o.boatFar (the boat left on the far bank), o.flood (high water)
function river(c, t, o = {}) {
  if (o.night) nightSky(c, t, 100); else VG(c, 0, 0, W, 100, o.dusk ? ['#3c4460', '#8c7c8c', '#c8a8a0'] : ['#9cb4cc', '#c4d4e0', '#e8ecf0']);
  R(c, 0, 76, W, 22, o.night ? '#e0e4ec' : '#e8f0f8'); for (let i = 0; i < 6; i++) bareTree(c, 20 + i * 56, 82, 30, i + 11, o.night ? '#2c2c34' : '#5c5c64'); // the far bank
  waveBand(c, 96, o.flood ? 3 : 1.5, 0.05, o.flood ? 3 : 1.2, t, o.night ? '#1c2c3c' : '#4c6c84', o.night ? '#3c5468' : '#a8c0d0', 0, W, 150);
  if (o.boatFar) boat(c, 230, 106, t);
  snowGround(c, 146); R(c, 0, 146, W, 2, '#c8d4e0');
  if (o.hut) { const x = o.hut; R(c, x - 26, 112, 52, 34, '#5c4c3c'); for (let k = 0; k < 5; k++) R(c, x - 26, 114 + k * 6, 52, 1, '#4c3c2c'); PF(c, [x - 32, 114, x, 94, x + 32, 114], '#3c3024'); PL(c, [x - 32, 114, x, 94, x + 32, 114], '#f4f8ff', 2); R(c, x - 8, 124, 16, 22, '#2c2018'); }
  if (o.snow) blizz(c, t, o.snow);
}
// inside the ferryman's hut: two mats, no fire, no window, the door. o.open 0..1 (the door forced open), o.snow (snow blowing in), o.light (snow-light through the door)
function hut(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c0a0c'); R(c, 40, 20, 240, 110, '#1c1814'); for (let k = 0; k < 9; k++) R(c, 40, 24 + k * 12, 240, 1, '#141010'); for (const x of [40, 140, 276]) R(c, x, 20, 4, 110, '#24201c');
  R(c, 40, 120, 240, 60, '#2c2818'); R(c, 40, 120, 240, 2, '#1c1810'); L(c, 160, 122, 160, 180, '#1c1810'); // the two mats
  const dx = 196, k = o.open || 0; R(c, dx, 40, 56, 82, '#0c0c10'); if (k > 0) { R(c, dx, 40, 56 * k, 82, o.night === false ? '#a8b4c8' : '#c8d4e8'); glow(c, dx + 28, 80, 90 * k, 70, '#e8f0ff', 0.25 * k); } R(c, dx + 56 * k, 40, 56, 82, '#3c3024'); L(c, dx + 56 * k + 28, 40, dx + 56 * k + 28, 122, '#2c2018');
  if (o.snow) { c.save(); c.globalAlpha = o.snow; for (let i = 0; i < 40; i++) { const u = fr(t * 0.9 + hash(i)), x = dx + 28 - u * 200 + Math.sin(t * 3 + i) * 6, y = 50 + hash(i * 3) * 80 + u * 30; R(c, x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#f4f8ff'); } c.restore(); }
  if (o.shake) { const s = Math.sin(t * 9) * 0.8; R(c, 0, 0, W, 2 + s, '#000'); }
}
// the farmhouse inside: the earthen floor, the raised wooden floor, the hearth, the smoke-hole in the roof above; o.lamp (an andon lamp), o.night, o.kids (sleeping children)
function farmhouse(c, t, o = {}) {
  R(c, 0, 0, W, H, '#140e0a'); R(c, 0, 0, W, 112, o.night ? '#24180e' : '#4c3828'); for (let k = 0; k < 7; k++) R(c, 0, 14 + k * 14, W, 1, o.night ? '#1c120a' : '#3c2c1c');
  PF(c, [0, 0, 160, -30, 320, 0, 320, 10, 0, 10], '#0c0806'); R(c, 150, 0, 20, 8, o.smoke ? '#3c4860' : '#060404'); L(c, 0, 10, W, 10, '#2c1c10', 3); // roof beam & smoke-hole
  for (const x of [34, 286]) R(c, x - 4, 10, 8, 102, '#2c1c10');
  if (!o.night) { R(c, 220, 30, 50, 40, '#c8b88c'); for (let k = 0; k < 3; k++) R(c, 220 + k * 17, 30, 1, 40, '#8c7c5c'); } // paper window (day)
  R(c, 0, 110, W, 80, '#5c4430'); for (let i = 0; i < 8; i++) R(c, 0, 114 + i * 9, W, 1, '#4c3824'); R(c, 0, 110, W, 3, '#2c1c10');
  R(c, 120, 128, 80, 18, '#2c2018'); R(c, 124, 132, 72, 10, '#1c140c'); if (!o.night || o.fire) for (let i = 0; i < 4; i++) flame(c, 140 + i * 12, 138, 1.4, t, i); // the sunken hearth
  if (o.kids) for (let i = 0; i < 5; i++) { const x = 30 + i * 22; R(c, x - 8, 124, 18, 20, '#c8c0b0'); R(c, x - 8, 124, 18, 4, '#a89c8c'); E(c, x + 1, 122, 4, 4, '#f8f0f0'); R(c, x - 3, 118, 8, 3, '#0c0c14'); }
  if (o.lamp) andon(c, o.lamp, 130, t);
  if (o.night) dim(c, 0.25);
}

/* ---- portraits (48x48) ---- */
// one face builder (from the Heian works); adds: hair 'kabuto' (a dark helmet shading the eyes), o.ghost (pale blue), o.closed (always-closed eyes: the blind player)
function heianFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || '') + (o.sutra ? 's' : '') + (o.ghost ? 'g' : ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : 12;
    if (o.hair === 'long') PF(c, [8, 48, 7, 22, 13, 7, 35, 7, 41, 22, 40, 48], hc);
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar) { PF(c, [16, 37, 24, 47, 32, 37], o.collar[0]); if (o.collar[1]) PF(c, [19, 37, 24, 43, 29, 37], o.collar[1]); }
    if (o.armor) { for (let k = 0; k < 4; k++) R(c, 2 + k * 2, 38 + k * 2.5, 44 - k * 4, 2, k % 2 ? o.armor : shadeCol(o.armor, 0.7)); R(c, 0, 37, 10, 11, o.armor); R(c, 38, 37, 10, 11, o.armor); for (let k = 0; k < 3; k++) { R(c, 0, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); R(c, 38, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); } }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.hair === 'eboshi') { R(c, 13, 8, 22, 5, '#2c2c30'); PF(c, [12, 11, 36, 11, 34, 3, 27, 0, 14, 2], '#141418'); L(c, 12, 11, 36, 11, '#3c3c44'); P(c, 20, 4, '#3c3c48'); }
    else if (o.hair === 'long') { PF(c, [12, 22, 15, 9, 33, 9, 36, 22, 31, 12, 17, 12], hc); E(c, 24, 9, 10, 3, hc); }
    else if (o.hair === 'bun') { R(c, 13, 8, 22, 5, hc); E(c, 24, 4, 5, 4, hc); R(c, 21, 7, 6, 1, '#5c5c64'); }
    else if (o.hair === 'shaved') { E(c, 24, 11, 11, 5, sk); E(c, 24, 10, 9, 3, DA(sk2, 0.5)); E(c, 19, 10, 3, 1.5, '#f8e4cc'); }
    E(c, 11.5 - (o.wide ? 1 : 0), 22, 2, 3, sk2); E(c, 36.5 + (o.wide ? 1 : 0), 22, 2, 3, sk2);
    const by = o.hair === 'long' ? 16 : 15;
    if (o.brow === 'sharp') { L(c, 15, by, 21, by + 2, '#2c2420', 2); L(c, 27, by + 2, 33, by, '#2c2420', 2); }
    else if (o.brow === 'grey') { L(c, 15, by, 21, by, '#a8a8a0', 2); L(c, 27, by, 33, by, '#a8a8a0', 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 1, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 33, by + 1, '#3c3030'); }
    else { L(c, 16, by, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 32, by, '#3c3030'); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.closed) { ER(c, x0 + 2.5, ey, 3, 1.6, '#2c2020', Math.PI * 0.1, Math.PI * 0.9); continue; }
      if (o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.eye === 'sharp') { R(c, x0, ey, 5, 2, '#f0e8dc'); R(c, x0 + 2, ey, 2, 2, '#141010'); L(c, x0, ey - 1, x0 + 4, ey - 1, '#2c2020'); }
      else if (o.eye === 'small') { R(c, x0 + 1, ey, 3, 2, '#141010'); L(c, x0, ey + 2, x0 + 4, ey + 2, sk2); }
      else { L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0'); }
    }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); L(c, 18, 11, 30, 11, sk2); }
    if (o.mous) { L(c, 19, 28, 23, 27, '#1c1c24'); L(c, 25, 27, 29, 28, '#1c1c24'); }
    R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
    if (o.cheek) { E(c, 18, 27, 2, 1, o.cheek); E(c, 30, 27, 2, 1, o.cheek); }
    if (o.hair === 'kabuto') { // a heavy helmet: bowl, brim, neck guard, the horns; the face below is in shadow
      c.save(); c.globalAlpha = 0.55; R(c, 10, 12, 28, 12, '#06080c'); c.restore();
      E(c, 24, 10, 15, 9, '#1c1c24'); R(c, 7, 11, 34, 4, '#2c2c38'); for (let k = 0; k < 5; k++) L(c, 14 + k * 5, 2 + Math.abs(2 - k), 14 + k * 5, 11, '#34344a');
      PF(c, [4, 14, 10, 14, 8, 30, 2, 28], '#24283c'); PF(c, [44, 14, 38, 14, 40, 30, 46, 28], '#24283c'); for (let k = 0; k < 3; k++) { L(c, 3, 18 + k * 4, 9, 18 + k * 4, '#5c6488'); L(c, 39, 18 + k * 4, 45, 18 + k * 4, '#5c6488'); }
      PF(c, [18, 3, 12, -4, 15, 3], '#c8a048'); PF(c, [30, 3, 36, -4, 33, 3], '#c8a048'); R(c, 22, 2, 4, 3, '#c8a048');
      for (const x0 of [16, 27]) { R(c, x0 + 1, ey, 3, 1, '#a8c8f8'); }
    }
    if (o.sutra) { c.save(); c.beginPath(); c.ellipse(23.5, 21.5, fw - 0.5, 13.5, 0, 0, TAU); c.rect(19, 31, 10, 7); c.clip(); for (let r = 0; r < 9; r++) for (let k = 0; k < 7; k++) { const xx = 13 + k * 3.4 + (r % 2) * 1.5, yy = 9 + r * 3.2; if (Math.abs(yy - (by + 4)) < 1.5 && (Math.abs(xx - 18.5) < 3 || Math.abs(xx - 29.5) < 3)) continue; R(c, Math.round(xx), Math.round(yy), 2, 1, '#1c1418'); } c.restore(); c.save(); c.beginPath(); c.rect(2, 37, 44, 11); c.clip(); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) R(c, 4 + k * 3.5 + (r % 2), 39 + r * 3, 2, 1, '#1c1418'); c.restore(); E(c, 11.5, 22, 2, 3, '#f4dcbc'); E(c, 36.5, 22, 2, 3, '#f4dcbc'); }
    if (o.ghost) { c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.3; R(c, 0, 0, 48, 48, '#5c8cd8'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  });
}
const minoFace = (o = {}) => heianFace('miF', Object.assign({ sk: '#e4c09c', sk2: '#c4a07c', cloth: '#4c5c6c', collar: ['#a8b0b8'], hair: 'bun', brow: 'gentle', eye: 'gentle' }, o));
const minoFaceW = (o = {}) => heianFace('miW', Object.assign({ sk: '#e4c09c', sk2: '#c4a07c', cloth: '#4c5c6c', collar: ['#a8b0b8'], hair: 'bun', brow: 'worry', eye: 'gentle' }, o));
const minoFaceOld = (o = {}) => heianFace('miO', Object.assign({ sk: '#dcb894', sk2: '#bc9874', cloth: '#5c5444', collar: ['#a89c84'], hair: 'bun', brow: 'gentle', eye: 'gentle', wrinkles: true }, o));
const mosakuFace = (o = {}) => heianFace('moF', Object.assign({ sk: '#d8b490', sk2: '#b8946c', cloth: '#6c5c44', collar: ['#a89878'], hair: 'bun', hairCol: '#a8a8a0', brow: 'grey', eye: 'small', wrinkles: true }, o));
const yukiFace = (o = {}) => heianFace('ykF', Object.assign({ sk: '#f4f8ff', sk2: '#c8d4e8', cloth: '#f4f8ff', collar: ['#b8cce8', '#e8f0ff'], hair: 'long', hairCol: '#0c0c14', brow: 'gentle', eye: 'sharp', lip: '#8ca8d8' }, o));
const oyukiFace = (o = {}) => heianFace('oyF', Object.assign({ sk: '#f8eeec', sk2: '#dcd0d0', cloth: '#7c8ca8', collar: ['#e8ecf4', '#c84c5c'], hair: 'long', hairCol: '#0c0c14', brow: 'gentle', eye: 'gentle', lip: '#c86c74', cheek: '#f4d0d0' }, o));
const PORTRAITS = {
  minokichi: p => withMouth('pmmi', minoFace({ blink: p.blink }), p, 24, 30),
  yukionna: p => withMouth('pmyk', yukiFace({ blink: p.blink }), p, 24, 30),
  oyuki: p => withMouth('pmoy', oyukiFace({ blink: p.blink }), p, 24, 30),
};

function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
