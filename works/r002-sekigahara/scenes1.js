/* ================= 歴史 #002 関ヶ原の戦い: helpers, maps, charts, cast (helpers shared with 歴史 #001) ================= */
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
function tag(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const z = typeof SHORT !== 'undefined' && SHORT ? 16 : 12; /* vertical builds show the scene small: DotGothic16 at its design size keeps every stroke (Muse 連絡75) */ const s = textSpr(txt, z, col); R(c, x - 2, y - 2, s.width + 4, z + 3, bg); TX(c, txt, x, y, col, z, null); }
// date card: "9月15日" with the era on top and a small sub line
function dateCard(c, t, txt, sub, o = {}) { bgF(c, o.bg || '#1c140c'); R(c, 84, 36, 152, 104, '#e8dcc0'); R(c, 84, 36, 152, 20, '#8c2c1c'); R(c, 88, 60, 144, 76, '#f4ecd8'); const se = textSpr(o.era || '慶長5年', 12, '#f4ecd8'); c.drawImage(se, 160 - se.width / 2, 39); const s = textSpr(txt, 16, '#2c2018'); c.save(); c.translate(160, 92); c.scale(2, 2); c.drawImage(s, -s.width / 2, -9); c.restore(); if (sub) { const s2 = textSpr(sub, 12, '#6c4c2c'); c.drawImage(s2, 160 - s2.width / 2, 116); } }
// hanging paper with vertical text (a poem, a letter)
function scroll(c, x, y, cols, o = {}) { const w = 22 * cols.length + 16, h = o.h || 116; R(c, x - w / 2 - 2, y - 4, w + 4, 6, '#6c4c2c'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); R(c, x - w / 2, y, w, 3, '#d8c8a4'); R(c, x - w / 2 - 2, y + h, w + 4, 6, '#6c4c2c'); cols.forEach((col, i) => { const cx = x + w / 2 - 19 - i * 22; [...col].forEach((ch, k) => { if (k * 16 + 8 < h - 8) TX(c, ch, cx, y + 6 + k * 16, o.ink || '#2c2018', 16, null); }); }); }


// a map of Japan (stylized). o.marks: [[x, y, label, col]], o.hl: highlight the Kinki area
const MAP_HONSHU = [36, 122, 70, 110, 108, 104, 138, 100, 158, 94, 176, 80, 194, 72, 212, 60, 224, 44, 234, 26, 248, 18, 262, 26, 258, 50, 252, 70, 244, 86, 230, 98, 212, 106, 194, 114, 176, 118, 158, 120, 138, 122, 108, 126, 78, 130, 50, 134];
function mapJP(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#14202c', '#1c2c3c', '#14202c']); for (let i = 0; i < 8; i++) R(c, ((i * 53 + t * 4) % 360) - 20, 20 + i * 18, 24, 1, '#24384c');
  const land = '#c8b890', land2 = '#a89870';
  PF(c, [14, 132, 36, 128, 44, 142, 36, 160, 22, 162, 12, 148], land); PF(c, [76, 138, 118, 132, 128, 140, 112, 150, 82, 148], land); PF(c, MAP_HONSHU, land); PF(c, [262, 4, 300, 2, 312, 16, 286, 22], land);
  L(c, 36, 122, 50, 134, land2); if (o.hl) { c.save(); c.globalAlpha = 0.45 + 0.15 * Math.sin(t * 3); E(c, 146, 112, 22, 14, '#e8442c'); c.restore(); }
  for (const [x, y, lb, col] of (o.marks || [])) { E(c, x, y, 3, 3, col || '#c81818'); E(c, x, y, 1.5, 1.5, '#f4ecd8'); if (lb) tag(c, x + 5, y - 7, lb, '#f4ecd8', col || '#5c1c14'); }
}

function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }


/* ---- faces (48x48) ---- */
// one builder for the period faces. o: skin, hair, kimono, under, pate (shaved crown + topknot), forelock (a youth), jingasa, old, brows 'sharp'|'soft', mous, beard, thin, eyes 'open'|'narrow'|'shut'|'wide', grim
function samFace(o) { return SPR('sf' + o.id + (o.blink || 0) + (o.eyes || '') + (o.grim ? 'g' : '') + (o.fire ? 'f' : ''), 48, 48, c => {
  const sk = o.skin || '#f0c8a0', sk2 = shadeCol(sk, 0.8), hr = o.hair || '#1c1814', ol = '#2c1c14';
  PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.kimono || '#3c3c48'); PF(c, [17, 37, 24, 47, 31, 37], o.under || '#f4f0e8'); L(c, 17, 37, 24, 47, shadeCol(o.kimono || '#3c3c48', 0.7)); L(c, 31, 37, 24, 47, shadeCol(o.kimono || '#3c3c48', 0.7));
  if (o.crest) { R(c, 7, 41, 5, 5, o.crest); R(c, 37, 41, 5, 5, o.crest); }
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

/* ---- places ---- */
// a war banner (nobori) of one colour with a simple white mark
function hata(c, x, y, t, i = 0, col = '#3c5ca8', s = 1) { L(c, x, y, x, y + 44 * s, '#3c2c1c'); const w = Math.sin(t * 3 + i) * 1.5 * s; PF(c, [x + 1, y + 2, x + 12 * s + w, y + 2, x + 12 * s + w * 0.5, y + 30 * s, x + 1, y + 30 * s], col); R(c, x + 4 * s, y + 8 * s, 4 * s, 4 * s, '#f4f0e8'); }
// low fog drifting across: a 0..1
function fog(c, t, a, y0 = 30, y1 = 140) { if (a <= 0) return; c.save(); for (let i = 0; i < 9; i++) { const x = ((i * 73 + t * (6 + i % 3 * 3)) % 420) - 60, y = y0 + (i * 37 % (y1 - y0)); c.globalAlpha = 0.22 * a; E(c, x, y, 70, 16, '#d8dce0'); } c.globalAlpha = 0.35 * a; R(c, 0, 0, W, H, '#c8ccd0'); c.restore(); }
function rainF(c, t, n = 40) { for (let i = 0; i < n; i++) { const x = (i * 53 + t * 60) % 340 - 10, y = (i * 97 + t * 220) % 200; L(c, x, y, x - 2, y + 6, '#9cacbc'); } }
// the field of Sekigahara seen from the east, early morning: low hills, the Nakasendō, Matsuoyama on the left
function field(c, t, o = {}) {
  VG(c, 0, 0, W, 110, o.noon ? ['#8cacc8', '#b8c8d0', '#d8dcd0'] : ['#5c6c7c', '#8c949c', '#b8b8b0']);
  PF(c, [0, 96, 40, 58, 90, 50, 130, 84, 160, 80, 200, 92, 250, 70, 320, 88, 320, 110, 0, 110], '#4c5c4c'); // the western hills
  PF(c, [0, 110, 30, 66, 60, 54, 96, 72, 120, 110], '#3c4c3c'); tag(c, 70, 76, '松尾山', '#f4ecd8', '#3c2c1c'); // Matsuoyama
  R(c, 0, 108, W, 82, '#6c7c4c'); for (let i = 0; i < 12; i++) R(c, ((i * 41) % 330), 112 + (i % 4) * 6, 22, 1, '#7c8c5c');
  R(c, 0, 118, W, 5, '#9c8c6c');
}
// the castle on a stone base. o.dusk, o.hill, o.lake, o.name
function castle(c, t, o = {}) {
  VG(c, 0, 0, W, 130, o.dusk ? ['#2c3450', '#8c6c7c', '#e8a87c'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  if (o.hill) PF(c, [0, 130, 90, 80, 230, 80, 320, 130], '#3c5c3c');
  const y0 = o.hill ? 84 : 100; PF(c, [110, y0 + 30, 120, y0, 200, y0, 210, y0 + 30], '#8c8478'); for (let i = 0; i < 5; i++) L(c, 112 + i * 2, y0 + 30 - i * 6, 208 - i * 2, y0 + 30 - i * 6, '#6c6458');
  R(c, 126, y0 - 30, 68, 30, '#f0ece4'); PF(c, [116, y0 - 28, 160, y0 - 46, 204, y0 - 28], '#2c3c44'); R(c, 138, y0 - 62, 44, 18, '#f0ece4'); PF(c, [130, y0 - 60, 160, y0 - 76, 190, y0 - 60], '#2c3c44'); for (let i = 0; i < 4; i++) R(c, 134 + i * 16, y0 - 22, 6, 6, '#2c2c34');
  if (o.lake) { R(c, 0, 130, W, 60, '#4c7c9c'); for (let i = 0; i < 8; i++) R(c, ((i * 53 + t * 8) % 360) - 20, 138 + (i % 4) * 10, 26, 1, '#8cb4cc'); } else R(c, 0, 130, W, 60, '#4c5c3c');
  if (o.name) tag(c, 214, 40, o.name, '#f4ecd8', '#3c2c1c');
}
// a tatami hall (a council, a sickroom). o.day, o.lamp
function hall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, o.day ? '#6c5438' : '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = 8 + i * 52; R(c, x, 14, 46, 96, o.day ? '#e8dcc0' : '#b8a888'); for (let k = 1; k < 4; k++) R(c, x, 14 + k * 24, 46, 1, '#8c7c64'); R(c, x + 22, 14, 2, 96, '#8c7c64'); }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, 76, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, 76, '#6c6444'); R(c, 0, 150, W, 1, '#6c6444');
  if (o.lamp !== false && !o.day) { R(c, 286, 92, 4, 24, '#3c2c1c'); R(c, 280, 80, 16, 14, '#f4e0a8'); glow(c, 288, 88, 50, 40, '#f8d888', 0.25); }
}
// a village at dusk in the hills of Ōmi (Mitsunari's hiding place)
function village(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#2c3450', '#6c5c6c', '#b88c74']); PF(c, [0, 110, 70, 50, 150, 80, 230, 40, 320, 96, 320, 120, 0, 120], '#24302c');
  for (const [x, w] of [[50, 60], [200, 70]]) { PF(c, [x - 8, 92, x + w / 2, 66, x + w + 8, 92], '#5c4c34'); R(c, x, 92, w, 26, '#4c3c2c'); R(c, x + w / 2 - 8, 98, 16, 20, '#140c08'); if (o.lit) { R(c, x + 6, 98, 8, 8, '#f8c870'); glow(c, x + 10, 102, 16, 12, '#f8c870', 0.3); } }
  R(c, 0, 118, W, 72, '#3c3424');
}
// a riverbank at dusk, empty (Rokujō-gawara): reeds, the river, the far bank
function riverbank(c, t) {
  VG(c, 0, 0, W, 100, ['#2c2c44', '#6c5468', '#c88c74']); PF(c, [0, 92, 120, 84, 320, 90, 320, 100, 0, 100], '#2c2830');
  R(c, 0, 98, W, 26, '#3c4c64'); for (let i = 0; i < 8; i++) R(c, ((i * 47 + t * 9) % 360) - 20, 102 + (i % 4) * 5, 26, 1, '#8c9cb4');
  R(c, 0, 124, W, 66, '#5c5444'); for (let i = 0; i < 20; i++) { const x = i * 17 + (i % 3) * 4, s = Math.sin(t * 1.5 + i) * 2; L(c, x, 132, x + s, 112 - (i % 4) * 4, '#3c3c24'); }
}

/* ---- maps ---- */
// Japan: 伏見 / 大坂 / 江戸 / 会津 / 小山 / 関ヶ原 (call with o.marks names → positions)
const JP = { 伏見: [146, 112], 京: [146, 112], 上方: [144, 114], 大坂: [138, 118], 江戸: [216, 104], 会津: [226, 70], 小山: [212, 88], 関ヶ原: [160, 106], 佐和山: [152, 110] };
const jm = (n, col, lb) => [JP[n][0], JP[n][1], lb === undefined ? n : lb, col];
// an arrow along points, drawn up to k (0..1)
function arrowPath(c, pts, k, col = '#c81818', w = 3) { if (k <= 0) return; const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let rem = tot * Math.min(1, k), x = pts[0][0], y = pts[0][1], ang = 0; const out = [x, y]; for (let i = 1; i < pts.length && rem > 0; i++) { const d = seg[i - 1], u = Math.min(1, rem / d); x = lerp(pts[i - 1][0], pts[i][0], u); y = lerp(pts[i - 1][1], pts[i][1], u); ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); out.push(x, y); rem -= d; } PL(c, out, col, w); PF(c, [x + Math.cos(ang) * 6, y + Math.sin(ang) * 6, x + Math.cos(ang + 2.4) * 6, y + Math.sin(ang + 2.4) * 6, x + Math.cos(ang - 2.4) * 6, y + Math.sin(ang - 2.4) * 6], col); }
// the region between Kyoto and Gifu: Lake Biwa, Sawayama, Sekigahara, Ōgaki, Akasaka, Gifu; o.hl: names to mark; o.east k: the eastern army's arrow from the east
const MINO = { 京: [44, 126], 大坂: [16, 132], 佐和山: [118, 96], 関ヶ原: [176, 78], 松尾山: [170, 96], 南宮山: [214, 102], 赤坂: [222, 68], 大垣: [246, 86], 岐阜: [264, 44] };
function minoMap(c, t, o = {}) {
  bgF(c, '#2c2418'); R(c, 8, 30, 304, 118, '#d8c8a0'); R(c, 8, 30, 304, 3, '#b8a880');
  E(c, 74, 86, 26, 40, '#7ca0b8'); E(c, 74, 86, 22, 36, '#8cb0c8'); tag(c, 58, 80, '琵琶湖', '#1c3c5c', '#8cb0c8');
  for (let i = 0; i < 9; i++) PF(c, [130 + i * 14, 72 - (i % 2) * 5, 138 + i * 14, 54 - (i % 3) * 5, 146 + i * 14, 72 - (i % 2) * 5], '#b0a47c');
  PF(c, [160, 104, 170, 90, 180, 104], '#a8986c'); PF(c, [200, 110, 214, 94, 228, 110], '#a8986c');
  PL(c, [16, 132, 44, 126, 96, 118, 118, 96, 150, 84, 176, 78, 222, 68, 246, 86, 304, 84], '#8c5c3c', 2);
  PL(c, [246, 86, 264, 44], '#8c5c3c', 1); TX(c, '→', 292, 76, '#5c3c1c', 12, null); tag(c, 268, 60, '江戸へ', '#2c2018', '#d8c8a0');
  if (o.arrow) arrowPath(c, o.arrow[0], o.arrow[1], o.arrow[2] || '#c81818');
  for (const [n, [x, y]] of Object.entries(MINO)) { const hl = (o.hl || []).includes(n); if (!hl && !(o.all)) continue; const col = (o.cols || {})[n] || '#5c1c14'; E(c, x, y, 3.5, 3.5, col); E(c, x, y, 1.5, 1.5, '#f4ecd8'); tag(c, x + 5, y - 7, n, '#f4ecd8', col); }
  if (o.night) { c.save(); c.globalAlpha = 0.45; R(c, 0, 0, W, H, '#0c1020'); c.restore(); }
}
// the battlefield, seen from above. Units: [x, y, name, side]. o.fog, o.betray 0..1, o.collapse 0..1, o.shimazu 0..1, o.guns (fire at Matsuoyama), o.clash, o.hl (names)
const EAST = '#3c5ca8', WEST = '#a8402c', KOBA = '#c8a030', MORI = '#5c8c4c';
const UNITS = [[36, 48, '石田', 'W'], [84, 60, '島津', 'W'], [40, 88, '宇喜多', 'W'], [62, 118, '大谷', 'W'], [122, 122, '脇坂', 'W'], [156, 122, '小早川', 'K'], [128, 44, '黒田', 'E'], [118, 88, '福島', 'E'], [166, 72, '井伊', 'E'], [244, 72, '家康', 'I'], [262, 100, '吉川', 'M'], [290, 128, '毛利', 'M']];
// vertical builds (16-px labels): a roomier layout of the same field, so no label touches another or the edge (Muse 連絡75)
const TALLMAP = typeof SHORT !== 'undefined' && SHORT;
const UNITS_T = [[30, 28, '石田', 'W'], [80, 60, '島津', 'W'], [30, 92, '宇喜多', 'W'], [44, 128, '大谷', 'W'], [104, 130, '脇坂', 'W'], [160, 124, '小早川', 'K'], [130, 24, '黒田', 'E'], [124, 90, '福島', 'E'], [178, 60, '井伊', 'E'], [262, 28, '家康', 'I'], [262, 84, '吉川', 'M'], [276, 128, '毛利', 'M']];
function battleMap(c, t, o = {}) {
  R(c, 0, 0, W, H, '#6c7c4c'); for (let i = 0; i < 30; i++) R(c, (i * 67) % 320, (i * 41) % 150, 10, 1, '#7c8c5c');
  for (const [x, y, rx, ry] of (TALLMAP ? [[30, 32, 24, 13], [160, 128, 32, 16], [276, 132, 30, 14], [262, 32, 16, 9]] : [[36, 50, 24, 13], [156, 126, 32, 16], [290, 130, 32, 15], [244, 74, 16, 9]])) { E(c, x, y, rx, ry, '#4c5c38'); E(c, x - 2, y - 2, rx * 0.7, ry * 0.6, '#5c6c44'); }
  PL(c, [0, 80, 120, 82, 200, 76, 320, 72], '#a8946c', 3);
  if (o.labels !== false) { const [m, n, r] = TALLMAP ? [[176, 104], [210, 136], [196, 34]] : [[186, 112], [226, 130], [188, 60]]; tag(c, m[0], m[1], '松尾山', '#f4ecd8', '#2c3c24'); tag(c, n[0], n[1], '南宮山', '#f4ecd8', '#2c3c24'); tag(c, r[0], r[1], '中山道', '#2c2018', '#a8946c'); }
  const fl = o.betray || 0, col = o.collapse || 0;
  const UU = TALLMAP ? UNITS_T : UNITS; for (const [x0, y0, n, sd] of [...UU.filter(u => u[3] !== 'K'), ...UU.filter(u => u[3] === 'K')]) {
    let x = x0, y = y0, cl = sd === 'E' || sd === 'I' ? EAST : sd === 'K' ? KOBA : sd === 'M' ? MORI : WEST, a = 1;
    if (sd === 'K' && fl > 0) { x = lerp(x0, TALLMAP ? 82 : 84, eOut(fl)); y = lerp(y0, TALLMAP ? 110 : 100, eOut(fl)); if (fl > 0.5) cl = EAST; }
    if (n === '脇坂' && fl > 0.7) cl = EAST;
    if (sd === 'W' && n !== '脇坂' && col > 0) { a = 1 - col * 0.75; x -= col * 18; }
    if (n === '島津' && o.shimazu) { const k = o.shimazu; x = lerp(84, 200, k); y = lerp(60, 98, k) + Math.sin(k * 6) * 4; a = 1; }
    if (o.clash && sd === 'E' && n !== '家康') x += Math.sin(t * 8 + x) * 1.2;
    c.save(); c.globalAlpha = a; R(c, x - 9, y - 6, 18, 12, '#1c1c14'); R(c, x - 8, y - 5, 16, 10, cl); for (let k = 0; k < 3; k++) R(c, x - 6 + k * 5, y - 11 - (k % 2), 1, 6, '#2c2018'); for (let k = 0; k < 3; k++) R(c, x - 5 + k * 5, y - 11 - (k % 2), 3, 3, cl);
    if (o.labels !== false && !(n === '井伊' && o.shimazu > 0.5)) { const hl = (o.hl || []).includes(n); tag(c, x - 10, y + 7, n, hl ? '#1c1c14' : '#f4ecd8', hl ? '#f8e070' : '#2c2018'); }
    c.restore();
  }
  if (o.clash) for (let i = 0; i < 6; i++) { if (Math.sin(t * 7 + i * 2.1) > 0.6) { const x = 90 + i * 10, y = 40 + i * 12; E(c, x, y, 3, 3, '#f8f0c0'); glow(c, x, y, 10, 10, '#f8c870', 0.4); } }
  if (o.guns) for (let i = 0; i < 4; i++) { const u = fr(t * 1.4 + i * 0.25); const x = lerp(170, 154, u), y = lerp(82, 116, u); if (u < 0.3) E(c, 170, 82, 2.5, 2.5, '#f8f0c0'); R(c, x, y, 2, 2, '#f8e070'); }
  if (o.fog) fog(c, t, o.fog, 0, 150);
}
// relationship chart: nodes {k: [x, y, faceSprite|null, name, col]}, edges [[a, b, label, col, dashed]]; o.show: node keys shown (in order), o.k: 0..1 fade for the last
function relChart(c, t, nodes, edges, o = {}) {
  bgF(c, o.bg || '#1c140c');
  const sh = o.show || Object.keys(nodes);
  for (const [a, b, lb, col, dash] of edges) { if (!sh.includes(a) || !sh.includes(b)) continue; const [x0, y0] = nodes[a], [x1, y1] = nodes[b]; if (dash) { const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 8); for (let i = 0; i < n; i += 2) L(c, lerp(x0, x1, i / n), lerp(y0, y1, i / n), lerp(x0, x1, (i + 1) / n), lerp(y0, y1, (i + 1) / n), col || '#a89870', 2); } else L(c, x0, y0, x1, y1, col || '#a89870', 2); if (lb) { const s = textSpr(lb, 12, '#f4ecd8'); const mx = lerp(x0, x1, y0 === y1 ? 0.5 : 0.62) - s.width / 2, my = lerp(y0, y1, y0 === y1 ? 0.5 : 0.62) - 7; R(c, mx - 2, my - 1, s.width + 4, 15, col || '#5c4c34'); c.drawImage(s, mx, my); } }
  for (const k of sh) { const [x, y, face, name, col] = nodes[k]; if (face) { R(c, x - 18, y - 30, 36, 36, col || '#5c4c34'); c.drawImage(face, 6, 0, 36, 36, x - 17, y - 29, 34, 34); } const s = textSpr(name, 12, '#f4ecd8'); R(c, x - s.width / 2 - 3, y + 7, s.width + 6, 15, col || '#5c4c34'); c.drawImage(s, x - s.width / 2, y + 8); }
}
// a period letter / record: a paper with vertical lines of text and an optional red seal
function letter(c, x, y, lines, o = {}) { const w = 20 * lines.length + 20, h = o.h || 96; R(c, x - w / 2 + 3, y + 3, w, h, '#0c0806'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); for (let i = 0; i < 4; i++) R(c, x - w / 2, y + 20 + i * 22, w, 1, '#e0d0b0'); lines.forEach((col, i) => { const cx = x + w / 2 - 22 - i * 20; [...col].forEach((ch, k) => { if (k * 14 + 18 < h) TX(c, ch, cx, y + 6 + k * 14, o.ink || '#2c2018', 12, null); }); }); if (o.seal) { R(c, x - w / 2 + 6, y + h - 22, 16, 16, '#c8281c'); R(c, x - w / 2 + 9, y + h - 19, 10, 10, '#e84c3c'); } }
// a bar chart of domains in koku (L39)
function kokuChart(c, t, S, t0, t1) {
  bgF(c, '#1c140c'); R(c, 40, 56, 240, 92, '#2c2418'); L(c, 60, 132, 270, 132, '#a89870', 1);
  const u = eOut(sg(t, t0, t0 + 1.4)), v = eOut(sg(t, t1, t1 + 1.4));
  const bars = [['豊臣家', 222, 65, '#c8a030', u], ['家康', 255, 400, EAST, v]];
  bars.forEach(([n, a, b, col, k], i) => { const x = 90 + i * 110, val = lerp(a, b, k), h = val / 400 * 70; R(c, x, 132 - h, 44, h, col); R(c, x, 132 - h, 44, 2, '#f4ecd8'); tag(c, x + 2, 134, n, '#f4ecd8', '#2c2018'); const s = textSpr(Math.round(val) + '万石', 12, '#f4ecd8'); c.drawImage(s, x + 22 - s.width / 2, 132 - h - 16); });
}

/* ---- cast ---- */
const IEYASU = { id: 'iy', robe: '#5c4c2c', robe2: '#4c3c1c', trim: '#d8b048', sash: '#2c2c24', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
const IEYASU_A = { id: 'ia', robe: '#3c3c34', robe2: '#2c2c24', trim: '#d8b048', sash: '#1c1c24', skin: '#f0c8a0', hair: '#1c1c24', hat: 'kabuto', hatCol: '#2c2c24', armor: '#c8a048' };
const MITSU = { id: 'mn', robe: '#3c3c5c', robe2: '#2c2c4c', trim: '#e8e4d8', sash: '#1c1c24', skin: '#e8c4a0', hair: '#1c1c24', hat: 'mage' };
const MITSU_A = { id: 'mz', robe: '#2c2c3c', robe2: '#1c1c2c', trim: '#a84c3c', sash: '#1c1c24', skin: '#e8c4a0', hair: '#1c1c24', hat: 'kabuto', hatCol: '#24242c', armor: '#a84c3c' };
const HIDE_A = { id: 'hd', robe: '#5c4c1c', robe2: '#4c3c14', trim: '#e8c848', sash: '#2c2c24', skin: '#f4d0b0', hair: '#1c1c24', hat: 'kabuto', hatCol: '#3c2c14', armor: '#c8a030' };
const ASHI_E = { id: 'ae', robe: '#3c3c44', robe2: '#2c2c34', trim: '#5c7cc8', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#3c5ca8' };
const ASHI_W = { id: 'aw', robe: '#3c3434', robe2: '#2c2424', trim: '#c85c3c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#a8402c' };
const ASHI_K = { id: 'ak', robe: '#4c4434', robe2: '#3c3424', trim: '#e8c848', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#c8a030' };
const VILL = { id: 'vl', robe: '#6c5c44', robe2: '#5c4c34', trim: '#a89874', sash: '#3c3024', skin: '#d8b088', hair: '#1c1c24', hat: 'mage' };
const ieyasuFace = (o = {}) => samFace({ id: 'iy', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#5c4c2c', under: '#e8e0d0', pate: true, brows: 'soft', mous: true, beard: true, eyes: o.eyes || 'narrow', crest: '#d8b048', blink: o.blink, grim: o.grim });
const mitsuFace = (o = {}) => samFace({ id: 'mn', skin: '#e8c4a0', hair: '#1c1c24', kimono: '#3c3c5c', under: '#e8e4d8', pate: true, thin: true, brows: 'sharp', eyes: o.eyes || 'open', crest: '#e8e4d8', blink: o.blink, grim: o.grim });
const hideFace = (o = {}) => samFace({ id: 'ha', skin: '#f4d0b0', hair: '#1c1c24', kimono: '#8c6c1c', under: '#f4ecd8', pate: true, brows: 'soft', eyes: o.eyes || 'wide', crest: '#f4e8b0', blink: o.blink, grim: o.grim });
const yoshiFace = (o = {}) => samFace({ id: 'hy', skin: '#e8c4a0', hair: '#8c8c84', kimono: '#8c2c3c', under: '#f4e8d8', pate: true, old: true, thin: true, mous: true, brows: 'soft', eyes: o.eyes || 'narrow', blink: o.blink });
const yoriFace = (o = {}) => samFace({ id: 'yr', skin: '#f4d8c0', hair: '#1c1c24', kimono: '#c8a848', under: '#f4f0e8', forelock: true, eyes: 'open', blink: o.blink });
const toshiFace = (o = {}) => samFace({ id: 'ti', skin: '#e0bc98', hair: '#d8d8d0', kimono: '#6c2c2c', under: '#e8e0d0', pate: true, old: true, mous: true, beard: true, brows: 'sharp', eyes: 'open', blink: o.blink });
const kiyoFace = (o = {}) => samFace({ id: 'km', skin: '#dcb088', hair: '#1c1c24', kimono: '#3c3c44', under: '#d8d4c8', pate: true, brows: 'sharp', mous: true, beard: true, eyes: 'open', grim: true, blink: o.blink });
const PORTRAITS = {
  ieyasu: p => withMouth('pmiy', ieyasuFace({ blink: p.blink, grim: p.id === 'I3' || p.id === 'I4' }), p, 23, 29),
  mitsunari: p => withMouth('pmmn', mitsuFace({ blink: p.blink, grim: p.id !== 'M3' }), p, 23, 29),
  hideaki: p => withMouth('pmha', hideFace({ blink: p.blink, grim: true }), p, 23, 29),
};
