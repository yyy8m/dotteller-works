/* ================= 都市伝説 #014 隙間女: helpers, cast, faces, places ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y, col = '#f8e8b0') => plate(c, 40, y, txt, col);
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
const actor = (c, st, x, y, t, name, o = {}) => actFig(c, st, x, y, t, name, o);

/* ---- cast: Sota (1st-year student), Mina (classmate), the landlord, the man of the legend & his friend ---- */
const SOTA = { id: 'so', top: 'tee', shirt: '#4c6c8c', coat: '#4c6c8c', pants: '#3c3c4c', shoes: '#e8e0d8', skin: '#f0d0b0', hair: '#1c1814' };
const MINA = { id: 'mi', top: 'sweater', coat: '#c8848c', shirt: '#c8848c', pants: '#3c4c6c', shoes: '#e8e0d8', skin: '#f4d8c0', hair: '#4c3020', hairStyle: 'long' };
const LANDLORD = { id: 'll', top: 'sweater', coat: '#6c6c5c', shirt: '#6c6c5c', pants: '#4c4c44', shoes: '#2c2c2c', skin: '#e0c0a0', hair: '#c8c8c8' };
const MAN = { id: 'mn', top: 'tee', shirt: '#8c8c7c', coat: '#8c8c7c', pants: '#3c3c3c', shoes: '#c8c8c8', skin: '#e8c8a8', hair: '#2c2420' };
const FRIEND = { id: 'fr', top: 'jacket', coat: '#5c4c3c', shirt: '#e8e4d8', pants: '#3c3c4c', shoes: '#2c2c2c', skin: '#e8c8a8', hair: '#4c3020' };

/* ---- faces (48x48) ---- */
function sotaFace(o = {}) { return SPR('soF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#f0d0b0', sk2 = '#d0ac8c'; R(c, 0, 0, 48, 48, '#1c2030'); PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#4c6c8c'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); E(c, 24, 12, 12, 6, '#1c1814'); R(c, 13, 11, 6, 9, '#1c1814'); R(c, 30, 11, 5, 8, '#1c1814'); for (const x0 of [17, 28]) { if (o.blink === 2) L(c, x0, 22, x0 + 3, 22, '#2c2020'); else { R(c, x0, 20, 3, 3, '#f8f8f8'); R(c, x0 + 1, 21, 2, 2, '#1c1418'); } } L(c, 16, 17, 20, o.fear ? 16 : 17, '#1c1814'); L(c, 28, o.fear ? 16 : 17, 32, 17, '#1c1814'); R(c, 21, 30, 6, 1, '#a8706c'); }); }
function minaFace(o = {}) { return SPR('miF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#f4d8c0', sk2 = '#d4b49c'; R(c, 0, 0, 48, 48, '#2c2030'); PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#c8848c'); E(c, 24, 20, 14, 14, '#4c3020'); R(c, 10, 20, 7, 22, '#4c3020'); R(c, 31, 20, 7, 22, '#4c3020'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); R(c, 14, 9, 20, 6, '#4c3020'); for (const x0 of [17, 28]) { if (o.blink === 2) L(c, x0, 22, x0 + 3, 22, '#3c2c2c'); else { R(c, x0, 20, 3, 3, '#f8f8f8'); R(c, x0 + 1, 21, 2, 2, '#2c1c18'); } } P(c, 16, 25, '#e8a090'); P(c, 31, 25, '#e8a090'); R(c, 21, 30, 6, 1, o.fear ? '#8c5c5c' : '#c86c6c'); }); }
// the gap woman: a pale face, long black hair, wide unblinking eyes
function sukimaFace(o = {}) { return SPR('skF3', 48, 48, c => { const hc = '#24222c', hs = '#3c3a48'; R(c, 0, 0, 48, 48, '#020203'); E(c, 24, 21, 15, 16, hc); R(c, 9, 21, 8, 27, hc); R(c, 31, 21, 8, 27, hc); for (const x of [11, 14, 34, 36]) R(c, x, 16, 1, 30, hs); E(c, 24, 26, 8.5, 11, '#a8acb8'); E(c, 23.6, 25.6, 8, 10.6, '#d4d8e0'); R(c, 15, 12, 18, 8, hc); R(c, 15, 19, 2, 18, hc); R(c, 31, 19, 2, 18, hc); R(c, 18, 13, 10, 1, hs); for (const x0 of [20, 28]) { E(c, x0, 24, 2.8, 1.7, '#f4f4f8'); E(c, x0, 24, 1.3, 1.5, '#0c080a'); L(c, x0 - 2, 26, x0 + 2, 26, '#9ca0ac'); } P(c, 24, 28, '#b8bcc8'); R(c, 22, 32, 4, 1, '#7c5c64'); }); }
const PORTRAITS = { sota: p => withMouth('pmso', sotaFace({ blink: p.blink, fear: p.id !== 'S1a' }), p, 24, 29), mina: p => withMouth('pmmi', minaFace({ blink: p.blink, fear: p.id === 'M2' }), p, 24, 29), sukima: p => withMouth('pmsk', sukimaFace({}), p, 24, 30) };

/* ---- places ---- */
// the apartment room, front view: back wall, the left wall's corner, the tall bookshelf pushed into the corner (the gap = a dark strip between shelf and left wall), the window with curtains, the desk, the door on the right.
// o: night, gapEye (0..1: the eye shows in the gap), tape (0..1: silver tape on the gaps), doorAjar, curtainGap, closetAjar, shelfX (moved shelf), bed, lamp
const SHELF = { x: 44, y: 28, w: 54, h: 116 };
function room(c, t, o = {}) {
  const n = o.night, wall = n ? '#3c3c48' : '#c8c0b0', wall2 = n ? '#2c2c38' : '#a8a090', fl = n ? '#2c241c' : '#8c6c4c';
  R(c, 0, 0, W, H, wall); R(c, 0, 0, 34, 150, wall2); PF(c, [34, 0, 40, 0, 40, 146, 34, 150], shadeCol(wall2, 0.9)); R(c, 0, 146, W, H - 146, fl); for (let i = 0; i < 8; i++) R(c, i * 44, 146, 1, H - 146, shadeCol(fl, 0.8)); R(c, 40, 144, W - 40, 2, shadeCol(wall, 0.7));
  // window + curtains
  const wx = 196, wy = 30; R(c, wx, wy, 70, 58, n ? '#0c1020' : '#a8c8e0'); if (n) for (let i = 0; i < 8; i++) P(c, wx + 4 + (i * 17) % 62, wy + 4 + (i * 11) % 50, '#e8ecf0'); R(c, wx + 34, wy, 2, 58, '#8c8478'); R(c, wx - 4, wy - 4, 78, 3, '#6c5c4c');
  const cg = o.curtainGap ? 8 : 0; R(c, wx - 4, wy - 1, 30 - cg, 66, n ? '#4c5c6c' : '#8ca8bc'); R(c, wx + 48 + cg, wy - 1, 26 - cg, 66, n ? '#4c5c6c' : '#8ca8bc'); for (let i = 0; i < 4; i++) { R(c, wx - 2 + i * 7, wy, 1, 64, n ? '#3c4c5c' : '#7c98ac'); R(c, wx + 52 + i * 6, wy, 1, 64, n ? '#3c4c5c' : '#7c98ac'); }
  // door (right) — o.doorAjar opens a dark slit
  R(c, 284, 40, 36, 106, n ? '#4c3c2c' : '#8c6c4c'); R(c, 284, 40, 2, 106, '#2c2018'); if (o.doorAjar) { R(c, 284, 42, 3 + o.doorAjar, 104, '#040406'); } E(c, 292, 96, 2, 2, '#c8a848');
  // closet (between desk and door) — o.closetAjar
  if (o.closet !== false) { R(c, 120, 30, 60, 116, n ? '#5c5048' : '#d8d0c0'); R(c, 149, 30, 2, 116, '#8c8478'); if (o.closetAjar) { R(c, 150, 32, 7, 112, '#040406'); R(c, 157, 30, 2, 116, '#8c8478'); } }
  // desk + lamp
  if (o.desk !== false) { R(c, 196, 112, 80, 6, '#6c4c34'); R(c, 200, 118, 4, 28, '#4c3424'); R(c, 268, 118, 4, 28, '#4c3424'); R(c, 214, 104, 24, 8, '#2c2c34'); R(c, 216, 105, 20, 6, n ? '#8cb4d8' : '#3c4c5c'); if (n) { R(c, 252, 92, 2, 20, '#3c3c3c'); E(c, 254, 90, 7, 4, '#f8e8a8'); } }
  // bookshelf in the corner + the gap
  const sx = o.shelfX || SHELF.x, gw = sx - 40; R(c, 40, SHELF.y, Math.max(2, gw), SHELF.h, '#040406');
  if (o.gapEye) { c.save(); c.globalAlpha = o.gapEye; R(c, 41, 62, Math.max(1, gw - 2), 24, '#dce0e8'); R(c, 41, 72, Math.max(1, gw - 2), 3, '#140c10'); c.restore(); }
  R(c, sx, SHELF.y, SHELF.w, SHELF.h, '#6c4c34'); R(c, sx + 3, SHELF.y + 3, SHELF.w - 6, SHELF.h - 6, '#4c3424'); for (let r = 0; r < 4; r++) { const yy = SHELF.y + 4 + r * 28; R(c, sx + 3, yy + 24, SHELF.w - 6, 3, '#6c4c34'); for (let b = 0; b < 7; b++) R(c, sx + 5 + b * 7, yy + 6 + (b % 3), 5, 18 - (b % 3), ['#8c3c3c', '#3c5c8c', '#5c7c4c', '#c8a85c', '#6c4c7c'][(b + r) % 5]); }
  // tape on the gaps
  if (o.tape) { const k = o.tape, tc = '#b8bcc4'; for (let i = 0; i < Math.floor(6 * k); i++) R(c, 36, 34 + i * 18, 14, 6, tc); if (k > 0.3) for (let i = 0; i < 5; i++) R(c, 146, 40 + i * 22, 8, 5, tc); if (k > 0.6) for (let i = 0; i < 4; i++) R(c, 280, 50 + i * 24, 10, 5, tc); if (k > 0.8) { R(c, 194, 34, 6, 50, tc); R(c, 284, 140, 36, 4, tc); } if (o.tapeLift) { R(c, 36, 70, 14, 6, '#040406'); PF(c, [48, 70, 56, 64, 58, 70, 50, 76], tc); } }
  if (o.lamp !== false && n) { c.save(); c.globalAlpha = 0.12; E(c, 254, 112, 50, 30, '#f8e8a8'); c.restore(); }
}
// close-up of the gap: the shelf's side (right), the wall (left), a vertical black slit; o.eye 0..1 a pale strip of face with one eye; o.two: a second eye (Sota's) below
function gapClose(c, t, o = {}) {
  R(c, 0, 0, W, H, o.wall || '#8c887c'); for (let i = 0; i < 12; i++) R(c, (i * 37) % 150, (i * 53) % 150, 1, 1, '#7c786c');
  const gx = 142, gw = o.w || 26; R(c, gx + gw, 0, W - gx - gw, H, '#6c4c34'); for (let i = 0; i < 10; i++) R(c, gx + gw + 6 + i * 16, 0, 1, H, '#5c3c28'); R(c, gx + gw, 0, 3, H, '#4c3424');
  R(c, gx, 0, gw, H, '#040406');
  const k = o.eye || 0; if (k > 0) { c.save(); c.globalAlpha = k; const cx = gx + gw / 2; R(c, gx + 3, 30, gw - 6, 78, '#d4d8e0'); R(c, gx + 3, 30, gw - 6, 12, '#0c0a0c'); R(c, gx + 3, 30, 2, 78, '#0c0a0c'); R(c, gx + gw - 5, 30, 2, 78, '#0c0a0c'); L(c, cx - 6, 62, cx + 6, 61, '#1c1418'); E(c, cx, 70, 8, 4, '#f8f8f8'); E(c, cx, 70, 3.4, 3.6, '#2c1c20'); E(c, cx, 70, 1.8, 1.8, '#000000'); L(c, cx - 8, 66, cx + 8, 65, '#2c2024'); P(c, cx - 2, 68, '#ffffff'); R(c, cx - 3, 96, 6, 1, '#6c4c54'); c.restore(); }
  if (o.two) { const k2 = o.two; c.save(); c.globalAlpha = k2; const cx = gx + gw / 2; R(c, gx + 3, 112, gw - 6, 34, '#d8b494'); R(c, gx + 3, 108, gw - 6, 8, '#1c1814'); E(c, cx, 126, 7, 3.5, '#f0f0f0'); E(c, cx, 126, 3, 3.2, '#2c1c14'); L(c, cx - 7, 121, cx + 7, 121, '#1c1814'); c.restore(); }
  if (o.dust) for (let i = 0; i < 10; i++) { const u = fr(t * 0.1 + i / 10); P(c, gx - 30 + (i * 13) % 70, 20 + u * 120, '#e8e4d0'); }
}
// the door slit close-up with the half white face (L16x)
function doorGap(c, t, k = 1) { R(c, 0, 0, W, H, '#2c241c'); R(c, 126, 0, 130, H, '#5c4434'); R(c, 126, 0, 4, H, '#3c2c1c'); R(c, 100, 0, 26, H, '#040406'); if (k > 0) { c.save(); c.globalAlpha = k; const cx = 114; R(c, 104, 30, 20, 84, '#d4d8e0'); R(c, 104, 30, 20, 12, '#0c0a0c'); R(c, 102, 30, 4, 110, '#0c0a0c'); L(c, cx - 6, 62, cx + 6, 61, '#1c1418'); E(c, cx, 70, 8, 4, '#f8f8f8'); E(c, cx, 70, 3.4, 3.6, '#2c1c20'); E(c, cx, 70, 1.8, 1.8, '#000000'); L(c, cx - 8, 66, cx + 8, 65, '#2c2024'); P(c, cx - 2, 68, '#ffffff'); R(c, cx - 4, 96, 8, 1, '#6c4c54'); c.restore(); } E(c, 250, 96, 3, 3, '#c8a848'); }
// an old two-storey apartment house
function apart(c, t, o = {}) { const n = o.night; VG(c, 0, 0, W, 150, n ? ['#04060c', '#0c0c1c', '#141428'] : ['#7c9cbc', '#a8c0d8', '#d8e4ec']); R(c, 0, 140, W, H - 140, n ? '#1c1c20' : '#8c8c88'); R(c, 50, 50, 220, 92, n ? '#4c4844' : '#c8bca8'); R(c, 44, 46, 232, 6, n ? '#2c2c30' : '#6c6460'); R(c, 50, 92, 220, 4, n ? '#3c3834' : '#a89c88'); R(c, 40, 92, 240, 2, '#5c5c5c'); for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) { const x = 64 + i * 52, y = 60 + f * 44; R(c, x, y, 22, 28, n ? '#2c2420' : '#8c6c4c'); R(c, x + 26, y + 4, 16, 12, n ? (i === (o.lit == null ? 2 : o.lit) && f === 1 ? '#f8d888' : '#141820') : '#a8c8e0'); } R(c, 272, 50, 4, 92, '#6c6c6c'); for (let i = 0; i < 8; i++) R(c, 268, 56 + i * 11, 12, 2, '#6c6c6c'); }
function phoneMsg(c, t, txt, o = {}) { R(c, 0, 0, W, H, '#0c0c14'); R(c, 110, 24, 100, 128, '#1c1c24'); R(c, 114, 32, 92, 112, '#e8ecf0'); R(c, 114, 32, 92, 14, '#5c7c9c'); TX(c, o.from || 'ソウタ', 120, 33, '#ffffff', 12, null); const k = o.k == null ? 1 : o.k; if (k <= 0) { R(c, 118, 52, 84, 18, '#5c7c9c'); TX(c, '新着メッセージ', 122, 55, '#ffffff', 12, null); } if (k > 0) { R(c, 120, 60, 80, 34, '#ffffff'); R(c, 120, 60, 80, 1, '#c8ccd4'); const n = Math.floor(txt.length * k); TX(c, txt.slice(0, Math.min(n, 7)), 124, 64, '#1c1c24', 12, null); if (n > 7) TX(c, txt.slice(7, n), 124, 78, '#1c1c24', 12, null); } }
function hair(c, x, y) { L(c, x, y, x + 10, y + 14, '#0c0a0c'); L(c, x + 10, y + 14, x + 6, y + 34, '#0c0a0c'); L(c, x + 6, y + 34, x + 14, y + 52, '#0c0a0c'); }
function mirror(c, t) { R(c, 0, 0, W, H, '#c8ccc8'); R(c, 0, 150, W, H - 150, '#e8ece8'); R(c, 100, 20, 110, 110, '#8c949c'); R(c, 104, 24, 102, 102, '#a8c0cc'); R(c, 80, 120, 150, 26, '#e8ecf0'); R(c, 210, 20, 4, 110, '#040406'); hair(c, 205, 50); }
