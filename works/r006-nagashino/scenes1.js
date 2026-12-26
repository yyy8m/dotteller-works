/* ================= 歴史 #006 長篠の戦い: helpers, places, cast ================= */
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
function tag(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const s = textSpr(txt, 16, col); R(c, x - 2, y - 2, s.width + 4, 19, bg); TX(c, txt, x, y, col, 16, null); }
// date card: "9月15日" with the era on top and a small sub line
function dateCard(c, t, txt, sub, o = {}) { bgF(c, o.bg || '#1c140c'); R(c, 84, 36, 152, 104, '#e8dcc0'); R(c, 84, 36, 152, 20, '#8c2c1c'); R(c, 88, 60, 144, 76, '#f4ecd8'); const se = textSpr(o.era || '慶長5年', 16, '#f4ecd8'); c.drawImage(se, 160 - se.width / 2, 37); const s = textSpr(txt, 16, '#2c2018'); c.save(); c.translate(160, 92); c.scale(2, 2); c.drawImage(s, -s.width / 2, -9); c.restore(); if (sub) { const s2 = textSpr(sub, 16, '#6c4c2c'); c.drawImage(s2, 160 - s2.width / 2, 114); } }
// hanging paper with vertical text (a poem, a letter)
function scroll(c, x, y, cols, o = {}) { const w = 22 * cols.length + 16, h = o.h || 116; R(c, x - w / 2 - 2, y - 4, w + 4, 6, '#6c4c2c'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); R(c, x - w / 2, y, w, 3, '#d8c8a4'); R(c, x - w / 2 - 2, y + h, w + 4, 6, '#6c4c2c'); cols.forEach((col, i) => { const cx = x + w / 2 - 19 - i * 22; [...col].forEach((ch, k) => { if (k * 16 + 8 < h - 8) TX(c, ch, cx, y + 6 + k * 16, o.ink || '#2c2018', 16, null); }); }); }


// a map of Japan (stylized). o.marks: [[x, y, label, col]], o.hl: highlight the Kinki area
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
function arrowPath(c, pts, k, col = '#c81818', w = 3) { if (k <= 0) return; const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; } let rem = tot * Math.min(1, k), x = pts[0][0], y = pts[0][1], ang = 0; const out = [x, y]; for (let i = 1; i < pts.length && rem > 0; i++) { const d = seg[i - 1], u = Math.min(1, rem / d); x = lerp(pts[i - 1][0], pts[i][0], u); y = lerp(pts[i - 1][1], pts[i][1], u); ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); out.push(x, y); rem -= d; } PL(c, out, col, w); PF(c, [x + Math.cos(ang) * 6, y + Math.sin(ang) * 6, x + Math.cos(ang + 2.4) * 6, y + Math.sin(ang + 2.4) * 6, x + Math.cos(ang - 2.4) * 6, y + Math.sin(ang - 2.4) * 6], col); }
// relationship chart: nodes {k: [x, y, faceSprite|null, name, col]}, edges [[a, b, label, col, dashed]]; o.show: node keys shown (in order), o.k: 0..1 fade for the last
function letter(c, x, y, lines, o = {}) { const w = 20 * lines.length + 20, h = o.h || 96; R(c, x - w / 2 + 3, y + 3, w, h, '#0c0806'); R(c, x - w / 2, y, w, h, o.paper || '#ece0c4'); for (let i = 0; i < 4; i++) R(c, x - w / 2, y + 20 + i * 22, w, 1, '#e0d0b0'); lines.forEach((col, i) => { const cx = x + w / 2 - 22 - i * 20; [...col].forEach((ch, k) => { if (k * 14 + 18 < h) TX(c, ch, cx, y + 6 + k * 14, o.ink || '#2c2018', 12, null); }); }); if (o.seal) { R(c, x - w / 2 + 6, y + h - 22, 16, 16, '#c8281c'); R(c, x - w / 2 + 9, y + h - 19, 10, 10, '#e84c3c'); } }

function rider(c, st, x, y, t, o = {}) { const s = o.s || 1, f = Math.floor(t * 10 + (o.ph || 0)) % 4; c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); c.scale(s, s);
  const hc = o.horse || '#5c3c24'; E(c, 0, -14, 16, 7, hc); PF(c, [12, -18, 22, -30, 26, -28, 18, -12], hc); E(c, 25, -29, 6, 3.4, hc); R(c, 20, -34, 2, 4, hc); L(c, 13, -20, 20, -32, '#2c1c10', 2);
  const lg = [[-10, 6], [-6, -2], [6, 4], [10, -4]]; lg.forEach(([lx, sw], i) => L(c, lx, -9, lx + (f % 2 ? sw : -sw) * 0.6, 2, '#3c2414', 2)); PF(c, [-15, -18, -24, -10 + (f % 2) * 2, -22, -4 + (f % 2) * 2, -15, -14], '#2c1c10');
  c.restore(); robe(c, st, x - 2 * s * (o.flip ? -1 : 1), y - 14 * s, { s: s * 0.8, flip: o.flip, arm: o.arm }); }


/* ---- 川中島: the map of the two rivers (north up). The Sai river along the top, the Chikuma river from the south-west, meeting at the north-east ---- */
function board(c, t, title) { bgF(c, '#141810'); R(c, 20, 40, 280, 106, '#24301c'); R(c, 20, 40, 280, 2, '#3c4c2c'); for (let i = 0; i < 9; i++) R(c, 30 + i * 32, 46, 1, 96, '#2c3824'); if (title) tag(c, 26, 44, title, '#f4ecd8', '#3c2c1c'); }
// a unit block on a board: a short row of figures under a banner colour
function unitBlk(c, x, y, col, t, o = {}) { const n = o.n || 3, s = o.s || 0.5; for (let i = 0; i < n; i++) { const yy = y + (i % 2) * 3; L(c, x - 8 + i * 8, yy - 26, x - 8 + i * 8, yy - 10, '#1c1408'); PF(c, [x - 7 + i * 8, yy - 25, x - 1 + i * 8 + Math.sin(t * 3 + i) , yy - 25, x - 1 + i * 8, yy - 15, x - 7 + i * 8, yy - 15], col); R(c, x - 10 + i * 8, yy - 8, 5, 8, '#1c1c14'); E(c, x - 7.5 + i * 8, yy - 10, 2.2, 2.2, '#d8b088'); } }

// the night view from Saijō-san: dark ridge in front, the plain below, Kaizu castle with its fires and smoke across the valley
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

/* ---- 長篠 ---- */
const TKD = '#a8302c', ODA = '#c8a020', TOK = '#e8e4d8';
// a map label in 16px on a dark plate (keep away from the top-right date card)
function mlab(c, x, y, txt, col = '#f4ecd8', bg = '#1c140c') { const s = textSpr(txt, 16, col); R(c, x - 2, y - 1, s.width + 2, 18, bg); c.drawImage(s, x, y); }
/* the Shitaragahara map (north up): the Toyokawa (Kansa-gawa) from the north-east past Nagashino castle, the Rengo-gawa running north–south,
   the Oda–Tokugawa lines west of it, the Takeda east; Tobigasu-yama south of the castle across the river. o: { sides, arrows: [[pts, k, col]], hl: [names], fence, okazaki } */
const NG = { 長篠城: [232, 80], 鳶ヶ巣山: [276, 116], 設楽原: [150, 106], 岡崎城: [40, 140], 連吾川: [150, 60] };
const TOYO = [[320, 54], [284, 76], [256, 100], [238, 120], [210, 140], [160, 150], [100, 152], [40, 160], [0, 166]];
const RENGO = [[146, 40], [150, 70], [148, 100], [152, 130], [156, 150]];
function nagaMap(c, t, o = {}) {
  bgF(c, '#2c2418'); R(c, 20, 40, 280, 120, '#d8c8a0'); R(c, 20, 40, 280, 2, '#a89870');
  for (let i = 0; i < 14; i++) { const x = 30 + (i * 53) % 260, y = 50 + (i * 37) % 90; PF(c, [x, y + 6, x + 8, y - 2, x + 16, y + 6], '#b8a87c'); }
  c.save(); c.strokeStyle = '#5c84a8'; c.lineWidth = 4; c.beginPath(); TOYO.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.lineWidth = 2; c.beginPath(); RENGO.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.restore();
  const [cx, cy] = NG.長篠城; R(c, cx - 8, cy - 6, 16, 10, '#4c3c2c'); PF(c, [cx - 10, cy - 6, cx, cy - 13, cx + 10, cy - 6], '#2c2018');
  const [tx, ty] = NG.鳶ヶ巣山; PF(c, [tx - 14, ty + 6, tx, ty - 8, tx + 14, ty + 6], '#7c6c4c');
  if (o.okazaki) { const [ox, oy] = NG.岡崎城; R(c, ox - 6, oy - 6, 12, 9, '#4c3c2c'); PF(c, [ox - 8, oy - 6, ox, oy - 12, ox + 8, oy - 6], '#2c2018'); mlab(c, ox - 18, oy + 4, '岡崎城'); }
  if (o.sides) { for (let i = 0; i < 5; i++) { R(c, 118, 56 + i * 18, 22, 8, i < 3 ? ODA : TOK); R(c, 168, 60 + i * 17, 20, 8, TKD); } if (o.fence) for (let y = 50; y < 146; y += 4) R(c, 141, y, 2, 2, '#3c2c1c'); }
  if (o.siege) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; R(c, cx + Math.cos(a) * 22 - 4, cy + Math.sin(a) * 16 - 3, 8, 6, TKD); }
  for (const [pts, k, col] of (o.arrows || [])) arrowPath(c, pts, k, col || '#c81818', 3);
  const L0 = o.labels || ['長篠城']; for (const n of L0) { const p = NG[n]; if (!p) continue; const s = textSpr(n, 16, '#f4ecd8'); mlab(c, Math.min(p[0] - s.width / 2, 296 - s.width), p[1] + 8, n); }
}
// the fortified line seen from the side (looking north): Takeda side on the right; o: { smoke (0..1), riders: k (0..1 charge from the right), build (0..1 how much is built), guns, fog }
function fenceView(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.sky || ['#8cacc8', '#c8d4d8', '#e8e0cc']); PF(c, [0, 100, 80, 76, 170, 90, 250, 70, 320, 84, 320, 110, 0, 110], '#6c7c6c');
  R(c, 0, 108, W, 132, '#5c6c3c');
  R(c, 168, 126, 40, 8, '#5c84a8'); R(c, 160, 132, 60, 6, '#4c7498'); // the Rengo-gawa
  const b = o.build == null ? 1 : o.build;
  PF(c, [0, 108, 150, 108, 166, 132, 0, 132], '#6c5c3c'); // the cut bank
  for (let k = 0; k < 3; k++) { const x = 30 + k * 34; if (b > k / 3) PF(c, [x, 112, x + 14, 98, x + 28, 112], '#7c6844'); } // three earth walls
  const nf = Math.floor(b * 14); for (let i = 0; i < nf; i++) { const x = 118 + i * 3.2; L(c, x, 112, x, 86, '#6c4c2c', 2); } if (b > 0.5) { L(c, 116, 92, 160, 92, '#7c5c34', 2); L(c, 116, 102, 160, 102, '#7c5c34', 2); }
  if (o.guns) for (let i = 0; i < 5; i++) { const x = 46 + i * 18; robe(c, ASHI_O, x, 112, { s: 0.55, arm: 'reach' }); L(c, x + 4, 92, x + 14, 92, '#2c2018', 2); if (o.fire && Math.sin(t * 6 + i * 1.3) > 0.7) { R(c, x + 14, 90, 3, 3, '#f8e070'); } }
  for (let i = 0; i < 4; i++) hata(c, 20 + i * 26, 60 + (i % 2) * 4, t, i, i % 2 ? ODA : TOK, 0.7);
  if (o.riders != null) { const k = o.riders; for (let i = 0; i < 4; i++) rider(c, ASHI_T, lerp(360 + i * 30, 214 + i * 22, k), 134 + (i % 2) * 8, t * 1.6 + i, { s: 0.8, flip: true, horse: i % 2 ? '#5c3c24' : '#7c5c3c' }); for (let i = 0; i < 3; i++) hata(c, lerp(380, 250, k) + i * 26, 78, t, i + 5, TKD, 0.7); }
  if (o.smoke) { c.save(); for (let i = 0; i < 12; i++) { const u = (t * 0.15 + i / 12) % 1; c.globalAlpha = 0.6 * (1 - u) * o.smoke; E(c, 120 + i * 10 + u * 30, 90 - u * 30, 10 + u * 22, 6 + u * 12, '#e8e8e0'); } c.restore(); }
  if (o.fog) fog(c, t, o.fog, 60, 200);
}
// Nagashino castle on its cliff above two rivers. o: { siege, fire (the granary), night }
function nagaCastle(c, t, o = {}) {
  VG(c, 0, 0, W, 130, o.night ? ['#080a14', '#141a2c', '#24283c'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  PF(c, [60, 150, 90, 92, 230, 92, 260, 150], o.night ? '#1c2014' : '#4c5c3c'); R(c, 0, 140, W, 100, o.night ? '#141a24' : '#4c7c9c'); for (let i = 0; i < 8; i++) R(c, ((i * 53 + t * 10) % 360) - 20, 146 + (i % 4) * 8, 26, 1, '#8cb4cc');
  R(c, 110, 74, 100, 20, o.night ? '#3c3428' : '#8c7c5c'); for (let i = 0; i < 10; i++) R(c, 112 + i * 10, 70, 6, 6, o.night ? '#3c3428' : '#8c7c5c'); R(c, 140, 54, 40, 20, o.night ? '#4c4030' : '#a89068'); PF(c, [134, 54, 160, 42, 186, 54], '#3c2c1c');
  for (let i = 0; i < 3; i++) hata(c, 120 + i * 34, 30, t, i, TOK, 0.6);
  if (o.fire) { glow(c, 200, 80, 30, 20, '#f86020', 0.5); for (let i = 0; i < 5; i++) PF(c, [192 + i * 4, 80, 194 + i * 4, 66 - 6 * Math.sin(t * 8 + i), 196 + i * 4, 80], '#f8a030'); }
  if (o.siege) { for (let i = 0; i < 7; i++) hata(c, 10 + i * 12, 96 + (i % 2) * 6, t, i, TKD, 0.6); for (let i = 0; i < 6; i++) hata(c, 250 + i * 12, 96 + (i % 2) * 6, t, i + 3, TKD, 0.6); }
}
// an old book lying open with a title slip: o.title (vertical), o.lines (vertical columns), o.x
function book(c, t, o = {}) { bgF(c, '#1c140c'); const x = o.x || 160; R(c, x - 110, 64, 220, 84, '#3c2c1c'); R(c, x - 106, 66, 104, 80, '#ece0c4'); R(c, x + 2, 66, 104, 80, '#e4d8bc'); R(c, x - 2, 64, 4, 84, '#2c2018');
  if (o.title) { R(c, x + 74, 70, 26, 72, '#f4ecd8'); [...o.title].slice(0, 4).forEach((ch, k) => TX(c, ch, x + 79, 72 + k * 17, '#2c2018', 16, null)); }
  if (o.title2) { R(c, x - 100, 70, 26, 72, '#f4ecd8'); [...o.title2].slice(0, 5).forEach((ch, k) => TX(c, ch, x - 95, 68 + k * 14, '#2c2018', 16, null)); }
  (o.lines || []).forEach((col, i) => [...col].slice(0, 4).forEach((ch, k) => TX(c, ch, x - 24 - i * 20, 72 + k * 17, '#2c2018', 16, null)));
}
// a Meiji schoolbook page: a picture of three rows of gunners
function textbook(c, t) { bgF(c, '#1c1810'); R(c, 60, 54, 200, 96, '#f0e8d0'); R(c, 60, 54, 200, 3, '#8c7c5c'); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) robe(c, ASHI_O, 100 + i * 22 + r * 6, 92 + r * 18, { s: 0.38, arm: r === 0 ? 'aim' : null }); for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = 0.5; E(c, 120 + i * 22, 78, 6, 4, '#a8a8a0'); c.restore(); } }
// a field council inside the curtain
function council(c, t, o = {}) { honjin(c, t, { side: 'tkd', sky: o.night ? ['#141a2c', '#24283c', '#3c3448'] : undefined }); for (let i = 0; i < 5; i++) { shogi(c, 60 + i * 50, 168); robe(c, i === 2 ? KATSU : KAROU, 60 + i * 50, 166, { s: 0.9 }); } }

/* ---- cast ---- */
const KATSU = { id: 'ky', robe: '#6c2c24', robe2: '#5c1c18', trim: '#e8c848', sash: '#1c1c24', skin: '#e8c098', hair: '#1c1814', hat: 'mage', armor: TKD };
const KAROU = { id: 'kr6', robe: '#4c3c2c', robe2: '#3c2c1c', trim: '#d8d0c0', sash: '#2c2c2c', skin: '#d8b088', hair: '#5c5c58', hat: 'mage', armor: TKD };
const NOBU = { id: 'nb', robe: '#2c2c38', robe2: '#1c1c28', trim: '#e8c848', sash: '#1c1c24', skin: '#f0d0b0', hair: '#1c1c24', hat: 'mage', armor: ODA };
const IEYA = { id: 'iy', robe: '#3c4c2c', robe2: '#2c3c1c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#e8c8a0', hair: '#1c1c24', hat: 'mage', armor: TOK };
const SUNE = { id: 'sn', robe: '#4c3c2c', robe2: '#3c2c1c', trim: '#c8b888', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'mage' };
const SADA = { id: 'sd', robe: '#2c3c4c', robe2: '#1c2c3c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#e8c8a8', hair: '#1c1c24', hat: 'mage', armor: TOK };
const SAKAI = { id: 'sk', robe: '#3c4c2c', robe2: '#2c3c1c', trim: '#e8e0d0', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'kabuto', hatCol: '#2c2c34', armor: TOK };
const ASHI_O = { id: 'ao', robe: '#3c3828', robe2: '#2c2818', trim: '#c8a020', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa' };
const ASHI_T = { id: 'at', robe: '#3c3434', robe2: '#2c2424', trim: '#c85c3c', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: TKD };
const YAMA = { id: 'ym', robe: '#a8302c', robe2: '#8c201c', trim: '#e8c848', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'kabuto', hatCol: '#a8302c', armor: TKD };
const katsuFace = (o = {}) => samFace({ id: 'kyf', skin: '#e8c098', hair: '#1c1814', kimono: '#6c2c24', under: '#e8e0d0', pate: true, brows: 'sharp', eyes: o.eyes || 'open', crest: '#e8c848', blink: o.blink, grim: o.grim });
const nobuFace = (o = {}) => samFace({ id: 'nbf', skin: '#f0d0b0', hair: '#1c1c24', kimono: '#2c2c38', under: '#ece8e0', pate: true, thin: true, brows: 'sharp', mous: true, eyes: o.eyes || 'narrow', crest: '#e8c848', blink: o.blink });
const ieyaFace = (o = {}) => samFace({ id: 'iyf', skin: '#e8c8a0', hair: '#1c1c24', kimono: '#3c4c2c', under: '#e8e0d0', pate: true, brows: 'soft', eyes: o.eyes || 'open', crest: '#e8e0d0', blink: o.blink });
const suneFace = (o = {}) => samFace({ id: 'snf', skin: '#d8b088', hair: '#1c1814', kimono: '#4c3c2c', under: '#d8d0c0', pate: true, brows: 'sharp', mous: true, eyes: o.eyes || 'wide', blink: o.blink, grim: o.grim });
const PORTRAITS = {};
const KAME = { id: 'km6', robe: '#c86c7c', robe2: '#a84c5c', trim: '#f4ecd8', sash: '#e8c848', skin: '#f0d0b0', hair: '#1c1c24', hat: 'bun' };
// a tatami hall (a council, a sickroom). o.day, o.lamp
function hall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, o.day ? '#6c5438' : '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = 8 + i * 52; R(c, x, 14, 46, 96, o.day ? '#e8dcc0' : '#b8a888'); for (let k = 1; k < 4; k++) R(c, x, 14 + k * 24, 46, 1, '#8c7c64'); R(c, x + 22, 14, 2, 96, '#8c7c64'); }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, 76, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, 76, '#6c6444'); R(c, 0, 150, W, 1, '#6c6444');
  if (o.lamp !== false && !o.day) { R(c, 286, 92, 4, 24, '#3c2c1c'); R(c, 280, 80, 16, 14, '#f4e0a8'); glow(c, 288, 88, 50, 40, '#f8d888', 0.25); }
}
