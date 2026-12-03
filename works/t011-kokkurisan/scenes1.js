/* ================= 都市伝説 #011 こっくりさん: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function shadow(c, st, x, y, o = {}) { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, k: 'sh' + (o.k || '') }), o.col || '#06060a', 'shd' + st.id + (o.k || '') + (o.arm || '') + (o.f == null ? -1 : o.f) + (o.col || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- cast (a present-day high school) ---- */
const SAKI = { id: 'sk', top: 'dress', coat: '#2c3450', skin: '#ecd0b8', hair: '#1c1418', hairStyle: 'long', shoes: '#3c2c1c' };
const MIKA = { id: 'mk', top: 'dress', coat: '#2c3450', skin: '#f0d4bc', hair: '#4c3020', hairStyle: 'curly', shoes: '#3c2c1c' };
const TOMO = { id: 'tm', top: 'dress', coat: '#2c3450', skin: '#e8c8ac', hair: '#2c2018', hairStyle: 'long', shoes: '#3c2c1c' };
const GUARD = { id: 'gd', top: 'uniform', coat: '#3c4c5c', pants: '#3c4c5c', shoes: '#141414', skin: '#d8ac88', hair: '#5c5c5c', hat: 'cap', hatCol: '#2c3c4c' };

/* ---- portraits ---- */
// Saki: long black hair, a sailor collar with a red scarf; o.fear
function sakiFace(o = {}) { return SPR('skF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#ecd0b8', sk2 = '#c8aa90'; PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#2c3450'); PF(c, [12, 38, 24, 46, 36, 38], '#f0f0f0'); PF(c, [16, 41, 24, 44, 16, 47], '#a82828'); PF(c, [32, 41, 24, 44, 32, 47], '#a82828'); E(c, 24, 20, 14, 14, '#1c1418'); R(c, 10, 22, 6, 22, '#1c1418'); R(c, 32, 22, 6, 22, '#1c1418'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); PF(c, [13, 18, 16, 9, 24, 7, 32, 9, 35, 18, 30, 13, 18, 13], '#1c1418'); L(c, 16, o.fear ? 15 : 16, 21, 16, '#2c2420'); L(c, 27, 16, 32, o.fear ? 15 : 16, '#2c2420'); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, o.fear ? 4 : 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, '#2c1c14'); } L(c, 24, 21, 23, 25, sk2); if (o.fear) { R(c, 22, 28, 4, 3, '#4c2c2c'); } else R(c, 21, 29, 6, 1, '#b85c5c'); }); }
// Mika: brown wavy hair, the same uniform; o.pale
function mikaFace(o = {}) { return SPR('mkF' + (o.blink || 0) + (o.pale ? 'p' : ''), 48, 48, c => { const sk = o.pale ? '#ddd0c8' : '#f0d4bc', sk2 = o.pale ? '#b8aca4' : '#ccae94'; PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#2c3450'); PF(c, [12, 38, 24, 46, 36, 38], '#f0f0f0'); PF(c, [16, 41, 24, 44, 16, 47], '#a82828'); PF(c, [32, 41, 24, 44, 32, 47], '#a82828'); for (let k = 0; k < 7; k++) E(c, 10 + k * 5, 14 + (k % 2) * 3, 5, 6, '#4c3020'); E(c, 11, 28, 5, 9, '#4c3020'); E(c, 37, 28, 5, 9, '#4c3020'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); PF(c, [14, 16, 18, 10, 30, 10, 34, 16, 28, 13, 20, 13], '#4c3020'); L(c, 16, 16, 21, 16, '#4c3020'); L(c, 27, 16, 32, 16, '#4c3020'); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, '#4c2c1c'); } L(c, 24, 21, 23, 25, sk2); R(c, 21, 29, 6, 1, o.pale ? '#8c7070' : '#c86060'); }); }
const PORTRAITS = { saki: p => withMouth('pmsk', sakiFace({ blink: p.blink, fear: p.id !== 'K1' }), p, 24, 29), mika: p => withMouth('pmmk', mikaFace({ blink: p.blink }), p, 24, 29) };

/* ---- places ---- */
// the classroom after school: windows on the left (o.dusk / o.dark), rows of desks, the back blackboard on the right (o.torii chalk torii in its corner)
function classroom(c, t, o = {}) { const dk = !!o.dark, du = !!o.dusk; R(c, 0, 0, W, H, dk ? '#14141c' : '#d8ccb0'); R(c, 0, 0, W, 16, dk ? '#0c0c10' : '#b8ac90');
  for (let i = 0; i < 3; i++) { const x = 8 + i * 52; VG(c, x, 26, 44, 60, dk ? ['#04040c', '#0c0c1c', '#14142a'] : du ? ['#5c3c5c', '#c86c4c', '#f0a860'] : ['#8cb0d8', '#b8cce0', '#e0e4d8']); R(c, x, 26, 44, 2, dk ? '#2c2c34' : '#8c8070'); R(c, x + 21, 26, 2, 60, dk ? '#2c2c34' : '#8c8070'); }
  R(c, 180, 24, 132, 70, dk ? '#0c1c14' : '#2c4c3c'); R(c, 178, 22, 136, 3, '#6c4c2c'); R(c, 180, 94, 132, 3, '#6c4c2c'); if (o.torii) { const a = o.torii; c.save(); c.globalAlpha = a; L(c, 288, 64, 288, 84, '#f0f0e8'); L(c, 302, 64, 302, 84, '#f0f0e8'); L(c, 282, 62, 308, 62, '#f0f0e8', 2); L(c, 285, 68, 305, 68, '#f0f0e8'); c.restore(); }
  R(c, 0, 110, W, 80, dk ? '#1c1814' : '#a8906c'); for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = 20 + k * 76 + r * 10, y = 118 + r * 30; R(c, x, y, 50, 6, dk ? '#3c3428' : '#c8a878'); R(c, x + 4, y + 6, 3, 14, dk ? '#2c2c2c' : '#5c5c5c'); R(c, x + 43, y + 6, 3, 14, dk ? '#2c2c2c' : '#5c5c5c'); } }
// the kokkuri sheet seen from above: a torii, yes / no, the kana chart; coin at (cx, cy) in sheet coords (0..240 x 0..120)
const KANA = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
function kanaPos(ch) { const i = KANA.indexOf(ch); return [12 + (i % 15) * 15, 72 + Math.floor(i / 15) * 15]; }
const SPOT = { torii: [120, 26], hai: [40, 30], iie: [200, 30] };
function sheet(c, x, y, o = {}) { const s = o.s || 1; c.save(); c.translate(x, y); c.scale(s, s); R(c, 0, 0, 240, 128, '#f4f0e4'); R(c, 0, 0, 240, 2, '#d8d0c0'); L(c, 112, 14, 112, 40, '#c81818', 2); L(c, 128, 14, 128, 40, '#c81818', 2); L(c, 104, 12, 136, 12, '#c81818', 3); L(c, 108, 19, 132, 19, '#c81818', 2); TX(c, 'はい', 24, 22, '#1c1c1c', 16, null); TX(c, 'いいえ', 176, 22, '#1c1c1c', 16, null); for (let i = 0; i < 45; i++) { const [px, py] = [12 + (i % 15) * 15, 72 + Math.floor(i / 15) * 15]; TX(c, KANA[i], px - 5, py - 6, o.hl && o.hl === KANA[i] ? '#c81818' : '#3c3c44', 12, null); }
  if (o.coin) { const [cx, cy] = o.coin; E(c, cx, cy, 9, 9, '#b8743c'); E(c, cx, cy, 7, 7, '#d8945c'); TX(c, '10', cx - 6, cy - 5, '#8c4c24', 12, null); if (o.fingers) for (let k = 0; k < o.fingers; k++) { const a = -Math.PI / 2 + (k - (o.fingers - 1) / 2) * 0.8; const fx = cx + Math.cos(a) * 8, fy = cy + Math.sin(a) * 8; L(c, fx, fy, fx + Math.cos(a) * 40, fy + Math.sin(a) * 40, ['#ecd0b8', '#f0d4bc', '#e8c8ac'][k], 7); E(c, fx, fy, 4, 4, '#f0d8c4'); } }
  if (o.torn) { c.globalAlpha = 1; for (let i = 0; i < 12; i++) L(c, hash(i) * 240, 0, hash(i * 3) * 240, 128, '#8c8478'); }
  c.restore(); }
function coinPath(pts, k) { const n = pts.length - 1, u = Math.min(n, k * n), i = Math.min(n - 1, Math.floor(u)), f = u - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
