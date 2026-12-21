/* ================= 文庫 #026 赤い部屋: helpers, Taisho kit (from #023), the red room, cast & portraits ================= */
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

function lieDown(c, st, x, y, o = {}) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); robe(c, st, 0, 0, o); c.restore(); } // lying on the back, head to the left, feet at (x, y)
function silh(c, x, y, s = 1, col = '#1c1418') { E(c, x, y - 48 * s, 6 * s, 7 * s, col); PF(c, [x - 7 * s, y - 40 * s, x + 7 * s, y - 40 * s, x + 11 * s, y, x - 11 * s, y], col); }

/* ================= #026 additions ================= */
const RED = ['#2c0408', '#4c0a0e', '#6c1418', '#8c2024']; // the velvet drapes, dark to lit
function candle(c, x, y, t, h = 16, k = 0) { // one thick candle with a living flame
  R(c, x - 3, y - h, 6, h, '#e8dcc0'); R(c, x - 3, y - h, 2, h, '#f8f0dc'); R(c, x + 2, y - h, 1, h, '#c8bca0');
  const f = Math.sin(t * 9 + k) * 0.6 + Math.sin(t * 13.7 + k * 2) * 0.4; glow(c, x, y - h - 6, 26, 22, '#f8b048', 0.32);
  PF(c, [x - 2.5, y - h - 3, x + f, y - h - 11 - Math.abs(f), x + 2.5, y - h - 3], '#f8c048'); PF(c, [x - 1, y - h - 3, x + f * 0.5, y - h - 7, x + 1, y - h - 3], '#fff4d0'); P(c, x, y - h - 1, '#3c2c1c');
}
function candelabra(c, x, y, t, o = {}) { // the old carved stand with three candles
  R(c, x - 2, y - 26, 4, 26, '#a88838'); R(c, x - 10, y - 3, 20, 3, '#8c7030'); L(c, x - 16, y - 26, x + 16, y - 26, '#a88838', 2); for (const dx of [-16, 0, 16]) { R(c, x + dx - 4, y - 30, 8, 4, '#c8a048'); if (!o.out) candle(c, x + dx, y - 30, t, 16, dx); else R(c, x + dx - 3, y - 46, 6, 16, '#e8dcc0'); }
}
function drapes(c, t, o = {}) { // floor-to-ceiling crimson velvet, heavy folds that breathe in the candlelight
  const lit = o.lit || 0, cols = lit ? ['#7c4c4c', '#8c5c5c', '#9c6c6c', '#a87c7c'] : RED;
  R(c, 0, 0, W, H, cols[0]);
  for (let x = 0; x < W; x += 2) { const s = 0.5 + 0.5 * Math.sin(x * 0.19 + 0.6 * Math.sin(x * 0.031)), sh = lit ? 0.5 : s * (0.75 + 0.25 * Math.sin(t * 2.3 + x * 0.01)); R(c, x, 0, 2, H, cols[Math.min(3, Math.floor(sh * 3.99))]); }
  for (let x = 6; x < W; x += 21) L(c, x, 0, x + 1, H, DA('#140204', lit ? 0.2 : 0.5));
  if (!lit) R(c, 0, 0, W, 10, '#1c0204');
}
function heartbeat(c, t, a = 1) { const k = Math.max(0, Math.sin(t * 5.5)) ** 8; if (k > 0.02) { c.save(); c.globalAlpha = 0.18 * k * a; R(c, 0, 0, W, H, '#c81818'); c.restore(); } }
// the seven around the round table: backs of heads & shoulders in front, faces behind lit from below
function member(c, x, y, s, face, t, o = {}) { const lit = o.lit; PF(c, [x - 16 * s, y + 30 * s, x - 13 * s, y + 6 * s, x + 13 * s, y + 6 * s, x + 16 * s, y + 30 * s], o.coat || '#141418'); E(c, x, y - 4 * s, 9 * s, 11 * s, lit ? '#e8c8a8' : '#c88858'); E(c, x, y - 4 * s, 9 * s, 11 * s, DA('#2c0408', lit ? 0 : 0.25)); E(c, x, y - 13 * s, 9 * s, 4 * s, o.hair || '#141418');
  if (!o.back) { const ey = y - 5 * s; if (o.blink) { L(c, x - 5 * s, ey, x - 2 * s, ey, '#1c0c0c'); L(c, x + 2 * s, ey, x + 5 * s, ey, '#1c0c0c'); } else { R(c, x - 5 * s, ey - 1, 2 * s, 2 * s, '#1c0c0c'); R(c, x + 3 * s, ey - 1, 2 * s, 2 * s, '#1c0c0c'); } R(c, x - 3 * s, y + 2 * s, 6 * s, 1, '#6c2c24'); L(c, x - 8 * s, y - 2 * s, x - 6 * s, y + 3 * s, DA('#1c0408', 0.5)); }
  else E(c, x, y - 6 * s, 9.5 * s, 11 * s, o.hair || '#141418'); }
function shadowsOn(c, t, n = 7, a = 0.45) { for (let i = 0; i < n; i++) { const x = 30 + i * 44, k = 1 + 0.18 * Math.sin(t * 3.1 + i * 1.7) + 0.1 * Math.sin(t * 7.3 + i); c.save(); c.globalAlpha = a; c.fillStyle = '#12020a'; c.beginPath(); c.ellipse(x, 120 - 46 * k, 14 * k, 18 * k, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x - 26 * k, 150); c.lineTo(x - 16 * k, 120 - 30 * k); c.lineTo(x + 16 * k, 120 - 30 * k); c.lineTo(x + 26 * k, 150); c.fill(); c.restore(); } }
function redRoom(c, t, o = {}) { // the whole room: drapes, crawling shadows, the round table & candles, the members
  drapes(c, t, { lit: o.lit }); if (!o.lit) shadowsOn(c, t, 7, 0.35);
  R(c, 0, 150, W, H - 150, o.lit ? '#8c5c5c' : '#3c060a');
  E(c, 160, 138, 96, 22, o.lit ? '#9c6c64' : '#5c0c10'); E(c, 160, 136, 96, 20, o.lit ? '#b07c74' : '#7c1418'); R(c, 64, 136, 192, 20, o.lit ? '#9c6c64' : '#5c0c10'); E(c, 160, 156, 96, 10, o.lit ? '#8c5c5c' : '#4c080c');
  if (!o.noCandles) candelabra(c, 160, 132, t, { out: o.lit });
  if (!o.lit) glow(c, 160, 100, 150, 90, '#f8a040', 0.16);
  const seat = o.seat || [[60, 108, 1.0], [104, 100, 0.9], [216, 100, 0.9], [260, 108, 1.0]]; for (let i = 0; i < seat.length; i++) member(c, seat[i][0], seat[i][1], seat[i][2], null, t, { lit: o.lit, blink: blinkOf(t + i * 1.3, 4 + i) > 1 });
  if (o.front !== false) { member(c, 34, 182, 1.6, null, t, { back: true, coat: '#0c0c10' }); member(c, 286, 182, 1.6, null, t, { back: true, coat: '#0c0c10' }); }
  if (o.lit) { c.save(); c.globalAlpha = 0.2; R(c, 0, 0, W, H, '#f8f8f0'); c.restore(); }
}
/* the speaker T: a black suit, pale, the candle under his chin makes a skull of his face */
const TSHI = { id: 'ts', spk: 'tshi', top: 'jacket', coat: '#141418', shirt: '#e8e4dc', tie: '#6c0c10', pants: '#141418', shoes: '#0c0c0c', skin: '#e4d4c4', hair: '#0c0c10' };
const HANA = { id: 'hn', robe: '#6c2c3c', robe2: '#5c2434', trim: '#f0ece4', sash: '#f0ece4', skin: '#f0d4bc', skin2: '#d0b49c', hair: '#141418', hat: 'bun', female: true };
const UNTEN = { id: 'un', spk: 'untenshu', top: 'jacket', coat: '#3c3428', shirt: '#c8c0a8', tie: '#2c2c24', pants: '#3c3428', shoes: '#1c1410', skin: '#e0c0a0', hair: '#141418', hat: 'cap', hatCol: '#2c2820' };
const ROJIN = { id: 'rj', robe: '#5c5448', robe2: '#4c4438', trim: '#8c8474', sash: '#3c342c', skin: '#d8b898', skin2: '#b89878', hair: '#c8c4bc', old: true };
const AMMA = { id: 'am', spk: 'amma', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#a8b0b8', sash: '#2c3440', skin: '#e0c0a0', skin2: '#c0a080', hair: '#3c3c40' };
const TOMO = { id: 'tm', top: 'shirt', coat: '#e8e4dc', shirt: '#e8e4dc', pants: '#3c3c4c', shoes: '#2c2420', skin: '#e8c8a8', hair: '#141418' };
const EKICHO = { id: 'ek', spk: 'ekichou', top: 'uniform', coat: '#1c2438', pants: '#1c2438', shoes: '#141414', skin: '#e0c0a0', hair: '#5c5c60', hat: 'police', hatCol: '#1c2438', badge: true };
const tFace = (o = {}) => { const f = taishoFace('tsF' + (o.grin ? 'g' : '') + (o.laugh ? 'l' : '') + (o.pale ? 'p' : ''), Object.assign({ sk: '#e4d4c4', sk2: '#a8988c', cloth: '#141418', collar: 'tie', tie: '#6c0c10', hair: 'part', hairCol: '#0c0c10', brow: 'sharp', eye: o.laugh ? 'smile' : 'sharp', grin: o.grin, smile: o.laugh }, o)); const [cv, x] = slot('tsS' + (o.grin ? 'g' : '') + (o.laugh ? 'l' : '') + (o.pale ? 'p' : '') + (o.blink || 0), 48, 48); x.clearRect(0, 0, 48, 48); x.drawImage(f, 0, 0); x.globalAlpha = 0.5; E(x, 15, 26, 3, 4, '#8c7c70'); E(x, 33, 26, 3, 4, '#8c7c70'); E(x, 18, 20, 4, 2, '#7c6c64'); E(x, 30, 20, 4, 2, '#7c6c64'); x.globalAlpha = 1; L(x, 18, 33, 22, 34, '#8c7c70'); L(x, 26, 34, 30, 33, '#8c7c70'); return cv; };
const hanaFace = (o = {}) => taishoFace('hnF' + (o.smile ? 's' : '') + (o.fear ? 'f' : '') + (o.laugh ? 'l' : ''), Object.assign({ sk: '#f0d4bc', sk2: '#d0b49c', cloth: '#6c2c3c', collar: 'kimono', hair: 'bun', brow: o.fear ? 'worry' : 'normal', eye: o.laugh ? 'smile' : 'gentle', lip: '#c84c4c', cheek: '#f0b0a8', smile: o.smile || o.laugh }, o));
const untenFace = (o = {}) => taishoFace('unF' + (o.fear ? 'f' : ''), Object.assign({ sk: '#e0c0a0', sk2: '#c0a080', cloth: '#3c3428', collar: 'tie', tie: '#2c2c24', hair: 'cap', brow: 'worry', eye: 'gentle' }, o));
const ammaFace = (o = {}) => taishoFace('amF' + (o.smile ? 's' : ''), Object.assign({ sk: '#e0c0a0', sk2: '#c0a080', cloth: '#4c5c6c', collar: 'kimono', hair: 'messy', hairCol: '#a8a8ac', brow: 'grey', eye: 'small', wrinkles: true, blink: 2, smile: o.smile }, o));
const ekichoFace = (o = {}) => taishoFace('ekF', Object.assign({ sk: '#e0c0a0', sk2: '#c0a080', cloth: '#1c2438', collar: 'stand', hair: 'cap', hairCol: '#5c5c60', brow: 'grey', eye: 'small', mous: true, wrinkles: true }, o));
const PORTRAITS = {
  tshi: p => withMouth('pmts', tFace({ blink: p.blink }), p, 24, 30), hana: p => withMouth('pmhn', hanaFace({ blink: p.blink }), p, 24, 30),
  untenshu: p => withMouth('pmun', untenFace({ blink: p.blink }), p, 24, 30), amma: p => withMouth('pmam', ammaFace({ smile: true }), p, 24, 30), ekichou: p => withMouth('pmek', ekichoFace({ blink: p.blink }), p, 24, 30),
};
/* ---- props & places for the tales ---- */
function car1920(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); R(c, -34, -22, 40, 14, '#1c1c24'); R(c, -32, -20, 14, 9, '#5c6c7c'); R(c, -16, -20, 14, 9, '#5c6c7c'); R(c, -40, -10, 76, 12, '#24242c'); R(c, 6, -14, 30, 6, '#24242c'); E(c, 37, -8, 3, 3, '#f8e8a0'); for (const wx of [-26, 22]) { E(c, wx, 3, 8, 8, '#0c0c0c'); E(c, wx, 3, 4, 4, '#5c5c64'); } if (o.lamp) glow(c, 50, -6, 30, 12, '#f8e8a0', 0.25); c.restore(); }
function nightCorner(c, t, o = {}) { // a quiet back street at 1 a.m., one weak street lamp
  R(c, 0, 0, W, H, '#06060c'); for (let i = 0; i < 26; i++) P(c, hash(i * 3) * W, hash(i * 7) * 60, '#3c3c5c');
  for (let i = 0; i < 4; i++) { const x = i * 84 - 10; R(c, x, 40, 78, 110, '#14141c'); R(c, x, 36, 82, 6, '#1c1c28'); for (let k = 0; k < 6; k++) R(c, x + 6 + k * 12, 60, 2, 60, '#0c0c14'); }
  R(c, 0, 150, W, H - 150, '#1c1c24'); L(c, 0, 150, W, 150, '#2c2c3c'); R(c, 240, 60, 3, 92, '#2c2c34'); R(c, 234, 56, 15, 6, '#3c3c44'); glow(c, 241, 66, 60, 70, '#f8e0a0', 0.22); E(c, 241, 64, 4, 3, '#f8e8b0');
}
function signLamp(c, x, y, t, col, txt) { glow(c, x, y, 26, 22, col, 0.4 + 0.1 * Math.sin(t * 3)); E(c, x, y, 8, 10, col); E(c, x, y, 5, 7, '#f8f0d8'); R(c, x - 1, y - 16, 2, 6, '#3c3c3c'); if (txt) TX(c, txt, x - 5, y - 6, '#2c0c0c', 12, null); }
function townMap(c, t, o = {}) { // the corner, M to the left (far, red lamp), K to the right (near, a surgeon)
  R(c, 0, 0, W, H, '#1c1810'); R(c, 20, 40, 280, 120, '#d8ccb0'); for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) R(c, 30 + i * 46, 50 + k * 36, 36, 26, '#b8ac90');
  R(c, 20, 118, 280, 10, '#f0e8d4'); R(c, 150, 40, 10, 120, '#f0e8d4');
  E(c, 155, 123, 5, 5, '#c81818'); TX(c, 'ここ', 140, 132, '#5c1c1c', 12, null);
  const kl = o.left || 0, kr = o.right || 0;
  if (kl) { L(c, 150, 123, lerp(150, 36, kl), 123, '#c83c2c', 3); E(c, 40, 110, 6, 6, '#c81818'); TX(c, 'M医院', 30, 84, '#3c1c1c', 16, null); TX(c, '二町', 80, 130, '#7c2c2c', 12, null); }
  if (kr) { L(c, 160, 123, lerp(160, 228, kr), 123, '#2c6c3c', 3); R(c, 222, 100, 24, 18, '#f8f8f0'); R(c, 231, 103, 6, 12, '#c81818'); R(c, 228, 106, 12, 6, '#c81818'); TX(c, 'K病院', 210, 84, '#1c3c2c', 16, null); TX(c, '一町', 184, 130, '#2c5c3c', 12, null); }
}
function streetPit(c, t, o = {}) { // the main street with the sewer works: a deep pit on one side, a no-entry sign
  R(c, 0, 0, W, 100, '#a8b4bc'); for (let i = 0; i < 5; i++) { const x = i * 70 - 6; R(c, x, 40, 62, 66, ['#8c7c6c', '#7c6c5c'][i % 2]); R(c, x, 36, 66, 6, '#4c3c30'); R(c, x + 8, 64, 46, 42, '#3c3028'); }
  R(c, 0, 106, W, H - 106, '#8c8478'); R(c, 0, 104, W, 3, '#6c6458');
  const px = o.px || 196; R(c, px, 150, 70, 40, '#141008'); R(c, px - 2, 148, 74, 3, '#4c3c2c'); for (let i = 0; i < 7; i++) R(c, px + 4 + i * 10, 146 - (i % 2), 6, 4, '#6c6458');
  R(c, px + 20, 118, 3, 30, '#8c6c3c'); R(c, px + 4, 112, 36, 12, '#f0e8d0'); TX(c, '通行止', px + 6, 110, '#c81818', 12, null);
}
function seaCliff(c, t, o = {}) { // a lonely cliff on the Boso coast; o.cut shows the rock under the water
  VG(c, 0, 0, W, 110, ['#5c8cb8', '#a8c8e0']); const wl = 112; R(c, 0, wl, W, H - wl, '#2c5c8c'); for (let i = 0; i < 14; i++) R(c, (i * 37 + t * 12) % W, wl + 4 + (i % 4) * 8, 14, 1, '#7cacd8');
  PF(c, [0, 60, 60, 58, 86, 70, 92, 240, 0, 240], '#6c5c44'); PF(c, [0, 60, 60, 58, 86, 70, 70, 66, 0, 66], '#5c8c4c'); for (let i = 0; i < 6; i++) L(c, 10 + i * 13, 80 + i * 4, 30 + i * 11, 150, '#5c4c38');
  if (o.cut) { R(c, 92, wl + 1, W - 92, 1, '#c8e0f0'); E(c, 196, wl + 34, 34, 16, '#4c4438'); E(c, 196, wl + 30, 30, 12, '#5c5448'); TX(c, '岩', 188, wl + 22, '#f8f0d8', 16, null); L(c, 250, wl, 250, wl + 22, '#f8f0d8'); L(c, 246, wl, 254, wl, '#f8f0d8'); L(c, 246, wl + 22, 254, wl + 22, '#f8f0d8'); TX(c, '一間', 258, wl + 2, '#f8f0d8', 12, null); }
}
function mountainRail(c, t, o = {}) { // dusk in the mountains: a cliff above a curve of the Chuo line, a ravine beyond
  VG(c, 0, 0, W, 120, o.night ? ['#04040c', '#141428'] : ['#2c1c3c', '#c86c4c']); for (let i = 0; i < 4; i++) PF(c, [i * 100 - 40, 120, i * 100 + 30, 50 + (i % 2) * 20, i * 100 + 110, 120], o.night ? '#0c0c18' : '#3c2c3c');
  R(c, 0, 120, W, H - 120, o.night ? '#0c0c14' : '#2c2430'); PF(c, [0, 70, 110, 76, 130, 120, 0, 120], o.night ? '#141420' : '#4c3c34'); R(c, 0, 66, 110, 6, o.night ? '#1c2c1c' : '#3c5c34');
  c.save(); c.strokeStyle = '#6c6c74'; c.lineWidth = 2; for (const d of [0, 8]) { c.beginPath(); c.moveTo(120, 132 + d); c.quadraticCurveTo(220, 128 + d, 320, 160 + d); c.stroke(); } c.restore();
  PF(c, [140, 240, 200, 170, 320, 190, 320, 240], o.night ? '#06060c' : '#1c141c'); L(c, 200, 200, 300, 230, '#3c5c7c');
  if (o.stone) { const k = o.stone; const sx = lerp(96, 236, k), sy = lerp(64, 132, k) - Math.sin(k * Math.PI) * 24; E(c, sx, sy, 6, 5, '#8c8478'); E(c, sx - 1, sy - 1, 4, 3, '#a8a498'); }
}
function counter(c, x, y, n, col = '#f8e8b0') { R(c, x - 4, y - 4, 92, 30, '#000000'); TX(c, String(n).padStart(2, ' ') + ' 人', x, y, col, 32, null); }
function silverTray(c, x, y, k, t) { // rising out of the drapes like a full moon breaking through cloud
  c.save(); c.beginPath(); c.rect(0, 0, W, y + 30 * k); c.clip(); E(c, x, y + 30 * (1 - k), 30, 30, '#c8ccd4'); E(c, x, y + 30 * (1 - k), 26, 26, '#e8ecf0'); E(c, x - 8, y - 8 + 30 * (1 - k), 8, 6, '#ffffff'); c.restore(); glow(c, x, y, 60, 50, '#f0f0f8', 0.2 * k);
}
function pistol(c, x, y, s = 1, flip = false) { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); R(c, 0, -3, 22, 5, '#b8b8c0'); R(c, 0, -3, 22, 1, '#e8e8f0'); E(c, 6, 1, 5, 4, '#8c8c94'); PF(c, [-2, 0, 6, 0, 4, 14, -4, 14], '#5c3c24'); R(c, 3, 2, 2, 6, '#3c3c44'); c.restore(); }
function bang(c, x, y, t, t0) { const k = sg(t, t0, t0 + 0.35); if (k <= 0 || k >= 1) return; c.save(); c.globalAlpha = 1 - k; R(c, 0, 0, W, H, '#ffffff'); c.restore(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; L(c, x, y, x + Math.cos(a) * (10 + 40 * k), y + Math.sin(a) * (10 + 30 * k), '#f8e8a0', 2); } }
