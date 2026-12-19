/* ================= 文庫 #024 死後の恋: helpers, cast, places, props & portraits (Vladivostok / Ussuri, 1918) ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - w / 2, y - 14, x + w / 2, y + 14]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 5) % 4;
const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; };
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });
function fig(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '', weapon: o.weapon || null }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function sil(c, st, x, y, o = {}, col = '#06060c') { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null }), col, 'sl' + st.id + col + (o.f == null ? -1 : o.f) + (o.arm || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- cast ---- */
const KOR = { id: 'ko', spk: 'kor', top: 'jacket', coat: '#24222c', coat2: '#1c1a22', shirt: '#b8b0a0', tie: '#4c2c2c', pants: '#24222c', shoes: '#141414', skin: '#e4ccbc', hair: '#d8d8d4', hairStyle: 'long' }; // Kornikov now: 24, white-haired, in a shabby old tail-coat
const KOR_Y = { id: 'ky', spk: 'kor', top: 'uniform', coat: '#7c7858', coat2: '#646044', pants: '#5c5840', shoes: '#2c2418', skin: '#c89c78', hair: '#1c140c', hat: 'cap', hatCol: '#5c5840', heavy: true }; // Kornikov three months ago: plump, dark, a White private
const RYA = { id: 'ry', spk: 'rya', top: 'uniform', coat: '#8c8460', coat2: '#746c4c', pants: '#5c5840', shoes: '#2c2418', skin: '#d0a07c', hair: '#6c4424', hat: 'cap', hatCol: '#6c6448' };   // Lyatnikov: 17-18, slight, sunburnt
const SOLD = i => ({ id: 'sd' + i, top: 'uniform', coat: ['#7c7858', '#847c5c', '#6c6c50'][i % 3], pants: '#5c5840', shoes: '#2c2418', skin: ['#e0c0a0', '#d8b494', '#e8c8a8'][i % 3], hair: ['#3c2c1c', '#8c6c3c', '#1c1410'][i % 3], hat: 'cap', hatCol: '#5c5840', moustache: i % 2 === 0 });
const OFFI = { id: 'jo', top: 'uniform', coat: '#5c5434', coat2: '#4c442c', pants: '#5c5434', shoes: '#1c1410', skin: '#e4c4a0', hair: '#141418', hat: 'police', hatCol: '#4c442c', badge: true };       // the Japanese officer: khaki, peaked cap
const TOWN = [0, 1, 2, 3].map(i => ({ id: 'tw' + i, top: i === 2 ? 'dress' : 'jacket', coat: ['#3c3430', '#2c3440', '#5c3c4c', '#4c4c3c'][i], shirt: '#c8c0b0', pants: '#2c2c2c', shoes: '#141414', skin: ['#ecd0bc', '#e0c4a8', '#f0d4c0', '#d8bca0'][i], hair: ['#8c6c3c', '#2c2420', '#c8a060', '#5c5c5c'][i], hat: i === 1 ? 'fedora' : null, hatCol: '#24242c' }));
const PAPA = { id: 'pa', top: 'jacket', coat: '#1c1c2c', shirt: '#f0ece4', tie: '#c8a848', pants: '#1c1c2c', shoes: '#0c0c0c', skin: '#ecd4c0', hair: '#7c6040', moustache: true };
const MAMA = { id: 'ma', top: 'dress', coat: '#e8dce8', skin: '#f4dccc', hair: '#a87c4c', shoes: '#c8c0c8' };

/* ---- places ---- */
function sky(c, k) { const cols = { day: ['#5c8cc8', '#8cb4e0', '#d0e4f0'], dusk: ['#2c2448', '#7c4c5c', '#e0905c'], night: ['#04060e', '#0a0e1e', '#141c30'], grey: ['#5c6470', '#8c949c', '#b8bcc0'], snow: ['#2c3444', '#4c5464', '#7c8490'] }[k]; VG(c, 0, 0, W, 150, cols); }
function stars(c, t, n = 60, yMax = 120) { for (let i = 0; i < n; i++) { const tw = 0.5 + 0.5 * Math.sin(t * (1 + hash(i) * 2) + i); P(c, (hash(i * 3) * W) | 0, (hash(i * 7) * yMax) | 0, DA('#f0f0ff', 0.3 + 0.6 * tw * hash(i * 11))); } }
function snowFall(c, t, n = 40) { for (let i = 0; i < n; i++) { const u = fr(t * (0.08 + hash(i) * 0.06) + hash(i * 5)); R(c, ((hash(i * 9) * W + Math.sin(t + i) * 8 + u * 30) % W) | 0, (u * 170) | 0, 2, 2, DA('#f0f4f8', 0.7)); } }
function onion(c, x, y, s = 1, col = '#5c8c6c') { R(c, x - 6 * s, y, 12 * s, 26 * s, '#d8d0c0'); E(c, x, y - 4 * s, 9 * s, 9 * s, col); PF(c, [x - 6 * s, y - 8 * s, x, y - 22 * s, x + 6 * s, y - 8 * s], col); R(c, x - 0.5, y - 30 * s, 1, 9 * s, '#c8a848'); R(c, x - 3 * s, y - 27 * s, 6 * s, 1, '#c8a848'); }
function street(c, t, o = {}) { // Svetlanskaya, Vladivostok: stone fronts, an onion dome, tram wires, winter
  sky(c, o.night ? 'night' : 'snow'); if (o.night) stars(c, t, 30, 60);
  onion(c, 250, 58, 1.2, '#4c7c6c');
  const fr0 = [[0, 40, 70, '#8c8478'], [70, 52, 60, '#a8907c'], [130, 36, 80, '#7c7c84'], [210, 60, 50, '#988474'], [260, 46, 70, '#847c70']];
  for (const [x, y, w, col] of fr0) { R(c, x, y, w, 150 - y, col); R(c, x, y, w, 4, shadeCol(col, 1.2)); for (let r = 0; r < 3; r++) for (let i = 0; i < Math.floor(w / 16); i++) { const wx = x + 5 + i * 16, wy = y + 12 + r * 24; if (wy > 128) continue; R(c, wx, wy, 8, 12, o.night && hash(x + i + r * 7) > 0.5 ? '#f8d888' : '#3c4454'); R(c, wx - 1, wy - 2, 10, 2, shadeCol(col, 1.3)); } }
  L(c, 0, 48, W, 44, '#2c2c34'); L(c, 0, 52, W, 49, '#2c2c34');
  R(c, 0, 150, W, H - 150, o.night ? '#3c4050' : '#c8ccd4'); R(c, 0, 150, W, 2, '#9ca0a8'); for (let i = 0; i < 8; i++) R(c, i * 44 + 10, 170, 22, 2, DA('#8c909c', 0.5));
  snowFall(c, t, o.night ? 20 : 40);
}
function restaurant(c, t, o = {}) { // the little restaurant: dark panels, a tiled pechka glowing, frosted window, table with a lamp
  R(c, 0, 0, W, H, '#2c1c18'); for (let x = 0; x < W; x += 24) { R(c, x, 0, 22, 140, '#3c261e'); R(c, x + 22, 0, 2, 140, '#24140e'); }
  R(c, 0, 0, W, 18, '#1c100c'); R(c, 0, 16, W, 3, '#5c3c24');
  // window with snow
  R(c, 20, 30, 70, 64, '#5c3c24'); VG(c, 24, 34, 62, 56, ['#3c4c64', '#6c7c94', '#9ca8b8']); for (let i = 0; i < 10; i++) { const u = fr(t * 0.1 + hash(i)); R(c, 26 + hash(i * 3) * 56, 36 + u * 50, 2, 2, '#f0f4f8'); } R(c, 54, 34, 2, 56, '#5c3c24'); R(c, 24, 60, 62, 2, '#5c3c24'); R(c, 24, 84, 62, 6, DA('#f0f4f8', 0.6));
  // pechka
  R(c, 236, 26, 64, 124, '#d8d0c0'); for (let r = 0; r < 10; r++) for (let i = 0; i < 4; i++) R(c, 238 + i * 15 + (r % 2) * 7, 28 + r * 12, 13, 10, ['#e8e0d0', '#c8d0d8', '#e0d8c8'][(r + i) % 3]); R(c, 252, 112, 32, 22, '#1c1410'); const fl = 0.7 + 0.3 * Math.sin(t * 9) * Math.sin(t * 5.3); E(c, 268, 126, 12, 6 * fl, '#f8a83c'); E(c, 268, 128, 7, 3 * fl, '#fff0b0'); glow(c, 268, 120, 80, 60, '#f8a858', 0.25 * fl);
  // lamp + table
  if (!o.noTable) { const tx = o.tx || 160; R(c, tx - 1, 20, 2, 26, '#3c2c1c'); PF(c, [tx - 14, 46, tx - 8, 36, tx + 8, 36, tx + 14, 46], '#c8a048'); glow(c, tx, 60, 110, 70, '#f8d888', 0.28); R(c, tx - 70, 132, 140, 8, '#5c3424'); R(c, tx - 70, 132, 140, 2, '#e8e0d0'); R(c, tx - 64, 140, 6, 22, '#3c2418'); R(c, tx + 58, 140, 6, 22, '#3c2418');
    R(c, tx + 30, 116, 6, 16, '#2c5c3c'); R(c, tx + 31, 110, 4, 6, '#2c5c3c'); R(c, tx + 31, 118, 4, 6, DA('#f0ece0', 0.6)); R(c, tx - 40, 124, 8, 8, DA('#e8f0f8', 0.6)); R(c, tx - 40, 128, 8, 4, DA('#f8e8a8', 0.6)); }
  R(c, 0, 150, W, H - 150, '#1c120c'); for (let x = 0; x < W; x += 32) R(c, x, 150, 1, H - 150, '#2c1c14');
}
function village(c, t, o = {}) { // Ussuri village: log izbas, a summer evening
  sky(c, o.k || 'dusk'); E(c, 260, 70, 16, 16, DA('#f8c878', 0.5));
  for (let i = 0; i < 4; i++) { const x = 10 + i * 82, y = 128 - (i % 2) * 4; R(c, x, y - 36, 56, 36, '#6c4c30'); for (let r = 0; r < 6; r++) R(c, x, y - 36 + r * 6, 56, 1, '#4c3420'); PF(c, [x - 6, y - 36, x + 28, y - 58, x + 62, y - 36], '#4c3c34'); R(c, x + 20, y - 26, 14, 12, i % 2 ? '#f8d888' : '#2c2430'); R(c, x + 19, y - 27, 16, 1, '#c8b890'); smoke(c, x + 40, y - 52, t, i); }
  R(c, 0, 128, W, H - 128, '#4c5c34'); R(c, 0, 128, W, 2, '#3c4c28'); for (let i = 0; i < 30; i++) L(c, hash(i) * W, 132 + hash(i * 3) * 20, hash(i) * W + 2, 128 + hash(i * 3) * 20, '#5c6c3c');
}
function stable(c, t, o = {}) { // the stable at dusk: plank wall, a horse's head, hay
  sky(c, 'dusk'); R(c, 0, 40, 200, 110, '#5c3c24'); for (let i = 0; i < 20; i++) R(c, i * 10, 40, 1, 110, '#3c2414'); PF(c, [-10, 40, 100, 14, 210, 40], '#3c2c24');
  R(c, 30, 70, 50, 50, '#1c120c'); const nod = Math.sin(t * 1.3) * 2; E(c, 52, 84 + nod, 9, 12, '#7c4c2c'); E(c, 52, 96 + nod, 6, 6, '#6c3c24'); E(c, 48, 80 + nod, 1.5, 1.5, '#141010'); PF(c, [46, 72 + nod, 48, 66 + nod, 50, 72 + nod], '#7c4c2c');
  for (let i = 0; i < 6; i++) E(c, 120 + i * 14, 146, 12, 6, i % 2 ? '#c8a84c' : '#b8983c');
  R(c, 0, 150, W, H - 150, '#4c3c28'); glow(c, 260, 60, 100, 70, '#f8a85c', 0.2);
}
function steppe(c, t, o = {}) { // the endless summer grassland, the white rail line, the round forest
  sky(c, o.k || 'day'); for (let i = 0; i < 4; i++) { const x = (hash(i) * 400 + t * 3) % 420 - 50; E(c, x, 30 + i * 9, 30, 6, DA('#f8f8f8', 0.6)); }
  R(c, 0, 108, W, 50, o.k === 'dusk' ? '#4c4c2c' : '#6c8c3c'); L(c, 0, 112, W, 106, '#e8ecf0', 1);
  if (o.spire !== false) { R(c, 40, 84, 3, 22, '#7c7c84'); PF(c, [38, 86, 41.5, 72, 45, 86], '#5c6c7c'); R(c, 41, 68, 1, 5, '#c8a848'); }
  const fx = o.fx || 210, fy = 104; if (o.forest !== false) { for (let i = 0; i < 9; i++) E(c, fx - 40 + (i % 5) * 20, fy - 10 - Math.floor(i / 5) * 12 - Math.sin(i) * 3, 18, 14, i % 2 ? '#2c5c2c' : '#3c6c34'); E(c, fx, fy - 18, 46, 18, '#2c5c2c'); for (let i = 0; i < 8; i++) E(c, fx - 32 + i * 9, fy - 30 - Math.sin(i * 1.7) * 4, 6, 3, DA('#8cc86c', 0.5 + 0.3 * Math.sin(t * 2 + i))); if (o.flash) for (let i = 0; i < 6; i++) if (hash(Math.floor(t * 12) + i) > 0.6) E(c, fx - 30 + hash(i * 3 + Math.floor(t * 12)) * 60, fy - 20 + hash(i * 5) * 14, 3, 2, '#fff4b0'); }
  R(c, 0, 150, W, H - 150, '#4c6c2c');
  for (let i = 0; i < 60; i++) { const x = (i * 5.5) % W, h = 18 + hash(i) * 22, sw = Math.sin(t * 1.6 + i * 0.4) * 3; L(c, x, 158, x + sw, 158 - h, i % 3 ? '#5c7c34' : '#7c9c44', 2); }
}
function forestNight(c, t, o = {}) { // inside the forest: starlight through the canopy, trunks, old cut stones, leaf litter
  R(c, 0, 0, W, H, '#04060c'); stars(c, t, 40, 50); E(c, 160, 20, 200, 40, '#0a0e16');
  const fire = o.fire || 0, fl = fire * (0.75 + 0.25 * Math.sin(t * 11) * Math.sin(t * 6.7));
  const TR = [[30, 16], [84, 12], [236, 13], [290, 18], [126, 9], [196, 10]];
  for (const [x, w] of TR) { const lit = fire ? Math.max(0, 1 - Math.abs(x - 160) / 180) * fl : 0; R(c, x - w / 2, 0, w, 154, lit > 0.1 ? shadeCol('#4c3424', 0.6 + lit) : '#1c2232'); R(c, x - w / 2, 0, 2, 154, lit > 0.1 ? DA('#f8a848', lit * 0.5) : '#3c4c64'); }
  for (let i = 0; i < 14; i++) E(c, hash(i) * W, 10 + hash(i * 3) * 30, 30, 14, '#06080c');
  R(c, 0, 150, W, H - 150, fire ? shadeCol('#3c2414', 0.6 + fl * 0.6) : '#1c1c24'); for (let i = 0; i < 40; i++) E(c, hash(i * 7) * W, 152 + hash(i) * 30, 3, 1.5, fire ? DA('#a8643c', 0.6) : '#1c1810');
  R(c, 60, 140, 26, 12, fire ? '#7c7468' : '#2c2c30'); R(c, 250, 144, 30, 10, fire ? '#7c7468' : '#24242c');
  if (fire) { glow(c, 160, 150, 160, 80, '#f88c3c', 0.35 * fl); }
}
function leafFire(c, t, x, y, k = 1) { for (let i = 0; i < 9; i++) { const u = fr(t * 1.8 + i / 9), h = (6 + 14 * (1 - u)) * k; E(c, x + (i - 4) * 4 * k + Math.sin(t * 7 + i) * 2, y - u * 18 * k, 3 * k * (1 - u) + 1, h / 3, i % 3 ? '#f8a83c' : '#fff0a0'); } E(c, x, y, 20 * k, 4, '#c8501c'); }
function boundTree(c, x, y, s = 1) { // a comrade bound to a trunk: dark, far, only a shape against the firelight
  c.save(); c.globalAlpha = 0.85; E(c, x, y - 40 * s, 4 * s, 4.5 * s, '#0a0608'); R(c, x - 4 * s, y - 36 * s, 8 * s, 18 * s, '#0a0608'); L(c, x - 4 * s, y - 34 * s, x - 9 * s, y - 46 * s, '#0a0608', 2); L(c, x + 4 * s, y - 34 * s, x + 9 * s, y - 46 * s, '#0a0608', 2); R(c, x - 3 * s, y - 18 * s, 2 * s, 14 * s, '#0a0608'); R(c, x + 1 * s, y - 18 * s, 2 * s, 14 * s, '#0a0608'); R(c, x - 6 * s, y - 30 * s, 12 * s, 2, '#5c4c3c'); c.restore();
}
function jewel(c, x, y, col, t, i = 0, s = 1, dirty = 0) { const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7); PF(c, [x, y - 3 * s, x + 3 * s, y, x, y + 3 * s, x - 3 * s, y], col); P(c, x - 1, y - 1, '#ffffff'); if (dirty) { c.save(); c.globalAlpha = dirty; E(c, x + 1, y + 1, 2.5 * s, 2 * s, '#2c0c0c'); c.restore(); } if (tw > 0.85) { L(c, x - 5 * s, y, x + 5 * s, y, DA('#ffffff', tw - 0.5)); L(c, x, y - 5 * s, x, y + 5 * s, DA('#ffffff', tw - 0.5)); } }
const JCOL = ['#e8f4ff', '#e82c3c', '#2c5ce8', '#f8c83c', '#e8f4ff', '#c82c5c', '#3c8ce8'];
function jewelBox(c, x, y, t, o = {}) { // the old leather case with the gold clasp; o.open 0..1; o.dirty darkens the stones
  const op = o.open == null ? 1 : o.open, s = o.s || 1;
  c.save(); c.translate(x, y); c.scale(s, s);
  R(c, -30, -6, 60, 20, '#5c3420'); R(c, -30, -6, 60, 2, '#7c4c2c'); R(c, -28, 12, 56, 2, '#3c2014');
  if (op > 0) { R(c, -27, -4, 54, 14, '#4c0c14'); for (let i = 0; i < 26; i++) jewel(c, -23 + (i % 9) * 5.7, -1 + Math.floor(i / 9) * 4.5, JCOL[i % 7], t, i, 0.8, o.dirty || 0); if (o.glow !== false) glow(c, 0, 2, 50, 26, '#f8f0d8', 0.25 * op); }
  const lh = 20 * (1 - op); R(c, -30, -6 - (op > 0 ? 18 * op : 0) - (op > 0 ? 0 : 0), 60, op > 0 ? 4 : lh + 2, '#6c3c24'); R(c, -3, op > 0 ? -26 * op : -8, 6, 4, '#d8b048');
  c.restore();
}
function pechkaWarm(c, a) { if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = '#f8a858'; c.globalCompositeOperation = 'multiply'; c.fillRect(0, 0, W, H); c.restore(); } }
function clock(c, x, y, r, h, m, col = '#f0ece0') { E(c, x, y, r + 2, r + 2, '#3c2c1c'); E(c, x, y, r, r, col); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; P(c, x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2), '#3c2c2c'); } const ha = ((h % 12) + m / 60) / 12 * TAU - Math.PI / 2, ma = m / 60 * TAU - Math.PI / 2; L(c, x, y, x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5, '#1c1414', 2); L(c, x, y, x + Math.cos(ma) * r * 0.8, y + Math.sin(ma) * r * 0.8, '#1c1414', 1); }
function mapBoard(c, t, o = {}) { // map: Vladivostok, Nikolsk, the Ussuri village, the detour east, the round forest
  R(c, 0, 0, W, H, '#1c1810'); R(c, 24, 26, 272, 128, '#d8c8a0'); R(c, 24, 26, 272, 2, '#f0e4c4'); for (let i = 0; i < 9; i++) R(c, 24 + i * 34, 26, 1, 128, DA('#a89878', 0.5));
  PF(c, [24, 154, 24, 128, 70, 132, 100, 144, 120, 154], '#7cacc8'); // the sea (Amur Bay) bottom-left
  L(c, 92, 142, 120, 104, '#5c4c3c', 2); L(c, 120, 104, 150, 52, '#5c4c3c', 2); for (let i = 0; i < 10; i++) { const u = i / 10; R(c, lerp(92, 150, u) - 1, lerp(142, 52, u) - 1, 3, 1, '#3c3020'); } // railway north
  const P_ = (x, y, name, col = '#3c2c1c', dx = 8, dy = -8) => { E(c, x, y, 4, 4, col); E(c, x, y, 2, 2, '#f0e4c4'); TX(c, name, x + dx, y + dy, col, 16, null); };
  P_(92, 142, 'ウラジオストク', '#3c2c1c', 8, -12); P_(120, 104, 'ニコリスク', '#3c2c1c', 10, -8); P_(150, 52, 'ウスリ村', '#3c2c1c', 8, 2);
  if (o.red) { for (let i = 0; i < 3; i++) { const u = 0.25 + i * 0.22; const x = lerp(120, 150, u), y = lerp(104, 52, u); R(c, x - 6, y - 3, 12, 6, '#c82c2c'); } TX(c, '赤軍', 70, 64, '#c82c2c', 16, null); }
  if (o.route) { const k = o.route, pts = [150, 52, 200, 60, 232, 90, 214, 118, 150, 114]; let n = Math.floor(k * 4 * 10) / 10; for (let s = 0; s < 4; s++) { const u = Math.max(0, Math.min(1, n - s)); if (u <= 0) break; for (let j = 0; j < 12 * u; j++) { const v = j / 12; R(c, lerp(pts[s * 2], pts[s * 2 + 2], v), lerp(pts[s * 2 + 1], pts[s * 2 + 3], v), 2, 2, '#2c4c8c'); } } if (k > 0.95) { E(c, 150, 114, 6, 6, '#2c5c2c'); TX(c, '森', 156, 116, '#2c5c2c', 16, null); TX(c, '十四日目', 220, 126, '#2c4c8c', 16, null); } }
}
function familyCard(c, t, o = {}) { // diagram: the Tsar's family — four daughters and one son
  R(c, 0, 0, W, H, '#140c10'); glow(c, 160, 90, 150, 80, '#c8a048', 0.12); R(c, 20, 30, 280, 126, '#2c1c1c'); R(c, 22, 32, 276, 122, '#3c2824'); R(c, 22, 32, 276, 2, '#c8a048');
  const crownS = (x, y) => { R(c, x - 6, y, 12, 4, '#d8b048'); PF(c, [x - 6, y, x - 6, y - 5, x - 3, y - 2, x, y - 6, x + 3, y - 2, x + 6, y - 5, x + 6, y], '#d8b048'); };
  crownS(118, 46); TX(c, '皇帝', 104, 52, '#f0e4c8', 16, null); TX(c, '皇后', 186, 52, '#f0e4c8', 16, null); L(c, 140, 62, 180, 62, '#c8a048'); L(c, 160, 62, 160, 76, '#c8a048'); L(c, 48, 76, 278, 76, '#c8a048');
  const kids = [['オルガ', 0], ['タチアナ', 0], ['マリア', 0], ['アナスタシヤ', 0], ['アレクセイ', 1]];
  const hi = o.hi || 0;
  kids.forEach(([n, boy], i) => { const x = 36 + i * 54, k = sg(t, 0.3 + i * 0.25, 0.6 + i * 0.25); if (k <= 0) return; c.save(); c.globalAlpha = k; L(c, x + 12, 76, x + 12, 86, '#c8a048'); E(c, x + 12, 100, 9, 10, boy ? '#3c4c7c' : '#7c3c5c'); E(c, x + 12, 94, 5, 5, '#f0d8c4'); if (!boy) E(c, x + 12, 91, 6, 3, '#a8784c'); else R(c, x + 7, 88, 10, 3, '#8c6c4c');
    const sz = 16; const sp = textSpr(n, sz, '#f0e4c8'); const nx = Math.max(26, Math.min(294 - sp.width, x + 12 - sp.width / 2)); TX(c, n, nx, i % 2 ? 132 : 112, boy ? '#a8c8f8' : (i === 3 && hi ? '#f8d888' : '#f0e4c8'), sz, null); c.restore(); });
  if (o.son) { const k = eOut(sg(t, o.son, o.son + 0.4)); if (k > 0) { c.save(); c.globalAlpha = k; R(c, 248, 84, 32, 30, DA('#a8c8f8', 0.0)); L(c, 244, 82, 284, 82, '#a8c8f8'); L(c, 244, 118, 284, 118, '#a8c8f8'); L(c, 244, 82, 244, 118, '#a8c8f8'); L(c, 284, 82, 284, 118, '#a8c8f8'); c.restore(); } }
}
function timeline(c, t, o = {}) { // diagram: 1918 → 1922 → 1928
  R(c, 0, 0, W, H, '#0c0c14'); L(c, 40, 104, 290, 104, '#8c8ca8', 2);
  const ev = [[72, '一九一八', '一家の死'], [162, '一九二二', '名乗り出る'], [252, '一九二八', '死後の恋']];
  ev.forEach(([x, y, s], i) => { const k = eOut(sg(t, (o.t0 || 0) + i * (o.gap || 1.2), (o.t0 || 0) + i * (o.gap || 1.2) + 0.4)); if (k <= 0 || i >= (o.n || 3)) return; c.save(); c.globalAlpha = k; E(c, x, 104, 5, 5, i === 2 ? '#c83c3c' : '#c8a048'); TX(c, y, x - 32, 66, '#f0e4c8', 16, null); TX(c, s, x - 4 - textSpr(s, 16, '#fff').width / 2 + 4, 116, i === 2 ? '#f8a8a8' : '#c8c8d8', 16, null); c.restore(); });
}
function voiceDiagram(c, t, o = {}) { // diagram: the man speaks, the listener never does; between them only words and the jewels
  R(c, 0, 0, W, H, '#100c10'); glow(c, 160, 100, 140, 70, '#5c3c5c', 0.2);
  fig(c, KOR, 80, 150, { s: 1.4, f: -1, arm: 'reach', expr: 'normal' }); sil(c, OFFI, 250, 150, { s: 1.4, flip: true }, '#3c3c4c');
  for (let i = 0; i < 4; i++) { const u = fr(t * 0.5 + i / 4); E(c, 110 + u * 100, 70, 2 + u * 6, 3 + u * 8, DA('#f8e8b0', 0.6 * (1 - u))); }
  TX(c, '……', 238, 56, '#8c8ca8', 16, null);
  jewelBox(c, 160, 132, t, { s: 1.0, dirty: 0.7 });
  if (o.q) { const b = Math.sin(t * 3) * 2; TX(c, '？', 152, 92 + b, '#f8e8b0', 32, null); }
}

/* ---- portraits (48x48) — the same faces drive the close-ups, the subtitle window and the thumbnails ---- */
function ruFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418';
    if (o.longHair) { PF(c, [10, 20, 12, 8, 20, 4, 30, 4, 37, 9, 39, 22, 40, 40, 34, 42, 35, 24, 14, 24, 13, 42, 7, 40], hc); }
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar === 'tunic') { R(c, 17, 35, 14, 5, o.cloth); R(c, 17, 35, 14, 1, shadeCol(o.cloth, 1.4)); for (let i = 0; i < 2; i++) R(c, 30, 41 + i * 3, 2, 2, '#8c7c4c'); L(c, 8, 38, 12, 37, shadeCol(o.cloth, 0.7)); }
    else if (o.collar === 'tie') { PF(c, [17, 37, 24, 46, 31, 37], o.shirt || '#d8d0c0'); PF(c, [22, 39, 24, 37, 26, 39, 25, 48, 23, 48], o.tie || '#4c2c2c'); L(c, 17, 37, 22, 48, shadeCol(o.cloth, 1.5)); L(c, 31, 37, 26, 48, shadeCol(o.cloth, 1.5)); }
    R(c, 19, 31, 10, 7, sk2);
    if (o.round) { E(c, 24, 22, 13, 14, sk2); E(c, 23.5, 21.5, 12.5, 13.5, sk); } else if (o.gaunt) { E(c, 24, 22, 11, 14.5, sk2); E(c, 23.5, 21.5, 10.5, 14, sk); L(c, 15, 26, 17, 31, sk2); L(c, 33, 26, 31, 31, sk2); } else { E(c, 24, 22, 11.5, 14, sk2); E(c, 23.5, 21.5, 11, 13.5, sk); }
    if (o.hair === 'cap') { R(c, 12, 9, 24, 6, hc); R(c, 11, 8, 26, 6, o.capCol); E(c, 24, 8, 13, 4, o.capCol); R(c, 11, 13, 26, 2, shadeCol(o.capCol, 0.7)); PF(c, [10, 15, 38, 15, 40, 18, 8, 18], shadeCol(o.capCol, 0.5)); R(c, 22, 9, 4, 3, '#c8a848'); E(c, 24, 10.5, 1.2, 1.2, '#e8d878'); }
    else if (o.hair === 'wild') { for (let i = 0; i < 10; i++) E(c, 11 + i * 2.9, 8 + (i % 3) * 1.5, 4, 4.5, i % 2 ? hc : shadeCol(hc, 0.85)); E(c, 10, 16, 3, 7, hc); E(c, 38, 16, 3, 7, hc); E(c, 9, 24, 2, 4, hc); E(c, 39, 24, 2, 4, hc); PF(c, [13, 14, 17, 10, 31, 10, 35, 14, 30, 12, 18, 12], hc); }
    else if (o.hair === 'short') { PF(c, [12, 18, 12, 10, 18, 6, 32, 6, 36, 10, 36, 18, 33, 12, 21, 11, 15, 14], hc); }
    else if (o.hair === 'soft') { PF(c, [12, 22, 12, 10, 18, 5, 31, 5, 37, 10, 37, 22, 34, 13, 27, 10, 24, 13, 17, 11, 14, 14], hc); L(c, 24, 6, 23, 12, shadeCol(hc, 1.3)); }
    E(c, 12, 22, 2, 3, sk2); E(c, 36, 22, 2, 3, sk2);
    const by = 16;
    if (o.brow === 'wild') { L(c, 15, by + 1, 21, by - 1, hc === '#141418' ? '#1c1418' : shadeCol(hc, 0.8), 2); L(c, 27, by - 1, 33, by + 1, hc === '#141418' ? '#1c1418' : shadeCol(hc, 0.8), 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 2, 21, by, '#3c2c20', 1); L(c, 27, by, 33, by + 2, '#3c2c20', 1); }
    else if (o.brow === 'fine') { L(c, 16, by, 21, by - 1, '#5c3c24', 1); L(c, 27, by - 1, 32, by, '#5c3c24', 1); }
    else { L(c, 15, by, 21, by - 1, '#2c2420', 2); L(c, 27, by - 1, 33, by, '#2c2420', 2); }
    const ey = by + 4, iris = o.iris || '#3c5c7c';
    for (const x0 of [16, 27]) {
      if (o.blink === 2 && !o.stare) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.stare) { R(c, x0, ey - 1, 5, 4, '#f0f0f4'); R(c, x0 + 1, ey, 3, 3, iris); P(c, x0 + 2, ey + 1, '#0c0c10'); L(c, x0, ey - 2, x0 + 4, ey - 2, '#1c1418'); }
      else if (o.eye === 'wild') { R(c, x0, ey - 1, 5, 3, '#f0ece4'); R(c, x0 + 2, ey, 2, 2, iris); P(c, x0 + 2, ey, '#0c0c10'); L(c, x0, ey - 2, x0 + 4, ey - 2, '#1c1418'); L(c, x0, ey + 3, x0 + 4, ey + 3, sk2); }
      else if (o.eye === 'big') { R(c, x0, ey - 1, 5, 3, '#f4f4f8'); R(c, x0 + 1, ey - 1, 3, 3, iris); P(c, x0 + 2, ey, '#0c0c10'); P(c, x0 + 1, ey - 1, '#ffffff'); L(c, x0 - 1, ey - 2, x0 + 4, ey - 2, '#1c1418'); P(c, x0 + (x0 < 24 ? -1 : 5), ey - 2, '#1c1418'); }
      else if (o.eye === 'smile') { L(c, x0, ey + 1, x0 + 2, ey - 1, '#141018'); L(c, x0 + 2, ey - 1, x0 + 4, ey + 1, '#141018'); }
      else if (o.eye === 'down') { L(c, x0, ey, x0 + 4, ey + 1, '#141018'); R(c, x0 + 1, ey + 1, 3, 1, iris); }
      else { L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, iris); P(c, x0 + 1, ey, '#e8e8f0'); }
    }
    if (o.tear) { R(c, 17, ey + 3, 1, 4, '#a8d0f0'); R(c, 31, ey + 4, 1, 3, '#a8d0f0'); }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2); P(c, 23, ey + 7, sk2);
    if (o.lines) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); L(c, 18, 12, 30, 12, sk2); L(c, 19, 29, 20, 32, sk2); L(c, 29, 29, 28, 32, sk2); }
    if (o.stubble) { for (let i = 0; i < 26; i++) P(c, 16 + hash(i * 3) * 16, 27 + hash(i * 7) * 8, DA(o.stubble, 0.6)); }
    if (o.grin) { L(c, 19, 29, 24, 31, '#5c1c1c'); L(c, 24, 31, 29, 29, '#5c1c1c'); R(c, 21, 30, 6, 1, '#e8e0d0'); }
    else if (o.smile) { L(c, 20, 29, 24, 31, '#8c4c3c'); L(c, 24, 31, 28, 29, '#8c4c3c'); }
    else if (o.sad) { L(c, 20, 31, 24, 30, '#7c4c3c'); L(c, 24, 30, 28, 31, '#7c4c3c'); }
    else R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
    if (o.cheek) { E(c, 17, 27, 2, 1, o.cheek); E(c, 31, 27, 2, 1, o.cheek); }
    if (o.pale) { c.globalAlpha = o.pale; E(c, 24, 21, 11, 13, '#a8c0e0'); c.globalAlpha = 1; }
  });
}
// Kornikov now: 24 years old, looks forty — wild white hair, grey stubble, gaunt, staring eyes, shabby tail-coat
const korFace = (o = {}) => ruFace('koF' + (o.grin ? 'g' : '') + (o.tear ? 't' : '') + (o.stare ? 's' : '') + (o.smile ? 'm' : ''), Object.assign({ sk: '#e4ccbc', sk2: '#c0a898', cloth: '#24222c', collar: 'tie', shirt: '#b8b0a0', tie: '#4c2c2c', hair: 'wild', hairCol: '#d8d8d4', brow: 'wild', eye: 'wild', iris: '#4c6c8c', gaunt: true, lines: true, stubble: '#9c9c9c' }, o));
// Kornikov three months ago: plump dark young private
const korYFace = (o = {}) => ruFace('kyF' + (o.smile ? 'm' : ''), Object.assign({ sk: '#c89c78', sk2: '#a87c5c', cloth: '#7c7858', collar: 'tunic', hair: 'cap', hairCol: '#1c140c', capCol: '#5c5840', brow: 'normal', eye: 'normal', iris: '#3c2c1c', round: true }, o));
// Lyatnikov: the same face before and after — sunburnt, fine-featured; o.reveal removes the cap and lets the hair down
const ryaFace = (o = {}) => ruFace('ryF' + (o.smile ? 'm' : '') + (o.tear ? 't' : '') + (o.reveal ? 'r' : '') + (o.stare ? 's' : ''), Object.assign({ sk: o.reveal ? '#e8d0c0' : '#d0a07c', sk2: o.reveal ? '#c4aca0' : '#ac8060', cloth: '#8c8460', collar: 'tunic', hair: o.reveal ? 'soft' : 'cap', hairCol: '#6c4424', capCol: '#6c6448', brow: 'fine', eye: 'big', iris: '#5c4c2c', cheek: o.reveal ? null : '#c87c5c', longHair: !!o.reveal, lip: '#a85c54', pale: o.reveal ? 0.25 : 0 }, o));
const PORTRAITS = {
  kor: p => withMouth('pmko', korFace({ blink: p.blink }), p, 24, 30),
  rya: p => withMouth('pmry', ryaFace({ blink: p.blink }), p, 24, 30),
};
