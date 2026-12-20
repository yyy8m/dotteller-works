/* ================= 文庫 #022 鼻: scenes =================
   The nose is the actor: it dips into the bowl, rides on a board, steams in a pot, is trodden flat, shrinks, and comes back.
   Every shot keeps something moving: steam, leaves, the lamp, the wind-bells, the laughing murmurs. */
const setNose = v => { window.__noseLen = v; };
// Naigu's close face: higher and a little smaller than closeUp, so the whole nose stays above the subtitle window
function ncu(c, t, face, o = {}) { window.__ncuOn = true; const bg = o.bg || ['#1c140c', '#5c3c2c']; VG(c, 0, 0, W, H, [bg[0], bg[1], bg[0]]); if (o.glow) glow(c, 160, 90, 120, 100, o.glow, 0.35); if (o.lines) for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * 0.2; L(c, 160 + Math.cos(a) * 90, 90 + Math.sin(a) * 90, 160 + Math.cos(a) * 200, 90 + Math.sin(a) * 200, DA(o.lines, 0.35)); } const tk = window.__talk; const bob = tk && tk.spk === 'naigu' && tk.mouth ? Math.sin(t * 30) * 0.6 : 0; blit(c, face, 160, 84 + Math.round(Math.sin(t * 2.2) + bob), 24, 24, { s: 2.85 }); return { z: 1.02, fx: 160, fy: 100 }; }
const NCU = (len, o = {}) => (c, t) => ncu(c, t, naiguFace(Object.assign({ blink: blinkOf(t, 5), len }, o)), o);
const DCU = (c, t) => { closeUp(c, t, deshiFace({ blink: blinkOf(t, 5) }), { bg: ['#141418', '#3c3c4c'], spk: 'deshi' }); return { z: 1.02, fx: 160, fy: 100 }; };
const DCUW = (c, t) => { closeUp(c, t, deshiFace({ blink: blinkOf(t, 5), brow: 'worry' }), { bg: ['#141418', '#3c3c4c'], spk: 'deshi' }); return { z: 1.02, fx: 160, fy: 100 }; };
const CCU = (c, t) => { closeUp(c, t, chudoFace({ blink: blinkOf(t, 5) }), { bg: ['#2c1c0c', '#8c6c3c'], spk: 'chudoji' }); return { z: 1.02, fx: 160, fy: 100 }; };
// laughing murmurs that float up (readable: white with a black edge)
function murmur(c, t, words, xs, y, k = 1) { for (let i = 0; i < words.length; i++) { const u = fr(t * 0.45 + i / words.length); c.save(); c.globalAlpha = Math.min(1, 1.3 * Math.sin(u * Math.PI)) * k; TX(c, words[i], xs[i], y - u * 16, '#fff4d8', 12, '#000000'); c.restore(); } }
// eyes that stare (two small glints over a head)
function stare(c, x, y, t) { const k = 0.6 + 0.4 * Math.sin(t * 5); c.save(); c.globalAlpha = k; L(c, x - 4, y, x + 4, y, '#f8f0c8'); c.restore(); }
// the monk lying on the floor (head to the right) with the long nose stretched along the boards
function lyingNaigu(c, x, y, t, o = {}) { robe(c, NAIGU, x, y, { rot: Math.PI / 2, pose: 'stand', expr: o.expr }); const hx = x + 46, hy = y - 1; const len = o.len == null ? 30 : o.len; R(c, hx + 4, hy - 1, len, 5, NAIGU.skin2); R(c, hx + 4, hy - 1, len, 4, NAIGU.skin); E(c, hx + 4 + len, hy + 1, 3, 3, NAIGU.skin2); if (o.dots) for (let i = 0; i < 9; i++) P(c, hx + 8 + (i * 7) % len, hy + (i % 3), o.dots); if (o.flat) R(c, hx + 4, hy + 3, len, 1, '#c09c78'); }

/* ---- HZ: cold open — the face with the nose like a sausage; then the short nose and the laughter grows; why? ---- */
const HZ = {
  name: '鼻', ch: '長い鼻', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    setNose(1);
    if (aft(S, t, 'C2', 0)) { ncu(c, t, naiguFace({ blink: blinkOf(t, 5), len: 0, brow: 'worry' }), { bg: ['#0c0a0c', '#2c2430'] }); dim(c, 0.2); murmur(c, t, ['くすくす', 'ぷっ', 'くすくす'], [30, 240, 50], 128); plate(c, 40, 48, 'なぜ、笑う', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'C2'), fx: 160, fy: 100 }; }
    if (aft(S, t, 'C1', 0)) {
      if (!aft(S, t, 'C1', 1)) { ncu(c, t, naiguFace({ blink: blinkOf(t, 5), len: 0 }), { bg: ['#1c140c', '#5c3c2c'], glow: '#f8e8b0' }); plate(c, 40, 48, '鼻が、短くなった', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
      temple(c, t, {}); naigu(c, 160, 146, { len: 0 }); robe(c, CHUDO, 92, 148, { expr: 'smile', s: 0.9 }); robe(c, GEHO, 230, 146, { expr: 'smile', flip: true }); robe(c, SAMU, 262, 144, { expr: 'smile', flip: true });
      murmur(c, t, ['くすくす', 'ぷっ', 'くすくす', 'ふふ'], [60, 110, 214, 256], 100); plate(c, 40, 48, '前よりも、もっと笑う', '#f8e8b0');
      return { z: 1.05 + 0.05 * pk(S, t, 'C1'), fx: 160, fy: 120 };
    }
    ncu(c, t, naiguFace({ blink: blinkOf(t, 5), len: 1 }), { bg: ['#1c140c', '#5c3c2c'] });
    if (aft(S, t, 'C0', 1)) plate(c, 40, 48, '腸詰めのような鼻', '#f8e8b0');
    return { z: 1.06 - 0.04 * pk(S, t, 'C0'), fx: 160, fy: 120 - 20 * pk(S, t, 'C0') };
  }
};

/* ---- HA: Ike-no-o temple; Zenchi Naigu, over fifty; the nose five or six sun long; inside he worries, outside he looks unconcerned ---- */
const HA = withCuts({
  name: '池の尾の寺', ch: '池の尾の寺', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    temple(c, t, {});
    const k = sg(t, at(S, 'L1', 0), at(S, 'L1', 4)); naigu(c, lerp(70, 150, k), 110, { f: k < 1 ? walk(t) : -1, s: 0.9, sway: Math.sin(t * 4) * 0.06 * (k < 1 ? 1 : 0) });
    for (let i = 0; i < 3; i++) { const u = fr(t * 0.04 + i / 3); robe(c, [ZOKU1, ZOKU2, GEHO][i], lerp(-20, 340, u), 150 + i * 2, { f: walk(t + i), flip: false, s: 0.85 }); }
    plate(c, 40, 48, aft(S, t, 'L1', 6) ? '長さは、五六寸' : aft(S, t, 'L1', 1) ? '禅智内供' : '池の尾の寺', '#f8e8b0');
    return { z: 1.08 + 0.06 * pk(S, t, 'L1'), fx: lerp(110, 160, k), fy: 100 };
  }
}, [['L2', (c, t, S) => { setNose(1); NCU(1)(c, t); plate(c, 40, 48, aft(S, t, 'L2', 4) ? '気にしていない顔' : '心の中では、いつも', '#f8e8b0'); return { z: 1.03 + 0.03 * pk(S, t, 'L2'), fx: 160, fy: 100 }; }]]);

/* ---- HB: the meal — the nose reaches the rice; a disciple lifts it with a board; the boy sneezes and the nose falls into the porridge ---- */
const HB = {
  name: '食事', ch: '食事', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    const b = beat(S, t, ['L3', 'L4', 'L5']);
    room(c, t, { day: true });
    if (b === 'L3') { sit(c, NAIGU, 140, 146, { expr: 'sad' }); const dip = 0.25 + 0.15 * Math.sin(t * 2); noseOn(c, 140, 146, { pose: 'sit', sway: -dip }); zen(c, 150, 138, {}); plate(c, 40, 48, 'ひとりでは、食べられない', '#f8e8b0'); return { z: 1.18 + 0.06 * pk(S, t, 'L3'), fx: 146, fy: 116 }; }
    if (b === 'L4') { sit(c, NAIGU, 130, 146, {}); kneel(c, DESHI, 196, 146, { flip: true, arm: 'reach' }); noseOn(c, 130, 146, { pose: 'sit', lift: 0.55 + 0.03 * Math.sin(t * 3) }); board(c, 156, 121, 1.2, 46); zen(c, 140, 140, {}); plate(c, 40, 48, '板で、鼻を持ち上げる', '#f8e8b0'); return { z: 1.12 + 0.04 * pk(S, t, 'L4'), fx: 160, fy: 116 }; }
    // L5: the boy takes over; a sneeze; the nose drops into the porridge
    const sn = at(S, 'L5', 1), drop = sg(t, sn + 0.3, sn + 0.7);
    sit(c, NAIGU, 130, 146, { expr: drop > 0.5 ? 'shock' : 'normal' }); kneel(c, CHUDO, 196, 146, { flip: true, arm: 'reach', expr: t > sn - 0.3 ? 'shock' : 'normal', s: 0.92 });
    noseOn(c, 130, 146, { pose: 'sit', lift: 0.55 * (1 - drop), sway: drop * -0.35 }); if (drop < 1) board(c, 156, 121 + drop * 18, 1.2 + drop * 0.6, 46); zen(c, 140, 140, { porridge: true });
    if (drop > 0.9) { const u = sg(t, sn + 0.7, sn + 1.4); for (let i = 0; i < 8; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 7); c.save(); c.globalAlpha = 1 - u; R(c, 136 + Math.cos(a) * 14 * u, 136 + Math.sin(a) * 12 * u, 2, 2, '#f4f0e4'); c.restore(); } }
    if (t > sn - 0.4 && t < sn + 1.2) TX(c, 'ハ、ハックション！', 150, 92, '#fff4d8', 16, '#000000');
    plate(c, 40, 48, aft(S, t, 'L5', 4) ? '京の都まで、知れわたった' : 'お粥の中へ', '#f8e8b0');
    return { z: 1.12 + 0.06 * drop, fx: 160, fy: 116, ...shake(t, drop > 0 && drop < 1 ? 1 : 0) };
  }
};

/* ---- HC: the pride — a close face; at night before the mirror, every angle, the nose only looks longer ---- */
const HC = withCuts({
  name: '鏡', ch: '鏡', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    room(c, t, {}); dim(c, 0.25); const seg = Math.min(4, Math.floor(pk(S, t, 'L7') * 5));
    kneel(c, NAIGU, 130, 146, { flip: seg % 2 === 1 }); noseOn(c, 130, 146, { pose: 'kneel', sway: [0, 0.3, -0.3, 0.15, 0][seg] });
    if (seg === 2) { sit(c, NAIGU, 130, 146, {}); } // the chin on a hand
    mirror(c, 196, 118, { lit: true }); c.save(); c.beginPath(); c.ellipse(196, 110, 9, 9, 0, 0, TAU); c.clip(); const len = 1 + 0.15 * seg; R(c, 190, 100, 12, 18, '#e0bc98'); R(c, 195, 106, 3, 8 + 6 * len, '#c09c78'); c.restore();
    glow(c, 196, 110, 30, 30, '#f8d888', 0.2);
    plate(c, 40, 48, aft(S, t, 'L7', 6) ? '苦心するほど、長く見える' : '人のいないときに、鏡へ', '#f8e8b0');
    return { z: 1.16 + 0.05 * pk(S, t, 'L7'), fx: 166, fy: 112 };
  }
}, [['L6', (c, t, S) => { setNose(1); NCU(1, { brow: 'worry', bg: ['#0c080c', '#3c2430'] })(c, t); plate(c, 40, 48, '傷つけられる、自尊心', '#f8c8c8'); return { z: 1.03 + 0.05 * pk(S, t, 'L6'), fx: 160, fy: 100 }; }]]);

/* ---- HD: he looks at everyone's nose — blue, white, orange hats, dull robes: he sees only noses; then the remedies: sutras, gourds, a mouse ---- */
const HD = {
  name: '人の鼻', ch: '人を見ずに、鼻を見た', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    const b = beat(S, t, ['L8', 'L9']);
    if (b === 'L8') {
      temple(c, t, {}); const crowd = [ZOKU1, ZOKU2, ZOKU3, ZOKU4, GEHO]; for (let i = 0; i < 5; i++) { const u = fr(t * 0.035 + i / 5); const x = lerp(-20, 340, u); robe(c, crowd[i], x, 150 - (i % 2) * 4, { f: walk(t + i), s: 0.9 }); if (aft(S, t, 'L8', 5)) { c.save(); c.globalAlpha = 0.85; c.strokeStyle = '#f8e070'; c.beginPath(); c.arc(x, 150 - (i % 2) * 4 - 41 * 0.9, 5, 0, TAU); c.stroke(); c.restore(); } }
      naigu(c, 160, 112, { s: 0.9, pose: 'sit' }); if (aft(S, t, 'L8', 5)) { stare(c, 157, 87, t); }
      plate(c, 40, 48, aft(S, t, 'L8', 7) ? '人を見ずに、鼻を見た' : '同じような鼻は、いないか', '#f8e8b0');
      return { z: 1.06 + 0.04 * pk(S, t, 'L8'), fx: 160, fy: 112 };
    }
    // L9: none found; the sutras; the gourd; the mouse; still the nose hangs
    const seg = aft(S, t, 'L9', 8) ? 3 : aft(S, t, 'L9', 6) ? 2 : aft(S, t, 'L9', 3) ? 1 : 0;
    if (seg === 0) { temple(c, t, { dusk: true }); for (let i = 0; i < 4; i++) robe(c, [ZOKU1, ZOKU2, ZOKU3, ZOKU4][i], 70 + i * 60, 148, { s: 0.95, flip: i > 1 }); for (let i = 0; i < 4; i++) { const x = 70 + i * 60, y = 148 - 41 * 0.95; L(c, x - 6, y - 6, x + 6, y + 6, '#e85c5c', 2); L(c, x + 6, y - 6, x - 6, y + 6, '#e85c5c', 2); } plate(c, 40, 48, '一人も、いない', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 112 }; }
    if (seg === 1) { room(c, t, {}); scroll(c, 70, 70, 180, t, ''); kneel(c, NAIGU, 160, 160, {}); noseOn(c, 160, 160, { pose: 'kneel' }); plate(c, 40, 48, 'お経の中にも、いない', '#f8e8b0'); return { z: 1.1, fx: 160, fy: 108 }; }
    if (seg === 2) { room(c, t, { day: true }); kettle(c, 160, 130, t); for (let i = 0; i < 3; i++) { E(c, 120 + i * 40, 148, 7, 5, '#e8742c'); R(c, 119 + i * 40, 142, 2, 3, '#5c7c2c'); } const mx = 60 + fr(t * 0.3) * 200; E(c, mx, 162, 5, 3, '#8c8484'); E(c, mx + 5, 160, 2, 2, '#8c8484'); L(c, mx - 5, 162, mx - 12, 160, '#8c8484'); plate(c, 40, 48, 'からすうり、ねずみの尿', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 120 }; }
    NCU(1, { brow: 'worry' })(c, t); plate(c, 40, 48, 'それでも鼻は、ぶらりと', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L9'), fx: 160, fy: 110 };
  }
};

/* ---- HE: autumn — the disciple comes back from Kyoto with a cure; Naigu pretends not to care and waits to be persuaded ---- */
const HE = withCuts({
  name: '秋の知らせ', ch: '短くする方法', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    const b = beat(S, t, ['L10', 'L11', 'L12']);
    if (b === 'L10') { courtyard(c, t, { wind: true }); for (let i = 0; i < 16; i++) { const u = fr(t * 0.2 + hash(i)); R(c, (hash(i * 3) * W + u * 40) % W, 10 + u * 140, 2, 2, i % 2 ? '#d8542c' : '#e8943c'); } const k = sg(t, at(S, 'L10', 0), at(S, 'L10', 3)); robe(c, DESHI, lerp(-10, 120, k), 148, { f: k < 1 ? walk(t) : -1, arm: 'staff' }); plate(c, 40, 48, aft(S, t, 'L10', 2) ? '長い鼻を、短くする方法' : 'ある年の秋', '#f8e8b0'); return { z: 1.06 + 0.04 * pk(S, t, 'L10'), fx: 150, fy: 110 }; }
    room(c, t, { day: true, dusk: b === 'L12' }); sit(c, NAIGU, 120, 146, { expr: b === 'L12' && aft(S, t, 'L12', 5) ? 'smile' : 'normal' }); noseOn(c, 120, 146, { pose: 'sit', sway: 0.05 * Math.sin(t * 2) }); kneel(c, DESHI, 200, 146, { flip: true, arm: b === 'L12' && aft(S, t, 'L12', 4) ? 'reach' : 'clasp' });
    if (b === 'L11') plate(c, 40, 48, aft(S, t, 'L11', 3) ? '心苦しい、と気軽に' : '気にしていない、という顔', '#f8e8b0');
    else plate(c, 40, 48, aft(S, t, 'L12', 5) ? '思ったとおり' : '説き伏せられるのを、待つ', '#f8e8b0');
    return { z: 1.1 + 0.04 * Math.sin(t * 0.3), fx: 160, fy: 116 };
  }
}, []);

/* ---- HF: the cure — boil the nose, then have it trodden on; a kettle from the bath-house, a tray with a hole as the lid ---- */
const HF = withCuts({
  name: '湯屋', ch: '鼻を茹でる', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    const b = beat(S, t, ['L13', 'L14', 'DE1', 'L15']);
    R(c, 0, 0, W, H, '#3c2c1c'); R(c, 0, 0, W, 112, '#5c4430'); for (let i = 0; i < 8; i++) R(c, i * 42, 0, 4, 112, '#3c2c1c'); R(c, 0, 112, W, 78, '#6c5438'); for (let i = 0; i < 8; i++) R(c, 0, 116 + i * 9, W, 1, '#5c442c');
    for (let i = 0; i < 10; i++) { const u = fr(t * 0.15 + hash(i)); c.save(); c.globalAlpha = 0.25 * Math.sin(u * Math.PI); E(c, hash(i * 7) * W, 140 - u * 130, 22, 10, '#f4f4f0'); c.restore(); } // steam in the bath-house
    if (b === 'L13') { kettle(c, 160, 132, t); plate(c, 40, 48, aft(S, t, 'L13', 1) ? '茹でて、踏ませる' : 'その方法とは', '#f8e8b0'); return { z: 1.12 + 0.05 * pk(S, t, 'L13'), fx: 160, fy: 110 }; }
    if (b === 'L14' && !aft(S, t, 'L14', 3)) { const k = sg(t, at(S, 'L14', 0), at(S, 'L14', 2)); robe(c, DESHI, lerp(40, 120, k), 148, { f: k < 1 ? walk(t) : -1, arm: 'reach' }); kettle(c, lerp(62, 142, k), 130, t); plate(c, 40, 48, '指も入れられない、熱い湯', '#f8e8b0'); return { z: 1.1, fx: 140, fy: 112 }; }
    kettle(c, 168, 136, t); robe(c, NAIGU, 150, 146, { pose: 'bow' }); noseOn(c, 150, 146, { pose: 'bow', sway: -0.75 }); kneel(c, DESHI, 230, 146, { flip: true });
    plate(c, 40, 48, b === 'L15' ? '鼻の話とは、気づくまい' : '穴から、鼻だけを', '#f8e8b0');
    return { z: 1.14 + 0.03 * Math.sin(t * 0.4), fx: 170, fy: 118 };
  }
}, [['DE1', DCU]]);

/* ---- HG: trodden — the steaming nose laid on the floorboards; the disciple stamps; "Doesn't it hurt?"; "It does not."; tweezers ---- */
const HG = withCuts({
  name: '鼻を踏む', ch: '鼻を踏む', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(1);
    const b = beat(S, t, ['L16', 'L17', 'L18']);
    room(c, t, { day: true });
    if (b === 'L18') { lyingNaigu(c, 70, 140, t, { len: 52, dots: aft(S, t, 'L18', 2) ? '#f4e8c8' : '#c86c5c', expr: 'angry' }); kneel(c, DESHI, 190, 146, { arm: 'reach', flip: true }); L(c, 176, 128, 168, 136, '#c8c8d0', 1); plate(c, 40, 48, aft(S, t, 'L18', 4) ? '物のように扱われて' : '粟粒のようなもの', '#f8e8b0'); return { z: 1.24, fx: 160, fy: 124 }; }
    const step = Math.floor(t * 2.6) % 2; lyingNaigu(c, 70, 140, t, { len: 60, flat: step === 1, expr: b === 'L17' ? 'smile' : 'normal' }); for (let i = 0; i < 5; i++) { const u = fr(t * 0.5 + i / 5); c.save(); c.globalAlpha = 0.4 * (1 - u); E(c, 140 + i * 12, 130 - u * 26, 3 + u * 4, 2 + u * 2, '#f4f4f0'); c.restore(); }
    robe(c, DESHI, 168, 140 - step * 3, { f: step ? 1 : 3, expr: b === 'L16' ? 'normal' : 'sad' });
    plate(c, 40, 48, b === 'L17' ? 'むずがゆくて、気持ちいい' : '両足に、力をこめて', '#f8e8b0');
    return { z: 1.2 + 0.03 * Math.sin(t * 0.4), fx: 150, fy: 124 };
  }
}, [['DE2', DCUW], ['NA1', (c, t, S) => NCU(1, { brow: 'sharp' })(c, t)]]);

/* ---- HH (midpoint): boiled again — the nose has shrunk; the mirror; the next morning it is still short; he feels free ---- */
const HH = withCuts({
  name: '短くなった鼻', ch: '短くなった鼻', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21', 'L22']);
    if (b === 'L19') { setNose(1); R(c, 0, 0, W, H, '#1c140c'); kettle(c, 160, 130, t); for (let i = 0; i < 14; i++) { const u = fr(t * 0.2 + hash(i)); c.save(); c.globalAlpha = 0.5 * Math.sin(u * Math.PI); E(c, 80 + hash(i * 3) * 160, 120 - u * 100, 18, 9, '#f4f4f0'); c.restore(); } plate(c, 40, 48, 'もう一度、茹でて', '#f8e8b0'); return { z: 1.1 + 0.1 * pk(S, t, 'L19'), fx: 160, fy: 104 }; }
    setNose(0);
    if (b === 'L20') { const k = sg(t, at(S, 'L20', 0), at(S, 'L20', 2)); ncu(c, t, naiguFace({ blink: blinkOf(t, 5), len: k < 0.5 ? 1 - k * 1.6 : 0 }), { bg: ['#2c2014', '#8c6c3c'], glow: '#f8e8b0', lines: k > 0.5 ? '#f8e8b0' : null }); if (aft(S, t, 'L20', 1)) stamp(c, t, at(S, 'L20', 1), 236, 64, '短い！', 80); plate(c, 40, 48, '鼻は、短くなっていた', '#f8e8b0'); return { z: 1.03 + 0.05 * pk(S, t, 'L20'), fx: 160, fy: 104 }; }
    if (b === 'L21') { room(c, t, { day: true }); kneel(c, NAIGU, 120, 146, {}); noseOn(c, 120, 146, { pose: 'kneel', len: 0 }); kneel(c, DESHI, 196, 146, { flip: true, arm: 'reach' }); mirror(c, 160, 118, { lit: true }); c.save(); c.beginPath(); c.ellipse(160, 110, 9, 9, 0, 0, TAU); c.clip(); R(c, 152, 100, 16, 18, '#e0bc98'); R(c, 158, 106, 3, 4, '#c09c78'); c.restore(); glow(c, 160, 110, 30, 30, '#f8e8b0', 0.3);
      plate(c, 40, 48, aft(S, t, 'L21', 3) ? 'もう、だれも笑わない' : 'おずおずと、鏡を', '#f8e8b0'); return { z: 1.16 + 0.04 * pk(S, t, 'L21'), fx: 150, fy: 114 }; }
    // L22: the night passes, morning; a hand to the nose: still short
    const morning = aft(S, t, 'L22', 5); if (!morning) { room(c, t, {}); dim(c, 0.2); } else room(c, t, { day: true });
    kneel(c, NAIGU, 160, 146, { arm: 'reach', expr: morning ? 'smile' : 'normal' }); noseOn(c, 160, 146, { pose: 'kneel', len: 0 });
    if (morning) glow(c, 160, 100, 80, 60, '#f8e8b0', 0.25 * sg(t, at(S, 'L22', 5), at(S, 'L22', 7)));
    plate(c, 40, 48, aft(S, t, 'L22', 8) ? 'のびのびとした気持ち' : morning ? 'やはり、短いまま' : 'また長くならないか', '#f8e8b0');
    return { z: 1.14 + 0.04 * pk(S, t, 'L22'), fx: 160, fy: 112 };
  }
}, []);

/* ---- HI: the laughter — a samurai stares; the boy bursts out; the monks giggle behind his back; "they did not laugh like this before" ---- */
const HI = withCuts({
  name: '笑う人々', ch: '笑う人々', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(0);
    const b = beat(S, t, ['L23', 'L24', 'L25', 'NA2', 'L26']);
    if (b === 'L23') { temple(c, t, {}); naigu(c, 160, 110, { len: 0, s: 0.9 }); plate(c, 40, 48, '二三日、たつうちに', '#f8e8b0'); return { z: 1.06 + 0.04 * pk(S, t, 'L23'), fx: 160, fy: 100 }; }
    if (b === 'L24') { room(c, t, { day: true }); sit(c, NAIGU, 120, 146, {}); noseOn(c, 120, 146, { pose: 'sit', len: 0 }); sit(c, SAMU, 210, 146, { flip: true, expr: 'smile' }); stare(c, 209, 117, t); if (aft(S, t, 'L24', 3)) TX(c, 'じろじろ', 220, 94, '#fff4d8', 16, '#000000'); plate(c, 40, 48, '鼻ばかり、見ている', '#f8e8b0'); return { z: 1.12 + 0.04 * pk(S, t, 'L24'), fx: 166, fy: 114 }; }
    if (b === 'L25' && !aft(S, t, 'L25', 5)) { temple(c, t, {}); const k = sg(t, at(S, 'L25', 0), at(S, 'L25', 2)); naigu(c, lerp(120, 150, k), 148, { len: 0, f: walk(t) }); robe(c, CHUDO, lerp(230, 190, k), 148, { flip: true, s: 0.92, expr: aft(S, t, 'L25', 3) ? 'smile' : 'normal', f: walk(t) }); if (aft(S, t, 'L25', 3)) TX(c, 'ぷっ', 204, 92, '#fff4d8', 12, '#000000'); plate(c, 40, 48, aft(S, t, 'L25', 3) ? 'ふっと、吹き出した' : '講堂の外で', '#f8e8b0'); return { z: 1.1, fx: 170, fy: 116 }; }
    if (b === 'L25') { temple(c, t, {}); naigu(c, 100, 148, { len: 0, flip: true }); for (let i = 0; i < 3; i++) robe(c, GEHO, 200 + i * 30, 148, { expr: 'smile', pose: 'bow' }); murmur(c, t, ['くすくす', 'ふふ'], [186, 258], 92); plate(c, 40, 48, '背中を向けたとたん', '#f8e8b0'); return { z: 1.08, fx: 170, fy: 116 }; }
    if (b === 'L26') { room(c, t, {}); kneel(c, NAIGU, 150, 146, { expr: 'sad' }); noseOn(c, 150, 146, { pose: 'kneel', len: 0 }); scroll(c, 172, 110, 60, t, ''); plate(c, 40, 48, aft(S, t, 'L26', 4) ? 'まだ、何かある' : '読みかけのお経', '#f8e8b0'); return { z: 1.14 + 0.04 * pk(S, t, 'L26'), fx: 160, fy: 112 }; }
    return NCU(0, { brow: 'worry' })(c, t);
  }
}, []);

/* ---- HJ: the two feelings — sympathy for a misfortune; when it is overcome, something missing; then a quiet hostility: "the egoism of the onlooker" ---- */
const HJ = {
  name: '二つの気持ち', ch: '傍観者の利己主義', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    setNose(0);
    const b = beat(S, t, ['L27', 'L28']);
    VG(c, 0, 0, W, H, ['#0c0a10', '#1c1424', '#0c0a10']); R(c, 0, 150, W, 40, '#14101a');
    const warm = b === 'L27' && !aft(S, t, 'L27', 4); const cold = b === 'L28' ? sg(t, at(S, 'L28', 0), at(S, 'L28', 3)) : aft(S, t, 'L27', 4) ? 0.3 : 0;
    // the one in misfortune (center), lit; long nose first, then short
    glow(c, 160, 110, 50, 50, warm ? '#f8d888' : '#8c9cc8', 0.3); naigu(c, 160, 146, { len: aft(S, t, 'L27', 4) ? 0 : 1, expr: 'sad' });
    // the onlookers: a ring of dark figures; their eyes
    for (let i = 0; i < 6; i++) { const x = [40, 80, 120, 200, 240, 280][i], y = 150 - (i % 2) * 4; c.save(); c.globalAlpha = 0.9; robe(c, [ZOKU1, GEHO, ZOKU2, ZOKU4, SAMU, CHUDO][i], x, y, { flip: x > 160, expr: cold > 0.5 ? 'smile' : 'normal' }); c.restore(); dim(c, 0); if (cold > 0) { c.save(); c.globalAlpha = cold * (0.6 + 0.4 * Math.sin(t * 4 + i)); R(c, x - 3, y - 47, 2, 1, '#f8e070'); R(c, x + 2, y - 47, 2, 1, '#f8e070'); c.restore(); } }
    if (cold > 0) { c.save(); c.globalAlpha = 0.35 * cold; R(c, 0, 0, W, H, '#1c0c2c'); c.restore(); }
    if (b === 'L27') plate(c, 40, 48, aft(S, t, 'L27', 4) ? '切りぬけると、物足りない' : aft(S, t, 'L27', 2) ? '他人の不幸には、同情する' : '矛盾した、二つの気持ち', '#f8e8b0');
    else { if (aft(S, t, 'L28', 5)) stamp(c, t, at(S, 'L28', 5), 160, 58, '傍観者の利己主義', 200, '#8c2c8c'); else plate(c, 40, 48, aft(S, t, 'L28', 3) ? 'ある敵意' : 'もう一度、同じ不幸に', '#f8c8c8'); }
    return { z: 1.04 + 0.06 * (b === 'L28' ? pk(S, t, 'L28') : pk(S, t, 'L27')), fx: 160, fy: 112 };
  }
};

/* ---- HK: temper — he scolds everyone; the disciple mutters; the boy chases a dog with a stick: "Don't get your nose hit!"; the stick was the nose-board ---- */
const HK = {
  name: '木切れ', ch: '木切れ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    setNose(0);
    const b = beat(S, t, ['L29', 'L30', 'CD1', 'L31', 'L32']);
    if (b === 'L29') { room(c, t, { day: true }); robe(c, NAIGU, 120, 146, { arm: 'point', expr: 'angry' }); noseOn(c, 120, 146, { len: 0 }); for (let i = 0; i < 2; i++) robe(c, GEHO, 190 + i * 30, 146, { pose: 'bow', flip: true }); if (aft(S, t, 'L29', 2)) { robe(c, DESHI, 266, 144, { flip: true, expr: 'sad' }); TX(c, 'ひそひそ', 196, 70, '#fff4d8', 12, '#000000'); } plate(c, 40, 48, aft(S, t, 'L29', 2) ? 'あの弟子でさえ、陰口を' : '意地悪く、しかりつける', '#f8e8b0'); return { z: 1.1 + 0.04 * pk(S, t, 'L29'), fx: 170, fy: 116, ...shake(t, 0.4) }; }
    if (b === 'L30' || b === 'CD1') { temple(c, t, {}); const u = fr(t * 0.18), x = lerp(320, 20, u); dog(c, x, 150, t, { flip: true }); robe(c, CHUDO, x + 44, 150, { f: walk(t * 1.5), arm: 'up', s: 0.92, expr: 'smile', flip: true }); board(c, x + 34, 100 + Math.sin(t * 9) * 4, -0.6 + Math.sin(t * 9) * 0.6, 30); if (b === 'L30' && aft(S, t, 'L30', 2)) { naigu(c, 160, 110, { len: 0, s: 0.9 }); } TX(c, 'ワン、ワン', x - 10, 112, '#fff4d8', 12, '#000000'); plate(c, 40, 48, b === 'CD1' ? '鼻を打たれまい' : '木切れをふりまわして', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 116 }; }
    if (b === 'L31') { const hit = at(S, 'L31', 2); if (!aft(S, t, 'L31', 4)) { temple(c, t, {}); robe(c, NAIGU, 150, 148, { arm: 'up', expr: 'angry' }); noseOn(c, 150, 148, { len: 0 }); board(c, 170, 96, t > hit ? 0.9 : -0.4, 34); robe(c, CHUDO, 196, 148, { flip: true, s: 0.92, expr: t > hit ? 'cry' : 'shock' }); if (t > hit && t < hit + 0.3) dim(c, 0.6, '#ffffff'); plate(c, 40, 48, 'したたかに、打った', '#f8e8b0'); return { z: 1.12, fx: 170, fy: 116, ...shake(t, t > hit && t < hit + 0.5 ? 1.5 : 0) }; }
      // the reveal: that stick was the old nose-board (a sepia memory of the meal)
      room(c, t, { day: true }); sit(c, NAIGU, 130, 146, {}); noseOn(c, 130, 146, { pose: 'sit', lift: 0.55, len: 1 }); kneel(c, DESHI, 196, 146, { flip: true, arm: 'reach' }); board(c, 156, 121, 1.2, 46); c.save(); c.globalAlpha = 0.4; R(c, 0, 0, W, H, '#8c6c3c'); c.restore(); plate(c, 40, 48, 'あの、鼻を持ち上げた板', '#f8e8b0'); return { z: 1.12 + 0.04 * pk(S, t, 'L31'), fx: 156, fy: 116 }; }
    courtyard(c, t, { dawn: false, wind: true }); dim(c, 0.35, '#2c1424'); robe(c, NAIGU, 160, 148, { expr: 'sad' }); noseOn(c, 160, 148, { len: 0 }); plate(c, 40, 48, 'かえって、うらめしい', '#f8e8b0'); return { z: 1.1 + 0.04 * pk(S, t, 'L32'), fx: 160, fy: 112 };
  }
};

/* ---- HL: a windy night — the pagoda's wind-bells ring; cold; the nose itches and swells a little ---- */
const HL = withCuts({
  name: '風の夜', ch: '風の夜', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    setNose(0);
    if (!aft(S, t, 'L33', 6)) { nightSky(c, t, 150); R(c, 0, 140, W, 50, '#14141c'); pagoda(c, 160, 150, 0.9, t, { bells: 2.5 }); for (let i = 0; i < 16; i++) { const u = fr(t * 0.6 + hash(i)); R(c, u * W, 30 + hash(i * 3) * 110 + Math.sin(t * 4 + i) * 6, 2, 2, i % 2 ? '#c8a038' : '#8c5c2c'); } if (aft(S, t, 'L33', 1)) TX(c, 'カラン、カラン', 196, 40, '#fff4d8', 12, '#000000'); plate(c, 40, 48, '塔の風鐸が、鳴る', '#f8e8b0'); return { z: 1.06 + 0.04 * pk(S, t, 'L33'), fx: 160, fy: 96 }; }
    room(c, t, { lamp: false }); dim(c, 0.4); R(c, 90, 132, 140, 14, '#c8c0b0'); R(c, 90, 132, 140, 3, '#a8a090'); E(c, 98, 130, 7, 6, NAIGU.skin); R(c, 104, 129, 6, 3, '#e8a090'); if (aft(S, t, 'L33', 8)) glow(c, 107, 130, 10, 8, '#f86c5c', 0.35 + 0.15 * Math.sin(t * 5));
    plate(c, 40, 48, aft(S, t, 'L33', 8) ? '鼻が、むずがゆい' : '寝つけない', '#f8e8b0'); return { z: 1.24, fx: 130, fy: 124 };
  }
}, [['NA3', (c, t, S) => NCU(0, { brow: 'worry', red: true, bg: ['#06060c', '#1c1c2c'] })(c, t)]]);

/* ---- HM: the golden morning — ginkgo leaves fallen overnight, frost on the pagoda, the nine rings shine; a deep breath; the long nose is back; serenity ---- */
const HM = withCuts({
  name: '秋の朝', ch: '秋の朝', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'L36', 'L37', 'L38']);
    setNose(b === 'L34' || b === 'L35' ? 0 : 1);
    if (b === 'L34') { courtyard(c, t, { gold: true, dawn: true, frost: true, ring: aft(S, t, 'L34', 5) ? 0.6 + 0.4 * Math.sin(t * 3) : 0 }); plate(c, 40, 48, aft(S, t, 'L34', 4) ? '九輪が、まばゆく光る' : '黄金を敷いたような庭', '#f8e8b0'); return { z: 1.06 + 0.05 * pk(S, t, 'L34'), fx: aft(S, t, 'L34', 4) ? 220 : 150, fy: aft(S, t, 'L34', 4) ? 60 : 110 }; }
    if (b === 'L35') { courtyard(c, t, { gold: true, dawn: true, frost: true }); R(c, 0, 0, 30, 190, '#3c2c1c'); R(c, 0, 120, 150, 8, '#8c6c44'); naigu(c, 70, 128, { len: 0, s: 1.1 }); const br = Math.sin(t * 1.2); c.save(); c.globalAlpha = 0.4 + 0.2 * br; E(c, 86, 76, 4, 2, '#f4f8ff'); c.restore(); plate(c, 40, 48, aft(S, t, 'L35', 2) ? 'ある感覚が、帰ってきた' : '深く、息を吸いこむ', '#f8e8b0'); return { z: 1.12 + 0.04 * pk(S, t, 'L35'), fx: 110, fy: 100 }; }
    if (b === 'L36') { const k = sg(t, at(S, 'L36', 2), at(S, 'L36', 5)); ncu(c, t, naiguFace({ blink: blinkOf(t, 5), len: k > 0.95 ? 1 : Math.round(k * 4) / 4, brow: 'worry' }), { bg: ['#3c2c14', '#c89c48'], glow: '#f8e8b0' }); plate(c, 40, 48, aft(S, t, 'L36', 4) ? '昔の、長い鼻' : 'あわてて、鼻へ手を', '#f8e8b0'); return { z: 1.03 + 0.05 * k, fx: 160, fy: 100 + 14 * k }; }
    if (b === 'L37') { courtyard(c, t, { gold: true, dawn: true, wind: true }); naigu(c, 160, 148, { expr: 'smile', sway: 0.12 * Math.sin(t * 1.3) }); glow(c, 160, 100, 70, 60, '#f8e8b0', 0.2); plate(c, 40, 48, aft(S, t, 'L37', 2) ? '晴れ晴れとした気持ち' : '一晩のうちに、元の長さ', '#f8e8b0'); return { z: 1.1 + 0.04 * pk(S, t, 'L37'), fx: 160, fy: 108 }; }
    courtyard(c, t, { gold: true, dawn: true, wind: true }); R(c, 0, 0, 30, 190, '#3c2c1c'); R(c, 0, 120, 160, 8, '#8c6c44'); naigu(c, 90, 128, { s: 1.15, sway: 0.22 * Math.sin(t * 1.6), expr: 'smile' }); plate(c, 40, 48, '明け方の、秋風に', '#f8e8b0');
    return { z: 1.1 + 0.05 * pk(S, t, 'L38'), fx: 130, fy: 100 };
  }
}, [['NA4', (c, t, S) => { setNose(1); const r = NCU(1, { bg: ['#3c2c14', '#c89c48'], glow: '#f8e8b0' })(c, t); for (let i = 0; i < 10; i++) { const u = fr(t * 0.3 + hash(i)); R(c, (hash(i * 5) * W + u * 80) % W, u * 150, 2, 2, i % 2 ? '#f0c848' : '#e8a830'); } plate(c, 40, 48, 'もう、だれも笑うまい', '#f8e8b0'); return r; }]]);

/* ---- HN: about the story — the old tales (Konjaku, Uji Shūi), Sōseki's letter; then the question, and next time ---- */
const HN = {
  name: 'この物語について', ch: 'この物語について', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    setNose(1);
    const b = beat(S, t, ['L39', 'L40']);
    if (b === 'L39') { R(c, 0, 0, W, H, '#2c2014'); glow(c, 160, 100, 140, 90, '#f8d888', 0.15);
      if (!aft(S, t, 'L39', 5)) { scroll(c, 46, 66, 100, t, '今昔物語集'); scroll(c, 178, 66, 100, t, '宇治拾遺物語'); plate(c, 40, 34, aft(S, t, 'L39', 2) ? '鼻の長いお坊さんの話' : '芥川龍之介、大学生のころ', '#f8e8b0'); return { z: 1.04 + 0.03 * pk(S, t, 'L39'), fx: 160, fy: 96 }; }
      R(c, 96, 60, 128, 86, '#efe4c8'); R(c, 96, 60, 128, 3, '#c8a048'); for (let i = 0; i < 10; i++) for (let k = 0; k < 7; k++) R(c, 206 - i * 11, 70 + k * 10, 2, 6, '#3c3428'); TX(c, '漱石', 104, 128, '#8c2c2c', 12, null); plate(c, 40, 34, '夏目漱石の手紙', '#f8e8b0'); return { z: 1.06 + 0.03 * pk(S, t, 'L39'), fx: 160, fy: 96 }; }
    courtyard(c, t, { gold: true, dawn: true, wind: true }); naigu(c, 160, 148, { sway: 0.15 * Math.sin(t * 1.4), expr: 'smile' }); for (let i = 0; i < 4; i++) robe(c, [CHUDO, GEHO, SAMU, DESHI][i], [60, 100, 220, 262][i], 150, { flip: i > 1, s: 0.95 });
    plate(c, 40, 48, aft(S, t, 'L40', 9) ? '次回　D坂の殺人事件（江戸川乱歩）' : aft(S, t, 'L40', 4) ? '変わったのは、どちら' : '笑った人たち', '#f8e8b0');
    return { z: 1.04 + 0.04 * pk(S, t, 'L40'), fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '長い鼻', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { setNose(1); ncu(c, t, naiguFace({ blink: blinkOf(t, 5), len: 1 }), { bg: ['#1c140c', '#5c3c2c'] }); return { z: 1.08 - 0.05 * sg(t, 0, S.dur), fx: 160, fy: 116 - 16 * sg(t, 0, S.dur) }; } };
const SST = { name: '笑い', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { setNose(0); temple(c, t, {}); naigu(c, 160, 146, { len: 0 }); robe(c, CHUDO, 96, 148, { expr: 'smile', s: 0.9 }); robe(c, GEHO, 226, 146, { expr: 'smile', flip: true }); murmur(c, t, ['くすくす', 'ぷっ', 'ふふ'], [70, 200, 240], 100); return { z: 1.12 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 116 }; } };
const SS2 = { name: '秋の朝', ch: '', bgm: 'ending', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { setNose(0); courtyard(c, t, { gold: true, dawn: true, frost: true }); naigu(c, 160, 148, { len: 0, arm: 'reach', expr: 'shock' }); return { z: 1.15 + 0.08 * sg(t, 0, S.dur), fx: 160, fy: 108 }; } };

/* slow camera drift so that no shot stands still */
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { window.__ncuOn = false; const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + (r.x || 0) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + (r.y || 0) + Math.sin(t * 0.17) * 3 }); }; });
