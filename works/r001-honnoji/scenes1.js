/* ================= 歴史 #001 本能寺の変: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y = 46, col = '#f8e8b0') => plate(c, 40, y, txt, col);
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function bgF(c, col) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, c2); return cv; }), 0, 0); }
// a small label on maps (12px, dark box)
function tag(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const s = textSpr(txt, 12, col); R(c, x - 2, y - 2, s.width + 4, 15, bg); TX(c, txt, x, y, col, 12, null); }
// date card: "6月2日" with a small sub line
function dateCard(c, t, txt, sub, o = {}) { bgF(c, o.bg || '#1c140c'); R(c, 84, 36, 152, 104, '#e8dcc0'); R(c, 84, 36, 152, 20, '#8c2c1c'); R(c, 88, 60, 144, 76, '#f4ecd8'); TX(c, '天正10年', 128, 39, '#f4ecd8', 12, null); const s = textSpr(txt, 16, '#2c2018'); c.save(); c.translate(160, 92); c.scale(2, 2); c.drawImage(s, -s.width / 2, -9); c.restore(); if (sub) { const s2 = textSpr(sub, 12, '#6c4c2c'); c.drawImage(s2, 160 - s2.width / 2, 116); } }
// hanging paper with vertical text (a poem, a letter)
function scroll(c, x, y, cols, o = {}) { const w = 22 * cols.length + 16, h = o.h || 116; R(c, x - w / 2 - 2, y - 4, w + 4, 6, '#6c4c2c'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); R(c, x - w / 2, y, w, 3, '#d8c8a4'); R(c, x - w / 2 - 2, y + h, w + 4, 6, '#6c4c2c'); cols.forEach((col, i) => { const cx = x + w / 2 - 19 - i * 22; [...col].forEach((ch, k) => { if (k * 16 + 8 < h - 8) TX(c, ch, cx, y + 6 + k * 16, o.ink || '#2c2018', 16, null); }); }); }

/* ---- places ---- */
function nightKyoto(c, t, o = {}) {
  if (o.dawn) VG(c, 0, 0, W, 120, ['#1c2440', '#5c5070', '#c8907c']); else nightSky(c, t, 120);
  PF(c, [0, 86, 60, 64, 130, 80, 200, 58, 270, 74, 320, 66, 320, 110, 0, 110], o.dawn ? '#2c3040' : '#10141c');
}
// the old Honnō-ji from outside: the moat, the earthen wall with its tiled cap, the gate, the great hall and the temple woods behind.
// o.fire 0..1, o.troops (Akechi soldiers on the bank), o.dawn, o.gateOpen
function honnoji(c, t, o = {}) {
  nightKyoto(c, t, o);
  for (let i = 0; i < 12; i++) { const x = i * 30 - 6 + (i % 3) * 4, r = 14 + (i * 7 % 8); E(c, x, 96 - (i % 2) * 6, r, 18, i % 2 ? '#0c160e' : '#101c12'); } // the temple woods
  for (let i = 0; i < 8; i++) L(c, 262 + i * 6, 100, 264 + i * 6, 60 + (i % 3) * 6, '#142414', 2); // bamboo
  PF(c, [70, 76, 160, 46, 250, 76], '#24242c'); R(c, 66, 74, 188, 4, '#14141a'); R(c, 88, 78, 144, 26, '#3c2a1c'); for (let i = 0; i < 7; i++) R(c, 92 + i * 22, 78, 3, 26, '#24180e'); // the great hall
  if (o.fire) { const k = o.fire; for (let i = 0; i < 16 * k; i++) flame(c, 84 + (i * 37 % 152), 78 - hash(i) * 22 * k, 1 + hash(i * 3) * 1.6 * k, t, i); glow(c, 160, 70, 130 * k, 60 * k, '#f86830', 0.35 * k); embers(c, t, 30 * k, 3, [70, 10, 180, 90], ['#f8e070', '#f89830', '#c83c1c']); }
  R(c, 0, 102, W, 6, '#2c2c34'); R(c, 0, 106, W, 22, '#c8bca0'); R(c, 0, 106, W, 2, '#a89c80'); R(c, 0, 126, W, 2, '#7c7464'); for (let i = 0; i < 9; i++) R(c, i * 40 + 6, 108, 2, 18, '#a89c84'); // the earthen wall
  PF(c, [132, 96, 160, 84, 188, 96], '#1c1c24'); R(c, 138, 96, 44, 32, '#4c3424'); R(c, 144, 100, 32, 28, o.gateOpen ? '#0c0806' : '#3c2818'); if (!o.gateOpen) L(c, 160, 100, 160, 128, '#24180e'); // the gate
  R(c, 0, 128, W, 14, '#101c28'); for (let i = 0; i < 6; i++) R(c, ((i * 61 + t * 8) % 340) - 10, 132 + (i % 3) * 3, 18, 1, '#2c3c4c'); // the moat
  R(c, 0, 142, W, 48, '#24201a');
  if (o.troops) { for (let i = 0; i < 11; i++) { const x = 14 + i * 29 + (i % 2) * 6, y = 160 + (i % 2) * 6; robe(c, ASHI, x, y, { s: 0.62, arm: 'staff', f: Math.floor(t * 2 + i) % 4 }); torch(c, x + 6, y - 36, t, i); } }
  if (o.fire) { c.save(); c.globalAlpha = 0.15 * o.fire; R(c, 0, 0, W, H, '#f86830'); c.restore(); }
}
function torch(c, x, y, t, i) { L(c, x, y, x, y + 12, '#5c3c24'); const f = Math.sin(t * 11 + i * 2) > 0; E(c, x, y - 2, 2, f ? 3 : 2.5, '#f8a030'); E(c, x, y - 1, 1, 1.5, '#fff0b0'); glow(c, x, y, 12, 12, '#f8a040', 0.25); }
// a tatami hall at night (inside the temple / a castle): sliding doors, a stand lamp. o.fire 0..1 (fire seen through the paper doors)
function hall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, o.day ? '#6c5438' : '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = 8 + i * 52; R(c, x, 14, 46, 96, o.day ? '#e8dcc0' : '#b8a888'); for (let k = 1; k < 4; k++) R(c, x, 14 + k * 24, 46, 1, '#8c7c64'); R(c, x + 22, 14, 2, 96, '#8c7c64'); if (o.fire) { c.save(); c.globalAlpha = o.fire * (0.5 + 0.3 * Math.sin(t * 7 + i)); R(c, x, 14, 46, 96, '#f88830'); c.restore(); } }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, 76, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, 76, '#6c6444'); R(c, 0, 150, W, 1, '#6c6444');
  if (!o.fire && o.lamp !== false) { R(c, 286, 92, 4, 24, '#3c2c1c'); R(c, 280, 80, 16, 14, '#f4e0a8'); glow(c, 288, 88, 50, 40, '#f8d888', 0.25); }
  if (o.fire) { embers(c, t, 18 * o.fire, 7, [0, 20, W, 100], ['#f8e070', '#f89830']); smoke(c, 60, 40, t, 1); smoke(c, 250, 40, t, 4); }
}
// a map of Japan (stylized). o.marks: [[x, y, label, col]], o.hl: highlight the Kinki area
const MAP_HONSHU = [36, 122, 70, 110, 108, 104, 138, 100, 158, 94, 176, 80, 194, 72, 212, 60, 224, 44, 234, 26, 248, 18, 262, 26, 258, 50, 252, 70, 244, 86, 230, 98, 212, 106, 194, 114, 176, 118, 158, 120, 138, 122, 108, 126, 78, 130, 50, 134];
function mapJP(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#14202c', '#1c2c3c', '#14202c']); for (let i = 0; i < 8; i++) R(c, ((i * 53 + t * 4) % 360) - 20, 20 + i * 18, 24, 1, '#24384c');
  const land = '#c8b890', land2 = '#a89870';
  PF(c, [14, 132, 36, 128, 44, 142, 36, 160, 22, 162, 12, 148], land); PF(c, [76, 138, 118, 132, 128, 140, 112, 150, 82, 148], land); PF(c, MAP_HONSHU, land); PF(c, [262, 4, 300, 2, 312, 16, 286, 22], land);
  L(c, 36, 122, 50, 134, land2); if (o.hl) { c.save(); c.globalAlpha = 0.45 + 0.15 * Math.sin(t * 3); E(c, 146, 112, 22, 14, '#e8442c'); c.restore(); }
  for (const [x, y, lb, col] of (o.marks || [])) { E(c, x, y, 3, 3, col || '#c81818'); E(c, x, y, 1.5, 1.5, '#f4ecd8'); if (lb) tag(c, x + 5, y - 7, lb, '#f4ecd8', col || '#5c1c14'); }
}
// the road from Kameyama to Kyoto. k 0..1 progress of the army along the route; o.south: the usual road south over Mikusayama
const ROUTE = [[44, 70], [92, 74], [128, 82], [176, 90], [236, 96]];
function routeMap(c, t, k = 0, o = {}) {
  bgF(c, '#2c2418'); R(c, 14, 18, 292, 146, '#d8c8a0'); R(c, 14, 18, 292, 3, '#b8a880');
  for (let i = 0; i < 7; i++) PF(c, [20 + i * 18, 120 - (i % 2) * 8, 32 + i * 18, 96 - (i % 3) * 6, 44 + i * 18, 120 - (i % 2) * 8], '#a8a078'); // the western hills
  L(c, 92, 74, 100, 66, '#8c8060'); PF(c, [84, 76, 96, 58, 108, 76], '#9c9070');
  PL(c, [176, 20, 172, 60, 176, 90, 168, 130, 176, 164], '#6c90b0', 3); // the Katsura river
  R(c, 214, 70, 60, 60, '#c8b88c'); for (let i = 0; i < 4; i++) { L(c, 214, 78 + i * 14, 274, 78 + i * 14, '#b0a078'); L(c, 222 + i * 14, 70, 222 + i * 14, 130, '#b0a078'); } // Kyoto's grid
  if (o.south) { PL(c, [44, 70, 40, 110, 52, 150], '#8c5c3c', 2); tag(c, 50, 116, '三草山へ', '#2c2018', '#d8c8a0'); }
  PL(c, ROUTE.flat(), '#8c5c3c', 2); PL(c, [128, 82, 150, 120, 166, 150], '#8c5c3c', 1);
  tag(c, 36, 52, '亀山', '#f4ecd8', '#3c4c7c'); tag(c, 76, 40, '老ノ坂', '#2c2018', '#d8c8a0'); tag(c, 112, 92, '沓掛', '#2c2018', '#d8c8a0'); tag(c, 180, 104, '桂川', '#1c3c5c', '#d8c8a0'); tag(c, 228, 134, '京', '#2c2018', '#d8c8a0'); tag(c, 120, 128, '山崎・西国へ', '#2c2018', '#d8c8a0');
  E(c, 236, 96, 4, 4, '#c81818'); tag(c, 242, 82, '本能寺', '#f4ecd8', '#8c1c14');
  if (k > 0) { let rem = k * 4, i = 0; while (rem > 1 && i < 3) { rem -= 1; i++; } const [ax, ay] = ROUTE[i], [bx, by] = ROUTE[Math.min(4, i + 1)], x = lerp(ax, bx, Math.min(1, rem)), y = lerp(ay, by, Math.min(1, rem)); for (let j = 0; j < 6; j++) { const u = Math.max(0, k - j * 0.025) * 4; let r2 = u, ii = 0; while (r2 > 1 && ii < 3) { r2 -= 1; ii++; } const [px, py] = ROUTE[ii], [qx, qy] = ROUTE[Math.min(4, ii + 1)]; R(c, lerp(px, qx, Math.min(1, r2)) - 1, lerp(py, qy, Math.min(1, r2)) - 1, 3, 3, '#3c4c8c'); } E(c, x, y, 5, 5, DA('#4c6cc8', 0.4)); }
}
// marching column of Akechi soldiers with banners (blue with a white bellflower), walking right
function column(c, t, o = {}) {
  const n = o.n || 9, y = o.y || 150, v = o.v == null ? 14 : o.v, s = o.s || 0.8;
  for (let i = 0; i < n; i++) { const x = ((i * 38 + t * v) % (n * 38)) - 30; robe(c, i % 3 === 1 ? SAMU : ASHI, x, y + (i % 2) * 3, { s, arm: 'staff', f: Math.floor(t * 4 + i) % 4 }); if (i % 3 === 0) nobori(c, x + 4, y - 58 * s, t, i); if (o.fuse) { E(c, x + 9, y - 30 * s, 1.5, 1.5, '#f86830'); glow(c, x + 9, y - 30 * s, 6, 6, '#f86830', 0.4); } }
}
function nobori(c, x, y, t, i = 0) { L(c, x, y, x, y + 44, '#3c2c1c'); const w = Math.sin(t * 3 + i) * 1.5; PF(c, [x + 1, y + 2, x + 12 + w, y + 2, x + 12 + w * 0.5, y + 30, x + 1, y + 30], '#5c7cc8'); bellflower(c, x + 6.5, y + 12, 3.2, '#f4f0e8'); }
// the Akechi crest: a five-petalled bellflower (桔梗)
function bellflower(c, x, y, r, col) { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; E(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.45, r * 0.45, col); } }
// the Katsura river before dawn: wide water, the far bank, the soldiers' lit fuses
function katsura(c, t, o = {}) {
  nightKyoto(c, t, o); R(c, 0, 100, W, 50, '#14243c'); for (let i = 0; i < 9; i++) R(c, ((i * 47 + t * 10) % 360) - 20, 106 + (i % 4) * 10, 28, 1, '#3c5c7c');
  R(c, 0, 148, W, 42, '#1c1c18'); if (o.dawn) glow(c, 260, 100, 120, 30, '#f8b880', 0.25);
}
// Atago mountain at dusk: the shrine on the summit, the lot box
function atago(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#2c3450', '#7c6c7c', '#d8a07c']); PF(c, [0, 150, 120, 40, 170, 30, 320, 150], '#1c2c24'); PF(c, [150, 44, 170, 30, 190, 44], '#3c2c24'); R(c, 156, 44, 28, 14, '#5c3c2c'); R(c, 0, 148, W, 42, '#141c14');
  for (let i = 0; i < 10; i++) { const x = 20 + i * 30; PF(c, [x - 8, 150, x, 104 - (i % 3) * 8, x + 8, 150], '#0c180e'); }
  R(c, 156, 50, 4, 10, '#a82c1c'); R(c, 180, 50, 4, 10, '#a82c1c'); R(c, 152, 48, 36, 3, '#a82c1c'); // a small torii
}
// the go board (for the night before)
function goBoard(c, x, y, t) { R(c, x - 24, y - 6, 48, 10, '#b88c4c'); R(c, x - 24, y + 4, 48, 6, '#8c6434'); for (let i = 0; i < 5; i++) L(c, x - 20 + i * 10, y - 5, x - 20 + i * 10, y + 3, '#5c3c1c'); for (let i = 0; i < 9; i++) E(c, x - 18 + (i * 7 % 36), y - 4 + (i * 3 % 7), 1.6, 1, i % 2 ? '#f4f0e8' : '#1c1c24'); }
// tea things: a kettle with steam, a tea bowl
function teaSet(c, x, y, t) { E(c, x, y, 10, 8, '#2c2c30'); R(c, x - 3, y - 10, 6, 3, '#2c2c30'); for (let i = 0; i < 3; i++) { const u = fr(t * 0.4 + i / 3); c.save(); c.globalAlpha = 0.4 * (1 - u); E(c, x + Math.sin(u * 6 + i) * 3, y - 14 - u * 20, 2 + u * 3, 2, '#e8e8e0'); c.restore(); } E(c, x + 24, y + 4, 6, 4, '#5c4c3c'); E(c, x + 24, y + 2, 5, 2, '#7c9c4c'); }
// the Nijō Shinkoshō: a mansion with a gate; the Konoe house roof on the right with archers on it. o.fire, o.attack
function nijo(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.noon ? ['#7ca0c8', '#a8c0d8', '#d8dcd0'] : ['#1c2440', '#5c5070', '#c8907c']);
  R(c, 20, 66, 170, 46, '#4c3424'); PF(c, [10, 68, 105, 40, 200, 68], '#2c2c34'); for (let i = 0; i < 6; i++) R(c, 30 + i * 28, 72, 3, 40, '#2c1c10');
  PF(c, [214, 82, 262, 60, 316, 82], '#3c3c44'); R(c, 220, 82, 92, 30, '#5c4c3c'); // the Konoe house
  if (o.attack) for (let i = 0; i < 4; i++) { const x = 232 + i * 18; robe(c, ASHI, x, 80 - (i % 2) * 3, { s: 0.5, arm: i % 2 ? 'point' : 'reach' }); if (Math.sin(t * 5 + i * 2) > 0.7) muzzleFlash(c, x - 8, 62, -1, 0.8); }
  if (o.fire) { const k = o.fire; for (let i = 0; i < 14 * k; i++) flame(c, 24 + (i * 29 % 160), 70 - hash(i) * 20 * k, 1 + hash(i * 3) * 1.5 * k, t, i); glow(c, 105, 60, 110 * k, 50 * k, '#f86830', 0.35 * k); embers(c, t, 24 * k, 5, [20, 10, 170, 80], ['#f8e070', '#f89830', '#c83c1c']); }
  R(c, 0, 110, W, 24, '#c8bca0'); R(c, 0, 106, W, 5, '#2c2c34'); R(c, 86, 98, 48, 36, '#3c2818'); PF(c, [80, 100, 110, 88, 140, 100], '#1c1c24'); R(c, 92, 102, 36, 32, o.gateOpen ? '#0c0806' : '#4c3424');
  R(c, 0, 134, W, 56, '#3c3428');
}

/* ---- cast ---- */
const NOBU = { id: 'nb', robe: '#ece8dc', robe2: '#d4d0c4', trim: '#a8a49c', sash: '#3c3c48', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
const RAN = { id: 'rm', robe: '#b83c4c', robe2: '#9c3040', trim: '#f4e8d8', sash: '#2c2c3c', skin: '#f4d0b0', hair: '#1c1c24', hat: 'bun' };
const MITSU = { id: 'mh', robe: '#3c4c6c', robe2: '#2c3c5c', trim: '#d8d4c8', sash: '#1c1c24', skin: '#e8c098', hair: '#2c2824', hat: 'mage' };
const MITSU_A = { id: 'ma', robe: '#2c3c5c', robe2: '#1c2c4c', trim: '#6c8cc8', sash: '#1c1c24', skin: '#e8c098', hair: '#2c2824', hat: 'kabuto', hatCol: '#24242c', armor: '#6c8cc8' };
const SAMU = { id: 'sm', robe: '#2c3448', robe2: '#1c2438', trim: '#5c7cc8', sash: '#1c1c24', skin: '#e0b890', hair: '#1c1c24', hat: 'kabuto', hatCol: '#2c2c34', armor: '#5c7cc8' };
const ASHI = { id: 'as', robe: '#3c3c44', robe2: '#2c2c34', trim: '#5c6c8c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#4c5c7c' };
const PAGE = { id: 'pg', robe: '#5c4c6c', robe2: '#4c3c5c', trim: '#e8e0d0', sash: '#2c2c3c', skin: '#f4d0b0', hair: '#1c1c24', hat: 'bun' };
const LADY = { id: 'ld', robe: '#a86c7c', robe2: '#8c5464', trim: '#f4e8d8', sash: '#e8c048', skin: '#f4d8c0', hair: '#1c1814', female: true, long: true };
const TADA = { id: 'td', robe: '#5c3c7c', robe2: '#4c2c6c', trim: '#e8dcc8', sash: '#c8a048', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
const MURAI = { id: 'mr', robe: '#5c5448', robe2: '#4c4438', trim: '#d8d0c0', sash: '#2c2c2c', skin: '#e0bc98', hair: '#d8d8d0', hat: 'mage', old: true };
const KUGE = { id: 'kg', robe: '#e8e0c8', robe2: '#c8c0a8', trim: '#8c7c5c', sash: '#5c4c3c', skin: '#f4d8c0', hair: '#1c1c24', hat: 'eboshi' };
const KUGE2 = { id: 'k2', robe: '#7c5c9c', robe2: '#6c4c8c', trim: '#e8e0c8', sash: '#3c2c4c', skin: '#f4d8c0', hair: '#1c1c24', hat: 'eboshi' };
const SOU = { id: 'so', robe: '#2c2830', robe2: '#46404c', trim: '#94703c', sash: '#94703c', skin: '#e4b88c', hair: '#c8a888' };
const IEYASU = { id: 'iy', robe: '#4c6c4c', robe2: '#3c5c3c', trim: '#e8e0c8', sash: '#2c2c24', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- faces (48x48) ---- */
// one builder for the period faces. o: skin, hair, kimono, under, pate (shaved crown + topknot), forelock (a youth), jingasa, old, brows 'sharp'|'soft', mous, beard, thin, eyes 'open'|'narrow'|'shut'|'wide', grim
function samFace(o) { return SPR('sf' + o.id + (o.blink || 0) + (o.eyes || '') + (o.grim ? 'g' : '') + (o.fire ? 'f' : ''), 48, 48, c => {
  const sk = o.skin || '#f0c8a0', sk2 = shadeCol(sk, 0.8), hr = o.hair || '#1c1814', ol = '#2c1c14';
  PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.kimono || '#3c3c48'); PF(c, [17, 37, 24, 47, 31, 37], o.under || '#f4f0e8'); L(c, 17, 37, 24, 47, shadeCol(o.kimono || '#3c3c48', 0.7)); L(c, 31, 37, 24, 47, shadeCol(o.kimono || '#3c3c48', 0.7));
  if (o.crest) { bellflower(c, 9, 43, 3, o.crest); bellflower(c, 39, 43, 3, o.crest); }
  R(c, 20, 30, 8, 8, sk2); const fw = o.thin ? 9.5 : 10.5; E(c, 24, 22, fw + 0.5, 12.5, sk2); E(c, 23.5, 21.5, fw, 12, sk);
  if (o.pate) { E(c, 24, 11, 8.5, 5, shadeCol(sk, 0.9)); E(c, 24, 10, 6, 2.5, shadeCol(sk, 0.97)); R(c, 13, 12, 4, 11, hr); R(c, 31, 12, 4, 11, hr); R(c, 21, 3, 6, 5, hr); R(c, 20, 6, 8, 2, shadeCol(hr, 1.6)); } // 月代と髷
  else if (o.forelock) { E(c, 24, 12, 12.5, 7, hr); R(c, 12, 11, 6, 13, hr); R(c, 30, 11, 6, 12, hr); for (let k = 0; k < 5; k++) R(c, 15 + k * 4, 14, 3, 3 + (k % 2), hr); R(c, 21, 2, 6, 4, hr); R(c, 22, 1, 4, 1, '#c83c3c'); } // 前髪の若衆
  if (o.old) { R(c, 13, 14, 4, 9, '#d8d8d0'); R(c, 31, 14, 4, 9, '#d8d8d0'); }
  if (o.jingasa) { PF(c, [0, 15, 24, 3, 48, 15, 24, 12], '#2c2c30'); L(c, 0, 15, 48, 15, '#5c5c64'); L(c, 24, 4, 24, 12, '#4c4c54'); }
  E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
  const g = o.grim ? 1 : 0;
  if (o.brows === 'sharp') { L(c, 15, 16 - g, 21, 17 + g, hr); L(c, 15, 15 - g, 20, 16 + g, hr); L(c, 27, 17 + g, 33, 16 - g, hr); L(c, 28, 16 + g, 33, 15 - g, hr); }
  else { L(c, 16, 16, 21, 16, o.old ? '#d8d8d0' : hr); L(c, 27, 16, 32, 16, o.old ? '#d8d8d0' : hr); }
  const ey = o.eyes || 'open';
  for (const x0 of [16, 27]) {
    if (o.blink === 2 || ey === 'shut') { L(c, x0, 20, x0 + 5, 20, ol); continue; }
    if (ey === 'narrow') { R(c, x0, 19, 5, 2, '#f4f0ec'); R(c, x0 + 2, 19, 2, 2, ol); L(c, x0, 18, x0 + 5, 18, ol); continue; }
    R(c, x0, 19, 5, ey === 'wide' ? 4 : 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, ol); L(c, x0, 18, x0 + 5, 18, ol);
  }
  if (o.old) { L(c, 15, 23, 18, 24, sk2); L(c, 33, 23, 30, 24, sk2); }
  L(c, 24, 21, 23, 25, sk2); P(c, 22, 25, sk2);
  if (o.mous) { L(c, 18, 28, 22, 27, hr); L(c, 26, 27, 30, 28, hr); }
  if (o.beard) { R(c, 22, 31, 4, 3, hr); }
  R(c, 21, 29, 6, 1, o.grim ? '#6c3c34' : '#8c4c3c');
  if (o.fire) { c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.22; R(c, 0, 0, 48, 48, '#f88830'); c.restore(); }
}); }
const nobuFace = (o = {}) => samFace({ id: 'nb', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#ece8dc', under: '#c8c4b8', pate: true, brows: 'sharp', mous: true, beard: true, thin: true, eyes: o.eyes || 'narrow', grim: o.grim, blink: o.blink, fire: o.fire });
const ranFace = (o = {}) => samFace({ id: 'rm', skin: '#f4d0b0', hair: '#1c1c24', kimono: '#b83c4c', under: '#f4e8d8', forelock: true, eyes: o.eyes || 'open', blink: o.blink, fire: o.fire });
const mitsuFace = (o = {}) => samFace({ id: 'mh', skin: '#e8c098', hair: '#2c2824', kimono: '#3c4c6c', under: '#d8d4c8', pate: true, brows: 'soft', eyes: o.eyes || 'open', crest: '#e8ecf8', blink: o.blink, grim: o.grim });
const honjoFace = (o = {}) => samFace({ id: 'hj', skin: '#d8b088', hair: '#1c1c24', kimono: '#3c3c44', under: '#5c6c8c', jingasa: true, brows: 'soft', beard: true, eyes: o.eyes || 'open', blink: o.blink });
const muraiFace = (o = {}) => samFace({ id: 'mr', skin: '#e0bc98', hair: '#d8d8d0', kimono: '#5c5448', under: '#e8e0d0', pate: true, old: true, brows: 'soft', eyes: o.eyes || 'open', blink: o.blink });
const PORTRAITS = {
  nobunaga: p => withMouth('pmnb', nobuFace({ blink: p.blink, grim: p.id === 'N2' || p.id === 'N4', fire: p.id === 'N5' }), p, 23, 29),
  ranmaru: p => withMouth('pmrm', ranFace({ blink: p.blink }), p, 23, 29),
  mitsuhide: p => withMouth('pmmh', mitsuFace({ blink: p.blink, eyes: 'narrow' }), p, 23, 29),
  honjo: p => withMouth('pmhj', honjoFace({ blink: p.blink }), p, 23, 29),
  murai: p => withMouth('pmmr', muraiFace({ blink: p.blink }), p, 23, 29),
};
