/* ================= 記録 #034 バートリ・エルジェーベト: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub, dur = 5) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)) * (1 - sg(t, t0 + dur, t0 + dur + 0.4)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } } // slides away after dur s so it never sits on the plates
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 1, 1, c2); return cv; }), 0, 0); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;

/* ---- period figure (Hungary, about 1600): 26x58, feet anchor (13,57), facing right (flip for left)
   st: { id, female, gown, gown2, trim, skin, hair, ruff, pearls, veil (black widow veil), cap: 'pearl'|'kalpak'|'morion'|'coif'|'scarf'|null, capCol,
         mustache, beard, cape, capeCol, boots, halberd, collar (pastor), old }
   a (from act()): { f, arm: null|'up'|'point'|'reach'|'hold'|'wave'|'torch'|'trowel', expr, blink, pose: 'stand'|'sit'|'kneel' } ---- */
function eurFig(st, a = {}) {
  const f = a.f == null ? -1 : a.f, arm = a.arm || null, ex = a.expr || 'normal', bl = a.blink || 0, pose = a.pose || 'stand';
  const mo = talkOf(st);
  return SPR('eu' + st.id + f + arm + ex + bl + pose + 'm' + mo, 30, 60, c => {
    const sk = st.skin || '#f0d0b4', sk2 = shadeCol(sk, 0.78), g = st.gown || '#2c2430', g2 = st.gown2 || shadeCol(g, 0.72), tr = st.trim || '#c8a85c';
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
        R(c, cx - 4 + sw, waY + 2, 4, 18, st.legs || '#3c3428'); R(c, cx + 1 - sw, waY + 2, 4, 18, st.legs || '#3c3428');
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
const ERZ = { id: 'ez', female: true, gown: '#24202c', gown2: '#18141e', trim: '#c8a85c', skin: '#f4e0d0', hair: '#3c2418', ruff: true, pearls: true, cap: 'pearl', lips: true };
const ERZ_W = Object.assign({}, ERZ, { id: 'ezw', veil: true, cap: null, pearls: false, trim: '#3c3c44' }); // widow, 1604
const ERZ_OLD = Object.assign({}, ERZ, { id: 'ezo', ruff: false, pearls: false, cap: null, gown: '#2c2830', hair: '#6c6460' }); // walled in
const ERZ_KID = { id: 'ezk', female: true, gown: '#5c2c3c', trim: '#e8c878', skin: '#f4e0d0', hair: '#3c2418' };
const FER = { id: 'fe', gown: '#5c1c1c', gown2: '#3c1414', trim: '#e8c878', skin: '#e8c4a4', hair: '#2c1c10', mustache: true, cap: 'kalpak', capCol: '#2c2018', cape: true, capeCol: '#2c2c3c', legs: '#c8b48c' };
const THU = { id: 'th', gown: '#2c3c5c', gown2: '#1c2840', trim: '#e8c878', skin: '#e8c4a4', hair: '#5c4c3c', mustache: true, beard: true, cap: 'kalpak', capCol: '#5c3c1c', cape: true, capeCol: '#7c1c1c' };
const SOL = { id: 'so', gown: '#5c5444', gown2: '#443c30', trim: '#888c94', skin: '#e0b894', hair: '#3c2c1c', mustache: true, cap: 'morion', halberd: true, legs: '#4c4434' };
const SOL2 = Object.assign({}, SOL, { id: 'so2', halberd: false, gown: '#4c4c44', mustache: false });
const PAS = { id: 'pa', gown: '#141418', gown2: '#0c0c10', trim: '#2c2c34', skin: '#e8c8a8', hair: '#c8c4c0', collar: true, old: true, boots: false };
const OFF = { id: 'of', gown: '#3c3448', gown2: '#2c2438', trim: '#a8a8b0', skin: '#e8c4a4', hair: '#4c3c2c', mustache: true, cap: 'kalpak', capCol: '#1c1c24' };
const MAID = { id: 'md', female: true, gown: '#5c5040', trim: '#8c7c60', skin: '#ecc8a8', hair: '#4c3020', cap: 'coif' };
const GIRL = { id: 'gl', female: true, gown: '#7c6c54', trim: '#a8946c', skin: '#f0d0b0', hair: '#5c3c20', cap: 'scarf', capCol: '#8c3c2c', spk: 'musume' };
const GIRL2 = Object.assign({}, GIRL, { id: 'gl2', capCol: '#3c5c7c', gown: '#5c6c7c', spk: null });
const NOBGIRL = { id: 'ng', female: true, gown: '#4c6c8c', trim: '#e8e0c8', skin: '#f4dcc8', hair: '#c8a060', ruff: true };
const MASON = { id: 'ms', gown: '#8c8070', gown2: '#6c6050', trim: '#6c6050', skin: '#e0b894', hair: '#5c4430', cap: 'coif', capCol: '#c8c0b0' };
const HEISHI = Object.assign({}, SOL, { id: 'hs', spk: 'heishi', halberd: false });

/* ---- faces (48x48) ---- */
function erzFace(o = {}) {
  return SPR('ezF' + (o.blink || 0) + (o.cold ? 'c' : ''), 48, 48, c => {
    const sk = '#f4e4d8', sk2 = '#d4bcac';
    R(c, 0, 0, 48, 48, '#1c1418');
    PF(c, [2, 48, 8, 40, 40, 40, 46, 48], '#24202c'); R(c, 23, 40, 2, 8, '#c8a85c'); for (let k = 0; k < 6; k++) R(c, 14 + k * 4, 43 + (k % 2), 2, 2, '#f4f0e8');
    E(c, 24, 37, 16, 5, '#f4f0e8'); for (let k = -14; k <= 14; k += 3) R(c, 24 + k, 36 + (Math.abs(k) % 2), 1, 2, '#c8c4bc'); // ruff
    E(c, 24, 21, 12, 14, '#3c2418'); // hair
    E(c, 24, 23, 10, 12, sk2); E(c, 23.5, 22.5, 9.5, 11.5, sk);
    PF(c, [14, 22, 15, 12, 24, 9, 33, 12, 34, 22, 31, 14, 24, 13, 17, 14], '#3c2418'); // parted hair
    R(c, 15, 9, 18, 3, '#1c1c24'); for (let k = 0; k < 8; k++) R(c, 16 + k * 2, 10, 1, 1, '#f4f0e8'); // pearl cap
    const ey = 22;
    if (o.blink) { L(c, 18, ey, 21, ey, '#2c1c14'); L(c, 27, ey, 30, ey, '#2c1c14'); }
    else { R(c, 18, ey - 1, 3, 3, '#1c1014'); R(c, 27, ey - 1, 3, 3, '#1c1014'); R(c, 19, ey - 1, 1, 1, '#e8e8f0'); R(c, 28, ey - 1, 1, 1, '#e8e8f0'); }
    if (o.cold) { L(c, 16, ey - 5, 21, ey - 3, '#2c1810'); L(c, 27, ey - 3, 32, ey - 5, '#2c1810'); if (!o.blink) { R(c, 18, ey - 1, 3, 1, '#5c4038'); R(c, 27, ey - 1, 3, 1, '#5c4038'); } } // stern brows, heavy lids
    else { L(c, 17, ey - 3, 21, ey - 4, '#3c2418'); L(c, 27, ey - 4, 31, ey - 3, '#3c2418'); } // thin brows
    R(c, 23, 25, 2, 3, sk2);
    if (o.cold) { R(c, 20, 30, 7, 1, '#7c1c24'); R(c, 26, 29, 2, 1, '#7c1c24'); } // a thin, one-sided smile
    else { R(c, 21, 30, 6, 1, '#a82c34'); R(c, 22, 31, 4, 1, '#8c1c24'); }
  });
}
function soldierFace(o = {}) {
  return SPR('soF' + (o.blink || 0) + (o.shock ? 's' : ''), 48, 48, c => {
    const sk = '#e8c4a0', sk2 = '#c49c7c';
    R(c, 0, 0, 48, 48, '#1c1c24');
    PF(c, [2, 48, 8, 39, 40, 39, 46, 48], '#5c5444'); R(c, 18, 38, 12, 4, '#888c94');
    R(c, 20, 32, 8, 7, sk2); E(c, 24, 24, 11, 13, sk2); E(c, 23.5, 23.5, 10.5, 12.5, sk);
    E(c, 24, 12, 15, 7, '#a8acb4'); R(c, 6, 15, 36, 3, '#888c94'); L(c, 24, 3, 24, 8, '#c8ccd4', 3); // morion helmet
    const ey = 23;
    if (o.blink) { L(c, 18, ey, 21, ey, '#2c1c14'); L(c, 27, ey, 30, ey, '#2c1c14'); }
    else { R(c, 18, ey - 1, 3, o.shock ? 4 : 3, '#1c1410'); R(c, 27, ey - 1, 3, o.shock ? 4 : 3, '#1c1410'); }
    L(c, 17, ey - 4, 21, ey - 5, '#3c2c1c', 2); L(c, 27, ey - 5, 31, ey - 4, '#3c2c1c', 2);
    R(c, 23, 26, 2, 3, sk2);
    L(c, 17, 31, 23, 29, '#3c2c1c', 2); L(c, 25, 29, 31, 31, '#3c2c1c', 2); // moustache
    R(c, 22, 32, 4, 1, '#7c3c2c');
  });
}
function girlFace(o = {}) {
  return SPR('glF' + (o.blink || 0), 48, 48, c => {
    const sk = '#f0d0b0', sk2 = '#ccaa8c';
    R(c, 0, 0, 48, 48, '#141418');
    PF(c, [2, 48, 8, 39, 40, 39, 46, 48], '#7c6c54');
    R(c, 20, 32, 8, 7, sk2); E(c, 24, 24, 11, 13, sk2); E(c, 23.5, 23.5, 10.5, 12.5, sk);
    PF(c, [10, 40, 10, 18, 24, 6, 38, 18, 38, 40, 34, 20, 24, 14, 14, 20], '#8c3c2c'); // head scarf
    const ey = 24;
    if (o.blink) { L(c, 18, ey, 21, ey, '#2c1c14'); L(c, 27, ey, 30, ey, '#2c1c14'); }
    else { R(c, 18, ey - 1, 3, 4, '#1c1410'); R(c, 27, ey - 1, 3, 4, '#1c1410'); R(c, 19, ey - 1, 1, 1, '#ffffff'); R(c, 28, ey - 1, 1, 1, '#ffffff'); }
    L(c, 17, ey - 3, 21, ey - 5, '#5c3c20'); L(c, 27, ey - 5, 31, ey - 3, '#5c3c20');
    R(c, 23, 28, 2, 2, sk2); E(c, 24, 32, 2, 1.5, '#7c3c34');
    R(c, 14, 29, 1, 2, '#c8e0f8'); // a tear
  });
}
const PORTRAITS = { heishi: p => withMouth('pmhs', soldierFace({ blink: p.blink }), p, 24, 32), musume: p => withMouth('pmgl', girlFace({ blink: p.blink }), p, 24, 32) };

/* ---- places ---- */
// Čachtice castle on its hill: o.night, o.dusk, o.ruin, o.lit (windows), o.gallows (on the roof), o.x
function castle(c, t, o = {}) {
  const x = o.x == null ? 160 : o.x, base = o.y || 132, col = o.night ? '#2c2c38' : o.dusk ? '#5c4c54' : '#8c8478', dk = shadeCol(col, 0.75);
  PF(c, [x - 120, base + 20, x - 60, base - 30, x - 20, base - 44, x + 40, base - 40, x + 90, base - 20, x + 130, base + 20], o.night ? '#1c2420' : o.dusk ? '#3c3c30' : '#5c6c44'); // hill
  if (o.ruin) {
    R(c, x - 50, base - 92, 22, 52, col); R(c, x - 50, base - 96, 6, 4, col); R(c, x - 38, base - 96, 6, 4, col);
    PF(c, [x - 28, base - 40, x - 28, base - 70, x - 10, base - 62, x + 4, base - 74, x + 20, base - 56, x + 36, base - 64, x + 40, base - 40], col);
    R(c, x - 44, base - 80, 4, 6, '#1c1c24'); R(c, x + 10, base - 56, 4, 6, '#1c1c24');
    return;
  }
  R(c, x - 60, base - 70, 110, 32, col); R(c, x - 60, base - 70, 110, 3, dk); for (let k = 0; k < 11; k++) R(c, x - 60 + k * 10, base - 74, 6, 4, col); // walls
  R(c, x - 70, base - 104, 26, 66, col); PF(c, [x - 74, base - 104, x - 57, base - 124, x - 40, base - 104], o.night ? '#3c2c2c' : '#6c3c2c'); // tower
  R(c, x + 30, base - 94, 30, 56, col); for (let k = 0; k < 4; k++) R(c, x + 30 + k * 8, base - 98, 5, 4, col);
  const win = (wx, wy) => { R(c, wx, wy, 4, 7, o.lit ? '#f8d888' : '#1c1c24'); if (o.lit) glow(c, wx + 2, wy + 3, 6, 6, '#f8c860', 0.3 + 0.1 * Math.sin(t * 3 + wx)); };
  win(x - 61, base - 94); win(x - 51, base - 94); win(x - 61, base - 76); win(x + 40, base - 82); win(x - 30, base - 60); win(x - 10, base - 60); win(x + 10, base - 60);
  if (o.walled) { R(c, x + 50, base - 84, 5, 8, '#9c9488'); }
  if (o.gallows) { L(c, x + 34, base - 98, x + 34, base - 118, '#9c9ca8', 3); L(c, x + 32, base - 118, x + 50, base - 118, '#9c9ca8', 3); L(c, x + 47, base - 118, x + 47, base - 108, '#b8b8c0', 1); L(c, x + 34, base - 106, x + 40, base - 118, '#9c9ca8', 1); }
  if (o.flag) { L(c, x - 57, base - 124, x - 57, base - 136, '#2c2c2c'); PF(c, [x - 57, base - 136, x - 45 + Math.sin(t * 4) * 2, base - 133, x - 57, base - 130], '#a82c2c'); }
}
function hallBg(c, t, o = {}) {
  const wall = o.wall || '#4c4038', dk = shadeCol(wall, 0.8);
  R(c, 0, 0, W, 150, wall); for (let y = 8; y < 150; y += 14) for (let x = (y / 14 & 1) * 14; x < W; x += 28) R(c, x, y, 26, 12, dk);
  R(c, 0, 150, W, 90, o.floor || '#2c241c'); for (let x = 0; x < W; x += 32) R(c, x, 150, 1, 90, '#241c14');
  if (o.arch !== false) { R(c, 130, 30, 60, 120, '#1c1814'); E(c, 160, 30, 30, 22, '#1c1814'); }
  if (o.torches !== false) for (const tx of [60, 260]) { R(c, tx - 2, 70, 4, 12, '#3c2c1c'); E(c, tx, 66, 4, 6, '#f8a830'); E(c, tx, 66, 2, 3, '#f8f0a0'); glow(c, tx, 70, 40, 40, '#f8a050', 0.18 + 0.05 * Math.sin(t * 9 + tx)); }
  if (o.banner) { R(c, o.banner - 14, 24, 28, 50, '#7c1c1c'); PF(c, [o.banner - 14, 74, o.banner, 66, o.banner + 14, 74], '#7c1c1c'); E(c, o.banner, 46, 8, 8, '#c8a85c'); }
}
// the walled room seen from inside: o.light (0..1 from the hatch), o.marks (tally count)
function walledRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#100c10'); for (let y = 10; y < 150; y += 12) for (let x = (y / 12 & 1) * 12; x < W; x += 24) R(c, x, y, 22, 10, '#16121a');
  R(c, 40, 34, 36, 50, '#3c3834'); for (let k = 0; k < 9; k++) R(c, 42 + (k % 3) * 11, 36 + Math.floor(k / 3) * 15, 9, 13, '#48443e'); // the plastered window
  R(c, 220, 44, 56, 106, '#3c3834'); for (let k = 0; k < 6; k++) R(c, 222, 48 + k * 17, 52, 15, '#48443e'); // the plastered door
  R(c, 236, 92, 22, 14, o.light ? '#c8a870' : '#0c0a0c'); R(c, 236, 92, 22, 2, '#5c5448'); // the hatch
  if (o.light) { c.save(); c.globalAlpha = 0.22 * o.light; PF(c, [236, 92, 258, 92, 200, 160, 120, 160], '#f8e0a0'); c.restore(); }
  R(c, 0, 150, W, 90, '#141014');
  if (o.marks) for (let k = 0; k < o.marks; k++) { const g = Math.floor(k / 5), i = k % 5, mx = 96 + g * 12, my = 50 + Math.floor(g / 9) * 22; if (i < 4) L(c, mx + i * 2 - (g % 9) * 0, my, mx + i * 2, my + 10, '#6c645c'); else L(c, mx - 1, my + 8, mx + 8, my + 2, '#6c645c'); }
}
// the outside of the walled door, with the hatch: o.open 0..1
function hatchWall(c, t, o = {}) {
  hallBg(c, t, { arch: false, torches: false, wall: '#3c3430' });
  R(c, 110, 30, 100, 120, '#8c8478'); for (let y = 34; y < 150; y += 10) L(c, 112, y, 208, y, '#7c7468'); // plaster
  R(c, 145, 84, 30, 20, '#1c1814'); const op = o.open || 0; R(c, 145, 84 - op * 18, 30, 20, '#5c4430'); R(c, 145, 84 - op * 18, 30, 2, '#7c5c40'); // hatch lid slides up
  if (op > 0.5) { R(c, 147, 86, 26, 16, '#060406'); }
  glow(c, 260, 70, 50, 50, '#f8a050', 0.2 + 0.05 * Math.sin(t * 8)); R(c, 258, 70, 4, 12, '#3c2c1c'); E(c, 260, 66, 4, 6, '#f8a830');
}
// map card of the kingdom: o.dot ([x,y,name])
function mapCard(c, t, o = {}) {
  R(c, 34, 30, 252, 120, '#d8c8a0'); R(c, 34, 30, 252, 2, '#a8946c'); R(c, 34, 148, 252, 2, '#a8946c');
  PF(c, [60, 120, 70, 70, 110, 46, 170, 40, 220, 52, 260, 80, 262, 120, 200, 138, 120, 136], '#c8b488'); // Hungary
  PF(c, [200, 96, 240, 86, 270, 104, 250, 132, 214, 128], '#b8a478'); TX(c, 'トランシルヴァニア', 170, 132, '#5c4c2c', 12, null);
  L(c, 70, 98, 260, 98, '#8ca8c8', 1); TX(c, 'ハンガリー王国', 92, 76, '#3c2c1c', 12, null);
  if (o.dot) { const [dx, dy, nm] = o.dot, p = 0.5 + 0.5 * Math.sin(t * 5); E(c, dx, dy, 3 + p, 3 + p, '#c81818'); TX(c, nm, dx + 6, dy - 16, '#7c1c1c', 12, null); }
  if (o.dot2) { const [dx, dy, nm] = o.dot2; E(c, dx, dy, 3, 3, '#2c2c5c'); TX(c, nm, dx - 20, dy + 4, '#2c2c5c', 12, null); }
}
// Báthory crest: a dragon ring around three wolf teeth
function crest(c, x, y, s = 1, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  PF(c, [-16, -20, 16, -20, 16, 4, 0, 20, -16, 4], '#a82c2c'); PF(c, [-14, -18, 14, -18, 14, 3, 0, 17, -14, 3], '#c83c3c');
  for (let k = 0; k < 3; k++) PF(c, [-10, -8 + k * 7, 10, -8 + k * 7, 0, -3 + k * 7], '#f4f0e8');
  for (let a = 0; a < 20; a++) { const an = a / 20 * TAU + t * 0.4; R(c, Math.cos(an) * 22 - 1, Math.sin(an) * 24 - 1, 3, 3, '#3c8c3c'); }
  c.restore();
}
function scroll(c, x, y, w, h, lines = [], o = {}) { R(c, x, y, w, h, '#efe4c8'); R(c, x - 3, y - 3, w + 6, 5, '#c8b48c'); R(c, x - 3, y + h - 2, w + 6, 5, '#c8b48c'); lines.forEach((s, i) => TX(c, s, x + 8, y + 6 + i * 20, o.col || '#3c2c1c', o.size || 16, null)); if (o.seal) { E(c, x + w - 16, y + h - 14, 9, 9, '#a81c1c'); E(c, x + w - 16, y + h - 14, 5, 5, '#c83c3c'); } }
function deskCandle(c, x, y, t) { R(c, x - 2, y - 10, 4, 10, '#f4f0e0'); E(c, x, y - 13, 2, 3, '#f8b040'); E(c, x, y - 13, 1, 1.6, '#fff8d0'); glow(c, x, y - 12, 26, 22, '#f8c870', 0.22 + 0.04 * Math.sin(t * 11 + x)); }
// spiked round cage hanging from the ceiling (always empty)
function spikeCage(c, x, y, t) { const sw = Math.sin(t * 1.3) * 3; L(c, x, 0, x + sw, y - 26, '#5c5c64', 1); c.save(); c.translate(Math.round(x + sw), y); E(c, 0, 0, 24, 24, '#141018'); for (let k = -3; k <= 3; k++) { const bx = k * 7, hh = Math.sqrt(576 - bx * bx); R(c, bx, -hh, 2, hh * 2, '#6c6c74'); R(c, bx, -hh, 1, hh * 2, '#9c9ca4'); for (let j = -2; j <= 2; j++) { const sy = j * 8; if (Math.abs(sy) < hh - 3) PF(c, [bx + 2, sy - 1, bx + 6, sy, bx + 2, sy + 1], '#c8c8d0'); } } c.strokeStyle = '#8c8c94'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, 24, 24, 0, 0, TAU); c.stroke(); c.lineWidth = 1; c.beginPath(); c.ellipse(0, 0, 24, 7, 0, 0, TAU); c.stroke(); R(c, -3, -28, 6, 4, '#5c5c64'); c.restore(); }
// the iron maiden as a 19th-century picture (sepia frame, closed)
function ironMaiden(c, x, y, t, o = {}) { const col = o.sepia ? '#6c5434' : '#5c5c64', hi = o.sepia ? '#8c7454' : '#7c7c84'; PF(c, [x - 16, y, x - 18, y - 70, x - 10, y - 86, x + 10, y - 86, x + 18, y - 70, x + 16, y], col); L(c, x, y - 70, x, y, hi); E(c, x, y - 76, 7, 8, hi); R(c, x - 3, y - 78, 2, 2, '#1c1410'); R(c, x + 2, y - 78, 2, 2, '#1c1410'); R(c, x - 2, y - 73, 4, 1, '#1c1410'); for (let k = 0; k < 4; k++) { R(c, x - 12, y - 56 + k * 14, 3, 3, hi); R(c, x + 9, y - 56 + k * 14, 3, 3, hi); } }
function sepiaFrame(c, x, y, w, h, fn) { R(c, x - 6, y - 6, w + 12, h + 12, '#5c3c1c'); R(c, x - 3, y - 3, w + 6, h + 6, '#a8844c'); R(c, x, y, w, h, '#d8c49c'); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); fn(); for (let yy = y; yy < y + h; yy += 3) R(c, x, yy, w, 1, DA('#8c6c44', 0.15)); c.restore(); }
function bat(c, x, y, t, i = 0) { const fl = Math.sin(t * 14 + i * 2) > 0; E(c, x, y, 2.5, 2, '#0c0a0c'); if (fl) { PF(c, [x - 2, y, x - 10, y - 5, x - 7, y + 1], '#0c0a0c'); PF(c, [x + 2, y, x + 10, y - 5, x + 7, y + 1], '#0c0a0c'); } else { PF(c, [x - 2, y, x - 9, y + 4, x - 6, y + 1], '#0c0a0c'); PF(c, [x + 2, y, x + 9, y + 4, x + 6, y + 1], '#0c0a0c'); } }
function mound(c, x, y, i) { E(c, x, y, 14, 4, '#3c3428'); E(c, x, y - 1, 12, 3, '#4c4030'); L(c, x, y - 4, x, y - 16, '#5c4c3c', 2); L(c, x - 4, y - 12, x + 4, y - 12, '#5c4c3c', 2); }
function snowDots(c, t, n = 40, seed = 3) { for (let i = 0; i < n; i++) { const x = (hash(i * seed) * W + t * 6) % W, y = (hash(i * seed + 1) * 160 + t * (14 + hash(i) * 10)) % 160; R(c, x, y, 1, 1, '#d8dce8'); } }
function forest(c, t, o = {}) { R(c, 0, 0, W, 150, o.sky || '#141c24'); for (let i = 0; i < 14; i++) { const x = i * 24 + (i % 3) * 5, h = 60 + hash(i * 3) * 40; PF(c, [x - 14, 150, x, 150 - h, x + 14, 150], o.tree || '#0c140e'); } R(c, 0, 146, W, 94, o.ground || '#1c241c'); }
function torchGlow(c, x, y, t) { glow(c, x, y, 34, 30, '#f8a050', 0.25 + 0.06 * Math.sin(t * 9 + x)); }
function pyreGlow(c, x, y, t) { for (let k = 0; k < 5; k++) { const h = 10 + 6 * Math.sin(t * 8 + k); PF(c, [x - 12 + k * 6, y, x - 9 + k * 6, y - h, x - 6 + k * 6, y], k % 2 ? '#f86830' : '#f8b040'); } glow(c, x, y - 8, 40, 30, '#f86830', 0.3); }
function scales(c, x, y, t, tilt = 0) { const a = tilt + Math.sin(t * 1.5) * 0.04; L(c, x, y, x, y + 50, '#c8a85c', 2); R(c, x - 14, y + 50, 28, 4, '#a8884c'); c.save(); c.translate(x, y); c.rotate(a); L(c, -40, 0, 40, 0, '#c8a85c', 2); c.restore(); const lx = x - 40 * Math.cos(a), ly = y - 40 * Math.sin(a), rx = x + 40 * Math.cos(a), ry = y + 40 * Math.sin(a); L(c, lx, ly, lx, ly + 18, '#a8884c'); L(c, rx, ry, rx, ry + 18, '#a8884c'); E(c, lx, ly + 20, 14, 4, '#c8a85c'); E(c, rx, ry + 20, 14, 4, '#c8a85c'); }
function eagle(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 4, 6, 10, '#141414'); PF(c, [-4, -2, -22, -12, -18, 6, -6, 8], '#141414'); PF(c, [4, -2, 22, -12, 18, 6, 6, 8], '#141414'); E(c, -5, -8, 3, 3, '#141414'); E(c, 5, -8, 3, 3, '#141414'); R(c, -5, -16, 2, 3, '#c8a85c'); R(c, 3, -16, 2, 3, '#c8a85c'); c.restore(); }
