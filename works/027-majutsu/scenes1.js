/* ================= 文庫 #027 魔術: helpers, Taisho kit (from #023/#026), Omori, the Ginza club, cast & portraits ================= */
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
      else if (o.eye === 'big') { R(c, x0, ey - 1, 5, 3, '#f0ece4'); R(c, x0 + 1, ey - 1, 3, 3, '#141010'); P(c, x0 + 1, ey - 1, '#f8f8f8'); L(c, x0 - 1, ey - 2, x0 + 5, ey - 2, '#0c0808'); }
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

/* ================= #027 魔術 ================= */
/* ---- cast ---- */
const MISRA = { id: 'mi', spk: 'misra', top: 'jacket', coat: '#2c2c34', shirt: '#f0ece4', tie: '#7c1c24', pants: '#2c2c34', shoes: '#141414', skin: '#7c5034', hair: '#0c0c10', moustache: true };   // dark skin, big eyes, a soft moustache
const WATASHI = { id: 'wa', spk: 'watashi', top: 'jacket', coat: '#4c4438', shirt: '#f0ece4', tie: '#2c3c5c', pants: '#4c4438', shoes: '#2c2018', skin: '#ecd0b0', hair: '#141418' };          // "I": a young Taisho gentleman
const OBAA2 = Object.assign({}, OBAA, { id: 'o2', spk: 'obaa' });
const TOMO = { id: 'tm', spk: 'tomo', top: 'jacket', coat: '#1c1c24', shirt: '#f0ece4', tie: '#6c5c1c', pants: '#1c1c24', shoes: '#0c0c0c', skin: '#e8ccac', hair: '#141418', moustache: true };   // the sly friend
const FR = [0, 1, 2, 3].map(i => ({ id: 'fr' + i, top: 'jacket', coat: ['#3c3c4c', '#4c3c34', '#2c3c3c', '#5c5448'][i], shirt: '#f0ece4', tie: ['#5c1c1c', '#1c3c5c', '#3c3c1c', '#5c2c4c'][i], pants: ['#3c3c4c', '#4c3c34', '#2c3c3c', '#5c5448'][i], shoes: '#1c1410', skin: ['#ecd0b0', '#e8c8a8', '#f0d4b8', '#e4c4a4'][i], hair: '#141418' }));
const KYUJI = { id: 'kj', top: 'jacket', coat: '#f0ece4', shirt: '#f0ece4', tie: '#141414', pants: '#141418', shoes: '#141414', skin: '#ecd0b0', hair: '#141418' };
const misraFace = (o = {}) => taishoFace('miF' + (o.smile ? 's' : '') + (o.grave ? 'g' : '') + (o.sad ? 'd' : ''), Object.assign({ sk: '#7c5034', sk2: '#5c3824', cloth: '#2c2c34', collar: 'tie', tie: '#7c1c24', hair: 'part', hairCol: '#0c0c10', brow: o.grave ? 'sharp' : o.sad ? 'worry' : 'normal', eye: 'big', mous: true, smile: o.smile, lip: '#4c2418' }, o));
const watashiFace = (o = {}) => taishoFace('waF' + (o.fear ? 'f' : '') + (o.smile ? 's' : '') + (o.greed ? 'x' : '') + (o.shame ? 'h' : ''), Object.assign({ sk: '#ecd0b0', sk2: '#c8ac8c', cloth: '#4c4438', collar: 'tie', tie: '#2c3c5c', hair: 'part', brow: o.greed ? 'sharp' : (o.fear || o.shame) ? 'worry' : 'normal', eye: o.greed ? 'sharp' : o.shame ? 'small' : 'gentle', smile: o.smile, grin: o.greed, pale: o.fear }, o));
const tomoFace = (o = {}) => taishoFace('tmF' + (o.grin ? 'g' : '') + (o.fear ? 'f' : ''), Object.assign({ sk: '#e8ccac', sk2: '#c4a888', cloth: '#1c1c24', collar: 'tie', tie: '#6c5c1c', hair: 'part', brow: 'sharp', eye: 'sharp', mous: true, grin: o.grin, pale: o.fear }, o));
const PORTRAITS = {
  misra: p => withMouth('pmmi', misraFace({ blink: p.blink }), p, 24, 30), watashi: p => withMouth('pmwa', watashiFace({ blink: p.blink }), p, 24, 30),
  obaa: p => withMouth('pmob', obaaFace({ blink: p.blink }), p, 24, 30), tomo: p => withMouth('pmtm', tomoFace({ blink: p.blink }), p, 24, 30),
};

/* ---- weather & Omori ---- */
function rain(c, t, n = 70, col = '#8c9cb8', a = 0.55, sp = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const x = (hash(i * 3.1) * (W + 40) + t * 30 * sp) % (W + 40) - 20, y = (hash(i * 7.7) * H + t * 260 * sp) % (H + 20) - 10; L(c, x, y, x - 3, y + 9, col); } c.restore(); }
function bamboo(c, t, x0, n = 6, o = {}) { // a thicket of tall bamboo leaning in the rain
  for (let i = 0; i < n; i++) { const x = x0 + i * (o.gap || 14) + (hash(i * 5) - 0.5) * 6, sw = Math.sin(t * 1.3 + i * 0.9) * 3, col = i % 2 ? '#2c4c34' : '#3c5c3c';
    for (let y = 0; y < (o.h || 150); y += 2) { const dx = sw * (1 - y / (o.h || 150)); R(c, x + dx, y, 4, 2, col); } for (let y = 12; y < (o.h || 150); y += 26) R(c, x + sw * (1 - y / (o.h || 150)) - 1, y, 6, 1, '#1c2c1c');
    for (let k = 0; k < 3; k++) { const yy = 20 + k * 40 + i * 7, dx = sw * (1 - yy / 150); PF(c, [x + dx + 3, yy, x + dx + 16, yy + 4, x + dx + 3, yy + 3], '#4c6c44'); PF(c, [x + dx, yy + 10, x + dx - 13, yy + 14, x + dx, yy + 13], '#3c5c3c'); } }
}
function lantern(c, x, y, t, s = 1) { const f = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 4.3); glow(c, x, y, 34 * s, 28 * s, '#f8b048', 0.32 * f); R(c, x - 1, y - 12 * s, 2, 4 * s, '#3c2c1c'); E(c, x, y, 5 * s, 7 * s, '#e8b048'); E(c, x, y, 3.5 * s, 5.5 * s, '#f8e0a0'); for (let k = -1; k <= 1; k++) L(c, x - 5 * s, y + k * 3 * s, x + 5 * s, y + k * 3 * s, '#a86c28'); R(c, x - 3 * s, y - 8 * s, 6 * s, 2, '#2c2018'); R(c, x - 3 * s, y + 7 * s, 6 * s, 2, '#2c2018'); }
function rickshaw(c, x, y, t, o = {}) { // the jinrikisha: hood up against the rain, the puller with his paper lantern
  const bob = o.move ? Math.abs(Math.sin(t * 6)) * 1.5 : 0, wr = o.move ? t * 6 : 0;
  c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1);
  E(c, -2, 0, 16, 16, '#1c1410'); E(c, -2, 0, 13, 13, '#3c2c1c'); for (let k = 0; k < 8; k++) { const a = wr + k * Math.PI / 4; L(c, -2, 0, -2 + Math.cos(a) * 13, Math.sin(a) * 13, '#6c5434'); } E(c, -2, 0, 2, 2, '#a88848');
  PF(c, [-22, -10 - bob, 14, -10 - bob, 18, -2 - bob, -20, -2 - bob], '#3c1c14'); R(c, -20, -26 - bob, 4, 18, '#2c1410');
  PF(c, [-22, -12 - bob, -20, -44 - bob, 2, -48 - bob, 16, -34 - bob, 14, -12 - bob], '#141418'); for (let k = 0; k < 4; k++) L(c, -20 + k * 2, -44 - bob + k * 8, 14, -34 - bob + k * 6, '#24242c');
  L(c, 14, -6 - bob, 52, -2 - bob, '#5c3c24', 2); L(c, 14, -10 - bob, 52, -6 - bob, '#5c3c24', 2);
  c.restore();
  if (o.puller !== false) { const px = x + (o.flip ? -58 : 58); person(c, { id: 'sh', top: 'shirt', coat: '#2c3c5c', shirt: '#2c3c5c', pants: '#2c3c5c', shoes: '#141414', skin: '#d8b090', hair: '#141418', hat: 'cap', hatCol: '#2c2c24' }, px, y + 14, { f: o.move ? walk(t) : -1, flip: !!o.flip }); lantern(c, px + (o.flip ? -12 : 12), y - 14, t, 1); }
}
function omoriSlope(c, t, k = 0) { // rainy night hills of Omori: the road climbs and falls, bamboo on the ridge
  R(c, 0, 0, W, H, '#06080e'); VG(c, 0, 0, W, 90, ['#04060a', '#0c1420', '#141c28']);
  const hy = x => 112 + 26 * Math.sin((x + k * 120) * 0.018) + 10 * Math.sin((x + k * 120) * 0.041);
  for (let x = 0; x < W; x += 2) { const y = hy(x); R(c, x, y, 2, H - y, '#141a18'); R(c, x, y, 2, 3, '#3c4438'); }
  for (let i = 0; i < 9; i++) { const bx = ((i * 52 - k * 90) % 470 + 470) % 470 - 60; const y = hy(bx); for (let j = 0; j < 3; j++) { const xx = bx + j * 7; for (let yy = y - 70; yy < y; yy += 2) R(c, xx + Math.sin(t * 1.3 + i) * 2 * (1 - (yy - y + 70) / 70), yy, 3, 2, '#1c2c1c'); } }
  return hy;
}
function westernHouse(c, t, o = {}) { // the small grey western house hidden in bamboo; peeling paint; the new china nameplate
  R(c, 0, 0, W, H, '#05070c'); bamboo(c, t, -6, 5, { h: 160 }); bamboo(c, t, 252, 5, { h: 160 });
  R(c, 74, 52, 172, 98, '#5c6064'); for (let i = 0; i < 26; i++) { const x = 76 + hash(i * 3) * 166, y = 56 + hash(i * 5) * 90; R(c, x, y, 3 + hash(i) * 6, 2, '#3c3c40'); }
  PF(c, [64, 54, 160, 22, 256, 54], '#3c3034'); L(c, 64, 54, 160, 22, '#5c4c4c'); L(c, 160, 22, 256, 54, '#5c4c4c');
  for (const wx of [92, 200]) { R(c, wx, 70, 28, 34, '#1c2028'); R(c, wx + 13, 70, 2, 34, '#5c6064'); R(c, wx, 86, 28, 2, '#5c6064'); R(c, wx - 2, 104, 32, 3, '#7c7c80'); if (o.lit) glow(c, wx + 14, 87, 26, 24, '#f8d080', 0.18); }
  R(c, 140, 88, 40, 62, '#3c3430'); R(c, 144, 92, 32, 58, '#2c241c'); R(c, 170, 120, 3, 3, '#c8a048'); R(c, 132, 146, 56, 4, '#7c7c80');
  R(c, 186, 102, 30, 12, '#f0ece4'); R(c, 186, 102, 30, 1, '#ffffff'); for (let k = 0; k < 4; k++) R(c, 189 + k * 7, 106, 4, 4, '#2c3c6c');
  R(c, 192, 122, 4, 4, '#c8a048');
  R(c, 0, 150, W, H - 150, '#141418');
  rain(c, t, 80);
}
function nameplate(c, t) { R(c, 0, 0, W, H, '#1c1c20'); for (let i = 0; i < 30; i++) R(c, hash(i * 3) * W, hash(i * 7) * H, 6, 2, '#2c2c30'); glow(c, 160, 100, 140, 80, '#f8b048', 0.25);
  R(c, 66, 64, 188, 66, '#c8c4bc'); R(c, 70, 68, 180, 58, '#f8f4ec'); R(c, 70, 68, 180, 2, '#ffffff'); TX(c, '印度人', 84, 76, '#1c2c5c', 16, null); TX(c, 'マティラム・ミスラ', 84, 100, '#1c2c5c', 16, null); rain(c, t, 40, '#8c9cb8', 0.4); }

/* ---- Misra's room ---- */
function oilLamp(c, x, y, t, o = {}) { // a brass oil lamp with a glass chimney (hoya); o.spin 0..1 makes it whirl like a top, o.blur when it spins too fast to see
  const sp = o.spin || 0, ph = t * (2 + sp * 30), sq = sp > 0 ? Math.cos(ph) : 1;
  const f = 0.9 + 0.1 * Math.sin(t * 7) * Math.sin(t * 3.1); glow(c, x, y - 26, 80 * (o.big || 1), 60 * (o.big || 1), '#f8d080', 0.2 * f); glow(c, x, y - 26, 30, 26, '#f8e8b0', 0.3 * f);
  c.save(); c.translate(x, y);
  if (o.blur) { c.globalAlpha = 0.5; E(c, 0, -6, 12, 4, '#c8a048'); E(c, 0, -20, 7, 10, '#e8e8e0'); c.globalAlpha = 1; }
  else { const w = Math.max(0.25, Math.abs(sq));
    E(c, 0, -2, 10, 3, '#8c6c28'); PF(c, [-9 * w, -2, -4 * w, -8, 4 * w, -8, 9 * w, -2], '#c8a048'); E(c, 0, -10, 9 * w, 5, '#b8903c'); E(c, -3 * w, -11, 3 * w, 2, '#e8c868'); R(c, -3, -16, 6, 4, '#8c6c28');
    PF(c, [-4 * w, -16, -6 * w, -24, -3 * w, -36, 3 * w, -36, 6 * w, -24, 4 * w, -16], DA('#e8f0f0', 0.45)); L(c, -2 * w, -34, -4 * w, -20, DA('#ffffff', 0.6)); }
  const fl = Math.sin(t * 9) * 0.6; PF(c, [-2, -18, fl, -27, 2, -18], '#f8c048'); PF(c, [-1, -18, fl * 0.5, -23, 1, -18], '#fff4d0');
  c.restore();
  if (sp > 0.05 && !o.blur) { c.save(); c.globalAlpha = 0.25 * sp; c.strokeStyle = '#f8e0a0'; for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(x, y - 12 - k * 8, 14 + k * 2, 4, 0, ph + k, ph + k + 2.4); c.stroke(); } c.restore(); }
}
function flowerCloth(c, x, y, w, h, o = {}) { // the old table cloth: red woven flowers along the border, threads showing through
  R(c, x, y, w, h, '#e0d4bc'); R(c, x, y + h - 2, w, 2, '#a89878');
  for (let i = 0; i < 40; i++) P(c, x + hash(i * 3) * w, y + hash(i * 5) * h, '#c8bca0');
  for (let fx = x + 8; fx < x + w - 4; fx += 16) { if (o.gone === Math.round((fx - x - 8) / 16)) { R(c, fx - 3, y + h - 8, 7, 5, '#d4c8b0'); continue; } const fy = y + h - 6; P(c, fx, fy - 2, '#c81c24'); P(c, fx - 2, fy, '#c81c24'); P(c, fx + 2, fy, '#c81c24'); P(c, fx, fy + 2, '#c81c24'); P(c, fx, fy, '#f8c048'); L(c, fx + 3, fy + 2, fx + 6, fy + 2, '#3c7c3c'); }
}
function flowerSpr(c, x, y, s = 1, a = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); for (let k = 0; k < 5; k++) { const an = k * TAU / 5 - Math.PI / 2; E(c, Math.cos(an) * 4, Math.sin(an) * 4, 3, 3, '#d81c2c'); E(c, Math.cos(an) * 3.6, Math.sin(an) * 3.6 - 1, 1.5, 1.5, '#f85c5c'); } E(c, 0, 0, 2.2, 2.2, '#f8c048'); L(c, 0, 4, 2, 12, '#3c7c3c'); E(c, 4, 9, 3, 1.5, '#3c7c3c'); c.restore(); }
function misraRoom(c, t, o = {}) { // plain western room: one table in the middle, a bookshelf on the wall, a desk at the window, old chairs; the lamp is the only light
  const fy = 150;
  R(c, 0, 0, W, fy, '#3c3430'); for (let x = 0; x < W; x += 20) R(c, x, 0, 1, fy, '#342c28'); R(c, 0, 112, W, 3, '#2c241c'); R(c, 0, fy, W, H - fy, '#2c2018'); for (let x = 0; x < W; x += 24) R(c, x, fy, 1, H - fy, '#241810');
  // bookshelf (left)
  R(c, 14, 36, 64, 114, '#2c1c10'); for (let r = 0; r < 4; r++) { R(c, 18, 42 + r * 26, 56, 22, '#1c120a'); if (!(o.books && o.books[r])) books(c, 20, 64 + r * 26, 11, r + 2); }
  // window + desk (right)
  R(c, 236, 30, 60, 56, '#0c1018'); rain(c, t, 16, '#5c6c88', 0.5); R(c, 236, 30, 60, 56, DA('#0c1018', 0.4)); R(c, 264, 30, 3, 56, '#4c3c2c'); R(c, 236, 56, 60, 3, '#4c3c2c'); c.save(); c.strokeStyle = '#4c3c2c'; c.lineWidth = 3; c.strokeRect(236, 30, 60, 56); c.restore();
  for (let i = 0; i < 3; i++) { const bx = 238 + i * 20; for (let yy = 32; yy < 84; yy += 2) R(c, bx + Math.sin(t + i) * 1.5, yy, 2, 2, '#1c2c1c'); }
  R(c, 230, 104, 72, 6, '#4c3020'); R(c, 234, 110, 4, 40, '#3c2418'); R(c, 294, 110, 4, 40, '#3c2418');
  // the table with the cloth
  if (o.table !== false) { R(c, 104, 130, 112, 6, '#3c2418'); flowerCloth(c, 100, 118, 120, 16, { gone: o.gone }); R(c, 110, 134, 4, 18, '#2c1c10'); R(c, 206, 134, 4, 18, '#2c1c10'); }
  if (o.tea !== false && o.table !== false) { R(c, 186, 112, 10, 6, '#f0ece0'); E(c, 191, 112, 5, 1.5, '#8c4c1c'); R(c, 196, 113, 2, 3, '#f0ece0'); }
  if (o.lamp !== false && o.table !== false) oilLamp(c, 160, 118, t, { spin: o.spin, blur: o.blur, big: 1.4 });
  dim(c, 0.18, '#0c0804');
}

/* ---- the Ginza club ---- */
function fireplace(c, x, y, t, o = {}) { // marble fireplace with a heap of glowing coal
  R(c, x - 40, y - 60, 80, 60, '#d8d0c4'); R(c, x - 44, y - 64, 88, 6, '#f0e8dc'); R(c, x - 28, y - 44, 56, 44, '#140c08');
  if (!o.out) { glow(c, x, y - 16, 56, 40, '#f87c28', 0.35 + 0.08 * Math.sin(t * 6)); for (let i = 0; i < 14; i++) { const cx = x - 20 + (i % 7) * 6 + (i > 6 ? 3 : 0), cy = y - 8 - (i > 6 ? 5 : 0); E(c, cx, cy, 3.5, 2.5, '#1c0c08'); E(c, cx, cy, 2.5, 1.6, hash(i + Math.floor(t * 3)) > 0.5 ? '#f86c20' : '#c83c14'); }
    for (let k = 0; k < 4; k++) { const fx = x - 12 + k * 8, h = 10 + 6 * Math.sin(t * 8 + k * 1.7); PF(c, [fx - 3, y - 12, fx, y - 12 - h, fx + 3, y - 12], '#f8a030'); PF(c, [fx - 1, y - 12, fx, y - 12 - h * 0.5, fx + 1, y - 12], '#fff0b0'); } }
  R(c, x - 30, y - 2, 60, 2, '#5c5c5c');
}
function club(c, t, o = {}) { // bright electric light, big leather chairs, a shining parquet floor; the city rain outside the tall window
  const fy = 150;
  R(c, 0, 0, W, fy, '#5c3c2c'); for (let x = 0; x < W; x += 32) { R(c, x, 0, 2, fy, '#4c3024'); R(c, x + 6, 20, 20, 80, '#6c4834'); R(c, x + 8, 22, 16, 76, '#5c3c2c'); }
  R(c, 0, 104, W, 4, '#3c2418');
  R(c, 228, 18, 64, 82, '#0c1424'); rain(c, t, 20, '#7c8cac', 0.5); for (let k = 0; k < 2; k++) { const cx = ((t * 40 + k * 120) % 120) + 228; glow(c, cx, 88, 10, 4, '#f8e8a0', 0.4); } c.save(); c.strokeStyle = '#3c2418'; c.lineWidth = 3; c.strokeRect(228, 18, 64, 82); c.restore(); R(c, 259, 18, 3, 82, '#3c2418');
  R(c, 0, fy, W, H - fy, '#7c5430'); for (let x = 0; x < W; x += 12) for (let y = fy; y < H; y += 6) R(c, x + ((y / 6) % 2) * 6, y, 6, 6, ((x + y) / 6) % 2 ? '#8c6038' : '#6c4828'); R(c, 0, fy, W, H - fy, DA('#f8e0b0', 0.08));
  for (const lx of [70, 160, 250]) { L(c, lx, 0, lx, 10, '#2c2018'); E(c, lx, 14, 10, 5, '#c8a048'); glow(c, lx, 22, 40, 30, '#fff4c8', 0.3); E(c, lx, 18, 4, 3, '#fffce0'); }
  if (o.fire !== false) fireplace(c, 120, fy, t, { out: o.fireOut });
  for (const [x, f] of (o.chairs || [[36, 0], [200, 1]])) { R(c, x - 16, fy - 34, 32, 34, '#5c1c14'); R(c, x - 14, fy - 32, 28, 6, '#7c2c1c'); R(c, x - 20, fy - 22, 6, 22, '#4c140c'); R(c, x + 14, fy - 22, 6, 22, '#4c140c'); R(c, x - 14, fy - 12, 28, 6, '#6c2418'); }
}
function coin(c, x, y, s = 1, ph = 0) { const w = Math.max(0.3, Math.abs(Math.cos(ph))); E(c, x, y, 4 * s * w, 4 * s, '#a87c18'); E(c, x, y, 3.2 * s * w, 3.2 * s, '#f8d048'); if (w > 0.6) P(c, x - s, y - s, '#fff8c8'); }
function coinRain(c, t, t0, n = 60, o = {}) { const k = t - t0; if (k < 0) return; for (let i = 0; i < n; i++) { const x0 = (o.x || 160) + (hash(i * 3) - 0.5) * (o.sw || 60), vx = (hash(i * 7) - 0.5) * (o.sp || 160), vy = -60 - hash(i * 11) * 80, tt = Math.min(k, 1.2 + hash(i) * 0.5); let x = x0 + vx * tt, y = (o.y || 100) + vy * tt + 240 * tt * tt; const floor = (o.floor || 156) + hash(i * 13) * 14; if (y > floor) y = floor; coin(c, x, y, 1, t * 12 + i); } }
function coinPile(c, x, y, s = 1, t = 0) { for (let r = 0; r < 7; r++) for (let i = 0; i < 9 - r; i++) coin(c, x + (i - (8 - r) / 2) * 7 * s + (r % 2) * 2, y - r * 5 * s, s, 0); for (let k = 0; k < 4; k++) { const tw = (t * 1.5 + k * 0.7) % 3; if (tw < 0.4) { const px = x + (hash(k * 5) - 0.5) * 50 * s, py = y - hash(k * 9) * 30 * s; L(c, px - 3, py, px + 3, py, '#fffce0'); L(c, px, py - 3, px, py + 3, '#fffce0'); } } }
function playCard(c, x, y, txt, o = {}) { // a playing card face up (w 28, h 40); the index letter is drawn unscaled (DotGothic16 at 16/32 px only)
  const s = o.s || 1; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.r || 0);
  R(c, -15, -21, 30, 42, '#3c3c3c'); R(c, -14, -20, 28, 40, o.back ? '#2c3c8c' : '#f8f4ec');
  if (o.back) { for (let i = -12; i < 12; i += 4) for (let j = -18; j < 18; j += 4) P(c, i, j, '#5c6cbc'); }
  else if (o.suit) { const col = o.red ? '#c81818' : '#141418'; E(c, 0, 4, 4, 4, col); E(c, 6, 4, 4, 4, col); E(c, -6, 4, 4, 4, col); R(c, -1, 6, 2, 8, col); }
  c.restore();
  if (!o.back && txt) { const sz = s >= 2 ? 32 : 16; TX(c, txt, Math.round(x - 13 * s), Math.round(y - 19 * s), o.red ? '#c81818' : '#141418', sz, null); }
}
function kingCard(c, x, y, t, o = {}) { // the KING card: big, with a crowned king who can climb out and grin with Misra's face
  const s = o.s || 3, rise = o.rise || 0;
  c.save(); c.translate(x, y);
  R(c, -16 * s, -22 * s, 32 * s, 44 * s, '#3c3c3c'); R(c, -15 * s, -21 * s, 30 * s, 42 * s, '#f8f4ec'); c.save(); c.strokeStyle = '#c81818'; c.lineWidth = 2; c.strokeRect(-13 * s, -19 * s, 26 * s, 38 * s); c.restore();
  TX(c, 'K', -14 * s + 4, -21 * s + 4, '#c81818', 16, null);
  c.restore();
  // the king himself: robe, crown, sword; rise lifts him out of the card
  const ky = y + 6 * s - rise * 17 * s;
  c.save(); c.beginPath(); if (rise < 0.05) { c.rect(x - 13 * s, y - 19 * s, 26 * s, 38 * s); c.clip(); }
  PF(c, [x - 11 * s, ky + 12 * s, x - 8 * s, ky - 2 * s, x + 8 * s, ky - 2 * s, x + 11 * s, ky + 12 * s], '#c81818'); R(c, x - 1 * s, ky - 2 * s, 2 * s, 14 * s, '#f8d048'); R(c, x - 8 * s, ky + 1 * s, 16 * s, 2 * s, '#f8f4ec');
  R(c, x + 9 * s, ky - 14 * s, 1.5 * s, 22 * s, '#c8c8d0'); R(c, x + 7 * s, ky + 4 * s, 6 * s, 1.5 * s, '#c8a048');
  const fc = misraFace({ smile: !!o.grin, blink: o.blink || 0 }); blit(c, fc, x, ky - 8 * s, 24, 24, { s: s * 0.42 });
  PF(c, [x - 6 * s, ky - 14 * s, x - 6 * s, ky - 19 * s, x - 3 * s, ky - 16 * s, x, ky - 20 * s, x + 3 * s, ky - 16 * s, x + 6 * s, ky - 19 * s, x + 6 * s, ky - 14 * s], '#f8d048'); R(c, x - 6 * s, ky - 15 * s, 12 * s, 1.5 * s, '#c89828'); E(c, x, ky - 17 * s, 1 * s, 1 * s, '#c81818');
  c.restore();
}
function thought(c, x, y, w, h, fn) { R(c, x, y, w, h, '#f0ece0'); R(c, x + 2, y + 2, w - 4, h - 4, '#141018'); E(c, x + 10, y + h + 6, 4, 3, '#f0ece0'); E(c, x + 4, y + h + 14, 2.5, 2, '#f0ece0'); c.save(); c.beginPath(); c.rect(x + 2, y + 2, w - 4, h - 4); c.clip(); fn(c); c.restore(); }
function cigar(c, x, y, ash = 6, t = 0) { R(c, x, y, 18, 4, '#6c3c1c'); R(c, x, y, 18, 1, '#8c5434'); R(c, x + 4, y, 3, 4, '#c8a048'); R(c, x + 18, y, ash, 4, '#a8a4a0'); for (let i = 0; i < ash; i += 2) P(c, x + 18 + i, y + 1 + (i % 4 ? 1 : 0), '#d8d4d0'); P(c, x + 18 + ash, y + 2, '#f8682c'); c.save(); c.globalAlpha = 0.35; for (let k = 0; k < 4; k++) { const sy = y - 4 - k * 8 - ((t * 10) % 8); E(c, x + 22 + ash + Math.sin(t * 2 + k) * 3, sy, 3 + k, 2 + k * 0.5, '#d8d8e0'); } c.restore(); }
