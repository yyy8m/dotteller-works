/* ================= 文庫 #033 河童: helpers (from #032), faces, kappa, places ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 4) % 4;

const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; }; // 0..1 through a line
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function rain(c, t, a = 1, n = 70) { c.save(); c.globalAlpha = 0.5 * a; for (let i = 0; i < n; i++) { const x = (hash(i) * 360 + t * 50) % 340 - 10, y = (hash(i + 99) * 200 + t * 260) % 200 - 10; L(c, x, y, x - 3, y + 8, '#a8b8d0'); } c.restore(); }
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - w / 2, y - 14, x + w / 2, y + 14]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }
function meijiFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || '') + (o.closed ? 'c' : '') + (o.half ? 'h' : '') + (o.blush ? 'b' : '') + (o.smile ? 's' : '') + (o.pale ? 'p' : ''), 48, 48, c => {
    const sk = o.pale ? '#f4ece4' : o.sk, sk2 = o.pale ? '#d8ccc4' : o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : (o.slim ? 11 : 12);
    if (o.hair === 'lady') { PF(c, [6, 48, 6, 22, 12, 6, 36, 6, 42, 22, 42, 48], hc); for (let k = 0; k < 6; k++) L(c, 7 + k * 0.6, 26 + k * 4, 4 + k * 0.4, 30 + k * 4, shadeCol(hc, 1.6)); }
    // shoulders: western coat & collar, kimono, or the white gown
    if (o.dress === 'coat') { PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); PF(c, [17, 37, 24, 46, 31, 37], '#f4f0e8'); if (o.tie) PF(c, [22, 39, 26, 39, 25, 47, 23, 47], o.tie); L(c, 17, 37, 22, 46, shadeCol(o.cloth, 1.4)); L(c, 31, 37, 26, 46, shadeCol(o.cloth, 1.4)); }
    else if (o.dress === 'gown') { PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#ecece6'); PF(c, [18, 37, 24, 44, 30, 37], '#c8c8c0'); L(c, 24, 44, 24, 48, '#c8c8c0'); }
    else { PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); PF(c, [16, 37, 24, 47, 32, 37], o.collar || '#f4f0e8'); PF(c, [19, 37, 24, 43, 29, 37], o.cloth); }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.hair === 'west' || o.hair === 'grey') { const h = o.hair === 'grey' ? '#a8a8a0' : hc; PF(c, [12, 20, 12, 12, 17, 7, 31, 7, 36, 12, 36, 20, 34, 14, 21, 12, 16, 15], h); L(c, 21, 8, 19, 13, shadeCol(h, 1.5)); }
    else if (o.hair === 'bald') { PF(c, [11, 22, 12, 14, 15, 12, 15, 22], '#c8c8c0'); PF(c, [37, 22, 36, 14, 33, 12, 33, 22], '#c8c8c0'); E(c, 22, 11, 5, 1.5, '#fcf0e4'); }
    else if (o.hair === 'lady') { PF(c, [11, 22, 14, 10, 24, 7, 34, 10, 37, 22, 33, 13, 24, 11, 15, 13], hc); }
    else if (o.hair === 'maid' || o.hair === 'hisashi') { PF(c, [10, 22, 12, 9, 24, 5, 36, 9, 38, 22, 33, 12, 15, 12], hc); E(c, 24, 4, o.hair === 'maid' ? 8 : 9, 5, hc); R(c, 16, 3, 16, 2, o.hair === 'maid' ? '#c8a048' : '#8c7ca8'); if (o.hair === 'maid') { R(c, 30, 0, 2, 6, '#e8d8a0'); } }
    else if (o.hair === 'nurse') { PF(c, [12, 20, 13, 11, 24, 8, 35, 11, 36, 20, 32, 13, 16, 13], hc); PF(c, [10, 11, 14, 2, 34, 2, 38, 11], '#fcfcf8'); R(c, 10, 10, 28, 2, '#d8d8d0'); R(c, 23, 4, 2, 6, '#d82828'); R(c, 21, 6, 6, 2, '#d82828'); }
    E(c, 11.5, 22, 2, 3, sk2); E(c, 36.5, 22, 2, 3, sk2);
    const by = 15;
    if (o.brow === 'grey') { L(c, 15, by, 21, by, '#d8d8d0', 2); L(c, 27, by, 33, by, '#d8d8d0', 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 1, 21, by - 1, '#2c2420'); L(c, 27, by - 1, 33, by + 1, '#2c2420'); }
    else if (o.brow === 'thin') { L(c, 16, by, 21, by - 1, '#4c3c3c'); L(c, 27, by - 1, 32, by, '#4c3c3c'); }
    else { L(c, 15, by, 21, by - 1, '#1c1814', 2); L(c, 27, by - 1, 33, by, '#1c1814', 2); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.closed) { ER(c, x0 + 2.5, ey, 3, 1.6, '#2c2020', Math.PI * 0.1, Math.PI * 0.9); if (o.lash) L(c, x0, ey + 1, x0 - 1, ey + 2, '#2c2020'); continue; }
      if (o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.half) { L(c, x0, ey, x0 + 4, ey, '#141018', 2); R(c, x0 + 1, ey + 1, 3, 1, '#141018'); continue; }
      L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0');
    }
    if (o.glasses) { c.strokeStyle = '#2c2c2c'; c.lineWidth = 1; c.beginPath(); c.arc(18.5, ey + 0.5, 4, 0, TAU); c.stroke(); c.beginPath(); c.arc(29.5, ey + 0.5, 4, 0, TAU); c.stroke(); L(c, 22, ey, 26, ey, '#2c2c2c'); }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); }
    if (o.blush) { E(c, 17, 26, 3, 1.5, '#f0a0a0'); E(c, 31, 26, 3, 1.5, '#f0a0a0'); }
    if (o.mous) { const mc = o.mousCol || '#1c1814'; L(c, 17, 29, 23, 27, mc, 2); L(c, 25, 27, 31, 29, mc, 2); }
    if (o.beard) { PF(c, [15, 30, 20, 33, 28, 33, 33, 30, 31, 37, 24, 39, 17, 37], o.beardCol || '#c8c8c0'); }
    if (o.smile) { L(c, 21, 30, 23, 31, o.lip || '#a85c5c'); L(c, 24, 31, 27, 30, o.lip || '#a85c5c'); }
    else R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
  });
}
function mfig(c, st, x, y, o = {}) { if (o.pose === 'sit') return seatedFig(c, st, x, y, { arm: o.arm, expr: o.shock ? 'shock' : o.expr, blink: o.blink, s: o.s, flip: o.flip }); blit(c, modFig(st, { f: o.f, arm: o.arm, expr: o.expr, blink: o.blink, shock: o.shock, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }

/* ---- the people (Showa 2) ---- */
// 第二十三号: looks younger than his thirty years; a plain grey kimono in the ward; o.angry for the shout, o.far the melancholy smile
const kanjaFace = (o = {}) => SPR('kjX' + (o.angry ? 'a' : '') + (o.far ? 'f' : '') + (o.climb ? 'c' : '') + (o.cry ? 'r' : '') + (o.blink || 0), 48, 48, x => {
  x.drawImage(meijiFace('kjF' + (o.angry ? 'a' : '') + (o.far ? 'f' : '') + (o.climb ? 'c' : ''), Object.assign({ sk: '#ecccb0', sk2: '#ccac90', cloth: o.climb ? '#6c5c44' : '#7c848c', collar: o.climb ? '#d8ccb0' : '#c8ccc8', hair: 'west', hairCol: '#1c1c20', brow: o.angry ? undefined : 'worry', half: o.far && !o.blink, smile: o.far }, o)), 0, 0);
  if (o.angry) { L(x, 15, 14, 21, 17, '#1c1814', 2); L(x, 27, 17, 33, 14, '#1c1814', 2); R(x, 21, 29, 6, 3, '#5c2c2c'); }
  if (o.cry) { R(x, 17, 21, 1, 5, '#a8d0f8'); R(x, 30, 21, 1, 5, '#a8d0f8'); }
});
const hakaseSFace = (o = {}) => meijiFace('hbF', Object.assign({ sk: '#e4c0a0', sk2: '#c4a080', dress: 'coat', cloth: '#ecece6', tie: '#2c2c34', hair: 'grey', glasses: true, mous: true, mousCol: '#7c7c78' }, o));
const KANJA = { id: 'kj', spk: 'kanja', top: 'shirt', coat: '#7c848c', coat2: '#646c74', pants: '#646c74', hair: '#1c1c20', hairStyle: 'side', skin: '#ecccb0', shoes: '#8c7c64' };
const CLIMBER = { id: 'cl', spk: 'kanja', top: 'sweater', coat: '#6c5c44', pants: '#4c4438', hair: '#1c1c20', hairStyle: 'side', skin: '#ecccb0', shoes: '#3c2c1c' };
const HAKASE_S = { id: 'hb', top: 'jacket', coat: '#ecece6', coat2: '#c8c8c0', shirt: '#f4f0e8', tie: '#2c2c34', pants: '#3c3c44', hair: '#9c9c98', hairStyle: 'side', glasses: true, moustache: true, skin: '#e4c0a0' };
const BOKU = { id: 'bk', top: 'jacket', coat: '#3c3c48', shirt: '#f0ece4', tie: '#5c2c2c', pants: '#2c2c34', hair: '#1c1c20', hairStyle: 'side', skin: '#e8c4a4' };
const JUNSA_H = { id: 'jh', top: 'uniform', coat: '#2c3040', pants: '#2c3040', hair: '#1c1c1c', hat: 'police', hatCol: '#2c3040', moustache: true, skin: '#dcb898' };
const CROWD = [0, 1, 2, 3, 4].map(i => ({ id: 'cr' + i, top: i % 2 ? 'jacket' : 'shirt', coat: ['#3c3c48', '#5c4c3c', '#4c5c6c', '#2c2c34', '#6c5c4c'][i], shirt: '#ece8e0', tie: '#3c2c2c', pants: ['#2c2c34', '#3c3428', '#2c3440', '#1c1c24', '#4c4034'][i], hair: '#1c1c1c', hairStyle: i === 3 ? 'bald' : 'side', moustache: i === 1 || i === 4, hat: i === 2 ? 'fedora' : null, hatCol: '#3c3428', skin: ['#e4c0a0', '#dcb898', '#ecc8a8', '#e0bc9c', '#e8c4a4'][i] }));

/* ---- kappa: 30x46 front view, feet at (15, 46). st: { id, col, col2, belly, plate, hair, beak, glasses, longHair, fat, cap, small, scarf, fem }
   o: { f (walk), arm: 'up'|'both'|'point'|'hold'|'belly'|'head'|'flute'|'wave', expr: 'laugh'|'sad'|'shock'|'cry'|'smile', blink, grey (on rock), k } ---- */
function kappaFig(st, o = {}) {
  const f = o.f == null ? -1 : o.f, arm = o.arm || '', ex = o.expr || '', bl = o.blink || 0;
  return SPR('kp' + st.id + (o.k || '') + f + arm + ex + bl + (o.grey ? 'g' : ''), 30, 46, c => {
    const g = !!o.grey, col = g ? '#8c9490' : st.col, col2 = g ? '#6c7470' : st.col2, bel = g ? '#b4b8b0' : st.belly;
    const sw = f < 0 ? 0 : [0, 2, 0, -2][f & 3], bob = f < 0 ? 0 : (f & 1), fat = st.fat ? 2 : 0;
    // legs & webbed feet
    L(c, 11, 36 - bob, 10 + sw, 43, col2, 3); L(c, 19, 36 - bob, 20 - sw, 43, col, 3);
    PF(c, [6 + sw, 46, 9 + sw, 42, 12 + sw, 42, 14 + sw, 46], col2); PF(c, [16 - sw, 46, 18 - sw, 42, 21 - sw, 42, 24 - sw, 46], col);
    // shell rim behind the body
    E(c, 15, 30 - bob, 10 + fat, 10, '#5c4c2c'); E(c, 15, 30 - bob, 9 + fat, 9, '#7c6838');
    // body & belly
    E(c, 15, 30 - bob, 8 + fat, 9, col); E(c, 15, 31 - bob, 5.5 + fat, 7, bel); for (let k = 0; k < 3; k++) L(c, 12 - fat * 0.5, 28 + k * 3 - bob, 18 + fat * 0.5, 28 + k * 3 - bob, DA(col2, 0.35));
    if (st.scarf) { R(c, 9, 22 - bob, 12, 3, st.scarf); R(c, 17, 24 - bob, 3, 6, st.scarf); }
    // arms (3 px thick, webbed hands)
    const hand = (x, y) => { E(c, x, y, 2.2, 2, col); P(c, x - 2, y + 1, col2); P(c, x + 2, y + 1, col2); };
    const arm2 = (x0, x1, y1) => { L(c, x0, 24 - bob, x1, y1, col, 3); hand(x1, y1); };
    if (arm === 'up') { arm2(7, 6, 34 - bob); arm2(23, 26, 10); }
    else if (arm === 'both') { arm2(7, 3, 10); arm2(23, 27, 10); }
    else if (arm === 'point') { arm2(7, 6, 34 - bob); arm2(23, 29, 23 - bob); }
    else if (arm === 'hold') { arm2(7, 11, 28 - bob); arm2(23, 19, 28 - bob); }
    else if (arm === 'belly') { arm2(7, 12, 32 - bob); arm2(23, 18, 32 - bob); }
    else if (arm === 'head') { arm2(7, 6, 34 - bob); arm2(23, 21, 6); }
    else if (arm === 'flute') { arm2(7, 12, 21 - bob); arm2(23, 17, 21 - bob); L(c, 4, 19 - bob, 22, 19 - bob, '#c8a86c', 2); }
    else if (arm === 'wave') { arm2(7, 6, 34 - bob); arm2(23, 27 + Math.round(Math.sin(f) * 1), 12); }
    else { arm2(7, 6 - sw * 0.5, 34 - bob); arm2(23, 24 + sw * 0.5, 34 - bob); }
    // head: big, round; the plate on top ringed by a fringe of short hair
    const hy = 13 - bob;
    E(c, 15, hy, 9.5, 9, col2); E(c, 14.6, hy - 0.4, 9, 8.6, col);
    if (st.longHair) { PF(c, [5, hy - 2, 4, hy + 12, 8, hy + 10, 7, hy + 2], st.hair); PF(c, [25, hy - 2, 26, hy + 12, 22, hy + 10, 23, hy + 2], st.hair); }
    for (let k = 0; k < 9; k++) { const a = Math.PI + k / 8 * Math.PI; L(c, 15 + Math.cos(a) * 7, hy - 5 + Math.sin(a) * 3, 15 + Math.cos(a) * 8.5, hy - 5 + Math.sin(a) * 3 - 2, st.hair, 2); }
    E(c, 15, hy - 6, 6, 2.6, st.plate); E(c, 14, hy - 6.6, 3.5, 1.2, '#f4f8f4');
    if (st.cap) { R(c, 8, hy - 9, 14, 4, st.cap); R(c, 6, hy - 6, 18, 2, shadeCol(st.cap, 0.7)); P(c, 15, hy - 8, '#d8b848'); }
    // eyes: round, a little too far apart
    const ey = hy + 1;
    for (const x0 of [10, 20]) {
      if (bl === 2 || ex === 'laugh' || ex === 'smile') { ER(c, x0, ey + 1, 2.4, 1.6, '#1c2418', Math.PI * 1.1, Math.PI * 1.9); continue; }
      E(c, x0, ey, 2.6, 2.6, '#f4f4e8'); E(c, x0 + (ex === 'shock' ? 0 : 0.5), ey + 0.3, ex === 'shock' ? 0.9 : 1.4, ex === 'shock' ? 0.9 : 1.6, '#141810');
    }
    if (ex === 'sad' || ex === 'cry') { L(c, 7, ey - 4, 12, ey - 3, st.hair); L(c, 18, ey - 3, 23, ey - 4, st.hair); }
    if (ex === 'cry') { R(c, 9, ey + 3, 1, 3, '#a8d8f8'); R(c, 20, ey + 3, 1, 3, '#a8d8f8'); }
    if (st.glasses) { c.strokeStyle = '#2c2c24'; c.lineWidth = 1; c.beginPath(); c.arc(10, ey, 3.4, 0, TAU); c.stroke(); c.beginPath(); c.arc(20, ey, 3.4, 0, TAU); c.stroke(); L(c, 13, ey, 17, ey, '#2c2c24'); L(c, 23, ey + 1, 25, ey + 6, '#c8b060'); }
    if (st.fem) { L(c, 7, ey - 2, 8, ey - 3, '#141810'); L(c, 23, ey - 2, 22, ey - 3, '#141810'); }
    // beak
    const bk = st.beak || '#e8b84c';
    if (ex === 'laugh' || ex === 'shock') { PF(c, [11, ey + 4, 19, ey + 4, 17, ey + 7, 13, ey + 7], bk); PF(c, [12, ey + 7, 18, ey + 7, 16, ey + 10, 14, ey + 10], shadeCol(bk, 0.8)); R(c, 13, ey + 6, 4, 2, '#5c1c1c'); }
    else { PF(c, [11, ey + 4, 19, ey + 4, 15, ey + 9], bk); L(c, 12, ey + 5, 18, ey + 5, shadeCol(bk, 0.7)); P(c, 14, ey + 4, '#fcf0c0'); }
  });
}
// kappa at x, y (feet); o.s scale, o.flip
function kp(c, st, x, y, o = {}) { blit(c, kappaFig(st, o), x, y, 15, 46, { flip: !!o.flip, s: o.s || 1 }); }
// the big kappa face for close-ups and the thumbnails (48x48)
function kappaFace(st, o = {}) {
  const ex = o.expr || '', bl = o.blink || 0;
  return SPR('kF' + st.id + ex + bl + (o.k || ''), 48, 48, c => {
    const col = st.col, col2 = st.col2;
    PF(c, [2, 48, 9, 38, 39, 38, 46, 48], col2); E(c, 24, 48, 15, 9, st.belly);
    if (st.scarf) R(c, 10, 38, 28, 4, st.scarf);
    if (st.longHair) { PF(c, [6, 14, 3, 44, 12, 40, 11, 18], st.hair); PF(c, [42, 14, 45, 44, 36, 40, 37, 18], st.hair); }
    E(c, 24, 23, 16.5, 15.5, col2); E(c, 23.5, 22.5, 16, 15, col);
    for (let k = 0; k < 13; k++) { const a = Math.PI + k / 12 * Math.PI; L(c, 24 + Math.cos(a) * 11, 12 + Math.sin(a) * 4.5, 24 + Math.cos(a) * 13.5, 12 + Math.sin(a) * 4.5 - 3.5, st.hair, 2); }
    E(c, 24, 11, 10, 4, shadeCol(st.plate, 0.85)); E(c, 24, 10.6, 9.4, 3.5, st.plate); E(c, 21, 9.6, 5, 1.4, '#f8fcf8');
    if (st.cap) { R(c, 12, 4, 24, 7, st.cap); R(c, 9, 10, 30, 3, shadeCol(st.cap, 0.7)); R(c, 22, 6, 4, 3, '#d8b848'); }
    const ey = 22;
    for (const x0 of [15, 33]) {
      if (bl === 2 || ex === 'laugh' || ex === 'smile') { ER(c, x0, ey + 1, 4, 2.4, '#1c2418', Math.PI * 1.1, Math.PI * 1.9); continue; }
      E(c, x0, ey, 4.6, 4.6, '#f4f4e8'); E(c, x0 + 1, ey + 0.5, 2.4, 2.8, '#141810'); P(c, x0, ey - 1, '#fcfcfc');
      if (st.lid) R(c, x0 - 4, ey - 4, 9, 3, col2);
    }
    if (ex === 'sad' || ex === 'cry') { L(c, 10, ey - 7, 18, ey - 5, st.hair, 2); L(c, 30, ey - 5, 38, ey - 7, st.hair, 2); }
    if (ex === 'cry') { R(c, 13, ey + 5, 1, 5, '#a8d8f8'); R(c, 34, ey + 5, 1, 5, '#a8d8f8'); }
    if (st.glasses) { c.strokeStyle = '#2c2c24'; c.lineWidth = 1; c.beginPath(); c.arc(15, ey, 6, 0, TAU); c.stroke(); c.beginPath(); c.arc(33, ey, 6, 0, TAU); c.stroke(); L(c, 21, ey, 27, ey, '#2c2c24'); L(c, 39, ey + 1, 42, ey + 12, '#c8b060'); }
    if (st.fem) { L(c, 10, ey - 4, 11, ey - 6, '#141810'); L(c, 38, ey - 4, 37, ey - 6, '#141810'); }
    if (st.cigar) { L(c, 28, 33, 38, 31, '#8c5c34', 2); P(c, 38, 31, '#f86c2c'); }
    const bk = st.beak || '#e8b84c';
    PF(c, [17, 28, 31, 28, 24, 37], bk); L(c, 18, 30, 30, 30, shadeCol(bk, 0.7)); R(c, 21, 28, 3, 1, '#fcf0c0');
    if (st.old) { L(c, 9, 29, 12, 32, col2); L(c, 39, 29, 36, 32, col2); }
  });
}
// the cast of kappa
const BAG = { id: 'bg', spk: 'bag', col: '#6c8c6c', col2: '#4c6c50', belly: '#b8c8a4', plate: '#c8ccc0', hair: '#2c3c2c', old: true, scarf: '#5c6c8c' };
const BAGW = { id: 'bw', col: '#7ca474', col2: '#5c845c', belly: '#d0dcb4', plate: '#e0e8e0', hair: '#3c4c34', fem: true };
const CHACK = { id: 'ck', col: '#5ca46c', col2: '#3c844c', belly: '#c8e0b4', plate: '#e4ece4', hair: '#24442c', glasses: true };
const LAP = { id: 'lp', col: '#74b470', col2: '#54944c', belly: '#d4e8b8', plate: '#ecf4ec', hair: '#2c4c24', cap: '#2c2c3c' };
const MAG = { id: 'mg', spk: 'mag', col: '#5c7c6c', col2: '#3c5c4c', belly: '#a8bca4', plate: '#b8bcb0', hair: '#1c2c24', old: true, lid: true, beak: '#c8a04c' };
const TOK = { id: 'tk', spk: 'tok', col: '#6c9c84', col2: '#4c7c64', belly: '#c4d8c0', plate: '#e0e8e4', hair: '#141c18', longHair: true, scarf: '#8c3c4c' };
const TOKW = { id: 'tw', col: '#8cb48c', col2: '#6c946c', belly: '#dce8c8', plate: '#eef4ee', hair: '#2c3c2c', fem: true };
const GAEL = { id: 'gl', spk: 'gael', col: '#5c8c54', col2: '#3c6c38', belly: '#c8d4a0', plate: '#d8dcd0', hair: '#1c2c18', fat: true, cigar: true };
const PEP = { id: 'pp', col: '#64846c', col2: '#44644c', belly: '#b4c4ac', plate: '#d0d4cc', hair: '#1c241c', glasses: false, scarf: '#1c1c24' };
const CRAB = { id: 'cb', col: '#5c946c', col2: '#3c744c', belly: '#c0d8b4', plate: '#e0e8e0', hair: '#141c14', lid: true, scarf: '#e8e8e0' };
const JUNSA = { id: 'js', spk: 'junsa', col: '#4c7c5c', col2: '#2c5c3c', belly: '#a8c0a0', plate: '#c8ccc4', hair: '#141c14', cap: '#1c2438' };
const ROU = { id: 'ro', spk: 'rou', col: '#94c48c', col2: '#74a46c', belly: '#e0ecc8', plate: '#f4f8f0', hair: '#5c7c54' };
const KIDK = { id: 'kd', col: '#9cd08c', col2: '#7cb06c', belly: '#e8f4d0', plate: '#f8fcf8', hair: '#4c6c44' };
const FOLK = [0, 1, 2, 3, 4, 5].map(i => ({ id: 'fk' + i, col: ['#5c9c64', '#6c8c5c', '#74a87c', '#5c8474', '#84a464', '#649c84'][i], col2: ['#3c7c44', '#4c6c3c', '#54885c', '#3c6454', '#648444', '#447c64'][i], belly: '#c8dcb0', plate: '#e0e8e0', hair: '#24342c', fem: i % 2 === 1, scarf: i === 4 ? '#c8644c' : null }));
const kfig = (st, s0 = 1, ph = 0) => (c, t, x, y, o = {}) => kp(c, st, x, y, Object.assign({ blink: blinkOf(t + ph, 4 + ph), s: s0 }, o));
const bag = kfig(BAG, 1.1, 0.3), bagw = kfig(BAGW, 1.05, 1.1), chack = kfig(CHACK, 1.1, 0.8), lap = kfig(LAP, 1.05, 1.6), mag = kfig(MAG, 1.12, 2.1), tok = kfig(TOK, 1.1, 0.5), tokw = kfig(TOKW, 1.05, 2.4);
const gael = kfig(GAEL, 1.2, 1.3), pep = kfig(PEP, 1.1, 2.7), crab = kfig(CRAB, 1.1, 0.9), junsa = kfig(JUNSA, 1.35, 1.9), rou = kfig(ROU, 0.85, 0.2), kidk = kfig(KIDK, 0.6, 1.4);
const folk = i => kfig(FOLK[i % 6], 1, i * 0.7);
const hfig = (st, s0 = 1, ph = 0) => (c, t, x, y, o = {}) => mfig(c, st, x, y, Object.assign({ blink: blinkOf(t + ph, 4 + ph), s: s0 }, o));
const kanja = hfig(KANJA, 1, 0.4), climber = hfig(CLIMBER, 1, 0.4), hakaseS = hfig(HAKASE_S, 1, 1.2), boku = hfig(BOKU, 1, 2.2), junsaH = hfig(JUNSA_H, 1, 1.7);
const PORTRAITS = {
  kanja: p => withMouth('pmkj', kanjaFace({ blink: p.blink }), p, 24, 30),
  bag: p => withMouth('pmbg', kappaFace(BAG, { blink: p.blink }), p, 24, 33), tok: p => withMouth('pmtk', kappaFace(TOK, { blink: p.blink }), p, 24, 33),
  mag: p => withMouth('pmmg', kappaFace(MAG, { blink: p.blink }), p, 24, 33), gael: p => withMouth('pmgl', kappaFace(GAEL, { blink: p.blink }), p, 24, 33),
  junsa: p => withMouth('pmjs', kappaFace(JUNSA, { blink: p.blink }), p, 24, 33), rou: p => withMouth('pmro', kappaFace(ROU, { blink: p.blink }), p, 24, 33),
  // the voice from inside: no face, only a small answering light
  tai: p => SPR('pmtai', 48, 48, c => { R(c, 0, 0, 48, 48, '#1c2c24'); glow(c, 24, 24, 30, 30, '#c8f0c0', 0.5); E(c, 24, 24, 5, 5, '#e8fce0'); for (let k = 0; k < 3; k++) P(c, 18 + k * 6, 36, '#c8e8c0'); }),
};

/* ---- props ---- */
function flowerPot(c, x, y, s = 1, col = '#e8c8f0') { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-6, 0, 6, 0, 5, 8, -5, 8], '#a8643c'); R(c, -7, -1, 14, 2, '#c8784c'); for (let k = -1; k <= 1; k++) { L(c, k * 3, -1, k * 4, -9, '#4c7c3c'); E(c, k * 4, -10, 2, 2, col); } c.restore(); }
function lilies(c, x, y, s = 1, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); for (let k = -2; k <= 2; k++) { L(c, 0, 10, k * 4, -6 - Math.abs(k), '#3c5c34'); PF(c, [k * 4 - 3, -7 - Math.abs(k), k * 4, -13 - Math.abs(k), k * 4 + 3, -7 - Math.abs(k), k * 4, -4 - Math.abs(k)], '#2c1c2c'); P(c, k * 4, -8 - Math.abs(k), '#c8a048'); } R(c, -3, 6, 6, 3, '#e8e0c8'); c.restore(); }
function sandwichPlate(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 0, 16, 5, '#f4f4f0'); E(c, 0, 0, 13, 4, '#e0e0dc'); for (let k = -1; k <= 1; k++) { PF(c, [k * 8 - 5, -1, k * 8 + 5, -1, k * 8, -7], '#f0e0b8'); L(c, k * 8 - 4, -2, k * 8 + 4, -2, '#a8c870'); } c.restore(); }
function bottle(c, x, y, r = 0) { c.save(); c.translate(x, y); c.rotate(r); R(c, -2, -5, 4, 9, '#8cc8a8'); R(c, -1, -8, 2, 3, '#8cc8a8'); P(c, -1, -3, '#e8f8f0'); c.restore(); }
function cucumber(c, x, y, r = 0) { c.save(); c.translate(x, y); c.rotate(r); E(c, 0, 0, 6, 2, '#4c8c3c'); P(c, -2, -1, '#8cc86c'); P(c, 2, 0, '#8cc86c'); c.restore(); }
function poemPaper(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -18, -12, 36, 24, '#f4ecd8'); R(c, -18, -12, 36, 1, '#d8ccb0'); for (let k = 0; k < 6; k++) R(c, 12 - k * 5, -8, 1, 6 + (k * 7) % 10, '#3c3430'); c.restore(); }
function phoneBook(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -22, -10, 44, 22, '#3c2c24'); R(c, -20, -12, 19, 22, '#ece4cc'); R(c, 1, -12, 19, 22, '#ece4cc'); L(c, 0, -12, 0, 10, '#a8987c'); for (let r = 0; r < 7; r++) { R(c, -18, -9 + r * 3, 15, 1, '#8c8474'); R(c, 3, -9 + r * 3, 15, 1, '#8c8474'); } c.restore(); }
function watchFace(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -7, -30, 14, 60, '#5c3c24'); E(c, 0, 0, 22, 22, '#c8b48c'); E(c, 0, 0, 19, 19, '#f4f0e4'); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; R(c, Math.cos(a) * 15 - 1, Math.sin(a) * 15 - 1, 2, 2, '#3c3430'); } L(c, 0, 0, 7, -5, '#1c1c1c', 2); L(c, 0, 0, -2, -14, '#1c1c1c'); c.restore(); }

/* ---- places ---- */
function azusa(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#c8d4d8', '#dce4e4', '#e8ecec']);
  PF(c, [0, 96, 50, 52, 84, 70, 126, 30, 168, 66, 214, 42, 262, 74, 320, 50, 320, 120, 0, 120], '#9caab0'); PF(c, [120, 36, 126, 30, 134, 38, 128, 42], '#f0f4f4');
  R(c, 0, 118, W, 82, '#5c7c54'); for (let i = 0; i < 40; i++) L(c, hash(i) * W, 120 + hash(i + 7) * 70, hash(i) * W + 2, 114 + hash(i + 7) * 70, '#6c9c5c', 2);
  PF(c, [0, 150, 120, 140, 220, 146, 320, 136, 320, 160, 0, 170], '#7cacc8'); for (let i = 0; i < 12; i++) L(c, (hash(i + 3) * W + t * 20) % W, 150 + hash(i) * 12, (hash(i + 3) * W + t * 20) % W + 8, 150 + hash(i) * 12, '#c8e4f0');
  for (const [x, y, w] of [[40, 152, 22], [150, 156, 30], [252, 148, 26]]) { E(c, x, y, w, 9, '#8c8c88'); E(c, x - 3, y - 3, w * 0.6, 4, '#acaca8'); }
  for (const x of [20, 70, 280, 300]) { R(c, x, 60, 4, 64, '#f0f0ec'); for (let k = 0; k < 5; k++) R(c, x, 66 + k * 11, 4, 1, '#3c3c38'); E(c, x + 2, 56, 14, 12, '#6c9c54'); }
  if (o.mist !== false) { const a = o.mist == null ? 0.6 : o.mist; c.save(); for (let k = 0; k < 5; k++) { c.globalAlpha = a * 0.5; R(c, ((k * 70 + t * 6) % 420) - 100, 70 + k * 22, 220, 14, '#f4f6f6'); } c.globalAlpha = a * 0.45; R(c, 0, 0, W, H, '#eef2f2'); c.restore(); }
}
function sasa(c, t, o = {}) { VG(c, 0, 0, W, H, ['#a8b8b0', '#5c7c54', '#3c5c34']); for (let i = 0; i < 90; i++) { const x = hash(i) * W, y = 60 + hash(i + 5) * 160, sw = Math.sin(t * 2 + i) * 2; PF(c, [x, y, x + 3 + sw, y - 26, x + 6, y], i % 3 ? '#4c7c3c' : '#6c9c4c'); } }
function holeFall(c, t, o = {}) { R(c, 0, 0, W, H, '#040406'); for (let i = 0; i < 26; i++) { const a = i * 0.7 + t * 1.5, r = (i * 9 + t * 60) % 180; P(c, 160 + Math.cos(a) * r, 110 + Math.sin(a) * r * 0.7, '#3c4c5c'); } if (o.flash) { c.save(); c.globalAlpha = o.flash; R(c, 0, 0, W, H, '#f8f8ff'); c.restore(); } }
function kappaTown(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#8ca4a8', '#a8bcbc', '#c0d0cc']);
  for (let i = 0; i < 6; i++) { const x = i * 56 - 6; R(c, x, 52, 50, 74, ['#c8b89c', '#b8a890', '#d0c0a0', '#a8a08c', '#c0b498', '#b4a894'][i]); R(c, x, 52, 50, 4, '#8c7c68'); for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) R(c, x + 6 + k * 15, 62 + r * 16, 8, 10, '#5c6c74'); PF(c, [x + 2, 100, x + 48, 100, x + 52, 110, x - 2, 110], ['#c84c3c', '#3c6c8c', '#c8a048', '#4c8c5c', '#8c4c7c', '#c86c3c'][i]); for (let k = 0; k < 6; k++) R(c, x + k * 9, 100, 4, 10, '#f0ece0'); R(c, x + 6, 112, 38, 14, '#3c3430'); }
  R(c, 0, 126, W, 74, '#8c8884'); R(c, 0, 126, W, 3, '#a8a49c'); for (let i = 0; i < 8; i++) R(c, i * 44 + ((t * 0) | 0), 166, 22, 2, '#c8c4b8');
  for (let i = 0; i < 5; i++) { const x = 20 + i * 70; R(c, x, 84, 4, 44, '#5c4430'); E(c, x + 2, 76, 18, 16, '#5c8c4c'); E(c, x - 4, 72, 10, 8, '#6c9c5c'); }
  if (o.cars !== false) for (let i = 0; i < 2; i++) { const x = ((t * (i ? -40 : 50) + i * 200) % 420 + 420) % 420 - 60, y = 150 + i * 16; R(c, x, y, 34, 9, i ? '#2c3c5c' : '#5c1c1c'); R(c, x + 8, y - 7, 18, 8, i ? '#3c4c6c' : '#7c2c24'); R(c, x + 11, y - 5, 5, 4, '#c8dce0'); R(c, x + 18, y - 5, 5, 4, '#c8dce0'); E(c, x + 7, y + 9, 3, 3, '#141414'); E(c, x + 27, y + 9, 3, 3, '#141414'); }
}
function kRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#d8ccb0'); R(c, 0, 150, W, 50, '#8c6c4c'); for (let i = 0; i < 8; i++) R(c, i * 40, 150, 1, 50, '#6c4c34'); R(c, 0, 148, W, 3, '#5c4430');
  R(c, 30, 40, 60, 50, '#b4d0dc'); R(c, 30, 40, 60, 3, '#6c4c34'); R(c, 58, 40, 3, 50, '#6c4c34'); R(c, 30, 64, 60, 2, '#6c4c34');
  R(c, 130, 50, 40, 30, '#6c4c34'); R(c, 133, 53, 34, 24, '#e8e0cc'); for (let k = 0; k < 5; k++) L(c, 137 + k * 6, 72, 140 + k * 6, 58, '#5c5c64');
  if (o.piano !== false) { R(c, 236, 108, 64, 42, '#2c241c'); R(c, 236, 104, 64, 6, '#3c3024'); R(c, 240, 110, 56, 6, '#f0ece0'); for (let k = 0; k < 9; k++) R(c, 242 + k * 6, 110, 2, 4, '#1c1c1c'); }
  if (o.table !== false) { R(c, 110, 128, 70, 5, '#6c4c34'); R(c, 114, 133, 4, 18, '#5c3c24'); R(c, 172, 133, 4, 18, '#5c3c24'); }
}
function hut(c, t, o = {}) { R(c, 0, 0, W, H, '#6c5c44'); for (let i = 0; i < 10; i++) R(c, i * 34, 0, 2, 150, '#5c4c38'); R(c, 0, 150, W, 50, '#8c7c5c'); for (let k = 0; k < 6; k++) { L(c, 220 + k * 12, 20, 210 + k * 14, 100, '#a8a07c'); L(c, 214, 30 + k * 14, 300, 26 + k * 14, '#a8a07c'); } R(c, 60, 128, 90, 16, '#c8bca0'); R(c, 60, 124, 90, 5, '#e0d8c4'); }
function tokRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, o.night ? '#3c4454' : '#c8bca4'); R(c, 0, 150, W, 50, o.night ? '#2c2c34' : '#7c644c');
  R(c, 200, 30, 70, 60, o.night ? '#1c2440' : '#a8c8d8'); if (o.night) { E(c, 248, 48, 7, 7, '#f4f0d0'); } R(c, 200, 30, 70, 3, '#3c3024'); R(c, 234, 30, 2, 60, '#3c3024');
  R(c, 20, 96, 120, 4, '#5c4430'); R(c, 20, 60, 120, 4, '#5c4430'); for (let k = 0; k < 5; k++) { flowerPot(c, 34 + k * 24, 88, 1, ['#e8c8f0', '#f8f0a8', '#c8d8f8', '#f8c8c8', '#e8f0e8'][k]); flowerPot(c, 34 + k * 24, 52, 1, ['#f8f0a8', '#c8d8f8', '#e8c8f0', '#e8f0e8', '#f8c8c8'][k]); }
  R(c, 170, 122, 90, 5, '#5c4430'); R(c, 174, 127, 4, 24, '#4c3424'); R(c, 252, 127, 4, 24, '#4c3424'); if (!o.empty) poemPaper(c, 200, 116, 0.6);
  if (o.night) { c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#0c1430'); c.restore(); }
}
function nightStreet(c, t, o = {}) {
  VG(c, 0, 0, W, 130, ['#0c1424', '#1c2c44', '#2c3c54']); E(c, 270, 34, 11, 11, '#f4f0d0'); glow(c, 270, 34, 40, 40, '#f4f0d0', 0.2);
  R(c, 0, 50, W, 110, '#1c2030'); for (let i = 0; i < 5; i++) R(c, i * 70 + 10, 40 + (i % 2) * 14, 60, 20, '#1c2030');
  R(c, 120, 80, 80, 48, '#f8c870'); R(c, 120, 80, 80, 3, '#3c3024'); R(c, 159, 80, 2, 48, '#3c3024'); R(c, 132, 112, 56, 4, '#8c5c34');
  for (let i = 0; i < 5; i++) { const x = 132 + i * 12, s = i < 2 ? 1 : 0.7; E(c, x, 104 - (s < 1 ? -2 : 0), 4 * s, 4 * s, '#3c5c3c'); E(c, x, 112, 4 * s, 5 * s, '#3c5c3c'); }
  R(c, 0, 160, W, 40, '#2c2c34');
}
function hall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c2c34'); for (let r = 0; r < 5; r++) { R(c, 0, 120 + r * 16, W, 16, r % 2 ? '#4c3440' : '#54384a'); for (let k = 0; k < 16; k++) { const x = k * 21 + (r % 2) * 10, y = 124 + r * 16, j = o.riot ? Math.sin(t * 9 + k + r) * 2 : 0; E(c, x, y + j, 6, 6, FOLK[(k + r) % 6].col); E(c, x, y - 4 + j, 3.5, 1.4, '#e0e8e0'); } }
  R(c, 0, 60, W, 6, '#7c5c34'); R(c, 0, 0, W, 60, '#2c1c24'); for (let k = 0; k < 8; k++) R(c, k * 44, 0, 20, 60, '#4c1c2c');
  R(c, 120, 66, 90, 30, '#141010'); PF(c, [120, 66, 210, 66, 220, 56, 150, 52], '#1c1414'); R(c, 124, 96, 4, 16, '#141010'); R(c, 200, 96, 4, 16, '#141010');
}
function dining(c, t, o = {}) {
  R(c, 0, 0, W, H, '#5c3c2c'); for (let i = 0; i < 8; i++) R(c, i * 42, 0, 20, 140, '#6c4434'); R(c, 0, 140, W, 60, '#3c241c');
  for (let k = 0; k < 5; k++) E(c, 160 + (k - 2) * 12, 22, 2.5, 4, '#f8e8a0'); glow(c, 160, 26, 120, 50, '#f8d890', 0.25); R(c, 136, 14, 48, 3, '#c8a048');
  R(c, 40, 122, 240, 8, '#e8e4d8'); R(c, 40, 130, 240, 22, '#d0ccc0'); R(c, 60, 152, 6, 30, '#3c241c'); R(c, 254, 152, 6, 30, '#3c241c');
  if (o.dark) { c.save(); c.globalAlpha = o.dark; R(c, 0, 0, W, H, '#0c0408'); c.restore(); }
}
function darkNight(c, t, o = {}) { VG(c, 0, 0, W, H, ['#04040a', '#0c0c18', '#14141c']); for (let i = 0; i < 7; i++) R(c, i * 50 - 10, 70 + (i % 3) * 12, 44, 100, '#08080e'); R(c, 0, 168, W, 32, '#1c1c24'); }
function factory(c, t, o = {}) {
  R(c, 0, 0, W, H, '#4c5054'); R(c, 0, 150, W, 50, '#3c3c40'); R(c, 90, 40, 140, 100, '#2c3034'); R(c, 90, 40, 140, 6, '#5c6064'); PF(c, [130, 40, 190, 40, 172, 16, 148, 16], '#3c4044'); for (let k = 0; k < 3; k++) { const a = t * 3 + k * 2; E(c, 120 + k * 40, 90, 12, 12, '#5c5c5c'); L(c, 120 + k * 40, 90, 120 + k * 40 + Math.cos(a) * 10, 90 + Math.sin(a) * 10, '#c8c8c0', 2); }
  for (let i = 0; i < 8; i++) { const y = 120 + ((t * 40 + i * 12) % 40); R(c, 228 + (i % 3) * 4, y, 10, 4, ['#c84c3c', '#3c6c8c', '#c8a048', '#4c8c5c'][i % 4]); }
}
function oldHouse(c, t, o = {}) {
  R(c, 0, 0, W, H, '#d8d0bc'); R(c, 0, 150, W, 50, '#a8946c'); R(c, 0, 0, W, 24, '#8c7454');
  const k = o.open || 0; R(c, 140, 0, 60, 24, '#3c3024'); if (k > 0) { VG(c, 142, 0, 56, 22, ['#5ca0e8', '#9cc8f0']); PF(c, [150, 22, 168, 4, 172, 10, 190, 22], '#8c9cb0'); PF(c, [166, 8, 168, 2, 171, 9], '#f4f8f8'); for (const x of [146, 194]) E(c, x, 20, 6, 4, '#3c6c3c'); c.save(); c.globalAlpha = 1 - k; R(c, 142, 0, 56, 22, '#6c5838'); c.restore(); glow(c, 170, 40, 80, 80, '#f8f4d8', 0.35 * k); }
  L(c, 182, 24, 182, 150, '#8c6c3c', 2); if (o.ladder) for (let y = 34; y < 150; y += 12) L(c, 176, y, 188, y, '#8c6c3c'); if (o.ladder) L(c, 176, 24, 176, 150, '#8c6c3c', 2);
  R(c, 40, 120, 50, 4, '#6c5034'); R(c, 44, 124, 3, 26, '#5c4028'); R(c, 84, 124, 3, 26, '#5c4028'); R(c, 50, 104, 20, 16, '#c8b890'); R(c, 50, 104, 20, 2, '#8c7c5c');
}
function humanCity(c, t, o = {}) { VG(c, 0, 0, W, 120, ['#a0a8b0', '#b8bcc0', '#c8c8c4']); for (let i = 0; i < 6; i++) { const x = i * 56; R(c, x, 40 + (i % 3) * 10, 52, 90, ['#8c8478', '#9c9488', '#7c7468'][i % 3]); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) R(c, x + 6 + k * 15, 50 + (i % 3) * 10 + r * 18, 8, 10, '#4c545c'); } R(c, 0, 130, W, 70, '#6c6864'); for (let i = 0; i < 9; i++) R(c, i * 40, 128, 2, 12, '#3c3c3c'); }
function station(c, t, o = {}) { VG(c, 0, 0, W, 100, ['#5c6470', '#7c848c', '#8c949c']); R(c, 0, 40, W, 6, '#3c3430'); for (let i = 0; i < 6; i++) R(c, i * 60 + 20, 40, 5, 90, '#4c4038'); R(c, 0, 100, W, 30, '#2c2c34'); for (let k = 0; k < 8; k++) R(c, k * 42 + 4, 104, 34, 18, '#5c3c2c'); for (let k = 0; k < 8; k++) R(c, k * 42 + 8, 107, 10, 8, '#c8d0d0'); R(c, 0, 130, W, 70, '#8c8478'); R(c, 0, 130, W, 3, '#f0d860'); }
function ward(c, t, o = {}) {
  R(c, 0, 0, W, H, o.night ? '#2c3440' : '#bcbcb4'); R(c, 0, 150, W, 50, o.night ? '#1c2028' : '#8c8478');
  const wx = 196, wy = 34; VG(c, wx, wy, 80, 64, o.night ? ['#0c1424', '#1c2c44'] : ['#b8bcc4', '#d0d4d8']); if (o.night) E(c, wx + 56, wy + 16, 6, 6, '#f4f0d0');
  L(c, wx + 30, wy + 64, wx + 34, wy + 26, '#3c3430', 3); L(c, wx + 33, wy + 36, wx + 16, wy + 14, '#3c3430', 2); L(c, wx + 33, wy + 30, wx + 54, wy + 10, '#3c3430', 2); L(c, wx + 22, wy + 20, wx + 18, wy + 6, '#3c3430');
  for (let k = 0; k <= 5; k++) R(c, wx + k * 16, wy, 2, 64, '#3c3c44'); R(c, wx, wy, 80, 3, '#3c3c44'); R(c, wx, wy + 62, 80, 3, '#3c3c44');
  if (o.desk !== false) { R(c, 40, 120, 80, 5, '#6c5034'); R(c, 44, 125, 4, 26, '#5c4028'); R(c, 112, 125, 4, 26, '#5c4028'); }
  R(c, 150, 122, 26, 4, '#5c4430'); R(c, 152, 126, 3, 24, '#4c3424'); R(c, 171, 126, 3, 24, '#4c3424'); R(c, 171, 96, 3, 28, '#4c3424');
  if (o.night) { c.save(); c.globalAlpha = 0.2; R(c, 0, 0, W, H, '#0c1430'); c.restore(); }
}
function asylum(c, t, o = {}) { VG(c, 0, 0, W, 120, ['#9ca4ac', '#b8bcc0', '#c8ccc8']); R(c, 40, 50, 240, 90, '#a8a49c'); R(c, 40, 46, 240, 6, '#6c6864'); for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) { R(c, 54 + k * 32, 62 + r * 34, 16, 20, '#3c4044'); for (let b = 0; b < 3; b++) R(c, 57 + k * 32 + b * 5, 62 + r * 34, 1, 20, '#8c8c88'); } R(c, 0, 140, W, 60, '#c8c8c0'); L(c, 290, 140, 296, 70, '#3c3430', 3); L(c, 295, 90, 270, 60, '#3c3430', 2); L(c, 295, 84, 312, 56, '#3c3430', 2); }
