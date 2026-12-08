/* ================= 文庫 #018 ごん狐: helpers, cast, the fox, places & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function robe(c, st, x, y, o = {}) { y = Math.min(y, 164); blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 5) % 4;
function txa(c, s, x, y, col, size, a) { c.save(); c.globalAlpha = Math.max(0, Math.min(1, a)); TX(c, s, x, y, col, size, null); c.restore(); }

/* ---- cast ---- */
const HYOJU = { id: 'hy', spk: 'hyoju', robe: '#2c2c30', robe2: '#24242c', trim: '#5c5c64', sash: '#5c4c3c', skin: '#d8a07c', skin2: '#b8805c', hair: '#141418' };        // Hyoju: the ragged black kimono, a red sweet-potato face
const HYOJU_W = { id: 'hw', spk: 'hyoju', robe: '#e8e8e0', robe2: '#d0d0c8', trim: '#f8f8f0', sash: '#c8c8c0', skin: '#d8a07c', skin2: '#b8805c', hair: '#141418' };    // in white for the funeral
const KASUKE = { id: 'ks', spk: 'kasuke', robe: '#5c6c4c', robe2: '#4c5c3c', trim: '#a8b08c', sash: '#3c3428', skin: '#e0b48c', skin2: '#c0946c', hair: '#2c2420' };
const IWASHI = { id: 'iw', spk: 'iwashi', robe: '#4c6c8c', robe2: '#3c5c7c', trim: '#e8e8f0', sash: '#e8e8f0', skin: '#e0b088', skin2: '#c09068', hair: '#141418' };
const WIFE1 = { id: 'w1', robe: '#7c5c6c', robe2: '#6c4c5c', trim: '#d8c8d0', sash: '#3c2c34', skin: '#ecc8a8', skin2: '#ccA888', hair: '#141418', hat: 'bun', female: true };
const WIFE2 = { id: 'w2', robe: '#8c6c4c', robe2: '#7c5c3c', trim: '#e0d0b8', sash: '#4c3424', skin: '#ecc8a8', skin2: '#cca888', hair: '#141418', hat: 'bun', female: true };
const MOURN = i => ({ id: 'mn' + i, robe: '#e8e8e0', robe2: '#d0d0c8', trim: '#f8f8f0', sash: '#c8c8c0', skin: '#e0b890', skin2: '#c09870', hair: '#141418', hat: i % 2 ? 'bun' : null, female: i % 2 === 1 });

/* ---- the fox Gon (side view, faces right; feet at y) ---- */
function gonSpr(o = {}) {
  const pose = o.pose || 'stand', f = o.f || 0, ey = o.eye || 'open';
  return SPR('gon' + pose + f + ey + (o.eel ? 'e' : '') + (o.chest ? 'c' : '') + (o.sad ? 's' : ''), 40, 30, c => {
    const fur = '#d8782c', fur2 = '#b85c1c', belly = '#f8e8d0', dark = '#3c2418';
    if (pose === 'lie') { // lying on its side, eyes closed
      E(c, 20, 24, 12, 5, fur); E(c, 20, 26, 9, 3, belly); E(c, 7, 22, 6, 5, fur); PF(c, [3, 19, 1, 14, 6, 18], fur2); PF(c, [8, 18, 7, 13, 11, 17], fur2); L(c, 4, 23, 7, 23, dark); P(c, 1, 23, dark);
      PF(c, [31, 23, 39, 19, 38, 26, 33, 27], fur); R(c, 37, 21, 2, 4, belly); for (const x of [14, 22]) L(c, x, 28, x + 4, 29, fur2);
      return;
    }
    const sit = pose === 'sit', run = pose === 'run', leg = run ? [[-3, 2], [3, -2], [2, 1], [-2, -1]][f & 3] : [[-1, 1], [1, -1], [1, 1], [-1, -1]][f & 3], bob = (pose === 'walk' || run) ? (f & 1) : 0;
    // tail
    if (sit) { PF(c, [8, 28, 2, 22, 4, 16, 10, 24], fur); PF(c, [3, 18, 4, 15, 6, 18], belly); }
    else { PF(c, [10, 16 - bob, 1, 10 - (run ? 2 : 0), 0, 16, 9, 20 - bob], fur); PF(c, [1, 10 - (run ? 2 : 0), 0, 13, 3, 12], belly); }
    // body
    if (sit) { E(c, 16, 21, 7, 8, fur); E(c, 19, 23, 4, 5, belly); R(c, 18, 26, 3, 3, fur2); R(c, 13, 27, 5, 2, fur2); }
    else { E(c, 18, 18 - bob, 10, 5, fur); E(c, 19, 20 - bob, 7, 2.5, belly); for (const [x, d] of [[11, leg[0]], [14, leg[1]], [22, leg[1]], [25, leg[0]]]) { R(c, x + d, 21 - bob, 2, 8 + bob, x < 18 ? fur2 : fur); R(c, x + d, 28, 2, 1, dark); } }
    // head
    const hx = sit ? 22 : 28, hy = sit ? 11 : 11 - bob;
    E(c, hx, hy, 5, 4.5, fur); PF(c, [hx + 3, hy - 1, hx + 10, hy + 2, hx + 3, hy + 3], fur); P(c, hx + 10, hy + 2, dark); E(c, hx + 1, hy + 2, 3, 2, belly);
    PF(c, [hx - 4, hy - 2, hx - 3, hy - 9, hx, hy - 3], fur2); PF(c, [hx, hy - 3, hx + 1, hy - 9, hx + 3, hy - 3], fur); P(c, hx + 1, hy - 7, dark);
    if (ey === 'shut' || o.blink) L(c, hx + 1, hy - 1, hx + 3, hy - 1, dark); else { R(c, hx + 2, hy - 2, 2, 2, dark); if (o.sad) L(c, hx + 1, hy - 3, hx + 4, hy - 4, dark); }
    if (o.eel) { for (let i = 0; i < 5; i++) E(c, hx - 4 + i * 2, hy + 5 + Math.sin(i) * 1.5, 2, 1.5, '#4c4c3c'); E(c, hx + 9, hy + 3, 2, 1.5, '#4c4c3c'); }
    if (o.chest) { for (const [dx, dy] of [[6, 3], [9, 4], [7, 6]]) { E(c, hx + dx, hy + dy, 2, 2, '#7c4c24'); P(c, hx + dx, hy + dy - 1, '#a87c4c'); } }
  });
}
function gon(c, x, y, o = {}) { y = Math.min(y, 160); blit(c, gonSpr(o), x, y, 20, 29, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- props & places ---- */
function sky(c, time) { VG(c, 0, 0, W, 150, time === 'night' ? ['#04060c', '#0c1428', '#1c2c48'] : time === 'dusk' ? ['#3c2c4c', '#c8685c', '#f8b868'] : time === 'rain' ? ['#3c4048', '#5c6068', '#7c8088'] : ['#6ca8dc', '#a8cce8', '#e0ecf0']); }
function hills(c, time) { const n = time === 'night'; PF(c, [0, 110, 60, 76, 130, 96, 200, 70, 270, 92, 320, 80, 320, 130, 0, 130], n ? '#141c24' : '#7c8c5c'); PF(c, [0, 122, 80, 100, 170, 116, 250, 98, 320, 110, 320, 134, 0, 134], n ? '#1c2418' : '#8c7c3c'); }
function castle(c, x, y, s = 1, glint = 0) { const sc = (v) => v * s; R(c, x - sc(10), y - sc(8), sc(20), sc(8), '#e8e4dc'); PF(c, [x - sc(14), y - sc(8), x, y - sc(14), x + sc(14), y - sc(8)], '#3c4c5c'); R(c, x - sc(7), y - sc(18), sc(14), sc(5), '#e8e4dc'); PF(c, [x - sc(10), y - sc(18), x, y - sc(24), x + sc(10), y - sc(18)], '#3c4c5c'); if (glint) P(c, x + sc(4), y - sc(20), DA('#ffffff', glint)); R(c, x - sc(16), y, sc(32), sc(4), '#8c8478'); }
function susuki(c, x, y, t, n = 6, col = '#d8c8a0') { for (let i = 0; i < n; i++) { const xx = x + i * 5, sw = Math.sin(t * 1.5 + i) * 2; L(c, xx, y, xx + sw, y - 22 - (i % 3) * 4, '#8c8c4c'); E(c, xx + sw, y - 24 - (i % 3) * 4, 1.5, 4, col); } }
function higan(c, x, y, t, i = 0) { const sw = Math.sin(t * 1.2 + i) * 0.6; L(c, x, y, x + sw, y - 9, '#4c7c3c'); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; L(c, x + sw, y - 10, x + sw + Math.cos(a) * 4, y - 10 + Math.sin(a) * 3 - 1, '#d81c1c'); } P(c, x + sw, y - 10, '#f84c3c'); }
function fern(c, x, y, s = 1, col = '#3c6c34') { for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.32; L(c, x, y, x + Math.cos(a) * 16 * s, y + Math.sin(a) * 14 * s, col); for (let j = 3; j < 14; j += 3) { const px = x + Math.cos(a) * j * s, py = y + Math.sin(a) * j * s; L(c, px, py, px + 3, py - 2, col); L(c, px, py, px - 3, py - 2, col); } } }
function forestDen(c, t, o = {}) { const n = o.time === 'night'; sky(c, o.time || 'day'); for (let i = 0; i < 7; i++) { const x = i * 50 - 10; R(c, x + 18, 40, 7, 110, n ? '#1c1410' : '#4c3424'); E(c, x + 22, 40, 26, 22, n ? '#0c1c14' : '#2c5c2c'); E(c, x + 16, 34, 16, 12, n ? '#142418' : '#3c6c34'); } R(c, 0, 130, W, H - 130, n ? '#141c10' : '#4c5c2c'); E(c, 210, 150, 34, 22, n ? '#1c140c' : '#5c4428'); E(c, 210, 156, 22, 14, '#0c0806'); for (let i = 0; i < 9; i++) fern(c, 20 + i * 36, 150 + (i % 2) * 6, 1, n ? '#1c3420' : '#3c7c3c'); }
function village(c, t, o = {}) { const time = o.time || 'day'; sky(c, time); hills(c, time); castle(c, o.cx || 250, 86, 1.2, time === 'day' ? 0.8 : 0); R(c, 0, 130, W, H - 130, time === 'night' ? '#1c2018' : '#8c7c48'); for (let i = 0; i < 6; i++) R(c, 0, 140 + i * 8, W, 1, time === 'night' ? '#242818' : '#7c6c3c'); for (let i = 0; i < 3; i++) farmHouse(c, 30 + i * 100, 128, time, i); }
function farmHouse(c, x, y, time, i = 0) { const n = time === 'night'; R(c, x, y - 26, 50, 26, n ? '#2c2418' : '#7c6444'); PF(c, [x - 8, y - 24, x + 25, y - 44, x + 58, y - 24], n ? '#2c2c24' : '#a8945c'); for (let k = 0; k < 6; k++) L(c, x - 4 + k * 10, y - 24, x + 25, y - 44, n ? '#24241c' : '#8c7c48'); R(c, x + 18, y - 18, 12, 18, '#1c140c'); if (n) R(c, x + 36, y - 18, 8, 6, '#f8d888'); }
function hyojuHouse(c, t, o = {}) { // the small, broken-down house with the red well in front
  const time = o.time || 'day', n = time === 'night'; sky(c, time); hills(c, time); if (o.castle !== false) castle(c, 286, 90, 0.9);
  R(c, 0, 130, W, H - 130, n ? '#1c2018' : '#9c8c5c');
  const x = 120; R(c, x, 74, 110, 56, n ? '#2c2418' : '#6c5438'); PF(c, [x - 14, 78, x + 55, 40, x + 124, 78], n ? '#2c2c24' : '#a08c58'); for (let k = 0; k < 9; k++) L(c, x - 10 + k * 16, 78, x + 55, 40, n ? '#24241c' : '#7c6c40'); PF(c, [x + 30, 62, x + 44, 56, x + 40, 64], '#5c4c30');
  R(c, x + 10, 94, 30, 36, '#1c140c'); R(c, x + 60, 90, 22, 14, '#d8cca8'); for (let i = 0; i < 3; i++) R(c, x + 66 + i * 6, 90, 1, 14, '#6c5438'); if (o.door) R(c, x + 10, 94, 30, 36, '#3c2c1c');
  if (o.shed !== false) { R(c, 24, 96, 56, 34, n ? '#241c14' : '#5c4430'); PF(c, [18, 98, 52, 80, 86, 98], n ? '#24241c' : '#8c7c48'); R(c, 38, 106, 22, 24, '#140c08'); }
  well(c, 262, 146);
  if (o.drum) { R(c, 92, 120, 16, 10, '#3c3c40'); E(c, 100, 120, 10, 3, '#5c5c64'); }
}
function well(c, x, y) { R(c, x - 14, y - 16, 28, 16, '#b8282c'); R(c, x - 14, y - 16, 28, 3, '#d84c4c'); for (let i = 0; i < 3; i++) R(c, x - 14, y - 11 + i * 4, 28, 1, '#8c1c1c'); R(c, x - 12, y - 40, 3, 24, '#5c4030'); R(c, x + 9, y - 40, 3, 24, '#5c4030'); R(c, x - 14, y - 42, 28, 3, '#5c4030'); R(c, x - 1, y - 39, 2, 16, '#8c8478'); }
function river(c, t, o = {}) { // the swollen stream: yellow muddy water, susuki and bush clover bent over
  sky(c, o.time || 'day'); hills(c, 'day'); R(c, 0, 118, W, 18, '#7c8c4c'); VG(c, 0, 126, W, 30, ['#a8945c', '#8c7c48', '#7c6c3c']); for (let i = 0; i < 12; i++) { const xx = fr(t * 0.08 + i / 12) * (W + 40) - 20; R(c, xx, 129 + (i * 7) % 24, 14, 1, '#c8b47c'); }
  R(c, 0, 156, W, H - 156, '#5c6c34'); R(c, 0, 154, W, 3, '#4c5c2c'); for (let i = 0; i < 6; i++) susuki(c, 6 + i * 56, 162, t, 5); for (let i = 0; i < 4; i++) susuki(c, 20 + i * 80, 124, t + 1, 4, '#e8dcb8');
}
function eelFish(c, x, y, t, k = 0) { for (let i = 0; i < 8; i++) E(c, x + i * 3, y + Math.sin(t * 8 + i) * 2, 2.5, 2, '#3c3c30'); E(c, x + 24, y, 3, 2, '#3c3c30'); }
function bikuBasket(c, x, y) { PF(c, [x - 8, y, x - 10, y - 14, x - 5, y - 18, x + 5, y - 18, x + 10, y - 14, x + 8, y], '#a88c5c'); for (let i = 0; i < 4; i++) L(c, x - 9, y - 3 - i * 4, x + 9, y - 3 - i * 4, '#7c6440'); }
function graveyard(c, t, o = {}) { sky(c, 'day'); hills(c, 'day'); castle(c, 270, 86, 1.0, 0.6 + 0.4 * Math.sin(t * 2)); R(c, 0, 120, W, H - 120, '#7c7c4c'); for (let i = 0; i < 6; i++) { const x = 20 + i * 15; R(c, x, 120, 10, 18, '#8c8c88'); E(c, x + 5, 118, 5, 4, '#9c9c98'); R(c, x + 2, 126, 6, 4, '#c83c3c'); } for (let i = 0; i < 6; i++) { R(c, 130 + i * 30, 104, 10, 22, '#8c8880'); R(c, 128 + i * 30, 102, 14, 3, '#7c7870'); } for (let i = 0; i < 40; i++) higan(c, 8 + (i * 37) % 310, 150 + (i * 13) % 40, t, i); }
function moonRoad(c, t, o = {}) { sky(c, 'night'); E(c, 260, 40, 12, 12, '#f8f0c8'); E(c, 260, 40, 18, 18, DA('#f8f0c8', 0.12)); for (let i = 0; i < 20; i++) P(c, hash(i) * W, hash(i + 5) * 80, '#c8d0e8'); hills(c, 'night'); if (o.castle) castle(c, o.castle, 100, 1.6); R(c, 0, 130, W, H - 130, '#1c2418'); PF(c, [0, 150, W, 140, W, 162, 0, 172], '#3c3c34'); for (let i = 0; i < 6; i++) susuki(c, 10 + i * 58, 140, t, 4, '#a8a890'); for (let i = 0; i < 3; i++) { const on = fr(t * 0.9 + i * 0.3) < 0.5; if (on) txa(c, '♪', 40 + i * 110, 120 - i * 6, '#c8d8a8', 12, 0.6); } }
function nenbutsu(c, t) { moonRoad(c, t, {}); R(c, 110, 70, 130, 60, '#2c2418'); PF(c, [96, 72, 175, 36, 254, 72], '#2c2c24'); R(c, 150, 86, 50, 30, '#e8d8a0'); for (let i = 1; i < 4; i++) R(c, 150 + i * 12, 86, 1, 30, '#8c7c5c'); R(c, 150, 100, 50, 1, '#8c7c5c'); const bob = Math.sin(t * 3) * 1.5; E(c, 172, 104 + bob, 8, 7, '#3c2c1c'); R(c, 164, 110 + bob, 16, 6, '#3c2c1c'); well(c, 84, 146); }
function doma(c, t, o = {}) { // inside the house: the earthen floor, a pile of chestnuts by the door
  R(c, 0, 0, W, 132, '#4c3828'); for (let x = 0; x < W; x += 18) R(c, x, 0, 2, 132, '#3c2c1c'); R(c, 0, 40, W, 4, '#2c1c10'); R(c, 0, 132, W, H - 132, '#6c5840'); for (let i = 0; i < 5; i++) R(c, 0, 138 + i * 7, W, 1, '#5c4830'); R(c, 0, 108, 130, 24, '#5c4430'); R(c, 0, 106, 130, 3, '#7c5c40'); R(c, 60, 60, 40, 20, '#3c2c1c'); R(c, 62, 62, 36, 16, '#2c2014');
  R(c, 240, 48, 60, 84, o.dusk ? '#c87c4c' : '#a8c0d8'); R(c, 236, 44, 4, 90, '#2c1c10'); R(c, 300, 44, 4, 90, '#2c1c10'); if (o.dusk) { c.save(); c.globalAlpha = 0.25; PF(c, [240, 132, 300, 132, 280, 160, 190, 160], '#e89c5c'); c.restore(); }
  if (o.chest) for (let i = 0; i < (o.chest || 0); i++) { const x = 180 + (i % 6) * 5 + Math.floor(i / 6) * 2, y = 148 - Math.floor(i / 6) * 3; E(c, x, y, 2.5, 2, '#7c4c24'); P(c, x, y - 1, '#a87c4c'); }
}
function gunSmoke(c, x, y, t, k = 1) { for (let i = 0; i < 5; i++) { const u = fr(t * 0.3 + i / 5); E(c, x + Math.sin(u * 5 + i) * 3, y - u * 30, 1.5 + u * 3, 1 + u * 2, DA('#8ca8d8', 0.6 * (1 - u) * k)); } }
function hinawa(c, x, y, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); R(c, 0, -1, 30, 3, '#3c3c40'); R(c, -10, -2, 12, 5, '#6c4428'); R(c, 4, 1, 2, 3, '#c8a048'); c.restore(); }
function chestnuts(c, x, y, n = 5) { for (let i = 0; i < n; i++) { const xx = x + (i % 3) * 5, yy = y - Math.floor(i / 3) * 3; E(c, xx, yy, 2.5, 2, '#7c4c24'); P(c, xx, yy - 1, '#a87c4c'); } }
function matsutake(c, x, y) { R(c, x, y - 7, 2, 7, '#e8dcc0'); E(c, x + 1, y - 8, 3, 2, '#7c5c3c'); }

/* ---- portraits ---- */
function gonFace(o = {}) { // the little fox: big ears, orange fur, white cheeks
  return SPR('gonF' + (o.blink || 0) + (o.sad ? 's' : '') + (o.shut ? 'x' : ''), 48, 48, c => {
    const fur = '#d8782c', fur2 = '#b85c1c', wh = '#f8ecd8';
    PF(c, [2, 48, 10, 40, 38, 40, 46, 48], fur2); E(c, 24, 47, 8, 3, wh);
    PF(c, [10, 22, 8, 2, 20, 12], fur); PF(c, [12, 18, 11, 6, 18, 13], '#3c2418'); PF(c, [38, 22, 40, 2, 28, 12], fur); PF(c, [36, 18, 37, 6, 30, 13], '#3c2418');
    E(c, 24, 26, 15, 14, fur); E(c, 24, 30, 12, 9, wh); PF(c, [17, 30, 24, 40, 31, 30], wh); E(c, 24, 35, 3, 2, '#2c1c14'); P(c, 23, 34, '#6c5c54');
    const ey = 24;
    for (const x0 of [16, 28]) { if (o.shut || o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c1c14'); if (o.shut) L(c, x0, ey + 2, x0 + 4, ey + 2, '#2c1c14'); continue; } R(c, x0, ey - 1, 4, 4, '#2c1c14'); P(c, x0 + 1, ey - 1, '#f8f8f8'); if (o.sad) L(c, x0 - 1, ey - 3 + (x0 > 24 ? 0 : 1), x0 + 4, ey - 3 + (x0 > 24 ? 1 : 0), '#2c1c14'); }
    L(c, 24, 37, 24, 38, '#5c2c1c'); L(c, 21, 39, 24, 38, '#5c2c1c'); L(c, 24, 38, 27, 39, '#5c2c1c');
  });
}
function farmerFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.sad ? 's' : '') + (o.shock ? 'k' : ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = '#141418';
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); PF(c, [16, 37, 24, 47, 32, 37], o.collar || '#8c8c84');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 22, 12, 14, sk2); E(c, 23.5, 21.5, 11.5, 13.5, sk);
    PF(c, [12, 18, 12, 10, 18, 6, 30, 6, 36, 10, 36, 18, 32, 11, 16, 11], hc); if (o.band) { R(c, 11, 12, 26, 3, '#e8e4dc'); R(c, 34, 12, 4, 5, '#e8e4dc'); }
    if (o.leaf) { E(c, 31, 26, 3, 3, '#4c7c3c'); P(c, 31, 26, '#2c5c2c'); }
    if (o.scratch) { L(c, 14, 26, 18, 28, '#a83c3c'); L(c, 15, 28, 18, 29, '#a83c3c'); }
    const by = 16; if (o.sad) { L(c, 15, by + 2, 21, by, '#2c2420', 2); L(c, 27, by, 33, by + 2, '#2c2420', 2); } else { L(c, 15, by, 21, by, '#2c2420', 2); L(c, 27, by, 33, by, '#2c2420', 2); }
    const ey = 20; for (const x0 of [16, 27]) { if (o.blink === 2 && !o.shock) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; } if (o.shock) { R(c, x0, ey - 1, 5, 4, '#f8f8f8'); R(c, x0 + 2, ey, 2, 2, '#141010'); } else { R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0'); } }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2); E(c, 17, 27, 2, 1, DA('#d84c3c', 0.5)); E(c, 31, 27, 2, 1, DA('#d84c3c', 0.5));
    if (o.shock) E(c, 24, 31, 2.5, 2, '#3c1010'); else if (o.sad) { L(c, 21, 31, 24, 30, '#7c3c2c'); L(c, 24, 30, 27, 31, '#7c3c2c'); } else R(c, 21, 30, 6, 1, '#8c4c3c');
  });
}
const hyojuFace = (o = {}) => farmerFace('hyF' + (o.scratch ? 'x' : '') + (o.band ? 'b' : ''), Object.assign({ sk: '#d8987c', sk2: '#b8785c', cloth: '#2c2c30', collar: '#5c5c64' }, o));
const kasukeFace = (o = {}) => farmerFace('ksF', Object.assign({ sk: '#e0b48c', sk2: '#c0946c', cloth: '#5c6c4c', collar: '#a8b08c' }, o));
const iwashiFace = (o = {}) => farmerFace('iwF', Object.assign({ sk: '#e0b088', sk2: '#c09068', cloth: '#4c6c8c', collar: '#e8e8f0', band: true }, o));
const PORTRAITS = {
  gon: p => withMouth('pmgo', gonFace({ blink: p.blink }), p, 24, 39), hyoju: p => withMouth('pmhy', hyojuFace({ blink: p.blink }), p, 24, 30),
  kasuke: p => withMouth('pmks', kasukeFace({ blink: p.blink }), p, 24, 30), iwashi: p => withMouth('pmiw', iwashiFace({ blink: p.blink }), p, 24, 30),
};
