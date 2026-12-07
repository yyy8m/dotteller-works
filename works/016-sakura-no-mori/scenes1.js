/* ================= 文庫 #016 桜の森の満開の下: helpers, cast, places, props & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 4) % 4;
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.08); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }

/* ---- cast ---- */
const BANDIT = { id: 'bd', spk: 'bandit', robe: '#5c4c34', robe2: '#4c3c28', trim: '#8c7c5c', sash: '#2c2418', skin: '#c8946c', skin2: '#a0704c', hair: '#141410', beard: false };
const ONNA = { id: 'on', spk: 'onna', robe: '#e8e0f0', robe2: '#c8bce0', trim: '#c84c6c', sash: '#7c3c6c', skin: '#fcf0ec', skin2: '#e0ccc8', hair: '#08080c', female: true, long: true };
const ONNA_M = { id: 'om', spk: 'onna', robe: '#c84c6c', robe2: '#a83c5c', trim: '#f8e0e8', sash: '#e8c858', skin: '#fcf0ec', skin2: '#e0ccc8', hair: '#08080c', female: true, long: true }; // in the capital, richly dressed
const HUSBAND = { id: 'hb', robe: '#5c7c9c', robe2: '#4c6c8c', trim: '#c8d8e8', sash: '#2c3c5c', skin: '#e8ccb0', skin2: '#c8ac90', hair: '#1c1c24', hat: 'eboshi' };
const WIFE = i => ({ id: 'w' + i, robe: ['#7c6c54', '#6c6458', '#5c5c4c', '#7c6458', '#6c5c48', '#5c544c', '#746c5c'][i], robe2: '#4c4438', trim: '#9c8c74', sash: '#3c3428', skin: '#d0a888', skin2: '#b08c6c', hair: '#2c2820', female: true });
const MAID = { id: 'md', robe: '#6c6c5c', robe2: '#5c5c4c', trim: '#a8a894', sash: '#3c3c30', skin: '#c8a080', skin2: '#a88060', hair: '#3c3428', female: true }; // the woman with the bad leg
const TRAV = i => ({ id: 'tv' + i, robe: ['#7c8c6c', '#8c7c5c'][i], robe2: '#5c5c48', trim: '#c8c0a8', sash: '#3c3428', skin: '#e0bc98', skin2: '#c09c7c', hair: '#1c1c24', hat: 'cap', hatCol: '#c8b078' });
const TOWN = i => ({ id: 'tw' + i, robe: ['#8c6c4c', '#5c6c8c', '#7c5c6c', '#6c7c5c'][i % 4], robe2: '#4c4438', trim: '#c8c0a8', sash: '#2c2c24', skin: '#e0bc98', skin2: '#c09c7c', hair: '#1c1c24', hat: i % 2 ? 'eboshi' : null });

// a crude sword
function katana(c, x, y, a, red) { c.save(); c.translate(x, y); c.rotate(a); R(c, 0, -1, 26, 2, red ? '#8c1c1c' : '#d8dce4'); R(c, -6, -1, 6, 2, '#2c2018'); R(c, -1, -3, 2, 6, '#5c4c34'); c.restore(); }

/* ---- places ---- */
// the forest of cherry trees in full bloom; o.cold 0..1 (the chill, blue), o.wind 0..1 (petals blown sideways), o.n trunks, o.dusk
function sakura(c, t, o = {}) {
  const cold = o.cold || 0, wind = o.wind || 0;
  VG(c, 0, 0, W, 142, o.night ? ['#0c0c1c', '#1c1c34', '#2c2c44'] : ['#c8d8ec', '#e8e0ec', '#f4ecf0']);
  const trunk = '#3c2c2c', bloom = ['#f8d8e4', '#f0c0d0', '#e8a8bc'];
  for (let i = 0; i < 9; i++) { const x = i * 40 - 8 + (i % 2) * 8; R(c, x, 60, 7 + (i % 3) * 2, 90, trunk); L(c, x + 3, 96, x - 14, 70, trunk, 3); L(c, x + 4, 88, x + 22, 64, trunk, 3); }
  R(c, 0, 0, W, 40, bloom[1]); for (let i = 0; i < 44; i++) E(c, (i * 37) % 350 - 15, 20 + (i * 23) % 70, 24 + (i % 3) * 7, 14 + (i % 2) * 6, bloom[i % 3]);
  for (let i = 0; i < 18; i++) E(c, (i * 61 + 20) % 340 - 10, 84 + (i * 11) % 14, 16 + (i % 3) * 4, 7, bloom[(i + 1) % 3]);
  for (let i = 0; i < 70; i++) P(c, (i * 53) % W, 30 + (i * 29) % 70, '#fcf0f4'); for (let i = 0; i < 40; i++) P(c, (i * 41 + 7) % W, 36 + (i * 17) % 60, '#c88ca4');
  R(c, 0, 140, W, 50, '#e8c8d4'); for (let i = 0; i < 50; i++) R(c, (i * 31) % W, 142 + (i * 17) % 46, 2, 1, i % 2 ? '#f8e0e8' : '#d8b0c0');
  const n = o.petals == null ? 40 : o.petals; for (let i = 0; i < n; i++) { const sp = 18 + (i % 5) * 4, x = ((i * 47 + t * (8 + wind * 90)) % 360) - 20, y = ((i * 29 + t * sp) % 200) - 10; R(c, x + Math.sin(t * 2 + i) * 3, y, 2, 1, i % 3 ? '#f8d8e4' : '#fcecf0'); }
  if (cold > 0) { c.save(); c.globalAlpha = 0.45 * cold; c.fillStyle = '#1c2c5c'; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.night) dim(c, 0.35);
}
// mountains; o.time 'day' | 'dusk' | 'night' | 'dawn'
function mountains(c, t, o = {}) {
  const tm = o.time || 'day';
  const sky = { dawn: ['#8cb0d0', '#e8d0b0', '#f8e8c8'], day: ['#5c9cdc', '#9cc8ec', '#d8ecf4'], dusk: ['#2c2c54', '#8c4c5c', '#e88c5c'], night: ['#0c0c1c', '#141c34', '#24304c'] }[tm];
  VG(c, 0, 0, W, 116, sky);
  if (tm === 'night') { for (let i = 0; i < 30; i++) P(c, (i * 71) % W, (i * 37) % 90, '#c8c8d8'); }
  const L1 = { dawn: '#7c8cac', day: '#6c8cac', dusk: '#4c3c5c', night: '#1c2434' }[tm], L2 = { dawn: '#4c6c5c', day: '#3c6c4c', dusk: '#2c2c3c', night: '#141c24' }[tm], L3 = { dawn: '#2c4c3c', day: '#2c5c3c', dusk: '#1c1c2c', night: '#0c1018' }[tm];
  PF(c, [0, 80, 40, 50, 90, 70, 140, 40, 200, 66, 250, 36, 320, 70, 320, 116, 0, 116], L1);
  PF(c, [0, 100, 60, 70, 110, 90, 170, 64, 230, 94, 290, 68, 320, 84, 320, 130, 0, 130], L2);
  PF(c, [0, 120, 50, 98, 120, 114, 190, 94, 260, 116, 320, 102, 320, 190, 0, 190], L3);
  if (o.pink) for (let i = 0; i < 6; i++) E(c, 40 + i * 50, 104 + (i % 2) * 6, 10, 5, '#e8b8c8');
}
// a steep mountain path
function slope(c, t, o = {}) { mountains(c, t, { time: o.time || 'day' }); PF(c, [0, 190, 0, 150, 320, 96, 320, 190], o.time === 'night' ? '#2c2c24' : '#6c5c3c'); for (let i = 0; i < 14; i++) E(c, (i * 37) % W, 150 - (i * 37) % W * 0.17 + 10, 6, 3, '#5c4c34'); }
// the bandit's hut in the mountains
function hut(c, t, o = {}) {
  mountains(c, t, { time: o.time || 'dusk' }); R(c, 0, 124, W, 66, o.time === 'night' ? '#141a14' : '#3c4428');
  R(c, 150, 80, 140, 50, '#4c3c2c'); PF(c, [136, 84, 220, 46, 304, 84], '#6c5c3c'); for (let i = 0; i < 7; i++) L(c, 142 + i * 24, 84, 190 + i * 9, 52, '#4c4028'); R(c, 200, 96, 28, 34, '#140c08');
  if (o.skins) { L(c, 60, 90, 120, 90, '#3c2c1c', 2); for (let i = 0; i < 3; i++) PF(c, [66 + i * 18, 90, 80 + i * 18, 90, 78 + i * 18, 110, 68 + i * 18, 110], '#8c6c4c'); }
}
// the capital: roofs under the sky; o.night
function capital(c, t, o = {}) {
  VG(c, 0, 0, W, 140, o.night ? ['#06060e', '#0c0c1c', '#1c1c2c'] : ['#a8c0d8', '#c8d4e0', '#e0e4e8']);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const x = i * 44 - 10 + r * 18, y = 70 + r * 22; R(c, x + 4, y, 34, 20, o.night ? '#1c1410' : '#8c7458'); PF(c, [x - 2, y + 2, x + 21, y - 10, x + 44, y + 2], o.night ? '#0c0c10' : '#3c3c44'); if (o.night && (i + r) % 3 === 0) R(c, x + 16, y + 8, 6, 6, '#c89848'); }
  R(c, 0, 136, W, 54, o.night ? '#1c1c20' : '#b8a888');
}
// a room of folding screens; the heads are only shadows on the paper (o.k: 0..1 how many; o.play: two shadows move like puppets)
function screenRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c1410'); R(c, 0, 128, W, 62, '#4c3828'); for (let y = 132; y < 190; y += 7) R(c, 0, y, W, 1, '#3c2c1c');
  const lit = o.lamp !== false; if (lit) { glow(c, 160, 160, 160, 80, '#f8c878', 0.22); }
  for (let p = 0; p < 4; p++) { const x = 20 + p * 74; R(c, x, 40, 66, 92, '#e8d8b0'); R(c, x, 40, 66, 3, '#2c1c10'); R(c, x, 129, 66, 3, '#2c1c10'); R(c, x, 40, 3, 92, '#2c1c10'); R(c, x + 63, 40, 3, 92, '#2c1c10'); for (let k = 1; k < 3; k++) R(c, x + 22 * k, 43, 1, 86, '#c8b890'); }
  const n = Math.floor((o.k == null ? 1 : o.k) * 16);
  for (let i = 0; i < n; i++) { const p = i % 4, x = 34 + p * 74 + Math.floor(i / 4) * 12, y = 74 + (i % 3) * 14; E(c, x, y, 5, 6, DA('#2c1c14', 0.55)); R(c, x - 1, y + 6, 2, 10, DA('#2c1c14', 0.4)); }
  if (o.play) { const a = Math.sin(t * 2), b = Math.sin(t * 2 + 1.5); E(c, 118 + a * 8, 84 + Math.abs(b) * 4, 7, 8, DA('#1c0c08', 0.75)); E(c, 140 - a * 6, 84 + Math.abs(a) * 4, 7, 8, DA('#1c0c08', 0.75)); }
}
// one cherry tree alone
function oneTree(c, t) { mountains(c, t, { time: 'dawn' }); R(c, 0, 124, W, 66, '#5c7c4c'); R(c, 150, 50, 14, 90, '#3c2c2c'); L(c, 156, 80, 120, 50, '#3c2c2c', 4); L(c, 158, 70, 200, 44, '#3c2c2c', 4); for (let i = 0; i < 16; i++) E(c, 110 + (i * 23) % 100, 30 + (i * 13) % 40, 18, 12, ['#f8d8e4', '#f0c0d0', '#e8a8bc'][i % 3]); for (let i = 0; i < 16; i++) { const x = 110 + ((i * 29 + t * 10) % 110), y = (60 + i * 17 + t * 14) % 140; R(c, x, y, 2, 1, '#f8d8e4'); } }
// the woman carried on the man's back (two sprites stacked)
function carry(c, x, y, t, o = {}) {
  const bob = o.walk ? Math.abs(Math.sin(t * 8)) * 1 : 0;
  robe(c, o.st || ONNA, x - 6, y - 14 - bob, { arm: 'clasp', expr: o.wexpr || 'smile', k: 'cr' + (o.flip ? 'f' : ''), flip: o.flip });
  robe(c, BANDIT, x, y, { f: o.walk ? walk(t) : -1, expr: o.mexpr || 'normal', arm: o.arm || null, flip: o.flip });
}
// a sky in which day and night chase each other; k: speed
function cycleSky(c, t, k = 1) { const u = (Math.sin(t * k) + 1) / 2; VG(c, 0, 0, W, 190, [u > 0.5 ? '#5c9cdc' : '#0c0c1c', u > 0.5 ? '#9cc8ec' : '#141c34', u > 0.5 ? '#d8ecf4' : '#24304c']); dim(c, 0.6 * (1 - u)); E(c, lerp(-20, 340, fr(t * k / TAU)), 40 + Math.sin(t * k) * 20, 8, 8, u > 0.5 ? '#f8e8a0' : '#e8e4d0'); }
function bird(c, x, y, t) { const w = Math.sin(t * 10) * 4; PF(c, [x, y, x - 8, y - 3 - w, x - 3, y + 1], '#141418'); PF(c, [x, y, x + 8, y - 3 - w, x + 3, y + 1], '#141418'); }

/* ---- portraits (48x48) ---- */
function banditFace(o = {}) { // the bandit: wild hair, thick brows, stubble, a scar
  return SPR('bdF' + (o.blink || 0) + (o.cry ? 'c' : ''), 48, 48, c => {
    const sk = '#c8946c', sk2 = '#a0704c'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#5c4c34'); PF(c, [14, 37, 24, 46, 34, 37], '#3c2c1c'); R(c, 18, 31, 12, 7, sk2);
    E(c, 24, 22, 13, 14, sk2); E(c, 23.5, 21.5, 12.5, 13.5, sk);
    for (let i = 0; i < 9; i++) PF(c, [9 + i * 3.5, 14, 11 + i * 3.5, 3 + (i % 3) * 2, 15 + i * 3.5, 14], '#141410'); R(c, 11, 10, 26, 4, '#141410');
    L(c, 14, 16, 21, 17, '#141410', 2); L(c, 27, 17, 34, 16, '#141410', 2);
    for (const x0 of [16, 27]) { if (o.blink === 2 || o.cry) { L(c, x0, 21, x0 + 4, 21, '#2c2020'); continue; } R(c, x0, 20, 5, 2, '#f0e8dc'); R(c, x0 + 2, 20, 2, 2, '#141010'); }
    if (o.cry) { R(c, 17, 22, 1, 6, '#88c8f8'); R(c, 30, 22, 1, 6, '#88c8f8'); }
    L(c, 24, 22, 23, 27, sk2); L(c, 31, 12, 34, 22, '#8c4c3c'); for (let i = 0; i < 14; i++) P(c, 15 + (i * 7) % 18, 29 + (i * 3) % 6, '#5c3c28'); R(c, 20, 31, 8, 1, '#5c2c24');
  });
}
function onnaFace(o = {}) { // the woman: very white, long black hair, narrow eyes, red lips; o.tint for the eerie light
  return SPR('wnF' + (o.blink || 0) + (o.smile ? 's' : '') + (o.cry ? 'c' : ''), 48, 48, c => {
    const sk = '#fcf0ec', sk2 = '#e0ccc8'; PF(c, [7, 48, 6, 20, 13, 5, 35, 5, 42, 20, 41, 48], '#08080c'); PF(c, [4, 48, 10, 39, 38, 39, 44, 48], '#e8e0f0'); PF(c, [17, 39, 24, 47, 31, 39], '#c84c6c'); PF(c, [20, 39, 24, 44, 28, 39], '#f8e0e8'); R(c, 20, 32, 8, 8, sk2);
    E(c, 24, 23, 10, 13, sk2); E(c, 23.5, 22.5, 9.5, 12.5, sk); PF(c, [13, 23, 16, 8, 32, 8, 35, 23, 30, 12, 18, 12], '#08080c');
    for (const x0 of [17, 27]) { if (o.blink === 2 || o.smile) { L(c, x0, 21, x0 + 1, 20, '#141018'); L(c, x0 + 1, 20, x0 + 4, 21, '#141018'); continue; } L(c, x0, 19, x0 + 4, 19, '#08080c'); R(c, x0 + 1, 20, 3, 2, '#141018'); P(c, x0 + 3, 20, '#e8e8f0'); }
    if (o.cry) { R(c, 19, 22, 1, 5, '#88c8f8'); R(c, 29, 22, 1, 5, '#88c8f8'); }
    L(c, 24, 22, 23.5, 26, sk2);
    if (o.smile) { L(c, 20, 29, 24, 31, '#c81c3c'); L(c, 24, 31, 28, 29, '#c81c3c'); } else R(c, 22, 30, 4, 2, '#c81c3c');
  });
}
function oniFace() { // the demon hag: purple, huge face, mouth split to the ears, frizzy green hair
  return SPR('oniF', 48, 48, c => {
    for (let i = 0; i < 14; i++) E(c, 6 + i * 2.8, 8 + Math.sin(i * 1.7) * 3, 5, 6, '#3c8c3c'); for (let i = 0; i < 6; i++) E(c, 4 + (i % 2) * 40, 14 + i * 5, 4, 5, '#3c8c3c');
    E(c, 24, 26, 18, 18, '#4c2c5c'); E(c, 23.5, 25.5, 17, 17, '#7c4c8c');
    L(c, 10, 17, 20, 20, '#2c1434', 2); L(c, 28, 20, 38, 17, '#2c1434', 2);
    for (const x0 of [13, 29]) { E(c, x0 + 3, 23, 4, 3, '#f0e858'); R(c, x0 + 2, 22, 2, 3, '#141010'); }
    L(c, 24, 24, 22, 31, '#5c3468'); E(c, 21, 31, 2, 1.4, '#2c1434'); E(c, 27, 31, 2, 1.4, '#2c1434');
    PF(c, [6, 33, 24, 38, 42, 33, 38, 41, 24, 44, 10, 41], '#2c0c14'); for (let i = 0; i < 6; i++) PF(c, [10 + i * 5.5, 35 + (i % 2), 12 + i * 5.5, 39, 14 + i * 5.5, 35 + (i % 2)], '#e8e0c8');
    for (let i = 0; i < 6; i++) L(c, 12 + i * 4, 12 + (i % 2) * 2, 16 + i * 4, 14, '#5c3468');
  });
}
const PORTRAITS = {
  bandit: p => withMouth('pmbd', banditFace({ blink: p.blink }), p, 24, 31, 7),
  onna: p => withMouth('pmwn', onnaFace({ blink: p.blink }), p, 24, 30, 5),
};
