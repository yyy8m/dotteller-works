/* ================= 記録 #052 ハーメルンの笛吹き男: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub, dur = 5) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)) * (1 - sg(t, t0 + dur, t0 + dur + 0.4)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } } // slides away after dur s so it never sits on the plates
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
// a black plate with one line of 16px text. Kept left of the date card (x 216.., y ..76: 連絡124) and above the dialog window.
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); if (y < 100 && x + s.width > 204 && 204 - s.width >= 40) x = 204 - s.width; R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 10) + ')'; for (let i = 0; i < 900; i++) P(x, hash(i) * W, hash(i + 7) * H, c2); return cv; }), 0, 0); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v + suf, 32, col); R(c, x - 6, y - 4, s.width + 12, 40, '#000000'); c.drawImage(s, x, y); }
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;

/* ---- period figure (Hameln, the Middle Ages): 30x60, feet anchor (13,57), facing right (flip for left)
   st: { id, female, gown, gown2, motley (the other half of a two-colour coat), legs, legs2, trim, skin, hair, cap: 'feather'|'hood'|'fur'|'coif'|'scarf'|null, capCol, mustache, beard, cape, capeCol, collar, old }
   a: { f, arm: null|'up'|'point'|'reach'|'hold'|'wave'|'flute'|'book', expr, blink, pose } ---- */
function eurFig(st, a = {}) {
  const f = a.f == null ? -1 : a.f, arm = a.arm || null, ex = a.expr || 'normal', bl = a.blink || 0, pose = a.pose || 'stand';
  const mo = talkOf(st);
  return SPR('eu' + st.id + f + arm + ex + bl + pose + 'm' + mo, 30, 60, c => {
    const sk = st.skin || '#f0d0b4', sk2 = shadeCol(sk, 0.78), g = st.gown || '#2c2430', g2 = st.motley || st.gown2 || shadeCol(g, 0.72), tr = st.trim || '#c8a85c';
    const sw = f < 0 ? 0 : [0, 2, 0, -2][f & 3], bob = f < 0 ? 0 : (f & 1);
    const top = pose === 'sit' ? 14 : pose === 'kneel' ? 12 : 0;
    const hy = 12 + top - bob, shY = 21 + top - bob, waY = 34 + top - bob, cx = 13;
    // cape behind the body
    if (st.cape) PF(c, [cx - 7, shY, cx + 7, shY, cx + 10, 55, cx - 9, 55], st.capeCol || '#5c1c1c');
    if (st.female) {
      // wide skirt (sitting: folded on the floor)
      if (pose === 'sit' || pose === 'kneel') { PF(c, [cx - 6, waY - 2, cx + 7, waY - 2, cx + 13, 57, cx - 12, 57], g); PF(c, [cx, waY - 2, cx + 7, waY - 2, cx + 13, 57, cx, 57], g2); }
      else { PF(c, [cx - 6, waY - 2, cx + 6, waY - 2, cx + 11 + sw * 0.3, 56, cx - 10 + sw * 0.3, 56], g); PF(c, [cx + 1, waY - 2, cx + 6, waY - 2, cx + 11 + sw * 0.3, 56, cx + 1, 56], g2); R(c, cx - 10 + sw * 0.3, 54, 21, 2, tr); }
      PF(c, [cx - 5, shY, cx + 5, shY, cx + 4, waY, cx - 4, waY], g); R(c, cx - 1, shY + 2, 2, waY - shY - 2, tr); // bodice with a gold line
      if (st.pearls) for (let k = 0; k < 4; k++) R(c, cx - 3 + k * 2, shY + 4 + (k % 2), 1, 1, '#f4f0e8');
    } else {
      if (pose === 'kneel') { R(c, cx - 5, waY + 2, 10, 8, st.legs || '#3c3428'); R(c, cx - 7, 52, 14, 5, st.legs || '#3c3428'); R(c, cx + 4, 54, 5, 3, '#1c1410'); }
      else {
        R(c, cx - 4 + sw, waY + 2, 4, 18, st.legs || '#3c3428'); R(c, cx + 1 - sw, waY + 2, 4, 18, st.legs2 || st.legs || '#3c3428');
        if (st.boots !== false) { R(c, cx - 5 + sw, 48, 6, 9, '#1c1410'); R(c, cx - sw, 48, 6, 9, '#1c1410'); }
        else { R(c, cx - 5 + sw, 54, 6, 3, '#1c1410'); R(c, cx - sw, 54, 6, 3, '#1c1410'); }
      }
      PF(c, [cx - 6, shY, cx + 6, shY, cx + 6, waY + 4, cx - 6, waY + 4], g); PF(c, [cx + 1, shY, cx + 6, shY, cx + 6, waY + 4, cx + 1, waY + 4], g2);
      for (let k = 0; k < 4; k++) R(c, cx, shY + 3 + k * 3, 1, 1, tr); // buttons
      R(c, cx - 6, waY + 1, 12, 2, st.belt || '#1c1410');
      if (st.collar) R(c, cx - 2, shY, 4, 3, '#f4f0e8');
    }
    // arms
    const sl = (sx, sy, ex2, ey2, hand = true) => { L(c, sx, sy, ex2, ey2, g, 3); if (hand) E(c, ex2, ey2, 1.5, 1.5, sk); };
    const ls = [cx - 5, shY + 2], rs = [cx + 5, shY + 2];
    sl(ls[0], ls[1], cx - 7 - sw * 0.3, shY + 13);
    if (arm === 'up') sl(rs[0], rs[1], cx + 9, shY - 8);
    else if (arm === 'point') sl(rs[0], rs[1], cx + 14, shY + 1);
    else if (arm === 'reach') sl(rs[0], rs[1], cx + 12, shY + 7);
    else if (arm === 'wave') sl(rs[0], rs[1], cx + 9 + Math.round(Math.sin(f) * 1), shY - 6);
    else if (arm === 'torch') { sl(rs[0], rs[1], cx + 9, shY - 2); L(c, cx + 10, shY - 1, cx + 11, shY - 12, '#5c3c1c', 2); E(c, cx + 11, shY - 14, 2.5, 3, '#f8a830'); E(c, cx + 11, shY - 14, 1.2, 1.6, '#f8f0a0'); }
    else if (arm === 'trowel') { sl(rs[0], rs[1], cx + 12, shY + 2); R(c, cx + 12, shY - 1, 4, 5, '#a8a8b0'); }
    else if (arm === 'flute') { sl(ls[0], ls[1], cx + 5, shY + 5); sl(rs[0], rs[1], cx + 9, shY + 4); L(c, cx + 2, hy + 4, cx + 14, hy + 8, '#c8a050', 2); P(c, cx + 8, hy + 6, '#5c3c1c'); P(c, cx + 11, hy + 7, '#5c3c1c'); }
    else if (arm === 'book') { sl(rs[0], rs[1], cx + 8, shY + 8); R(c, cx + 4, shY + 5, 9, 7, '#6c2c1c'); R(c, cx + 5, shY + 6, 7, 5, '#efe4c8'); }
    else if (arm === 'hold') { sl(rs[0], rs[1], cx + 8, shY + 9); R(c, cx + 6, shY + 7, 7, 6, '#e8e0c8'); }
    else sl(rs[0], rs[1], cx + 7 + sw * 0.3, shY + 13);
    if (st.halberd) { L(c, cx + 10, shY - 18, cx + 10, 56, '#6c4c2c', 1); PF(c, [cx + 10, shY - 18, cx + 15, shY - 14, cx + 10, shY - 11], '#c8ccd4'); L(c, cx + 10, shY - 22, cx + 10, shY - 18, '#c8ccd4'); }
    // neck, ruff, head
    R(c, cx - 2, hy + 6, 4, 3, sk2);
    if (st.ruff) { E(c, cx, shY - 1, 8, 3, '#f4f0e8'); for (let k = -6; k <= 6; k += 2) R(c, cx + k, shY - 1, 1, 1, '#c8c4bc'); }
    E(c, cx, hy, 6, 7, sk2); E(c, cx - 0.4, hy - 0.4, 5.6, 6.6, sk);
    const hair = st.hair || '#2c1c14';
    if (st.old) PF(c, [cx - 6, hy, cx - 5, hy - 6, cx, hy - 8, cx + 5, hy - 6, cx + 6, hy, cx + 4, hy - 4, cx - 4, hy - 4], '#c8c4c0');
    else if (st.female) { PF(c, [cx - 6, hy + 2, cx - 6, hy - 5, cx, hy - 8, cx + 6, hy - 5, cx + 6, hy + 2, cx + 3, hy - 4, cx - 3, hy - 4], hair); }
    else PF(c, [cx - 6, hy - 1, cx - 5, hy - 6, cx, hy - 8, cx + 5, hy - 6, cx + 6, hy - 1, cx + 4, hy - 4, cx - 4, hy - 4], hair);
    const cp = st.cap;
    if (cp === 'pearl') { R(c, cx - 5, hy - 9, 10, 3, st.capCol || '#1c1c24'); for (let k = 0; k < 5; k++) R(c, cx - 4 + k * 2, hy - 8, 1, 1, '#f4f0e8'); }
    if (cp === 'kalpak') { R(c, cx - 6, hy - 12, 12, 6, st.capCol || '#3c2c1c'); R(c, cx - 6, hy - 7, 12, 2, '#5c4430'); L(c, cx + 3, hy - 12, cx + 6, hy - 17, '#e8e0d0', 1); }
    if (cp === 'morion') { E(c, cx, hy - 6, 8, 4, '#a8acb4'); R(c, cx - 9, hy - 4, 18, 2, '#888c94'); L(c, cx, hy - 11, cx, hy - 7, '#c8ccd4', 2); }
    if (cp === 'feather') { const hc = st.capCol || '#7c1c1c'; PF(c, [cx - 7, hy - 5, cx - 5, hy - 10, cx + 4, hy - 11, cx + 8, hy - 6], hc); R(c, cx - 8, hy - 6, 16, 2, shadeCol(hc, 0.7)); L(c, cx + 3, hy - 10, cx + 10, hy - 18, '#f4f0e0', 2); L(c, cx + 5, hy - 11, cx + 11, hy - 16, '#f8d040', 1); }
    if (cp === 'hood') { const hc = st.capCol || '#3c3428'; PF(c, [cx - 7, hy + 7, cx - 7, hy - 5, cx, hy - 10, cx + 7, hy - 5, cx + 7, hy + 7, cx + 5, hy - 3, cx - 5, hy - 3], hc); }
    if (cp === 'fur') { R(c, cx - 6, hy - 11, 12, 5, st.capCol || '#5c3c24'); R(c, cx - 7, hy - 7, 14, 2, '#c8b89c'); }
    if (cp === 'coif') { PF(c, [cx - 7, hy + 4, cx - 7, hy - 6, cx, hy - 9, cx + 7, hy - 6, cx + 7, hy + 4, cx + 5, hy - 3, cx - 5, hy - 3], st.capCol || '#e8e4d8'); }
    if (cp === 'scarf') { PF(c, [cx - 7, hy + 6, cx - 7, hy - 5, cx, hy - 9, cx + 7, hy - 5, cx + 7, hy + 6, cx + 5, hy - 2, cx - 5, hy - 2], st.capCol || '#8c3c2c'); }
    if (st.veil) { PF(c, [cx - 7, hy + 10, cx - 7, hy - 6, cx, hy - 9, cx + 7, hy - 6, cx + 8, hy + 10, cx + 5, hy - 3, cx - 5, hy - 3], '#141418'); }
    // face
    const ey = hy;
    if (bl === 2 || ex === 'cry') { L(c, cx - 3, ey, cx - 2, ey, '#2c1c14'); L(c, cx + 2, ey, cx + 3, ey, '#2c1c14'); }
    else { R(c, cx - 3, ey - 1, 2, ex === 'shock' ? 3 : 2, C.k); R(c, cx + 2, ey - 1, 2, ex === 'shock' ? 3 : 2, C.k); }
    if (ex === 'angry') { L(c, cx - 4, ey - 3, cx - 1, ey - 2, '#2c1c14'); L(c, cx + 1, ey - 2, cx + 4, ey - 3, '#2c1c14'); }
    else if (ex === 'sad' || ex === 'cry' || ex === 'shock') { L(c, cx - 4, ey - 2, cx - 1, ey - 3, '#2c1c14'); L(c, cx + 1, ey - 3, cx + 4, ey - 2, '#2c1c14'); }
    if (ex === 'cry') { R(c, cx - 3, ey + 1, 1, 4, '#88c8f8'); R(c, cx + 2, ey + 1, 1, 4, '#88c8f8'); }
    if (st.mustache) { L(c, cx - 4, ey + 3, cx - 1, ey + 2, hair, 1); L(c, cx + 1, ey + 2, cx + 4, ey + 3, hair, 1); }
    if (st.beard) PF(c, [cx - 4, ey + 4, cx + 4, ey + 4, cx, ey + 9], hair);
    if (mo) openMouth(c, cx, ey + 4, mo);
    else if (ex === 'shock') E(c, cx, ey + 4, 1.4, 1.6, '#5c1c1c');
    else if (ex === 'smile') { L(c, cx - 2, ey + 3, cx, ey + 4, '#8c4c3c'); L(c, cx, ey + 4, cx + 2, ey + 3, '#8c4c3c'); }
    else if (st.female && st.lips) R(c, cx - 1, ey + 4, 3, 1, '#a82c34');
    else R(c, cx - 1, ey + 4, 3, 1, '#8c4c3c');
  });
}
function actor(c, st, x, y, t, name = 'idle', o = {}) { return actWith(c, a => eurFig(st, a), x, y, t, name, o, 13, 57, 50); }
function still(c, st, x, y, a = {}, o = {}) { blit(c, eurFig(st, a), x, y, 13, 57, { flip: !!o.flip, s: o.s || 1 }); }

/* ---- cast ---- */
const PIPER = { id: 'pp', gown: '#b82c2c', motley: '#e8c040', legs: '#e8c040', legs2: '#b82c2c', trim: '#2c6c3c', skin: '#e8c4a4', hair: '#5c3c20', cap: 'feather', capCol: '#2c6c3c', cape: true, capeCol: '#3c6c9c', boots: false };
const MAYOR = { id: 'my', gown: '#4c2c5c', gown2: '#341c44', trim: '#e8c878', skin: '#ecc8a8', hair: '#c8c4c0', old: true, cap: 'fur', capCol: '#5c3c24', cape: true, capeCol: '#7c1c1c', beard: true, mustache: true };
const TOWN = [
  { id: 't1', gown: '#6c5c44', trim: '#8c7c60', skin: '#e8c4a0', hair: '#4c3420', cap: 'hood', capCol: '#5c4c34', legs: '#4c4434' },
  { id: 't2', female: true, gown: '#5c6c7c', trim: '#c8c0a8', skin: '#f0d0b4', hair: '#6c4c2c', cap: 'coif' },
  { id: 't3', gown: '#7c4c2c', trim: '#a8946c', skin: '#dcb898', hair: '#2c1c14', mustache: true, legs: '#3c3428' },
  { id: 't4', female: true, gown: '#7c3c3c', trim: '#e8d8b8', skin: '#f0d0b0', hair: '#8c5c2c', cap: 'scarf', capCol: '#4c5c3c' },
  { id: 't5', gown: '#4c5c44', trim: '#8c9c7c', skin: '#e0b894', hair: '#8c8884', old: true, legs: '#3c3c34' },
];
const MONK = { id: 'mk', gown: '#3c3028', gown2: '#2c2420', trim: '#5c4c3c', skin: '#e8c8a8', hair: '#8c7c6c', cap: 'hood', capCol: '#3c3028', boots: false };
const GRANNY = { id: 'gn', female: true, gown: '#4c4440', trim: '#8c8480', skin: '#ecd0b8', hair: '#c8c4c0', cap: 'coif', capCol: '#e8e4d8', old: true };
const LOKA = { id: 'lk', gown: '#2c5c8c', motley: '#c8a040', legs: '#2c3c5c', trim: '#f4e8c8', skin: '#e4c0a0', hair: '#3c2c1c', mustache: true, cap: 'feather', capCol: '#7c2c5c', cape: true, capeCol: '#5c1c3c' };
const GRIMM1 = { id: 'g1', gown: '#2c2c3c', trim: '#a8a8b0', skin: '#ecc8a8', hair: '#5c4430', collar: true, legs: '#3c3c44' };
const GRIMM2 = { id: 'g2', gown: '#3c3428', trim: '#a8a8b0', skin: '#e8c4a4', hair: '#3c2c1c', collar: true, legs: '#2c2c34' };
const MUSIC = [
  { id: 'm1', gown: '#8c2c2c', trim: '#e8c878', skin: '#e8c4a0', hair: '#4c3420', legs: '#4c4434' },
  { id: 'm2', gown: '#2c4c7c', trim: '#e8c878', skin: '#dcb898', hair: '#2c1c14', legs: '#3c3428' },
];
const BRIDE = { id: 'br', female: true, gown: '#f0ece0', gown2: '#d8d0c0', trim: '#e8c878', skin: '#f4dcc8', hair: '#c8904c', cap: 'coif', capCol: '#f8f4ec' };
const GROOM = { id: 'gr', gown: '#2c2c34', trim: '#e8c878', skin: '#e8c4a4', hair: '#3c2c1c', collar: true, legs: '#2c2c34' };
function folk(c, t, y = 160, n = 5, x0 = 60, gap = 48, o = {}) { for (let i = 0; i < n; i++) still(c, TOWN[i % 5], x0 + i * gap, y + (i % 2) * 2, { expr: o.expr || 'normal', blink: (Math.floor(t * 0.7 + i) % 6 === 0) ? 2 : 0 }, { flip: (o.flip != null ? o.flip : i % 2 === 1) }); }

/* ---- faces (48x48) ---- */
// the piper: a long face under a green hat with a white feather, a red-and-yellow coat
function piperFace(o = {}) {
  return SPR('ppF' + (o.blink || 0) + (o.shade ? 's' : ''), 48, 48, c => {
    const sk = o.shade ? '#b89c84' : '#e8c4a4', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 38, 24, 38, 24, 48], '#b82c2c'); PF(c, [24, 38, 42, 38, 48, 48, 24, 48], '#e8c040'); PF(c, [16, 38, 24, 46, 32, 38], '#2c6c3c'); R(c, 0, 44, 6, 4, '#3c6c9c'); R(c, 42, 44, 6, 4, '#3c6c9c');
    R(c, 20, 31, 8, 8, sk2); E(c, 24, 23, 9.5, 13, sk2); E(c, 23.5, 22.5, 9, 12.5, sk);
    PF(c, [14, 26, 14, 16, 18, 13, 30, 13, 34, 16, 34, 26, 32, 18, 16, 18], '#5c3c20'); // hair at the sides
    PF(c, [10, 15, 14, 6, 26, 3, 36, 6, 40, 14], '#2c6c3c'); R(c, 8, 13, 32, 3, '#1c4c2c'); L(c, 32, 6, 44, -4, '#f4f0e0', 3); L(c, 35, 5, 45, 0, '#f8d040', 1); // hat and feather
    const ey = 22;
    if (o.blink) { L(c, 18, ey, 21, ey, '#2c1c14'); L(c, 27, ey, 30, ey, '#2c1c14'); }
    else { R(c, 18, ey - 1, 3, 3, '#1c1410'); R(c, 27, ey - 1, 3, 3, '#1c1410'); R(c, 18, ey - 1, 1, 1, '#f4f0e8'); R(c, 27, ey - 1, 1, 1, '#f4f0e8'); }
    L(c, 17, ey - 4, 21, ey - 3, '#3c2414'); L(c, 27, ey - 3, 31, ey - 4, '#3c2414');
    L(c, 24, ey + 1, 23, ey + 6, sk2); R(c, 22, ey + 6, 3, 1, sk2);
    R(c, 21, 31, 7, 1, '#8c4c3c'); R(c, 27, 30, 1, 1, '#8c4c3c'); // a faint, closed smile
  });
}
const FACE = { piper: o => piperFace(o) };
const PORTRAITS = { piper: p => withMouth('pmpp', piperFace({ blink: p.blink }), p, 24, 31) };
function closeFace(c, t, face, o = {}) { return closeUp(c, t, face, Object.assign({ bg: ['#0c0a14', '#3c2c3c'], glow: '#f8d890' }, o)); }

/* ---- props ---- */
function rat(c, x, y, t, i = 0, s = 1) { const b = Math.sin(t * 14 + i) > 0 ? 1 : 0; c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, -3, 5, 3, '#6c6468'); E(c, 5, -4, 3, 2.4, '#7c7478'); E(c, 4, -6, 1.4, 1.4, '#a89ca0'); P(c, 7, -5, '#1c1418'); L(c, -5, -2, -10, -1 - b, '#a89098'); R(c, -3, -1, 1, 1 + b, '#4c4448'); R(c, 2, -1, 1, 2 - b, '#4c4448'); c.restore(); }
function rats(c, t, n, x0, x1, y, o = {}) { for (let i = 0; i < n; i++) { const p = (hash(i * 3.1) + (o.run ? t * 0.25 * (0.7 + hash(i)) : 0)) % 1; const x = lerp(x0, x1, p), yy = y + (hash(i * 7.7) * 10 | 0); rat(c, x, yy, t, i, o.s || 1); } }
function coins(c, x, y, n = 100, t = 0) { for (let i = 0; i < 9; i++) { const xx = x + (i % 3) * 9 - 9, yy = y - Math.floor(i / 3) * 4; E(c, xx, yy, 5, 2, '#c8982c'); E(c, xx, yy - 1, 5, 2, '#f8d050'); } glow(c, x, y - 4, 20, 10, '#f8d050', 0.25 + 0.08 * Math.sin(t * 3)); }
function note(c, x, y, col = '#f8e8b0', s = 1) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 0, 2.6, 2, col); L(c, 2, 0, 2, -9, col, 1); L(c, 2, -9, 5, -7, col, 1); c.restore(); }
function notes(c, t, x, y, n = 5, o = {}) { for (let i = 0; i < n; i++) { const p = (t * 0.4 + i / n) % 1; c.save(); c.globalAlpha = (o.a || 1) * Math.sin(p * Math.PI); note(c, x + p * (o.dx || 60) + Math.sin(t * 2 + i) * 4, y - p * (o.dy || 30) + Math.sin(t * 3 + i) * 3, o.col || '#f8e8b0'); c.restore(); } }
// a small light for each child who followed — the children themselves are never drawn
function lights(c, t, n, x0, y0, dx, o = {}) { for (let i = 0; i < n; i++) { const x = x0 + i * dx + Math.sin(t * 2 + i) * 1.5, y = y0 + (i % 3) * 3 + Math.sin(t * 3 + i * 1.7) * 1.5; const a = (o.a == null ? 1 : o.a) * (0.7 + 0.3 * Math.sin(t * 4 + i)); c.save(); c.globalAlpha = a; glow(c, x, y, 7, 7, '#f8f0c8', 0.35); E(c, x, y, 1.6, 1.6, '#fffaf0'); c.restore(); } }
function book(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -26, -16, 52, 34, o.cover || '#5c2c1c'); R(c, -24, -14, 23, 30, '#efe4c8'); R(c, 1, -14, 23, 30, '#e8dcc0'); L(c, 0, -14, 0, 16, '#8c7c5c'); for (let k = 0; k < 6; k++) { R(c, -21, -9 + k * 4, 17, 1, '#8c7c60'); R(c, 4, -9 + k * 4, 17, 1, '#8c7c60'); } if (o.rat === false) { } if (o.mark) { R(c, 4, -12, 17, 7, '#c83c2c'); } if (o.cap) { R(c, -21, -12, 5, 5, '#c83c2c'); } c.restore(); }
function candle(c, x, y, t) { R(c, x - 2, y - 10, 4, 10, '#f4f0e0'); E(c, x, y - 12 + Math.sin(t * 9) * 0.4, 1.6, 2.6, '#f8c040'); glow(c, x, y - 12, 26, 22, '#f8a850', 0.2 + 0.04 * Math.sin(t * 7)); }
function flute(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.3); R(c, -30, -2, 60, 5, '#c8a050'); R(c, -30, -2, 60, 1, '#e8c878'); for (let k = -16; k <= 20; k += 7) E(c, k, 0.5, 1.4, 1.2, '#3c2414'); R(c, -30, -2, 4, 5, '#8c6c34'); c.restore(); }
function cartouche(c, x, y, w, lines, o = {}) { R(c, x - 4, y - 4, w + 8, lines.length * 20 + 12, '#2c2418'); R(c, x - 2, y - 2, w + 4, lines.length * 20 + 8, o.bg || '#efe4c8'); lines.forEach((s, i) => TX(c, s, x + 4, y + 2 + i * 20, o.col || '#3c2c1c', 16, null)); }

/* ---- places ---- */
function sky(c, t, o = {}) { if (o.night) { VG(c, 0, 0, W, 170, ['#080a1c', '#1c2040']); for (let i = 0; i < 40; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); P(c, hash(i) * W, hash(i + 3) * 90, tw > 0.6 ? '#f4f0e0' : '#8c8ca8'); } E(c, 262, 34, 10, 10, '#f4f0d8'); E(c, 266, 31, 9, 9, '#1c2040'); } else if (o.dusk) VG(c, 0, 0, W, 170, ['#2c2c5c', '#c8705c']); else VG(c, 0, 0, W, 170, ['#7cacd8', '#d8e8f0']); }
function house(c, x, w, h, col, o = {}) { const y = 160 - h, dk = o.night; R(c, x, y, w, h, dk ? shadeCol(col, 0.45) : col); PF(c, [x - 3, y, x + w / 2, y - w * 0.6, x + w + 3, y], dk ? '#2c1c1c' : '#8c3c2c'); const beam = dk ? '#1c1410' : '#4c3020'; R(c, x, y, w, 2, beam); R(c, x, y + h / 2, w, 2, beam); R(c, x, y, 2, h, beam); R(c, x + w - 2, y, 2, h, beam); L(c, x, y, x + w / 2, y + h / 2, beam); L(c, x + w, y, x + w / 2, y + h / 2, beam); for (let k = 0; k < 2; k++) { const wx = x + 5 + k * (w - 16), wy = y + 6; R(c, wx, wy, 6, 7, dk ? (o.lit && hash(x + k) > 0.4 ? '#f8d080' : '#141420') : '#384c5c'); } R(c, x + w / 2 - 4, 160 - 12, 8, 12, beam); }
function town(c, t, o = {}) {
  sky(c, t, o); const night = !!o.night;
  PF(c, [140, 160, 146, 70, 152, 40, 158, 70, 164, 160], night ? '#20202c' : '#8c8c98'); R(c, 146, 70, 12, 90, night ? '#24242e' : '#a8a8b0'); E(c, 152, 90, 3, 4, night ? '#f8d080' : '#384c5c'); // church spire
  const cols = ['#d8c8a0', '#c8b088', '#e0d4b8', '#c8a888', '#d8c0a0', '#c0b090'];
  [[0, 44, 62], [46, 40, 74], [88, 48, 58], [176, 44, 70], [222, 50, 60], [274, 46, 68]].forEach(([x, w, h], i) => house(c, x, w, h, cols[i], { night, lit: o.lit }));
  R(c, 0, 160, W, 80, night ? '#24222a' : '#8c8478'); for (let y = 162; y < 240; y += 6) for (let x = (y / 6 & 1) * 6; x < W; x += 12) R(c, x, y, 10, 4, night ? '#2c2a32' : '#9c9488');
  if (o.well) { E(c, 160, 160, 16, 4, night ? '#34343c' : '#a8a098'); R(c, 146, 146, 28, 14, night ? '#3c3c44' : '#b8b0a4'); L(c, 148, 146, 148, 126, '#4c3424', 2); L(c, 172, 146, 172, 126, '#4c3424', 2); R(c, 144, 124, 32, 3, '#5c3c24'); }
}
function river(c, t, o = {}) {
  sky(c, t, o); const night = !!o.night;
  for (let i = 0; i < 6; i++) house(c, 150 + i * 28, 26, 30 + (i % 3) * 8, '#c8b89c', { night }); R(c, 140, 120, 180, 40, night ? '#1c2420' : '#5c7c4c');
  R(c, 0, 110, 150, 50, night ? '#1c2420' : '#6c8c5c');
  PF(c, [0, 150, 320, 124, 320, 176, 0, 200], night ? '#1c2c44' : '#4c7cac'); for (let i = 0; i < 16; i++) { const x = (hash(i) * 340 + t * 12) % 340 - 10, y = 150 + hash(i + 5) * 40; R(c, x, y, 10, 1, night ? '#3c5c7c' : '#a8c8e8'); }
  PF(c, [0, 200, 320, 176, 320, 240, 0, 240], night ? '#2c2a24' : '#8c7c5c');
}
function hills(c, t, o = {}) {
  sky(c, t, o); const night = !!o.night;
  PF(c, [0, 160, 40, 92, 120, 70, 200, 88, 260, 64, 320, 96, 320, 160], night ? '#1c2420' : '#5c7c4c'); PF(c, [0, 160, 60, 118, 150, 104, 240, 120, 320, 110, 320, 160], night ? '#24302a' : '#6c8c5c');
  if (o.cave !== false) { E(c, o.cx || 210, 132, 20, 18, night ? '#080808' : '#1c1c1c'); R(c, (o.cx || 210) - 20, 132, 40, 18, night ? '#080808' : '#1c1c1c'); if (o.sealed) { const cx = o.cx || 210; [[-12, 140, 9], [4, 138, 11], [-4, 124, 9], [12, 126, 7], [-16, 128, 6]].forEach(([dx, y, r]) => { E(c, cx + dx, y, r, r * 0.8, night ? '#3c3c40' : '#8c8c88'); E(c, cx + dx - 2, y - 2, r * 0.5, r * 0.4, night ? '#4c4c52' : '#a8a8a4'); }); } }
  R(c, 0, 160, W, 80, night ? '#1c1c18' : '#6c5c44');
}
function church(c, t, o = {}) {
  VG(c, 0, 0, W, 170, ['#141018', '#2c2430']); for (let x = 0; x < W; x += 40) { R(c, x, 0, 4, 170, '#1c1820'); } R(c, 0, 160, W, 80, '#2c2428'); for (let y = 164; y < 240; y += 8) L(c, 0, y, W, y, '#24202a');
  stainedGlass(c, t, o.gx || 160, 18, 84, 136, o);
}
// the window (restored after 1660): the piper in bright colours and the children as a row of plain white panes — no faces, no figures
function stainedGlass(c, t, cx, y, w, h, o = {}) {
  const x = cx - w / 2; R(c, x - 4, y - 4, w + 8, h + 8, '#3c3438'); E(c, cx, y, w / 2 + 4, 30, '#3c3438');
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.ellipse(cx, y, w / 2, 26, 0, Math.PI, 0); c.clip();
  const pal = ['#2c4c8c', '#1c6c5c', '#7c2c4c', '#2c3c7c']; for (let i = 0; i < 40; i++) { const px = x + (i % 5) * (w / 5), py = y - 26 + Math.floor(i / 5) * 22; R(c, px, py, w / 5 - 1, 21, pal[(i * 7) % 4]); }
  if (!o.empty) { const pX = x + 18, pY = y + 92; PF(c, [pX - 8, pY, pX + 8, pY, pX + 10, pY + 36, pX - 10, pY + 36], '#b82c2c'); PF(c, [pX, pY, pX + 8, pY, pX + 10, pY + 36, pX, pY + 36], '#e8c040'); E(c, pX, pY - 8, 6, 7, '#f0d8b8'); PF(c, [pX - 8, pY - 12, pX + 6, pY - 18, pX + 9, pY - 11], '#2c8c3c'); L(c, pX + 4, pY - 2, pX + 18, pY + 4, '#f8d050', 2);
    for (let i = 0; i < 5; i++) { const kx = x + 38 + i * 9, ky = y + 110 + (i % 2) * 2; PF(c, [kx - 3, ky, kx + 3, ky, kx + 4, ky + 18, kx - 4, ky + 18], '#f4f0e8'); E(c, kx, ky - 3, 3, 3, '#f4f0e8'); } }
  const shine = 0.15 + 0.08 * Math.sin(t * 1.3); c.globalAlpha = shine; R(c, x, y - 30, w, h + 30, '#fff8e0'); c.restore();
  for (let k = 1; k < 5; k++) L(c, x + k * w / 5, y - 24, x + k * w / 5, y + h, '#1c1418'); for (let k = 0; k < 7; k++) L(c, x, y + k * 22 - 4, x + w, y + k * 22 - 4, '#1c1418');
  glow(c, cx, y + h / 2, w, h, '#f8e0b0', 0.08);
}
function scriptorium(c, t, o = {}) { bgF(c, '#1c1814', t); for (let y = 0; y < 160; y += 14) for (let x = (y / 14 & 1) * 14; x < W; x += 28) R(c, x, y, 26, 12, '#24201a'); E(c, 250, 50, 18, 26, '#0c0c14'); R(c, 232, 50, 36, 26, '#0c0c14'); R(c, 0, 160, W, 80, '#2c2218'); R(c, 60, 140, 200, 8, '#5c3c24'); R(c, 70, 148, 6, 12, '#4c3020'); R(c, 244, 148, 6, 12, '#4c3020'); candle(c, 230, 140, t); }
function lane(c, t, o = {}) {
  sky(c, t, o); const night = !!o.night;
  house(c, -6, 70, 110, '#d0c0a0', { night }); house(c, 256, 70, 110, '#c8b494', { night });
  PF(c, [64, 160, 110, 70, 210, 70, 256, 160], night ? '#1c1c24' : '#a8a098'); for (let y = 76; y < 160; y += 8) { const k = (y - 70) / 90; L(c, 110 - k * 46, y, 210 + k * 46, y, night ? '#24242c' : '#9c948c'); }
  [[110, 52], [176, 48]].forEach(([x, w]) => house(c, x, w, 40, '#d8c8a8', { night }));
  R(c, 0, 160, W, 80, night ? '#24222a' : '#8c8478');
  R(c, 60, 92, 44, 18, '#efe4c8'); R(c, 60, 92, 44, 2, '#5c3c24'); for (let k = 0; k < 2; k++) R(c, 64, 98 + k * 5, 36, 1, '#5c4c3c'); L(c, 64, 110, 64, 160, '#4c3424', 2);
}
function mapEast(c, t, o = {}) {
  bgF(c, '#0c1420', t); PF(c, [0, 40, 60, 30, 110, 44, 160, 30, 230, 40, 320, 34, 320, 170, 0, 170], '#3c5c3c'); PF(c, [120, 30, 180, 20, 260, 26, 320, 20, 320, 60, 280, 58, 230, 64, 190, 56, 150, 60], '#1c3c5c'); // the Baltic
  const pts = { ham: [60, 124], pri: [168, 110], uck: [214, 100], pom: [270, 82] }, k = o.k == null ? 1 : o.k;
  const P2 = (a, b, q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
  [['pri', 0], ['uck', 0.15], ['pom', 0.3]].forEach(([id, d]) => { const q = Math.max(0, Math.min(1, (k - d) / 0.7)); if (q > 0) { const e = P2(pts.ham, pts[id], q); L(c, pts.ham[0], pts.ham[1], e[0], e[1], '#f8d050', 2); } });
  E(c, pts.ham[0], pts.ham[1], 5, 5, '#f8f0d0'); E(c, pts.ham[0], pts.ham[1], 2.5, 2.5, '#c83c2c');
  if (o.labels !== false) { TX(c, 'ハーメルン', 44, 98, '#f8f0d0', 16, null); if (k > 0.7) { TX(c, 'ベルリンの北', 130, 116, '#f8e060', 16, null); TX(c, 'ポーランド', 230, 96, '#f8e060', 16, null); } }
  for (const id of ['pri', 'uck', 'pom']) if (k > 0.8) E(c, pts[id][0], pts[id][1], 3, 3, '#f8e060');
}
function gate(c, t, o = {}) { sky(c, t, o); R(c, 0, 110, W, 50, '#4c5c44'); R(c, 60, 50, 200, 110, '#8c8478'); for (let y = 54; y < 160; y += 10) for (let x = 62 + (y / 10 & 1) * 10; x < 258; x += 20) R(c, x, y, 18, 8, '#9c948a'); E(c, 160, 118, 34, 30, '#1c1c24'); R(c, 126, 118, 68, 42, '#1c1c24'); R(c, 110, 60, 100, 30, '#c8c0a8'); for (let k = 0; k < 3; k++) R(c, 118, 66 + k * 8, 84, 2, '#6c6454'); R(c, 0, 160, W, 80, '#7c7468'); }
function study(c, t, o = {}) { bgF(c, '#241c18', t); for (let s = 0; s < 3; s++) { R(c, 20, 30 + s * 40, 120, 4, '#5c3c24'); for (let b = 0; b < 14; b++) R(c, 24 + b * 8, 10 + s * 40 + (b % 3), 6, 20 - (b % 3), ['#7c2c2c', '#2c4c6c', '#5c5c2c', '#4c2c4c'][(b + s) % 4]); } R(c, 0, 160, W, 80, '#3c2c20'); R(c, 170, 130, 130, 8, '#5c3c24'); R(c, 180, 138, 6, 22, '#4c3020'); R(c, 284, 138, 6, 22, '#4c3020'); candle(c, 280, 130, t); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
const PROF = { id: 'prof', top: 'jacket', coat: '#4c4c5c', shirt: '#e8e4d8', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e4c4a4', hair: '#8c8c8c', hairStyle: 'side', glasses: true };
function monitor(c, t, x, y, o = {}) { R(c, x - 50, y - 36, 100, 66, '#2c2c34'); R(c, x - 46, y - 32, 92, 56, '#e8ecf0'); R(c, x - 46, y - 32, 92, 9, '#2c5c8c'); for (let k = 0; k < 4; k++) R(c, x - 40, y - 16 + k * 8, 60 - (k % 2) * 16, 3, '#8c949c'); R(c, x + 24, y - 18, 16, 24, '#c8a050'); R(c, x - 6, y + 30, 12, 8, '#2c2c34'); R(c, x - 20, y + 38, 40, 3, '#2c2c34'); }
function picBooks(c, t, x, y) { const cols = ['#e86c5c', '#5cacd8', '#f8c850', '#7cc87c']; for (let i = 0; i < 4; i++) { const bx = x + i * 34 - 50; R(c, bx, y - 44, 30, 44, cols[i]); R(c, bx + 4, y - 38, 22, 18, '#f8f4ec'); E(c, bx + 15, y - 29, 5, 6, '#b82c2c'); L(c, bx + 18, y - 30, bx + 26, y - 26, '#c8a050', 1); R(c, bx + 4, y - 14, 22, 3, '#f8f4ec'); } }
function banners(c, t, o = {}) { sky(c, t, { dusk: true }); PF(c, [0, 160, 80, 120, 200, 130, 320, 110, 320, 160], '#3c4c34'); R(c, 0, 160, W, 80, '#4c4030'); for (let i = 0; i < 5; i++) { const x = 40 + i * 60, y = 120 + (i % 2) * 6; L(c, x, y, x, y - 50, '#4c3424', 2); const w = Math.sin(t * 2 + i) * 2; PF(c, [x, y - 50, x + 22, y - 46 + w, x, y - 38], i % 2 ? '#8c2c2c' : '#2c4c7c'); } }
