/* ================= 歴史 #003 桶狭間の戦い: helpers, maps, cast (helpers shared with 歴史 #001・#002) ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = "#f8e8b0", bg = "#000000") { y = Math.max(y, 44); x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y = 46, col = '#f8e8b0') => plate(c, 40, y, txt, col);
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function bgF(c, col) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, c2); return cv; }), 0, 0); }
// a small label on maps (12px, dark box)
function tag(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const s = textSpr(txt, 12, col); R(c, x - 2, y - 2, s.width + 4, 15, bg); TX(c, txt, x, y, col, 12, null); }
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

function arrowPath(c, pts, k, col = '#c81818', w = 3) { if (k <= 0) return; const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let rem = tot * Math.min(1, k), x = pts[0][0], y = pts[0][1], ang = 0; const out = [x, y]; for (let i = 1; i < pts.length && rem > 0; i++) { const d = seg[i - 1], u = Math.min(1, rem / d); x = lerp(pts[i - 1][0], pts[i][0], u); y = lerp(pts[i - 1][1], pts[i][1], u); ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); out.push(x, y); rem -= d; } PL(c, out, col, w); PF(c, [x + Math.cos(ang) * 6, y + Math.sin(ang) * 6, x + Math.cos(ang + 2.4) * 6, y + Math.sin(ang + 2.4) * 6, x + Math.cos(ang - 2.4) * 6, y + Math.sin(ang - 2.4) * 6], col); }
// relationship chart: nodes {k: [x, y, faceSprite|null, name, col]}, edges [[a, b, label, col, dashed]]; o.show: node keys shown (in order), o.k: 0..1 fade for the last
function relChart(c, t, nodes, edges, o = {}) {
  bgF(c, o.bg || '#1c140c');
  const sh = o.show || Object.keys(nodes);
  for (const [a, b, lb, col, dash] of edges) { if (!sh.includes(a) || !sh.includes(b)) continue; const [x0, y0] = nodes[a], [x1, y1] = nodes[b]; if (dash) { const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 8); for (let i = 0; i < n; i += 2) L(c, lerp(x0, x1, i / n), lerp(y0, y1, i / n), lerp(x0, x1, (i + 1) / n), lerp(y0, y1, (i + 1) / n), col || '#a89870', 2); } else L(c, x0, y0, x1, y1, col || '#a89870', 2); if (lb) { const s = textSpr(lb, 12, '#f4ecd8'); const mx = lerp(x0, x1, y0 === y1 ? 0.5 : 0.62) - s.width / 2, my = lerp(y0, y1, y0 === y1 ? 0.5 : 0.62) - 7; R(c, mx - 2, my - 1, s.width + 4, 15, col || '#5c4c34'); c.drawImage(s, mx, my); } }
  for (const k of sh) { const [x, y, face, name, col] = nodes[k]; if (face) { R(c, x - 18, y - 30, 36, 36, col || '#5c4c34'); c.drawImage(face, 6, 0, 36, 36, x - 17, y - 29, 34, 34); } const s = textSpr(name, 12, '#f4ecd8'); R(c, x - s.width / 2 - 3, y + 7, s.width + 6, 15, col || '#5c4c34'); c.drawImage(s, x - s.width / 2, y + 8); }
}
// a period letter / record: a paper with vertical lines of text and an optional red seal
function letter(c, x, y, lines, o = {}) { const w = 20 * lines.length + 20, h = o.h || 96; R(c, x - w / 2 + 3, y + 3, w, h, '#0c0806'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); for (let i = 0; i < 4; i++) R(c, x - w / 2, y + 20 + i * 22, w, 1, '#e0d0b0'); lines.forEach((col, i) => { const cx = x + w / 2 - 22 - i * 20; [...col].forEach((ch, k) => { if (k * 14 + 18 < h) TX(c, ch, cx, y + 6 + k * 14, o.ink || '#2c2018', 12, null); }); }); if (o.seal) { R(c, x - w / 2 + 6, y + h - 22, 16, 16, '#c8281c'); R(c, x - w / 2 + 9, y + h - 19, 10, 10, '#e84c3c'); } }

/* ---- 桶狭間: the map of the Owari–Mikawa border ---- */
const ODA = '#2c5ca8', IMA = '#a8402c';
const OW = { 清洲: [62, 46], 熱田: [94, 88], 笠寺: [108, 100], 鳴海: [138, 92], 善照寺: [150, 78], 中嶋: [158, 100], 丸根: [176, 124], 鷲津: [156, 128], 大高: [130, 132], 桶狭間山: [204, 112], 沓掛: [232, 76], 岡崎: [286, 116] };
const OW_LEFT = ['丹下', '鳴海', '大高', '鷲津', '笠寺'];
const FORTS = ['丹下', '善照寺', '中嶋', '丸根', '鷲津'];
const TANGE = [132, 74];
// o.hl: names to label; o.cols: {name: colour}; o.forts: 0..1 (the five Oda forts appear); o.lost: names of the four lost castles (red); o.arrows: [[pts, k, col]]; o.smoke: names; o.night; o.rain; o.units: [[x, y, col, a]]
function owariMap(c, t, o = {}) {
  bgF(c, '#2c2418'); R(c, 8, 30, 304, 120, '#d8c8a0'); R(c, 8, 30, 304, 3, '#b8a880');
  PF(c, [8, 96, 40, 92, 70, 100, 92, 112, 116, 120, 128, 150, 8, 150], '#7ca0b8'); for (let i = 0; i < 6; i++) R(c, 16 + ((i * 29 + t * 5) % 90), 112 + i * 6, 14, 1, '#9cc0d4'); if (!o.bare) tag(c, 24, 124, '伊勢湾', '#1c3c5c', '#7ca0b8');
  for (const [x, y] of [[186, 120], [214, 104], [196, 92], [250, 100], [262, 130], [222, 132]]) { PF(c, [x - 12, y + 6, x, y - 8, x + 12, y + 6], '#b8a87c'); PF(c, [x, y - 8, x + 12, y + 6, x + 4, y + 6], '#a8986c'); }
  PL(c, [62, 46, 94, 88, 138, 92, 186, 96, 232, 76, 304, 88], '#a8845c', 2); // the road east
  if (!o.bare) { tag(c, 262, 94, '駿府へ→', '#2c2018', '#d8c8a0'); tag(c, 18, 56, '尾張', '#5c3c1c', '#d8c8a0'); tag(c, 276, 118, '三河', '#5c3c1c', '#d8c8a0'); }
  if (o.forts) { const k = o.forts; [TANGE, OW.善照寺, OW.中嶋, OW.丸根, OW.鷲津].forEach(([x, y], i) => { const e = eOut(sg(k, i * 0.15, i * 0.15 + 0.3)); if (e <= 0) return; R(c, x - 4 * e, y - 4 * e, 8 * e, 8 * e, '#1c1c14'); R(c, x - 3 * e, y - 3 * e, 6 * e, 6 * e, (o.fallen || []).includes(FORTS[i]) ? IMA : ODA); }); if (o.cut) { c.save(); c.globalAlpha = 0.8; for (const [a, b] of [[OW.鳴海, OW.沓掛], [OW.大高, OW.鳴海]]) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; L(c, mx - 5, my - 5, mx + 5, my + 5, ODA, 2); L(c, mx + 5, my - 5, mx - 5, my + 5, ODA, 2); } c.restore(); } }
  for (const [x, y, col, a] of (o.units || [])) { c.save(); c.globalAlpha = a == null ? 1 : a; R(c, x - 7, y - 5, 14, 10, '#1c1c14'); R(c, x - 6, y - 4, 12, 8, col); for (let k = 0; k < 3; k++) R(c, x - 5 + k * 4, y - 9 - (k % 2), 1, 5, '#2c2018'); c.restore(); }
  for (const [pts, k, col] of (o.arrows || [])) arrowPath(c, pts, k, col || IMA);
  for (const n of (o.smoke || [])) { const [x, y] = OW[n]; for (let i = 0; i < 5; i++) { const u = fr(t * 0.4 + i / 5); c.save(); c.globalAlpha = 0.6 * (1 - u); E(c, x + u * 8, y - 6 - u * 26, 3 + u * 5, 2 + u * 4, '#2c2420'); c.restore(); } }
  for (const n of (o.hl || [])) { const [x, y] = OW[n] || TANGE, col = (o.cols || {})[n] || ((o.lost || []).includes(n) ? IMA : '#5c1c14'); E(c, x, y, 3.5, 3.5, col); E(c, x, y, 1.5, 1.5, '#f4ecd8'); const right = x < 250 && !OW_LEFT.includes(n); tag(c, right ? x + 6 : x - 6 - textSpr(n, 12, '#fff').width, y - 7, n, '#f4ecd8', col); }
  if (o.rain) { c.save(); c.globalAlpha = 0.6; rainF(c, t, 60); c.restore(); }
  if (o.night) { c.save(); c.globalAlpha = 0.45; R(c, 0, 0, W, H, '#0c1020'); c.restore(); }
}
// a hill camp: the curtain (maku) with a crest, banners, the general seated; o.rain, o.empty (abandoned palanquin)
function honjin(c, t, o = {}) {
  VG(c, 0, 0, W, 150, o.rain ? ['#3c4450', '#5c646c', '#7c8080'] : ['#8cacc8', '#c8d0c8', '#e0d8c0']);
  PF(c, [0, 150, 60, 96, 160, 80, 260, 98, 320, 150], '#4c5c3c'); R(c, 0, 150, W, 90, '#5c6c3c');
  R(c, 70, 104, 180, 34, '#ece4d0'); for (let i = 0; i < 6; i++) R(c, 70 + i * 30, 104, 2, 34, '#8c7c5c'); R(c, 70, 118, 180, 3, '#3c3c48'); for (const x of [110, 210]) { E(c, x, 112, 6, 6, '#3c3c48'); E(c, x, 112, 3, 3, '#ece4d0'); }
  for (let i = 0; i < 5; i++) hata(c, 60 + i * 50, 58 + (i % 2) * 6, t, i, IMA, 0.9);
  if (o.empty) { R(c, 140, 146, 40, 16, '#3c2c1c'); R(c, 144, 132, 32, 16, '#5c4428'); PF(c, [140, 132, 160, 124, 180, 132], '#2c2014'); L(c, 120, 158, 200, 150, '#2c2014', 2); }
  if (o.rain) { rainF(c, t, 80); for (let i = 0; i < 18; i++) { const x = (i * 41 + t * 50) % 330, y = (i * 67 + t * 160) % 220; R(c, x, y, 2, 2, '#e8eef4'); } }
}
// Atsuta: a torii and the sacred grove at dawn; o.smoke: black smoke on the horizon to the south-east
function atsuta(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#3c4c6c', '#c8988c', '#f8d8a8']); R(c, 0, 132, W, 108, '#4c4c34');
  for (let i = 0; i < 9; i++) E(c, 30 + i * 34, 120 - (i % 3) * 6, 22, 22, '#2c3424');
  R(c, 120, 70, 6, 66, '#a83c2c'); R(c, 194, 70, 6, 66, '#a83c2c'); R(c, 108, 66, 104, 7, '#a83c2c'); R(c, 104, 62, 112, 4, '#1c1c14'); R(c, 116, 82, 88, 4, '#a83c2c');
  if (o.smoke) for (let i = 0; i < 8; i++) { const u = fr(t * 0.18 + i / 8); c.save(); c.globalAlpha = 0.7 * (1 - u); E(c, 262 + i % 2 * 18 + u * 20, 112 - u * 70, 6 + u * 14, 4 + u * 9, '#1c1814'); c.restore(); }
}
// a mounted rider (simple horse + robe figure), facing right; f animates the gallop
function rider(c, st, x, y, t, o = {}) { const s = o.s || 1, f = Math.floor(t * 10 + (o.ph || 0)) % 4; c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); c.scale(s, s);
  const hc = o.horse || '#5c3c24'; E(c, 0, -14, 16, 7, hc); PF(c, [12, -18, 22, -30, 26, -28, 18, -12], hc); E(c, 24, -29, 4, 3, hc); R(c, 22, -33, 2, 4, hc);
  const lg = [[-10, 6], [-6, -2], [6, 4], [10, -4]]; lg.forEach(([lx, sw], i) => L(c, lx, -9, lx + (f % 2 ? sw : -sw) * 0.6, 2, '#3c2414', 2)); L(c, -16, -16, -22, -8 + (f % 2) * 2, '#2c1c10', 2);
  c.restore(); robe(c, st, x - 2 * s * (o.flip ? -1 : 1), y - 14 * s, { s: s * 0.8, flip: o.flip, arm: o.arm }); }

/* ---- cast ---- */
const NOBU_Y = { id: 'ny', robe: '#3c3c48', robe2: '#2c2c38', trim: '#e8e0c8', sash: '#c83c2c', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
const NOBU_A = { id: 'na', robe: '#2c2c34', robe2: '#1c1c24', trim: '#c8a048', sash: '#1c1c24', skin: '#f0c8a0', hair: '#1c1c24', hat: 'kabuto', hatCol: '#1c1c24', armor: '#5c7cc8' };
const YOSHI = { id: 'ys', robe: '#6c3c7c', robe2: '#5c2c6c', trim: '#e8c848', sash: '#2c2c24', skin: '#f4dcc0', hair: '#1c1c24', hat: 'eboshi' };
const YOSHI_A = { id: 'ya', robe: '#4c2c5c', robe2: '#3c1c4c', trim: '#e8c848', sash: '#1c1c24', skin: '#f4dcc0', hair: '#1c1c24', hat: 'kabuto', hatCol: '#3c2c14', armor: '#e8c848' };
const MOTO_A = { id: 'mo', robe: '#3c4c3c', robe2: '#2c3c2c', trim: '#d8b048', sash: '#1c1c24', skin: '#f4d0b0', hair: '#1c1c24', hat: 'kabuto', hatCol: '#2c2c24', armor: '#d8b048' };
const KAROU = { id: 'kr', robe: '#5c5448', robe2: '#4c4438', trim: '#d8d0c0', sash: '#2c2c2c', skin: '#e0bc98', hair: '#d8d8d0', hat: 'mage' };
const PAGE_O = { id: 'po', robe: '#5c4c6c', robe2: '#4c3c5c', trim: '#e8e0d0', sash: '#2c2c3c', skin: '#f4d0b0', hair: '#1c1c24', hat: 'bun' };
const ASHI_O = { id: 'ao', robe: '#3c3c44', robe2: '#2c2c34', trim: '#5c7cc8', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: ODA };
const ASHI_I = { id: 'ai', robe: '#3c3434', robe2: '#2c2424', trim: '#c85c3c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: IMA };
const nobuFace = (o = {}) => samFace({ id: 'nb', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#3c3c48', under: '#e8e0c8', pate: true, thin: true, brows: 'sharp', mous: true, eyes: o.eyes || 'open', crest: '#e8e0c8', blink: o.blink, grim: o.grim, fire: o.fire });
const yoshiFace = (o = {}) => samFace({ id: 'yg', skin: '#f4dcc0', hair: '#1c1c24', kimono: '#6c3c7c', under: '#f4ecd8', pate: true, brows: 'soft', mous: true, beard: true, eyes: o.eyes || 'narrow', crest: '#e8c848', blink: o.blink, grim: o.grim });
const motoFace = (o = {}) => samFace({ id: 'mt', skin: '#f4d0b0', hair: '#1c1c24', kimono: '#3c4c3c', under: '#e8e0d0', pate: true, brows: 'soft', eyes: o.eyes || 'open', crest: '#d8b048', blink: o.blink, grim: o.grim });
const karouFace = (o = {}) => samFace({ id: 'ko', skin: '#e0bc98', hair: '#d8d8d0', kimono: '#5c5448', under: '#d8d0c0', pate: true, old: true, mous: true, brows: 'soft', eyes: o.eyes || 'narrow', blink: o.blink });
const PORTRAITS = {
  nobunaga: p => withMouth('pmnb', nobuFace({ blink: p.blink, grim: true }), p, 23, 29),
  karou: p => withMouth('pmko', karouFace({ blink: p.blink }), p, 23, 29),
  motoyasu: p => withMouth('pmmt', motoFace({ blink: p.blink }), p, 23, 29),
};
