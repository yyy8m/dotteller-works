/* ================= 都市伝説 #016 巨頭オ: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const cap = (c, txt, y, col = '#f8e8b0') => plate(c, 40, y, txt, col);
function yearFlash(c, t, t0, year, x = 216, y = 10, sub, dur = 5) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)) * (1 - sg(t, t0 + dur, t0 + dur + 0.4)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function bgF(c, col) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, c2); return cv; }), 0, 0); }
function mountainRoad(c, t, o = {}) {
  const v = o.v || 0, day = !!o.day;
  if (day) VG(c, 0, 0, W, 150, ['#7ca8d0', '#a8c8e0', '#d8e4e0']); else nightSky(c, t, 150);
  for (let i = 0; i < 6; i++) { const x = ((i * 70 - t * v * 0.2) % 420 + 420) % 420 - 50; PF(c, [x - 60, 120, x, 60 + (i % 3) * 10, x + 60, 120], day ? '#5c7c5c' : '#141c20'); } // far ridges
  R(c, 0, 118, W, 32, day ? '#3c5c34' : '#0c1210');
  for (let i = 0; i < 14; i++) { const x = ((i * 31 - t * v) % 434 + 434) % 434 - 40, h = 34 + (i * 13 % 20); PF(c, [x - 9, 132, x, 132 - h, x + 9, 132], day ? '#2c4c2c' : '#0a100c'); R(c, x - 1, 128, 2, 6, day ? '#3c2c1c' : '#0a0a08'); }
  R(c, 0, 132, W, 18, day ? '#8c8474' : '#1c1c20'); if (!day) for (let i = 0; i < 6; i++) { const x = ((i * 60 - t * v) % 360 + 360) % 360 - 20; R(c, x, 140, 20, 1, '#3c3c40'); }
  if (o.fog) { c.save(); c.globalAlpha = 0.18; for (let i = 0; i < 4; i++) E(c, (i * 110 + t * 6) % 420 - 50, 118 + i * 3, 90, 10, '#c8ccd4'); c.restore(); }
}
function car(c, x, y, t, o = {}) {
  const col = o.col || '#c8c4bc', dk = shadeCol(col, 0.75), dir = o.flip ? -1 : 1, bump = o.v ? (Math.floor(t * 10) % 2) : 0;
  if (o.lights) { c.save(); c.globalAlpha = 0.25; PF(c, [x + 30 * dir, y - 12, x + 150 * dir, y - 34, x + 150 * dir, y + 6], '#f8f0c8'); c.restore(); }
  c.save(); c.translate(x, y - bump); if (o.flip) c.scale(-1, 1);
  R(c, -32, -16, 64, 11, col); R(c, -32, -6, 64, 2, dk); PF(c, [-20, -16, -14, -27, 14, -27, 22, -16], dk); R(c, -14, -25, 13, 8, o.dark ? '#141820' : '#8cacc8'); R(c, 1, -25, 13, 8, o.dark ? '#141820' : '#8cacc8'); R(c, 28, -14, 4, 3, o.lights ? '#f8f0c8' : '#c8c0a8'); R(c, -32, -14, 3, 3, '#c83c3c');
  for (const wx of [-20, 20]) { E(c, wx, -4, 6, 6, '#141414'); E(c, wx, -4, 2.5, 2.5, '#a8a8b0'); }
  c.restore();
}
const actor = (c, st, x, y, t, name, o = {}) => actFig(c, st, x, y, t, name, o);
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function fog(c, t, k = 1, y0 = 40) { if (k <= 0) return; c.save(); for (let i = 0; i < 7; i++) { c.globalAlpha = 0.16 * k; E(c, ((i * 83 + t * (6 + i)) % 460) - 70, y0 + i * 16, 110, 14 + (i % 3) * 4, '#d8dce4'); } c.globalAlpha = 0.18 * k; R(c, 0, 0, W, H, '#c8ccd4'); c.restore(); }
function motes(c, t, col = '#c8d0d8', n = 10) { for (let i = 0; i < n; i++) { const u = fr(t * 0.06 + i / n); P(c, 20 + hash(i * 3) * 280, 20 + (1 - u) * 120, DA(col, 0.4 + 0.4 * Math.sin(t * 2 + i))); } }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- the big-headed villagers: a thin body in faded work clothes, a head two-and-a-half times too big that sways left-right on a thin neck.
   o.s scale, o.ph phase, o.sw sway amount (rad), o.a alpha, o.walk (feet move), o.face 'blank'|'smile', o.dark (night silhouette) ---- */
function kyotoBody(col, dark) { return SPR('kyB' + col + (dark ? 'd' : ''), 26, 48, c => {
  const sk = dark ? '#1c1c20' : '#c8b8a0', cl = dark ? '#141418' : col, cl2 = dark ? '#0c0c10' : shadeCol(col, 0.8);
  R(c, 12, 0, 3, 7, sk); // the thin neck
  PF(c, [7, 7, 19, 7, 20, 30, 6, 30], cl); PF(c, [13, 7, 19, 7, 20, 30, 13, 30], cl2); // body
  L(c, 7, 9, 4, 28, cl, 3); L(c, 19, 9, 22, 28, cl, 3); E(c, 4, 29, 1.6, 1.6, sk); E(c, 22, 29, 1.6, 1.6, sk); // long arms hanging
  R(c, 8, 30, 4, 16, dark ? '#0c0c10' : '#3c3830'); R(c, 14, 30, 4, 16, dark ? '#0c0c10' : '#3c3830'); R(c, 7, 45, 5, 3, '#1c1814'); R(c, 14, 45, 5, 3, '#1c1814');
}); }
function kyotoHead(face, dark) { return SPR('kyH' + face + (dark ? 'd' : ''), 40, 40, c => {
  const sk = dark ? '#1c1c22' : '#d8c4a8', sk2 = dark ? '#121216' : '#b8a488';
  E(c, 20, 21, 18, 19, sk2); E(c, 19.5, 20.5, 17.5, 18.5, sk); // the huge round head
  PF(c, [4, 16, 8, 6, 20, 2, 32, 6, 36, 16, 30, 10, 20, 8, 10, 10], dark ? '#08080a' : '#3c3428'); // thin hair
  if (dark) { R(c, 12, 20, 3, 2, '#c8c8c0'); R(c, 25, 20, 3, 2, '#c8c8c0'); return; }
  R(c, 11, 19, 5, 3, '#1c1814'); R(c, 24, 19, 5, 3, '#1c1814'); P(c, 12, 19, '#5c5448'); P(c, 25, 19, '#5c5448'); // small far-apart eyes
  L(c, 20, 22, 19, 28, sk2);
  if (face === 'smile') { PL(c, [12, 31, 16, 34, 24, 34, 28, 31], '#5c3428', 1); } else R(c, 16, 32, 8, 1, '#5c3428');
}); }
function kyoto(c, x, y, t, o = {}) {
  const s = o.s || 1, ph = o.ph || 0, sw = (o.sw == null ? 0.35 : o.sw) * Math.sin(t * 1.6 + ph), col = o.col || '#7c7c6c';
  c.save(); c.globalAlpha = o.a == null ? 1 : o.a; c.translate(x, y); c.scale(s, s);
  const bob = o.walk ? Math.abs(Math.sin(t * 3 + ph)) * 2 : 0;
  blit(c, kyotoBody(col, o.dark), 0, -bob, 13, 48, {});
  c.save(); c.translate(0, -48 - bob); c.rotate(sw); blit(c, kyotoHead(o.face || 'blank', o.dark), 0, 2, 20, 38, {}); c.restore();
  c.restore();
}
// tall pampas grass band in front (hides feet), o.dark night, o.sway
function grass(c, t, y, o = {}) { const n = o.n || 40; for (let i = 0; i < n; i++) { const x = (i * 8.3 + (o.off || 0)) % (W + 20) - 10, h = (o.h || 50) + (i * 13 % 18), sw = Math.sin(t * 1.2 + i) * (o.wind || 3); const col = o.dark ? (i % 2 ? '#141a10' : '#1c2214') : (i % 2 ? '#8c8458' : '#a89c68'); L(c, x, y, x + sw, y - h, col, 2); if (i % 3 === 0) { E(c, x + sw, y - h - 3, 2, 5, o.dark ? '#2c2c24' : '#d8d0b0'); } } R(c, 0, y, W, H - y, o.dark ? '#0c100a' : '#6c6440'); }
// the old wooden sign on two posts. o.txt, o.peel (0..1 paint gone), o.fresh (childhood)
function oldSign(c, x, y, o = {}) {
  R(c, x - 44, y - 6, 4, 60, '#4c3c2c'); R(c, x + 40, y - 6, 4, 60, '#4c3c2c');
  R(c, x - 50, y - 30, 100, 30, o.fresh ? '#e8dcc0' : '#8c8068'); R(c, x - 50, y - 30, 100, 2, o.fresh ? '#c8bc9c' : '#5c5444');
  if (!o.fresh) { for (let i = 0; i < 12; i++) R(c, x - 48 + hash(i) * 90, y - 28 + hash(i + 4) * 24, 4 + hash(i + 2) * 8, 2, '#6c6050'); for (let i = 0; i < 4; i++) R(c, x - 46 + i * 26, y - 28, 1, 26, '#5c5444'); }
  const s = textSpr(o.txt || '', 16, o.fresh ? '#2c2418' : '#1c1410'); c.drawImage(s, Math.round(x - s.width / 2), y - 26);
  if (o.peel) { c.save(); c.globalAlpha = o.peel; for (let i = 0; i < 6; i++) R(c, x - 46 + hash(i * 5) * 80, y - 26 + hash(i * 7) * 16, 10, 6, '#8c8068'); c.restore(); }
}
// an abandoned village: crumbling roofs, broken windows, tall grass. o.past: the summer it was alive
function village(c, t, o = {}) {
  if (o.past) VG(c, 0, 0, W, 150, ['#5ca0e0', '#a8d0f0', '#e8f0e8']); else if (o.dusk) VG(c, 0, 0, W, 150, ['#3c3c54', '#8c6c6c', '#c89c7c']); else VG(c, 0, 0, W, 150, ['#7c8ca0', '#a8b0b8', '#c8c8c0']);
  PF(c, [0, 90, 60, 40, 130, 70, 200, 30, 270, 66, 320, 50, 320, 130, 0, 130], o.past ? '#3c6c3c' : '#4c5c4c');
  for (let i = 0; i < 4; i++) { const hx = 20 + i * 78, hy = 128, br = !o.past && (i % 2 === 0); R(c, hx, hy - 34, 56, 34, o.past ? '#8c6c4c' : '#5c4c3c'); if (br) PF(c, [hx - 6, hy - 34, hx + 20, hy - 54, hx + 30, hy - 44, hx + 62, hy - 34], '#3c3c40'); else PF(c, [hx - 6, hy - 34, hx + 28, hy - 56, hx + 62, hy - 34], o.past ? '#4c4c5c' : '#3c3c44'); R(c, hx + 8, hy - 26, 14, 12, o.past ? '#e8e0c8' : '#1c1814'); R(c, hx + 34, hy - 26, 14, 18, o.past ? '#3c2c1c' : '#1c1814'); if (!o.past) { L(c, hx + 8, hy - 26, hx + 22, hy - 14, '#8c8070', 1); } }
  R(c, 0, 128, W, 62, o.past ? '#8c8058' : '#5c5838');
}
// the inn front: the noren, the wooden bench (engawa bench). o.past bright summer, o.boy, o.obaa (kind face; o.big: head larger), o.ruin
function inn(c, t, o = {}) {
  if (o.past) VG(c, 0, 0, W, 150, ['#5ca0e0', '#a8d0f0', '#e8f0e8']); else VG(c, 0, 0, W, 150, ['#6c7c90', '#a0a8b0', '#c0c0b8']);
  R(c, 30, 30, 260, 110, o.past ? '#7c5c3c' : '#4c3c30'); PF(c, [16, 34, 160, 6, 304, 34], o.past ? '#3c3c4c' : '#2c2c30'); if (o.ruin) PF(c, [200, 22, 250, 30, 230, 40], '#7c8ca0');
  R(c, 140, 40, 40, 14, o.past ? '#e8dcc0' : '#8c8070'); TX(c, '旅館', 144, 39, o.past ? '#2c2418' : '#3c3428', 16, null);
  for (let i = 0; i < 3; i++) { const wx = 46 + i * 34; R(c, wx, 62, 28, 30, o.past ? '#e8e0c8' : '#1c1814'); R(c, wx + 13, 62, 2, 30, '#5c4430'); if (o.ruin) L(c, wx, 62, wx + 28, 92, '#6c6458', 1); }
  R(c, 196, 62, 70, 70, o.past ? '#2c1c14' : '#141010'); R(c, 200, 62, 62, 20, o.past ? '#2c4c8c' : '#3c3c44'); for (let i = 0; i < 3; i++) R(c, 218 + i * 18, 62, 2, 20, o.past ? '#1c2c5c' : '#2c2c30'); // doorway + noren
  R(c, 50, 120, 110, 8, o.past ? '#a8885c' : '#6c5c44'); R(c, 56, 128, 5, 12, '#4c3c2c'); R(c, 150, 128, 5, 12, '#4c3c2c'); // the bench
  R(c, 0, 140, W, 50, o.past ? '#b8a878' : '#5c5838');
  if (o.winHeads) for (let i = 0; i < 3; i++) { const wx = 60 + i * 34; c.save(); c.beginPath(); c.rect(wx - 14, 62, 28, 30); c.clip(); c.globalAlpha = o.winHeads; E(c, wx, 82, 12, 13, '#c8b498'); R(c, wx - 6, 78, 3, 2, '#1c1814'); R(c, wx + 3, 78, 3, 2, '#1c1814'); c.restore(); }
}
// the boy (age ~8) and the kind old woman. o.big: her head scale
const SOTA = { id: 'st', top: 'jacket', coat: '#4c5c6c', shirt: '#e8e4d8', pants: '#3c3c44', shoes: '#2c2c2c', skin: '#ecd0b4', hair: '#1c1814', hairStyle: 'short' };
const SOTAK = { id: 'sk', kid: true, top: 'tee', shirt: '#e8c84c', coat: '#e8c84c', pants: '#3c5c8c', shoes: '#f0ece8', skin: '#f0d4b8', hair: '#1c1814', hairStyle: 'short' };
const CHICHI = { id: 'cc', top: 'shirt', shirt: '#d8d4c8', coat: '#d8d4c8', pants: '#4c4c54', shoes: '#2c2c2c', skin: '#e0bc9c', hair: '#3c3430', hairStyle: 'short' };
function obaaFig(c, x, y, t, o = {}) { // an old woman in a kappogi apron; her head can be drawn bigger (o.big 1..2.4)
  const big = o.big || 1; c.save(); c.translate(x, y); const s = o.s || 1; c.scale(s, s);
  R(c, -7, -34, 14, 30, '#e8e4d8'); R(c, -7, -34, 14, 4, '#c8c4b8'); R(c, -6, -6, 5, 6, '#3c3440'); R(c, 1, -6, 5, 6, '#3c3440'); L(c, -7, -30, -10, -14, '#e8e4d8', 3); L(c, 7, -30, 10, -14, '#e8e4d8', 3);
  c.save(); c.translate(0, -36); c.scale(big, big); E(c, 0, -6, 7, 7.5, '#e0c4a4'); E(c, 0, -12, 7, 4, '#d8d8d4'); E(c, 0, -15, 3, 3, '#d8d8d4'); R(c, -3, -7, 2, 1, '#3c2c24'); R(c, 2, -7, 2, 1, '#3c2c24'); PL(c, [-2, -3, 0, -2, 2, -3], '#8c4c3c', 1); c.restore();
  c.restore();
}
/* faces */
function sotaFace(o = {}) { return SPR('stF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#ecd0b4', sk2 = shadeCol(sk, 0.82); PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#4c5c6c'); PF(c, [19, 38, 24, 44, 29, 38], '#e8e4d8'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); E(c, 24, 12, 12, 6, '#1c1814'); R(c, 13, 11, 6, 9, '#1c1814'); R(c, 30, 11, 5, 8, '#1c1814'); for (let k = 0; k < 5; k++) R(c, 16 + k * 4, 14, 3, 2 + (k % 2), '#1c1814'); E(c, 13, 23, 2, 3, sk2); E(c, 35, 23, 2, 3, sk2);
  for (const x0 of [18, 26]) { if (o.blink) R(c, x0, 22, 5, 1, '#2c1c14'); else if (o.fear) { R(c, x0, 20, 5, 4, '#f8f4ec'); R(c, x0 + 2, 21, 2, 2, '#1c1814'); } else { R(c, x0, 21, 5, 2, '#f8f4ec'); R(c, x0 + 1, 21, 2, 2, '#1c1814'); } }
  L(c, 17, 18, 22, o.fear ? 17 : 18, '#1c1814'); L(c, 26, o.fear ? 17 : 18, 31, 18, '#1c1814'); L(c, 24, 23, 23, 28, sk2); if (o.fear) E(c, 24, 32, 2.5, 2, '#5c2c28'); else R(c, 21, 31, 6, 1, '#8c4c3c'); }); }
function obaaFace(o = {}) { return SPR('obF' + (o.blink || 0) + (o.big ? 'b' : ''), 48, 48, c => { const sk = '#e0c4a4', sk2 = '#b8987c'; R(c, 0, 0, 48, 48, '#00000000'); PF(c, [3, 48, 9, 40, 39, 40, 45, 48], '#e8e4d8'); const r = o.big ? 1.3 : 1; E(c, 24, 22, 11 * r, 12.5 * r, sk2); E(c, 23.5, 21.5, 10.5 * r, 12 * r, sk); E(c, 24, 22 - 11 * r, 11 * r, 5 * r, '#d8d8d4'); E(c, 24, 22 - 15 * r, 4, 3, '#d8d8d4');
  for (const x0 of [18, 26]) { if (o.blink) R(c, x0, 22, 5, 1, '#3c2c24'); else PL(c, [x0, 22, x0 + 2, 21, x0 + 4, 22], '#3c2c24', 1); } L(c, 16, 26, 18, 27, sk2); L(c, 30, 27, 32, 26, sk2); L(c, 24, 23, 23, 28, sk2); L(c, 21, 32, 27, 32, '#6c4c40', 1); for (let k = 0; k < 3; k++) L(c, 15, 14 + k * 3, 19, 14 + k * 3, sk2); }); }
const PORTRAITS = {
  sota: p => withMouth('pmst', sotaFace({ blink: p.blink, fear: p.id === 'S2' }), p, 24, 31),
  obaa: p => withMouth('pmob', obaaFace({ blink: p.blink }), p, 24, 32),
};
/* places */
function roadMap(c, t, o = {}) { bgF(c, '#3c3024'); R(c, 40, 30, 240, 140, '#e8e0c8'); for (let i = 0; i < 6; i++) L(c, 40, 50 + i * 22, 280, 44 + i * 24, '#c8bc9c', 1); PL(c, [40, 150, 100, 120, 140, 126, 190, 90, 230, 80, 270, 50], '#c84c2c', 2); PL(c, [190, 90, 200, 70, 214, 58], '#8c7c5c', 1); for (let i = 0; i < 5; i++) PF(c, [70 + i * 40, 70, 80 + i * 40, 54, 90 + i * 40, 70], '#a8b088'); if (o.circle) { c.save(); c.strokeStyle = '#e81c1c'; c.lineWidth = 2; c.beginPath(); c.ellipse(214, 58, 14 * o.circle, 10 * o.circle, 0, 0, TAU); c.stroke(); c.restore(); } }
function fatherRoom(c, t, o = {}) { R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 0, W, 130, '#6c5c48'); R(c, 0, 130, W, 60, '#8c7c5c'); R(c, 200, 60, 90, 70, '#5c4430'); for (let i = 0; i < 3; i++) { R(c, 204, 64 + i * 22, 82, 18, '#6c5038'); R(c, 240, 70 + i * 22, 10, 3, '#c8a048'); } if (o.open) R(c, 204, 108, 82, 18, '#2c2018'); R(c, 40, 40, 60, 46, '#c8c0a8'); R(c, 46, 46, 48, 34, '#8cacc8'); for (let i = 0; i < 4; i++) R(c, 120 + i * 20, 112, 16, 18, '#a8885c'); glow(c, 70, 60, 60, 40, '#f8e8c0', 0.12); }
// inside the car, a road ahead (day/dusk), the rear-view mirror; o.mirror(c) draws into the mirror
function carInside(c, t, o = {}) { mountainRoad(c, t, { v: o.v || 0, day: !o.dusk }); if (o.grass) { c.save(); for (let i = 0; i < 18; i++) { const x = ((i * 24 - t * (o.v || 0) * 2) % 360 + 360) % 360 - 20; L(c, x, 150, x + 4, 100, '#8c8458', 3); } c.restore(); } R(c, 0, 0, W, 18, '#16161c'); R(c, 0, 0, 18, H, '#16161c'); R(c, 302, 0, 18, H, '#16161c'); R(c, 0, 140, W, 50, '#1c1c24'); R(c, 18, 138, 284, 4, '#2c2c34'); E(c, 230, 172, 30, 12, '#2c2c34'); E(c, 230, 172, 26, 9, '#16161c'); if (o.map) { R(c, 60, 146, 40, 14, '#e8e0c8'); L(c, 64, 154, 92, 150, '#c84c2c', 1); } R(c, 150, 18, 2, 10, '#2c2c34'); R(c, 120, 26, 64, 22, '#2c2c34'); R(c, 123, 28, 58, 18, o.mirrorBg || '#7c8ca0'); if (o.mirror) { c.save(); c.beginPath(); c.rect(123, 28, 58, 18); c.clip(); o.mirror(c); c.restore(); } }
function oldPhoto(c, t, o = {}) { // the photo: the boy with a rice ball on the bench, the old woman, the windows. o.reveal 0..1 grows her head; o.win 0..1 faces in the windows; o.back: the reverse with the note
  bgF(c, '#1c1814'); c.save(); c.translate(160, o.y || 100); if (o.sc) c.scale(o.sc, o.sc); c.rotate(-0.04); R(c, -94, -70, 188, 140, '#f0ece0');
  if (o.back) { R(c, -86, -62, 172, 124, '#e8e0cc'); if (o.note) TX(c, o.note, -66, -8, '#2c2418', 13, null); c.restore(); return; }
  const [pc, px] = slot('kyPhoto', W, 150); px.clearRect(0, 0, W, 150);
  inn(px, t, { past: true, winHeads: o.win || 0 }); person(px, SOTAK, 96, 140, { f: -1 }); R(px, 100, 112, 8, 7, '#f8f8f0'); R(px, 101, 117, 6, 3, '#1c1c1c'); obaaFig(px, 132, 140, t, { big: 1 + 1.3 * (o.reveal || 0) });
  c.drawImage(pc, -86, -62, 172, 116);
  c.save(); c.globalAlpha = 0.25; R(c, -86, -62, 172, 116, '#c89c5c'); c.restore(); R(c, -86, 56, 172, 8, '#f0ece0'); c.restore();
}
function nightRoom(c, t, o = {}) { R(c, 0, 0, W, H, '#0c0c14'); R(c, 0, 130, W, 60, '#14141c'); R(c, 40, 30, 70, 60, '#1c2034'); for (let i = 0; i < 12; i++) P(c, 44 + hash(i) * 62, 34 + hash(i + 2) * 50, '#8c9cc8'); R(c, 120, 110, 110, 8, '#3c3024'); R(c, 126, 118, 4, 14, '#2c2018'); R(c, 220, 118, 4, 14, '#2c2018'); glow(c, 176, 100, 50, 30, '#f8e0a0', 0.25); E(c, 176, 104, 6, 6, '#f8e0a0'); if (o.box) { R(c, 140, 92, 50, 18, '#8c7c5c'); R(c, 140, 92, 50, 3, '#a8946c'); } }
