/* ================= 文庫 #020 耳なし芳一: helpers, cast, places, props & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 4) % 4;

const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; }; // 0..1 through a line
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function rain(c, t, a = 1, n = 70) { c.save(); c.globalAlpha = 0.5 * a; for (let i = 0; i < n; i++) { const x = (hash(i) * 360 + t * 50) % 340 - 10, y = (hash(i + 99) * 200 + t * 260) % 200 - 10; L(c, x, y, x - 3, y + 8, '#a8b8d0'); } c.restore(); }
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });

/* ---- cast (Akamagaseki, the Amidaji temple; the ghosts of the Heike) ---- */
const HOICHI = { id: 'ho', spk: 'hoichi', robe: '#4c4c58', robe2: '#3c3c48', trim: '#a8a8b0', sash: '#2c2c34', skin: '#e8c8a4', skin2: '#c8a484', hair: '#c8a888' };
const HOICHI_N = { id: 'hn', spk: 'hoichi', robe: '#e8c8a4', robe2: '#c8a484', trim: '#e8c8a4', sash: '#d8b894', skin: '#e8c8a4', skin2: '#c8a484', hair: '#c8a888' }; // bare (the sutra night)
const JUSHOKU = { id: 'ju', spk: 'jushoku', robe: '#2c2c34', robe2: '#1c1c24', trim: '#c89c48', sash: '#a87c34', skin: '#e0c0a0', skin2: '#c09c7c', hair: '#c8b8a8', old: true };
const GENAN = { id: 'ge', spk: 'genan', robe: '#6c5c44', robe2: '#5c4c38', trim: '#c8b898', sash: '#3c3024', skin: '#e4c4a4', skin2: '#c4a484', hair: '#1c1c24', hat: 'bun' };
const GENAN2 = { id: 'g2', robe: '#5c5448', robe2: '#4c4438', trim: '#b8b0a0', sash: '#2c2c2c', skin: '#dcb898', skin2: '#bc9878', hair: '#1c1c24', hat: 'bun' };
const BUSHI = { id: 'bu', spk: 'bushi', robe: '#2c3040', robe2: '#1c2030', trim: '#8c94b0', sash: '#141820', skin: '#c8ccd8', skin2: '#a0a4b4', hair: '#141418', hat: 'kabuto', hatCol: '#1c1c24', armor: '#5c6488' };
const ROJO = { id: 'ro', spk: 'rojo', robe: '#5c3c5c', robe2: '#4c2c4c', trim: '#e8dcc8', sash: '#c8a048', skin: '#f0e0d4', skin2: '#d0bcb0', hair: '#d8d8d0', female: true, long: true, old: true };
const NYOBO = { id: 'ny', robe: '#a84c5c', robe2: '#8c3c4c', trim: '#f4e8d8', sash: '#e8c048', skin: '#f4e4d8', skin2: '#d4c0b4', hair: '#0c0c14', female: true, long: true };
const KUGE = { id: 'kg', robe: '#e8e0c8', robe2: '#c8c0a8', trim: '#8c7c5c', sash: '#5c4c3c', skin: '#f0dcd0', skin2: '#d0bcb0', hair: '#1c1c24', hat: 'eboshi' };
const KUGE2 = { id: 'k2', robe: '#7c5c9c', robe2: '#6c4c8c', trim: '#e8e0c8', sash: '#3c2c4c', skin: '#f0dcd0', skin2: '#d0bcb0', hair: '#1c1c24', hat: 'eboshi' };
const NII = { id: 'ni', robe: '#3c3448', robe2: '#2c2438', trim: '#d8d0e0', sash: '#8c7cac', skin: '#f0dcd0', skin2: '#d0bcb0', hair: '#e0e0e8', female: true, long: true, old: true }; // 二位の尼
const MIKADO = { id: 'mk', robe: '#f0e8d0', robe2: '#d8ccb0', trim: '#c84848', sash: '#c8a048', skin: '#f8e8dc', skin2: '#dcc8bc', hair: '#141418', hat: 'bun' }; // the child emperor
// ghosts: the same figures, pale blue and see-through
function ghostFig(c, st, x, y, a, o = {}) { if (a <= 0) return; const f = robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr }); c.save(); c.globalAlpha = a * 0.7; blit(c, f, x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); c.globalAlpha = a * 0.45; blit(c, tintSpr(f, '#8cb4e8', 'gh' + st.id + (o.pose || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); c.restore(); }

/* ---- props ---- */
// the biwa: a pear-shaped lute; x,y = the body's centre; ang tilt (the neck goes up-right)
function biwa(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.ang || -0.6); L(c, 0, 0, 0, -26, '#5c3418', 3); PF(c, [-2, -26, 2, -26, 3, -32, -1, -31], '#3c200c'); E(c, 0, 4, 8, 11, '#5c3418'); E(c, 0, 4, 7, 10, '#a0642c'); E(c, -2, 0, 2.5, 4, '#c08040'); R(c, -5, 11, 10, 2, '#3c200c'); E(c, -3, -2, 1.2, 0.8, '#3c200c'); E(c, 3, -2, 1.2, 0.8, '#3c200c'); for (let k = -1; k <= 1; k += 2) L(c, k, 12, k * 0.4, -26, '#e8dcb8'); c.restore(); }
// a seated blind player with his biwa (sitting cross-legged, facing right; o.play: the plectrum moves)
function hoichiPlay(c, x, y, t, o = {}) { const st = o.st || HOICHI; if (o.ghostA) ghostFig(c, st, x, y, o.ghostA, { pose: 'sit' }); else robe(c, st, x, y, { pose: 'sit', blink: 2, flip: o.flip }); const sw = o.play ? Math.sin(t * (o.fast ? 14 : 7)) * 2 : 0; biwa(c, x + (o.flip ? -9 : 9), y - 12, 0.85, { ang: o.flip ? 1.15 : -1.15 }); E(c, x + (o.flip ? -8 : 8), y - 10 + sw, 2, 2, st.skin); if (o.play) for (let i = 0; i < 3; i++) { const u = fr(t * 0.8 + i / 3); c.save(); c.globalAlpha = 0.5 * (1 - u); TX(c, '♪', x + (o.flip ? -22 : 14) + u * (o.flip ? -12 : 12), y - 36 - u * 22 - i * 4, '#e8dcb8', 12, null); c.restore(); } }
// will-o'-wisps: pale blue fire balls with tails
function onibi(c, x, y, t, i = 0, s = 1) { const yy = y + Math.sin(t * 2 + i) * 3, xx = x + Math.sin(t * 1.3 + i * 2) * 2; glow(c, xx, yy, 14 * s, 14 * s, '#78a8f8', 0.35); PF(c, [xx - 3 * s, yy, xx, yy - 10 * s + Math.sin(t * 8 + i) * 2, xx + 3 * s, yy], '#a8c8f8'); E(c, xx, yy, 3.4 * s, 3.4 * s, '#c8dcf8'); E(c, xx, yy, 1.6 * s, 1.6 * s, '#f4f8ff'); }
function onibiField(c, t, n, area, s = 1, a = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) onibi(c, area[0] + hash(i * 7) * area[2], area[1] + hash(i * 13) * area[3], t, i, s * (0.7 + hash(i) * 0.5)); c.restore(); }
// a paper lantern on a pole (held by the temple men)
function chochin(c, x, y, t, i = 0) { const sw = Math.sin(t * 3 + i) * 1.5; L(c, x, y, x + sw, y + 8, '#3c2c1c'); E(c, x + sw, y + 14, 5, 7, '#f0c870'); R(c, x + sw - 5, y + 7, 10, 2, '#3c2c1c'); R(c, x + sw - 5, y + 20, 10, 2, '#3c2c1c'); L(c, x + sw - 4, y + 14, x + sw + 4, y + 14, '#c8a050'); glow(c, x + sw, y + 14, 34, 26, '#f8c060', 0.28); }
// the Heike crab (its shell looks like an angry face)
function heikegani(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (let k = -1; k <= 1; k += 2) for (let j = 0; j < 3; j++) L(c, k * 7, 1 + j * 2, k * (14 + Math.sin(t * 6 + j) * 1), 6 + j * 3, '#7c2c1c', 2); E(c, 0, 0, 10, 8, '#a83c24'); E(c, 0, -1, 9, 7, '#c8502c'); L(c, -6, -3, -2, -1, '#5c1c10', 2); L(c, 6, -3, 2, -1, '#5c1c10', 2); L(c, -4, 3, 4, 3, '#5c1c10'); E(c, -4, -1, 1.5, 1, '#5c1c10'); E(c, 4, -1, 1.5, 1, '#5c1c10'); c.restore(); }
// a small wooden boat
function boat(c, x, y, t, o = {}) { const b = Math.sin(t * 1.6 + x) * 1.5; PF(c, [x - 30, y + b, x + 30, y + b, x + 22, y + 8 + b, x - 24, y + 8 + b], o.col || '#5c3c24'); L(c, x - 30, y + b, x + 30, y + b, '#8c6440'); if (o.sail) { L(c, x, y + b, x, y - 34 + b, '#3c2c1c', 2); R(c, x - 14, y - 32 + b, 28, 24, o.sail); } }

/* ---- places ---- */
// the sea at Dan-no-ura. o.night, o.wisps (0..1), o.battle (boats, arrows, red banners of the Heike), o.rough
function sea(c, t, o = {}) {
  if (o.night) nightSky(c, t, 110); else VG(c, 0, 0, W, 110, o.battle ? ['#5c6c84', '#8c94a0', '#c8b8a0'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  PF(c, [0, 96, 50, 84, 110, 92, 170, 80, 240, 90, 320, 84, 320, 104, 0, 104], o.night ? '#141c24' : '#4c5c4c'); // the far shore of Kyushu
  const amp = o.rough ? 3 : 1.5;
  waveBand(c, 100, amp, 0.05, 1.2, t, o.night ? '#142438' : '#3c6c8c', o.night ? '#2c4c6c' : '#8cb8d0', 0, W, 150);
  waveBand(c, 124, amp * 1.4, 0.04, 1.6, t + 2, o.night ? '#0c1828' : '#2c5c7c', o.night ? '#24405c' : '#7ca8c4', 0, W, 190);
  if (o.battle) { for (let i = 0; i < 4; i++) boat(c, 40 + i * 80, 118 + (i % 2) * 14, t, { sail: i % 2 ? '#c81c1c' : '#f0ece4' }); for (let i = 0; i < 9; i++) { const u = fr(t * 0.7 + i / 9), x = lerp(-20, 340, u), y = 60 + (i * 13 % 40) + Math.sin(u * 3) * -10; L(c, x, y, x - 10, y + 2, '#2c2418', 1); } }
  if (o.wisps) onibiField(c, t, 14, [10, 92, 300, 80], 0.9, o.wisps);
}
// the Amidaji temple from the garden: the main hall, the veranda along its side, a stone lantern, pines. o.night, o.rain, o.door (the back gate open)
function temple(c, t, o = {}) {
  if (o.night) nightSky(c, t, 120); else VG(c, 0, 0, W, 120, o.dusk ? ['#2c3450', '#8c6c7c', '#e8a87c'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  if (o.night && !o.rain) moon(c, 268, 26, 8, t);
  PF(c, [40, 66, 150, 28, 260, 66], o.night ? '#141418' : '#2c2c34'); R(c, 34, 64, 232, 4, '#0c0c10'); R(c, 56, 68, 188, 44, o.night ? '#2c2014' : '#5c4430'); for (let i = 0; i < 6; i++) R(c, 60 + i * 36, 68, 4, 44, o.night ? '#1c140c' : '#3c2c1c'); // the hall
  R(c, 44, 108, 212, 6, o.night ? '#3c2c1c' : '#8c6c44'); R(c, 44, 114, 212, 3, '#1c140c'); for (let i = 0; i < 6; i++) R(c, 50 + i * 40, 117, 3, 10, '#2c2014'); // the veranda
  R(c, 0, 126, W, 64, o.night ? '#1c1c18' : '#7c7460'); for (let i = 0; i < 20; i++) R(c, (i * 37) % W, 132 + (i * 23) % 50, 6, 2, o.night ? '#2c2c28' : '#8c8470');
  for (const [x, h] of [[14, 70], [300, 84]]) { L(c, x, 126, x + 2, 126 - h, '#2c1c14', 3); for (let k = 0; k < 3; k++) E(c, x + (k % 2 ? 10 : -6), 126 - h + k * 16, 16, 6, o.night ? '#0c1810' : '#2c4c2c'); }
  R(c, 276, 112, 10, 14, '#5c5c58'); PF(c, [270, 112, 281, 104, 292, 112], '#4c4c48'); E(c, 281, 117, 2, 2, o.night ? '#f8d888' : '#2c2c2c');
  if (o.rain) { rain(c, t, 1); dim(c, 0.15); }
}
// the back veranda at night, seen close: floorboards, a sliding door with a lamp behind it, the dark garden
function engawa(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c0c14'); nightSky(c, t, 90); if (!o.dark) moon(c, 60, 24, 7, t);
  R(c, 0, 60, W, 70, '#141c14'); for (let i = 0; i < 8; i++) { const x = i * 44 + 10; E(c, x, 74 + (i % 3) * 4, 20, 10, '#0c140c'); }
  R(c, 0, 0, 40, 160, '#24180e'); R(c, 280, 0, 40, 160, '#24180e'); R(c, 0, 0, W, 12, '#1c140c'); // pillars and eave
  R(c, 0, 128, W, 62, '#5c4430'); for (let i = 0; i < 8; i++) R(c, 0, 132 + i * 8, W, 1, '#4c3824'); R(c, 0, 126, W, 3, '#3c2c1c'); // floorboards
  if (o.lamp !== false && !o.dark) { glow(c, 160, 160, 140, 60, '#f8d888', 0.12); }
  for (let i = 0; i < 8; i++) { const x = (hash(i * 3) * W + t * 6 * (1 + hash(i))) % (W + 20) - 10, y = 70 + hash(i * 11) * 50 + Math.sin(t * 1.5 + i) * 6; c.save(); c.globalAlpha = 0.5 + 0.4 * Math.sin(t * 2 + i * 1.7); R(c, x, y, 1, 1, o.dark ? '#a8c8f8' : '#d8f088'); c.restore(); } // insects / drifting motes over the garden
  if (o.dark) dim(c, o.dark);
}
// the graveyard by the shore: rows of stone monuments, a large one for the child emperor, rain and wisps. o.lantern (temple men with lanterns), o.wisps 0..1
function graveyard(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#06080e', '#0c1420', '#141c28']); if (o.rain !== false) { /* no moon in the rain */ } else moon(c, 270, 26, 7, t);
  PF(c, [0, 100, 60, 90, 140, 96, 220, 86, 320, 94, 320, 120, 0, 120], '#0c1014'); R(c, 0, 116, W, 74, '#14181c');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = 14 + i * 36 + (r % 2) * 16, y = 104 + r * 22, h = 18 + (i * 7 % 6); if (r === 2 && i > 3 && i < 6) continue; R(c, x, y - h, 10, h, r === 2 ? '#4c4c50' : '#34343a'); PF(c, [x - 1, y - h, x + 5, y - h - 4, x + 11, y - h], r === 2 ? '#3c3c40' : '#2c2c30'); R(c, x, y - h, 2, h, '#24242a'); } // the stones
  // the emperor's stone, centre front, bigger, with a little roof
  R(c, 146, 116, 30, 50, '#5c5c60'); PF(c, [140, 118, 161, 104, 182, 118], '#3c3c40'); R(c, 146, 116, 4, 50, '#44444a'); R(c, 140, 164, 42, 6, '#44444a'); for (let k = 0; k < 4; k++) R(c, 159, 124 + k * 9, 4, 6, '#3c3c40');
  if (o.wisps) onibiField(c, t, 22, [6, 62, 308, 90], 1, o.wisps);
  if (o.rain !== false) { rain(c, t, 1, 90); }
}
// the "mansion" Hoichi believes he is in: a great hall, lamps, bamboo blinds, rows of court people. o.reveal 0..1: the hall fades into the graveyard
function mansion(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 0, W, 108, '#3c2818'); R(c, 0, 0, W, 10, '#140c08');
  for (let i = 0; i < 6; i++) { const x = 6 + i * 53; R(c, x, 14, 47, 92, '#b8a070'); for (let k = 0; k < 18; k++) R(c, x, 16 + k * 5, 47, 1, '#8c7448'); R(c, x, 14, 47, 3, '#7c2c2c'); } // blinds
  R(c, 0, 106, W, 4, '#140c08'); R(c, 0, 110, W, 80, '#6c5034'); for (let i = 0; i < 9; i++) R(c, 0, 114 + i * 9, W, 1, '#5c4228');
  for (const x of [30, 290]) { R(c, x - 2, 96, 4, 26, '#2c1c10'); R(c, x - 7, 84, 14, 13, '#f4e0a8'); glow(c, x, 90, 40, 34, '#f8d888', 0.3 + 0.04 * Math.sin(t * 6 + x)); }
  if (o.people !== false) { const row = [[KUGE, 58, 140], [NYOBO, 96, 146], [KUGE2, 222, 146], [NYOBO, 262, 140], [ROJO, 120, 132]]; row.forEach(([st, x, y], i) => robe(c, st, x, y, { pose: 'kneel', flip: x > 160, f: -1 })); }
  if (o.reveal) { c.save(); c.globalAlpha = o.reveal; graveyard(c, t, { wisps: 1 }); c.restore(); }
}
// the great gate (an illusion): o.open 0..1
function bigGate(c, t, o = {}) {
  nightSky(c, t, 130); R(c, 0, 120, W, 70, '#1c1c1c');
  R(c, 70, 52, 180, 10, '#2c1c14'); PF(c, [50, 54, 160, 22, 270, 54], '#141418'); for (const x of [84, 226]) R(c, x, 62, 10, 62, '#3c2418');
  const k = o.open || 0; R(c, 94, 66, 66 * (1 - k), 56, '#4c2c1c'); R(c, 160 + 66 * k, 66, 66 * (1 - k), 56, '#4c2c1c'); if (k > 0) { R(c, 94 + 66 * (1 - k), 66, 132 * k, 56, '#0c0806'); glow(c, 160, 100, 60 * k, 30, '#f8d888', 0.25 * k); }
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) E(c, 104 + i * 56 + (i ? 66 : 0) * 0 + j * 12 * (1 - k), 80 + j * 10, 1.5, 1.5, '#c8a048');
  R(c, 0, 0, W, 190, 'rgba(0,0,0,0)');
}
// a priest's room by lamplight (the morning question, the sutra night)
function room(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, o.day ? '#6c5438' : '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = 8 + i * 52; R(c, x, 14, 46, 96, o.day ? '#e8dcc0' : '#b8a888'); for (let k = 1; k < 4; k++) R(c, x, 14 + k * 24, 46, 1, '#8c7c64'); R(c, x + 22, 14, 2, 96, '#8c7c64'); }
  if (o.dusk) { c.save(); c.globalAlpha = 0.35; R(c, 0, 14, W, 96, '#f8883c'); c.restore(); }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, 76, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, 76, '#6c6444'); R(c, 0, 150, W, 1, '#6c6444');
  if (o.lamp !== false && !o.day) { R(c, 286, 92, 4, 24, '#3c2c1c'); R(c, 280, 80, 16, 14, '#f4e0a8'); glow(c, 288, 88, 50, 40 + 3 * Math.sin(t * 5), '#f8d888', 0.25 + 0.05 * Math.sin(t * 7)); }
  for (let i = 0; i < 14; i++) { const u = fr(t * 0.05 + hash(i * 5)), x = (hash(i) * W + Math.sin(t * 0.6 + i) * 12) % W, y = 20 + u * 150; c.save(); c.globalAlpha = 0.35 * Math.sin(u * Math.PI); R(c, x, y, 1, 1, '#f8e8c0'); c.restore(); } // dust in the light
}
// the sutra-covered body (front, seated): rows of tiny black characters on the skin; o.ears: 'bare' shows the two unwritten ears lit; o.half 0..1 how much is written (the brush goes down)
function sutraBody(c, x, y, t, o = {}) {
  const sk = '#e8c8a4', sk2 = '#c8a484', ink = '#1c1418';
  E(c, x, y + 10, 46, 12, sk2); E(c, x, y + 8, 44, 11, sk); // crossed legs
  PF(c, [x - 26, y + 4, x - 22, y - 50, x + 22, y - 50, x + 26, y + 4], sk); L(c, x - 22, y - 50, x - 26, y + 4, sk2); L(c, x + 22, y - 50, x + 26, y + 4, sk2); // torso
  R(c, x - 6, y - 60, 12, 12, sk2); E(c, x, y - 74, 15, 17, sk2); E(c, x - 0.5, y - 74.5, 14, 16, sk); // neck, head
  E(c, x - 15, y - 72, 3, 5, o.ears === 'bare' ? '#f4dcbc' : sk2); E(c, x + 15, y - 72, 3, 5, o.ears === 'bare' ? '#f4dcbc' : sk2); // the ears
  L(c, x - 8, y - 76, x - 3, y - 76, '#2c2020'); L(c, x + 3, y - 76, x + 8, y - 76, '#2c2020'); L(c, x - 2, y - 66, x + 2, y - 66, '#8c5c4c'); // closed eyes, mouth
  E(c, x - 30, y - 4, 6, 5, sk); E(c, x + 30, y - 4, 6, 5, sk); L(c, x - 22, y - 46, x - 30, y - 6, sk2, 5); L(c, x + 22, y - 46, x + 30, y - 6, sk2, 5); // arms resting on the knees
  const lim = y + 16 - (o.half == null ? 1 : o.half) * 110; c.save(); c.beginPath(); c.rect(x - 60, lim, 120, 200); c.clip();
  for (let r = 0; r < 26; r++) for (let k = 0; k < 9; k++) { const yy = y - 88 + r * 4, xx = x - 20 + k * 5 + (r % 2) * 2; const head = yy < y - 58, inHead = (xx - x) ** 2 / 169 + (yy - (y - 74)) ** 2 / 225 < 1; if (head && !inHead) continue; if (!head && yy > y + 12) continue; R(c, xx, yy, 2, 1, ink); if (r % 3 === 0) P(c, xx + 1, yy + 2, ink); }
  for (let r = 0; r < 4; r++) for (let k = 0; k < 14; k++) R(c, x - 40 + k * 6, y + 4 + r * 3, 2, 1, ink); // on the legs
  c.restore();
  if (o.ears === 'bare') { const a = 0.5 + 0.3 * Math.sin(t * 5); for (const s of [-1, 1]) { c.save(); c.globalAlpha = a; c.strokeStyle = '#f8e070'; c.lineWidth = 1; c.beginPath(); c.ellipse(x + s * 15, y - 72, 6, 8, 0, 0, TAU); c.stroke(); c.restore(); } }
}
// a writing brush with ink
function brush(c, x, y, t) { const w = Math.sin(t * 6) * 2; L(c, x, y, x + 14 + w, y - 22, '#8c6c3c', 2); PF(c, [x - 1, y, x + 2, y + 1, x - 2, y + 6], '#141418'); }
// the armored hand (only its dark shape), reaching from the right
function ironHand(c, x, y, k = 1) { c.save(); c.globalAlpha = k; L(c, W + 10, y + 30, x + 12, y + 4, '#141820', 10); L(c, W + 10, y + 30, x + 12, y + 4, '#2c3448', 6); E(c, x + 6, y, 9, 7, '#1c2030'); for (let i = 0; i < 4; i++) L(c, x + 2, y - 4 + i * 3, x - 8, y - 6 + i * 4, '#2c3448', 3); c.restore(); }
// the floorboards with a dark smear (the morning: blood, never a wound)
function bloodFloor(c, t, k = 1) { R(c, 0, 0, W, H, '#140e0a'); for (let i = 0; i < 12; i++) R(c, 0, 60 + i * 12, W, 1, '#24180e'); glow(c, 150, 120, 90, 60, '#f8c060', 0.35); c.save(); c.globalAlpha = k; E(c, 168, 132, 22, 6, '#24100c'); E(c, 160, 130, 12, 4, '#2e120e'); E(c, 186, 136, 5, 2, '#24100c'); c.restore(); }

/* ---- portraits (48x48) ---- */
// one face builder (from the Heian works); adds: hair 'kabuto' (a dark helmet shading the eyes), o.ghost (pale blue), o.closed (always-closed eyes: the blind player)
function heianFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || '') + (o.sutra ? 's' : '') + (o.ghost ? 'g' : ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : 12;
    if (o.hair === 'long') PF(c, [8, 48, 7, 22, 13, 7, 35, 7, 41, 22, 40, 48], hc);
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar) { PF(c, [16, 37, 24, 47, 32, 37], o.collar[0]); if (o.collar[1]) PF(c, [19, 37, 24, 43, 29, 37], o.collar[1]); }
    if (o.armor) { for (let k = 0; k < 4; k++) R(c, 2 + k * 2, 38 + k * 2.5, 44 - k * 4, 2, k % 2 ? o.armor : shadeCol(o.armor, 0.7)); R(c, 0, 37, 10, 11, o.armor); R(c, 38, 37, 10, 11, o.armor); for (let k = 0; k < 3; k++) { R(c, 0, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); R(c, 38, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); } }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.hair === 'eboshi') { R(c, 13, 8, 22, 5, '#2c2c30'); PF(c, [12, 11, 36, 11, 34, 3, 27, 0, 14, 2], '#141418'); L(c, 12, 11, 36, 11, '#3c3c44'); P(c, 20, 4, '#3c3c48'); }
    else if (o.hair === 'long') { PF(c, [12, 22, 15, 9, 33, 9, 36, 22, 31, 12, 17, 12], hc); L(c, 24, 9, 24, 12, sk2); }
    else if (o.hair === 'bun') { R(c, 13, 8, 22, 5, hc); E(c, 24, 4, 5, 4, hc); R(c, 21, 7, 6, 1, '#5c5c64'); }
    else if (o.hair === 'shaved') { E(c, 24, 11, 11, 5, sk); E(c, 24, 10, 9, 3, DA(sk2, 0.5)); E(c, 19, 10, 3, 1.5, '#f8e4cc'); }
    E(c, 11.5 - (o.wide ? 1 : 0), 22, 2, 3, sk2); E(c, 36.5 + (o.wide ? 1 : 0), 22, 2, 3, sk2);
    const by = o.hair === 'long' ? 16 : 15;
    if (o.brow === 'sharp') { L(c, 15, by, 21, by + 2, '#2c2420', 2); L(c, 27, by + 2, 33, by, '#2c2420', 2); }
    else if (o.brow === 'grey') { L(c, 15, by, 21, by, '#a8a8a0', 2); L(c, 27, by, 33, by, '#a8a8a0', 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 1, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 33, by + 1, '#3c3030'); }
    else { L(c, 16, by, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 32, by, '#3c3030'); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.closed) { ER(c, x0 + 2.5, ey, 3, 1.6, '#2c2020', Math.PI * 0.1, Math.PI * 0.9); continue; }
      if (o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.eye === 'sharp') { R(c, x0, ey, 5, 2, '#f0e8dc'); R(c, x0 + 2, ey, 2, 2, '#141010'); L(c, x0, ey - 1, x0 + 4, ey - 1, '#2c2020'); }
      else if (o.eye === 'small') { R(c, x0 + 1, ey, 3, 2, '#141010'); L(c, x0, ey + 2, x0 + 4, ey + 2, sk2); }
      else { L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0'); }
    }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); L(c, 18, 11, 30, 11, sk2); }
    if (o.mous) { L(c, 19, 28, 23, 27, '#1c1c24'); L(c, 25, 27, 29, 28, '#1c1c24'); }
    R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
    if (o.cheek) { E(c, 18, 27, 2, 1, o.cheek); E(c, 30, 27, 2, 1, o.cheek); }
    if (o.hair === 'kabuto') { // a heavy helmet: bowl, brim, neck guard, the horns; the face below is in shadow
      c.save(); c.globalAlpha = 0.55; R(c, 10, 12, 28, 12, '#06080c'); c.restore();
      E(c, 24, 10, 15, 9, '#1c1c24'); R(c, 7, 11, 34, 4, '#2c2c38'); for (let k = 0; k < 5; k++) L(c, 14 + k * 5, 2 + Math.abs(2 - k), 14 + k * 5, 11, '#34344a');
      PF(c, [4, 14, 10, 14, 8, 30, 2, 28], '#24283c'); PF(c, [44, 14, 38, 14, 40, 30, 46, 28], '#24283c'); for (let k = 0; k < 3; k++) { L(c, 3, 18 + k * 4, 9, 18 + k * 4, '#5c6488'); L(c, 39, 18 + k * 4, 45, 18 + k * 4, '#5c6488'); }
      PF(c, [18, 3, 12, -4, 15, 3], '#c8a048'); PF(c, [30, 3, 36, -4, 33, 3], '#c8a048'); R(c, 22, 2, 4, 3, '#c8a048');
      for (const x0 of [16, 27]) { R(c, x0 + 1, ey, 3, 1, '#a8c8f8'); }
    }
    if (o.sutra) { c.save(); c.beginPath(); c.ellipse(23.5, 21.5, fw - 0.5, 13.5, 0, 0, TAU); c.rect(19, 31, 10, 7); c.clip(); for (let r = 0; r < 9; r++) for (let k = 0; k < 7; k++) { const xx = 13 + k * 3.4 + (r % 2) * 1.5, yy = 9 + r * 3.2; if (Math.abs(yy - (by + 4)) < 3.0 && (Math.abs(xx - 18.5) < 4.5 || Math.abs(xx - 29.5) < 4.5)) continue; if (Math.abs(yy - 30) < 2.4 && Math.abs(xx - 24) < 5.5) continue; R(c, Math.round(xx), Math.round(yy), 2, 1, '#1c1418'); } c.restore(); c.save(); c.beginPath(); c.rect(2, 37, 44, 11); c.clip(); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) R(c, 4 + k * 3.5 + (r % 2), 39 + r * 3, 2, 1, '#1c1418'); c.restore(); for (const x0 of [16, 27]) { if (o.closed) { R(c, x0 - 1, ey - 1, 7, 3, '#e8c8a4'); R(c, x0, ey, 5, 1, '#1c1418'); R(c, x0 + 1, ey + 1, 3, 1, '#1c1418'); } else R(c, x0, ey + 1, 5, 2, '#1c1418'); } R(c, 21, 30, 6, 2, o.lip || '#8c5c4c'); E(c, 11.5, 22, 2, 3, '#f4dcbc'); E(c, 36.5, 22, 2, 3, '#f4dcbc'); }
    if (o.ghost) { c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.3; R(c, 0, 0, 48, 48, '#5c8cd8'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  });
}
const hoichiFace = (o = {}) => heianFace('hoF', Object.assign({ sk: '#e8c8a4', sk2: '#c8a484', cloth: '#4c4c58', collar: ['#a8a8b0'], hair: 'shaved', brow: 'gentle', closed: true }, o));
const hoichiFaceW = (o = {}) => heianFace('hoW', Object.assign({ sk: '#e8c8a4', sk2: '#c8a484', cloth: '#4c4c58', collar: ['#a8a8b0'], hair: 'shaved', brow: 'worry', closed: true }, o));
const jushokuFace = (o = {}) => heianFace('juF', Object.assign({ sk: '#e0c0a0', sk2: '#c09c7c', cloth: '#2c2c34', collar: ['#c89c48'], hair: 'shaved', brow: 'grey', eye: 'small', wrinkles: true }, o));
const genanFace = (o = {}) => heianFace('geF', Object.assign({ sk: '#e4c4a4', sk2: '#c4a484', cloth: '#6c5c44', collar: ['#c8b898'], hair: 'bun', brow: 'gentle', eye: 'gentle' }, o));
const rojoFace = (o = {}) => heianFace('roF', Object.assign({ sk: '#f0e0d4', sk2: '#d0bcb0', cloth: '#5c3c5c', collar: ['#e8dcc8', '#c8a048'], hair: 'long', hairCol: '#d8d8d0', brow: 'grey', eye: 'small', wrinkles: true, lip: '#a85c5c' }, o));
const bushiFace = (o = {}) => heianFace('buF', Object.assign({ sk: '#c8ccd8', sk2: '#a0a4b4', cloth: '#2c3040', collar: ['#8c94b0'], hair: 'kabuto', brow: 'sharp', eye: 'sharp', armor: '#5c6488', mous: true }, o));
const PORTRAITS = {
  hoichi: p => withMouth('pmho', hoichiFace({}), p, 24, 30), jushoku: p => withMouth('pmju', jushokuFace({ blink: p.blink }), p, 24, 30),
  genan: p => withMouth('pmge', genanFace({ blink: p.blink }), p, 24, 30), rojo: p => withMouth('pmro', rojoFace({ blink: p.blink }), p, 24, 30),
  bushi: p => withMouth('pmbu', bushiFace({}), p, 24, 30),
};
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
