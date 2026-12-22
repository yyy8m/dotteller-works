/* ================= 歴史 #004 桜田門外の変: helpers, maps, cast (helpers shared with 歴史 #001〜#003) ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = "#f8e8b0", bg = "#000000") { y = Math.max(y, 44); x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y = 46, col = '#f8e8b0') => plate(c, 40, y, txt, col);
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function bgF(c, col) { c.drawImage(cached('bgF4' + col, () => { const [cv, x] = mk(W, H); const [r0, g0, b0] = hex(col), sh = (k, a = 0) => 'rgb(' + Math.min(255, Math.round(r0 * k + a)) + ',' + Math.min(255, Math.round(g0 * k + a)) + ',' + Math.min(255, Math.round(b0 * k + a + 4)) + ')'; VG(x, 0, 0, W, H, [sh(1.9, 18), sh(1.2, 6), sh(0.7)]); for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, sh(1.25, 10)); for (let i = 0; i < 14; i++) R(x, 0, 30 + i * 9 + (i % 3), W, 1, sh(1.45, 12)); return cv; }), 0, 0); }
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


/* ---- 桜田門外: snow, the gate, the procession ---- */
const HIK = '#a8302c', MITO = '#2c4c7c';
// falling snow: n flakes, a = alpha; big flakes nearer
function snowF(c, t, n = 50, a = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const sp = 14 + (i % 4) * 7, x = ((hash(i * 7) * 360 + Math.sin(t * 0.8 + i) * 8 + t * 6) % 360) - 20, y = (hash(i * 11) * 260 + t * sp) % 250 - 10, s = i % 5 === 0 ? 2 : 1; R(c, x, y, s, s, '#f4f6fa'); } c.restore(); }
// a layer of snow on the ground from y0 down, with drifts
function snowGround(c, y0, o = {}) { R(c, 0, y0, W, H - y0, o.col || '#e4e8ee'); for (let i = 0; i < 12; i++) E(c, i * 30 + (i % 3) * 6, y0 + 2, 18, 3, o.col2 || '#f4f6fa'); for (let i = 0; i < 16; i++) R(c, (i * 41) % 320, y0 + 10 + (i * 13) % 60, 6, 1, '#c8d0dc'); }
// the Sakurada gate seen from outside: the moat, stone walls, the low kōrai gate; snow on every roof
// o.crowd: onlookers on the left; o.proc: 0..1 the procession comes in from the left; o.empty: nobody (afternoon after); o.foot: trampled snow; o.dawn
function gateView(c, t, o = {}) {
  VG(c, 0, 0, W, 130, o.dawn ? ['#3c4458', '#7c8498', '#b8bccc'] : ['#7c8494', '#a8aeb8', '#cfd3da']);
  PF(c, [0, 70, 60, 62, 140, 66, 200, 58, 320, 64, 320, 110, 0, 110], '#9ca2ac'); // far trees in the snow haze
  R(c, 170, 54, 150, 56, '#8c8c88'); for (let r = 0; r < 7; r++) for (let k = 0; k < 10; k++) R(c, 170 + k * 16 + (r % 2) * 8, 56 + r * 8, 15, 7, r % 2 ? '#9a9a96' : '#868682'); R(c, 170, 52, 150, 4, '#f4f6fa'); // stone wall
  R(c, 200, 74, 64, 36, '#2c2420'); R(c, 206, 78, 52, 32, '#3c3028'); R(c, 230, 78, 4, 32, '#1c1410'); R(c, 196, 66, 72, 8, '#2c2c30'); PF(c, [192, 68, 232, 56, 272, 68], '#3c3c44'); PF(c, [192, 67, 232, 55, 272, 67, 268, 64, 232, 53, 196, 64], '#f4f6fa'); // the gate
  R(c, 0, 108, 172, 6, '#5c6c78'); R(c, 0, 106, 172, 2, '#f4f6fa'); // the moat edge
  snowGround(c, 112);
  if (o.foot) for (let i = 0; i < 40; i++) { const x = (hash(i * 3) * 300) + 10, y = 120 + hash(i * 5) * 100; E(c, x, y, 3, 1.5, '#b8c0cc'); }
  if (o.crowd) for (let i = 0; i < 7; i++) { const x = 18 + i * 22, y = 150 + (i % 2) * 6; robe(c, i % 2 ? TOWN_A : TOWN_B, x, y, { arm: i === 2 || i === 5 ? 'reach' : null }); if (i % 3 === 0) { L(c, x + 6, y - 50, x + 6, y - 30, '#3c2c1c'); PF(c, [x - 8, y - 48, x + 6, y - 56, x + 20, y - 48], '#c8a868'); } }
  if (o.proc != null) procession(c, t, lerp(-260, 60, o.proc), 150, { s: 0.9, n: 12 });
}
// a palanquin (norimono / kago): o.empty, o.door (open), s scale
function kago(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s);
  L(c, -40, -26, 40, -26, '#2c1c10', 3); R(c, -18, -34, 36, 6, '#2c2420'); R(c, -16, -28, 32, 26, '#5c3c24'); R(c, -14, -26, 28, 22, '#6c4c2c'); R(c, -6, -22, 12, 12, o.door ? '#140c08' : '#c8b088'); R(c, -16, -2, 32, 3, '#2c1c10');
  if (o.snow) R(c, -18, -36, 36, 2, '#f4f6fa'); c.restore(); }
// the procession, walking right: guards in rain capes with jingasa, a spear, the palanquin with bearers; x = head of the line
function procession(c, t, x0, y, o = {}) { const s = o.s || 1, n = o.n || 10, f = Math.floor(t * 4) % 4;
  for (let i = 0; i < n; i++) { const x = x0 - i * 22 * s; if (i === 5) { kago(c, x, y - 8 * s, s, { snow: true }); for (const dx of [-30, 30]) robe(c, BEARER, x + dx * s, y, { s: s * 0.9, f }); continue; } robe(c, GUARD, x, y, { s, f, arm: i === 1 ? 'staff' : null }); }
}
// the area around the gate, from above: the moat, Ii's residence, the Kitsuki residence, the gate; o.route 0..1, o.hl names, o.attack 0..1 (arrows from four sides), o.snow
const EDO = { 彦根藩邸: [70, 64], 杵築藩邸: [160, 112], 桜田門: [234, 118], 江戸城: [270, 64] };
const ROUTE = [[86, 72], [120, 96], [160, 112], [222, 118]];
function edoMap(c, t, o = {}) {
  bgF(c, '#2c2418'); R(c, 8, 30, 304, 120, o.snow ? '#e8eaee' : '#d8c8a0');
  PF(c, [200, 30, 312, 30, 312, 150, 252, 150, 248, 124, 222, 108, 206, 70], '#7ca0b8'); PF(c, [216, 30, 312, 30, 312, 134, 264, 132, 256, 104, 226, 76], o.snow ? '#d8dce4' : '#b8a880'); // moat, the castle ground
  for (let r = 0; r < 6; r++) for (let k = 0; k < 12; k++) { const x = 14 + k * 17 + (r % 2) * 6, y = 36 + r * 19; if (x > 196 - r * 2 || (x > 40 && x < 100 && y > 40 && y < 86) || (x > 136 && x < 184 && y > 92)) continue; R(c, x, y, 12, 11, o.snow ? '#c8ccd6' : '#c4b48c'); R(c, x, y, 12, 2, o.snow ? '#f4f6fa' : '#b0a078'); }
  tag(c, 244, 58, '江戸城', '#f4ecd8', '#5c3c1c');
  R(c, 54, 50, 34, 28, '#8c6c4c'); R(c, 56, 52, 30, 24, o.snow ? '#f4f6fa' : '#c8b088'); R(c, 146, 100, 28, 22, '#6c5c4c'); R(c, 148, 102, 24, 18, o.snow ? '#f4f6fa' : '#c0b090'); R(c, 228, 112, 12, 12, '#2c2420');
  PL(c, [86, 72, 120, 96, 160, 112, 222, 118], '#a8845c', 3);
  if (o.route) arrowPath(c, ROUTE, o.route, HIK);
  if (o.attack) { const k = o.attack; for (const [a, b] of [[[184, 70], [176, 104]], [[200, 150], [184, 118]], [[132, 150], [172, 120]], [[150, 64], [174, 104]]]) arrowPath(c, [a, b], k, MITO, 2); }
  if (o.dot != null) { const p = o.dot; let x, y; const seg = ROUTE.length - 1, q = Math.min(seg - 1e-6, p * seg), i = Math.floor(q), u = q - i; x = lerp(ROUTE[i][0], ROUTE[i + 1][0], u); y = lerp(ROUTE[i][1], ROUTE[i + 1][1], u); R(c, x - 6, y - 4, 12, 8, '#1c1c14'); R(c, x - 5, y - 3, 10, 6, HIK); }
  for (const n of (o.hl || Object.keys(EDO))) { const [x, y] = EDO[n]; if (n === '江戸城') continue; const w = textSpr(n, 12, '#fff').width; tag(c, n === '桜田門' ? x - 18 : n === '杵築藩邸' ? x - w - 18 : x - w / 2, n === '彦根藩邸' ? y - 26 : n === '桜田門' ? y - 30 : n === '杵築藩邸' ? y - 4 : y + 14, n, '#f4ecd8', n === '彦根藩邸' ? HIK : '#5c3c1c'); }
  if (o.snow) snowF(c, t, 30, 0.8);
}
// a bukan (a printed guide to the daimyō: crests, retinues)
function bukan(c, x, y, o = {}) { R(c, x - 46, y + 3, 92, 64, '#0c0806'); R(c, x - 46, y, 92, 64, '#e8dcc0'); R(c, x - 1, y, 2, 64, '#a89878'); R(c, x - 46, y, 4, 64, '#3c4c6c');
  for (let i = 0; i < 2; i++) { const cx = x - 22 + i * 46; E(c, cx, y + 16, 9, 9, '#2c2018'); E(c, cx, y + 16, 7, 7, '#e8dcc0'); if (i === 0) { R(c, cx - 1, y + 9, 2, 14, '#2c2018'); R(c, cx - 7, y + 15, 14, 2, '#2c2018'); } else { E(c, cx, y + 16, 3, 3, '#2c2018'); } for (let k = 0; k < 4; k++) R(c, cx - 14, y + 32 + k * 7, 28 - (k % 2) * 8, 2, '#8c7c64'); }
  if (o.label) tag(c, x - 18, y - 16, '武鑑', '#f4ecd8', '#3c4c6c'); }
// a sword hilt in a bag (tsuka-bukuro) against the snow; o.bare: the bag removed
function swordBag(c, cx, cy, o = {}) { const s = o.s || 1; c.save(); c.translate(cx, cy); c.rotate(-0.35); c.scale(s, s);
  R(c, -90, -5, 110, 10, '#1c1410'); R(c, -88, -3, 106, 6, '#2c2420'); R(c, 18, -9, 6, 18, '#8c7c4c'); // scabbard, guard
  if (o.bare) { R(c, 24, -6, 56, 12, '#e8e0d0'); for (let k = 0; k < 7; k++) PF(c, [28 + k * 7, -6, 32 + k * 7, 0, 28 + k * 7, 6], '#2c2c3c'); }
  else { R(c, 22, -9, 64, 18, '#6c6450'); R(c, 22, -9, 64, 3, '#8c8470'); L(c, 34, -9, 34, 9, '#4c4434'); L(c, 70, -9, 72, 9, '#4c4434'); R(c, 82, -4, 10, 2, '#4c4434'); R(c, 88, -6, 3, 12, '#4c4434'); }
  if (o.sheath) { R(c, -90, -7, 108, 14, '#6c6450'); R(c, -90, -7, 108, 3, '#8c8470'); }
  c.restore(); }
// a gravestone with a date (vertical)
function grave(c, x, y, cols, o = {}) { R(c, x - 26, y + 100, 52, 10, '#6c6c68'); R(c, x - 20, y + 4, 40, 98, '#4c4c4c'); R(c, x - 18, y, 36, 98, '#8c8c88'); PF(c, [x - 20, y + 2, x, y - 10, x + 20, y + 2], '#7c7c78'); cols.forEach((col, i) => { const cx = x + (cols.length - 1) * 7 - i * 14 - 6; [...col].forEach((ch, k) => TX(c, ch, cx, y + 6 + k * 13, o.ink || '#2c2c2c', 12, null)); }); }
// a wooden board count (a tally): label, n, col
function counter(c, x, y, lbl, n, col = '#f8e070') { const w = Math.max(112, lbl.length * 16 + 18); R(c, x, y, w, 48, '#141008'); R(c, x + 2, y + 2, w - 4, 44, '#2c2418'); TX(c, lbl, x + 8, y + 3, '#f4ecd8', 16, null); const s = textSpr(n, 16, col); c.save(); c.translate(x + w - 8 - s.width * 1.5, y + 21); c.scale(1.5, 1.5); c.drawImage(s, 0, 0); c.restore(); } // 連絡102: label 16px, box fits the words

/* ---- cast ---- */
const NAO = { id: 'no', robe: '#3c2c2c', robe2: '#2c1c1c', trim: '#e8e0c8', sash: '#1c1c24', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' };
const NARI = { id: 'nr', robe: '#2c3c4c', robe2: '#1c2c3c', trim: '#d8d0c0', sash: '#1c1c24', skin: '#e8c4a0', hair: '#d8d8d0', hat: 'mage' };
const RONIN = { id: 'rn', robe: '#2c2c34', robe2: '#1c1c24', trim: '#8c8c98', sash: '#5c4c3c', skin: '#e8c098', hair: '#1c1c24', hat: 'mage' };
const MITO_R = { id: 'mr', robe: '#2c4c7c', robe2: '#1c3458', trim: '#a8b8d0', sash: '#5c4c3c', skin: '#e8c098', hair: '#1c1c24', hat: 'mage' };
const RONIN_S = { id: 'rs', robe: '#3c3428', robe2: '#2c2418', trim: '#a8987c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'mage' };
const GUARD = { id: 'gd', robe: '#7c7458', robe2: '#6c6448', trim: '#4c4434', sash: '#3c3424', skin: '#e8c098', hair: '#1c1c24', hat: 'jingasa', hatCol: '#2c2c30' };
const BEARER = { id: 'br', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'mage' };
const SIDE = { id: 'sd', robe: '#4c4438', robe2: '#3c3428', trim: '#d8d0c0', sash: '#1c1c24', skin: '#ecc8a4', hair: '#1c1c24', hat: 'mage' };
const TOWN_A = { id: 'ta', robe: '#6c5c3c', robe2: '#5c4c2c', trim: '#c8b890', sash: '#3c2c1c', skin: '#e8c098', hair: '#1c1c24', hat: 'mage' };
const TOWN_B = { id: 'tb', robe: '#5c6c7c', robe2: '#4c5c6c', trim: '#d8d0c0', sash: '#2c2c3c', skin: '#ecc8a4', hair: '#1c1c24', hat: 'bun' };
const naoFace = (o = {}) => samFace({ id: 'na', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#3c2c2c', under: '#e8e0c8', pate: true, brows: 'soft', eyes: o.eyes || 'narrow', crest: '#e8e0c8', blink: o.blink, grim: o.grim });
const nariFace = (o = {}) => samFace({ id: 'nr', skin: '#e8c4a0', hair: '#1c1c24', kimono: '#2c3c4c', under: '#e8e0d0', pate: true, old: true, brows: 'sharp', mous: true, beard: true, eyes: o.eyes || 'open', crest: '#e8e0c8', blink: o.blink, grim: o.grim });
const keiFace = (o = {}) => samFace({ id: 'kk', skin: '#f4d4b0', hair: '#1c1c24', kimono: '#4c3c5c', under: '#f4ecd8', pate: true, thin: true, brows: 'sharp', eyes: o.eyes || 'open', crest: '#e8e0c8', blink: o.blink });
const tomiFace = (o = {}) => samFace({ id: 'tm', skin: '#f8dcc0', hair: '#1c1c24', kimono: '#5c4c2c', under: '#f4ecd8', forelock: true, brows: 'soft', eyes: o.eyes || 'open', crest: '#e8c848', blink: o.blink });
const kaneFace = (o = {}) => samFace({ id: 'kn', skin: '#e8c098', hair: '#1c1c24', kimono: '#2c2c34', under: '#d8d0c0', pate: true, brows: 'sharp', mous: true, eyes: o.eyes || 'open', blink: o.blink, grim: o.grim });
const takaFace = (o = {}) => samFace({ id: 'tk', skin: '#e0bc98', hair: '#1c1c24', kimono: '#34343c', under: '#d8d0c0', pate: true, thin: true, brows: 'sharp', eyes: o.eyes || 'narrow', blink: o.blink });
const sekiFace = (o = {}) => samFace({ id: 'sk', skin: '#ecc4a0', hair: '#1c1c24', kimono: '#2c3440', under: '#d8d0c0', pate: true, brows: 'sharp', eyes: o.eyes || 'open', blink: o.blink, grim: o.grim });
const ariFace = (o = {}) => samFace({ id: 'ar', skin: '#d8b088', hair: '#1c1c24', kimono: '#3c3428', under: '#e0d8c8', pate: true, thin: true, brows: 'sharp', eyes: o.eyes || 'wide', blink: o.blink, grim: o.grim });
const utsuFace = (o = {}) => samFace({ id: 'ut', skin: '#ecc8a4', hair: '#1c1c24', kimono: '#4c4438', under: '#d8d0c0', pate: true, brows: 'soft', eyes: o.eyes || 'open', blink: o.blink });
const ogaFace = (o = {}) => samFace({ id: 'og', skin: '#e0b890', hair: '#1c1c24', kimono: '#6c6448', under: '#d8d0c0', pate: true, brows: 'sharp', mous: true, eyes: o.eyes || 'narrow', blink: o.blink, grim: true });
const PORTRAITS = {
  ogawara: p => withMouth('pmog', ogaFace({ blink: p.blink }), p, 23, 29),
};
// a plain snowy backdrop for close shots: grey sky, the castle wall far off, trampled snow
function snowBg(c, t) { VG(c, 0, 0, W, 120, ['#6c7484', '#9ca4b0', '#c4c8d0']); R(c, 0, 72, W, 40, '#8c8c88'); for (let r = 0; r < 5; r++) for (let k = 0; k < 21; k++) R(c, k * 16 + (r % 2) * 8, 74 + r * 8, 15, 7, r % 2 ? '#9a9a96' : '#868682'); R(c, 0, 70, W, 4, '#f4f6fa'); snowGround(c, 112); for (let i = 0; i < 24; i++) E(c, hash(i * 3) * 320, 124 + hash(i * 7) * 100, 4, 2, '#b8c0cc'); }
