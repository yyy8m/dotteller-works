/* ================= 歴史 #007 赤穂事件: people, props and scenes =================
   The attack in the corridor and the raid are shown as silhouettes, doors and lanterns. No wounds, no blood, no bodies, no seppuku shown
   (the gardens are empty: mats and a white screen only). */
const ASANO = { id: 'as', robe: '#3c4c6c', robe2: '#2c3c5c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#ecc8a4', hair: '#1c1c24', hat: 'eboshi' };
const KIRA = { id: 'kr', robe: '#6c3c5c', robe2: '#5c2c4c', trim: '#e8d8a8', sash: '#2c1c24', skin: '#e8c8a8', hair: '#d8d8d0', hat: 'eboshi', old: true };
const KAJI = { id: 'kj', robe: '#5c5440', robe2: '#4c4430', trim: '#e8e0d0', sash: '#2c2418', skin: '#e0b890', hair: '#1c1c24', hat: 'eboshi' };
const OISHI = { id: 'oi', robe: '#3c3428', robe2: '#2c2418', trim: '#e8e0d0', sash: '#1c1814', skin: '#e0b890', hair: '#1c1c24', hat: 'mage' };
const KERAI = { id: 'ke', robe: '#4c4434', robe2: '#3c3424', trim: '#d8d0c0', sash: '#1c1814', skin: '#e0b890', hair: '#1c1c24', hat: 'mage' };
const RONIN = { id: 'rn', robe: '#24242c', robe2: '#1c1c24', trim: '#c8c8c0', sash: '#0c0c10', skin: '#d8b088', hair: '#1c1c24', hat: 'zukin', hatCol: '#24242c' };
const WIFE = { id: 'wf', robe: '#6c4c5c', robe2: '#5c3c4c', trim: '#e8d8c8', sash: '#2c1c24', skin: '#f0d0b0', hair: '#1c1c24', hat: 'bun', hatCol: '#c8a040' };
const BEARER = { id: 'br', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'mage' };
const GUARD = { id: 'gd', robe: '#7c7458', robe2: '#6c6448', trim: '#4c4434', sash: '#3c3424', skin: '#e8c098', hair: '#1c1c24', hat: 'jingasa', hatCol: '#2c2c30' };

const asanoFace = (o = {}) => samFace({ id: 'asf', skin: '#ecc8a4', hair: '#1c1c24', kimono: '#3c4c6c', under: '#ece8e0', pate: true, brows: 'sharp', eyes: o.eyes || 'open', crest: '#e8e0d0', blink: o.blink, grim: o.grim });
const kiraFace = (o = {}) => samFace({ id: 'krf', skin: '#e8c8a8', hair: '#8c8c88', kimono: '#6c3c5c', under: '#ece4d4', pate: true, old: true, brows: 'soft', eyes: o.eyes || 'narrow', crest: '#e8d8a8', blink: o.blink });
const oishiFace = (o = {}) => samFace({ id: 'oif', skin: '#e0b890', hair: '#1c1c24', kimono: '#3c3428', under: '#e8e0d0', pate: true, brows: 'sharp', eyes: o.eyes || 'narrow', crest: '#e8e0d0', blink: o.blink, grim: o.grim });
const AsC = (c, t, o = {}) => closeUp(c, t, asanoFace({ blink: blinkOf(t, 5), grim: o.grim }), { bg: o.bg || ['#0c1018', '#2c3c5c'] });
const KrC = (c, t, o = {}) => closeUp(c, t, kiraFace({ blink: blinkOf(t, 6) }), { bg: o.bg || ['#140c10', '#4c2c3c'] });
const OiC = (c, t, o = {}) => closeUp(c, t, oishiFace({ blink: blinkOf(t, 7), grim: o.grim }), { bg: o.bg || ['#100c08', '#3c3020'] });

/* ---- props ---- */
// 松之大廊下: a long corridor with painted sliding doors (pines on a shore) and a plank floor in perspective
function corridor(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 16, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = i * 54 - 4; R(c, x, 18, 52, 104, '#c8a860'); R(c, x + 2, 20, 48, 100, '#d8bc70'); R(c, x + 25, 18, 2, 104, '#8c7040');
    PF(c, [x + 2, 104, x + 50, 98, x + 50, 120, x + 2, 120], '#e8dcc0'); const px = x + 14 + (i % 2) * 20; L(c, px, 102, px + 4, 60, '#5c3c24', 2); E(c, px + 4, 58, 12, 5, '#3c6c3c'); E(c, px - 4, 70, 9, 4, '#3c6c3c'); E(c, px + 10, 78, 8, 3, '#3c6c3c'); }
  R(c, 0, 122, W, 4, '#1c140c'); R(c, 0, 126, W, 114, '#8c6c44'); for (let i = 0; i < 9; i++) L(c, 160, 126, i * 48 - 32, 240, '#6c5034');
  for (let i = 0; i < 4; i++) R(c, 0, 140 + i * 22, W, 1, '#6c5034');
  if (o.dim) dim(c, o.dim);
}
// a flash at the hat's metal fitting
function clangFlash(c, t, t0, x, y) { const k = sg(t, t0, t0 + 0.4); if (k <= 0 || k >= 1) return; c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; L(c, x + Math.cos(a) * 3, y + Math.sin(a) * 3, x + Math.cos(a) * (6 + 10 * k), y + Math.sin(a) * (6 + 10 * k), '#fff8d8', 2); } c.restore(); }
// the shogun behind a bamboo blind
function misu(c, t) {
  hall(c, t, { day: true, lamp: false }); R(c, 70, 30, 180, 84, '#3c2c1c'); for (let y = 32; y < 112; y += 3) R(c, 72, y, 176, 2, '#c8b080');
  c.save(); c.globalAlpha = 0.55; E(c, 160, 70, 12, 13, '#1c140c'); PF(c, [134, 112, 142, 84, 178, 84, 186, 112], '#1c140c'); PF(c, [152, 58, 160, 44, 168, 58], '#1c140c'); c.restore();
  R(c, 70, 112, 180, 4, '#8c2c1c'); for (let i = 0; i < 3; i++) R(c, 94 + i * 60, 116, 12, 10, '#c83c2c');
}
// an empty garden at dusk: white screen, two mats, gravel (no person)
function garden(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.sky || ['#3c3448', '#8c6c7c', '#d89c7c']);
  R(c, 0, 50, W, 50, '#e8e4dc'); for (let i = 0; i < 9; i++) R(c, i * 38, 50, 2, 50, '#c8c4bc'); R(c, 0, 48, W, 3, '#6c6c68');
  R(c, 0, 100, W, 140, '#b8b4a8'); for (let i = 0; i < 70; i++) P(c, (i * 47) % 320, 104 + (i * 31) % 130, '#9c988c');
  PF(c, [110, 118, 210, 118, 222, 142, 98, 142], '#c8c070'); PF(c, [118, 114, 202, 114, 210, 128, 110, 128], '#e8e4d8'); L(c, 98, 142, 222, 142, '#8c844c');
  if (o.petal) { for (let i = 0; i < 6; i++) { const y = ((t * 12 + i * 37) % 120) + 40, x = 60 + i * 40 + Math.sin(t + i) * 8; R(c, x, y, 2, 1, '#f4d0d8'); } }
  dim(c, o.dim || 0.15);
}
// the map from Edo (right) to Ako (left) along the Tokaido
const AKO = { 江戸: [282, 96], 赤穂: [48, 112], 京都: [118, 92] };
function akoMap(c, t, o = {}) {
  c.drawImage(cached('akoMap', () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, '#3c5c7c'); for (let i = 0; i < 30; i++) R(x, (i * 67) % 320, 50 + (i * 29) % 140, 14, 1, '#4c6c8c');
    PF(x, [0, 98, 30, 100, 60, 108, 90, 98, 120, 86, 150, 92, 180, 100, 220, 104, 250, 96, 280, 88, 300, 76, 320, 70, 320, 0, 0, 0], '#7c8c5c');
    PF(x, [0, 0, 320, 0, 320, 40, 260, 50, 200, 44, 140, 52, 80, 46, 0, 54], '#6c7c4c'); for (let i = 0; i < 12; i++) PF(x, [20 + i * 26, 70, 30 + i * 26, 58, 40 + i * 26, 70], '#5c6c44');
    PF(x, [0, 140, 60, 128, 120, 132, 180, 150, 120, 170, 40, 168, 0, 176], '#6c7c4c'); return cv; }), 0, 0);
  for (const [k, [px, py]] of Object.entries(AKO)) { if (o.only && !o.only.includes(k)) continue; R(c, px - 3, py - 3, 6, 6, '#f8e070'); R(c, px - 1, py - 1, 2, 2, '#c81818'); TX(c, k, px - 16, py + 6, '#f4ecd8', 16, '#000000'); }
  if (o.route) arrowPath(c, [AKO.江戸, [220, 100], AKO.京都, [80, 104], AKO.赤穂], o.route, o.col || '#f8c040', 3);
  if (o.back) arrowPath(c, [AKO.赤穂, [80, 100], AKO.京都, [220, 96], AKO.江戸], o.back, '#f86040', 3);
}
// the castle on the coast of Ako
function akoCastle(c, t, o = {}) { castle(c, t, { lake: true, dusk: o.dusk, name: o.name === false ? null : '赤穂城' }); if (o.flag) { L(c, 214, 90, 214, 54, '#2c1c10', 2); R(c, 215, 54, 22, 14, '#e8e0d0');  } }
// a fast palanquin with two runners; o.lamp lantern; facing left
function hayakago(c, t, x, y, s = 1, o = {}) { const f = Math.floor(t * 8) % 4, b = Math.abs(Math.sin(t * 16)) * 2;
  robe(c, BEARER, x - 30 * s, y, { s: s * 0.9, f, flip: true }); robe(c, BEARER, x + 30 * s, y, { s: s * 0.9, f: (f + 2) % 4, flip: true }); kago(c, x, y - 8 * s - b, s, {});
  if (o.lamp) { L(c, x - 44 * s, y - 40 * s, x - 44 * s, y - 28 * s, '#2c1c10'); E(c, x - 44 * s, y - 24 * s, 4 * s, 6 * s, '#f8d080'); glow(c, x - 44 * s, y - 24 * s, 30, 24, '#f8c060', 0.3); } }
function nightRoad(c, t, d = 0) { VG(c, 0, 0, W, 150, ['#060810', '#101830', '#1c2440']); for (let i = 0; i < 30; i++) P(c, (i * 71) % 320, (i * 37) % 90, i % 3 ? '#8c94a8' : '#e8ecf4');
  PF(c, [0, 130, 60, 104, 140, 120, 220, 100, 320, 118, 320, 150, 0, 150], '#141c24'); R(c, 0, 150, W, 90, '#2c2820'); for (let i = 0; i < 10; i++) { const x = ((i * 48 + d) % 380 + 380) % 380 - 30; R(c, x, 160 + (i % 3) * 10, 16, 1, '#3c3830'); }
  for (let i = 0; i < 5; i++) { const x = ((i * 90 + d * 0.6) % 420 + 420) % 420 - 50; L(c, x, 150, x, 96, '#0c100c', 3); E(c, x, 92, 14, 18, '#0c140c'); } }
// a domain note turned into silver
function hansatsu(c, t, x, y, o = {}) { R(c, x, y, 26, 60, '#e8dcc0'); R(c, x + 2, y + 2, 22, 56, '#f4ecd8'); R(c, x + 4, y + 4, 18, 8, '#c83c2c'); TX(c, '銀', x + 5, y + 20, '#2c2018', 16, null); for (let i = 0; i < 3; i++) R(c, x + 6, y + 42 + i * 4, 14, 1, '#8c7c64'); if (o.gray) { c.save(); c.globalAlpha = 0.6; R(c, x, y, 26, 60, '#5c5c5c'); c.restore(); } }
function silver(c, x, y, n = 3) { for (let i = 0; i < n; i++) { E(c, x + i * 6, y - i * 4, 12, 5, '#8c9094'); E(c, x + i * 6, y - i * 4 - 1, 10, 4, '#d8dce0'); R(c, x + i * 6 - 2, y - i * 4 - 2, 5, 1, '#f4f8fc'); } }
// retainers kneeling in rows in the hall
function council(c, t, n = 12, o = {}) { hall(c, t, { day: o.day }); const rows = Math.ceil(n / 6); for (let r = 0; r < rows; r++) for (let i = 0; i < 6 && r * 6 + i < n; i++) robe(c, KERAI, 50 + i * 44 + (r % 2) * 22, 150 + r * 18, { s: 0.9 + r * 0.1, pose: 'kneel', f: o.stir ? Math.floor(t * 3 + i) % 2 : -1, k: o.stir ? 's' : '' }); if (o.lead) robe(c, OISHI, 160, 128, { s: 1, pose: 'sit', flip: true }); }
// the scroll of blood seals: names with red marks; o.ret: how many returned (struck off), o.n count
function keppan(c, t, o = {}) { const w = 260; R(c, 30, 44, w, 104, '#ece0c4'); R(c, 28, 40, w + 4, 5, '#6c4c2c'); R(c, 28, 146, w + 4, 5, '#6c4c2c');
  for (let i = 0; i < 12; i++) { const x = 270 - i * 20; for (let k = 0; k < 3; k++) R(c, x + 4, 52 + k * 14, 8, 8, '#8c7c64'); E(c, x + 8, 100, 4, 5, '#a81c1c'); if (o.ret && i < o.ret) { c.save(); c.globalAlpha = 0.8; R(c, x, 48, 16, 64, '#ece0c4'); c.restore(); } } }
function coins(c, x, y, n) { for (let i = 0; i < n; i++) { const cx = x + (i % 6) * 14, cy = y - Math.floor(i / 6) * 6; E(c, cx, cy, 6, 3, '#a8843c'); E(c, cx, cy - 1, 5, 2, '#e8c860'); } }
// a tea set on a mat
function teaSet(c, t) { bgF(c, '#2c2418'); R(c, 40, 120, 240, 60, '#c8c070'); R(c, 40, 120, 240, 2, '#8c844c'); E(c, 120, 118, 22, 6, '#1c1814'); R(c, 100, 92, 40, 26, '#2c2824'); E(c, 120, 92, 20, 6, '#3c3834'); R(c, 116, 80, 8, 8, '#2c2824');
  for (let i = 0; i < 3; i++) { const y = 74 - ((t * 10 + i * 6) % 18); c.save(); c.globalAlpha = 0.4; R(c, 118 + Math.sin(t * 2 + i) * 3, y, 2, 4, '#e8e8e8'); c.restore(); }
  E(c, 200, 140, 18, 8, '#5c3c2c'); E(c, 200, 136, 16, 6, '#3c6c3c'); R(c, 226, 132, 30, 2, '#c8a870'); }
// a row of figures with a count
function rowCount(c, t, n, o = {}) { const shown = Math.min(n, 48); for (let i = 0; i < shown; i++) { const x = 24 + (i % 16) * 17, y = 100 + Math.floor(i / 16) * 22; const gone = o.gone && o.gone.includes(i); c.save(); if (gone) c.globalAlpha = 0.18; R(c, x, y, 8, 14, '#1c1c24'); E(c, x + 4, y - 3, 4, 4, '#d8b088'); c.restore(); } }
// the Kira residence at night: a long wall with a tiled roof and a gate; o.back: the back gate; o.ladder, o.mallet, o.open
function kiraGate(c, t, o = {}) {
  VG(c, 0, 0, W, 130, ['#04060c', '#0c1424', '#18203a']); for (let i = 0; i < 24; i++) P(c, (i * 83) % 320, (i * 41) % 70, i % 3 ? '#6c7488' : '#d8dce8'); E(c, 260, 34, 10, 10, '#e8e4c8'); E(c, 264, 32, 9, 9, '#18203a');
  R(c, 0, 80, W, 70, '#3c3c40'); for (let i = 0; i < 16; i++) R(c, i * 20, 80, 1, 70, '#2c2c30'); PF(c, [-10, 82, 330, 82, 320, 70, 0, 70], '#1c1c24'); for (let i = 0; i < 32; i++) R(c, i * 10, 72, 1, 10, '#2c2c34');
  const gx = 160; R(c, gx - 44, 62, 88, 88, '#2c241c'); PF(c, [gx - 56, 64, gx, 46, gx + 56, 64], '#141418'); const op = o.open ? 22 : 0; R(c, gx - 38, 76, 36 - op, 74, '#4c3c2c'); R(c, gx + 2 + op, 76, 36 - op, 74, '#4c3c2c'); for (const dx of [-30, -14, 10, 26]) R(c, gx + dx + (dx < 0 ? -op : op), 90, 4, 4, '#1c1410');
  if (o.open) R(c, gx - 16, 76, 32, 74, '#08080c');
  R(c, 0, 150, W, 90, '#24221e');
  if (o.ladder) { L(c, 72, 150, 98, 70, '#8c6c44', 2); L(c, 82, 150, 108, 70, '#8c6c44', 2); for (let k = 1; k < 8; k++) L(c, 72 + k * 3.2, 150 - k * 10, 82 + k * 3.2, 150 - k * 10, '#8c6c44'); }
  if (o.mallet) { const sw = Math.sin(t * 6); c.save(); c.translate(gx + 70, 128); c.rotate(-0.6 + sw * 0.5); R(c, -2, -30, 4, 30, '#6c4c2c'); R(c, -10, -40, 20, 12, '#5c3c24'); c.restore(); }
  if (o.lamp) { for (const lx of [40, 280]) { glow(c, lx, 132, 22, 16, '#f8c060', 0.25); E(c, lx, 132, 4, 6, '#f8d080'); } }
  if (o.sign) tag(c, 120, 100, o.sign, '#f4ecd8', '#1c140c');
}
function roninLine(c, t, x0, y, n, o = {}) { const f = o.walk ? Math.floor(t * 5) % 4 : -1; for (let i = 0; i < n; i++) robe(c, RONIN, x0 + i * 20 * (o.s || 1), y + (i % 2) * 4, { s: o.s || 1, f: o.walk ? (f + i) % 4 : -1, flip: o.flip, arm: i % 3 === 0 ? 'staff' : null }); }
// the row houses with their doors nailed shut
function nagaya(c, t, o = {}) { VG(c, 0, 0, W, 130, ['#04060c', '#0c1424', '#18203a']); R(c, 0, 66, W, 84, '#4c4034'); PF(c, [-10, 68, 330, 68, 320, 54, 0, 54], '#1c1c24');
  for (let i = 0; i < 5; i++) { const x = 16 + i * 62; R(c, x, 84, 40, 66, '#2c241c'); R(c, x + 2, 86, 36, 62, '#5c4c3c'); if (o.nail && i < o.nail) { L(c, x - 4, 92, x + 44, 140, '#8c6c44', 3); L(c, x + 44, 92, x - 4, 140, '#8c6c44', 3); R(c, x + 18, 114, 4, 4, '#2c2c2c'); } }
  R(c, 0, 150, W, 90, '#24221e'); }
// the warm bedding with a thin rise of warmth
function futon(c, t) { bgF(c, '#1c1610'); R(c, 0, 90, W, 90, '#5c5238'); for (let i = 0; i < 6; i++) R(c, i * 56, 90, 1, 90, '#4c4430'); PF(c, [70, 120, 250, 120, 262, 160, 58, 160], '#6c3c4c'); PF(c, [76, 116, 244, 116, 250, 140, 70, 140], '#8c5c6c'); R(c, 96, 104, 40, 14, '#e8e0d0');
  for (let i = 0; i < 5; i++) { const y = 110 - ((t * 8 + i * 7) % 34); c.save(); c.globalAlpha = 0.25 * (1 - (110 - y) / 34); R(c, 130 + i * 18 + Math.sin(t * 2 + i) * 3, y, 2, 5, '#f0e8e0'); c.restore(); }
  glow(c, 290, 60, 50, 40, '#f8c070', 0.18); }
// a small door at the back of the kitchen, a lantern light
function storeDoor(c, t, o = {}) { bgF(c, '#100c08'); R(c, 0, 60, W, 90, '#2c241c'); R(c, 130, 70, 60, 80, '#1c140c'); R(c, 134, 74, 52, 76, o.open ? '#060404' : '#4c3c2c'); for (let i = 0; i < 6; i++) R(c, 134, 78 + i * 12, 52, 1, '#3c2c1c'); R(c, 0, 150, W, 90, '#3c3024');
  const fl = 0.7 + 0.3 * Math.sin(t * 9); glow(c, 92, 110, 50, 40, '#f8b050', 0.35 * fl); E(c, 92, 110, 5, 7, '#f8d080'); L(c, 92, 100, 92, 70, '#2c1c10'); }
// the grave at Sengakuji
function sengakuji(c, t, o = {}) { VG(c, 0, 0, W, 150, o.sky || ['#8c9cb4', '#c8ccd4', '#e8dcc8']); for (let i = 0; i < 4; i++) { const x = 30 + i * 80; L(c, x, 150, x, 60, '#2c2418', 3); E(c, x, 56, 22, 26, '#2c3c2c'); } R(c, 0, 150, W, 90, '#8c8478'); for (let i = 0; i < 40; i++) P(c, (i * 47) % 320, 154 + (i * 31) % 80, '#6c6458'); grave(c, 262, 52, ['浅野内匠頭'], {}); }
// the shogunate's written finding, with phrases lighting up
function verdict(c, t, rows, hl = -1) { bgF(c, '#1c140c'); R(c, 40, 44, 240, 104, '#ece0c4'); R(c, 40, 44, 240, 3, '#d8c8a4'); rows.forEach((s, i) => { const y = 50 + i * 22; if (i === hl) R(c, 50, y - 2, 16 * s.length + 8, 20, '#f8e070'); TX(c, s, 54, y, '#2c2018', 16, null); }); }
// the old idea of revenge: a child for a parent (upwards in the family); the new case: a retainer for a lord
function revengeDiag(c, t, o = {}) { bgF(c, '#1c140c'); const box = (x, y, s, col) => { R(c, x, y, 64, 24, col); TX(c, s, x + 32 - s.length * 8, y + 4, '#1c140c', 16, null); };
  box(40, 70, '親', '#e8dcc0'); box(40, 116, '子', '#e8dcc0'); L(c, 72, 114, 72, 96, '#f8e070', 3); PF(c, [66, 100, 72, 92, 78, 100], '#f8e070'); TX(c, 'ふつう', 110, 96, '#f4ecd8', 16, null);
  if (o.second) { box(160, 70, '主君', '#f8c8a8'); box(160, 116, '家臣', '#f8c8a8'); L(c, 192, 114, 192, 96, '#f86040', 3); PF(c, [186, 100, 192, 92, 198, 100], '#f86040'); TX(c, 'はじめて', 232, 96, '#f8c8a8', 16, null); } }
// the town hears the news: people around a notice board
function townNews(c, t) { VG(c, 0, 0, W, 120, ['#8cb4d8', '#b8d0e0', '#e0e4dc']); for (let i = 0; i < 5; i++) { const x = i * 70 - 10; R(c, x, 60, 64, 60, '#8c7c64'); PF(c, [x - 6, 62, x + 32, 44, x + 70, 62], '#3c3c44'); } R(c, 0, 120, W, 120, '#a89c84'); R(c, 140, 76, 40, 30, '#e8e0d0'); L(c, 146, 106, 146, 130, '#5c4c3c', 2); L(c, 174, 106, 174, 130, '#5c4c3c', 2);
  for (let i = 0; i < 7; i++) robe(c, i % 3 ? KERAI : BEARER, 70 + i * 30, 160 + (i % 2) * 6, { s: 0.9, flip: i > 3, f: Math.floor(t * 2 + i) % 2 ? -1 : 0 }); }
// a puppet / kabuki stage with the striped curtain
function stage(c, t, o = {}) { bgF(c, '#140c08'); R(c, 20, 30, 280, 10, '#2c1c10'); const op = o.open ? eOut(sg(t, o.open, o.open + 1.5)) : 0; const cols = ['#1c1c1c', '#c8641c', '#2c5c3c'];
  for (let i = 0; i < 18; i++) { const x = 24 + i * 16 - op * 140 * (i < 9 ? 1 : -1); if (op > 0 && x > 30 && x < 290 && Math.abs(x - 160) < op * 140) continue; R(c, x, 40, 16, 104, cols[i % 3]); }
  if (op > 0.3) { c.save(); c.globalAlpha = sg(op, 0.3, 1); robe(c, ASANO, 130, 140, { s: 1.1 }); robe(c, KIRA, 190, 140, { s: 1.1, flip: true }); c.restore(); }
  R(c, 20, 144, 280, 6, '#3c2c1c'); R(c, 0, 150, W, 90, '#2c1c10'); for (let i = 0; i < 8; i++) E(c, 30 + i * 38, 190, 14, 10, '#0c0806'); if (o.title) plate(c, 40, 44, o.title, '#f8e8b0'); }

function TIME(c, t, t0, big, sub) { yearFlash(c, t, t0, big, 226, 44, sub); }

/* ---- scenes ---- */
/* AZ: the opening — the gates at night, the corridor 1 year 9 months before, and the story told many times */
const AZ = {
  name: '吉良邸', ch: '討ち入り', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2', 'O3']);
    if (b === 'O3') { if (!after(S, t, 'O3', 2)) { stage(c, t, { title: '忠臣蔵', open: at(S, 'O3', 0) + 0.3 }); return { z: 1.03, fx: 160, fy: 90 }; }
      scroll(c, 236, 44, ['赤穂事件', '本当は？']); plate(c, 40, 44, '物語と、史実', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'O3', 2), lastSe(S)), fx: 160, fy: 100 }; }
    if (b === 'O2') {
      if (!after(S, t, 'O2', 2)) { corridor(c, t, { dim: 0.35 }); c.save(); c.globalAlpha = 0.85; robe(c, KIRA, 190, 168, { s: 1.4, flip: true }); robe(c, ASANO, 120, 168, { s: 1.4, arm: 'reach' }); c.restore(); plate(c, 40, 44, '江戸城　松之大廊下', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
      if (!after(S, t, 'O2', 3)) { dateCard(c, t, '1年9か月', '刃傷から', { era: 'それから' }); return { z: 1.0, fx: 160, fy: 100 }; }
      kiraGate(c, t, { open: true, lamp: true }); roninLine(c, t, 120, 160, 4, { s: 1 }); plate(c, 40, 44, '吉良を、討ち取る', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 120 };
    }
    kiraGate(c, t, { lamp: true, ladder: after(S, t, 'O1', 4), mallet: after(S, t, 'O1', 4) }); const k = sg(t, at(S, 'O1', 2), at(S, 'O1', 4)); roninLine(c, t, lerp(-80, 30, k), 166, 4, { walk: k < 1 });
    plate(c, 40, 44, '江戸　本所', '#f8e8b0'); if (after(S, t, 'O1', 2)) plate(c, 40, 68, '吉良邸', '#f8e8b0'); if (after(S, t, 'O1', 3)) plate(c, 40, 92, '47人の浪士', '#f8c8a8');
    yearFlash(c, t, at(S, 'O1', 0), '元禄15年', 226, 44, '12月14日'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 };
  }
};

/* AA: the New Year greeting, the master of ceremony Kira, the host lord Asano */
const AA = {
  name: '勅使の接待', ch: '勅使の接待', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { if (!after(S, t, 'L3', 3)) { castle(c, t, { name: '江戸城' }); robe(c, KERAI, 120, 166, { pose: 'kneel' }); robe(c, KERAI, 200, 166, { pose: 'kneel', flip: true }); plate(c, 40, 44, '接待の手伝い＝大名', '#f8e8b0'); yearFlash(c, t, at(S, 'L3', 2), '元禄14年', 226, 92); return { z: 1.03, fx: 160, fy: 100 }; }
      AsC(c, t); plate(c, 40, 44, '播州赤穂の藩主', '#f8e8b0'); plate(c, 40, 68, '浅野内匠頭', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L2') { if (!after(S, t, 'L2', 3)) { hall(c, t, { day: true }); robe(c, KUGE_ENVOY, 160, 140, { s: 1.1 }); robe(c, KIRA, 110, 160, { pose: 'kneel' }); robe(c, KERAI, 210, 160, { pose: 'kneel', flip: true }); plate(c, 40, 44, '儀式を取り仕切る「高家」', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
      KrC(c, t); plate(c, 40, 44, '高家の筆頭', '#f8e8b0'); plate(c, 40, 68, '吉良上野介', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    castle(c, t, { name: '江戸城' }); const k = sg(t, at(S, 'L1', 3), at(S, 'L1', 5) + 2); procession(c, t, lerp(-20, 300, k), 170, { s: 0.8, n: 10 });
    plate(c, 40, 44, '毎年正月、年賀のあいさつ', '#f8e8b0'); if (after(S, t, 'L1', 4)) plate(c, 40, 68, '返礼の「勅使」', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
const KUGE_ENVOY = { id: 'ce', robe: '#e8e0c8', robe2: '#c8c0a8', trim: '#8c7c5c', sash: '#5c4c3c', skin: '#f4d8c0', hair: '#1c1c24', hat: 'eboshi' };

/* AB: 3月14日, the corridor — silhouettes only, a flash at the hat, held back, and the famous words */
const AB = {
  name: '松之大廊下', ch: '松之大廊下', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6', 'L7', 'L8']);
    if (b === 'L4') { dateCard(c, t, after(S, t, 'L4', 4) ? '3月14日' : '3月11日', after(S, t, 'L4', 4) ? '接待の最後の日' : '勅使、江戸に着く', { era: '元禄14年' }); return { z: 1.0, fx: 160, fy: 100 }; }
    if (b === 'L8') {
      if (!after(S, t, 'L8', 6)) { AsC(c, t, { grim: true }); plate(c, 40, 44, '「この間の遺恨、覚えたるか」', '#f8e8b0'); return { z: 1.02 + 0.02 * sg(t, at(S, 'L8', 0), at(S, 'L8', 6)), fx: 160, fy: 96 }; }
      scroll(c, 236, 44, ['梶川氏筆記', '声をかけ']); plate(c, 40, 44, '写本によっては', '#f8e8b0'); if (after(S, t, 'L8', 9)) plate(c, 40, 68, '「声をかけた」', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 };
    }
    corridor(c, t, { dim: 0.25 });
    if (b === 'L5') { const k = sg(t, at(S, 'L5', 3), at(S, 'L5', 5)); robe(c, KIRA, 200, 170, { s: 1.3, flip: true }); robe(c, ASANO, lerp(80, 160, k), 170, { s: 1.3, f: k > 0 && k < 1 ? Math.floor(t * 6) % 4 : -1, arm: after(S, t, 'L5', 5) ? 'up' : null }); TIME(c, t, at(S, 'L5', 1), '11:30', '昼前'); plate(c, 40, 44, '江戸城', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 68, '松之大廊下', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 130 }; }
    if (b === 'L6') { const run = after(S, t, 'L6', 5), k = sg(t, at(S, 'L6', 5), at(S, 'L6', 7)); robe(c, KIRA, run ? lerp(200, 260, k) : 200, 170, { s: 1.3, flip: !run, f: run && k < 1 ? Math.floor(t * 7) % 4 : -1 }); robe(c, ASANO, run ? lerp(160, 220, k) : 160, 170, { s: 1.3, arm: 'up', f: run && k < 1 ? Math.floor(t * 7) % 4 : -1 }); clangFlash(c, t, at(S, 'L6', 2), 200, 108);
      plate(c, 40, 44, '眉の上を傷つけ', '#f8e8b0'); if (after(S, t, 'L6', 2)) plate(c, 40, 68, '烏帽子の金具に当たる', '#f8e8b0'); if (after(S, t, 'L6', 6)) plate(c, 40, 92, 'さらに2度', '#f8c8a8'); return { z: 1.04, fx: 190, fy: 130 }; }
    robe(c, ASANO, 150, 170, { s: 1.3, pose: 'kneel' }); robe(c, KAJI, 124, 170, { s: 1.3, arm: 'reach' }); robe(c, KERAI, 178, 170, { s: 1.3, arm: 'reach', flip: true }); robe(c, KIRA, 262, 170, { s: 1.2, pose: 'sit', flip: true });
    plate(c, 40, 44, '梶川与惣兵衛らが', '#f8e8b0'); plate(c, 40, 68, '取り押さえる', '#f8e8b0'); if (after(S, t, 'L7', 3)) plate(c, 40, 92, '吉良の傷は、数針', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 130 };
  }
};

/* AC: the same day — the order, no punishment for Kira, Asano's words, the garden, the domain ended */
const AC = {
  name: '即日切腹', ch: '即日切腹', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11', 'L12', 'L13']);
    if (b === 'L9') { misu(c, t); plate(c, 40, 44, '将軍　徳川綱吉', '#f8e8b0'); if (after(S, t, 'L9', 3)) stamp(c, t, at(S, 'L9', 3), 160, 108, 'その日のうちに切腹', 160); if (after(S, t, 'L9', 4)) plate(c, 40, 68, '殿中の刃傷は、死罪', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L10') { KrC(c, t); plate(c, 40, 44, '吉良は、おとがめなし', '#f8e8b0'); if (after(S, t, 'L10', 2)) plate(c, 40, 68, '刀に手をかけなかった', '#f8c8a8'); if (after(S, t, 'L10', 3)) plate(c, 40, 92, '喧嘩ではない', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L11') { AsC(c, t, { grim: true }); plate(c, 40, 44, '「遺恨があった」', '#f8e8b0'); if (after(S, t, 'L11', 3)) plate(c, 40, 68, '乱心ではない', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L12') { garden(c, t, { petal: true }); plate(c, 40, 44, 'その日の夕方', '#f8e8b0'); if (after(S, t, 'L12', 2)) plate(c, 40, 68, '田村家の屋敷', '#f8e8b0'); if (after(S, t, 'L12', 4)) plate(c, 40, 92, '座敷ではなく、庭先', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L12', 0), at(S, 'L13', 0)), fx: 160, fy: 140 }; }
    akoCastle(c, t, { dusk: true, flag: after(S, t, 'L13', 1) }); plate(c, 40, 44, '赤穂の藩は、取り潰し', '#f8e8b0'); if (after(S, t, 'L13', 1)) plate(c, 40, 68, '城も領地も、没収', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* AD: the fast palanquin to Ako, Oishi's first moves, the retainers' anger, the hope of the younger brother */
const AD = {
  name: '早駕籠', ch: '赤穂へ', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L14b', 'L15', 'L16', 'L17']);
    if (b === 'L14') { akoMap(c, t, { route: sg(t, at(S, 'L14', 0), at(S, 'L14', 3)) }); plate(c, 40, 44, 'ふつうなら、1週間ほど', '#f8e8b0'); if (after(S, t, 'L14', 3)) plate(c, 40, 68, '早駕籠は、4日半ほど', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L14b') { if (!after(S, t, 'L14b', 2)) { akoCastle(c, t, { dusk: true }); hayakago(c, t, 230, 168, 1, {}); plate(c, 40, 44, '吉良は、生きているか', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 130 }; }
      akoCastle(c, t, { dusk: true }); kago(c, 200, 160, 1, { door: true }); plate(c, 40, 44, '何も、伝えていない', '#f8c8a8'); if (after(S, t, 'L14b', 4)) plate(c, 40, 68, '伝わったのは、3月下旬', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 130 }; }
    if (b === 'L15') { if (!after(S, t, 'L15', 2)) { OiC(c, t); plate(c, 40, 44, '筆頭家老', '#f8e8b0'); plate(c, 40, 68, '大石内蔵助', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
      bgF(c, '#1c140c'); const k = sg(t, at(S, 'L15', 3), at(S, 'L15', 3) + 1.2); hansatsu(c, t, 90, 70, { gray: after(S, t, 'L15', 5) }); L(c, 132, 100, 176, 100, '#f8e070', 3); PF(c, [176, 94, 186, 100, 176, 106], '#f8e070'); if (k > 0) { c.save(); c.globalAlpha = k; silver(c, 206, 112, 4); c.restore(); }
      plate(c, 40, 44, '藩のお札を、銀に', '#f8e8b0'); if (after(S, t, 'L15', 5)) plate(c, 40, 116, '潰れれば、紙切れ', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L16') { council(c, t, 12, { stir: true, day: true }); plate(c, 40, 44, '城に立てこもり', '#f8e8b0'); plate(c, 40, 68, '抗議しよう', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
    OiC(c, t); plate(c, 40, 44, '大石は、賛成しない', '#f8e8b0'); if (after(S, t, 'L17', 2)) plate(c, 40, 68, '弟　浅野大学', '#f8c8a8'); if (after(S, t, 'L17', 4)) plate(c, 40, 92, 'お家の再興の道', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* AE: the castle given up, Horibe in Edo, Kira moves to Honjo, the Yamashina meeting, Oishi sends his wife home */
const AE = {
  name: '城の明け渡し', ch: '城の明け渡し', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20', 'L21']);
    if (b === 'L18') { akoCastle(c, t, { name: false }); const k = sg(t, at(S, 'L18', 1), at(S, 'L18', 2) + 1.5); procession(c, t, lerp(40, 330, k), 172, { s: 0.7, n: 6 }); plate(c, 40, 44, '赤穂城、明け渡し', '#f8e8b0'); if (after(S, t, 'L18', 3)) plate(c, 40, 68, 'お家の再興を願い出る', '#f8c8a8'); yearFlash(c, t, at(S, 'L18', 0), '元禄14年', 226, 44, '4月'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L19') { hall(c, t, {}); for (let i = 0; i < 4; i++) robe(c, KERAI, 70 + i * 36, 164, { s: 1, arm: i === 1 ? 'point' : null, f: Math.floor(t * 3 + i) % 2 ? -1 : 0 }); robe(c, OISHI, 250, 164, { s: 1.1, flip: true, arm: after(S, t, 'L19', 4) ? 'reach' : null }); plate(c, 40, 44, '江戸　堀部安兵衛たち', '#f8e8b0'); if (after(S, t, 'L19', 3)) plate(c, 40, 68, '大石は、抑え続ける', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L20') { kiraGate(c, t, { sign: '本所' }); robe(c, KIRA, 236, 168, { s: 1.1, flip: true }); plate(c, 40, 44, '吉良は、役目を退く', '#f8e8b0'); if (after(S, t, 'L20', 3)) plate(c, 40, 68, '本所に屋敷を移す', '#f8e8b0'); if (after(S, t, 'L20', 4)) plate(c, 40, 92, 'やがて隠居', '#f8c8a8'); return { z: 1.03, fx: 180, fy: 120 }; }
    if (!after(S, t, 'L21', 4)) { council(c, t, 10, { lead: true }); plate(c, 40, 44, '京都　山科の会議', '#f8e8b0'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, 'しばらく様子を見る', '#f8c8a8'); yearFlash(c, t, at(S, 'L21', 0), '翌年2月', 226, 92); return { z: 1.03, fx: 160, fy: 130 }; }
    hall(c, t, { day: true }); const k = sg(t, at(S, 'L21', 5), lastSe(S)); robe(c, OISHI, 100, 166, { s: 1.1 }); robe(c, WIFE, lerp(170, 300, k), 166, { s: 1.0, flip: false, f: k > 0 && k < 1 ? Math.floor(t * 4) % 4 : -1 }); plate(c, 40, 44, '妻を離縁し、実家へ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* AF (midpoint): 7月18日 — the hope ends; the Maruyama meeting; the blood seals sent back; money runs out */
const AF = {
  name: '再興の道', ch: '円山会議', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24', 'L25', 'L25b']);
    if (b === 'L22') { dateCard(c, t, '7月18日', '', { era: '元禄15年' }); return { z: 1.0 + 0.04 * sg(t, at(S, 'L22', 0), lastSe(S)), fx: 160, fy: 100 }; }
    if (b === 'L23') { bgF(c, '#1c140c'); scroll(c, 160, 44, ['浅野大学', '広島藩へ'], { h: 100 }); if (after(S, t, 'L23', 2)) stamp(c, t, at(S, 'L23', 3), 160, 112, '再興の道、なくなる', 150); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L24') { council(c, t, 12, { lead: true }); plate(c, 40, 44, '京都　円山の会議', '#f8e8b0'); if (after(S, t, 'L24', 3)) plate(c, 40, 68, '10月に江戸へ下り', '#f8e8b0'); if (after(S, t, 'L24', 4)) plate(c, 40, 92, '吉良邸に討ち入る', '#f8c8a8'); yearFlash(c, t, at(S, 'L24', 0), '7月28日', 226, 44); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L25') { if (!after(S, t, 'L25', 4)) { bgF(c, '#1c140c'); const lost = after(S, t, 'L25', 3) ? Array.from({ length: 30 }, (_, i) => (i * 7) % 48) : []; rowCount(c, t, 48, { gone: lost }); plate(c, 40, 44, 'およそ120人の同志', '#f8e8b0'); if (after(S, t, 'L25', 3)) plate(c, 40, 68, '抜ける者が相次ぐ', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 110 }; }
      keppan(c, t, { ret: Math.floor(12 * sg(t, at(S, 'L25', 6), at(S, 'L25', 7))) }); plate(c, 40, 44, '誓いの血判を、返して回る', '#f8e8b0'); if (after(S, t, 'L25', 7)) plate(c, 40, 120, 'なお討ち入りたい者だけ', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    bgF(c, '#1c140c'); coins(c, 120, 120, Math.max(2, Math.round(30 * (1 - sg(t, at(S, 'L25b', 3), lastSe(S)))))); plate(c, 40, 44, '暮らしは、苦しさをきわめ', '#f8e8b0'); if (after(S, t, 'L25b', 3)) plate(c, 40, 68, '残ったお金も、少なく', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* AG: the day chosen, 47 left, the gates broken */
const AG = {
  name: '12月14日', ch: '討ち入りの夜', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28']);
    if (b === 'L26') { teaSet(c, t); plate(c, 40, 44, '討ち入りの日', '#f8e8b0'); if (after(S, t, 'L26', 3)) plate(c, 40, 68, '吉良は茶会で、屋敷にいる', '#f8c8a8'); yearFlash(c, t, at(S, 'L26', 1), '12月14日', 226, 92); return { z: 1.03, fx: 140, fy: 110 }; }
    if (b === 'L27') { bgF(c, '#1c140c'); rowCount(c, t, after(S, t, 'L27', 1) ? 47 : 48, {}); plate(c, 40, 44, '3日前にも、1人が抜ける', '#f8e8b0'); if (after(S, t, 'L27', 3)) plate(c, 40, 68, '最後の同志は、47人', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (!after(S, t, 'L28', 3)) { nightRoad(c, t, t * 20); roninLine(c, t, 40 + sg(t, at(S, 'L28', 1), at(S, 'L28', 3)) * 60, 176, 5, { walk: true }); TIME(c, t, at(S, 'L28', 0), '4:00', '午前'); plate(c, 40, 44, '借りていた家を出る', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (!after(S, t, 'L28', 4)) { kiraGate(c, t, { ladder: true, lamp: true }); roninLine(c, t, 100, 168, 3, {}); plate(c, 40, 44, '表門は、梯子', '#f8e8b0'); return { z: 1.04, fx: 110, fy: 120 }; }
    kiraGate(c, t, { mallet: !after(S, t, 'L28', 5), open: after(S, t, 'L28', 5), lamp: true }); roninLine(c, t, 120, 168, 3, {}); plate(c, 40, 44, '裏門は、大きな木槌', '#f8e8b0'); if (after(S, t, 'L28', 5)) plate(c, 40, 68, '屋敷へ入る', '#f8c8a8'); return { z: 1.04, fx: 200, fy: 120 };
  }
};

/* AH: inside — "fire!", the doors nailed, the warm bedding, the storeroom; 1–2 hours; to Sengakuji; one man is gone */
const AH = {
  name: '屋敷の中', ch: '吉良を討つ', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32']);
    if (b === 'L29') { nagaya(c, t, { nail: Math.floor(6 * sg(t, at(S, 'L29', 3), at(S, 'L29', 4) + 1)) }); plate(c, 40, 44, '「火事だ」', '#f8c8a8'); if (after(S, t, 'L29', 3)) plate(c, 40, 68, '長屋の戸口を打ちつける', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L30') { if (!after(S, t, 'L30', 2)) { futon(c, t); plate(c, 40, 44, '吉良の寝間', '#f8e8b0'); if (after(S, t, 'L30', 1)) plate(c, 40, 68, '夜具は、まだ温かい', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 120 }; }
      storeDoor(c, t, { open: after(S, t, 'L30', 4) }); plate(c, 40, 44, '台所の裏の物置', '#f8e8b0'); if (after(S, t, 'L30', 5)) plate(c, 40, 68, '吉良を、討ち取る', '#f8c8a8'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L30', 3), lastSe(S)), fx: 160, fy: 110 }; }
    if (b === 'L31') { kiraGate(c, t, { open: true }); dim(c, 0.3); plate(c, 40, 44, 'わずか1〜2時間', '#f8e8b0'); if (after(S, t, 'L31', 3)) plate(c, 40, 68, '浪士の死者は、なし', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 110 }; }
    sengakuji(c, t); const k = sg(t, at(S, 'L32', 0), at(S, 'L32', 2)); const gone = after(S, t, 'L32', 5) ? 1 - sg(t, at(S, 'L32', 5), at(S, 'L32', 6) + 0.5) : 1;
    for (let i = 0; i < 5; i++) { c.save(); if (i === 4) c.globalAlpha = gone; robe(c, RONIN, lerp(-40, 40, k) + i * 22, 150, { s: 0.9, pose: k >= 1 ? 'kneel' : 'stand', f: k < 1 ? Math.floor(t * 5 + i) % 4 : -1 }); c.restore(); }
    plate(c, 40, 44, '泉岳寺　主君の墓', '#f8e8b0'); if (after(S, t, 'L32', 5)) plate(c, 40, 68, '寺坂吉右衛門が、消える', '#f8c8a8'); if (after(S, t, 'L32', 7)) plate(c, 40, 92, '理由は、今も謎', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* AI: the pause before the truth — how did the shogunate see it? */
const AI = {
  name: '幕府の見方', ch: '幕府の見方', bgm: null,
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) { misu(c, t); dim(c, 0.35 - 0.2 * sg(t, 0, S.dur)); plate(c, 40, 44, '幕府は、どう見たか', '#f8e8b0'); return { z: 1.02 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 80 }; }
};

/* AJ: the written finding; "revenge" is only the ronin's claim; revenge for a lord was a first */
const AJ = {
  name: '仇討ちか', ch: '仇討ちか', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'L36']);
    const rows = ['主人の仇を報じたと申し立て', '徒党を組み', '屋敷に押し込み'];
    if (b === 'L34') { verdict(c, t, rows, after(S, t, 'L34', 4) ? 2 : after(S, t, 'L34', 3) ? 1 : after(S, t, 'L34', 2) ? 0 : -1); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L35') { verdict(c, t, rows, 0); if (after(S, t, 'L35', 1)) plate(c, 40, 120, '＝浪士の言い分', '#f8c8a8'); if (after(S, t, 'L35', 3)) stamp(c, t, at(S, 'L35', 3), 238, 124, '仇討ちと認めず', 120); return { z: 1.03, fx: 160, fy: 96 }; }
    revengeDiag(c, t, { second: after(S, t, 'L36', 4) }); plate(c, 40, 44, '当時の仇討ち', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* AK: the end of the 46, the end of the Kira house, the town and the scholars */
const AK = {
  name: 'その後', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L37', 'L38', 'L39']);
    if (b === 'L37') { garden(c, t, { sky: ['#8c9cb4', '#c8ccd4', '#e8dcc8'], dim: 0.1 }); plate(c, 40, 44, '預けられた大名の屋敷', '#f8e8b0'); if (after(S, t, 'L37', 4)) plate(c, 40, 68, '斬首ではなく、切腹', '#f8c8a8'); yearFlash(c, t, at(S, 'L37', 0), '元禄16年', 226, 92, '2月4日'); return { z: 1.03, fx: 160, fy: 140 }; }
    if (b === 'L38') { kiraGate(c, t, { sign: '吉良家' }); dim(c, 0.2 + 0.5 * sg(t, at(S, 'L38', 3), lastSe(S) + 1)); plate(c, 40, 44, '吉良左兵衛も、お預け', '#f8e8b0'); if (after(S, t, 'L38', 3)) plate(c, 40, 68, 'のちに吉良家は絶える', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (!after(S, t, 'L39', 2)) { townNews(c, t); plate(c, 40, 44, '江戸じゅうに広まる', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    hall(c, t, {}); robe(c, KERAI, 110, 164, { s: 1.1, pose: 'sit', arm: 'point' }); robe(c, OISHI, 210, 164, { s: 1.1, pose: 'sit', flip: true, arm: 'point' }); plate(c, 40, 44, '儒学者たちの論争', '#f8e8b0'); if (after(S, t, 'L39', 3)) plate(c, 40, 68, '「義」といえるのか', '#f8c8a8'); if (after(S, t, 'L39', 5)) plate(c, 40, 92, '幕末まで続く', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* AL: the stage story; the Maruyama talk was made later; the brother is forgiven; back to the famous words (ending) */
const AL = {
  name: '忠臣蔵', ch: '結び', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42', 'L43']);
    if (b === 'L40') { stage(c, t, { title: '仮名手本忠臣蔵', open: at(S, 'L40', 1) }); yearFlash(c, t, at(S, 'L40', 0), '47年後', 226, 44); if (after(S, t, 'L40', 3)) plate(c, 40, 68, '歌舞伎でも大当たり', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L41') { scroll(c, 236, 44, ['円山会議', '？']); plate(c, 40, 44, '伝わる話は、のちの作', '#f8e8b0'); if (after(S, t, 'L41', 3)) plate(c, 40, 68, '中身は不明', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L42') { castle(c, t, { name: '江戸城' }); robe(c, KERAI, 160, 166, { s: 1.1, pose: 'bow' }); plate(c, 40, 44, '浅野大学、許される', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 40, 68, '500石の旗本に', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    scroll(c, 236, 44, ['梶川氏筆記', '声をかけ']); plate(c, 40, 68, '「この間の遺恨」', '#f8e8b0'); dim(c, 0.1 + 0.5 * sg(t, at(S, 'L43', 2), lastSe(S) + 1)); return { z: 1.02 + 0.03 * sg(t, at(S, 'L43', 0), S.dur), fx: 160, fy: 100 };
  }
};
AL.ending = true;

/* ---- Short scenes ---- */
const SS1 = { name: '吉良邸', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { kiraGate(c, t, { lamp: true, ladder: after(S, t, 'S1', 1), mallet: after(S, t, 'S1', 2) }); roninLine(c, t, lerp(-60, 40, sg(t, 0, at(S, 'S1', 2))), 166, 4, { walk: !after(S, t, 'S1', 2) }); plate(c, 40, 44, '元禄15年12月14日', '#f8e8b0'); if (after(S, t, 'S1', 1)) plate(c, 40, 68, '47人の浪士', '#f8c8a8'); if (after(S, t, 'S1', 3)) plate(c, 40, 92, '刃傷から、1年9か月', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
const SST = { name: '赤穂事件', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { misu(c, t); plate(c, 40, 44, '幕府は、仇討ちと', '#f8e8b0'); if (after(S, t, 'T3', 2)) stamp(c, t, at(S, 'T3', 2), 160, 108, '認めなかった', 130); return { z: 1.03, fx: 160, fy: 90 }; }
  dateCard(c, t, '7月', after(S, t, 'T2', 3) ? '再興の道、なくなる' : '', { era: '元禄15年' }); return { z: 1.0, fx: 160, fy: 100 }; } };
const SS2 = { name: '松之大廊下', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { corridor(c, t, { dim: 0.3 - 0.2 * sg(t, 0, S.dur) }); if (after(S, t, 'S2', 3)) plate(c, 40, 44, '江戸城　松之大廊下', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
