/* ================= 文庫 #023 D坂の殺人事件: helpers, cast, places, props & portraits (Taisho kit shared with #017/#019) ================= */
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


/* ================= #023 additions ================= */
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; }; // 0..1 through a line
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });

/* ---- cast ---- */
const WATASHI = { id: 'wt', spk: 'watashi', robe: '#5c6c7c', robe2: '#4c5c6c', trim: '#c8ccd0', sash: '#2c2c34', skin: '#ecd0b0', skin2: '#c8ac8c', hair: '#141418' };           // "I": a young idler in a grey-blue kimono
const AKECHI_Y = { id: 'ay', spk: 'akechi', robe: '#ece8dc', robe2: '#d8d4c8', trim: '#f4f0e8', sash: '#3c3c44', skin: '#ecd0b0', skin2: '#c8ac8c', hair: '#141418', stripe: '#1c1c28' }; // Akechi in the loud, broad-striped yukata
const AKECHI_K = { id: 'ak2', spk: 'akechi', robe: '#6c6458', robe2: '#5c5448', trim: '#a8a090', sash: '#8c8478', skin: '#ecd0b0', skin2: '#c8ac8c', hair: '#141418' };              // Akechi at home: plain cotton kimono, a limp sash
const WIFE = { id: 'wf', robe: '#b8c4d8', robe2: '#98a4b8', trim: '#e8ecf0', sash: '#5c3c5c', skin: '#f0d8c4', skin2: '#d0b4a0', hair: '#141418', hat: 'bun', female: true };         // the bookseller's wife, in a summer yukata
const HUSBAND = { id: 'hb', robe: '#6c6c5c', robe2: '#5c5c4c', trim: '#b8b4a0', sash: '#2c2c24', skin: '#ecd4bc', skin2: '#ccb49c', hair: '#141418' };                                // the bookseller: slight and young
const SOBA = { id: 'sb', robe: '#4c3c2c', robe2: '#3c2c20', trim: '#e8e4dc', sash: '#e8e4dc', skin: '#e0bc98', skin2: '#c09c78', hair: '#141418' };                                  // the noodle-shop master: white apron ties
const SOBA_W = { id: 'sw', robe: '#7c6c5c', robe2: '#6c5c4c', trim: '#d8d0c0', sash: '#8c3c3c', skin: '#ecd0b8', skin2: '#ccb098', hair: '#141418', hat: 'bun', female: true };
const KOBA = { id: 'kb', spk: 'kobayashi', top: 'jacket', coat: '#1c1c20', shirt: '#f0ece4', tie: '#3c3c44', pants: '#e8e4dc', shoes: '#2c2420', skin: '#e4c4a4', hair: '#141418' }; // detective Kobayashi: black alpaca coat, white trousers
const ISHA = { id: 'is', top: 'jacket', coat: '#5c5c64', shirt: '#f0ece4', tie: '#5c1c1c', pants: '#4c4c54', shoes: '#141414', skin: '#ecd4b8', hair: '#3c3c3c', glasses: true };
const GAKU1 = { id: 'g1', spk: 'gakusei1', top: 'uniform', coat: '#1c1c28', coat2: '#141420', pants: '#1c1c28', shoes: '#141414', skin: '#f0d4b4', hair: '#141418', hat: 'cap', hatCol: '#141420' };
const GAKU2 = { id: 'g2', spk: 'gakusei2', top: 'uniform', coat: '#2c2c3c', coat2: '#24243c', pants: '#2c2c3c', shoes: '#1c1c1c', skin: '#ecd0b0', hair: '#141418', hat: 'cap', hatCol: '#24242c', glasses: true };
const ICE = { id: 'ic', top: 'shirt', coat: '#b8b0a0', shirt: '#b8b0a0', pants: '#8c7c4c', shoes: '#3c3024', skin: '#dcb490', hair: '#2c2420' };   // the ice-cream seller: crepe shirt, khaki trousers
const KASHI = { id: 'ks', robe: '#5c4c3c', robe2: '#4c3c2c', trim: '#b8a890', sash: '#2c2420', skin: '#e0c0a0', skin2: '#c0a080', hair: '#3c3c3c', old: true };
const TOKEI = { id: 'tk', robe: '#3c4c4c', robe2: '#2c3c3c', trim: '#a8b8b8', sash: '#1c2424', skin: '#e4c8a8', skin2: '#c4a888', hair: '#5c5c5c', old: true };
const OKAMI = { id: 'ok', robe: '#4c4454', robe2: '#3c3444', trim: '#b8b0c0', sash: '#7c5c3c', skin: '#e8ccb0', skin2: '#c8ac90', hair: '#141418', hat: 'bun', female: true };
const TOWN = [0, 1, 2, 3].map(i => ({ id: 'tw' + i, robe: ['#5c5c6c', '#7c6c5c', '#4c5c4c', '#8c7c6c'][i], robe2: ['#4c4c5c', '#6c5c4c', '#3c4c3c', '#7c6c5c'][i], trim: '#c8c4b8', sash: '#2c2c2c', skin: '#e8c8a8', skin2: '#c8a888', hair: '#141418', hat: i === 3 ? 'bun' : undefined, female: i === 3 }));

/* the broad stripes: recolour every other pair of columns of the robe */
const hx3 = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function stripeFig(st, o) {
  const base = robeFig(st, o), w = base.width, h = base.height;
  return SPR('stp' + st.id + (o.pose || '') + (o.arm || '') + (o.expr || '') + (o.blink || 0) + (o.f == null ? '' : o.f), w, h, c => {
    c.drawImage(base, 0, 0); const im = c.getImageData(0, 0, w, h), d = im.data, A = hx3(st.robe), B = hx3(st.robe2), Sc = hx3(st.stripe);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] < 128) continue; const m = (d[i] === A[0] && d[i + 1] === A[1] && d[i + 2] === A[2]) || (d[i] === B[0] && d[i + 1] === B[1] && d[i + 2] === B[2]); if (m && x % 5 < 2) { d[i] = Sc[0]; d[i + 1] = Sc[1]; d[i + 2] = Sc[2]; } }
    c.putImageData(im, 0, 0);
  });
}
function mop(c, x, hy, s = 1) { for (let i = -2; i <= 2; i++) E(c, x + i * 2.6 * s, hy - 7 * s + (i % 2 ? 1 : -0.5) * s, 2.6 * s, 2.6 * s, '#141418'); E(c, x - 6 * s, hy - 3 * s, 1.6 * s, 2.4 * s, '#141418'); E(c, x + 6 * s, hy - 3 * s, 1.6 * s, 2.4 * s, '#141418'); }
function akechi(c, x, y, o = {}) { // Akechi: striped yukata (o.home: the plain kimono) and the shaggy mop of hair
  const st = o.home ? AKECHI_K : AKECHI_Y, s = o.s || 1, fo = { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink };
  blit(c, o.home ? robeFig(st, fo) : stripeFig(st, fo), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s });
  const top = o.pose === 'sit' ? 28 : o.pose === 'kneel' ? 26 : 46; mop(c, x, y - top * s, s);
}
function lieDown(c, st, x, y, o = {}) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); robe(c, st, 0, 0, o); c.restore(); } // lying on the back, head to the left, feet at (x, y)
function silh(c, x, y, s = 1, col = '#1c1418') { E(c, x, y - 48 * s, 6 * s, 7 * s, col); PF(c, [x - 7 * s, y - 40 * s, x + 7 * s, y - 40 * s, x + 11 * s, y, x - 11 * s, y], col); }

/* ---- places ---- */
function shopFront(c, x, w, o) { // one shop of the row across the street, front open, lit inside
  R(c, x, 44, w, 106, '#3c3028'); R(c, x, 40, w, 10, '#241c18'); R(c, x - 2, 48, w + 4, 4, '#1c1410');
  R(c, x + 3, 60, w - 6, 70, o.lit === false ? '#2c241c' : '#7c6444'); if (o.lit !== false) glow(c, x + w / 2, 96, w * 0.6, 34, '#f8d888', 0.18);
  R(c, x + w / 2 - 14, 52, 28, 7, '#e8dcc0'); TX(c, o.name, x + w / 2 - o.name.length * 4, 52, '#2c1c14', 8, null);
}
function bookshop(c, t, o = {}) { // the bookshop from across the street: shelves to the ceiling, the island table, the shoji at the back right with its lattice (o.lat 1 open .. 0 shut)
  const x = 116, w = 88;
  R(c, x, 44, w, 106, '#3c3028'); R(c, x, 40, w, 10, '#241c18'); R(c, x - 2, 48, w + 4, 4, '#1c1410');
  R(c, x + 3, 58, w - 6, 72, '#8c7450'); glow(c, x + w / 2, 92, 54, 40, '#f8d888', 0.2);
  for (let r = 0; r < 4; r++) { books(c, x + 4, 72 + r * 15, 5, r + 1); books(c, x + w - 22, 72 + r * 15, 5, r + 7); }
  R(c, x + 24, 62, 30, 46, '#5c4430'); for (let r = 0; r < 3; r++) books(c, x + 25, 76 + r * 14, 7, r + 3);
  const sx = x + 56, sy = 62; R(c, sx, sy, 16, 46, '#efe6cc'); R(c, sx, sy, 16, 2, '#6c4c30'); R(c, sx, sy + 44, 16, 2, '#6c4c30'); R(c, sx, sy, 1, 46, '#6c4c30'); R(c, sx + 15, sy, 1, 46, '#6c4c30');
  const lat = o.lat == null ? 1 : o.lat; R(c, sx + 2, sy + 16, 12, 14, '#6c4c30'); for (let i = 0; i < 4; i++) R(c, sx + 3 + i * 3, sy + 17, Math.max(0, 2 * lat), 12, o.dark ? '#141010' : '#3c2c1c');
  if (o.dark) R(c, sx + 1, sy + 1, 14, 15, '#e8dcc0');
  R(c, sx - 2, sy + 46, 20, 6, '#a8a070'); R(c, x + 30, 112, 26, 10, '#6c4c30'); books(c, x + 31, 112, 7, 9);
  R(c, x + w / 2 - 12, 52, 24, 7, '#e8dcc0'); TX(c, '古本', x + w / 2 - 8, 52, '#2c1c14', 8, null);
  if (o.wife) robe(c, WIFE, sx + 8, sy + 52, { pose: 'sit', s: 0.8 });
}
function dzaka(c, t, o = {}) { // the D-zaka street at night, seen across from the cafe: noodle shop, tabi shop, the bookshop, clock shop, sweet shop
  VG(c, 0, 0, W, 50, ['#04060c', '#0c1424', '#1c2438']); for (let i = 0; i < 14; i++) P(c, hash(i) * W, hash(i + 5) * 30, DA('#c8d0e0', 0.5 + 0.5 * Math.sin(t * 2 + i)));
  shopFront(c, 0, 58, { name: '旭屋' }); shopFront(c, 60, 54, { name: '足袋' }); bookshop(c, t, o); shopFront(c, 206, 54, { name: '時計' }); shopFront(c, 262, 58, { name: '菓子' });
  if (!o.noNoren) { R(c, 8, 60, 42, 14, '#2c3c5c'); for (let i = 0; i < 3; i++) R(c, 21 + i * 14, 60, 1, 14, '#1c2438'); TX(c, 'そば', 20, 61, '#f0ece0', 8, null); }
  for (const lx of [30, 290]) { R(c, lx, 50, 2, 10, '#1c1410'); E(c, lx + 1, 64, 4, 5, '#c83c2c'); E(c, lx + 1, 64, 2, 3, '#f8c888'); }
  R(c, 0, 128, W, H - 128, '#2c2824'); R(c, 0, 128, W, 2, '#1c1814'); for (let i = 0; i < 16; i++) R(c, hash(i * 7) * W, 134 + hash(i * 3) * 60, 3, 1, DA('#4c443c', 0.6));
  if (o.win) { R(c, 0, 0, W, 10, '#2c1c14'); R(c, 0, 0, 10, 150, '#2c1c14'); R(c, W - 10, 0, 10, 150, '#2c1c14'); R(c, 158, 0, 4, 140, '#2c1c14'); R(c, 0, 136, W, 20, '#3c2418'); R(c, 0, 134, W, 3, '#6c4428'); for (const gx of [120, 200]) { R(c, gx, 122, 8, 12, DA('#c8dce8', 0.7)); R(c, gx + 1, 126, 6, 7, '#5c3c24'); } }
}
function shopIn(c, t, o = {}) { // inside the bookshop: shelves, the island table, the half mat and the shoji to the back room
  R(c, 0, 0, W, 150, '#6c5438'); glow(c, 160, 60, 150, 70, '#f8d888', 0.12);
  for (let r = 0; r < 7; r++) { books(c, 4, 24 + r * 18, 16, r + 2); books(c, 236, 24 + r * 18, 16, r + 9); } R(c, 0, 0, W, 8, '#3c2c1c');
  for (let r = 0; r < 5; r++) books(c, 90, 30 + r * 18, 14, r + 4);
  const sx = 186, sy = 28; R(c, sx, sy, 44, 104, '#efe6cc'); for (let gx = 0; gx <= 44; gx += 11) R(c, sx + gx, sy, 2, 104, '#7c5c3c'); for (let gy = 0; gy <= 104; gy += 21) R(c, sx, sy + gy, 44, 2, '#7c5c3c');
  const lat = o.lat == null ? 0 : o.lat; R(c, sx + 4, sy + 36, 36, 30, '#6c4c30'); for (let i = 0; i < 6; i++) R(c, sx + 6 + i * 6, sy + 38, Math.max(0, 4 * lat), 26, '#141010');
  if (o.open) { R(c, sx, sy, 44 * o.open, 104, '#0c0808'); }
  R(c, 180, 132, 56, 18, '#a8a070'); R(c, 180, 132, 56, 2, '#6c5c34');
  R(c, 0, 150, W, H - 150, '#4c4034'); R(c, 100, 118, 76, 12, '#5c4430'); books(c, 102, 118, 16, 11);
}
function backRoom(c, t, o = {}) { // the six-mat back room: engawa and the tiny garden at the back, fusuma on the right, the bulb on its cord; o.lit 0..1, o.body
  const lit = o.lit || 0;
  R(c, 0, 0, W, 150, '#8c7c5c'); R(c, 0, 0, W, 24, '#4c3c2c'); R(c, 0, 22, W, 3, '#2c2018');
  R(c, 110, 30, 110, 94, '#1c2418'); for (let i = 0; i < 6; i++) E(c, 120 + i * 18, 112, 10, 12, '#24341c'); R(c, 196, 40, 18, 60, '#3c3428'); R(c, 110, 116, 110, 8, '#6c5c44'); R(c, 108, 30, 3, 94, '#4c3c2c'); R(c, 220, 30, 3, 94, '#4c3c2c');
  for (let i = 0; i < 2; i++) { const fx = 232 + i * 44; R(c, fx, 30, 42, 120, '#d8ccb0'); R(c, fx, 30, 42, 2, '#5c4430'); R(c, fx + 36, 80, 2, 10, '#5c4430'); }
  R(c, 20, 30, 70, 120, '#5c4834'); R(c, 24, 34, 62, 112, '#4c3c2c');
  R(c, 98, 76, 6, 9, '#141414'); R(c, 100, 79, 2, 3, '#3c3c3c'); if (o.powder) { for (let i = 0; i < 10; i++) P(c, 96 + hash(i) * 10, 74 + hash(i + 3) * 13, '#f8f8f0'); }
  R(c, 0, 150, W, H - 150, '#a89c6c'); R(c, 0, 150, W, 2, '#5c4c34');
  L(c, 160, 25, 160, 46, '#2c2c2c'); R(c, 152, 44, 16, 4, '#3c3c3c'); E(c, 160, 52, 5, 6, lit ? '#f8f0c8' : '#8c8c84');
  if (o.body) { lieDown(c, WIFE, 120, 146, { blink: 2 }); }
  for (const p of (o.people || [])) p(c);
  if (lit > 0) { glow(c, 160, 60, 160, 110, '#f8e8b0', 0.22 * lit); } else dim(c, 0.72, '#04040a');
  if (lit <= 0 && o.slit) { R(c, 0, 0, 6, 150, DA('#f8d888', 0.25)); }
}
function alley(c, t, o = {}) { // the dead-end back alley: mud, geta prints; at its mouth the ice-cream stand under a lantern
  VG(c, 0, 0, W, 60, ['#04060c', '#0c1020', '#141c2c']);
  PF(c, [0, 0, 120, 50, 120, 150, 0, 150], '#2c2820'); PF(c, [W, 0, 200, 50, 200, 150, W, 150], '#2c2820');
  for (let i = 0; i < 4; i++) { R(c, 20 + i * 24, 70 + i * 4, 10, 40 - i * 6, '#1c1814'); R(c, 286 - i * 24, 70 + i * 4, 10, 40 - i * 6, '#1c1814'); }
  R(c, 120, 50, 80, 100, '#141410'); R(c, 0, 150, W, H - 150, '#3c3424'); PF(c, [120, 150, 200, 150, 260, 240, 60, 240], '#4c4030');
  for (let i = 0; i < 14; i++) { const x = 110 + hash(i) * 100, y = 160 + hash(i + 7) * 60; E(c, x, y, 3, 1.5, '#2c2418'); E(c, x + 6, y + 2, 3, 1.5, '#2c2418'); }
  if (o.stand !== false) { const sx = o.sx || 240; R(c, sx - 20, 112, 40, 28, '#e8e0d0'); R(c, sx - 20, 108, 40, 4, '#c83c3c'); R(c, sx - 18, 140, 4, 10, '#3c3024'); R(c, sx + 14, 140, 4, 10, '#3c3024'); TX(c, 'アイス', sx - 14, 118, '#c83c3c', 8, null); E(c, sx + 22, 86, 6, 8, '#f8c070'); L(c, sx + 22, 74, sx + 22, 78, '#2c2c2c'); glow(c, sx + 22, 90, 40, 30, '#f8c070', 0.2); }
}
function roofs(c, t, o = {}) { // the rooftops at night: the bookshop's upper window with its fixed lattice; two doors down, the sweet-seller on his drying deck with the shakuhachi
  VG(c, 0, 0, W, 150, ['#04060c', '#0c1428', '#1c2440']); E(c, 270, 30, 8, 8, '#f8f0c8'); for (let i = 0; i < 12; i++) P(c, hash(i * 3) * W, hash(i + 2) * 50, '#c8d0e0');
  for (let i = 0; i < 6; i++) { const x = i * 56 - 10; PF(c, [x, 96, x + 28, 78, x + 56, 96], '#1c1c24'); R(c, x + 2, 96, 52, 54, '#2c2828'); }
  R(c, 120, 104, 30, 22, '#f8d888'); for (let i = 0; i < 6; i++) R(c, 122 + i * 5, 104, 2, 22, '#3c2c1c'); R(c, 120, 104, 30, 2, '#3c2c1c');
  R(c, 214, 98, 60, 3, '#5c4c3c'); for (let i = 0; i < 6; i++) R(c, 216 + i * 11, 101, 2, 12, '#4c3c2c');
  robe(c, KASHI, 244, 100, { pose: 'sit', s: 0.9 }); L(c, 248, 78, 258, 92, '#c8b070', 2); noteFlo(c, 256, 70, t);
}
function blockMap(c, t, o = {}) { // the block from above: the street, the row of shops, the dead-end alley behind, the ice-cream stand at its mouth; o.x = how many ways are crossed out
  R(c, 0, 0, W, H, '#1c1814'); R(c, 20, 20, 280, 130, '#e8dcc0'); R(c, 24, 24, 272, 122, '#d8ccb0');
  R(c, 24, 118, 272, 28, '#a89c84'); TX(c, '大通り', 140, 126, '#5c4c3c', 8, null);
  const names = ['旭屋', '足袋', '古本', '時計', '菓子'];
  for (let i = 0; i < 5; i++) { const x = 34 + i * 52; R(c, x, 80, 48, 36, i === 2 ? '#c8a878' : '#b8ac94'); R(c, x, 80, 48, 2, '#5c4c3c'); TX(c, names[i], x + 16, 92, i === 2 ? '#8c1c1c' : '#5c4c3c', 8, null); }
  R(c, 34, 56, 252, 20, '#8c8070'); TX(c, '路地', 150, 60, '#e8dcc0', 8, null); R(c, 34, 30, 252, 24, '#b8ac94'); R(c, 286, 56, 10, 20, '#a89c84');
  R(c, 262, 58, 16, 14, '#f0ece4'); R(c, 262, 58, 16, 2, '#c83c3c');
  const X = (x, y, k) => { if (k <= 0) return; const u = Math.min(1, k); L(c, x - 7, y - 7, x - 7 + 14 * u, y - 7 + 14 * u, '#c81818', 3); if (u >= 1) L(c, x + 7, y - 7, x - 7, y + 7, '#c81818', 3); };
  const k = o.x || 0; X(270, 66, k * 3); X(138, 86, k * 3 - 1); X(138, 112, k * 3 - 2);
  if (o.ghost) { c.save(); c.globalAlpha = 0.6 + 0.3 * Math.sin(t * 3); silh(c, 138, 112, 0.5, '#3c3c4c'); c.restore(); }
}
function akechiRoom(c, t, o = {}) { // Akechi's four-and-a-half mats, buried in books: banks of books narrowing to the ceiling
  R(c, 0, 0, W, 150, '#6c5c44'); R(c, 0, 0, W, 20, '#3c2c1c'); R(c, 130, 30, 60, 44, '#3c2c1c'); VG(c, 134, 34, 52, 36, ['#8cb8e0', '#b8d4ec', '#d8e8f4']); R(c, 159, 30, 2, 44, '#3c2c1c');
  for (let r = 0; r < 7; r++) { const w = 120 - r * 14, y = 150 - r * 18; for (let x = 0; x < w; x += 30) books(c, x, y, 8, r * 5 + x); for (let x = W - w; x < W; x += 30) books(c, x, y, 8, r * 7 + x + 3); }
  for (let r = 0; r < 3; r++) books(c, 120 + r * 30, 150, 6, r + 20);
  R(c, 0, 150, W, H - 150, '#8c8058'); for (let i = 0; i < 6; i++) books(c, 10 + i * 52, 170 + (i % 2) * 18, 8, i + 30);
}
function latticeCU(c, t, o = {}) { // the lattice slits big, and behind them the cloth: o.off shifts the cloth; o.cloth 'stripe'|'black'|'white'
  R(c, 0, 0, W, H, '#2c2018'); const x0 = 70, y0 = 20, w = 180, h = 110, off = o.off || 0;
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
  if (o.cloth === 'black') R(c, x0, y0, w, h, '#1c1c28'); else if (o.cloth === 'white') R(c, x0, y0, w, h, '#ece8dc'); else { R(c, x0, y0, w, h, '#ece8dc'); for (let x = x0 - 40 + (off % 40); x < x0 + w; x += 40) R(c, x, y0, 20, h, '#1c1c28'); }
  c.restore();
  if (o.slats !== false) for (let x = x0; x < x0 + w; x += 40) { R(c, x + 20, y0, 20, h, '#8c6c48'); R(c, x + 20, y0, 2, h, '#a8885c'); }
  R(c, x0 - 6, y0 - 6, w + 12, 6, '#5c4430'); R(c, x0 - 6, y0 + h, w + 12, 6, '#5c4430'); R(c, x0 - 6, y0, 6, h, '#5c4430'); R(c, x0 + w, y0, 6, h, '#5c4430');
}
function eye(c, x, y, col = '#f0ece0') { E(c, x, y, 9, 5, col); E(c, x, y, 4, 4, '#3c2c1c'); E(c, x, y, 2, 2, '#0c0808'); }
function printCU(c, t, o = {}) { // a sheet of hanshi with an ink thumbprint; o.two: a second print pressed across it
  R(c, 0, 0, W, H, '#3c2c1c'); R(c, 80, 22, 160, 118, '#f4f0e4'); R(c, 80, 22, 160, 2, '#d8d0c0');
  const fp = (cx, cy, rot, a) => { c.save(); c.translate(cx, cy); c.rotate(rot); c.globalAlpha = a; for (let i = 1; i < 9; i++) { c.beginPath(); c.ellipse(0, i * 0.6, i * 2.6, i * 3.4, 0, Math.PI * 1.05, Math.PI * 2.95); c.strokeStyle = '#1c1c24'; c.lineWidth = 1.2; c.stroke(); } c.restore(); };
  fp(160, 80, 0, 1); if (o.two) fp(160, 80, 0.9, Math.min(1, o.two) * 0.85);
  if (o.mag) { c.save(); c.strokeStyle = '#c8a048'; c.lineWidth = 3; c.beginPath(); c.arc(184, 66, 22, 0, TAU); c.stroke(); L(c, 200, 82, 220, 104, '#5c3c24', 4); c.restore(); }
}
function bulbCU(c, t, o = {}) { // the bulb: the broken tungsten filament; o.join 0..1 jolts the ends together and the bulb lights
  const j = o.join || 0, on = j >= 1;
  R(c, 0, 0, W, H, on ? '#3c3020' : '#0c0c10'); if (on) glow(c, 160, 84, 140, 100, '#f8e8b0', 0.5);
  L(c, 160, 0, 160, 28, '#2c2c2c', 2); R(c, 148, 28, 24, 14, '#8c8c84'); for (let i = 0; i < 3; i++) R(c, 148, 31 + i * 4, 24, 1, '#5c5c54');
  E(c, 160, 72, 30, 34, on ? DA('#fff8e0', 0.9) : DA('#c8d0d8', 0.35)); E(c, 150, 60, 6, 10, DA('#ffffff', 0.3));
  L(c, 152, 42, 150, 70, '#5c5c54'); L(c, 168, 42, 170, 70, '#5c5c54');
  const gap = (1 - Math.min(1, j)) * 6; L(c, 150, 70, 158 - gap, 76, on ? '#fff0a0' : '#3c3c3c', 2); L(c, 170, 70, 162 + gap, 76, on ? '#fff0a0' : '#3c3c3c', 2);
  if (j > 0.6 && j < 1.2) { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 9; L(c, 160, 76, 160 + Math.cos(a) * 10, 76 + Math.sin(a) * 10, '#f8f0a0'); } }
}
function expHall(c, t, o = {}) { // the scholars' meeting: rows of heads from behind; a clown runs through; their guesses at the colour float up
  R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 0, W, 40, '#2c241c'); for (let i = 0; i < 4; i++) R(c, 30 + i * 80, 46, 40, 60, '#4c4438'); R(c, 140, 40, 40, 90, '#1c1814');
  const k = o.run || 0; if (k > 0 && k < 1) { const x = lerp(-20, 340, k); person(c, { id: 'cl', top: 'shirt', coat: '#e83c3c', shirt: '#e8c848', pants: '#3c6cac', shoes: '#c83c3c', skin: '#f8e0d0', hair: '#e8c848' }, x, 132, { f: walk(t * 2) }); silh(c, x - 40, 132, 0.95, '#1c1c24'); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = 18 + i * 36 + r * 18, y = 132 + r * 14; E(c, x, y, 9, 10, '#2c2420'); E(c, x, y - 2, 8, 8, ['#141418', '#5c5c5c', '#3c2c20'][(i + r) % 3]); }
  if (o.cards) { const words = [['赤', '#c83c3c'], ['茶色', '#8c5c3c'], ['縞', '#3c3c3c'], ['山高帽', '#3c3c4c'], ['コーヒー色', '#6c4c2c']]; for (let i = 0; i < 5; i++) { const u = sg(o.cards, i * 0.15, i * 0.15 + 0.3); if (u <= 0) continue; const x = 30 + i * 56, y = 84 - u * 10; R(c, x - 2, y - 2, words[i][0].length * 9 + 8, 16, '#f4f0e4'); TX(c, words[i][0], x + 2, y, words[i][1], 8, null); TX(c, '？', x + words[i][0].length * 9 - 2, y, '#5c4c3c', 8, null); } }
}
function sobaIn(c, t, o = {}) { // the noodle shop: noren, the counter; the earthen passage runs straight back to the privy and the back gate
  R(c, 0, 0, W, 150, '#5c4430'); glow(c, 100, 60, 120, 70, '#f8d888', 0.15); R(c, 0, 0, W, 16, '#3c2c1c');
  R(c, 10, 16, 80, 20, '#2c3c5c'); for (let i = 0; i < 3; i++) R(c, 36 + i * 26, 16, 1, 20, '#1c2438'); TX(c, 'そば', 38, 20, '#f0ece0', 8, null);
  R(c, 20, 96, 150, 10, '#8c6c48'); R(c, 20, 106, 150, 44, '#6c5038'); for (let i = 0; i < 3; i++) { E(c, 50 + i * 40, 94, 8, 3, '#2c1c14'); E(c, 50 + i * 40, 93, 6, 2, '#c8a878'); }
  R(c, 190, 30, 120, 120, '#3c3024'); PF(c, [190, 150, 310, 150, 290, 60, 210, 60], '#4c4030'); R(c, 230, 54, 40, 50, '#1c1410'); R(c, 274, 60, 20, 30, '#8c7c5c'); TX(c, '便所', 276, 66, '#2c2018', 8, null); R(c, 238, 58, 24, 46, '#6c5034'); TX(c, '裏木戸', 236, 46, '#f8e8b0', 8, null);
  if (o.route) { const k = Math.min(1, o.route); c.save(); c.setLineDash([4, 3]); c.strokeStyle = '#f8d848'; c.lineWidth = 2; c.beginPath(); c.moveTo(120, 140); c.lineTo(lerp(120, 250, k), lerp(140, 80, k)); c.stroke(); c.restore(); }
  R(c, 0, 150, W, H - 150, '#4c4034');
}
function paperCU(c, t, o = {}) { // the evening paper, the society page; one small item
  R(c, 0, 0, W, H, '#2c2418'); R(c, 40, 16, 240, 130, '#e8e0cc'); for (let i = 0; i < 20; i++) for (let k = 0; k < 9; k++) if (!(i > 4 && i < 9 && k > 2 && k < 8)) R(c, 266 - i * 11, 26 + k * 12, 2, 8, '#5c5448');
  R(c, 186, 44, 4, 80, '#3c3428');
  const hl = o.hl || 0; if (hl > 0) { R(c, 172, 56, 52, 72, DA('#f8e070', 0.35 * Math.min(1, hl))); }
  TX(c, '自首', 206, 60, '#1c1c1c', 8, null); for (let k = 0; k < 6; k++) R(c, 178 + (k % 2) * 12, 74 + Math.floor(k / 2) * 16, 2, 12, '#3c3428');
}
function magazine(c, t) { // the magazine "Shinseinen", 1925
  R(c, 0, 0, W, H, '#1c1410'); glow(c, 160, 90, 120, 80, '#f8d888', 0.15); R(c, 112, 20, 96, 124, '#c83c2c'); R(c, 116, 24, 88, 116, '#e8d8b8'); R(c, 116, 24, 88, 22, '#c83c2c');
  TX(c, '新青年', 136, 28, '#f8f0e0', 12, null); R(c, 132, 54, 56, 60, '#3c5c7c'); silh(c, 160, 112, 0.9, '#1c1c24'); mop(c, 160, 70, 0.9); TX(c, '大正十四年', 134, 120, '#3c2c1c', 8, null);
}

/* ---- faces ---- */
const watashiFace = (o = {}) => taishoFace('wtF' + (o.fear ? 'f' : '') + (o.sharp ? 'x' : ''), Object.assign({ sk: '#ecd0b0', sk2: '#c8ac8c', cloth: '#5c6c7c', collar: 'kimono', hair: 'part', brow: o.fear ? 'worry' : o.sharp ? 'sharp' : 'normal', eye: o.sharp ? 'sharp' : 'gentle', pale: o.fear }, o));
const akechiY0 = (o = {}) => taishoFace('ayF' + (o.sharp ? 'x' : '') + (o.smile ? 's' : '') + (o.grin ? 'g' : '') + (o.home ? 'h' : ''), Object.assign({ sk: '#ecd0b0', sk2: '#c8ac8c', cloth: o.home ? '#6c6458' : '#ece8dc', collar: 'kimono', hair: 'messy', brow: o.sharp ? 'sharp' : 'normal', eye: o.sharp ? 'sharp' : (o.smile || o.grin ? 'smile' : 'gentle'), smile: !o.sharp && !o.grin }, o));
const akechiY = (o = {}) => { const f = akechiY0(o); if (o.home) return f; const w = f.width, h = f.height; const [cv, x] = slot('ayStp' + (o.sharp ? 'x' : '') + (o.smile ? 's' : '') + (o.grin ? 'g' : '') + (o.blink || 0), w, h); x.clearRect(0, 0, w, h); x.drawImage(f, 0, 0); const im = x.getImageData(0, 0, w, h), d = im.data; for (let y = Math.floor(h * 0.74); y < h; y++) for (let xx = 0; xx < w; xx++) { const i = (y * w + xx) * 4; if (d[i + 3] > 128 && d[i] > 220 && d[i + 1] > 215 && d[i + 2] > 200 && xx % 6 < 2) { d[i] = 28; d[i + 1] = 28; d[i + 2] = 40; } } x.putImageData(im, 0, 0); return cv; };
const kobaFace = (o = {}) => taishoFace('kbF', Object.assign({ sk: '#e4c4a4', sk2: '#c4a484', cloth: '#1c1c20', collar: 'tie', tie: '#3c3c44', hair: 'part', brow: 'sharp', eye: 'small' }, o));
const gaku1Face = (o = {}) => taishoFace('g1F', Object.assign({ sk: '#f0d4b4', sk2: '#d0b494', cloth: '#1c1c28', collar: 'stand', hair: 'cap', brow: 'normal', eye: 'gentle' }, o));
const gaku2Face = (o = {}) => taishoFace('g2F', Object.assign({ sk: '#ecd0b0', sk2: '#ccb090', cloth: '#2c2c3c', collar: 'stand', hair: 'cap', brow: 'worry', eye: 'gentle', glasses: true }, o));
const PORTRAITS = {
  watashi: p => withMouth('pmwt', watashiFace({ blink: p.blink }), p, 24, 30), akechi: p => withMouth('pmay' + (window.__akHome ? 'h' : ''), akechiY({ blink: p.blink, home: window.__akHome }), p, 24, 30),
  kobayashi: p => withMouth('pmkb', kobaFace({ blink: p.blink }), p, 24, 30), gakusei1: p => withMouth('pmg1', gaku1Face({ blink: p.blink }), p, 24, 30), gakusei2: p => withMouth('pmg2', gaku2Face({ blink: p.blink }), p, 24, 30),
};
function cafe(c, t) { R(c, 0, 0, W, H, '#2c1c14'); for (let x = 0; x < W; x += 40) R(c, x, 0, 2, 150, '#1c120c'); for (let i = 0; i < 3; i++) { lampGlow(c, 60 + i * 100, 40, t, 50); R(c, 58 + i * 100, 20, 4, 16, '#8c6c3c'); E(c, 60 + i * 100, 40, 8, 6, '#f8d888'); } R(c, 0, 150, W, H - 150, '#3c2418'); R(c, 100, 118, 120, 6, '#6c4428'); R(c, 156, 124, 8, 30, '#4c2c18'); for (const x of [126, 186]) { R(c, x, 110, 8, 8, '#f0ece4'); R(c, x - 2, 117, 12, 2, '#f0ece4'); } }
