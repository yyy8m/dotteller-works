/* ================= 文庫 #019 屋根裏の散歩者: helpers, cast, places, props & portraits (Taisho kit shared with #017) ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 5) % 4;
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - w / 2, y - 14, x + w / 2, y + 14]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }

/* ---- cast (Taisho Tokyo) ---- */
const FUKIYA = { id: 'fk', spk: 'fukiya', top: 'uniform', coat: '#1c1c28', coat2: '#141420', pants: '#1c1c28', shoes: '#141414', skin: '#ecd0b0', hair: '#141418', hat: 'cap', hatCol: '#141420' };      // the student: black uniform with gold buttons, cap
const FUKIYA_M = Object.assign({}, FUKIYA, { id: 'fm', coat: '#24242c', coat2: '#1c1c24' });                                                                                         // in the student's cape
const SAITO = { id: 'sa', spk: 'saito', top: 'uniform', coat: '#2c2c3c', coat2: '#24243c', pants: '#2c2c3c', shoes: '#1c1c1c', skin: '#f4dcc4', hair: '#2c2420', hat: 'cap', hatCol: '#24242c', glasses: true }; // the friend: gentle, nervous
const HANJI = { id: 'hj', spk: 'hanji', top: 'jacket', coat: '#2c2c34', shirt: '#f0ece4', tie: '#5c1c1c', pants: '#2c2c34', shoes: '#141414', skin: '#ecd4b8', hair: '#141418', moustache: true }; // judge Kasamori
const AKECHI = { id: 'ak', spk: 'akechi', top: 'jacket', coat: '#5c4c3c', shirt: '#e8e4dc', tie: '#2c3c5c', pants: '#4c4034', shoes: '#2c2018', skin: '#ecd0b0', hair: '#141418', hairStyle: 'curly' }; // Akechi Kogoro: shaggy hair
const JUNSA = { id: 'js', spk: 'junsa', top: 'uniform', coat: '#1c2438', pants: '#1c2438', shoes: '#141414', skin: '#e0c0a0', hair: '#141418', hat: 'police', hatCol: '#1c2438', badge: true };
const SHOSEI = { id: 'ss', top: 'shirt', coat: '#c8c0a8', shirt: '#e8e4dc', pants: '#3c3c44', shoes: '#2c2420', skin: '#e8c8a8', hair: '#141418' };
const OBAA = { id: 'ob', spk: 'obaa', robe: '#4c4c5c', robe2: '#3c3c4c', trim: '#a8a4b0', sash: '#2c2430', skin: '#e0c8b0', skin2: '#c0a890', hair: '#b8b4b0', hat: 'bun', female: true, old: true };
const JOCHU = { id: 'jc', robe: '#7c6c54', robe2: '#6c5c48', trim: '#c8bca0', sash: '#a83c3c', skin: '#e8c4a0', skin2: '#c8a480', hair: '#141418', hat: 'bun', female: true };
const KIDS = [0, 1, 2].map(i => ({ id: 'kd' + i, kid: true, top: 'shirt', shirt: ['#e8d8a8', '#c8d8e8', '#e8c8c8'][i], pants: ['#4c5c7c', '#5c4c3c', '#3c4c3c'][i], skin: '#f0d0b0', hair: '#141418' }));

/* ---- props ---- */
function lampGlow(c, x, y, t, r = 70) { const f = 0.9 + 0.1 * Math.sin(t * 7) * Math.sin(t * 3.1); E(c, x, y, r, r * 0.7, DA('#f8d888', 0.07 * f)); E(c, x, y, r * 0.5, r * 0.35, DA('#f8d888', 0.08 * f)); }
function deskLamp(c, x, y, t) { R(c, x - 1, y - 14, 2, 14, '#3c3428'); R(c, x - 5, y - 1, 10, 2, '#3c3428'); PF(c, [x - 7, y - 14, x - 4, y - 22, x + 4, y - 22, x + 7, y - 14], '#c8a048'); R(c, x - 3, y - 13, 6, 2, '#f8e8b0'); lampGlow(c, x, y - 8, t, 60); }
function books(c, x, y, n, seed = 1) { let xx = x; for (let i = 0; i < n; i++) { const h = 10 + Math.floor(hash(seed * 31 + i) * 6), w = 3 + Math.floor(hash(seed * 17 + i) * 2); R(c, xx, y - h, w, h, ['#7c2c2c', '#2c4c6c', '#5c5c3c', '#6c4c2c', '#3c3c4c'][(i + seed) % 5]); R(c, xx, y - h + 2, w, 1, '#c8b878'); xx += w + 1; } }
function pinePot(c, x, y, o = {}) { // the plant pot on the alcove: a pine (or maple) in a glazed pot; o.lift pulls the tree out
  const up = o.lift || 0;
  PF(c, [x - 12, y - 12, x + 12, y - 12, x + 9, y, x - 9, y], '#3c5c7c'); R(c, x - 13, y - 14, 26, 3, '#4c6c8c'); L(c, x - 9, y - 7, x + 9, y - 7, '#5c7c9c');
  c.save(); c.translate(0, -up);
  R(c, x - 1, y - 30, 3, 18, '#5c3c24'); L(c, x, y - 24, x - 9, y - 30, '#5c3c24', 2); L(c, x + 1, y - 27, x + 10, y - 33, '#5c3c24', 2);
  const leaf = o.maple ? '#c84c2c' : '#2c5c34', leaf2 = o.maple ? '#e87c3c' : '#3c7c44';
  for (const [dx, dy, rx] of [[-10, -32, 7], [10, -35, 8], [0, -38, 9]]) { E(c, x + dx, y + dy, rx, 4, leaf); E(c, x + dx - 1, y + dy - 1, rx - 2, 2, leaf2); }
  if (up > 0) { E(c, x, y - 12, 9, 4, '#4c3828'); } c.restore();
  if (o.pack) { R(c, x - 7, y - 14 - (o.pack > 1 ? 8 : 0), 14, 6, '#c8a848'); L(c, x - 7, y - 11 - (o.pack > 1 ? 8 : 0), x + 7, y - 11 - (o.pack > 1 ? 8 : 0), '#8c6c2c'); }
}
function byobu(c, x, y, w, h, o = {}) { // the two-fold gold screen of the Six Poets; o.tear: Komachi's face torn
  const half = w / 2;
  for (let p = 0; p < 2; p++) { const px = x + p * half, sh = p ? 0.85 : 1; R(c, px, y, half, h, '#3c2c1c'); VG(c, px + 2, y + 2, half - 4, h - 4, [shadeCol('#d8b048', sh), shadeCol('#b8902c', sh), shadeCol('#d8b048', sh)]); for (let i = 0; i < 5; i++) R(c, px + 3 + hash(i + p * 7) * (half - 12), y + 4 + hash(i * 3 + p) * (h - 10), 6, 2, DA('#f8e8a8', 0.4)); }
  const poet = (px, py, col, female, s = 1) => { PF(c, [px - 6 * s, py + 14 * s, px - 4 * s, py + 2 * s, px + 4 * s, py + 2 * s, px + 7 * s, py + 14 * s], col); E(c, px, py, 3 * s, 3.5 * s, '#f8ece0'); if (female) { PF(c, [px - 4 * s, py + 1, px - 3 * s, py - 4 * s, px + 3 * s, py - 4 * s, px + 4 * s, py + 1, px + 5 * s, py + 12 * s, px - 5 * s, py + 12 * s], '#141418'); E(c, px, py + 0.5, 2.6 * s, 3 * s, '#f8ece0'); R(c, px - 1, py + 2 * s, 2, 1, '#c81c2c'); } else R(c, px - 3 * s, py - 6 * s, 6 * s, 3 * s, '#141418'); };
  poet(x + half * 0.28, y + h * 0.28, '#3c5c9c', false); poet(x + half * 0.72, y + h * 0.5, '#5c7c3c', false); poet(x + half * 0.3, y + h * 0.66, '#7c4c8c', false);
  poet(x + half + half * 0.3, y + h * 0.3, '#2c6c6c', false); poet(x + half + half * 0.7, y + h * 0.62, '#6c5c3c', false);
  const kx = x + half + half * 0.5, ky = y + h * 0.36, ks = o.big || 1.4; poet(kx, ky, '#c83c5c', true, ks); // Ono no Komachi in rich colours
  if (o.tear) { const k = Math.min(1, o.tear); L(c, kx - 2, ky - 2, kx + 1, ky + 2, '#3c2c1c'); L(c, kx + 1, ky + 2, kx - 1, ky + 4 * k, '#3c2c1c'); P(c, kx + 2, ky, '#5c4c3c'); }
  L(c, x + half, y, x + half, y + h, '#5c3c1c', 2);
}
function zashiki(c, t, o = {}) { // the old woman's back room: alcove with the pot, shoji, tatami; o.screen draws the gold screen
  const fy = 150;
  R(c, 0, 0, W, fy, '#c8b898'); for (let x = 0; x < W; x += 3) R(c, x, 0, 1, fy, DA('#a89878', 0.25));
  R(c, 0, 0, W, 34, '#5c4430'); R(c, 0, 32, W, 4, '#3c2c1c');
  // the alcove (tokonoma) on the left
  R(c, 16, 36, 96, fy - 36, '#b8a888'); R(c, 16, 36, 4, fy - 36, '#4c3424'); R(c, 108, 36, 6, fy - 36, '#6c4c34'); R(c, 16, fy - 16, 98, 16, '#5c4430'); R(c, 16, fy - 18, 98, 3, '#7c5c40');
  R(c, 50, 44, 26, 58, '#e8e0c8'); R(c, 50, 44, 26, 4, '#4c6c5c'); R(c, 50, 98, 26, 4, '#4c6c5c'); for (let i = 0; i < 4; i++) L(c, 60 + (i % 2), 54 + i * 10, 66, 58 + i * 10, '#3c3c3c'); // hanging scroll
  pinePot(c, 63, fy - 18, { maple: o.maple, lift: o.lift, pack: o.pack });
  // shoji on the right
  for (let i = 0; i < 2; i++) { const sx = 196 + i * 62; R(c, sx, 40, 60, fy - 44, '#efe8d8'); for (let gx = 0; gx <= 60; gx += 15) R(c, sx + gx, 40, 2, fy - 44, '#8c6c4c'); for (let gy = 0; gy <= fy - 44; gy += 18) R(c, sx, 40 + gy, 60, 2, '#8c6c4c'); }
  if (o.dusk) for (let i = 0; i < 2; i++) VG(c, 198 + i * 62, 42, 56, fy - 48, [DA('#f8b868', 0.25), DA('#f8b868', 0.05)]);
  R(c, 0, fy, W, H - fy, '#a89c6c'); for (let x = -40; x < W; x += 64) { R(c, x, fy, 2, H - fy, '#7c7048'); } R(c, 0, fy + 26, W, 2, '#7c7048'); R(c, 0, fy, W, 2, '#5c4c34');
  if (o.screen) byobu(c, o.sx || 124, 70, 64, 80, { tear: o.tear });
}
function geshuku(c, t, o = {}) { // the student's lodging: four-and-a-half mats, a low desk, books; night window
  const fy = 150, night = o.night !== false;
  R(c, 0, 0, W, fy, night ? '#5c4c3c' : '#a89878'); for (let x = 0; x < W; x += 3) R(c, x, 0, 1, fy, DA('#2c2018', 0.15));
  R(c, 0, 0, W, 30, '#3c2c1c');
  R(c, 220, 44, 64, 56, '#3c2c1c'); VG(c, 224, 48, 56, 48, night ? ['#0c1428', '#1c2c4c', '#2c3c5c'] : ['#8cb8e0', '#b8d4ec', '#d8e8f4']); R(c, 251, 44, 2, 56, '#3c2c1c'); if (night) { E(c, 266, 60, 4, 4, '#f8f0c8'); for (let i = 0; i < 6; i++) P(c, 228 + hash(i) * 48, 52 + hash(i + 9) * 40, '#c8d0e8'); }
  R(c, 0, fy, W, H - fy, night ? '#7c7048' : '#a89c6c'); R(c, 0, fy, W, 2, '#3c2c1c'); for (let x = 30; x < W; x += 96) R(c, x, fy, 2, H - fy, '#5c5034');
  books(c, 14, fy, 12, 2); books(c, 14, fy - 18, 9, 5); R(c, 12, fy - 18, 62, 2, '#5c4030');
  R(c, 120, fy - 8, 90, 4, '#6c4c30'); R(c, 124, fy - 4, 4, 6, '#4c3424'); R(c, 202, fy - 4, 4, 6, '#4c3424');
  if (night) deskLamp(c, 190, fy - 8, t);
  if (o.dict) { R(c, 134, fy - 15, 26, 7, '#7c1c1c'); R(c, 134, fy - 15, 26, 2, '#a83c3c'); TX(c, '辞林', 140, fy - 16, '#f8e8b0', 8, null); }
}
function streetMachi(c, t, o = {}) { // the lonely residential street: a rich man's long concrete wall, hedges, the old woman's house with its lattice door
  const time = o.time || 'day', fy = 150;
  VG(c, 0, 0, W, fy, time === 'dusk' ? ['#3c2c4c', '#a8586c', '#f8a868'] : time === 'night' ? ['#04060c', '#0c1428', '#1c2440'] : ['#7cacd8', '#a8c8e8', '#d8e4ec']);
  R(c, 0, 60, W, 70, time === 'night' ? '#3c3c44' : '#a8a49c'); for (let x = 0; x < W; x += 40) R(c, x, 60, 1, 70, DA('#5c5c5c', 0.5)); R(c, 0, 58, W, 3, time === 'night' ? '#2c2c34' : '#8c8880');
  if (o.house !== false) { const hx = o.hx || 196; R(c, hx, 76, 90, 54, '#6c5440'); PF(c, [hx - 8, 78, hx + 45, 56, hx + 98, 78], '#3c3c44'); R(c, hx + 30, 96, 30, 34, '#4c3424'); for (let i = 0; i < 7; i++) R(c, hx + 32 + i * 4, 98, 2, 30, '#8c6c4c'); R(c, hx + 30, 96, 30, 2, '#2c2018'); if (time !== 'day') R(c, hx + 66, 90, 14, 12, DA('#f8d888', time === 'night' ? 0.8 : 0.4)); }
  for (let x = 0; x < W; x += 14) if (!(o.house !== false && x > (o.hx || 196) - 12 && x < (o.hx || 196) + 96)) { E(c, x + 7, 124, 9, 10, time === 'night' ? '#1c2c1c' : '#3c6c3c'); E(c, x + 6, 121, 6, 6, time === 'night' ? '#243424' : '#4c7c44'); }
  R(c, 0, 130, W, H - 130, time === 'night' ? '#2c2c30' : '#a8987c'); for (let i = 0; i < 20; i++) R(c, hash(i * 7) * W, 134 + hash(i * 3) * 50, 3, 1, DA('#6c5c4c', 0.5));
  if (o.gas) { R(c, o.gas, 70, 2, 60, '#2c2c30'); R(c, o.gas - 4, 64, 10, 8, '#3c3c40'); R(c, o.gas - 2, 66, 6, 4, '#f8e0a0'); }
}
function stoneWall(c, t) { streetMachi(c, t, { time: 'dusk', house: false }); R(c, 0, 80, W, 54, '#7c7468'); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = i * 30 + (r % 2) * 15 - 10, y = 82 + r * 13; R(c, x, y, 28, 12, ['#8c8478', '#7c746c', '#948c80'][(i + r) % 3]); R(c, x, y, 28, 1, '#a8a094'); } R(c, 150, 108, 14, 3, '#1c1814'); PF(c, [200, 40, 214, 24, 228, 40], '#5c2c1c'); R(c, 206, 40, 2, 40, '#7c2c1c'); R(c, 220, 40, 2, 40, '#7c2c1c'); R(c, 198, 40, 32, 3, '#7c2c1c'); }
function park(c, t) { VG(c, 0, 0, W, 150, ['#7cacd8', '#b8d0e8', '#e0e8ec']); for (let i = 0; i < 5; i++) { const x = 20 + i * 70; R(c, x + 8, 70, 5, 60, '#5c4030'); E(c, x + 10, 64, 22, 18, '#4c7c3c'); E(c, x + 6, 60, 14, 10, '#5c8c44'); } R(c, 0, 128, W, H - 128, '#8cac64'); R(c, 0, 128, W, 2, '#6c8c4c');
  // the swing
  R(c, 200, 80, 2, 50, '#4c4c54'); R(c, 260, 80, 2, 50, '#4c4c54'); R(c, 198, 78, 66, 3, '#4c4c54');
  for (let i = 0; i < 2; i++) { const a = Math.sin(t * 2.4 + i * 2.2) * 0.45, px = 214 + i * 30, sx = px + Math.sin(a) * 34, sy = 81 + Math.cos(a) * 34; L(c, px, 81, sx - 4, sy, '#6c6c74'); L(c, px + 8, 81, sx + 4, sy, '#6c6c74'); R(c, sx - 6, sy, 12, 2, '#6c4c30'); blit(c, modFig(KIDS[i], { f: -1, k: 'sw' }), sx, sy + 2, FIG_AX2, FIG_AY2, { s: 0.8 }); }
  R(c, 60, 136, 60, 4, '#7c5c3c'); R(c, 64, 140, 3, 8, '#5c4030'); R(c, 112, 140, 3, 8, '#5c4030'); R(c, 60, 124, 60, 3, '#7c5c3c');
  person(c, KIDS[2], 150 + Math.sin(t * 1.3) * 20, 160, { f: walk(t), flip: Math.cos(t * 1.3) < 0, s: 0.8 });
}
function policeDesk(c, t) { roomBg(c, { wall: '#8c8478', wall2: '#7c746c', floor: '#5c5044', fy: 150, window: [30, 40] }); R(c, 140, 48, 60, 14, '#3c2c1c'); TX(c, '警察署', 150, 50, '#f8e8b0', 12, null); for (let i = 0; i < 3; i++) R(c, 240 + i * 14, 58, 10, 30, '#6c5c48'); R(c, 0, 118, W, 32, '#6c4c30'); R(c, 0, 116, W, 3, '#8c6c48'); R(c, 120, 112, 30, 4, '#e8e4dc'); }
function court(c, t, o = {}) { // the preliminary court: judge's raised desk, a clerk, the accused on a stool
  roomBg(c, { wall: '#6c6458', wall2: '#5c5448', floor: '#4c4034', fy: 150, window: [250, 34] });
  R(c, 90, 96, 140, 30, '#4c3424'); R(c, 90, 94, 140, 3, '#6c4c34'); R(c, 100, 104, 120, 2, '#3c2418');
  R(c, 150, 36, 22, 20, '#e8e0c8'); E(c, 161, 46, 6, 6, '#c8a048');
}
function study(c, t, o = {}) { // the judge's study at home: bookshelves, a writing desk, the window going dark
  const time = o.time || 'day', fy = 150;
  R(c, 0, 0, W, fy, '#6c5444'); for (let x = 0; x < W; x += 16) R(c, x, 0, 1, fy, '#5c4434');
  for (let s = 0; s < 2; s++) { const bx = s ? 236 : 8; R(c, bx, 28, 76, 122, '#3c2818'); for (let r = 0; r < 4; r++) { R(c, bx + 3, 34 + r * 28, 70, 24, '#24180c'); books(c, bx + 5, 58 + r * 28, 12, r + s * 4); } }
  R(c, 120, 30, 80, 60, '#3c2818'); VG(c, 124, 34, 72, 52, time === 'dusk' ? ['#3c2c4c', '#a8586c', '#f8a868'] : time === 'night' ? ['#04060c', '#0c1428', '#1c2c48'] : ['#8cb8e0', '#b8d4ec', '#d8e8f4']); R(c, 159, 30, 2, 60, '#3c2818'); R(c, 120, 58, 80, 2, '#3c2818');
  R(c, 0, fy, W, H - fy, '#5c3c2c'); for (let x = 0; x < W; x += 20) R(c, x, fy, 1, H - fy, '#4c3024'); R(c, 0, fy, W, 2, '#3c2418');
  if (time !== 'day') { L(c, 160, 0, 160, 14, '#1c1410'); PF(c, [152, 22, 156, 14, 164, 14, 168, 22], '#c8a048'); R(c, 156, 22, 8, 2, '#f8e8b0'); }
}
function deskFront(c, x, y, o = {}) { R(c, x, y, 120, 8, '#4c3020'); R(c, x, y, 120, 2, '#6c4c34'); R(c, x + 4, y + 8, 6, 22, '#3c2418'); R(c, x + 110, y + 8, 6, 22, '#3c2418'); if (o.papers) { R(c, x + 30, y - 2, 22, 3, '#f0ece0'); R(c, x + 58, y - 2, 18, 3, '#e8e4d8'); } if (o.tea) { for (const dx of o.tea) { R(c, x + dx, y - 5, 7, 5, '#f0ece0'); R(c, x + dx + 1, y - 5, 5, 1, '#8c4c2c'); R(c, x + dx - 2, y - 1, 11, 1, '#c8c4bc'); } } }
function chair(c, x, y, flip) { R(c, x - 8, y - 14, 16, 4, '#5c2c2c'); R(c, flip ? x + 6 : x - 8, y - 34, 3, 24, '#4c2418'); R(c, x - 7, y - 10, 2, 10, '#3c2018'); R(c, x + 5, y - 10, 2, 10, '#3c2018'); }
function seated(c, st, x, y, o = {}) { chair(c, x, y, o.flip); blit(c, modFig(st, { f: -1, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: (o.k || '') + 's' }), x, y - 8, FIG_AX2, FIG_AY2, { flip: !!o.flip }); }
function wordCard(c, x, y, stim, resp, sec, o = {}) { // one line of the association test record
  R(c, x, y, 150, 18, o.hot ? '#3c1c1c' : '#f0ece0'); R(c, x, y + 17, 150, 1, '#8c8478');
  if (o.mark) TX(c, '○', x + 3, y + 3, '#c81818', 12, null);
  TX(c, stim, x + 16, y + 2, o.hot ? '#f8e0e0' : '#1c1c24', 12, null); TX(c, '→', x + 66, y + 2, '#8c8478', 12, null); if (resp) TX(c, resp, x + 80, y + 2, o.hot ? '#f8c858' : '#2c3c6c', 12, null); if (sec) TX(c, sec, x + 120, y + 2, o.hot ? '#f86868' : '#5c5c64', 12, null);
}
function pulseChart(c, x, y, w, h, t, k = 0, col = '#2c2c3c') { R(c, x, y, w, h, '#f0ece0'); for (let gx = 0; gx < w; gx += 10) R(c, x + gx, y, 1, h, '#d8d0c0'); for (let gy = 0; gy < h; gy += 10) R(c, x, y + gy, w, 1, '#d8d0c0'); let px = x, py = y + h / 2; for (let i = 1; i < w; i++) { const u = i / w, sp = Math.exp(-Math.pow((u - 0.62) * 9, 2)) * k, v = Math.sin((i + t * 30) * 0.5) * (3 + sp * h * 0.4) + Math.sin((i + t * 30) * 0.13) * 2, ny = y + h / 2 - v; L(c, px, py, x + i, ny, col); px = x + i; py = ny; } }
function calendarPage(c, x, y, day, o = {}) { R(c, x, y, 44, 52, '#f0ece0'); R(c, x, y, 44, 10, o.red ? '#c81818' : '#2c3c6c'); { const fs = day.length > 2 ? 12 : 24; TX(c, day, x + 22 - textSpr(day, fs, '#1c1c24').width / 2, y + (fs > 12 ? 16 : 24), o.red ? '#c81818' : '#1c1c24', fs, null); } if (o.x) { L(c, x + 4, y + 14, x + 40, y + 48, '#c81818', 3); L(c, x + 40, y + 14, x + 4, y + 48, '#c81818', 3); } }
function sweat(c, x, y, t) { for (let i = 0; i < 3; i++) { const u = fr(t * 0.6 + i / 3); R(c, x + i * 6 - 6, y + u * 14, 2, 3, DA('#a8d8f8', 1 - u)); } }
function noteFlo(c, x, y, t) { for (let i = 0; i < 3; i++) { const u = fr(t * 0.4 + i / 3); { c.save(); c.globalAlpha = Math.max(0, 1 - u); TX(c, '♪', x + i * 8 + Math.sin(u * 6) * 3, y - u * 24, '#f8e8b0', 12, null); c.restore(); } } }

/* ---- portraits ---- */
function taishoFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418';
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar === 'stand') { R(c, 17, 35, 14, 5, o.cloth); R(c, 17, 35, 14, 1, shadeCol(o.cloth, 1.6)); for (let i = 0; i < 3; i++) R(c, 23, 41 + i * 3, 2, 2, '#d8b048'); }
    else if (o.collar === 'tie') { PF(c, [17, 37, 24, 46, 31, 37], '#f0ece4'); PF(c, [22, 39, 24, 37, 26, 39, 25, 48, 23, 48], o.tie || '#5c1c1c'); }
    else if (o.collar === 'kimono') { PF(c, [16, 37, 24, 47, 32, 37], '#d8d4cc'); }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, 12, 14, sk2); E(c, 23.5, 21.5, 11.5, 13.5, sk);
    if (o.hair === 'cap') { R(c, 12, 9, 24, 8, hc); E(c, 24, 9, 12, 4, '#141420'); R(c, 11, 11, 26, 6, '#141420'); R(c, 11, 16, 26, 2, '#2c2c3c'); PF(c, [11, 17, 37, 17, 40, 20, 8, 20], '#0c0c10'); E(c, 24, 13, 2, 2, '#d8b048'); }
    else if (o.hair === 'part') { PF(c, [12, 18, 12, 10, 18, 6, 32, 6, 36, 10, 36, 18, 33, 12, 21, 11, 15, 14], hc); L(c, 21, 7, 20, 11, sk2); }
    else if (o.hair === 'messy') { for (let i = 0; i < 9; i++) E(c, 12 + i * 3, 9 + (i % 2) * 2, 4, 4, hc); E(c, 11, 15, 3, 5, hc); E(c, 37, 15, 3, 5, hc); PF(c, [13, 14, 18, 10, 30, 10, 35, 14, 30, 13, 18, 13], hc); }
    else if (o.hair === 'bun') { PF(c, [11, 20, 12, 10, 18, 6, 30, 6, 36, 10, 37, 20, 33, 12, 15, 12], hc); E(c, 24, 4, 6, 4, hc); R(c, 19, 4, 10, 1, shadeCol(hc, 0.8)); }
    E(c, 11.5, 22, 2, 3, sk2); E(c, 36.5, 22, 2, 3, sk2);
    const by = 16;
    if (o.brow === 'sharp') { L(c, 15, by, 21, by + 2, '#1c1418', 2); L(c, 27, by + 2, 33, by, '#1c1418', 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 2, 21, by, '#2c2420', 1); L(c, 27, by, 33, by + 2, '#2c2420', 1); }
    else if (o.brow === 'grey') { L(c, 15, by, 21, by, '#a8a8a0', 2); L(c, 27, by, 33, by, '#a8a8a0', 2); }
    else { L(c, 15, by, 21, by - 1, '#2c2420', 2); L(c, 27, by - 1, 33, by, '#2c2420', 2); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.blink === 2 && !o.fear) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.fear) { R(c, x0, ey - 1, 5, 4, '#f8f8f8'); R(c, x0 + 2, ey, 1, 1, '#141010'); }
      else if (o.eye === 'sharp') { R(c, x0, ey, 5, 2, '#f0e8dc'); R(c, x0 + 2, ey, 2, 2, '#141010'); L(c, x0, ey - 1, x0 + 4, ey - 1, '#1c1418'); }
      else if (o.eye === 'small') { R(c, x0 + 1, ey, 3, 2, '#141010'); L(c, x0, ey + 2, x0 + 4, ey + 2, sk2); }
      else if (o.eye === 'smile') { L(c, x0, ey + 1, x0 + 2, ey, '#141018'); L(c, x0 + 2, ey, x0 + 4, ey + 1, '#141018'); }
      else { L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0'); }
    }
    if (o.glasses) { for (const x0 of [15, 26]) { R(c, x0, ey - 2, 7, 1, '#3c3c44'); R(c, x0, ey + 3, 7, 1, '#3c3c44'); R(c, x0, ey - 2, 1, 6, '#3c3c44'); R(c, x0 + 6, ey - 2, 1, 6, '#3c3c44'); } R(c, 22, ey, 4, 1, '#3c3c44'); }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); L(c, 17, 13, 31, 13, sk2); L(c, 19, 30, 21, 32, sk2); L(c, 29, 30, 27, 32, sk2); }
    if (o.mous) { L(c, 18, 28, 23, 27, '#1c1c24', 2); L(c, 25, 27, 30, 28, '#1c1c24', 2); }
    if (o.grin) { L(c, 19, 29, 24, 31, '#5c1c1c'); L(c, 24, 31, 29, 29, '#5c1c1c'); R(c, 21, 30, 6, 1, '#f0ece0'); }
    else if (o.fear) { E(c, 24, 31, 2.5, 1.5, '#3c1010'); }
    else if (o.smile) { L(c, 20, 29, 24, 31, '#8c4c3c'); L(c, 24, 31, 28, 29, '#8c4c3c'); }
    else if (o.open) { E(c, 24, 30.5, 4.5, 3, '#6c2c44'); E(c, 24, 30.5, 3, 1.8, '#2c0c14'); }
    else if (o.bigLip) { E(c, 24, 30, 5, 2, '#7c3c5c'); R(c, 20, 30, 8, 1, '#4c1c2c'); }
    else R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
    if (o.pale) { c.globalAlpha = 0.25; E(c, 24, 21, 11, 13, '#a8c8e8'); c.globalAlpha = 1; }
    if (o.cheek) { E(c, 17, 27, 2, 1, o.cheek); E(c, 31, 27, 2, 1, o.cheek); }
  });
}
const fukiyaFace = (o = {}) => taishoFace('fkF' + (o.grin ? 'g' : '') + (o.fear ? 'f' : '') + (o.smile ? 's' : ''), Object.assign({ sk: '#ecd0b0', sk2: '#c8ac8c', cloth: '#1c1c28', collar: 'stand', hair: 'cap', brow: 'sharp', eye: 'sharp', pale: o.fear }, o));
const saitoFace = (o = {}) => taishoFace('saF' + (o.fear ? 'f' : ''), Object.assign({ sk: '#f4dcc4', sk2: '#d4bca4', cloth: '#2c2c3c', collar: 'stand', hair: 'cap', brow: 'worry', eye: 'gentle', glasses: true, cheek: '#f0c8b8' }, o));
const hanjiFace = (o = {}) => taishoFace('hjF' + (o.smile ? 's' : ''), Object.assign({ sk: '#ecd4b8', sk2: '#c8b094', cloth: '#2c2c34', collar: 'tie', tie: '#5c1c1c', hair: 'part', brow: 'normal', eye: 'small', mous: true }, o));
const akechiFace = (o = {}) => taishoFace('akF' + (o.sharp ? 'x' : '') + (o.smile ? 's' : ''), Object.assign({ sk: '#ecd0b0', sk2: '#c8ac8c', cloth: '#5c4c3c', collar: 'tie', tie: '#2c3c5c', hair: 'messy', brow: o.sharp ? 'sharp' : 'normal', eye: o.sharp ? 'sharp' : (o.smile ? 'smile' : 'gentle'), smile: !o.sharp }, o));
const obaaFace = (o = {}) => taishoFace('obF', Object.assign({ sk: '#e0c8b0', sk2: '#bca48c', cloth: '#4c4c5c', collar: 'kimono', hair: 'bun', hairCol: '#b8b4b0', brow: 'grey', eye: 'small', wrinkles: true }, o));

/* ================= #019 additions ================= */
/* ---- cast ---- */
const SABURO = { id: 'sb', spk: 'saburo', top: 'shirt', coat: '#4c3424', shirt: '#4c3424', pants: '#3c2c20', shoes: '#2c2018', skin: '#ecd0b0', hair: '#141418' };   // the attic outfit: tight dark-brown wool shirt, tabi, gloves
const SABURO_K = { id: 'sk', spk: 'saburo', robe: '#3c4c5c', robe2: '#2c3c4c', trim: '#a8b0b8', sash: '#2c2430', skin: '#ecd0b0', skin2: '#c8ac8c', hair: '#141418' }; // in his kimono
const SABURO_W = { id: 'sw', spk: 'saburo', robe: '#8c5c6c', robe2: '#6c4454', trim: '#e8c8c8', sash: '#c8a048', skin: '#f0d8c4', skin2: '#d0b4a0', hair: '#141418', hat: 'bun', female: true }; // in disguise as a woman
const ENDO = { id: 'en', spk: 'endo', robe: '#8c8c7c', robe2: '#6c6c5c', trim: '#d8d4c8', sash: '#3c3c4c', skin: '#e8d0c0', skin2: '#c8b0a0', hair: '#141418' };
const ENDO_J = { id: 'ej', spk: 'endo', top: 'jacket', coat: '#5c5c64', shirt: '#f0ece4', tie: '#7c2c4c', pants: '#4c4c54', shoes: '#1c1c1c', skin: '#e8d0c0', hair: '#141418' };
const KITAMURA = { id: 'km', spk: 'kitamura', top: 'jacket', coat: '#3c3c44', shirt: '#e8e4dc', tie: '#4c2c2c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e8c8a8', hair: '#141418' };
const LODGER = { id: 'lg', top: 'jacket', coat: '#4c4c3c', shirt: '#e8e4dc', tie: '#2c2c4c', pants: '#3c3c34', shoes: '#1c1c1c', skin: '#e8c8a8', hair: '#141418' };

/* ---- props ---- */
function rock(c, x, y, s = 1) { PF(c, [x - 9 * s, y, x - 7 * s, y - 7 * s, x - 1 * s, y - 10 * s, x + 7 * s, y - 8 * s, x + 10 * s, y - 2 * s, x + 8 * s, y + 3 * s, x - 6 * s, y + 3 * s], '#7c7468'); PF(c, [x - 6 * s, y - 6 * s, x, y - 9 * s, x + 5 * s, y - 7 * s, x, y - 5 * s], '#9c948a'); L(c, x - 8 * s, y + 2 * s, x + 7 * s, y + 2 * s, '#4c463e'); }
function bottle(c, x, y, s = 1, o = {}) { // the little brown bottle: cork, paper label
  const w = 8 * s, h = 14 * s;
  R(c, x - w / 2, y - h, w, h, '#6c3c1c'); R(c, x - w / 2 + s, y - h + s, 2 * s, h - 2 * s, '#a86c3c'); R(c, x - 2 * s, y - h - 3 * s, 4 * s, 3 * s, '#6c3c1c');
  if (!o.open) R(c, x - 2 * s, y - h - 6 * s, 4 * s, 3 * s, '#c8a070');
  R(c, x - w / 2 + s, y - h * 0.6, w - 2 * s, h * 0.35, '#f0e8d0'); if (s >= 3) for (let i = 0; i < 3; i++) R(c, x - w / 2 + 2 * s, y - h * 0.55 + i * s, (w - 4 * s) * (1 - i * 0.25), Math.max(1, s * 0.4), '#5c4c3c');
  if (o.glint) { R(c, x - w / 2 + s, y - h * 0.25, s, s, '#f8f0e0'); }
}
function cork(c, x, y, s = 1) { R(c, x - 2 * s, y - 3 * s, 4 * s, 3 * s, '#c8a070'); R(c, x - 2 * s, y - 3 * s, 4 * s, s, '#e0c090'); }
function alarmClock(c, x, y, s = 1, t = 0, o = {}) { // the imported alarm clock: two bells, a round face
  const sh = o.ring ? Math.sin(t * 60) * s : 0;
  E(c, x - 7 * s + sh, y - 15 * s, 4 * s, 3 * s, '#c8a048'); E(c, x + 7 * s + sh, y - 15 * s, 4 * s, 3 * s, '#c8a048');
  E(c, x + sh, y - 7 * s, 9 * s, 9 * s, '#8c7034'); E(c, x + sh, y - 7 * s, 7.5 * s, 7.5 * s, '#f4f0e0');
  L(c, x + sh, y - 7 * s, x + sh, y - 12 * s, '#141414', Math.max(1, s * 0.7)); L(c, x + sh, y - 7 * s, x + 3 * s + sh, y - 6 * s, '#141414', Math.max(1, s * 0.7));
  R(c, x - 6 * s, y + 1 * s, 2 * s, 2 * s, '#5c4c24'); R(c, x + 4 * s, y + 1 * s, 2 * s, 2 * s, '#5c4c24');
  if (o.ring) for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.4; L(c, x + Math.cos(a) * 14 * s, y - 12 * s + Math.sin(a) * 10 * s, x + Math.cos(a) * 18 * s, y - 12 * s + Math.sin(a) * 13 * s, '#f8e8b0', 2); L(c, x - Math.cos(a) * 14 * s, y - 12 * s + Math.sin(a) * 10 * s, x - Math.cos(a) * 18 * s, y - 12 * s + Math.sin(a) * 13 * s, '#f8e8b0', 2); }
}
function cigBox(c, x, y, s = 1, o = {}) { R(c, x, y, 18 * s, 10 * s, '#e8dcc0'); R(c, x, y, 18 * s, 3 * s, '#3c5c8c'); if (s >= 3) TX(c, '敷島', x + 3 * s, y + 3 * s, '#3c2c1c', 16, null); else if (s >= 2) TX(c, 'しきしま', x + 2, y + 3 * s, '#3c2c1c', 12, null); for (let i = 0; i < (o.n || 0); i++) R(c, x + 18 * s + 2 + i * 3, y + 2 * s, 2, 8 * s, '#f4f0e8'); }
function button(c, x, y, s = 1) { E(c, x, y, 5 * s, 5 * s, '#d8d0c0'); E(c, x, y, 4 * s, 4 * s, '#f0ece4'); for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) R(c, x + dx * 1.4 * s - s * 0.5, y + dy * 1.4 * s - s * 0.5, s, s, '#8c8478'); }
function torch(c, x, y, ang, len, t) { // the pocket lamp's beam
  const a0 = ang - 0.22, a1 = ang + 0.22, f = 0.7 + 0.3 * Math.abs(Math.sin(t * 2.1) * Math.sin(t * 0.7 + 1));
  c.save(); c.globalAlpha = 0.22 * f; c.fillStyle = '#f8f0c8'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a0) * len, y + Math.sin(a0) * len); c.lineTo(x + Math.cos(a1) * len, y + Math.sin(a1) * len); c.closePath(); c.fill(); c.restore();
  R(c, x - 3, y - 2, 6, 4, '#3c3c44');
}

/* ---- places ---- */
function attic(c, t, o = {}) { // the roof space: the long ridge beam vanishing into the dark like a great snake, rafters like its ribs, rods hanging to the ceiling, thin shafts of daylight
  const dark = !!o.night, vx = o.vx || 160, vy = 74;
  VG(c, 0, 0, W, H, dark ? ['#040306', '#08060c', '#0c0a10'] : ['#1c140c', '#281c10', '#342414']);
  const col = dark ? '#1c1812' : '#5c4428', col2 = dark ? '#100c08' : '#3c2c18', hi = dark ? '#2c2418' : '#7c5c38';
  for (let i = 10; i >= 0; i--) { const d = Math.pow(i / 10, 1.6), ry = lerp(vy, -6, d), lx = lerp(vx - 26, -80, d), rx = lerp(vx + 26, W + 80, d), fy = lerp(vy + 26, 250, d), w = lerp(1, 9, d);
    L(c, vx + (0) * d, ry, lx, fy, col, w); L(c, vx, ry, rx, fy, col, w);                 // rafters
    L(c, lx + (vx - lx) * 0.15, fy - (fy - ry) * 0.15, rx - (rx - vx) * 0.15, fy - (fy - ry) * 0.15, col2, Math.max(1, w * 0.6)); // tie beam
    for (const u of [0.35, 0.65]) { const hx = lerp(lx, rx, u), hy0 = lerp(fy, ry, 0.55) + (u - 0.5) * 0, hy1 = fy - (fy - ry) * 0.15; L(c, hx, hy1, hx, hy1 + lerp(3, 30, d), col2, Math.max(1, w * 0.3)); } }
  PF(c, [vx - 2, vy - 2, vx + 2, vy - 2, 200, -6, 120, -6], hi); PF(c, [vx - 2, vy - 1, 120, -6, 108, -6], col2);       // the ridge beam
  if (!dark) for (let i = 0; i < 6; i++) { const x0 = 40 + i * 48 + Math.sin(i * 3.1) * 12, a = 0.07 + 0.04 * Math.sin(t * 0.7 + i); c.save(); c.globalAlpha = a; c.fillStyle = '#f8e8b0'; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + 3, 0); c.lineTo(x0 + 40, 240); c.lineTo(x0 + 34, 240); c.closePath(); c.fill(); c.restore(); }
  if (!dark) for (let i = 0; i < 14; i++) { const u = fr(t * 0.05 + hash(i)), x = 30 + hash(i + 7) * 260 + Math.sin(t + i) * 4; P(c, x, 20 + u * 140, DA('#f8e8c8', 0.6 * Math.sin(u * 3.14))); }
  for (let i = 0; i < 12; i++) { const u = fr(t * 0.04 + hash(i * 5)); P(c, 20 + hash(i + 3) * 280 + Math.sin(t * 0.7 + i) * 6, 30 + u * 120, DA(dark ? '#8c8478' : '#f8e8c8', 0.5 * Math.sin(u * 3.14))); }
  if (dark) for (let i = 0; i < 5; i++) if (hash(i * 3) > 0.3) R(c, 30 + hash(i) * 260, 150 + hash(i + 4) * 14, 1 + hash(i + 2) * 8, 1, DA('#c8b888', 0.25 + 0.2 * Math.sin(t * 1.5 + i))); // cracks of lamplight from the rooms below
  R(c, 0, 150, W, 2, dark ? '#16120c' : '#4c3820'); // the beam he walks on
  if (o.beam !== false) { R(c, 0, 152, W, 8, dark ? '#120e0a' : '#4c3820'); R(c, 0, 152, W, 1, hi); }
}
function ceilingBoards(c, t, o = {}) { // seen from inside the roof: the back of the ceiling boards, one knot near the corner; o.hole opens it (light from below); o.str: the string hung through
  R(c, 0, 0, W, H, '#2c2014'); for (let x = 0; x < W; x += 40) { R(c, x, 0, 39, H, '#4c3824'); for (let k = 0; k < 4; k++) L(c, x + 6 + k * 9, 0, x + 4 + k * 9 + Math.sin(k) * 3, H, '#58402a'); }
  for (let x = 0; x < W; x += 120) R(c, x + 60, 0, 10, H, '#2c2014'); motes(c, t, '#f8e8b0');
  const hx = o.hx || 172, hy = o.hy || 100;
  if (o.hole) { glow(c, hx, hy, 40, 30, '#f8e8b0', 0.18 * o.hole); E(c, hx, hy, 9, 7, '#3c2814'); E(c, hx, hy, 7, 5, '#f4e8c8'); }
  else { E(c, hx, hy, 9, 7, '#3c2814'); E(c, hx, hy, 7, 5, '#6c4c30'); for (let k = 0; k < 3; k++) { c.save(); c.strokeStyle = '#3c2814'; c.beginPath(); c.ellipse(hx, hy, 12 + k * 5, 9 + k * 4, 0, 0, TAU); c.stroke(); c.restore(); } if (o.glimmer) { R(c, hx + 6, hy - 1, 2, 1, DA('#f8e8b0', 0.6 + 0.4 * Math.sin(t * 5))); } }
  if (o.str) { L(c, hx, hy - 90, hx, hy - 2, '#f0ece0', 1); }
}
function roomTop(c, t, o = {}) { // Endo's room straight from above, through the knothole: tatami, the low desk with the clock, the cigarette box, the futon; Endo asleep with his mouth open
  R(c, 0, 0, W, H, '#b0a474'); for (let y = 0; y < H; y += 2) R(c, 0, y, W, 1, DA('#8c8054', 0.25));
  for (const [x, y, w, h] of [[0, 0, 160, 80], [160, 0, 160, 80], [0, 80, 80, 160], [80, 80, 160, 80], [240, 80, 80, 160], [80, 160, 160, 80]]) { R(c, x, y, w, 2, '#4c3c24'); R(c, x, y, 2, h, '#4c3c24'); }
  R(c, 20, 22, 70, 36, '#5c3c24'); R(c, 22, 24, 66, 32, '#6c4830'); alarmClock(c, 38, 44, 1, t, { ring: o.ring }); cigBox(c, 56, 34, 1, {}); R(c, 74, 30, 10, 8, '#8c9cb8');
  const hx = 150, hy = 104;
  R(c, 118, 82, 150, 72, '#e8e0d0'); R(c, 118, 82, 150, 2, '#c8c0b0');                // the futon
  R(c, 122, 92, 28, 24, '#f4f0e8'); R(c, 122, 92, 28, 2, '#d8d4cc');                  // pillow
  const br = o.still ? 0 : Math.sin(t * 2.2) * 1.2;
  c.save(); c.translate(hx, hy); c.rotate(-Math.PI / 2); blit(c, endoFace({ open: true, blink: 2, k: o.still ? 's' : '' }), 0, 0, 24, 24, { s: 1.2 }); c.restore(); // lying face up: seen from straight above, the face is upright to the camera, crown to the left
  if (!o.still) { const m = Math.abs(Math.sin(t * 2.2)); E(c, hx + 8, hy, 2.4 + m, 3.6 + m, '#6c2c44'); E(c, hx + 8, hy, 1.4 + m * 0.6, 2.2 + m * 0.6, '#2c0c14'); }
  PF(c, [176, 86 - br, 266, 84, 268, 150, 176, 152 + br], '#8c4c3c'); for (let k = 0; k < 4; k++) L(c, 188 + k * 22, 86, 188 + k * 22, 150, '#a8644c'); for (let k = 0; k < 3; k++) L(c, 176, 104 + k * 16, 266, 104 + k * 16, '#7c3c30');
  if (o.snore && !o.still) { const u = fr(t * 0.6); c.save(); c.globalAlpha = 1 - u; TX(c, 'ガー', hx + 30 + u * 8, hy + 10 - u * 8, '#5c4c3c', 12, null); c.restore(); }
  if (o.bottle) { bottle(c, 72, 72, 1.2, { open: true }); R(c, 66, 70, 10, 3, '#e8e0d0'); }
  if (o.drop != null) { for (let i = 0; i < 3; i++) { const u = sg(o.drop, i * 0.35, i * 0.35 + 0.35); if (u > 0 && u < 1) E(c, hx + 8, lerp(-10, hy, u), 1.5, 2.5, '#d8e8f8'); } }
  if (o.hole) { const r = (o.r || 62) + Math.sin(t * 1.3) * 3; c.save(); c.beginPath(); c.rect(0, 0, W, H); c.arc(o.cx || hx + 8, o.cy || hy, r, 0, TAU, true); c.fillStyle = '#0a0806'; c.fill('evenodd'); c.restore(); c.save(); c.strokeStyle = '#3c2814'; c.lineWidth = 4; c.beginPath(); c.arc(o.cx || hx + 8, o.cy || hy, r, 0, TAU); c.stroke(); c.restore(); }
}
function oshiire(c, t, o = {}) { // the closet in Saburo's room: the upper shelf as a ship's bunk, four futons stacked, the loose board above; o.lift raises the board; o.head: a head hanging upside down from the hole
  R(c, 0, 0, W, H, '#3c2c1c'); R(c, 40, 30, 240, 136, '#e8d890'); for (let x = 40; x < 280; x += 3) R(c, x, 30, 1, 136, DA('#c8b870', 0.25));   // new, clean walls
  R(c, 40, 30, 240, 6, '#f4f0e8'); for (let x = 40; x < 280; x += 48) R(c, x, 30, 1, 6, '#c8c4b8');                                                   // the ceiling, just above
  R(c, 34, 104, 252, 8, '#8c6c44'); R(c, 34, 104, 252, 2, '#ac8c64');                                                                                  // the shelf
  for (let i = 0; i < 4; i++) R(c, 60, 96 - i * 6, 200, 6, ['#c84c3c', '#e8e0d0', '#5c7cac', '#e8d0a0'][i]);                                          // stacked futons
  for (let i = 0; i < 2; i++) { R(c, 70 + i * 100, 130, 70, 32, '#8c6c3c'); R(c, 70 + i * 100, 130, 70, 3, '#a8885c'); R(c, 98 + i * 100, 140, 14, 4, '#5c4024'); } // trunks below
  R(c, 28, 24, 12, 148, '#5c4428'); R(c, 280, 24, 12, 148, '#5c4428'); R(c, 28, 22, 264, 8, '#5c4428');                                              // frame
  const lift = o.lift || 0, bx = 140;
  if (lift > 0) { R(c, bx, 30 - lift, 48, 6, '#f4f0e8'); R(c, bx, 30, 48, 6, '#141008'); }
  if (o.lit) { glow(c, bx + 24, 33, 30, 8, '#f8e8b0', 0.3 * o.lit); for (let i = 0; i < 3; i++) R(c, bx + 8 + i * 14, 30, 2, 6, DA('#f8e8b0', 0.6 * o.lit)); }
  if (o.stone != null) { const u = o.stone; rock(c, bx + 24 + u * 30, lerp(30, 150, Math.min(1, u * u)), 1.2); }
  if (o.head) { R(c, bx, 30, 48, 6, '#141008'); const hy = 36 + o.head * 18, bl = blinkOf(t, 7); c.save(); c.translate(bx + 24, hy); c.scale(1, -1); blit(c, akechiFace({ blink: o.smile ? 0 : bl, smile: !!o.smile }), 0, -30, 24, 24, { s: 1.6 }); c.restore(); for (let i = 0; i < 6; i++) L(c, bx + 4 + i * 8, hy + 6, bx + 2 + i * 8 + Math.sin(t * 2 + i) * 2, hy + 16 + hash(i) * 6, '#141418', 2); }
}
function toeikan(c, t, o = {}) { // the brand-new lodging house: two storeys of glass shoji, the sign on the gate
  VG(c, 0, 0, W, 120, o.night ? ['#0c1020', '#1c2440', '#2c3454'] : ['#8cb4dc', '#b4cce4', '#d8e4ec']);
  R(c, 20, 40, 280, 110, '#c8a878'); for (let x = 20; x < 300; x += 4) R(c, x, 40, 1, 110, DA('#a88858', 0.4));
  PF(c, [10, 44, 160, 18, 310, 44], '#3c4048'); for (let i = 0; i < 12; i++) L(c, 14 + i * 25, 44, 160, 20, '#2c3038');
  for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) { const x = 32 + i * 44, y = 54 + f * 48; R(c, x, y, 34, 28, '#5c4428'); R(c, x + 2, y + 2, 30, 24, o.night ? (hash(i + f * 9) > 0.4 ? '#f8d888' : '#2c2418') : '#e8ecf0'); R(c, x + 16, y + 2, 1, 24, '#5c4428'); R(c, x + 2, y + 13, 30, 1, '#5c4428'); }
  R(c, 20, 96, 280, 4, '#5c4428'); R(c, 0, 150, W, H - 150, '#8c7c64');
  R(c, 138, 112, 44, 38, '#3c2c1c'); R(c, 142, 116, 36, 34, '#1c140c');
  R(c, 186, 98, 16, 42, '#f0ece0'); vText(c, '東栄館', 189, 101, '#1c1c1c', 12);
}
function planMap(c, t, k = 1) { // the plan: rooms in a square ring around the garden, the roof space a loop with no dead end
  R(c, 0, 0, W, H, '#1c1814'); R(c, 70, 40, 180, 120, '#e8dcb8'); R(c, 110, 70, 100, 60, '#7c9c5c'); TX(c, '中庭', 148, 92, '#1c2c14', 12, null);
  for (let i = 0; i < 6; i++) { L(c, 70 + i * 30, 40, 70 + i * 30, 70, '#5c4c34'); L(c, 70 + i * 30, 130, 70 + i * 30, 160, '#5c4c34'); } for (let i = 0; i < 2; i++) { L(c, 70, 70 + i * 30 + 30, 110, 70 + i * 30 + 30, '#5c4c34'); L(c, 210, 70 + i * 30 + 30, 250, 70 + i * 30 + 30, '#5c4c34'); }
  c.save(); c.strokeStyle = '#5c4c34'; c.lineWidth = 2; c.strokeRect(70, 40, 180, 120); c.strokeRect(110, 70, 100, 60); c.restore();
  const per = [[90, 55], [230, 55], [230, 145], [90, 145], [90, 55]], n = 40, u = fr(t * 0.12);
  for (let i = 0; i < n; i++) { const s = (i / n + u) % 1 * 4, j = Math.floor(s), f = s - j; if (i / n > k) continue; const [x0, y0] = per[j], [x1, y1] = per[j + 1]; R(c, lerp(x0, x1, f) - 1, lerp(y0, y1, f) - 1, 3, 3, '#c81818'); }
}
function cafe(c, t) { R(c, 0, 0, W, H, '#2c1c14'); for (let x = 0; x < W; x += 40) R(c, x, 0, 2, 150, '#1c120c'); for (let i = 0; i < 3; i++) { lampGlow(c, 60 + i * 100, 40, t, 50); R(c, 58 + i * 100, 20, 4, 16, '#8c6c3c'); E(c, 60 + i * 100, 40, 8, 6, '#f8d888'); } R(c, 0, 150, W, H - 150, '#3c2418'); R(c, 100, 118, 120, 6, '#6c4428'); R(c, 156, 124, 8, 30, '#4c2c18'); for (const x of [126, 186]) { R(c, x, 110, 8, 8, '#f0ece4'); R(c, x - 2, 117, 12, 2, '#f0ece4'); } }
function asakusa(c, t, o = {}) { // the alleys of Asakusa between the moving-picture houses: banners, a bare wall for chalk arrows
  VG(c, 0, 0, W, 150, ['#1c1428', '#3c2440', '#5c3450']); R(c, 0, 30, 110, 120, '#4c3c34'); R(c, 210, 30, 110, 120, '#4c3c34');
  for (let i = 0; i < 4; i++) { const x = 8 + i * 26; R(c, x, 34, 14, 50, ['#c83c3c', '#e8c848', '#3c6cac', '#c83c8c'][i]); R(c, x + 6, 30, 2, 56, '#2c2018'); }
  for (let i = 0; i < 3; i++) { const x = 220 + i * 30; R(c, x, 40, 20, 46, ['#e8c848', '#c83c3c', '#5ca85c'][i]); }
  for (let i = 0; i < 8; i++) E(c, 20 + i * 40, 26, 6, 8, DA('#f8a848', 0.6 + 0.4 * Math.sin(t * 3 + i)));
  R(c, 110, 50, 100, 100, '#5c544c'); for (let y = 50; y < 150; y += 10) for (let x = 110 + ((y / 10) % 2) * 10; x < 210; x += 20) R(c, x, y, 1, 10, '#4c443c'); for (let y = 50; y < 150; y += 10) R(c, 110, y, 100, 1, '#4c443c');
  R(c, 0, 150, W, H - 150, '#2c2420');
  const k = o.arrows || 0; for (let i = 0; i < 3; i++) { const u = clamp(k * 3 - i, 0, 1); if (u <= 0) continue; const x = 124 + i * 30, y = 80 + i * 18; L(c, x, y, x + 20 * u, y, '#f4f0e8', 2); if (u >= 1) { L(c, x + 20, y, x + 14, y - 5, '#f4f0e8', 2); L(c, x + 20, y, x + 14, y + 5, '#f4f0e8', 2); } }
}

/* ---- faces ---- */
const saburoFace = (o = {}) => taishoFace('sbF' + (o.grin ? 'g' : '') + (o.fear ? 'f' : '') + (o.dull ? 'd' : ''), Object.assign({ sk: '#ecd0b0', sk2: '#c8ac8c', cloth: '#3c4c5c', collar: 'kimono', hair: 'part', brow: o.fear ? 'worry' : 'sharp', eye: o.dull ? 'small' : 'sharp', pale: o.fear || o.dull }, o));
const endoFace = (o = {}) => taishoFace('enF' + (o.open ? 'o' : ''), Object.assign({ sk: '#e8d0c0', sk2: '#c8b0a0', cloth: '#5c5c64', collar: 'tie', tie: '#7c2c4c', hair: 'part', brow: 'normal', eye: 'smile', bigLip: !o.open, cheek: '#e8b8b0' }, o));
const kitamuraFace = (o = {}) => taishoFace('kmF', Object.assign({ sk: '#e8c8a8', sk2: '#c8a888', cloth: '#3c3c44', collar: 'tie', tie: '#4c2c2c', hair: 'part', brow: 'worry', eye: 'small', glasses: true }, o));
const PORTRAITS = {
  saburo: p => withMouth('pmsb', saburoFace({ blink: p.blink }), p, 24, 30), akechi: p => withMouth('pmak', akechiFace({ blink: p.blink }), p, 24, 30),
  endo: p => withMouth('pmen', endoFace({ blink: p.blink }), p, 24, 30), kitamura: p => withMouth('pmkm', kitamuraFace({ blink: p.blink }), p, 24, 30),
};

function motes(c, t, col = '#d8c8a8', n = 18) { glow(c, 160, 100, 200, 130, col, 0.05 + 0.05 * Math.sin(t * 2.5)); for (let i = 0; i < n; i++) { const u = fr(t * 0.06 + hash(i * 7)); P(c, 10 + hash(i + 11) * 300 + Math.sin(t * 0.8 + i) * 8, 20 + u * 150, DA(col, 0.6 * Math.sin(u * 3.14))); R(c, 10 + hash(i + 11) * 300 + Math.sin(t * 0.8 + i) * 8, 20 + u * 150, 1, 1, DA(col, 0.3 * Math.sin(u * 3.14))); } }

function lieDown(c, st, x, y, o = {}) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); robe(c, st, 0, 0, o); c.restore(); } // lying on his back, head to the left, feet at (x, y)
function trunkClose(c, t, k) { // the wicker trunk opened, the hand going in, the brown bottle coming out
  R(c, 0, 0, W, H, '#2c2014'); R(c, 50, 90, 220, 80, '#8c6c3c'); for (let x = 54; x < 266; x += 6) R(c, x, 94, 3, 72, '#a8885c'); R(c, 50, 90, 220, 6, '#5c4024');
  PF(c, [50, 90, 270, 90, 250, 40, 70, 40], '#6c5030'); R(c, 80, 96, 160, 40, '#1c140c');
  const hy = lerp(40, 120, Math.min(1, k * 2)) - Math.max(0, k * 2 - 1) * 80; R(c, 150, hy - 60, 18, 60, '#3c4c5c'); E(c, 159, hy + 4, 10, 8, '#ecd0b0');
  if (k > 0.5) bottle(c, 159, hy + 14, 2.2); }
