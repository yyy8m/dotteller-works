/* ================= 歴史 #005 川中島の戦い: helpers, maps, cast (helpers shared with 歴史 #001〜#004) ================= */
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

function rider(c, st, x, y, t, o = {}) { const s = o.s || 1, f = Math.floor(t * 10 + (o.ph || 0)) % 4; c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); c.scale(s, s);
  const hc = o.horse || '#5c3c24'; E(c, 0, -14, 16, 7, hc); PF(c, [12, -18, 22, -30, 26, -28, 18, -12], hc); E(c, 25, -29, 6, 3.4, hc); R(c, 20, -34, 2, 4, hc); L(c, 13, -20, 20, -32, '#2c1c10', 2);
  const lg = [[-10, 6], [-6, -2], [6, 4], [10, -4]]; lg.forEach(([lx, sw], i) => L(c, lx, -9, lx + (f % 2 ? sw : -sw) * 0.6, 2, '#3c2414', 2)); PF(c, [-15, -18, -24, -10 + (f % 2) * 2, -22, -4 + (f % 2) * 2, -15, -14], '#2c1c10');
  c.restore(); robe(c, st, x - 2 * s * (o.flip ? -1 : 1), y - 14 * s, { s: s * 0.8, flip: o.flip, arm: o.arm }); }


/* ---- 川中島: the map of the two rivers (north up). The Sai river along the top, the Chikuma river from the south-west, meeting at the north-east ---- */
const TKD = '#a8302c', UES = '#2c4c8c';
const KW = { 善光寺: [150, 44], 八幡原: [150, 88], 妻女山: [140, 134], 海津城: [206, 118], 雨宮: [108, 122], 犀川渡: [196, 58], 甘粕: [108, 112] };
const SAI = [[8, 80], [70, 74], [140, 64], [200, 58], [262, 50], [312, 40]];
const CHIKU = [[24, 150], [70, 134], [112, 120], [150, 110], [196, 94], [232, 72], [262, 50]];
const flat = pts => pts.reduce((a, p) => a.concat(p), []);
const KW_LEFT = ['海津城', '善光寺', '八幡原'], KW_WEST = ['雨宮'];
// o.hl: names to label; o.cols; o.units: [[x, y, col, a, label]]; o.arrows: [[pts, k, col]]; o.night; o.fog 0..1; o.smoke: 0..1 (Kaizu castle's cooking smoke); o.tri: highlight the triangle
function kawaMap(c, t, o = {}) {
  bgF(c, '#2c2418'); R(c, 8, 30, 304, 124, o.night ? '#8c8470' : '#d8c8a0'); R(c, 8, 30, 304, 3, '#b8a880');
  // hills to the south (Saijō-san and the ridge) and the low land
  const hl = o.night ? '#6c6450' : '#b8a87c', hl2 = o.night ? '#5c5444' : '#a8986c';
  for (const [x, y, w] of [[40, 146, 22], [96, 144, 20], [140, 138, 18], [184, 142, 22], [232, 134, 24], [280, 128, 22]]) { PF(c, [x - w, y + 8, x, y - 10, x + w, y + 8], hl); PF(c, [x, y - 10, x + w, y + 8, x + 6, y + 8], hl2); }
  const pd = o.night ? '#7c7462' : '#ccbc92'; for (let i = 0; i < 22; i++) { const x = 20 + (i * 53) % 280, y = 50 + (i * 29) % 70; R(c, x, y, 10, 6, pd); R(c, x + 11, y, 8, 6, pd); }
  for (let i = 0; i < 12; i++) { const x = 24 + (i * 71) % 270, y = 42 + (i * 37) % 80; E(c, x, y, 5, 3, o.night ? '#4c5440' : '#8c9c6c'); E(c, x + 4, y - 1, 3, 2, o.night ? '#5c6450' : '#9cac7c'); }
  if (o.tri) { c.save(); c.globalAlpha = 0.3 + 0.12 * Math.sin(t * 3); PF(c, [12, 82, 70, 76, 140, 66, 200, 60, 258, 52, 232, 74, 196, 92, 150, 106, 112, 116, 70, 128, 22, 144], '#f8e070'); c.restore(); }
  const wc = o.night ? '#4c6c84' : '#7ca0b8';
  PL(c, flat(SAI), wc, 5); PL(c, flat(CHIKU), wc, 5); PL(c, [262, 50, 300, 36, 312, 32], wc, 6);
  for (let i = 0; i < 6; i++) { const u = fr(t * 0.05 + i / 6), p = SAI[Math.min(4, Math.floor(u * 5))]; R(c, p[0] + (u * 5 % 1) * 50, p[1] - 1, 6, 1, '#b8d4e4'); }
  if (!o.bare) { tag(c, 20, 84, '犀川', '#1c3c5c', '#d8c8a0'); tag(c, 34, 128, '千曲川', '#1c3c5c', '#d8c8a0'); }
  if (o.castle !== false) { const [x, y] = KW.海津城; R(c, x - 7, y - 4, 14, 8, '#3c3c48'); R(c, x - 5, y - 9, 10, 5, '#ece4d0'); PF(c, [x - 7, y - 9, x, y - 14, x + 7, y - 9], '#2c2c34'); }
  if (o.smoke) { const [x, y] = KW.海津城; for (let i = 0; i < 10; i++) { const u = fr(t * 0.3 + i / 10); if (i / 10 > o.smoke) continue; c.save(); c.globalAlpha = 0.65 * (1 - u); E(c, x - 10 + (i % 4) * 7 + u * 8, y - 14 - u * 30, 3 + u * 5, 2 + u * 4, '#ece8e0'); c.restore(); } }
  for (const [x, y, col, a, lb] of (o.units || [])) { c.save(); c.globalAlpha = a == null ? 1 : a; R(c, x - 8, y - 6, 16, 12, '#1c1c14'); R(c, x - 7, y - 5, 14, 10, col); for (let k = 0; k < 3; k++) R(c, x - 6 + k * 5, y - 10 - (k % 2), 1, 5, '#2c2018'); if (lb) tag(c, x + 10, y - 6, lb, '#f4ecd8', col); c.restore(); }
  for (const [pts, k, col, w] of (o.arrows || [])) arrowPath(c, pts, k, col || TKD, w || 3);
  for (const n of (o.hl || [])) { const [x, y] = KW[n], col = (o.cols || {})[n] || '#5c1c14'; E(c, x, y, 3.5, 3.5, col); E(c, x, y, 1.5, 1.5, '#f4ecd8'); const lbl = n === '雨宮' ? '雨宮の渡し' : n; if (KW_LEFT.includes(n)) tag(c, x + 10, y - 2, lbl, '#f4ecd8', col); else if (KW_WEST.includes(n)) tag(c, x - 10 - textSpr(lbl, 12, '#fff').width, y - 22, lbl, '#f4ecd8', col); else tag(c, x - textSpr(lbl, 12, '#fff').width / 2, y - 18, lbl, '#f4ecd8', col); }
  if (o.night) { c.save(); c.globalAlpha = 0.4; R(c, 0, 0, W, H, '#0c1020'); c.restore(); }
  if (o.fog) fog(c, t, o.fog, 50, 140);
}
// the same land drawn flat for diagrams (tactics): a dark board
function board(c, t, title) { bgF(c, '#141810'); R(c, 20, 40, 280, 106, '#24301c'); R(c, 20, 40, 280, 2, '#3c4c2c'); for (let i = 0; i < 9; i++) R(c, 30 + i * 32, 46, 1, 96, '#2c3824'); if (title) tag(c, 26, 44, title, '#f4ecd8', '#3c2c1c'); }
// a unit block on a board: a short row of figures under a banner colour
function unitBlk(c, x, y, col, t, o = {}) { const n = o.n || 3, s = o.s || 0.5; for (let i = 0; i < n; i++) { const yy = y + (i % 2) * 3; L(c, x - 8 + i * 8, yy - 26, x - 8 + i * 8, yy - 10, '#1c1408'); PF(c, [x - 7 + i * 8, yy - 25, x - 1 + i * 8 + Math.sin(t * 3 + i) , yy - 25, x - 1 + i * 8, yy - 15, x - 7 + i * 8, yy - 15], col); R(c, x - 10 + i * 8, yy - 8, 5, 8, '#1c1c14'); E(c, x - 7.5 + i * 8, yy - 10, 2.2, 2.2, '#d8b088'); } }

// the night view from Saijō-san: dark ridge in front, the plain below, Kaizu castle with its fires and smoke across the valley
function nightView(c, t, o = {}) {
  VG(c, 0, 0, W, 140, ['#080a14', '#141a2c', '#24283c']); for (let i = 0; i < 30; i++) P(c, (i * 67) % W, (i * 31) % 70, i % 3 ? '#5c6480' : '#c8d0e8');
  PF(c, [0, 110, 80, 96, 150, 104, 230, 92, 320, 102, 320, 140, 0, 140], '#10141c');
  const [x, y] = [o.cx || 226, 104]; R(c, x - 18, y - 6, 36, 10, '#1c1c24'); R(c, x - 10, y - 16, 20, 10, '#2c2c34'); PF(c, [x - 14, y - 16, x, y - 24, x + 14, y - 16], '#14141c');
  for (let i = 0; i < 7; i++) { const fx = x - 30 + i * 10, fl = 0.6 + 0.4 * Math.sin(t * 7 + i * 2); R(c, fx, y + 6, 2, 2, '#f8a040'); glow(c, fx + 1, y + 7, 8, 5, '#f8a040', 0.18 * fl); }
  const n = o.smoke == null ? 1 : o.smoke; for (let i = 0; i < 16; i++) { if (i / 16 > n) continue; const u = fr(t * 0.12 + i / 16); c.save(); c.globalAlpha = 0.55 * (1 - u); E(c, x - 34 + (i % 8) * 10 + u * 16, y - 4 - u * 70, 4 + u * 12, 3 + u * 8, '#8c8c9c'); c.restore(); }
  R(c, 0, 140, W, 100, '#06080c'); PF(c, [0, 150, 60, 132, 130, 140, 200, 126, 320, 144, 320, 240, 0, 240], '#0a0c10');
}
// the plain of Hachimanbara at dawn: grass, river line, the far mountains; f: fog 0..1 (1 = white)
function plain(c, t, f = 0, o = {}) {
  VG(c, 0, 0, W, 130, o.sky || ['#8cacc8', '#c8d4d8', '#e8e0cc']); PF(c, [0, 104, 60, 70, 120, 92, 190, 60, 260, 86, 320, 70, 320, 112, 0, 112], '#6c7c8c');
  R(c, 0, 110, W, 130, '#5c6c3c'); for (let i = 0; i < 26; i++) { const x = (i * 37) % W, y = 120 + (i * 23) % 60; L(c, x, y, x + 1, y - 4, '#4c5c2c'); }
  if (f > 0) { c.save(); c.globalAlpha = Math.min(1, f) * 0.92; VG(c, 0, 0, W, H, ['#d8dcdc', '#e4e6e4', '#cfd4d0']); c.restore(); fog(c, t, f, 60, 200); }
}
// a line of an army across the field: n banners and figures; col banner colour; k: 0..1 how much is shown (fog lifts)
function armyLine(c, t, y, col, st, o = {}) { const n = o.n || 9, s = o.s || 0.7; for (let i = 0; i < n; i++) { const x = (o.x0 || 20) + i * (o.gap || 34); hata(c, x + 8, y - 70 * s, t, i, col, s * 1.1); if (o.mark) { const mk = textSpr(o.mark, 12, '#f4f0e8'); c.drawImage(mk, x + 9 + 2 * s, y - 70 * s + 8 * s); } robe(c, st, x, y + (i % 2) * 4, { s, arm: 'staff', f: o.march ? Math.floor(t * 6 + i) % 4 : -1, flip: !!o.flip }); } }
// a scene of the field camp: the curtain (maku) with a crest, banners; o.side 'tkd'|'ues'; o.fog
function honjin(c, t, o = {}) {
  VG(c, 0, 0, W, 150, o.sky || ['#9cb0c0', '#c8d0c8', '#e0d8c0']);
  PF(c, [0, 150, 60, 100, 160, 90, 260, 104, 320, 150], '#4c5c3c'); R(c, 0, 150, W, 90, '#5c6c3c');
  const col = o.side === 'ues' ? UES : TKD; R(c, 50, 104, 220, 34, '#ece4d0'); for (let i = 0; i < 8; i++) R(c, 50 + i * 30, 104, 2, 34, '#8c7c5c'); R(c, 50, 118, 220, 3, '#3c3c48');
  for (const x of [100, 220]) { if (o.side === 'ues') { E(c, x, 112, 6, 6, '#3c3c48'); E(c, x, 112, 4, 4, '#ece4d0'); E(c, x, 112, 2, 2, '#3c3c48'); } else { PF(c, [x, 106, x + 6, 112, x, 118, x - 6, 112], '#3c3c48'); R(c, x - 1, 107, 2, 10, '#ece4d0'); R(c, x - 5, 111, 10, 2, '#ece4d0'); } }
  for (let i = 0; i < 5; i++) hata(c, 40 + i * 58, 56 + (i % 2) * 6, t, i, col, 0.9);
  if (o.fog) fog(c, t, o.fog, 60, 200);
}
// a camp stool (shōgi) and a war fan (gunbai)
function shogi(c, x, y) { L(c, x - 10, y, x + 10, y - 12, '#3c2c1c', 2); L(c, x + 10, y, x - 10, y - 12, '#3c2c1c', 2); R(c, x - 12, y - 14, 24, 3, '#5c4428'); }
function gunbai(c, x, y, s = 1, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); L(c, 0, 0, 0, 10, '#3c2c1c', 2); PF(c, [-7, -2, -8, -10, -4, -16, 4, -16, 8, -10, 7, -2], '#1c1c14'); PF(c, [-6, -3, -7, -10, -3, -15, 3, -15, 7, -10, 6, -3], '#c8a048'); E(c, 0, -9, 3, 3, '#a8302c'); c.restore(); }
// the woodpecker on a trunk (L12): pecks; o.bug: a bug jumps out the far side
function woodpecker(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#4c6c5c', '#6c8c6c', '#8ca87c']); for (let i = 0; i < 6; i++) E(c, i * 64, 36 + (i % 2) * 10, 40, 22, '#3c5c3c');
  R(c, 140, 0, 40, H, '#5c4428'); R(c, 144, 0, 6, H, '#6c5434'); for (let i = 0; i < 8; i++) L(c, 146 + (i % 3) * 10, i * 30, 150 + (i % 3) * 10, i * 30 + 14, '#4c3820');
  const pk = Math.floor(t * 6) % 2, bx = 124 - pk * 3, by = 96; // the bird clings to the left of the trunk
  PF(c, [bx + 4, by + 30, bx + 10, by + 46, bx + 14, by + 30], '#1c1c24'); E(c, bx + 6, by + 18, 9, 15, '#1c1c24'); E(c, bx + 3, by + 22, 5, 9, '#e8e4dc'); E(c, bx + 4, by, 8, 8, '#1c1c24'); R(c, bx - 1, by - 8, 9, 4, '#c8281c'); R(c, bx + 1, by - 2, 4, 3, '#e8e4dc'); P(c, bx + 6, by - 1, '#f4f0e8');
  PF(c, [bx + 11, by - 2, bx + 22 - pk * 2, by + 1, bx + 11, by + 3], '#6c6458');
  if (pk) for (let i = 0; i < 3; i++) P(c, 140 + i * 3, 94 + i * 4, '#c8a878');
  if (o.bug) { const u = fr(t * 0.6); c.save(); c.globalAlpha = 1 - u * 0.5; E(c, 186 + u * 30, 100 - u * 22, 3, 2, '#2c2c14'); L(c, 184 + u * 30, 99 - u * 22, 181 + u * 30, 96 - u * 22, '#2c2c14'); c.restore(); }
}
// a statue pair on a stone base (Hachimanbara park): bronze, the rider's sword down onto the seated man's fan
function statue(c, t, o = {}) {
  VG(c, 0, 0, W, 150, o.sky || ['#8cb4d8', '#b8d0e4', '#e0e8ec']); for (let i = 0; i < 8; i++) E(c, 20 + i * 42, 132, 26, 20, '#3c5c3c'); R(c, 0, 140, W, 100, '#8c8c7c'); for (let i = 0; i < 9; i++) R(c, i * 40, 160 + (i % 2) * 20, 30, 1, '#7c7c6c');
  R(c, 92, 128, 136, 26, '#6c6c68'); R(c, 92, 128, 136, 3, '#8c8c88');
  const br = '#4c5c4c', br2 = '#3c4c40', hi = '#7c9078';
  // horse rearing to the left, rider with raised sword
  E(c, 196, 98, 26, 12, br); PF(c, [176, 92, 160, 70, 168, 64, 184, 84], br); E(c, 162, 66, 7, 5, br); L(c, 214, 104, 224, 126, br2, 4); L(c, 204, 106, 210, 126, br2, 4); L(c, 182, 104, 172, 92, br2, 4); L(c, 188, 106, 180, 96, br2, 4); PL(c, [222, 94, 232, 104, 230, 116], br2, 3);
  R(c, 190, 66, 12, 26, br); E(c, 196, 60, 6, 6, br); E(c, 196, 56, 7, 4, hi); L(c, 200, 72, 178, 46, br, 3); L(c, 178, 46, 150, 70, hi, 2);
  // seated man on the stool with a fan raised
  R(c, 116, 98, 22, 30, br); E(c, 127, 90, 7, 7, br); E(c, 127, 86, 7, 4, br2); L(c, 136, 104, 148, 80, br, 3); E(c, 150, 76, 7, 9, hi); R(c, 110, 120, 34, 8, br2);
  for (let i = 0; i < 4; i++) P(c, 120 + i * 24, 92 + (i % 2) * 10, hi);
}

/* ---- cast ---- */
const SHIN_A = { id: 'sh', robe: '#6c2c24', robe2: '#5c1c18', trim: '#e8c848', sash: '#1c1c24', skin: '#e8c098', hair: '#e8c098', hat: 'none', armor: TKD };
const SHIN_R = { id: 'sr', robe: '#6c2c24', robe2: '#5c1c18', trim: '#e8e0d0', sash: '#2c2c24', skin: '#e8c098', hair: '#e8c098', hat: 'none' };
const KEN_A = { id: 'ke', robe: '#2c2c38', robe2: '#1c1c28', trim: '#e8e0d0', sash: '#1c1c24', skin: '#f0d0b0', hair: '#1c1c24', hat: 'zukin', hatCol: '#f0ece4', armor: UES };
const KEN_R = { id: 'kr', robe: '#3c3c4c', robe2: '#2c2c3c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#f0d0b0', hair: '#1c1c24', hat: 'mage' };
const KEN_M = { id: 'km', robe: '#2c2c34', robe2: '#1c1c24', trim: '#ece8e0', sash: '#5c4c3c', skin: '#f0d0b0', hair: '#1c1c24', hat: 'zukin', hatCol: '#ece8e0' };
const KANS = { id: 'ka', robe: '#4c4438', robe2: '#3c3428', trim: '#d8d0c0', sash: '#2c2c2c', skin: '#d8b088', hair: '#5c5c58', hat: 'mage' };
const BABA = { id: 'bb', robe: '#5c3c2c', robe2: '#4c2c1c', trim: '#d8d0c0', sash: '#2c2c2c', skin: '#e0bc98', hair: '#1c1c24', hat: 'mage' };
const KAKI = { id: 'kk', robe: '#2c3c5c', robe2: '#1c2c4c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#e8c8a8', hair: '#1c1c24', hat: 'kabuto', hatCol: '#2c2c34', armor: UES };
const ASHI_T = { id: 'at', robe: '#3c3434', robe2: '#2c2424', trim: '#c85c3c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: TKD };
const ASHI_U = { id: 'au', robe: '#2c3440', robe2: '#1c2430', trim: '#7c9cc8', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: UES };
const HARA = { id: 'hr', robe: '#4c3c2c', robe2: '#3c2c1c', trim: '#c8a048', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: TKD };
// Shingen was a shaved-head lay monk by 1561: no hair, heavy brows, moustache and beard. Kenshin (still Masatora): a white cloth over the head in battle
const shinFace = (o = {}) => samFace({ id: 'sg', skin: '#e8c098', hair: '#2c2018', kimono: '#6c2c24', under: '#e8e0d0', brows: 'sharp', mous: true, beard: true, eyes: o.eyes || 'open', crest: '#e8c848', blink: o.blink, grim: o.grim });
function kenFace(o = {}) { const base = samFace({ id: 'kn', skin: '#f0d0b0', hair: '#1c1c24', kimono: '#2c2c38', under: '#ece8e0', pate: !o.wrap, thin: true, brows: 'sharp', eyes: o.eyes || 'open', crest: '#7c9cc8', blink: o.blink, grim: o.grim });
  if (!o.wrap) return base;
  return SPR('knw' + (o.blink || 0) + (o.eyes || '') + (o.grim ? 'g' : ''), 48, 48, c => { c.drawImage(base, 0, 0); const w = '#f0ece4', w2 = '#c8c4bc';
    E(c, 24, 11, 13, 8, w); R(c, 11, 11, 26, 5, w); R(c, 9, 14, 4, 24, w); R(c, 35, 14, 4, 24, w2); L(c, 13, 15, 35, 15, w2); PF(c, [14, 36, 24, 42, 34, 36, 34, 40, 24, 46, 14, 40], w);
  }); }
const kansFace = (o = {}) => samFace({ id: 'ks', skin: '#d8b088', hair: '#5c5c58', kimono: '#4c4438', under: '#d8d0c0', pate: true, old: true, mous: true, brows: 'soft', eyes: o.eyes || 'narrow', blink: o.blink });
const nobushigeFace = (o = {}) => samFace({ id: 'nsg', skin: '#e8c098', hair: '#1c1814', kimono: '#6c2c24', under: '#e8e0d0', pate: true, brows: 'soft', mous: true, eyes: 'shut', crest: '#e8c848' });
const morozumiFace = (o = {}) => samFace({ id: 'mz', skin: '#d8b088', hair: '#d8d8d0', kimono: '#5c3c2c', under: '#d8d0c0', pate: true, old: true, brows: 'soft', eyes: 'shut' });
const PORTRAITS = {};
