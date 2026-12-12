/* ================= 都市伝説 #015 ヤマノケ: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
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
// the students' small car (side view), o.lights: headlight cone, o.flip faces left
function car(c, x, y, t, o = {}) {
  const col = o.col || '#c8c4bc', dk = shadeCol(col, 0.75), dir = o.flip ? -1 : 1, bump = o.v ? (Math.floor(t * 10) % 2) : 0;
  if (o.lights) { c.save(); c.globalAlpha = 0.25; PF(c, [x + 30 * dir, y - 12, x + 150 * dir, y - 34, x + 150 * dir, y + 6], '#f8f0c8'); c.restore(); }
  c.save(); c.translate(x, y - bump); if (o.flip) c.scale(-1, 1);
  R(c, -32, -16, 64, 11, col); R(c, -32, -6, 64, 2, dk); PF(c, [-20, -16, -14, -27, 14, -27, 22, -16], dk); R(c, -14, -25, 13, 8, o.dark ? '#141820' : '#8cacc8'); R(c, 1, -25, 13, 8, o.dark ? '#141820' : '#8cacc8'); R(c, 28, -14, 4, 3, o.lights ? '#f8f0c8' : '#c8c0a8'); R(c, -32, -14, 3, 3, '#c83c3c');
  for (const wx of [-20, 20]) { E(c, wx, -4, 6, 6, '#141414'); E(c, wx, -4, 2.5, 2.5, '#a8a8b0'); }
  c.restore();
}
function radio(c, t, k) { R(c, 0, 0, W, H, '#0c0c10'); R(c, 70, 50, 180, 70, '#1c1c24'); R(c, 80, 60, 110, 24, k ? '#2c3c2c' : '#4c8c4c'); TX(c, k ? '— — . —' : 'FM 82.5', 90, 64, k ? '#6c8c6c' : '#c8f8c8', 16, null); for (let i = 0; i < 2; i++) E(c, 220, 72 + i * 30, 10, 10, '#3c3c48'); if (k) for (let i = 0; i < 40; i++) R(c, 80 + hash(i * 3 + Math.floor(t * 20)) * 108, 62 + hash(i * 7 + Math.floor(t * 20)) * 20, 2, 1, '#8cac8c'); else for (let i = 0; i < 3; i++) TX(c, '♪', 200 + i * 12, 28 - ((t * 10 + i * 6) % 18), '#c8c8d8', 12, null); }
function town(c, t, o = {}) { if (o.dawn) VG(c, 0, 0, W, 150, ['#3c4c6c', '#8c7c8c', '#e8b88c']); else nightSky(c, t, 150); PF(c, [0, 110, 70, 60, 140, 90, 210, 50, 320, 100, 320, 150, 0, 150], o.dawn ? '#3c4c44' : '#0c1210'); for (let i = 0; i < 10; i++) { const x = 20 + i * 30, h = 14 + (i * 7 % 12); R(c, x, 140 - h, 22, h, o.dawn ? '#4c4c54' : '#14141c'); if (!o.dawn) for (let k = 0; k < 2; k++) R(c, x + 4 + k * 9, 140 - h + 4, 4, 4, (i + k) % 3 ? '#f8d888' : '#2c2c34'); } R(c, 0, 140, W, 10, o.dawn ? '#5c5c5c' : '#1c1c20'); }

/* ---- cast: Haruki (university, the driver), Miyu (his sister, junior high), their grandmother, the old priest ---- */
const HARUKI = { id: 'hk', top: 'tee', shirt: '#3c5c4c', coat: '#3c5c4c', pants: '#3c3c4c', shoes: '#e8e0d8', skin: '#f0d0b0', hair: '#1c1814' };
const MIYU = { id: 'my', top: 'tee', shirt: '#e8c84c', coat: '#e8c84c', pants: '#4c5c8c', shoes: '#f4f0e8', skin: '#f4d8c0', hair: '#2c1c14', hairStyle: 'long' };
const SOBO = { id: 'sb', top: 'sweater', coat: '#7c6c5c', shirt: '#7c6c5c', pants: '#4c4840', shoes: '#2c2c2c', skin: '#e0c0a0', hair: '#d8d8d8' };
const JUSHOKU = { id: 'js', robe: '#1c1c24', robe2: '#2c2c34', trim: '#c8a048', sash: '#8c6c3c', skin: '#e0bc98', skin2: '#c09c7c', hair: '#c8a888' };
const actor = (c, st, x, y, t, name, o = {}) => actFig(c, st, x, y, t, name, o);
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- the white thing: no head; a big face on the chest; thin arms; ONE leg; it hops. o.s scale, o.hop phase speed (0 = still), o.a alpha, o.grin ---- */
function yamaSpr(grin) { return SPR('yama' + (grin ? 'g' : ''), 40, 72, c => {
  const w = '#e8ecf0', w2 = '#c4c8d4', w3 = '#9ca0ac';
  PF(c, [8, 10, 14, 4, 26, 4, 32, 10, 33, 40, 28, 50, 12, 50, 7, 40], w3); PF(c, [9, 10, 14, 5, 26, 5, 31, 10, 32, 40, 27, 49, 13, 49, 8, 40], w); // torso (shoulders flat — no neck, no head)
  R(c, 10, 6, 20, 2, '#f8fcff'); L(c, 9, 12, 9, 38, w2); L(c, 31, 12, 31, 38, w2);
  PL(c, [8, 12, 4, 24, 3, 38, 5, 44], w2, 2); PL(c, [32, 12, 36, 24, 37, 38, 35, 44], w2, 2); // long thin arms
  R(c, 16, 48, 8, 20, w2); R(c, 17, 48, 6, 20, w); R(c, 13, 67, 14, 4, w2); // the single leg & foot
  // the face on the chest
  E(c, 14, 22, 3.5, 4.5, '#0c0a10'); E(c, 26, 22, 3.5, 4.5, '#0c0a10'); P(c, 13, 21, '#5c5c68'); P(c, 25, 21, '#5c5c68');
  L(c, 10, 16, 16, 17, w3); L(c, 24, 17, 30, 16, w3); L(c, 20, 25, 19, 30, w2);
  if (grin) { PF(c, [10, 34, 30, 34, 27, 40, 20, 42, 13, 40], '#1c0c10'); for (let k = 0; k < 6; k++) R(c, 12 + k * 3, 34, 2, 2, '#f4f0e8'); }
  else R(c, 15, 35, 10, 2, '#3c3440');
}); }
function yama(c, x, y, t, o = {}) {
  const s = o.s || 1, hp = o.hop == null ? 1.6 : o.hop, ph = hp ? Math.abs(Math.sin(t * Math.PI * hp)) : 0, dy = ph * 12 * s;
  c.save(); c.globalAlpha = o.a == null ? 1 : o.a;
  c.globalAlpha *= 0.35; E(c, x, y, 12 * s * (1 - ph * 0.4), 3 * s, '#000000'); c.globalAlpha /= 0.35; // shadow on the ground
  blit(c, yamaSpr(o.grin), x, y - dy, 20, 71, { s });
  if (o.glow !== false) glow(c, x, y - dy - 36 * s, 26 * s, 40 * s, '#e8f0f8', 0.12 * (o.a == null ? 1 : o.a));
  c.restore();
}
// the face on its chest, big (for close-ups): 48x48
function yamaFace(o = {}) { return SPR('ymF' + (o.grin ? 'g' : ''), 48, 48, c => { const w = '#e8ecf0', w2 = '#c4c8d4'; R(c, 0, 0, 48, 48, '#06080c'); R(c, 2, 0, 44, 48, w2); R(c, 4, 0, 40, 48, w); E(c, 15, 18, 5, 6.5, '#0c0a10'); E(c, 33, 18, 5, 6.5, '#0c0a10'); R(c, 13, 15, 2, 2, '#5c5c68'); R(c, 31, 15, 2, 2, '#5c5c68'); L(c, 9, 9, 19, 10, '#9ca0ac'); L(c, 29, 10, 39, 9, '#9ca0ac'); L(c, 24, 22, 23, 29, w2); if (o.grin) { PF(c, [8, 33, 40, 33, 35, 42, 24, 45, 13, 42], '#1c0c10'); for (let k = 0; k < 8; k++) R(c, 10 + k * 4, 33, 3, 3, '#f4f0e8'); } else R(c, 17, 36, 14, 2, '#3c3440'); }); }

/* ---- faces (48x48) ---- */
// Haruki: short black hair, green tee; o.fear wide eyes; o.evil: the mirror — a slow grin, eyes too dark
function harukiFace(o = {}) { return SPR('hkF' + (o.blink || 0) + (o.fear ? 'f' : '') + (o.evil ? 'e' : '') + (o.hush ? 'h' : ''), 48, 48, c => { const sk = o.evil ? '#d8c8b8' : '#f0d0b0', sk2 = shadeCol(sk, 0.8); PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#3c5c4c'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); E(c, 24, 12, 12, 6, '#1c1814'); R(c, 13, 11, 6, 9, '#1c1814'); R(c, 30, 11, 5, 8, '#1c1814'); for (let k = 0; k < 5; k++) R(c, 16 + k * 4, 14, 3, 2 + (k % 2), '#1c1814');
  L(c, 16, o.fear ? 15 : 16, 21, 16, '#2c1c14'); L(c, 27, 16, 32, o.fear ? 15 : 16, '#2c1c14');
  for (const x0 of [16, 27]) { if (o.evil) { R(c, x0, 19, 5, 3, '#0c0a0c'); P(c, x0 + 2, 20, '#8c8c98'); continue; } if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, o.fear ? 4 : 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, '#2c1c14'); }
  L(c, 24, 21, 23, 25, sk2); if (o.evil) { ER(c, 24, 26, 6, 4, '#3c1c1c', Math.PI * 0.1, Math.PI * 0.9); L(c, 18, 27, 17, 26, '#3c1c1c'); L(c, 30, 27, 31, 26, '#3c1c1c'); } else if (o.hush) { R(c, 21, 29, 6, 1, '#7c3c34'); L(c, 20, 30, 21, 29, '#7c3c34'); L(c, 27, 29, 28, 30, '#7c3c34'); } else if (o.fear) R(c, 21, 28, 6, 3, '#5c2c2c'); else R(c, 20, 29, 8, 1, '#a85c4c'); }); }
// Miyu: long hair, yellow tee; o.shut eyes closed tight; o.blank: empty eyes (after that night)
function miyuFace(o = {}) { return SPR('myF' + (o.blink || 0) + (o.shut ? 's' : '') + (o.blank ? 'b' : '') + (o.fear ? 'f' : '') + (o.smile ? 'h' : ''), 48, 48, c => { const sk = o.blank ? '#e4d4c8' : '#f4d8c0', sk2 = shadeCol(sk, 0.82); PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#e8c84c'); E(c, 24, 20, 14, 14, '#2c1c14'); R(c, 10, 20, 7, 22, '#2c1c14'); R(c, 31, 20, 7, 22, '#2c1c14'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); R(c, 14, 9, 20, 6, '#2c1c14'); for (let k = 0; k < 5; k++) R(c, 14 + k * 4, 14, 3, 2 + (k % 2), '#2c1c14');
  L(c, 16, o.fear ? 15 : 16, 21, 16, '#3c2820'); L(c, 27, 16, 32, o.fear ? 15 : 16, '#3c2820');
  for (const x0 of [16, 27]) { if (o.shut) { R(c, x0, 20, 5, 2, '#1c100c'); P(c, x0 - 1, 19, '#1c100c'); P(c, x0 + 5, 19, '#1c100c'); R(c, x0, 22, 5, 1, shadeCol(sk, 0.86)); continue; } if (o.smile) { ER(c, x0 + 2.5, 21, 2.5, 1.6, '#2c1c14', Math.PI * 1.1, Math.PI * 1.9); continue; } if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, o.fear ? 4 : 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, o.blank ? '#5c5c64' : '#3c2418'); }
  L(c, 24, 21, 23, 25, sk2); if (o.smile) ER(c, 24, 27, 4, 2.5, '#a83c3c', Math.PI * 0.1, Math.PI * 0.9); else if (o.fear) R(c, 22, 28, 4, 3, '#5c2c2c'); else R(c, 21, 29, 6, 1, o.blank ? '#9c7c7c' : '#d86c6c'); if (!o.blank) { E(c, 17, 25, 2, 1, '#f0b8a8'); E(c, 31, 25, 2, 1, '#f0b8a8'); } }); }
// the old priest: shaved head, white brows, black robe with a gold-brown kesa
function jushokuFace(o = {}) { return SPR('jsF' + (o.blink || 0), 48, 48, c => { const sk = '#e0bc98', sk2 = '#b8946c'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#1c1c24'); PF(c, [12, 40, 24, 48, 36, 40, 34, 39, 24, 46, 14, 39], '#8c6c3c'); E(c, 24, 21, 11.5, 13, sk2); E(c, 23.5, 20.5, 11, 12.5, sk); E(c, 20, 11, 4, 2, '#f0d4b4'); E(c, 12.5, 22, 2, 3, sk2); E(c, 35.5, 22, 2, 3, sk2); PF(c, [15, 16, 21, 15, 22, 17, 15, 18], '#f0ece4'); PF(c, [33, 16, 27, 15, 26, 17, 33, 18], '#f0ece4'); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 21, x0 + 5, 21, '#2c1c14'); continue; } L(c, x0, 20, x0 + 5, 20, '#2c1c14'); R(c, x0 + 2, 21, 2, 1, '#2c1c14'); } L(c, 24, 21, 23, 26, sk2); L(c, 18, 26, 19, 29, sk2); L(c, 30, 26, 29, 29, sk2); R(c, 21, 30, 6, 1, '#7c4c3c'); for (let k = 0; k < 3; k++) L(c, 14 + k * 2, 12 + k * 3, 17 + k * 2, 12 + k * 3, sk2); }); }
const PORTRAITS = {
  haruki: p => withMouth('pmhk', harukiFace({ blink: p.blink, fear: p.id === 'H2' }), p, 24, 29),
  harukiY: p => withMouth('pmhy', harukiFace({ evil: true }), p, 24, 28),
  miyu: p => withMouth('pmmy', miyuFace({ blink: p.blink, blank: p.id === 'M2', fear: p.id === 'M1', smile: p.id === 'M3' }), p, 24, 29),
  jushoku: p => withMouth('pmjs', jushokuFace({ blink: p.blink }), p, 24, 30),
  yama: p => withMouth('pmym', yamaFace({ grin: true }), p, 24, 39),
};

/* ---- places ---- */
// fog over everything (k 0..1), drifting bands
function fog(c, t, k = 1, y0 = 40) { if (k <= 0) return; c.save(); for (let i = 0; i < 7; i++) { c.globalAlpha = 0.16 * k; E(c, ((i * 83 + t * (6 + i)) % 460) - 70, y0 + i * 16, 110, 14 + (i % 3) * 4, '#d8dce4'); } c.globalAlpha = 0.18 * k; R(c, 0, 0, W, H, '#c8ccd4'); c.restore(); }
// the pass entrance at dusk: the road bends into dark cedars; the old sign (left), a mossy little shrine (right)
function passGate(c, t, o = {}) {
  VG(c, 0, 0, W, 150, o.night ? ['#06080e', '#0c101c', '#141828'] : ['#3c3c5c', '#8c6c6c', '#e8a87c']);
  for (let i = 0; i < 18; i++) { const x = i * 19 - 6, h = 70 + (i * 37 % 40); PF(c, [x - 12, 140, x, 140 - h, x + 12, 140], i % 2 ? '#0c140e' : '#101a12'); }
  R(c, 0, 136, W, 54, '#1c1c1c'); PF(c, [120, 190, 150, 136, 176, 136, 230, 190], '#3c3c40'); L(c, 162, 140, 166, 190, '#8c8c7c'); // the road into the trees
  // the sign
  R(c, 70, 110, 3, 30, '#4c3c2c'); R(c, 100, 110, 3, 30, '#4c3c2c'); R(c, 58, 62, 58, 50, '#c8c0a8'); R(c, 60, 64, 54, 46, '#e8e0c8'); TX(c, '夜間通行', 63, 65, '#a82c24', 12, null); TX(c, 'ご遠慮', 69, 79, '#a82c24', 12, null); TX(c, 'ください', 63, 93, '#a82c24', 12, null);
  if (o.lights) { c.save(); c.globalAlpha = 0.25; PF(c, [160, 190, 60, 60, 120, 60], '#f8f0c8'); c.restore(); }
  hokora(c, 236, 140, 1);
}
// a small mossy wooden shrine on a stone base
function hokora(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -16, -8, 32, 8, '#5c5c58'); R(c, -12, -30, 24, 22, '#4c3c2c'); R(c, -9, -27, 18, 16, '#1c140c'); PF(c, [-18, -30, 0, -42, 18, -30], '#3c2c1c'); R(c, -18, -31, 36, 2, '#2c4c2c'); R(c, -4, -24, 8, 10, '#c8c0a8'); R(c, -14, -6, 6, 2, '#3c5c34'); R(c, 6, -34, 8, 3, '#3c5c34'); c.restore(); }
// the windshield view from the back seat: two heads (Haruki right = driver; Miyu left), the dashboard, the road in the headlights.
// o.fog, o.v (trees passing), o.yama {d: 0 far .. 1 at the bumper, grin}, o.nav ('on'|'off'), o.shut (Miyu's head bowed), o.lights (false = dark)
function windshield(c, t, o = {}) {
  R(c, 0, 0, W, H, '#06070a');
  const lit = o.lights !== false; c.save(); c.beginPath(); c.rect(24, 20, 272, 104); c.clip();
  R(c, 24, 20, 272, 104, '#05070a'); PF(c, [70, 124, 150, 66, 170, 66, 250, 124], lit ? '#3c3c3c' : '#0c0c0e'); L(c, 160, 70, 160, 124, lit ? '#8c8c7c' : '#141414');
  for (let i = 0; i < 10; i++) { const u = fr(t * (o.v || 0) * 0.05 + i / 10), sd = i % 2 ? 1 : -1, x = 160 + sd * (16 + u * u * 220), h = 20 + u * u * 120; PF(c, [x - 6 - u * 10, 66 + u * 70, x, 66 + u * 70 - h, x + 6 + u * 10, 66 + u * 70], '#0a100c'); }
  if (lit) { c.save(); c.globalAlpha = 0.22; PF(c, [70, 124, 140, 66, 180, 66, 250, 124], '#f8f0c8'); c.restore(); }
  if (o.yama) { const d = o.yama.d, s = 0.4 + d * 1.0; yama(c, 160, 70 + d * 54, t, { s, grin: o.yama.grin, hop: o.yama.hop, a: o.yama.a }); }
  fog(c, t, o.fog || 0, 30);
  c.restore();
  R(c, 0, 0, W, 20, '#101014'); R(c, 0, 0, 24, H, '#101014'); R(c, 296, 0, 24, H, '#101014'); R(c, 24, 20, 272, 2, '#1c1c22');
  R(c, 0, 120, W, 70, '#14141a'); R(c, 24, 118, 272, 4, '#24242c');
  // nav screen in the middle of the dashboard
  R(c, 140, 126, 40, 24, '#2c2c34'); if (o.nav !== 'off') { R(c, 142, 128, 36, 20, '#3c6c4c'); L(c, 150, 146, 160, 134, '#e8e8d8', 2); L(c, 160, 134, 172, 130, '#e8e8d8', 2); } else R(c, 142, 128, 36, 20, '#08080a');
  // the two heads from behind (seat tops)
  R(c, 36, 150, 70, 40, '#1c1c24'); R(c, 214, 150, 70, 40, '#1c1c24');
  const bow = o.shut ? 4 : 0; E(c, 71, 146 + bow, 17, 19, '#2c1c14'); R(c, 56, 148 + bow, 30, 20, '#2c1c14'); // Miyu (left, long hair)
  E(c, 249, 144, 15, 16, '#1c1814'); R(c, 240, 156, 18, 10, '#e0c0a0'); R(c, 226, 166, 46, 24, '#3c5c4c'); // Haruki (right, driver)
  E(c, 236, 176, 26, 12, '#2c2c34'); E(c, 236, 176, 22, 9, '#14141a'); // wheel rim
}
// the two of them seen from outside, through the windshield (front view), lit by the dashboard: Miyu (left on screen = passenger), Haruki (right on screen = driver)
// o.miyu: 'open'|'shut'|'blank', o.haruki: 'open'|'fear', o.fog
function twoInCar(c, t, o = {}) {
  R(c, 0, 0, W, H, '#06070a'); R(c, 30, 40, 260, 110, '#0c0e14'); R(c, 30, 40, 260, 4, '#1c1e26'); R(c, 34, 46, 252, 98, '#0a0c12');
  glow(c, 160, 150, 120, 50, '#5c8c6c', 0.18);
  blit(c, miyuFace({ shut: o.miyu === 'shut', blank: o.miyu === 'blank', fear: o.miyu === 'fear', blink: o.miyu === 'open' ? blinkOf(t, 3) : 0 }), 100, 146, 24, 48, { s: 1.4 });
  blit(c, harukiFace({ fear: o.haruki === 'fear', blink: o.haruki === 'fear' ? 0 : blinkOf(t, 5) }), 220, 146, 24, 48, { s: 1.4 });
  E(c, 230, 152, 30, 8, '#24242c'); R(c, 30, 146, 260, 44, '#2c2c34'); R(c, 30, 146, 260, 2, '#4c4c58'); for (let i = 0; i < 3; i++) R(c, 60 + i * 90, 160, 40, 6, '#1c1c24');
  c.save(); c.globalAlpha = 0.12; PF(c, [30, 40, 120, 40, 60, 150, 30, 150], '#c8d0e0'); c.restore(); // a glint on the glass
  fog(c, t, o.fog || 0, 10);
  R(c, 0, 0, W, 40, '#14141a'); R(c, 0, 0, 30, H, '#14141a'); R(c, 290, 0, 30, H, '#14141a');
}
// the driver's side window from inside: the dark, the fog — o.face 0..1: the white face pressed close outside; o.hand: Haruki's hand on the wheel
function sideWin(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c0c10'); R(c, 40, 24, 240, 120, '#060810'); fog(c, t, 0.8, 30);
  const k = o.face || 0; if (k > 0) { c.save(); c.globalAlpha = k; blit(c, yamaFace({ grin: o.grin }), 160, 140, 24, 48, { s: 2.4 }); c.restore(); }
  c.save(); c.globalAlpha = 0.1; PF(c, [40, 24, 120, 24, 60, 144, 40, 144], '#c8d0e0'); c.restore(); if (o.breath) { c.save(); c.globalAlpha = 0.2; E(c, 150, 104, 30, 14, '#e8ecf0'); c.restore(); }
  R(c, 0, 0, W, 24, '#16161c'); R(c, 0, 144, W, 46, '#16161c'); R(c, 0, 0, 40, H, '#16161c'); R(c, 280, 0, 40, H, '#16161c'); R(c, 40, 142, 240, 4, '#2c2c34');
  if (o.hand) { E(c, 70, 176, 50, 14, '#2c2c34'); E(c, 70, 176, 44, 10, '#16161c'); E(c, 104, 170, 8, 6, '#e0c0a0'); }
}
// grandma's farmhouse at night: a tin roof, a lit room, the engawa (veranda); o.girl: Miyu sitting on the engawa, facing the mountain; o.car: the car arriving
function farmhouse(c, t, o = {}) {
  nightSky(c, t, 130); PF(c, [0, 100, 80, 50, 150, 80, 230, 30, 320, 90, 320, 130, 0, 130], '#0c1410'); R(c, 0, 128, W, 62, '#141810');
  R(c, 60, 72, 200, 58, '#3c3428'); PF(c, [44, 74, 160, 40, 276, 74], '#2c2c34'); R(c, 44, 72, 232, 4, '#1c1c24');
  for (let i = 0; i < 4; i++) { const lt = i === 1 || (o.lit && i === 2); R(c, 72 + i * 46, 84, 38, 34, lt ? '#e8c888' : '#1c1814'); R(c, 90 + i * 46, 84, 2, 34, '#3c3428'); if (lt) glow(c, 91 + i * 46, 100, 30, 24, '#f8d888', 0.2); }
  R(c, 56, 118, 208, 6, '#5c4c3c'); for (let i = 0; i < 6; i++) R(c, 60 + i * 40, 124, 4, 8, '#3c3028');
  if (o.girl) { const sw = Math.sin(t * 0.8) * 0.6; R(c, 145, 118, 4, 10, '#4c5c8c'); R(c, 151, 118, 4, 10, '#4c5c8c'); R(c, 142, 106, 16, 13, '#e8c84c'); R(c, 142, 117, 16, 2, '#c8a83c'); E(c, 150 + sw, 101, 7, 7, '#2c1c14'); R(c, 143 + sw, 101, 14, 11, '#2c1c14'); }
  if (o.car) car(c, 30 + o.car * 40, 156, t, { lights: true, dark: true });
}
// a tatami room at night: a low table, the lamp; Miyu sitting with her head bowed, grandma beside her
function washitsu(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c3024'); R(c, 0, 0, W, 120, '#5c4c38'); for (let i = 0; i < 5; i++) R(c, 30 + i * 64, 10, 40, 100, '#d8ccb0'); for (let i = 0; i < 5; i++) { R(c, 30 + i * 64, 10, 40, 2, '#8c7c64'); R(c, 49 + i * 64, 10, 2, 100, '#b8ac94'); }
  R(c, 0, 120, W, 70, '#8c8c5c'); for (let i = 0; i < 6; i++) R(c, i * 60, 120, 1, 70, '#6c6c44');
  R(c, 236, 150, 70, 6, '#5c3c24'); R(c, 240, 156, 5, 8, '#3c2818'); R(c, 296, 156, 5, 8, '#3c2818'); glow(c, 160, 60, 100, 70, '#f8e0a0', 0.15);
  if (o.miyu !== false) actor(c, MIYU, 130, 166, t, o.miyuAct || 'sad', { k: 'ws', seed: 1, noMark: true });
  if (o.sobo !== false) actor(c, SOBO, 190, 166, t, o.soboAct || 'look', { flip: true, k: 'ws', seed: 4, noMark: true });
}

// the rumour's father (glasses, moustache) and his daughter (bob, ribbon)
function fatherFace(o = {}) { return SPR('ftF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#e8c8a8', sk2 = shadeCol(sk, 0.8); PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#5c5c6c'); PF(c, [19, 38, 24, 46, 29, 38], '#e8e8e0'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); E(c, 24, 11, 11, 5, '#3c3430'); R(c, 13, 10, 5, 8, '#3c3430'); R(c, 31, 10, 4, 7, '#3c3430');
  for (const x0 of [15, 26]) { R(c, x0, 17, 8, 6, '#3c3c44'); R(c, x0 + 1, 18, 6, 4, sk); if (o.blink === 2 || o.fear === 'shut') L(c, x0 + 1, 20, x0 + 6, 20, '#2c1c14'); else { R(c, x0 + 2, 19, 4, 3, '#f4f0ec'); R(c, x0 + 3, 19, 2, 3, '#2c1c14'); } } R(c, 23, 19, 3, 1, '#3c3c44');
  L(c, 24, 23, 23, 26, sk2); R(c, 19, 27, 10, 2, '#3c3430'); R(c, 21, 30, 6, 1, '#8c4c3c'); }); }
function daughterFace(o = {}) { return SPR('dtF' + (o.blink || 0) + (o.down ? 'd' : ''), 48, 48, c => { const sk = '#f4d8c0', sk2 = shadeCol(sk, 0.82), dy = o.down ? 4 : 0; PF(c, [5, 48, 11, 39, 37, 39, 43, 48], '#c86c7c'); E(c, 24, 21 + dy, 14, 14, '#3c2418'); R(c, 10, 21 + dy, 28, 13, '#3c2418'); R(c, 20, 32, 8, 7, sk2); E(c, 24, 24 + dy, 10, 11, sk2); E(c, 23.5, 23.5 + dy, 9.5, 10.5, sk); R(c, 13, 12 + dy, 22, 7, '#3c2418'); PF(c, [32, 9 + dy, 40, 6 + dy, 38, 14 + dy], '#e84c5c');
  if (o.down) { for (const x0 of [17, 27]) L(c, x0, 24 + dy, x0 + 4, 24 + dy, '#2c1c14'); R(c, 22, 31, 4, 1, '#c86c6c'); } else { for (const x0 of [17, 27]) { if (o.blink === 2) L(c, x0, 22, x0 + 4, 22, '#2c1c14'); else { R(c, x0, 21, 4, 3, '#f4f0ec'); R(c, x0 + 1, 21, 2, 3, '#3c2418'); } } R(c, 22, 29, 4, 1, '#d86c6c'); E(c, 17, 27, 2, 1, '#f0b8a8'); E(c, 31, 27, 2, 1, '#f0b8a8'); } }); }
// o.father: 'open'|'shut', o.girl: 'open'|'down', o.dark
function oldRide(c, t, o = {}) {
  R(c, 0, 0, W, H, '#06070a'); R(c, 30, 40, 260, 110, '#0c0e14'); R(c, 34, 46, 252, 98, '#0a0c12'); glow(c, 160, 150, 120, 50, '#c8a86c', 0.16);
  blit(c, daughterFace({ down: o.girl === 'down', blink: o.girl === 'down' ? 0 : blinkOf(t, 3) }), 100, 148, 24, 48, { s: 1.3 });
  blit(c, fatherFace({ fear: o.father === 'shut' ? 'shut' : 0, blink: o.father === 'shut' ? 0 : blinkOf(t, 5) }), 220, 146, 24, 48, { s: 1.4 });
  E(c, 230, 152, 30, 8, '#24242c'); R(c, 30, 146, 260, 44, '#2c2c34'); R(c, 30, 146, 260, 2, '#4c4c58');
  c.save(); c.globalAlpha = 0.12; PF(c, [30, 40, 120, 40, 60, 150, 30, 150], '#c8d0e0'); c.restore(); fog(c, t, o.fog || 0, 10);
  R(c, 0, 0, W, 40, '#14141a'); R(c, 0, 0, 30, H, '#14141a'); R(c, 290, 0, 30, H, '#14141a');
}
// white light between dark trunks, deep in the woods
function forestGlow(c, t, a = 1) { bgF(c, '#05070a'); glow(c, 170, 92, 40, 54, '#e8f0f8', 0.35 * a); E(c, 170, 96, 6, 12, DA('#f4f8fc', 0.6 * a)); for (let i = 0; i < 9; i++) { const x = i * 38 - 4 + (i % 2) * 8, w = 10 + (i * 7 % 8); R(c, x, 0, w, 190, '#0c120e'); R(c, x + w - 2, 0, 2, 190, '#141c16'); } fog(c, t, 0.5, 60); }
// the old temple at the foot of the mountain: cedars, stone steps, the gate; o.inside: the main hall (candles, the priest chanting, Miyu seated)
function temple(c, t, o = {}) {
  if (o.inside) {
    R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 0, W, 110, '#2c2014'); for (let i = 0; i < 5; i++) R(c, 20 + i * 72, 0, 10, 110, '#3c2c1c'); R(c, 120, 20, 80, 70, '#3c2c1c'); R(c, 140, 30, 40, 50, '#c8a048'); E(c, 160, 54, 12, 16, '#e8c868'); glow(c, 160, 54, 50, 40, '#f8d888', 0.2);
    R(c, 0, 110, W, 80, '#4c3c28'); for (let i = 0; i < 6; i++) R(c, 0, 114 + i * 12, W, 1, '#3c2c1c');
    for (const x of [100, 220]) { R(c, x - 2, 80, 4, 30, '#8c6c3c'); E(c, x, 76, 2, 4 + Math.sin(t * 9 + x) * 0.8, '#f8d070'); glow(c, x, 76, 14, 14, '#f8c060', 0.25); }
    robe(c, JUSHOKU, 196, 156, { pose: 'kneel', f: -1, flip: true });
    if (o.miyu !== false) actor(c, MIYU, 132, 158, t, 'sad', { k: 'tp', seed: 3, noMark: true });
    if (o.smoke) for (let i = 0; i < 4; i++) { const u = fr(t * 0.2 + i / 4); c.save(); c.globalAlpha = 0.25 * (1 - u); E(c, 160 + Math.sin(u * 6 + i) * 8, 100 - u * 60, 4 + u * 6, 3, '#d8d8d0'); c.restore(); }
    return;
  }
  VG(c, 0, 0, W, 150, o.morning ? ['#8cb4d8', '#c8dce8', '#f4ecd8'] : ['#3c4c5c', '#6c7c7c', '#a8a89c']);
  for (let i = 0; i < 16; i++) { const x = i * 21 - 8, h = 90 + (i * 29 % 40); R(c, x - 1, 150 - h, 3, h, '#3c2c1c'); PF(c, [x - 10, 150 - h + 50, x, 150 - h, x + 10, 150 - h + 50], '#1c3424'); }
  R(c, 100, 40, 120, 60, '#5c4c3c'); PF(c, [86, 44, 160, 18, 234, 44], '#2c2c34'); R(c, 86, 42, 148, 4, '#1c1c24'); R(c, 130, 60, 60, 40, '#2c2014'); // the hall
  R(c, 132, 100, 56, 6, '#8c8c84'); for (let i = 0; i < 6; i++) R(c, 124 - i * 6, 106 + i * 8, 72 + i * 12, 8, i % 2 ? '#9c9c94' : '#8c8c84'); // stone steps
  R(c, 0, 150, W, 40, '#6c6c5c'); R(c, 112, 150, 96, 40, '#8c8c84');
  for (const x of [100, 220]) { R(c, x - 3, 108, 6, 42, '#5c3c24'); } R(c, 92, 104, 136, 6, '#3c2c1c'); R(c, 96, 112, 128, 3, '#5c3c24'); // the gate
}
// a bathroom mirror at night; o.k 0..1 the reflection's grin; Haruki's back (dark) at the bottom
function mirror(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c2024'); R(c, 0, 0, W, H, '#2c3034'); for (let i = 0; i < 8; i++) R(c, i * 40, 0, 1, 150, '#24282c'); R(c, 0, 150, W, 40, '#c8ccd0'); R(c, 60, 150, 200, 10, '#e8ecf0');
  R(c, 96, 14, 128, 128, '#8c949c'); R(c, 100, 18, 120, 120, '#3c4c54'); glow(c, 160, 70, 60, 50, '#c8d8e0', 0.15);
  c.save(); c.beginPath(); c.rect(100, 18, 120, 120); c.clip(); blit(c, harukiFace({ evil: (o.k || 0) > 0.5, blink: (o.k || 0) > 0.5 ? 0 : blinkOf(t, 5) }), 160, 150, 24, 48, { s: 2.6 }); c.restore();
  c.save(); c.globalAlpha = 0.12; PF(c, [100, 18, 150, 18, 110, 138, 100, 138], '#ffffff'); c.restore();
  E(c, 160, 196, 44, 30, '#0c0c10'); E(c, 160, 176, 18, 20, '#0c0c10'); // his head and shoulders, from behind (dark)
}
// days on a wall calendar: the number big; o.n day number
function dayCount(c, t, n, o = {}) { bgF(c, o.bg || '#2c2418'); R(c, 100, 26, 120, 110, '#f4f0e8'); R(c, 100, 26, 120, 22, '#8c3c2c'); TX(c, '日目', 166, 98, '#3c3428', 16, null); const s = textSpr(String(n), 16, '#3c3428'); c.save(); c.translate(150, 90); c.scale(3, 3); c.drawImage(s, -s.width / 2, -12); c.restore(); }
// small sparks of dust / spores in the dark so the picture keeps moving
function motes(c, t, col = '#c8d0d8', n = 10) { for (let i = 0; i < n; i++) { const u = fr(t * 0.06 + i / n); P(c, 20 + hash(i * 3) * 280, 20 + (1 - u) * 120, DA(col, 0.4 + 0.4 * Math.sin(t * 2 + i))); } }
