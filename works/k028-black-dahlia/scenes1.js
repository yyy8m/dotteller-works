/* ================= 記録 #028 ブラック・ダリア事件: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, Math.round(-s.width / 2), -9); c.restore(); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function shadow(c, st, x, y, o = {}) { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, k: 'sh' + (o.k || '') }), o.col || '#06060a', 'shd' + st.id + (o.k || '') + (o.arm || '') + (o.f == null ? -1 : o.f) + (o.col || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }
// a counter that rolls up to n (o.suffix)
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }

/* ---- cast (1920s–1940s) ---- */
const ELIZA = { id: 'el', top: 'dress', coat: '#16161c', shirt: '#e8e4dc', skin: '#f2dccc', hair: '#120e10', hairStyle: 'curly', shoes: '#101010' };
const GIRL = { id: 'gl', kid: true, top: 'dress', coat: '#5c6c8c', skin: '#f0d0b8', hair: '#2c1c14', hairStyle: 'long', shoes: '#3c2c1c' };
const SISTERS = ['#8c5c5c', '#5c7c8c', '#5c6c8c', '#7c7c5c', '#8c6c7c'].map((col, i) => ({ id: 'ss' + i, kid: i > 1, top: 'dress', coat: col, skin: '#f0d0b8', hair: ['#3c2818', '#4c3020', '#2c1c14', '#5c3c24', '#3c2818'][i], hairStyle: 'long', shoes: '#3c2c1c' }));
const MOTHER = { id: 'mo', top: 'dress', coat: '#5c5c64', skin: '#e8c8ac', hair: '#5c4434', hairStyle: 'curly', shoes: '#2c2018' };
const FATHER = { id: 'fa', top: 'jacket', coat: '#5c4c3c', shirt: '#e8e4d8', tie: '#3c2c24', pants: '#4c3c30', shoes: '#1c1410', skin: '#e0b898', hair: '#4c3c2c', hairStyle: 'short', hat: 'fedora', hatCol: '#3c3024' };
const GORDON = { id: 'gd', top: 'uniform', coat: '#6c6448', coat2: '#4c4630', pants: '#6c6448', shoes: '#2c2018', skin: '#e0b898', hair: '#3c2c1c', hairStyle: 'short', hat: 'police', hatCol: '#5c5638' };
const MANLEY = { id: 'mn', top: 'jacket', coat: '#4c5464', shirt: '#e8e4d8', tie: '#7c2c24', pants: '#3c4050', shoes: '#1c1410', skin: '#ecc8a8', hair: '#a8502c', hairStyle: 'short' };
const BETTY = { id: 'bt', top: 'dress', coat: '#7c6c8c', skin: '#ecd0b8', hair: '#6c4c34', hairStyle: 'curly', shoes: '#3c2c1c' };
const TOT = { id: 'tt', kid: true, top: 'dress', coat: '#c87c8c', skin: '#f4d8c0', hair: '#8c6440', hairStyle: 'long', shoes: '#c8c8c0' };
const COP47 = { id: 'cp', top: 'uniform', coat: '#1c2434', pants: '#1c2434', shoes: '#101010', skin: '#e0b898', hair: '#2c2018', hat: 'police', hatCol: '#141c2c' };
const DETS = ['#4c4438', '#3c3c44', '#5c5444', '#34343c'].map((col, i) => ({ id: 'dt' + i, top: 'jacket', coat: col, shirt: '#e8e4d8', tie: '#2c2c2c', pants: col, shoes: '#141414', skin: ['#e0c0a0', '#d0a07c', '#e8c8a8', '#c8946c'][i], hair: ['#3c2c1c', '#1c1814', '#6c5c4c', '#2c2018'][i], hairStyle: 'short', hat: 'fedora', hatCol: shadeCol(col, 0.7) }));
const EDITOR = { id: 'ed', top: 'shirt', coat: '#e8e4d8', tie: '#5c2c24', pants: '#3c3c44', shoes: '#1c1410', skin: '#e0b898', hair: '#8c8c84', hairStyle: 'short', glasses: true };
const POSTMAN = { id: 'pm', top: 'uniform', coat: '#5c6c7c', pants: '#5c6c7c', shoes: '#1c1410', skin: '#e0b898', hair: '#3c2c1c', hat: 'cap', hatCol: '#4c5c6c' };
const HANSEN = { id: 'hn', top: 'jacket', coat: '#2c2c34', shirt: '#f0ece0', tie: '#8c1c1c', pants: '#2c2c34', shoes: '#101010', skin: '#ecc8a8', hair: '#c8b088', hairStyle: 'side', moustache: true, heavy: true };
const HODEL = { id: 'ho', top: 'jacket', coat: '#24242c', shirt: '#f0ece0', tie: '#1c1c24', pants: '#24242c', shoes: '#101010', skin: '#e0c0a0', hair: '#14100c', hairStyle: 'side', moustache: true };
const SEDANMAN = { id: 'sm', top: 'jacket', coat: '#1c1c24', shirt: '#2c2c34', pants: '#1c1c24', shoes: '#141414', skin: '#3c3c44', hair: '#141414', hairStyle: 'short', hat: 'fedora', hatCol: '#141418' };
const CROWD = ['#5c5444', '#4c5464', '#6c5c4c', '#44444c', '#5c4c44', '#545c4c'].map((col, i) => ({ id: 'cr' + i, top: i % 3 === 1 ? 'dress' : 'jacket', coat: col, shirt: '#e8e4d8', tie: '#3c2c24', pants: shadeCol(col, 0.8), shoes: '#1c1410', skin: ['#e0c0a0', '#ecd0b4', '#d0a07c'][i % 3], hair: ['#3c2c1c', '#6c5c4c', '#1c1814'][i % 3], hairStyle: i % 3 === 1 ? 'curly' : 'short', hat: i % 3 === 1 ? null : 'fedora', hatCol: shadeCol(col, 0.6) }));

/* ---- portraits (48x48) ---- */
// Elizabeth Short: pale skin, black wavy 1940s hair, dark brows, red lips, pale-blue eyes; o.flower a dark-red dahlia in the hair; o.sad
function elizaFace(o = {}) {
  return SPR('elF' + (o.blink || 0) + (o.flower ? 'f' : '') + (o.sad ? 's' : ''), 48, 48, c => {
    const sk = '#f4e0d0', sk2 = '#d8bca8', hr = '#120e10', hr2 = '#2c2428';
    PF(c, [4, 48, 9, 38, 39, 38, 44, 48], '#16161c'); PF(c, [18, 38, 24, 45, 30, 38], '#e8e4dc'); R(c, 20, 31, 8, 8, sk2);
    E(c, 24, 20, 15, 15, hr); E(c, 11, 28, 6, 10, hr); E(c, 37, 28, 6, 10, hr); // the waves around the face
    E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk);
    PF(c, [12, 16, 14, 9, 22, 6, 32, 7, 37, 12, 36, 16, 31, 11, 24, 10, 17, 12], hr); for (let k = 0; k < 4; k++) E(c, 12 + k * 8, 9 + (k % 2) * 2, 4, 3, hr2);
    L(c, 16, 16, 21, 15, '#3c2828'); L(c, 27, 15, 32, 16, '#3c2828');
    for (const x0 of [17, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 4, 20, '#2c1c1c'); continue; } R(c, x0, 19, 4, 2, '#f4f0ec'); R(c, x0 + 1, 19, 2, 2, '#4c7cac'); P(c, x0 + 2, 19, '#1c1c24'); L(c, x0 - 1, 18, x0 + 4, 18, '#1c1418'); }
    L(c, 24, 21, 24, 25, sk2); P(c, 23, 25, sk2); R(c, 21, 29, 6, 1, o.sad ? '#8c3c40' : '#b8282c'); R(c, 22, 30, 4, 1, o.sad ? '#7c3438' : '#a02028'); if (o.sad) { R(c, 20, 29, 1, 1, sk2); R(c, 27, 29, 1, 1, sk2); }
    P(c, 30, 24, '#3c2c28'); // a small mole
    if (o.flower) { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; E(c, 38 + Math.cos(a) * 4, 10 + Math.sin(a) * 4, 3, 3, k % 2 ? '#5c0c14' : '#7c1420'); } E(c, 38, 10, 2.5, 2.5, '#2c0408'); }
  });
}
function bettyFace(o = {}) { return SPR('btF' + (o.blink || 0), 48, 48, c => { const sk = '#ecd0b8', sk2 = '#c8a88c'; PF(c, [4, 48, 9, 38, 39, 38, 44, 48], '#7c6c8c'); PF(c, [19, 38, 24, 43, 29, 38], '#f0ece0'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 19, 14, 13, '#6c4c34'); E(c, 12, 26, 4, 7, '#6c4c34'); E(c, 36, 26, 4, 7, '#6c4c34'); E(c, 24, 22, 11, 13, sk2); E(c, 23.5, 21.5, 10.5, 12.5, sk); PF(c, [13, 16, 16, 9, 26, 7, 35, 11, 35, 16, 28, 12, 18, 13], '#6c4c34'); L(c, 15, 16, 21, 16, '#4c3424', 2); L(c, 27, 16, 33, 16, '#4c3424', 2); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, 4, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, '#5c3c24'); } L(c, 24, 22, 23, 27, sk2); R(c, 21, 30, 6, 2, '#a84c4c'); }); }
// the man on the telephone / in the letters: never a face — a fedora silhouette with two dim points
function hanninFace(o = {}) { return SPR('hnF' + (o.blink || 0), 48, 48, c => { PF(c, [2, 48, 8, 35, 40, 35, 46, 48], '#1c1c24'); PF(c, [18, 35, 24, 42, 30, 35], '#2c2c34'); R(c, 20, 28, 8, 8, '#24242c'); E(c, 24, 21, 11, 13, '#2c2c36'); R(c, 6, 13, 36, 3, '#0c0c10'); PF(c, [12, 13, 14, 3, 34, 3, 36, 13], '#0c0c10'); R(c, 13, 10, 22, 2, '#3c1c1c'); if (o.blink !== 2) { R(c, 17, 20, 3, 1, '#8c8c9c'); R(c, 28, 20, 3, 1, '#8c8c9c'); } c.save(); c.globalAlpha = 0.5; R(c, 0, 0, 48, 48, '#06060a'); c.restore(); }); }
// George Hodel: slicked dark hair parted at the side, a thin moustache, heavy-lidded eyes, dark suit
function hodelFace(o = {}) { return SPR('hdF' + (o.blink || 0) + (o.dark ? 'd' : ''), 48, 48, c => { const sk = o.dark ? '#8c7464' : '#e4c4a4', sk2 = o.dark ? '#5c4838' : '#bc9c80'; PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#24242c'); PF(c, [18, 37, 24, 44, 30, 37], '#f0ece0'); L(c, 24, 40, 24, 48, '#1c1c24', 2); R(c, 19, 31, 10, 7, sk2); E(c, 24, 21, 12, 14, sk2); E(c, 23.5, 20.5, 11.5, 13.5, sk); PF(c, [12, 17, 12, 9, 17, 5, 30, 5, 36, 9, 36, 16, 33, 11, 22, 10, 15, 13], '#14100c'); L(c, 20, 6, 30, 7, '#3c342c'); L(c, 15, 16, 21, 15, '#14100c', 2); L(c, 27, 15, 33, 16, '#14100c', 2); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#1c1410'); continue; } R(c, x0, 19, 5, 3, o.dark ? '#c8c0b0' : '#f0e8e0'); R(c, x0 + 2, 19, 2, 3, '#1c1410'); L(c, x0, 18, x0 + 5, 18, sk2); } L(c, 24, 21, 23, 27, sk2); R(c, 19, 28, 10, 2, '#14100c'); R(c, 21, 31, 6, 1, '#7c4c3c'); if (o.dark) { c.save(); c.globalAlpha = 0.25; R(c, 0, 0, 48, 48, '#0c0410'); c.restore(); } }); }
const PORTRAITS = {
  betty: p => withMouth('pmbt', bettyFace({ blink: p.blink }), p, 24, 31),
  hannin: p => hanninFace({ blink: p.blink }),
  hodel: p => withMouth('pmhd', hodelFace({ blink: p.blink }), p, 24, 31),
};

/* ---- places ---- */
// the vacant lot on Norton Avenue: weeds, a few houses far off, the sidewalk; o.dawn grey early light, o.morning, o.dusk; o.shape the pale shape in the weeds (far away, small)
function lot(c, t, o = {}) {
  const dw = !!o.dawn, dk = !!o.dusk;
  VG(c, 0, 0, W, 120, dw ? ['#3c4454', '#7c8494', '#b8b4b0'] : dk ? ['#2c1c34', '#8c4c4c', '#e0a070'] : ['#9cb8d0', '#c8d4dc', '#ece8dc']);
  for (let i = 0; i < 5; i++) { const x = 20 + i * 70 + (i % 2) * 12, w = 34 + (i % 3) * 8; R(c, x, 86 - (i % 2) * 6, w, 26 + (i % 2) * 6, dw ? '#6c6c74' : dk ? '#5c3c44' : '#d8ccb8'); PF(c, [x - 3, 86 - (i % 2) * 6, x + w / 2, 74 - (i % 2) * 6, x + w + 3, 86 - (i % 2) * 6], dw ? '#4c4c54' : dk ? '#3c2830' : '#8c5c44'); R(c, x + 6, 94 - (i % 2) * 6, 6, 6, dk ? '#f8d890' : dw ? '#4c4c54' : '#7c9cbc'); }
  for (let i = 0; i < 3; i++) { const x = 60 + i * 110; R(c, x, 60, 2, 52, dw ? '#3c3c44' : '#5c4c3c'); E(c, x + 1, 56, 14 + i * 2, 12, dw ? '#3c4c3c' : dk ? '#3c2c2c' : '#5c7c4c'); } // palms / trees far off
  R(c, 0, 112, W, 78, dw ? '#5c5c4c' : dk ? '#5c4434' : '#a89c74');
  for (let i = 0; i < 70; i++) { const x = hash(i * 5) * W, y = 116 + hash(i * 9) * 70, sw = Math.sin(t * 1.6 + i) * 1.5; L(c, x, y, x + sw, y - 4 - (i % 3) * 2, dw ? '#4c4c3c' : dk ? '#4c3424' : '#7c7044'); }
  R(c, 0, 176, W, 14, dw ? '#6c6c6c' : '#b8b4a8'); for (let x = 0; x < W; x += 24) R(c, x, 176, 1, 14, '#8c8c84'); // the sidewalk
  if (o.shape) { c.save(); c.globalAlpha = o.shape; E(c, 212, 139, 13, 3, '#dcd8d0'); E(c, 197, 138, 3.5, 3, '#e8e4dc'); R(c, 200, 137, 8, 2, '#d0ccc4'); c.restore(); for (let i = 0; i < 4; i++) { const x = 186 + i * 13; L(c, x, 144, x - 2, 136, dw ? '#4c4c3c' : '#7c7044'); L(c, x + 2, 144, x + 3, 137, dw ? '#4c4c3c' : '#7c7044'); } }
}
// the old Medford street (brick row houses, a lamp post); o.snow
function medford(c, t, o = {}) {
  VG(c, 0, 0, W, 110, o.night ? ['#06060c', '#14142a', '#1c1c34'] : ['#8c9cb0', '#b8c0c8', '#d8d4cc']);
  for (let i = 0; i < 5; i++) { const x = i * 66, h = 60 + (i % 2) * 14, col = ['#7c3c2c', '#8c4c34', '#6c3428', '#7c4430', '#8c3c2c'][i]; R(c, x, 120 - h, 62, h, o.night ? shadeCol(col, 0.5) : col); R(c, x, 120 - h, 62, 4, '#3c2c24'); for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const lit = o.night && (i + k + r) % 3 === 0; R(c, x + 8 + k * 18, 128 - h + r * 26, 10, 14, lit ? '#f8e0a0' : o.night ? '#1c1c24' : '#3c4c5c'); if (lit) glow(c, x + 13 + k * 18, 135 - h + r * 26, 12, 10, '#f8e0a0', 0.2); } }
  R(c, 0, 120, W, 70, o.night ? '#2c2c30' : '#7c7470'); R(c, 0, 120, W, 6, o.night ? '#3c3c40' : '#9c948c'); R(c, 250, 70, 3, 50, '#1c1c1c'); E(c, 251, 68, 5, 4, o.night ? '#f8e8a0' : '#c8c8b0'); if (o.night) glow(c, 251, 80, 30, 30, '#f8e8a0', 0.22);
  if (o.snow) for (let i = 0; i < 60; i++) { const x = (hash(i * 3) * W + t * 8) % W, y = (hash(i * 7) * 190 + t * (14 + (i % 4) * 4)) % 190; P(c, x, y, '#f0f0f8'); }
}
// the Charlestown Bridge at night: steel girders, the river, an empty car left on the deck (door open)
function bridge(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#04040c', '#0c0c1c', '#14142c']); for (let i = 0; i < 30; i++) P(c, hash(i * 11) * W, hash(i * 5) * 70, '#c8c8d8');
  R(c, 0, 128, W, 62, '#0c1424'); for (let i = 0; i < 9; i++) { const y = 136 + i * 6, x = (i * 37 + t * 10) % W; R(c, x, y, 18, 1, '#2c3c5c'); R(c, (x + 160) % W, y + 3, 10, 1, '#1c2c44'); }
  R(c, 0, 112, W, 8, '#3c3c44'); R(c, 0, 120, W, 4, '#1c1c24'); for (let x = 0; x < W; x += 40) { L(c, x, 112, x + 20, 70, '#4c4c54', 2); L(c, x + 40, 112, x + 20, 70, '#4c4c54', 2); } R(c, 0, 68, W, 4, '#4c4c54');
  oldCar(c, 120, 112, { col: '#2c2c34', door: true });
}
function oldCar(c, x, y, o = {}) { const col = o.col || '#5c6c7c', dk = shadeCol(col, 0.75); R(c, x, y - 18, 80, 12, col); E(c, x + 10, y - 12, 10, 6, col); E(c, x + 70, y - 12, 10, 6, col); PF(c, [x + 14, y - 18, x + 22, y - 30, x + 56, y - 30, x + 64, y - 18], col); R(c, x + 24, y - 28, 14, 9, o.lit ? '#f8e8a0' : '#5c7c9c'); R(c, x + 41, y - 28, 14, 9, o.lit ? '#f8e8a0' : '#5c7c9c'); R(c, x, y - 8, 80, 2, dk); R(c, x + 76, y - 12, 4, 3, '#c8c8b8'); for (const wx of [x + 16, x + 64]) { E(c, wx, y - 5, 7, 7, '#141414'); E(c, wx, y - 5, 3, 3, '#8c8c8c'); } if (o.head) { R(c, x + 78, y - 15, 3, 3, '#f8f0c0'); c.save(); c.globalAlpha = 0.18; PF(c, [x + 80, y - 15, x + 200, y - 40, x + 200, y + 10], '#f8f0c0'); c.restore(); } if (o.door) { PF(c, [x + 40, y - 18, x + 52, y - 30, x + 58, y - 6], dk); } if (o.grass) { R(c, x + 20, y - 36, 40, 6, '#5c7c3c'); for (let k = 0; k < 8; k++) L(c, x + 22 + k * 5, y - 36, x + 23 + k * 5, y - 40, '#6c8c44'); } }
// a newspaper office: desks, typewriters, a swinging lamp; o.night
function newsroom(c, t, o = {}) { R(c, 0, 0, W, H, o.night ? '#1c1814' : '#3c3428'); for (let x = 0; x < W; x += 40) R(c, x, 0, 2, 150, o.night ? '#24201a' : '#4c4234'); R(c, 220, 20, 80, 50, '#5c5444'); for (let i = 0; i < 4; i++) R(c, 226, 26 + i * 11, 68, 6, '#8c8470'); R(c, 0, 150, W, 90, '#2c2418'); for (let i = 0; i < 3; i++) { const x = 20 + i * 104; R(c, x, 116, 80, 8, '#5c4430'); R(c, x + 4, 124, 4, 26, '#4c3424'); R(c, x + 72, 124, 4, 26, '#4c3424'); R(c, x + 10, 104, 30, 12, '#2c2c2c'); R(c, x + 12, 106, 26, 6, '#5c5c5c'); R(c, x + 16, 96, 18, 8, '#f0ece0'); R(c, x + 50, 110, 22, 6, '#e8e4d8'); } const sw = Math.sin(t * 1.4) * 4; L(c, 160, 0, 160 + sw, 24, '#1c1c1c'); E(c, 160 + sw, 28, 10, 5, '#c8b878'); glow(c, 160 + sw, 40, 60, 40, '#f8e0a0', o.night ? 0.3 : 0.18); }
function phone(c, x, y, ring = 0) { const sh = ring ? Math.round(Math.sin(ring * 60) * 1.5) : 0; R(c, x + sh, y - 14, 30, 14, '#1c1c1c'); R(c, x - 2 + sh, y - 22, 34, 8, '#2c2c2c'); E(c, x + 15 + sh, y - 7, 5, 5, '#e8e4dc'); if (ring) for (let k = 0; k < 3; k++) L(c, x + 34 + k * 4, y - 26 - k * 2, x + 38 + k * 4, y - 30 - k * 3, '#f8e070'); }
// the manila envelope; o.cut: the ransom-note style pasted letters (o.txt)
function envelope(c, x, y, o = {}) { R(c, x - 70, y - 40, 140, 80, '#c8a868'); R(c, x - 70, y - 40, 140, 2, '#e0c488'); PF(c, [x - 70, y - 40, x, y - 4, x + 70, y - 40], '#b89858'); if (o.gas) { c.save(); c.globalAlpha = 0.35; for (let k = 0; k < 6; k++) E(c, x - 50 + k * 20, y + 10 + (k % 2) * 8, 14, 6, '#8c7c4c'); c.restore(); } if (o.txt) cutLetters(c, x - 62, y + 2, o.txt); }
// newspaper cut-out letters, each glyph on its own scrap
function cutLetters(c, x, y, txt, n = 99) { const cols = ['#f4f0e4', '#e8e0c8', '#f8f4ec', '#ece4d0']; let xx = x; [...txt].slice(0, n).forEach((ch, i) => { if (ch === ' ') { xx += 8; return; } const dy = (hash(i * 7) - 0.5) * 6; R(c, xx - 1, y + dy - 1, 18, 20, cols[i % 4]); TX(c, ch, xx, y + dy, i % 3 ? '#141414' : '#3c1c1c', 16, null); xx += 18; }); }
// a fingerprint (ridges) and a fingerprint card
function fingerprint(c, x, y, r = 18, col = '#3c3c44', a = 1) { c.save(); c.globalAlpha = a; for (let k = 2; k < r; k += 3) { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.ellipse(x, y, k * 0.75, k, 0, 0.3, Math.PI * 2 - 0.3); c.stroke(); } c.restore(); }
function printCard(c, x, y, title, o = {}) { R(c, x, y, 120, 80, '#f0ece0'); R(c, x, y, 120, 18, '#d8d0b8'); TX(c, title, x + 6, y + 1, '#2c2c2c', 16, null); for (let i = 0; i < 4; i++) { R(c, x + 6 + i * 28, y + 26, 24, 30, '#e4dcc8'); fingerprint(c, x + 18 + i * 28, y + 41, 12, '#3c3c44', o.fade ? 0.25 : 1); } for (let i = 0; i < 2; i++) R(c, x + 8, y + 62 + i * 7, 90 - i * 30, 2, '#8c8c84'); }
// a front page (o.head big headline, o.sub)
function frontPage(c, x, y, head, o = {}) { R(c, x, y, 150, 110, '#f0ece0'); R(c, x + 6, y + 4, 138, 14, '#2c2c2c'); TX(c, o.mast || 'EXAMINER', x + 10, y + 3, '#f0ece0', 16, null); TX(c, head, x + 8, y + 24, '#141414', 16, null); if (o.sub) TX(c, o.sub, x + 8, y + 44, '#5c1c1c', 16, null); for (let i = 0; i < 6; i++) { R(c, x + 8, y + 66 + i * 6, 60, 2, '#8c8c84'); R(c, x + 80, y + 66 + i * 6, 60, 2, '#8c8c84'); } }
// a black dahlia (o.r radius, o.a alpha)
function dahlia(c, x, y, t = 0, o = {}) { const r = o.r || 10, sp = Math.sin(t * 0.8) * 0.06; c.save(); c.globalAlpha = o.a == null ? 1 : o.a; for (let ring = 2; ring >= 0; ring--) for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + ring * 0.26 + sp, d = r * (0.35 + ring * 0.3); E(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * 0.24, r * 0.24, ['#3c0810', '#5c0c18', '#7c1424'][ring]); } E(c, x, y, r * 0.2, r * 0.2, '#1c0408'); c.restore(); }
// the hotel lobby (marble columns, a wall telephone, a chandelier); o.night
function lobby(c, t, o = {}) { R(c, 0, 0, W, H, '#4c3c30'); VG(c, 0, 0, W, 150, ['#5c4c3c', '#7c6450', '#5c4c3c']); for (let i = 0; i < 4; i++) { const x = 30 + i * 80; R(c, x, 20, 16, 130, '#c8bca8'); R(c, x - 3, 20, 22, 6, '#e0d4c0'); R(c, x - 3, 144, 22, 6, '#e0d4c0'); } R(c, 0, 150, W, 40, '#3c2c24'); for (let x = 0; x < W; x += 20) R(c, x, 150, 10, 40, '#4c3c30'); const sw = Math.sin(t) * 2; L(c, 160, 0, 160 + sw, 14, '#c8b060'); for (let k = -2; k <= 2; k++) E(c, 160 + sw + k * 8, 18 + Math.abs(k) * 2, 2, 3, '#f8e8b0'); glow(c, 160, 22, 50, 20, '#f8e8b0', 0.25); }
// Hollywood Boulevard at night: shopfronts, neon, a streetcar line; o.walk x of the woman
function boulevard(c, t, o = {}) { VG(c, 0, 0, W, 110, ['#06060c', '#14102a', '#2c1c3c']); for (let i = 0; i < 6; i++) { const x = i * 56, h = 50 + (i * 17) % 30; R(c, x, 120 - h, 52, h, '#1c1824'); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) if ((i + r + k) % 3) R(c, x + 6 + k * 15, 126 - h + r * 12, 8, 6, '#f8d890'); } const fl = Math.floor(t * 3) % 7 === 0 ? 0.5 : 1; c.save(); c.globalAlpha = fl; R(c, 120, 52, 92, 20, '#1c0c1c'); TX(c, 'CLUB', 146, 54, '#f84c8c', 16, null); glow(c, 166, 62, 60, 20, '#f84c8c', 0.3); c.restore(); R(c, 0, 120, W, 70, '#1c1c24'); R(c, 0, 150, W, 2, '#3c3c44'); for (let x = 0; x < W; x += 30) R(c, x + ((t * 30) % 30), 168, 14, 2, '#5c5c64'); for (let i = 0; i < 4; i++) { R(c, 30 + i * 80, 96, 3, 54, '#2c2c34'); E(c, 31 + i * 80, 94, 5, 3, '#f8e8b0'); glow(c, 31 + i * 80, 110, 24, 30, '#f8e8b0', 0.15); } }
