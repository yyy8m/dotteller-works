/* ================= 歴史 特別回 光秀転生: helpers, maps, charts, cast (helpers shared with 歴史 #001〜#005) =================
   The faces of Mitsuhide and Nobunaga are the same builders as 歴史 #001 本能寺の変 (Muse 連絡78: the same face, hair, clothes and age everywhere).
   Every label and number is DotGothic16 at 16 px (連絡75 / 連絡78) and kept inside y 44–150 so neither the window nor the frame edge cuts it. */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
const since = (S, t, id, k = 0, d = 0.4) => eOut(sg(t, at(S, id, k) - 0.3, at(S, id, k) - 0.3 + d));
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { y = Math.max(y, 44); x = Math.max(x, 8); const s = textSpr(txt, 16, col); x = Math.min(x, 312 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y = 46, col = '#f8e8b0') => plate(c, 40, y, txt, col);
const capR = (c, txt, y = 46, col = '#f8e8b0') => plate(c, 312 - textSpr(txt, 16, col).width, y, txt, col);
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function bgF(c, col) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, c2); return cv; }), 0, 0); }
// a label on maps and charts: 16 px (never 12 px), dark box, kept inside the frame
function mtag(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const s = textSpr(txt, 16, col); x = clamp(Math.round(x), 6, 314 - s.width); R(c, x - 3, y - 2, s.width + 6, 20, bg); TX(c, txt, x, y, col, 16, null); }
// big text drawn at 2x (32 px look) from the 16 px glyphs (DotGothic16 stays crisp at whole multiples)
function big(c, txt, x, y, col, k = 1, sc = 2) { if (k <= 0) return; const s = textSpr(txt, 16, col); c.save(); c.globalAlpha = Math.min(1, k); c.translate(Math.round(x), Math.round(y)); c.scale(sc, sc); c.drawImage(s, -Math.round(s.width / 2), 0); c.restore(); }
function bigO(c, txt, x, y, col, k = 1, sc = 2) { if (k <= 0) return; const s = textSpr(txt, 16, '#000000'); c.save(); c.globalAlpha = Math.min(1, k); c.translate(Math.round(x), Math.round(y)); c.scale(sc, sc); for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) c.drawImage(s, -Math.round(s.width / 2) + dx / sc * 2, dy / sc * 2); c.restore(); big(c, txt, x, y, col, k, sc); }
// a number that counts up from 0 to v between t0 and t1 (decimals kept)
function countTo(v, t, t0, t1, dec = 1) { const k = eOut(sg(t, t0, t1)); return (v * k).toFixed(dec); }
function scroll(c, x, y, cols, o = {}) { const w = 22 * cols.length + 16, h = o.h || 116; R(c, x - w / 2 - 2, y - 4, w + 4, 6, '#6c4c2c'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); R(c, x - w / 2, y, w, 3, '#d8c8a4'); R(c, x - w / 2 - 2, y + h, w + 4, 6, '#6c4c2c'); cols.forEach((col, i) => { const cx = x + w / 2 - 19 - i * 22; [...col].forEach((ch, k) => { if (k * 16 + 8 < h - 8) TX(c, ch, cx, y + 6 + k * 16, o.ink || '#2c2018', 16, null); }); }); }

/* ---- places (from 歴史 #001) ---- */
function nightKyoto(c, t, o = {}) {
  if (o.dawn) VG(c, 0, 0, W, 120, ['#1c2440', '#5c5070', '#c8907c']); else nightSky(c, t, 120);
  PF(c, [0, 86, 60, 64, 130, 80, 200, 58, 270, 74, 320, 66, 320, 110, 0, 110], o.dawn ? '#2c3040' : '#10141c');
}
function honnoji(c, t, o = {}) {
  nightKyoto(c, t, o);
  for (let i = 0; i < 12; i++) { const x = i * 30 - 6 + (i % 3) * 4, r = 14 + (i * 7 % 8); E(c, x, 96 - (i % 2) * 6, r, 18, i % 2 ? '#0c160e' : '#101c12'); }
  for (let i = 0; i < 8; i++) L(c, 262 + i * 6, 100, 264 + i * 6, 60 + (i % 3) * 6, '#142414', 2);
  PF(c, [70, 76, 160, 46, 250, 76], '#24242c'); R(c, 66, 74, 188, 4, '#14141a'); R(c, 88, 78, 144, 26, '#3c2a1c'); for (let i = 0; i < 7; i++) R(c, 92 + i * 22, 78, 3, 26, '#24180e');
  if (o.fire) { const k = o.fire; for (let i = 0; i < 16 * k; i++) flame(c, 84 + (i * 37 % 152), 78 - hash(i) * 22 * k, 1 + hash(i * 3) * 1.6 * k, t, i); glow(c, 160, 70, 130 * k, 60 * k, '#f86830', 0.35 * k); embers(c, t, 30 * k, 3, [70, 10, 180, 90], ['#f8e070', '#f89830', '#c83c1c']); }
  R(c, 0, 102, W, 6, '#2c2c34'); R(c, 0, 106, W, 22, '#c8bca0'); R(c, 0, 106, W, 2, '#a89c80'); R(c, 0, 126, W, 2, '#7c7464'); for (let i = 0; i < 9; i++) R(c, i * 40 + 6, 108, 2, 18, '#a89c84');
  PF(c, [132, 96, 160, 84, 188, 96], '#1c1c24'); R(c, 138, 96, 44, 32, '#4c3424'); R(c, 144, 100, 32, 28, o.gateOpen ? '#0c0806' : '#3c2818'); if (!o.gateOpen) L(c, 160, 100, 160, 128, '#24180e');
  R(c, 0, 128, W, 14, '#101c28'); for (let i = 0; i < 6; i++) R(c, ((i * 61 + t * 8) % 340) - 10, 132 + (i % 3) * 3, 18, 1, '#2c3c4c');
  R(c, 0, 142, W, 48, '#24201a');
  if (o.troops) { for (let i = 0; i < 11; i++) { const x = 14 + i * 29 + (i % 2) * 6, y = 160 + (i % 2) * 6; robe(c, ASHI, x, y, { s: 0.62, arm: 'staff', f: Math.floor(t * 2 + i) % 4 }); torch(c, x + 6, y - 36, t, i); } }
  if (o.fire) { c.save(); c.globalAlpha = 0.15 * o.fire; R(c, 0, 0, W, H, '#f86830'); c.restore(); }
}
function torch(c, x, y, t, i) { L(c, x, y, x, y + 12, '#5c3c24'); const f = Math.sin(t * 11 + i * 2) > 0; E(c, x, y - 2, 2, f ? 3 : 2.5, '#f8a030'); E(c, x, y - 1, 1, 1.5, '#fff0b0'); glow(c, x, y, 12, 12, '#f8a040', 0.25); }
function hall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, o.day ? '#6c5438' : '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = 8 + i * 52; R(c, x, 14, 46, 96, o.day ? '#e8dcc0' : '#b8a888'); for (let k = 1; k < 4; k++) R(c, x, 14 + k * 24, 46, 1, '#8c7c64'); R(c, x + 22, 14, 2, 96, '#8c7c64'); }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, 76, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, 76, '#6c6444'); R(c, 0, 150, W, 1, '#6c6444');
  if (o.lamp !== false) { R(c, 286, 92, 4, 24, '#3c2c1c'); R(c, 280, 80, 16, 14, '#f4e0a8'); glow(c, 288, 88, 50, 40, '#f8d888', 0.25); }
}
function column(c, t, o = {}) {
  const n = o.n || 9, y = o.y || 150, v = o.v == null ? 14 : o.v, s = o.s || 0.8, dir = o.left ? -1 : 1;
  for (let i = 0; i < n; i++) { let x = ((i * 38 + t * v) % (n * 38)) - 30; if (dir < 0) x = W - x; robe(c, i % 3 === 1 ? SAMU : ASHI, x, y + (i % 2) * 3, { s, arm: 'staff', f: Math.floor(t * 4 + i) % 4, flip: dir < 0 }); if (i % 3 === 0) nobori(c, x + 4 * dir, y - 58 * s, t, i, o.col); }
}
function nobori(c, x, y, t, i = 0, col = '#5c7cc8') { L(c, x, y, x, y + 44, '#3c2c1c'); const w = Math.sin(t * 3 + i) * 1.5; PF(c, [x + 1, y + 2, x + 12 + w, y + 2, x + 12 + w * 0.5, y + 30, x + 1, y + 30], col); bellflower(c, x + 6.5, y + 12, 3.2, '#f4f0e8'); }
function bellflower(c, x, y, r, col) { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; E(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.45, r * 0.45, col); } }
// the paulownia (Hashiba): three upright stems of flowers over three leaves
function kiri(c, x, y, r, col) { for (let k = -1; k <= 1; k++) { R(c, x + k * r * 0.7 - 0.5, y - r * (k ? 0.9 : 1.2), 1.5, r * (k ? 0.8 : 1.1), col); for (let j = 0; j < 3; j++) P(c, x + k * r * 0.7 + (j % 2 ? 1 : -1), y - r * (k ? 0.9 : 1.2) + j * 1.5, col); } PF(c, [x - r, y, x, y - r * 0.3, x + r, y, x, y + r * 0.6], col); }
function castle(c, t, o = {}) {
  VG(c, 0, 0, W, 130, o.dusk ? ['#2c3450', '#8c6c7c', '#e8a87c'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  if (o.hill) PF(c, [0, 130, 90, 80, 230, 80, 320, 130], '#3c5c3c');
  const y0 = o.hill ? 84 : 100, sc = o.small ? 0.8 : 1; PF(c, [110, y0 + 30, 120, y0, 200, y0, 210, y0 + 30], '#8c8478'); for (let i = 0; i < 5; i++) L(c, 112 + i * 2, y0 + 30 - i * 6, 208 - i * 2, y0 + 30 - i * 6, '#6c6458');
  R(c, 126, y0 - 30, 68, 30, '#f0ece4'); PF(c, [116, y0 - 28, 160, y0 - 46, 204, y0 - 28], '#2c3c44'); if (!o.low) { R(c, 138, y0 - 62, 44, 18, '#f0ece4'); PF(c, [130, y0 - 60, 160, y0 - 76, 190, y0 - 60], '#2c3c44'); } for (let i = 0; i < 4; i++) R(c, 134 + i * 16, y0 - 22, 6, 6, '#2c2c34');
  if (o.lake) { R(c, 0, 130, W, 60, '#4c7c9c'); for (let i = 0; i < 8; i++) R(c, ((i * 53 + t * 8) % 360) - 20, 138 + (i % 4) * 10, 26, 1, '#8cb4cc'); } else R(c, 0, 130, W, 60, o.ground || '#4c5c3c');
}

/* ---- the map of the west (Bitchū → Kyoto) ----
   points in game px; labels 16 px. o.labels: which places to name; o.route 0..1 (Hideyoshi's return, the red arrow); o.stop: the arrow halts at Himeji
   o.envoy 0..1 (Mitsuhide's envoy, blue dotted arrow to the Mōri); o.ring: [[x, y, col]] pulsing rings */
const WP = { mori: [16, 92], takamatsu: [48, 100], himeji: [116, 104], amagasaki: [180, 112], yamazaki: [200, 98], kyoto: [216, 86], sakamoto: [236, 80], azuchi: [262, 70], yamato: [218, 126], tango: [168, 54], settsu: [182, 120], kitano: [274, 48], mikawa: [304, 100] };
const ROUTE_H = [[48, 100], [80, 104], [116, 104], [150, 110], [180, 112], [200, 98]];
const WP_NAME = { mori: '毛利', takamatsu: '備中高松', himeji: '姫路', amagasaki: '尼崎', yamazaki: '山崎', kyoto: '京都', sakamoto: '坂本', azuchi: '安土', yamato: '大和', tango: '丹後', settsu: '摂津' };
function westMap(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#14202c', '#1c2c3c', '#14202c']); for (let i = 0; i < 9; i++) R(c, ((i * 53 + t * 4) % 360) - 20, 20 + i * 18, 24, 1, '#24384c');
  const land = '#c8b890', land2 = '#a89870', hill = '#b4a47c';
  PF(c, [0, 40, 60, 36, 120, 34, 170, 36, 220, 30, 270, 22, 320, 18, 320, 120, 300, 134, 270, 150, 250, 170, 230, 160, 214, 140, 196, 134, 186, 124, 172, 118, 150, 116, 120, 112, 90, 110, 60, 108, 30, 106, 0, 104], land); // western Honshu, Kinki and the Kii peninsula
  PF(c, [40, 140, 90, 132, 140, 134, 160, 142, 150, 160, 100, 166, 56, 162], land); // Shikoku
  PF(c, [190, 150, 204, 140, 210, 156, 198, 162], land); // Awaji (simplified)
  for (let i = 0; i < 9; i++) { const x = 20 + i * 34, y = 60 + (i % 3) * 8; PF(c, [x - 10, y + 10, x, y - 4, x + 10, y + 10], hill); }
  E(c, 252, 72, 7, 16, '#5c84a8'); E(c, 252, 72, 5, 13, '#6c94b8'); // Lake Biwa
  L(c, 0, 104, 320, 104, DA('#000000', 0)); PL(c, [196, 134, 200, 112, 206, 98, 216, 86], '#7c9cbc', 1); // the Yodo river
  if (o.kinki) { c.save(); c.globalAlpha = 0.35 + 0.12 * Math.sin(t * 3); E(c, 214, 96, 40, 26, o.kinki); c.restore(); }
  for (const [x, y, col] of (o.ring || [])) { const u = fr(t * 0.8); c.save(); c.globalAlpha = 0.7 * (1 - u); E(c, x, y, 4 + u * 12, 3 + u * 9, col); c.restore(); }
  if (o.route != null) arrowPath(c, ROUTE_H, o.stop ? Math.min(o.route, 0.42) : o.route, '#c81818', 3);
  if (o.envoy != null) dotPath(c, [WP.kyoto, [170, 90], [110, 88], [60, 86], WP.mori], o.envoy, '#3c5cc8');
  for (const k of (o.dots || Object.keys(WP_NAME))) { const [x, y] = WP[k]; E(c, x, y, 3, 3, k === 'yamazaki' ? '#c81818' : '#2c2018'); E(c, x, y, 1.5, 1.5, '#f4ecd8'); }
  for (const [k, dx, dy, col, bg] of (o.labels || [])) { const [x, y] = WP[k]; mtag(c, x + dx, Math.max(46, y + dy), WP_NAME[k] || k, col || '#f4ecd8', bg || '#3c2c1c'); }
}
// a path drawn up to k (0..1) with an arrow head; pts [[x,y],...]
function pathAt(pts, k) { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let rem = clamp(k, 0, 1) * tot, i = 0; const out = [pts[0]]; while (i < seg.length && rem > seg[i]) { rem -= seg[i]; i++; out.push(pts[i]); } if (i < seg.length) { const a = pts[i], b = pts[i + 1], u = rem / seg[i]; out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); } return out; }
function arrowPath(c, pts, k, col, w = 2) { if (k <= 0) return; const p = pathAt(pts, k); for (let i = 1; i < p.length; i++) L(c, p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], col, w); const [x1, y1] = p[p.length - 1], [x0, y0] = p[p.length - 2] || p[0], a = Math.atan2(y1 - y0, x1 - x0); PF(c, [x1 + Math.cos(a) * 5, y1 + Math.sin(a) * 5, x1 + Math.cos(a + 2.4) * 6, y1 + Math.sin(a + 2.4) * 6, x1 + Math.cos(a - 2.4) * 6, y1 + Math.sin(a - 2.4) * 6], col); }
function dotPath(c, pts, k, col) { if (k <= 0) return; const p = pathAt(pts, k); for (let i = 1; i < p.length; i++) { const n = Math.ceil(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) / 4); for (let j = 0; j < n; j += 2) R(c, lerp(p[i - 1][0], p[i][0], j / n) - 1, lerp(p[i - 1][1], p[i][1], j / n) - 1, 2, 2, col); } const [x, y] = p[p.length - 1]; E(c, x, y, 3, 3, col); }

/* ---- charts ---- */
// a counter box: label over a big number (2x) — e.g. 「距離」 230km
function counterBox(c, x, y, label, val, unit, col = '#f8e8b0') { R(c, x - 2, y - 2, 104, 52, '#000000'); R(c, x, y, 100, 48, '#1c140c'); TX(c, label, x + 6, y + 4, '#c8b890', 16, null); const s = textSpr(val, 16, col); c.save(); c.translate(x + 6, y + 22); c.scale(1.5, 1.5); c.drawImage(s, 0, 0); c.restore(); TX(c, unit, x + 10 + s.width * 1.5, y + 28, col, 16, null); }
// a horizontal bar with a range (lo..hi of max), a label on the left and the value text on the right
function rangeBar(c, x, y, w, lo, hi, max, k, label, txt, col) { R(c, x, y, w, 16, '#2c2418'); const a = w * lo / max * k, b = w * hi / max * k; R(c, x, y, a, 16, col); c.save(); c.globalAlpha = 0.45; R(c, x + a, y, Math.max(0, b - a), 16, col); c.restore(); for (let i = 0; i < Math.max(0, b - a); i += 4) R(c, x + a + i, y + 7, 2, 2, '#f4ecd8'); if (label) mtag(c, x, y - 22, label, '#f4ecd8', '#000000'); if (txt && k > 0.95) mtag(c, x + Math.min(w - 60, b + 6), y - 1, txt, col === '#c81818' ? '#f8c8c8' : '#f4ecd8', '#000000'); }
// a gauge for a percentage: dark track, filled part, the number at 2x beside it
function pctBar(c, x, y, w, v, k, label, col) { R(c, x - 1, y - 1, w + 2, 18, '#000000'); R(c, x, y, w, 16, '#2c2418'); R(c, x, y, w * v / 100 * k, 16, col); for (let i = 1; i < 10; i++) R(c, x + w * i / 10, y, 1, 16, DA('#000000', 0.35)); mtag(c, x, y - 22, label, '#f4ecd8', '#000000'); }
// an option card: 「選択肢3/5」 tab and the option's name at 2x
const OPT = [null, '本能寺をやらない', '史実通り', '1年かけて味方を作る', '秀吉の帰還を遅らせる', '全部入り'];
function optionCard(c, t, n, k = 1) {
  bgF(c, '#14100c'); glow(c, 160, 96, 150, 70, n === 5 ? '#f8b040' : '#c8a060', 0.10);
  for (let i = 1; i <= 5; i++) { const x = 60 + (i - 1) * 50, on = i === n, done = i < n; R(c, x, 52, 40, 8, on ? '#e8b040' : done ? '#8c7c5c' : '#3c342c'); }
  const e = eOut(clamp(k, 0, 1)); c.save(); c.globalAlpha = e; R(c, 34, 72 + (1 - e) * 10, 252, 70, '#e8dcc0'); R(c, 34, 72 + (1 - e) * 10, 252, 20, '#8c2c1c'); R(c, 38, 96 + (1 - e) * 10, 244, 42, '#f4ecd8');
  TX(c, '選択肢 ' + n + '/5', 44, 74 + (1 - e) * 10, '#f4ecd8', 16, null); c.restore();
  big(c, OPT[n], 160, 102 + (1 - e) * 10, '#2c2018', e, OPT[n].length > 7 ? 1.5 : 2);
}
// a result card: two gauges (天下への道 成功率 / 1年後の生存率) counting up
function resultCard(c, t, k1, k2, win, live, o = {}) {
  bgF(c, '#10141c'); R(c, 20, 48, 280, 100, '#0c0c10'); R(c, 20, 48, 280, 2, '#5c4c3c'); R(c, 20, 146, 280, 2, '#5c4c3c');
  const rows = o.liveFirst ? [['1年後の生存率', live, k2, '#5cb888'], ['天下への道　成功率', win, k1, '#e8b040']] : [['天下への道　成功率', win, k1, '#e8b040'], ['1年後の生存率', live, k2, '#5cb888']];
  rows.forEach(([lb, v, k, col], i) => { const y = 78 + i * 42; if (k <= 0) return; pctBar(c, 34, y, 150, v, eOut(k), lb, col); const s = (v * eOut(k)).toFixed(1) + '%'; big(c, s, 248, y - 8, col, 1, 2); });
}
// 1万 trials: a 100 x 100 grid of dots filling in, success dots in gold
function trialGrid(c, t, x, y, k, rate, seed = 1) {
  R(c, x - 3, y - 3, 106, 106, '#000000'); R(c, x - 2, y - 2, 104, 104, '#2c2418');
  const n = Math.floor(10000 * clamp(k, 0, 1)), [cv, g] = cached('tg' + seed, () => { const [cv, g] = mk(100, 100); return [cv, g]; });
  const done = cv._n || 0; if (n < done) { g.clearRect(0, 0, 100, 100); cv._n = 0; }
  for (let i = cv._n || 0; i < n; i++) { const px = i % 100, py = (i / 100) | 0; g.fillStyle = hash(i * 7 + seed * 13) < rate ? '#e8b040' : '#4c443c'; g.fillRect(px, py, 1, 1); }
  cv._n = n; c.drawImage(cv, x, y);
}
// a five-icon row: the n that fail are dark (5回に4回は負ける)
function iconRow(c, x, y, n, bad, k, col = '#e8b040') { for (let i = 0; i < n; i++) { const e = eOut(sg(k * n, i, i + 1)); if (e <= 0) continue; const ok = i >= bad, cx = x + i * 34; c.save(); c.globalAlpha = e; E(c, cx, y, 12, 12, '#000000'); E(c, cx, y, 11, 11, ok ? col : '#3c3430'); if (ok) bellflower(c, cx, y, 7, '#fff4d0'); else { L(c, cx - 6, y - 6, cx + 6, y + 6, '#8c2c1c', 2); L(c, cx + 6, y - 6, cx - 6, y + 6, '#8c2c1c', 2); } c.restore(); } }
// a letter folded: vertical lines of text
function letter(c, x, y, cols, o = {}) { scroll(c, x, y, cols, { h: o.h || 100, paper: o.paper }); }
// sand-glass: k 0..1 of the sand gone
function hourglass(c, x, y, k) { R(c, x - 18, y - 32, 36, 4, '#5c3c24'); R(c, x - 18, y + 28, 36, 4, '#5c3c24'); L(c, x - 16, y - 28, x + 16, y + 28, '#a8b8c8', 1); L(c, x + 16, y - 28, x - 16, y + 28, '#a8b8c8', 1); L(c, x - 16, y - 28, x - 16, y - 26, '#a8b8c8'); const top = 1 - k; if (top > 0) PF(c, [x - 14 * top, y - 26 + 24 * (1 - top), x + 14 * top, y - 26 + 24 * (1 - top), x, y - 2], '#e8c870'); if (k > 0) PF(c, [x - 14 * k, y + 27, x + 14 * k, y + 27, x, y + 27 - 22 * k], '#e8c870'); if (k < 1) R(c, x, y - 2, 1, 28, '#e8c870'); }
// the four seasons as a strip behind a scene: 0 spring, 1 summer, 2 autumn, 3 winter
function seasonSky(c, t, s) { const sk = [['#a8c8e8', '#f4d8e0'], ['#5ca0e0', '#c8e4f8'], ['#c87c4c', '#f4c890'], ['#8c9cb0', '#e8ecf0']][s % 4]; VG(c, 0, 0, W, 140, sk); R(c, 0, 120, W, 70, ['#7ca05c', '#4c8c3c', '#a8783c', '#e8ecf0'][s % 4]); const col = ['#f8c8d8', null, '#e8783c', '#ffffff'][s % 4]; if (col) for (let i = 0; i < 24; i++) { const u = fr(t * 0.2 + i / 24); R(c, (i * 47 + Math.sin(t + i) * 10) % W, u * 150, 2, 2, col); } }

/* ---- cast ---- */
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
const NOBU = { id: 'nb', robe: '#ece8dc', robe2: '#d4d0c4', trim: '#a8a49c', sash: '#3c3c48', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
const MITSU = { id: 'mh', robe: '#3c4c6c', robe2: '#2c3c5c', trim: '#d8d4c8', sash: '#1c1c24', skin: '#e8c098', hair: '#2c2824', hat: 'mage' };
const MITSU_A = { id: 'ma', robe: '#2c3c5c', robe2: '#1c2c4c', trim: '#6c8cc8', sash: '#1c1c24', skin: '#e8c098', hair: '#2c2824', hat: 'kabuto', hatCol: '#24242c', armor: '#6c8cc8' };
const HIDE = { id: 'hy', robe: '#a8842c', robe2: '#8c6c1c', trim: '#f4e8c0', sash: '#5c2c1c', skin: '#e8c098', hair: '#2c2420', hat: 'mage' };
const HIDE_A = { id: 'hya', robe: '#8c6c1c', robe2: '#6c5414', trim: '#f4d870', sash: '#3c2414', skin: '#e8c098', hair: '#2c2420', hat: 'kabuto', hatCol: '#3c2c14', armor: '#c8a040' };
const SAMU = { id: 'sm', robe: '#2c3448', robe2: '#1c2438', trim: '#5c7cc8', sash: '#1c1c24', skin: '#e0b890', hair: '#1c1c24', hat: 'kabuto', hatCol: '#2c2c34', armor: '#5c7cc8' };
const ASHI = { id: 'as', robe: '#3c3c44', robe2: '#2c2c34', trim: '#5c6c8c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#4c5c7c' };
const HASHI = { id: 'hs', robe: '#5c4c24', robe2: '#4c3c1c', trim: '#c8a848', sash: '#2c1c14', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#a8842c' };
const HOSO = { id: 'ho', robe: '#4c4c54', robe2: '#3c3c44', trim: '#d8d4c8', sash: '#1c1c24', skin: '#e8c4a0', hair: '#e8c4a0', hat: 'none' }; // shaved for mourning
const TSUTSUI = { id: 'tj', robe: '#5c3c5c', robe2: '#4c2c4c', trim: '#e0d4c8', sash: '#1c1c24', skin: '#e4c098', hair: '#e4c098', hat: 'none' }; // Junkei: a shaved head (his priestly name)
const MAN = { id: 'mo', top: 'jacket', coat: '#3c4048', shirt: '#e8e8e4', tie: '#5c6c8c', pants: '#2c3038', shoes: '#1c1814', skin: '#e8c4a0', hair: '#1c1c20', hairStyle: 'short' }; // the modern man before he wakes

/* ---- faces (48x48): samFace is the 歴史 #001 builder ---- */
function samFace(o) { return SPR('sf' + o.id + (o.blink || 0) + (o.eyes || '') + (o.grim ? 'g' : '') + (o.fire ? 'f' : ''), 48, 48, c => {
  const sk = o.skin || '#f0c8a0', sk2 = shadeCol(sk, 0.8), hr = o.hair || '#1c1814', ol = '#2c1c14';
  PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.kimono || '#3c3c48'); PF(c, [17, 37, 24, 47, 31, 37], o.under || '#f4f0e8'); L(c, 17, 37, 24, 47, shadeCol(o.kimono || '#3c3c48', 0.7)); L(c, 31, 37, 24, 47, shadeCol(o.kimono || '#3c3c48', 0.7));
  if (o.crest) { bellflower(c, 9, 43, 3, o.crest); bellflower(c, 39, 43, 3, o.crest); }
  if (o.kiri) { kiri(c, 9, 44, 3, o.kiri); kiri(c, 39, 44, 3, o.kiri); }
  if (o.ears) { E(c, 12, 22, 3, 4.5, sk2); E(c, 36, 22, 3, 4.5, sk2); E(c, 12, 22, 1.5, 3, shadeCol(sk, 0.7)); E(c, 36, 22, 1.5, 3, shadeCol(sk, 0.7)); }
  R(c, 20, 30, 8, 8, sk2); const fw = o.thin ? 9.5 : 10.5; E(c, 24, 22, fw + 0.5, 12.5, sk2); E(c, 23.5, 21.5, fw, 12, sk);
  if (o.pate) { E(c, 24, 11, 8.5, 5, shadeCol(sk, 0.9)); E(c, 24, 10, 6, 2.5, shadeCol(sk, 0.97)); R(c, 13, 12, 4, 11, hr); R(c, 31, 12, 4, 11, hr); R(c, 21, 3, 6, 5, hr); R(c, 20, 6, 8, 2, shadeCol(hr, 1.6)); }
  else if (o.bald) { E(c, 24, 13, 11, 8, shadeCol(sk, 0.95)); E(c, 22, 10, 5, 2.5, shadeCol(sk, 1.08)); }
  if (o.jingasa) { PF(c, [0, 15, 24, 3, 48, 15, 24, 12], '#2c2c30'); L(c, 0, 15, 48, 15, '#5c5c64'); L(c, 24, 4, 24, 12, '#4c4c54'); }
  E(c, 13, 22, 2, 3, sk2); E(c, 35, 22, 2, 3, sk2);
  const g = o.grim ? 1 : 0;
  if (o.brows === 'sharp') { L(c, 15, 16 - g, 21, 17 + g, hr); L(c, 15, 15 - g, 20, 16 + g, hr); L(c, 27, 17 + g, 33, 16 - g, hr); L(c, 28, 16 + g, 33, 15 - g, hr); }
  else { L(c, 16, 16, 21, 16, o.browCol || hr); L(c, 27, 16, 32, 16, o.browCol || hr); }
  const ey = o.eyes || 'open';
  for (const x0 of [16, 27]) {
    if (o.blink === 2 || ey === 'shut') { L(c, x0, 20, x0 + 5, 20, ol); continue; }
    if (ey === 'narrow') { R(c, x0, 19, 5, 2, '#f4f0ec'); R(c, x0 + 2, 19, 2, 2, ol); L(c, x0, 18, x0 + 5, 18, ol); continue; }
    R(c, x0, 19, 5, ey === 'wide' ? 4 : 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, ol); L(c, x0, 18, x0 + 5, 18, ol);
  }
  if (o.lines) { L(c, 17, 26, 19, 29, sk2); L(c, 31, 26, 29, 29, sk2); }
  L(c, 24, 21, 23, 25, sk2); P(c, 22, 25, sk2);
  if (o.mous) { L(c, 18, 28, 22, 27, hr); L(c, 26, 27, 30, 28, hr); }
  if (o.thinMous) { L(c, 20, 27, 22, 27, hr); L(c, 26, 27, 28, 27, hr); }
  if (o.beard) { R(c, 22, 31, 4, 3, hr); }
  R(c, 21, 29, 6, 1, o.grim ? '#6c3c34' : '#8c4c3c');
  if (o.fire) { c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.22; R(c, 0, 0, 48, 48, '#f88830'); c.restore(); }
}); }
const nobuFace = (o = {}) => samFace({ id: 'nb', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#ece8dc', under: '#c8c4b8', pate: true, brows: 'sharp', mous: true, beard: true, thin: true, eyes: o.eyes || 'narrow', grim: o.grim, blink: o.blink, fire: o.fire });
const mitsuFace = (o = {}) => samFace({ id: 'mh', skin: '#e8c098', hair: '#2c2824', kimono: '#3c4c6c', under: '#d8d4c8', pate: true, brows: 'soft', eyes: o.eyes || 'open', crest: '#e8ecf8', blink: o.blink, grim: o.grim, fire: o.fire });
// Hashiba Hideyoshi: a thin face, big ears, a sparse moustache, quick wide eyes; the paulownia on the sleeves
const hideFace = (o = {}) => samFace({ id: 'hy', skin: '#e8c098', hair: '#2c2420', kimono: '#a8842c', under: '#f4e8c0', pate: true, thin: true, ears: true, lines: true, thinMous: true, brows: 'soft', eyes: o.eyes || 'wide', kiri: '#f4e8b0', blink: o.blink, grim: o.grim });
// Hosokawa Fujitaka after the shaving (喪に服す): a bald head, grave
const hosoFace = (o = {}) => samFace({ id: 'ho', skin: '#e8c4a0', hair: '#5c5048', kimono: '#4c4c54', under: '#e8e4dc', bald: true, brows: 'soft', browCol: '#5c5048', eyes: o.eyes || 'narrow', blink: o.blink, grim: true });
const tsutsuiFace = (o = {}) => samFace({ id: 'tj', skin: '#e4c098', hair: '#3c3430', kimono: '#5c3c5c', under: '#e0d4c8', bald: true, brows: 'soft', browCol: '#3c3430', eyes: o.eyes || 'open', blink: o.blink });
const PORTRAITS = {};
const MC = (c, t, o = {}) => closeUp(c, t, mitsuFace({ blink: o.eyes === 'shut' ? 0 : blinkOf(t, 6), eyes: o.eyes || 'open', grim: o.grim, fire: o.fire }), { bg: o.bg || ['#0c1020', '#2c3c5c'], glow: o.glow || null, talk: false });
const NC = (c, t, o = {}) => closeUp(c, t, nobuFace({ blink: o.grim ? 0 : blinkOf(t, 5), grim: o.grim, fire: o.fire }), { bg: o.bg || ['#140c08', '#3c2414'], glow: o.fire ? '#f86830' : null, talk: false });
const HC = (c, t, o = {}) => closeUp(c, t, hideFace({ blink: blinkOf(t, 4), grim: o.grim }), { bg: o.bg || ['#1c140c', '#5c4424'], talk: false });
