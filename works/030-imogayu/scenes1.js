/* ================= 文庫 #030 芋粥: helpers (from #028), cast, places, props ================= */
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


/* ---- cast ---- */
const GOI = { id: 'go', spk: 'goi', robe: '#6c7c84', robe2: '#5c6c74', trim: '#9ca4a4', sash: '#4c4c44', skin: '#e4c4a4', skin2: '#c4a484', hair: '#2c2c2c', hat: 'eboshi' };       // the faded blue-grey suikan, a limp eboshi
const TOSHI = { id: 'th', spk: 'toshihito', robe: '#1c3460', robe2: '#142850', trim: '#c8ccd8', sash: '#c8a048', skin: '#d8b08c', skin2: '#b8906c', hair: '#141418', hat: 'eboshi' }; // the big warrior in deep blue hunting dress
const KODOMO = { id: 'kd', spk: 'kodomo', robe: '#8c6c3c', robe2: '#7c5c2c', trim: '#c8b890', sash: '#3c2c1c', skin: '#ecc8a4', skin2: '#cca884', hair: '#141418' };
const KIDS = [0, 1, 2].map(i => ({ id: 'kk' + i, robe: ['#5c6c3c', '#7c4c3c', '#4c5c6c'][i], robe2: ['#4c5c2c', '#6c3c2c', '#3c4c5c'][i], trim: '#c8b890', sash: '#2c2018', skin: '#ecc8a4', skin2: '#cca884', hair: '#141418' }));
const ROTO = { id: 'rt', spk: 'roto', robe: '#8c4c34', robe2: '#7c3c24', trim: '#d8c8b0', sash: '#3c2c1c', skin: '#e0c0a0', skin2: '#c0a080', hair: '#e8e8e0', old: true, hat: 'eboshi' }; // the white-haired retainer in hiwada brown
const ARI = { id: 'ai', spk: 'arihito', robe: '#4c3454', robe2: '#3c2444', trim: '#d8d0e0', sash: '#8c7cac', skin: '#e4c8b0', skin2: '#c4a890', hair: '#c8c8c0', old: true, hat: 'eboshi' };
const SEINEN = { id: 'sn', robe: '#5c7c5c', robe2: '#4c6c4c', trim: '#c8d0c0', sash: '#2c3c2c', skin: '#ecccac', skin2: '#ccac8c', hair: '#141418', hat: 'eboshi' };
const SAMS = [0, 1, 2, 3].map(i => ({ id: 'sm' + i, robe: ['#3c4c6c', '#6c4c3c', '#4c5c3c', '#5c3c4c'][i], robe2: ['#2c3c5c', '#5c3c2c', '#3c4c2c', '#4c2c3c'][i], trim: '#d8d0c0', sash: '#1c1c20', skin: i % 2 ? '#dcb898' : '#e4c4a0', skin2: i % 2 ? '#bc9878' : '#c4a480', hair: '#141418', hat: 'eboshi' }));
const MAIDS = [0, 1, 2].map(i => ({ id: 'md' + i, robe: '#e8e4dc', robe2: '#c8c4bc', trim: '#f8f4ec', sash: '#8c7c64', skin: '#f0d4bc', skin2: '#d0b49c', hair: '#141418', hat: 'bun', female: true }));
const MEN = [0, 1, 2].map(i => ({ id: 'mn' + i, robe: ['#8c8c6c', '#6c7c8c', '#8c6c5c'][i], robe2: ['#7c7c5c', '#5c6c7c', '#7c5c4c'][i], trim: '#c8c0a8', sash: '#3c3024', skin: '#d8b08c', skin2: '#b8906c', hair: '#141418', hat: 'eboshi' }));

// faces. 五位: the red nose, drooping eye corners, thin moustache; 利仁: black beard, sharp eyes, broad
function noseOn(f, col = '#d85848') { const [cv, x] = mk(48, 48); x.drawImage(f, 0, 0); E(x, 23.5, 25, 2.4, 2, col); P(x, 23, 24, '#f0a090'); return cv; }
const goiFace = (o = {}) => SPR('goiF' + (o.blink || 0) + (o.k || '') + (o.closed ? 'c' : ''), 48, 48, x => { x.drawImage(heianFace('goH' + (o.k || ''), Object.assign({ sk: '#e4c4a4', sk2: '#c4a484', cloth: '#6c7c84', collar: ['#9ca4a4'], hair: 'eboshi', brow: 'worry', eye: 'small' }, o)), 0, 0); E(x, 23.5, 25, 2.4, 2, '#d85848'); P(x, 23, 24, '#f0a090'); L(x, 20, 28, 22, 27.5, '#5c4c44'); L(x, 25, 27.5, 27, 28, '#5c4c44'); });
const toshiFace = (o = {}) => heianFace('thF' + (o.laugh ? 'l' : ''), Object.assign({ sk: '#d8b08c', sk2: '#b8906c', cloth: '#1c3460', collar: ['#c8ccd8'], hair: 'eboshi', brow: 'sharp', eye: o.laugh ? 'small' : 'sharp', mous: true, wide: true }, o));
const kodomoFace = (o = {}) => heianFace('kdF', Object.assign({ sk: '#ecc8a4', sk2: '#cca884', cloth: '#8c6c3c', collar: ['#c8b890'], hair: 'bun', brow: 'sharp', eye: 'sharp', cheek: '#e8a088' }, o));
const rotoFace = (o = {}) => heianFace('rtF', Object.assign({ sk: '#e0c0a0', sk2: '#c0a080', cloth: '#8c4c34', collar: ['#d8c8b0'], hair: 'eboshi', brow: 'grey', eye: 'small', wrinkles: true }, o));
const ariFace = (o = {}) => heianFace('aiF', Object.assign({ sk: '#e4c8b0', sk2: '#c4a890', cloth: '#4c3454', collar: ['#d8d0e0'], hair: 'eboshi', brow: 'grey', eye: 'small', wrinkles: true, mous: true }, o));
const PORTRAITS = {
  goi: p => withMouth('pmgo', goiFace({ blink: p.blink }), p, 24, 30), toshihito: p => withMouth('pmth', toshiFace({ blink: p.blink }), p, 24, 30),
  kodomo: p => withMouth('pmkd', kodomoFace({ blink: p.blink }), p, 24, 30), roto: p => withMouth('pmrt', rotoFace({ blink: p.blink }), p, 24, 30), arihito: p => withMouth('pmai', ariFace({ blink: p.blink }), p, 24, 30),
};

/* ---- props ---- */
// a black lacquer bowl; full: the pale gruel heaped with yam pieces, steam
function wan(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 0, 12, 4, '#2c1c14'); PF(c, [-12, 0, 12, 0, 8, 9, -8, 9], '#1c1410'); R(c, -5, 9, 10, 2, '#1c1410'); L(c, -11, 1, 11, 1, '#8c2c1c');
  if (o.full) { E(c, 0, -1, 10, 3, '#e8dcc0'); for (let i = 0; i < 4; i++) R(c, -6 + i * 4, -2, 2, 1, '#c8b080'); }
  c.restore(); if (o.steam) steam(c, o.t || 0, x, y - 4 * s, s); }
function steam(c, t, x, y, s = 1, n = 4) { c.save(); for (let i = 0; i < n; i++) { const u = (t * 0.5 + i / n) % 1; c.globalAlpha = 0.45 * Math.sin(u * Math.PI); E(c, x + Math.sin(t * 2 + i * 2) * 4 * s, y - u * 26 * s, (3 + u * 5) * s, (2 + u * 3) * s, '#f0ece4'); } c.restore(); }
// the silver sage (a big lipped pot with a handle) brimming with imogayu
function sage(c, t, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 0, 20, 6, '#a8acb4'); PF(c, [-20, 0, 20, 0, 16, 22, -16, 22], '#c8ccd4'); R(c, -16, 18, 32, 4, '#a8acb4'); L(c, -14, 4, -12, 18, '#e8ecf4'); PF(c, [20, 2, 30, -2, 30, 1, 20, 6], '#c8ccd4');
  c.save(); c.strokeStyle = '#8c9098'; c.lineWidth = 2; c.beginPath(); c.arc(0, -2, 18, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.restore();
  if (!o.empty) { E(c, 0, 0, 18, 5, '#ece0c4'); for (let i = 0; i < 6; i++) R(c, -12 + i * 4, -1 + (i % 2), 2, 1, '#c8b080'); }
  c.restore(); if (!o.empty) steam(c, t, x, y - 4 * s, s * 1.2, 5); }
// one huge yam: cut face 3 sun, 5 shaku long (a pale log with root hairs)
function yam(c, x, y, len = 60, r = 5, a = 0) { c.save(); c.translate(x, y); c.rotate(a); R(c, 0, -r, len, r * 2, '#b8a07c'); R(c, 0, -r, len, 2, '#d0bc98'); R(c, 0, r - 2, len, 2, '#987c5c'); for (let i = 0; i < len; i += 7) { L(c, i, -r, i - 2, -r - 2, '#8c7454'); L(c, i + 3, r, i + 1, r + 2, '#8c7454'); } E(c, len, 0, 2, r, '#f0e8d8'); c.restore(); }
// the heap of yams in front of the eaves; k 0..1 how high
function yamHeap(c, x, y, w, k = 1) { const rows = Math.round(12 * k); for (let r = 0; r < rows; r++) { const n = Math.max(2, Math.round((w - r * 6) / 14)); for (let i = 0; i < n; i++) { const xx = x - (w - r * 6) / 2 + i * 14 + (r % 2) * 7; yam(c, xx - 20, y - r * 7, 34, 3.5, (hash(r * 11 + i) - 0.5) * 0.2); } } }
// a big iron cauldron (五斛納釜) on stakes over a fire
function kama(c, t, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); L(c, -18, 14, -14, -2, '#5c4430', 3); L(c, 18, 14, 14, -2, '#5c4430', 3);
  glow(c, 0, 12, 24, 10, '#f8882c', 0.45 + 0.1 * Math.sin(t * 8 + x)); for (let k = 0; k < 4; k++) { const fx = -9 + k * 6, h = 6 + 3 * Math.sin(t * 9 + k + x); PF(c, [fx - 3, 14, fx, 14 - h, fx + 3, 14], k % 2 ? '#f8c040' : '#f8882c'); }
  E(c, 0, -2, 20, 5, '#3c3c40'); PF(c, [-20, -2, 20, -2, 15, 10, -15, 10], '#2c2c30'); E(c, 0, -3, 17, 3, '#8c8070'); c.restore(); steam(c, t, x, y - 6 * s, s * 1.4, 5); }
// a horse, side view, facing right; col: tsukige (pale gold) or ashige (dapple grey)
function horse(c, t, x, y, s = 1, o = {}) { const col = o.col || '#d8c898', dk = shadeCol(col, 0.8), st = o.walk ? Math.floor(t * 5) % 2 : 0;
  c.save(); c.translate(x, y); c.scale((o.flip ? -1 : 1) * s, s);
  for (const [lx, ph] of [[-16, 0], [-10, 1], [10, 1], [16, 0]]) { const d = (ph ^ st) ? 2 : -2; L(c, lx, -14, lx + d, 0, dk, 3); R(c, lx + d - 1, -1, 3, 2, '#2c2420'); }
  E(c, 0, -20, 22, 9, col); E(c, -2, -22, 18, 6, shadeCol(col, 1.06)); PF(c, [16, -24, 24, -38, 30, -38, 34, -32, 30, -30, 22, -18], col); E(c, 31, -33, 5, 3.5, col); R(c, 34, -33, 2, 1, '#2c2420');
  L(c, 22, -38, 14, -24, o.mane || '#3c3028', 3); P(c, 28, -36, '#141010'); PF(c, [-22, -22, -28, -10, -24, -10, -20, -18], o.mane || '#3c3028');
  if (o.dapple) for (let i = 0; i < 10; i++) E(c, -16 + hash(i) * 30, -24 + hash(i + 3) * 8, 1.5, 1.5, '#8c8c90');
  if (o.saddle) { R(c, -8, -30, 14, 4, '#5c2c1c'); R(c, -6, -26, 2, 6, '#c8a048'); R(c, -9, -31, 16, 1, '#c8a048'); }
  c.restore(); }
function rider(c, t, st, x, y, o = {}) { horse(c, t, x, y, o.s || 1, o); robe(c, st, x - (o.flip ? -2 : 2) * (o.s || 1), y - 24 * (o.s || 1), { pose: 'sit', s: (o.s || 1) * 0.9, flip: !!o.flip, blink: blinkOf(t, 5), arm: o.arm }); }
// a fox, side view facing right; o.run, o.hang (held up by the hind legs), o.sit
function fox(c, t, x, y, s = 1, o = {}) { const col = '#c8783c', lt = '#f0d8b8'; c.save(); c.translate(x, y); c.scale((o.flip ? -1 : 1) * s, s);
  if (o.hang) { c.rotate(Math.PI / 2 + Math.sin(t * 3) * 0.1); }
  if (o.sit) { E(c, 0, -8, 6, 8, col); E(c, 1, -5, 3, 5, lt); E(c, 3, -17, 4, 4, col); PF(c, [1, -20, 2, -25, 4, -20], col); PF(c, [5, -20, 7, -25, 8, -20], col); PF(c, [6, -17, 11, -16, 6, -15], col); P(c, 5, -18, '#141010'); PF(c, [-5, -2, -14, -6, -16, 0, -8, 1], col); R(c, -16, -2, 3, 2, lt); c.restore(); return; }
  const st = o.run ? Math.floor(t * 10) % 2 : 0; E(c, 0, -7, 9, 4, col); E(c, 1, -6, 6, 2, lt); for (const [lx, ph] of [[-6, 0], [5, 1]]) { const d = ph ^ st ? 3 : -3; L(c, lx, -5, lx + d, 0, '#5c3018', 2); L(c, lx + 2, -5, lx + 2 - d, 0, '#5c3018', 2); }
  E(c, 10, -10, 4, 3.5, col); PF(c, [8, -12, 9, -17, 11, -12], col); PF(c, [11, -12, 13, -16, 13, -11], col); PF(c, [12, -10, 18, -9, 12, -8], col); P(c, 11, -11, '#141010'); PF(c, [-8, -8, -20, -14 + (o.run ? Math.sin(t * 12) * 2 : 0), -22, -9, -9, -5], col); R(c, -22, -11, 3, 2, lt);
  c.restore(); }

/* ---- places ---- */
// the samurai hall of the Regent's house: dark plank walls, a raised floor, sliding doors; o.sams: how many colleagues sit chatting
function samuraiHall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, '#4c3824'); for (let x = 0; x < W; x += 32) R(c, x, 0, 3, 112, '#3c2c1c'); R(c, 0, 16, W, 5, '#2c2014');
  for (let i = 0; i < 3; i++) { R(c, 40 + i * 90, 30, 70, 72, '#d8c8a8'); for (let k = 1; k < 4; k++) R(c, 40 + i * 90 + k * 17, 30, 1, 72, '#a89878'); R(c, 40 + i * 90, 64, 70, 1, '#a89878'); }
  R(c, 0, 112, W, 4, '#1c140c'); R(c, 0, 116, W, H - 116, '#8c6c44'); for (let i = 0; i < 8; i++) R(c, i * 42, 116, 1, H - 116, '#7c5c38');
  const n = o.sams == null ? 3 : o.sams; for (let i = 0; i < n; i++) sit(c, SAMS[i], 190 + i * 40, 160, { blink: blinkOf(t + i, 4 + i), flip: i === 0 });
}
// a Kyoto street: earthen walls (tsuiji) with tiled caps, a willow, the dusty road
function kyoStreet(c, t, o = {}) {
  VG(c, 0, 0, W, 90, o.winter ? ['#7c8ca0', '#a8b4c0', '#c8ccd0'] : ['#8cacd0', '#b8cce0', '#dce4ea']);
  R(c, 0, 70, W, 50, '#c8b48c'); for (let i = 0; i < 10; i++) R(c, i * 34, 70, 1, 50, '#b0a078'); R(c, 0, 64, W, 8, '#3c3c44'); R(c, 0, 62, W, 2, '#5c5c64');
  const wx = 250; R(c, wx, 40, 5, 80, '#5c4430'); for (let i = 0; i < 9; i++) { const sw = Math.sin(t * 1.2 + i) * 3; L(c, wx + 2, 40, wx - 24 + i * 6 + sw, 96 + (i % 3) * 6, '#6c8c4c', 1); }
  R(c, 0, 120, W, H - 120, '#d8c8a8'); for (let i = 0; i < 30; i++) P(c, hash(i * 3) * W, 122 + hash(i * 7) * 40, '#c0b090');
}
// the New Year feast: low black trays, dishes; o.bowls
function feastHall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c1c10'); R(c, 0, 0, W, 104, '#5c3c24'); for (let x = 0; x < W; x += 40) R(c, x, 0, 4, 104, '#4c2c18'); R(c, 0, 14, W, 5, '#2c1c10');
  for (let i = 0; i < 4; i++) { R(c, 12 + i * 80, 24, 2, 40, '#8c2c1c'); E(c, 13 + i * 80, 66, 6, 4, '#f8d080'); glow(c, 13 + i * 80, 64, 20, 16, '#f8c060', 0.3); }
  R(c, 0, 104, W, 4, '#1c1008'); R(c, 0, 108, W, H - 108, '#a88c5c'); for (let i = 0; i < 6; i++) R(c, i * 56, 108, 1, H - 108, '#987c4c');
}
function tray(c, x, y, o = {}) { R(c, x - 22, y, 44, 4, '#1c1410'); R(c, x - 18, y + 4, 4, 6, '#1c1410'); R(c, x + 14, y + 4, 4, 6, '#1c1410'); E(c, x - 10, y - 2, 6, 2, '#e8e0d0'); R(c, x - 14, y - 4, 8, 2, '#c84c3c'); E(c, x + 8, y - 2, 7, 2, '#c8ccd0'); R(c, x + 4, y - 4, 8, 2, '#d8b060'); }
// the Kamo riverbank in winter: pale stones, the shallow river, bare willows, Mount Hiei beyond
function kamoBank(c, t, o = {}) {
  VG(c, 0, 0, W, 80, ['#8cacd0', '#b8cce0', '#e0e8ec']); PF(c, [0, 72, 40, 54, 90, 64, 150, 40, 210, 60, 260, 46, 320, 62, 320, 80, 0, 80], '#3c4c48'); PF(c, [130, 48, 150, 40, 172, 48], '#7c7c74');
  R(c, 0, 80, W, 22, '#7ca0b8'); for (let i = 0; i < 10; i++) { const x = (hash(i) * W + t * 12) % W; R(c, x, 84 + (i % 3) * 5, 10, 1, '#c8dce8'); }
  R(c, 0, 102, W, H - 102, '#d8d0c0'); for (let i = 0; i < 50; i++) E(c, hash(i * 3) * W, 104 + hash(i * 7) * 50, 3, 2, ['#c8c0b0', '#b8b0a0', '#e8e4dc'][i % 3]);
  for (let i = 0; i < 2; i++) { const wx = 40 + i * 230; R(c, wx, 50, 4, 54, '#4c3c2c'); for (let k = 0; k < 7; k++) L(c, wx + 2, 52, wx - 16 + k * 6, 92 + (k % 2) * 6, '#6c5c4c', 1); }
}
// a winter road through fields: dry reeds, a far ridge, crows; o.lake (Biwa glittering far off), o.dusk
function winterField(c, t, o = {}) {
  VG(c, 0, 0, W, 90, o.dusk ? ['#4c4c6c', '#a8788c', '#e8a878'] : ['#8ca8c8', '#b8c8d8', '#d8dce0']);
  PF(c, [0, 86, 60, 64, 120, 78, 190, 56, 260, 74, 320, 60, 320, 96, 0, 96], o.dusk ? '#4c3c54' : '#5c6470'); if (o.lake) { R(c, 140, 84, 140, 6, '#e8ecf0'); glow(c, 210, 86, 70, 10, '#f8f0d8', 0.35); }
  R(c, 0, 94, W, H - 94, '#b8a070'); for (let i = 0; i < 80; i++) { const x = hash(i * 3) * W, y = 98 + hash(i * 7) * 60; L(c, x, y, x + Math.sin(t + i) * 2, y - 6 - (i % 3) * 2, i % 2 ? '#c8b080' : '#8c7448'); }
  PF(c, [0, 140, 120, 118, 320, 124, 320, 136, 140, 132, 0, 152], '#d0c098');
  for (let i = 0; i < 3; i++) { const cx = (60 + i * 90 + t * 8) % 340 - 10, cy = 30 + i * 8 + Math.sin(t * 3 + i) * 3; L(c, cx - 4, cy, cx, cy - 2, '#1c1c1c', 2); L(c, cx, cy - 2, cx + 4, cy, '#1c1c1c', 2); }
}
// Takashima on Lake Biwa, an overcast morning: grey water like a dull mirror, pines on the shore, thatched huts
function takashima(c, t, o = {}) {
  VG(c, 0, 0, W, 80, ['#7c8490', '#9ca4ac', '#b8bcc0']); R(c, 0, 70, W, 40, '#8c949c'); for (let i = 0; i < 12; i++) { const x = (hash(i) * W + t * 5) % W; R(c, x, 74 + (i % 4) * 8, 14, 1, '#a8b0b8'); }
  R(c, 0, 108, W, H - 108, '#a89c7c'); for (let i = 0; i < 5; i++) { const px = 20 + i * 70; R(c, px, 60, 4, 50, '#3c2c20'); for (let k = 0; k < 3; k++) E(c, px + 2 + (k - 1) * 10, 58 - k * 8, 14, 5, '#2c3c2c'); }
  for (let i = 0; i < 2; i++) { const hx = 230 + i * 50; R(c, hx, 90, 34, 20, '#6c5c44'); PF(c, [hx - 4, 92, hx + 17, 76, hx + 38, 92], '#8c7c54'); }
}
// the night room in Toshihito's house: a lamp on its stand, the partitioned window (shitomi), Goi under the thick yellow quilt
function nightRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 0, W, 110, '#2c2014'); for (let x = 0; x < W; x += 30) R(c, x, 0, 2, 110, '#241a10');
  R(c, 180, 20, 110, 70, '#3c2c1c'); for (let i = 0; i < 6; i++) R(c, 180, 20 + i * 12, 110, 1, '#2c2014'); for (let i = 0; i < 8; i++) R(c, 180 + i * 14, 20, 1, 70, '#2c2014');
  if (o.open) { R(c, 180, 20, 110, 70, o.dawn ? '#c8c4bc' : '#0c1020'); }
  R(c, 0, 110, W, 4, '#140c06'); R(c, 0, 114, W, H - 114, '#7c6c44');
  R(c, 60, 72, 3, 44, '#3c2c1c'); E(c, 61, 70, 7, 3, '#5c4430'); glow(c, 61, 66, 50, 40, '#f8b050', 0.3 + 0.05 * Math.sin(t * 6)); E(c, 61, 66, 2, 3 + Math.sin(t * 9), '#f8e0a0');
  if (o.goi !== false) { const br = Math.round(Math.sin(t * 1.6) * 1.5); R(c, 100, 118 - br, 120, 22 + br, '#d8b84c'); R(c, 100, 118 - br, 120, 3, '#e8d070'); for (let i = 0; i < 4; i++) L(c, 110 + i * 28, 122, 112 + i * 28, 138, '#c0a040'); E(c, 92, 120, 9, 8, '#e4c4a4'); E(c, 92.5, 126, 2.5, 2, '#d85848'); R(c, 84, 110, 14, 6, '#2c2c2c'); R(c, 76, 122, 10, 6, '#e8dcc8'); }
}
// the yard of the Tsuruga house in the morning: the eaves, mats, the yam heap (o.heap 0..1), cauldrons (o.kama), maids (o.maids), steam haze (o.haze)
function imoYard(c, t, o = {}) {
  VG(c, 0, 0, W, 60, ['#a8b8c8', '#c8d0d8', '#e0e0dc']); R(c, 0, 0, W, 30, '#3c2c1c'); PF(c, [0, 30, 320, 30, 320, 44, 0, 44], '#5c4430'); for (let i = 0; i < 16; i++) R(c, i * 20, 30, 2, 14, '#3c2c1c');
  R(c, 0, 44, W, 6, '#2c2014'); R(c, 0, 50, W, H - 50, '#c8b898'); for (let i = 0; i < 40; i++) P(c, hash(i * 3) * W, 52 + hash(i * 7) * 100, '#b0a080');
  if (o.heap) { R(c, 20, 118, 200, 8, '#a89060'); yamHeap(c, 120, 116, 190, o.heap); }
  if (o.kama) { for (let i = 0; i < 3; i++) kama(c, t, 236 + i * 30, 112 + (i % 2) * 8, 0.9); }
  if (o.maids) { for (let i = 0; i < 3; i++) robe(c, MAIDS[i], 230 + i * 30 + Math.sin(t * 2 + i) * 6, 150, { f: walk(t + i), flip: i % 2 === 0, s: 0.8 }); }
  if (o.haze) { c.save(); c.globalAlpha = 0.25 * o.haze; R(c, 0, 0, W, H, '#c8c8c8'); c.restore(); }
}
// the breakfast room: a low table, the silver pots (o.n), Arihito and Toshihito, Goi
function breakfast(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c2c1c'); R(c, 0, 0, W, 100, '#5c4430'); for (let x = 0; x < W; x += 36) R(c, x, 0, 3, 100, '#4c3424'); R(c, 0, 100, W, H - 100, '#a88c5c');
  R(c, 220, 16, 90, 70, '#d8d0c0'); glow(c, 264, 50, 60, 40, '#f8f0d8', 0.3);
  if (o.behind) o.behind(); // the people sit behind the low table, the table hides their laps
  R(c, 40, 118, 240, 8, '#1c1410'); R(c, 46, 126, 6, 24, '#1c1410'); R(c, 268, 126, 6, 24, '#1c1410');
  const n = o.n || 1; for (let i = 0; i < n; i++) sage(c, t, (o.px || 200) + i * 40, 104, 0.8, { empty: false });
}
