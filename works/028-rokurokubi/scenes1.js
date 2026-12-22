/* ================= 文庫 #028 ろくろ首: helpers (from #020), cast, the mountain hut, the forest, Suwa ================= */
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
function rain(c, t, a = 1, n = 70) { c.save(); c.globalAlpha = 0.5 * a; for (let i = 0; i < n; i++) { const x = (hash(i) * 360 + t * 50) % 340 - 10, y = (hash(i + 99) * 200 + t * 260) % 200 - 10; L(c, x, y, x - 3, y + 8, '#a8b8d0'); } c.restore(); }
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });
function heianFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || '') + (o.sutra ? 's' : '') + (o.ghost ? 'g' : ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : 12;
    if (o.hair === 'long') PF(c, [8, 48, 7, 22, 13, 7, 35, 7, 41, 22, 40, 48], hc);
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar) { PF(c, [16, 37, 24, 47, 32, 37], o.collar[0]); if (o.collar[1]) PF(c, [19, 37, 24, 43, 29, 37], o.collar[1]); }
    if (o.armor) { for (let k = 0; k < 4; k++) R(c, 2 + k * 2, 38 + k * 2.5, 44 - k * 4, 2, k % 2 ? o.armor : shadeCol(o.armor, 0.7)); R(c, 0, 37, 10, 11, o.armor); R(c, 38, 37, 10, 11, o.armor); for (let k = 0; k < 3; k++) { R(c, 0, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); R(c, 38, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); } }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.hair === 'eboshi') { R(c, 13, 8, 22, 5, '#2c2c30'); PF(c, [12, 11, 36, 11, 34, 3, 27, 0, 14, 2], '#141418'); L(c, 12, 11, 36, 11, '#3c3c44'); P(c, 20, 4, '#3c3c48'); }
    else if (o.hair === 'long') { PF(c, [12, 22, 15, 9, 33, 9, 36, 22, 31, 12, 17, 12], hc); L(c, 24, 9, 24, 12, sk2); }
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
    if (o.sutra) { c.save(); c.beginPath(); c.ellipse(23.5, 21.5, fw - 0.5, 13.5, 0, 0, TAU); c.rect(19, 31, 10, 7); c.clip(); for (let r = 0; r < 9; r++) for (let k = 0; k < 7; k++) { const xx = 13 + k * 3.4 + (r % 2) * 1.5, yy = 9 + r * 3.2; if (Math.abs(yy - (by + 4)) < 3.0 && (Math.abs(xx - 18.5) < 4.5 || Math.abs(xx - 29.5) < 4.5)) continue; if (Math.abs(yy - 30) < 2.4 && Math.abs(xx - 24) < 5.5) continue; R(c, Math.round(xx), Math.round(yy), 2, 1, '#1c1418'); } c.restore(); c.save(); c.beginPath(); c.rect(2, 37, 44, 11); c.clip(); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) R(c, 4 + k * 3.5 + (r % 2), 39 + r * 3, 2, 1, '#1c1418'); c.restore(); for (const x0 of [16, 27]) { if (o.closed) { R(c, x0 - 1, ey - 1, 7, 3, '#e8c8a4'); R(c, x0, ey, 5, 1, '#1c1418'); R(c, x0 + 1, ey + 1, 3, 1, '#1c1418'); } else R(c, x0, ey + 1, 5, 2, '#1c1418'); } R(c, 21, 30, 6, 2, o.lip || '#8c5c4c'); E(c, 11.5, 22, 2, 3, '#f4dcbc'); E(c, 36.5, 22, 2, 3, '#f4dcbc'); }
    if (o.ghost) { c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.3; R(c, 0, 0, 48, 48, '#5c8cd8'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  });
}
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - w / 2, y - 14, x + w / 2, y + 14]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }

const lerpC = (a, b, k) => lerp(a, b, Math.max(0, Math.min(1, k)));

/* ---- cast ---- */
const KAIRYU = { id: 'kr', spk: 'kairyu', robe: '#2c2c34', robe2: '#1c1c24', trim: '#c8b898', sash: '#5c4c3c', skin: '#e0b890', skin2: '#c09470', hair: '#d8b08c' };   // the monk: black robe, shaved head, a big frame
const KAIRYU_NB = Object.assign({}, KAIRYU, { id: 'kn', robe: '#e8dcc8', robe2: '#c8bca8', trim: '#e8dcc8', sash: '#8c7c64' }); // without his outer robe (to the robber)
const ISOGAI = { id: 'is', robe: '#2c3c5c', robe2: '#1c2c4c', trim: '#c8c8d0', sash: '#141820', skin: '#e0b890', skin2: '#c09470', hair: '#141418', hat: 'mage', armor: '#8c94b0' };       // the samurai he once was
const ARUJI = { id: 'ar', spk: 'aruji', robe: '#6c5438', robe2: '#5c4430', trim: '#b8a080', sash: '#3c2c1c', skin: '#e0bc98', skin2: '#c09c78', hair: '#141418', hat: 'mage' };            // the woodcutter, the master
const HOUSE = [
  { id: 'h1', robe: '#5c5c48', robe2: '#4c4c38', trim: '#b8b0a0', sash: '#2c2c24', skin: '#e4c4a0', skin2: '#c4a480', hair: '#141418', hat: 'mage' },
  { id: 'h2', spk: 'onna', robe: '#8c4c5c', robe2: '#7c3c4c', trim: '#e8dcc8', sash: '#c8a048', skin: '#f0d4bc', skin2: '#d0b49c', hair: '#141418', hat: 'bun', female: true },
  { id: 'h3', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#c8c8c0', sash: '#2c2c34', skin: '#e8c8a8', skin2: '#c8a888', hair: '#141418', hat: 'bun', female: true },
  { id: 'h4', robe: '#5c4c3c', robe2: '#4c3c2c', trim: '#a89878', sash: '#2c2018', skin: '#e0bc98', skin2: '#c09c78', hair: '#3c3c40', old: true },
];
const ROJIN = { id: 'rj', spk: 'rojin', robe: '#3c3448', robe2: '#2c2438', trim: '#d8d0e0', sash: '#8c7cac', skin: '#e4c8b0', skin2: '#c4a890', hair: '#d8d8d0', old: true, hat: 'eboshi' };
const YAKU = [0, 1, 2].map(i => ({ id: 'yk' + i, robe: ['#2c3c4c', '#3c3c2c', '#4c2c2c'][i], robe2: ['#1c2c3c', '#2c2c1c', '#3c1c1c'][i], trim: '#c8c0b0', sash: '#141418', skin: '#e4c4a0', skin2: '#c4a480', hair: '#141418', hat: i === 1 ? 'eboshi' : 'mage' }));
const TOZOKU = { id: 'tz', spk: 'tozoku', robe: '#4c4c34', robe2: '#3c3c24', trim: '#7c7c5c', sash: '#2c2c1c', skin: '#d8b08c', skin2: '#b8906c', hair: '#141418' };
const TOZOKU_M = Object.assign({}, KAIRYU, { id: 'tm', spk: 'tozoku', skin: '#d8b08c', skin2: '#b8906c', hair: '#141418' });  // the robber in the monk's robe
const TOWN = [0, 1, 2, 3].map(i => ({ id: 'tw' + i, robe: ['#8c5c4c', '#4c6c8c', '#7c7c5c', '#a86c7c'][i], robe2: ['#7c4c3c', '#3c5c7c', '#6c6c4c', '#985c6c'][i], trim: '#e8dcc8', sash: '#3c2c1c', skin: '#ecc8a4', skin2: '#cca884', hair: '#141418', hat: i % 2 ? 'bun' : 'mage', female: i % 2 === 1 }));
const kairyuFace = (o = {}) => heianFace('krF' + (o.laugh ? 'l' : '') + (o.sharp ? 'x' : ''), Object.assign({ sk: '#e0b890', sk2: '#c09470', cloth: '#2c2c34', collar: ['#c8b898'], hair: 'shaved', brow: 'sharp', eye: o.laugh ? 'small' : 'sharp', wide: true }, o));
const isogaiFace = (o = {}) => heianFace('isF', Object.assign({ sk: '#e0b890', sk2: '#c09470', cloth: '#2c3c5c', collar: ['#c8c8d0'], hair: 'bun', brow: 'sharp', eye: 'sharp', armor: '#8c94b0', wide: true }, o));
const arujiFace = (o = {}) => heianFace('arF' + (o.wild ? 'w' : ''), Object.assign({ sk: '#e0bc98', sk2: '#c09c78', cloth: '#6c5438', collar: ['#b8a080'], hair: 'bun', brow: o.wild ? 'sharp' : 'gentle', eye: o.wild ? 'sharp' : 'small' }, o));
const onnaFace = (o = {}) => heianFace('onF', Object.assign({ sk: '#f0d4bc', sk2: '#d0b49c', cloth: '#8c4c5c', collar: ['#e8dcc8'], hair: 'long', brow: 'worry', lip: '#c84c4c', cheek: '#f0b0a8' }, o));
const rojinFace = (o = {}) => heianFace('rjF', Object.assign({ sk: '#e4c8b0', sk2: '#c4a890', cloth: '#3c3448', collar: ['#d8d0e0'], hair: 'eboshi', brow: 'grey', eye: 'small', wrinkles: true }, o));
const tozokuFace = (o = {}) => heianFace('tzF', Object.assign({ sk: '#d8b08c', sk2: '#b8906c', cloth: '#4c4c34', collar: ['#7c7c5c'], hair: 'bun', brow: 'sharp', eye: 'sharp', mous: true }, o));
const PORTRAITS = {
  kairyu: p => withMouth('pmkr', kairyuFace({ blink: p.blink }), p, 24, 30), aruji: p => withMouth('pmar', arujiFace({ blink: p.blink }), p, 24, 30),
  onna: p => withMouth('pmon', onnaFace({ blink: p.blink }), p, 24, 30), rojin: p => withMouth('pmrj', rojinFace({ blink: p.blink }), p, 24, 30), tozoku: p => withMouth('pmtz', tozokuFace({ blink: p.blink }), p, 24, 30),
};

/* ---- the flying heads: a face, its hair streaming behind; the neck fades into a wisp of smoke (no wound) ---- */
function flyHead(c, x, y, t, o = {}) {
  const s = o.s || 1, sk = o.sk || '#e0bc98', sk2 = o.sk2 || '#c09c78', hc = o.hair || '#141418', dir = o.dir || 1, i = o.i || 0;
  c.save(); c.translate(x, y); c.scale(s * dir, s); c.rotate(Math.sin(t * 3 + i) * 0.12 + (o.tilt || 0));
  if (!o.still) { c.save(); c.globalAlpha = 0.45; for (let k = 0; k < 5; k++) E(c, -6 - k * 4, 8 + Math.sin(t * 6 + k + i) * 2, 3 - k * 0.4, 2 - k * 0.3, '#c8d0e0'); c.restore(); }
  for (let k = 0; k < 6; k++) { const wv = o.still ? 0 : Math.sin(t * 8 + k + i) * 2; if (o.still) L(c, -5 + k * 2, -6, -6 + k * 2.2, 8 + (k % 2) * 3, hc, 2); else L(c, -4, -6 + k * 2, -16 - k * 2, -6 + k * 3 + wv, hc, 2); }
  E(c, 0, 0, 7, 8.5, sk2); E(c, -0.3, -0.3, 6.6, 8, sk);
  if (o.female) { PF(c, [-7, 2, -7, -5, 0, -9, 7, -5, 7, -2, 4, -5, -4, -5], hc); } else { PF(c, [-7, 1, -7, -5, 0, -9, 7, -5, 7, -1, 4, -5, -4, -5], hc); R(c, -1, -12, 3, 3, hc); }
  const ey = -1; if (o.angry) { L(c, -5, ey - 3, -1, ey - 1, '#1c1414', 2); L(c, 5, ey - 3, 1, ey - 1, '#1c1414', 2); R(c, -5, ey, 3, 2, '#f8f0e0'); R(c, 2, ey, 3, 2, '#f8f0e0'); P(c, -4, ey, '#141010'); P(c, 3, ey, '#141010'); }
  else { R(c, -5, ey, 3, 2, '#141018'); R(c, 2, ey, 3, 2, '#141018'); if (o.glint) { P(c, -4, ey, '#f8e8b0'); P(c, 3, ey, '#f8e8b0'); } }
  if (o.grin) { L(c, -3, 5, 0, 6, '#5c1c1c'); L(c, 0, 6, 3, 5, '#5c1c1c'); R(c, -2, 5, 4, 1, '#f0ece0'); } else if (o.teeth) { R(c, -3, 4, 6, 2, '#f0ece0'); L(c, -3, 5, 3, 5, '#5c4c4c'); } else R(c, -2, 5, 4, 1, o.female ? '#c84c4c' : '#8c5c4c');
  if (o.wild) { for (let k = 0; k < 7; k++) L(c, -6 + k * 2, -7, -8 + k * 2.6, -14 - (k % 2) * 3, hc, 2); }
  c.restore();
}
/* the five sleepers: futons in a row by the lamp; pillows empty, the quilts end at the shoulders */
function sleepers(c, t, o = {}) {
  for (let i = 0; i < (o.n || 5); i++) { const x = 34 + i * 58, y = o.y || 132;
    R(c, x - 26, y - 4, 52, 16, '#e8dcc8'); R(c, x - 26, y + 10, 52, 2, '#a89878');
    PF(c, [x - 24, y - 2, x + 10, y - 6, x + 22, y - 2, x + 24, y + 8, x - 24, y + 8], ['#5c6c8c', '#8c5c5c', '#6c7c5c', '#7c6c9c', '#8c7c5c'][i]); for (let k = 0; k < 3; k++) L(c, x - 20 + k * 14, y, x - 18 + k * 14, y + 7, DA('#ffffff', 0.15));
    E(c, x - 22, y - 3, 4, 3, HOUSE[i % 4] ? HOUSE[i % 4].robe : '#5c4430');
    R(c, x - 40, y - 2, 11, 6, '#c8b898'); R(c, x - 40, y - 2, 11, 1, '#e8dcc8');
    if (o.heads) { E(c, x - 34, y - 6, 5, 6, '#e0bc98'); E(c, x - 34, y - 9, 5, 3, '#141418'); }
  }
}
/* ---- places ---- */
function andon(c, x, y, t, s = 1) { R(c, x - 1, y - 2, 3, 3, '#2c2018'); R(c, x - 7 * s, y - 22 * s, 14 * s, 20 * s, '#f4e4b0'); for (let k = 1; k < 3; k++) R(c, x - 7 * s, y - 22 * s + k * 7 * s, 14 * s, 1, '#c8b480'); R(c, x - 8 * s, y - 24 * s, 16 * s, 2, '#3c2c1c'); R(c, x - 8 * s, y - 2 * s, 16 * s, 2, '#3c2c1c'); glow(c, x, y - 12 * s, 60 * s, 46 * s + 2 * Math.sin(t * 6), '#f8d888', 0.24 + 0.04 * Math.sin(t * 7)); }
function moon(c, x, y, r = 14) { glow(c, x, y, r * 4, r * 3, '#e8ecf8', 0.18); E(c, x, y, r, r, '#f0f0e4'); E(c, x - r * 0.3, y - r * 0.2, r * 0.25, r * 0.2, '#d8d8cc'); E(c, x + r * 0.35, y + r * 0.3, r * 0.2, r * 0.15, '#d8d8cc'); }
function stars(c, t, n = 40, h = 90) { for (let i = 0; i < n; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.7); c.save(); c.globalAlpha = tw; P(c, hash(i * 3) * W, hash(i * 7) * h, '#e8e8f8'); c.restore(); } }
function pine(c, x, y, s = 1, col = '#1c2c24') { R(c, x - 1.5 * s, y - 30 * s, 3 * s, 30 * s, '#2c2018'); for (let k = 0; k < 4; k++) PF(c, [x - (16 - k * 3) * s, y - (8 + k * 8) * s, x, y - (20 + k * 8) * s, x + (16 - k * 3) * s, y - (8 + k * 8) * s], col); }
function cedar(c, x, y, s = 1, col = '#14201c') { R(c, x - 1.5 * s, y - 14 * s, 3 * s, 14 * s, '#2c1c14'); PF(c, [x - 10 * s, y - 10 * s, x, y - 64 * s, x + 10 * s, y - 10 * s], col); }
function kaiDusk(c, t, o = {}) { // the mountains of Kai at dusk: ridges, a lonely road, pines
  VG(c, 0, 0, W, 110, o.night ? ['#04060c', '#0c1424', '#1c2438'] : ['#2c2448', '#8c4c5c', '#e8885c']);
  PF(c, [0, 100, 40, 60, 90, 80, 140, 44, 200, 76, 250, 52, 320, 84, 320, 150, 0, 150], o.night ? '#141c2c' : '#3c3048'); PF(c, [0, 116, 60, 88, 120, 104, 190, 80, 260, 100, 320, 92, 320, 150, 0, 150], o.night ? '#0c1418' : '#2c2434');
  R(c, 0, 128, W, H - 128, o.night ? '#141c14' : '#2c3424'); PF(c, [0, 150, 140, 132, 320, 138, 320, 160, 0, 170], o.night ? '#2c2c24' : '#5c5040');
  pine(c, 40, 132, 1.3, o.night ? '#0c1410' : '#1c2c24'); pine(c, 268, 136, 1.1, o.night ? '#0c1410' : '#1c2c24');
  if (o.night) stars(c, t, 30, 70);
}
function cliffPath(c, t, k = 0) { // the narrow path up: the cliff edge, roots, sharp rocks; moonlight
  R(c, 0, 0, W, H, '#060a12'); stars(c, t, 30, 80); moon(c, 262, 34, 12);
  const off = k * 160; for (let i = 0; i < 6; i++) { const x = ((i * 70 - off) % 420 + 420) % 420 - 50; PF(c, [x, 160, x + 20, 80 + (i % 3) * 14, x + 46, 96, x + 60, 160], '#1c2028'); PF(c, [x + 20, 80 + (i % 3) * 14, x + 30, 88, x + 26, 110], '#2c3440'); }
  PF(c, [0, 150, 320, 128, 320, 160, 0, 170], '#3c3c34'); for (let i = 0; i < 8; i++) { const x = ((i * 46 - off * 1.2) % 360 + 360) % 360 - 20; L(c, x, 150 - x * 0.06, x + 14, 156 - x * 0.06, '#5c4430', 2); }
  R(c, 0, 160, W, H - 160, '#05070a');
}
function hutTop(c, t, o = {}) { // the flat mountain top under the full moon: the thatched hut, its warm light, bamboo pipe, cedars, the far white waterfall
  R(c, 0, 0, W, H, '#060a14'); VG(c, 0, 0, W, 100, ['#04060c', '#0c1428', '#18243c']); stars(c, t, 30, 70); moon(c, o.moonX || 60, 30, 13);
  for (let i = 0; i < 9; i++) cedar(c, 180 + i * 18, 118 - (i % 2) * 6, 1, '#0c1814');
  const wx = 296; R(c, wx, 20, 8, 96, '#c8d4e8'); for (let k = 0; k < 8; k++) { const yy = 20 + ((t * 40 + k * 12) % 96); R(c, wx + 1 + (k % 3) * 2, yy, 2, 6, '#f8fcff'); } glow(c, wx + 4, 66, 20, 60, '#e0e8f8', 0.2);
  R(c, 0, 120, W, H - 120, '#1c2418'); for (let i = 0; i < 30; i++) P(c, hash(i * 3) * W, 122 + hash(i * 7) * 28, '#2c3824');
  const hx = o.hx || 120; R(c, hx - 44, 92, 88, 48, '#4c3c2c'); PF(c, [hx - 56, 96, hx, 56, hx + 56, 96], '#6c5c3c'); for (let k = 0; k < 10; k++) L(c, hx - 50 + k * 10, 94, hx - 2 + k * 0.5, 60, '#5c4c2c'); R(c, hx - 56, 94, 112, 4, '#5c4c34');
  R(c, hx - 14, 108, 28, 32, '#f8d080'); R(c, hx - 1, 108, 2, 32, '#8c6c3c'); glow(c, hx, 124, 60, 40, '#f8c860', 0.3 + 0.04 * Math.sin(t * 5)); R(c, hx + 22, 108, 12, 12, '#f0c870'); R(c, hx + 27, 108, 2, 12, '#8c6c3c');
  if (o.kakei !== false) { L(c, hx + 44, 112, hx + 80, 104, '#5c7c3c', 3); for (let k = 0; k < 4; k++) { const yy = 114 + ((t * 30 + k * 6) % 20); P(c, hx + 45, yy, '#a8c8f0'); } R(c, hx + 38, 132, 12, 6, '#5c5c5c'); }
  if (o.dawn) { c.save(); c.globalAlpha = o.dawn; VG(c, 0, 0, W, 120, ['#3c4c7c', '#c8889c', '#f8c888']); c.restore(); }
}
function hutInside(c, t, o = {}) { // the hearth: a small fire in the irori, a pot on its hook, five people warming their hands
  R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 0, W, 106, '#2c2014'); for (let x = 0; x < W; x += 22) R(c, x, 0, 2, 106, '#24180e'); R(c, 0, 18, W, 4, '#3c2c1c');
  R(c, 0, 106, W, 4, '#140c06'); R(c, 0, 110, W, H - 110, '#5c4c34'); for (let i = 0; i < 6; i++) R(c, i * 56, 110, 1, H - 110, '#4c3c28');
  R(c, 120, 126, 80, 22, '#2c241c'); R(c, 124, 128, 72, 18, '#6c6c64'); L(c, 160, 0, 160, 116, '#3c3024', 2); E(c, 160, 120, 10, 6, '#2c2c2c'); R(c, 150, 114, 20, 6, '#1c1c1c');
  if (o.fire !== false) { glow(c, 160, 130, 90, 60, '#f8882c', 0.3 + 0.06 * Math.sin(t * 7)); for (let k = 0; k < 4; k++) { const fx = 148 + k * 8, h = 6 + 4 * Math.sin(t * 9 + k); PF(c, [fx - 3, 138, fx, 138 - h, fx + 3, 138], '#f8a030'); } }
  for (let i = 0; i < 10; i++) { const u = fr(t * 0.08 + hash(i * 5)); c.save(); c.globalAlpha = 0.3 * Math.sin(u * Math.PI); E(c, 160 + Math.sin(t + i) * 8, 110 - u * 100, 3 + u * 4, 2 + u * 2, '#a8a8a8'); c.restore(); }
}
function smallRoom(c, t, o = {}) { // the little sleeping room: the lamp, the futon, the window to the moonlit garden
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  R(c, 200, 22, 96, 76, o.open ? '#0c1428' : '#c8b898'); if (o.open) { moon(c, 268, 42, 9); for (let i = 0; i < 4; i++) cedar(c, 214 + i * 22, 98, 0.8, '#0c1410'); } for (let k = 1; k < 4; k++) R(c, 200 + k * 24, 22, 1, 76, '#8c7c64'); R(c, 200, 60, 96, 1, '#8c7c64'); c.save(); c.strokeStyle = '#2c2014'; c.lineWidth = 3; c.strokeRect(200, 22, 96, 76); c.restore();
  for (let i = 0; i < 3; i++) { R(c, 10 + i * 60, 18, 54, 92, o.fusuma === i ? '#1c140c' : '#d8c8a8'); R(c, 10 + i * 60, 18, 54, 2, '#8c7c64'); E(c, 58 + i * 60, 64, 2, 3, '#5c4c3c'); }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, H - 114, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, H - 114, '#6c6444');
  andon(c, o.lampX || 186, 132, t);
}
function gardenNight(c, t) { // the moon-washed garden: black tree shadows on the dew, crickets, the waterfall deepening
  R(c, 0, 0, W, H, '#060a14'); VG(c, 0, 0, W, 90, ['#04060c', '#0c1428', '#182440']); stars(c, t, 30, 60); moon(c, 240, 30, 13);
  for (let i = 0; i < 7; i++) cedar(c, 20 + i * 46, 112, 1.1 + (i % 2) * 0.2, '#0a1410');
  R(c, 0, 112, W, H - 112, '#1c2c24'); for (let i = 0; i < 7; i++) { c.save(); c.globalAlpha = 0.5; PF(c, [20 + i * 46, 116, 10 + i * 46 + 30, 160, 30 + i * 46 + 30, 160], '#0c1410'); c.restore(); }
  for (let i = 0; i < 40; i++) { const tw = Math.sin(t * 3 + i * 2.1) > 0.7; if (tw) P(c, hash(i * 3) * W, 118 + hash(i * 9) * 40, '#e8f0f8'); }
  for (let k = 0; k < 5; k++) { const ph = (t * 1.6 + k * 0.6) % 1; c.save(); c.globalAlpha = 0.5 * (1 - ph); c.strokeStyle = '#c8d8a8'; c.beginPath(); c.arc(60 + k * 50, 140, 3 + ph * 8, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.restore(); }
}
function nightForest(c, t, o = {}) { // the dark wood: thick trunks, moon shafts, the place the heads feed
  R(c, 0, 0, W, H, '#04060a'); for (let k = 0; k < 4; k++) { c.save(); c.globalAlpha = 0.08; PF(c, [40 + k * 80, 0, 70 + k * 80, 0, 110 + k * 80, 160, 60 + k * 80, 160], '#d8e0f0'); c.restore(); }
  for (let i = 0; i < 8; i++) { const x = 10 + i * 42 + (hash(i) - 0.5) * 10, w = 10 + (i % 3) * 4; R(c, x, 0, w, 156, i % 2 ? '#141812' : '#1c2018'); R(c, x + 2, 0, 2, 156, '#242a20'); PF(c, [x - 6, 156, x, 140, x + w, 140, x + w + 6, 156], '#141812'); }
  R(c, 0, 150, W, H - 150, '#0c100c'); for (let i = 0; i < 20; i++) P(c, hash(i * 5) * W, 152 + hash(i * 3) * 10, '#2c3424');
  if (o.tree) { R(c, o.tree - 12, 0, 26, 160, '#1c1c14'); R(c, o.tree - 8, 0, 3, 160, '#2c2c20'); }
}
function suwaStreet(c, t, o = {}) { // the main street of Suwa by day: shops with noren, the lake beyond
  VG(c, 0, 0, W, 70, ['#7cacd8', '#a8c8e8', '#d8e4ec']); R(c, 0, 50, W, 20, '#8cacc8'); for (let k = 0; k < 6; k++) L(c, k * 60, 60, k * 60 + 20, 60, '#c8d8e8');
  PF(c, [0, 56, 60, 30, 120, 50, 200, 26, 270, 46, 320, 34, 320, 60, 0, 60], '#5c7c8c');
  for (let i = 0; i < 4; i++) { const x = i * 84 - 6; R(c, x, 60, 80, 74, '#8c6c4c'); PF(c, [x - 4, 64, x + 40, 50, x + 84, 64], '#3c3434'); R(c, x + 6, 78, 68, 4, '#2c2420'); for (let k = 0; k < 3; k++) { R(c, x + 10 + k * 22, 82, 18, 20 + Math.sin(t * 2 + k + i) * 1.5, ['#2c3c6c', '#6c2c2c', '#3c5c3c'][(i + k) % 3]); } R(c, x + 8, 106, 64, 28, '#5c4430'); }
  R(c, 0, 134, W, H - 134, '#c8b898'); for (let i = 0; i < 24; i++) P(c, hash(i * 3) * W, 138 + hash(i * 7) * 30, '#a89878');
}
function court(c, t, o = {}) { // the hall of judgement: officials on the raised floor, the white gravel where the accused kneels
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 96, '#4c3c28'); for (let x = 0; x < W; x += 40) R(c, x, 0, 4, 96, '#3c2c1c'); R(c, 0, 18, W, 6, '#2c2014');
  R(c, 0, 96, W, 30, '#7c6448'); R(c, 0, 96, W, 2, '#9c8060'); R(c, 0, 126, W, 4, '#3c2c1c');
  R(c, 0, 130, W, H - 130, '#e8e4dc'); for (let i = 0; i < 80; i++) P(c, hash(i * 3) * W, 132 + hash(i * 7) * 50, '#c8c4bc');
  if (o.officials !== false) { for (let i = 0; i < 3; i++) sit(c, YAKU[i], 60 + i * 50, 112, { blink: blinkOf(t + i, 4 + i) }); sit(c, ROJIN, 250, 112, { blink: blinkOf(t, 6) }); }
}
function banner(c, x, y, t, col = '#f0ece4', mon = '#141418') { R(c, x, y, 2, 70, '#3c2c1c'); const w = Math.sin(t * 3 + x) * 2; PF(c, [x + 2, y + 2, x + 20 + w, y + 4, x + 20 + w, y + 46, x + 2, y + 44], col); E(c, x + 11 + w * 0.5, y + 22, 5, 5, mon); E(c, x + 11 + w * 0.5, y + 22, 3, 3, col); }
function mound(c, t, o = {}) { R(c, 0, 0, W, H, '#0c140c'); VG(c, 0, 0, W, 100, ['#1c2c3c', '#3c5c6c', '#6c8c8c']); for (let i = 0; i < 8; i++) cedar(c, 10 + i * 42, 120, 1.2, '#0c1810'); R(c, 0, 118, W, H - 118, '#2c3c24'); E(c, 160, 132, 40, 16, '#4c4c34'); E(c, 160, 128, 34, 12, '#5c5c44'); R(c, 156, 98, 8, 30, '#8c8478'); R(c, 154, 96, 12, 3, '#a8a094'); if (o.incense) { for (let k = 0; k < 6; k++) { c.save(); c.globalAlpha = 0.3; E(c, 172 + Math.sin(t * 1.4 + k) * 4, 122 - k * 10 - (t * 6 % 10), 2 + k * 0.6, 2, '#d8d8d8'); c.restore(); } R(c, 170, 124, 4, 6, '#5c3c1c'); } }
