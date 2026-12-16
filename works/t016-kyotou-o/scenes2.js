/* ================= 都市伝説 #016 巨頭オ: scenes ================= */
const SC = (c, t, o = {}) => closeUp(c, t, sotaFace({ blink: o.fear ? 0 : blinkOf(t, 5), fear: o.fear }), { bg: o.bg || ['#1c2430', '#3c4c5c'], spk: 'sota' });
const OC = (c, t, o = {}) => closeUp(c, t, obaaFace({ blink: blinkOf(t, 6) }), { bg: o.bg || ['#4c3c24', '#8c7444'], spk: 'obaa', glow: '#f8e8b0' });
// a crowd of heads in the grass: n of them, rising by k (0..1), phase-locked sway
function headsInGrass(c, t, n, k, o = {}) { const xs = o.xs || [60, 110, 160, 210, 260, 36, 136, 236, 86, 186, 286]; for (let i = 0; i < n; i++) { const x = xs[i % xs.length] + (o.dx || 0), d = i < 5 ? 1 : 0.75, rise = sg(k, i / (n + 2), i / (n + 2) + 0.4); kyoto(c, x, (o.y || 176) + (1 - rise) * 60 * d, t, { s: d * (o.s || 1), ph: o.sync ? 0 : i * 0.7, sw: o.sw, dark: o.dark, face: o.face, walk: o.walk }); } }

/* ---- KZ: cold open — the old sign at the end of a narrow mountain road: "巨頭オ"; something rises from the grass: a person, the head far too big; it sways right, left, and comes closer (moves: the grass, the rising head, the sway, the approach) ---- */
const KZ = {
  name: '看板', ch: '噂', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { village(c, t, { dusk: true }); const k = sg(t, S.t2, S.dur); kyoto(c, 160, 176 + 10 * k, t, { s: 1.1 + 0.7 * k, walk: true }); grass(c, t, 176, { h: 40 }); return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; }
    if (t > S.t1) { village(c, t, { dusk: true }); const k = sg(t, S.t1 + 0.4, S.t2 - 0.4); kyoto(c, 170, 170 + 60 * (1 - k), t, { s: 1.1, sw: 0.1 * k }); grass(c, t, 170, { h: 50 }); if (after(S, t, 'C1', 2)) plate(c, 40, 34, '頭だけが、異様に大きい', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 170, fy: 110 }; }
    mountainRoad(c, t, { day: true }); c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#5c4c6c'); c.restore(); grass(c, t, 150, { h: 30, n: 20 }); oldSign(c, 180, 104, { txt: '巨頭オ' });
    return { z: 1.02 + 0.02 * sg(t, 0, S.t1), fx: 180, fy: 90 };
  }
};

/* ---- KA: the legend as it is usually told — a man remembers a small village with an inn and kind people; drives back; the sign reads "巨頭オ"; the village in ruins; big heads from the grass, swaying, chase him; he escapes; what happened, what the sign meant — nobody wrote it (moves: the warm memory, the car, the heads, the question) ---- */
const KA = {
  name: '噂', ch: '噂', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x', 'L2', 'L2x', 'L3']);
    if (b === 'L3') { mountainRoad(c, t, { day: true }); c.save(); c.globalAlpha = 0.35; R(c, 0, 0, W, H, '#2c2c3c'); c.restore(); oldSign(c, 160, 104, { txt: '巨頭オ' }); plate(c, 40, 34, '何があったのか', '#f8e8b0'); if (after(S, t, 'L3', 2)) plate(c, 40, 108, '答えは、書かれていない', '#c8d0d8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L2x') { mountainRoad(c, t, { day: true, v: 60 }); const k = sg(t, at(S, 'L2x', 0), lastSe(S)); car(c, 220 + 60 * k, 150, t, { v: 1 }); headsInGrass(c, t, 3, 1, { xs: [40, 80, 120], y: 150, walk: true, s: 0.8, sync: true, dx: 40 * k }); plate(c, 40, 34, '頭を、左右に振りながら', '#f8c8c8'); if (after(S, t, 'L2x', 3)) plate(c, 40, 108, '噂は、そこで終わる', '#c8d0d8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L2') { village(c, t, {}); headsInGrass(c, t, 5, sg(t, at(S, 'L2', 1), at(S, 'L2', 1) + 2.5), { y: 176 }); grass(c, t, 176, { h: 40 }); plate(c, 40, 34, '荒れ果てた村', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L1x') { mountainRoad(c, t, { day: true, v: after(S, t, 'L1x', 3) ? 0 : 40 }); car(c, 120, 150, t, { v: after(S, t, 'L1x', 3) ? 0 : 1 }); if (after(S, t, 'L1x', 3)) oldSign(c, 230, 110, { txt: '巨頭オ' }); plate(c, 40, 34, 'もう一度行ってみよう', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 110 }; }
    inn(c, t, { past: true }); obaaFig(c, 120, 150, t, {}); person(c, CHICHI, 200, 150, { f: -1, flip: true }); c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#c89c5c'); c.restore(); plate(c, 40, 34, '小さな村の、小さな旅館', '#f8e8b0'); if (after(S, t, 'L1', 4)) plate(c, 40, 108, '村の人は、とても親切だった', '#f8f0c8');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- KB: our story — Sota, 28, lost his father this spring; clearing the room, an old road map at the back of a drawer, a red circle in the mountains (moves: the title card, the drawer, the map, the circle) ---- */
const KB = {
  name: '父の地図', ch: 'ソウタ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L5x']);
    if (b === 'L5x') { if (t < at(S, 'L5x', 2) - 0.3) { fatherRoom(c, t, { open: true }); person(c, SOTA, 180, 166, { arm: 'reach', flip: true }); return { z: 1.03, fx: 200, fy: 110 }; } roadMap(c, t, { circle: eOut(sg(t, at(S, 'L5x', 3), at(S, 'L5x', 3) + 0.8)) }); plate(c, 40, 108, '赤いペンの丸', '#f8c8c8'); return { z: 1.02 + 0.02 * sg(t, at(S, 'L5x', 2), lastSe(S)), fx: 214, fy: 70 }; }
    if (b === 'L5') { fatherRoom(c, t, {}); person(c, SOTA, 140, 166, { f: -1, expr: 'sad' }); plate(c, 40, 34, 'ソウタ 28歳', '#f8e8b0'); if (after(S, t, 'L5', 1)) plate(c, 40, 108, 'この春、父を亡くした', '#c8d0d8'); return { z: 1.03, fx: 150, fy: 110 }; }
    bgF(c, '#0c0c10'); plate(c, 60, 90, 'この噂をもとに、新しい話を', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 104 };
  }
};

/* ---- KC: the memory — a summer trip with his father, a night at a small inn; a kind old woman, a big rice ball, villagers smiling and waving; she pats his head: "come again, when you're bigger" (moves: summer light, the rice ball, the waves, her hand) ---- */
const KC = withCuts({
  name: 'あの夏', ch: '記憶', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L6x']);
    inn(c, t, { past: true }); person(c, SOTAK, 96, 150, { f: -1, arm: after(S, t, 'L6x', 3) ? null : 'fwd' }); if (!after(S, t, 'L6x', 3)) { R(c, 104, 122, 8, 7, '#f8f8f0'); R(c, 105, 127, 6, 3, '#1c1c1c'); }
    obaaFig(c, after(S, t, 'L6x', 3) ? 112 : 140, 150, t, {}); if (b === 'L6') person(c, CHICHI, 230, 150, { f: -1, flip: true }); else for (let i = 0; i < 3; i++) person(c, [CHICHI, SOTA, CHICHI][i], 210 + i * 24, 150, { arm: 'wave', s: 0.8, k: 'v' + i });
    c.save(); c.globalAlpha = 0.18; R(c, 0, 0, W, H, '#f8d89c'); c.restore();
    if (b === 'L6') { plate(c, 40, 34, '小学生の夏休み', '#f8e8b0'); if (after(S, t, 'L6', 3)) plate(c, 40, 108, '山奥の、小さな旅館', '#f8f0c8'); } else { plate(c, 40, 34, 'やさしいおばあさん', '#f8e8b0'); if (after(S, t, 'L6x', 2)) plate(c, 40, 108, 'みんな、笑顔で手を振った', '#f8f0c8'); }
    return { z: 1.03, fx: 140, fy: 110 };
  }
}, [['B1', (c, t) => OC(c, t)]]);

/* ---- KD: the drive — the last trip with his father; autumn holiday, the map on the passenger seat; off the highway, fewer houses, cracked asphalt, pampas grass brushing the windows; the navigation has lost the road; "was it this lonely?" (moves: the road, the grass, the map, his face) ---- */
const KD = withCuts({
  name: '山道', ch: '山道', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L7x', 'L7y']);
    if (b === 'L7y') { carInside(c, t, { v: 30, grass: true, map: true, dusk: false }); R(c, 96, 58, 128, 64, '#2c2c34'); R(c, 100, 62, 120, 56, '#08080a'); for (let i = 0; i < 6; i++) L(c, 104 + i * 18, 70 + (i % 3) * 14, 120 + i * 18, 64 + ((i + 1) % 3) * 14, '#1c2c1c', 1); PL(c, [110, 112, 130, 100, 150, 96, 162, 86], '#4c8cf8', 2); if (Math.floor(t * 2) % 2) { E(c, 162, 86, 4, 4, '#f84c4c'); TX(c, '?', 172, 74, '#f8f8f8', 14, null); } plate(c, 40, 34, 'カーナビは、道を見失った', '#f8e8b0'); if (after(S, t, 'L7y', 2)) plate(c, 40, 108, '頼りは、父の地図だけ', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L7x') { mountainRoad(c, t, { day: true, v: 40 }); car(c, 150, 150, t, { v: 1 }); grass(c, t, 166, { h: 46, off: -t * 40 }); plate(c, 40, 34, '家が、少なくなっていく', '#f8e8b0'); if (after(S, t, 'L7x', 3)) plate(c, 40, 108, 'ススキが、窓をこする', '#f8f0c8'); return { z: 1.03, fx: 150, fy: 120 }; }
    mountainRoad(c, t, { day: true, v: 50 }); car(c, 150, 150, t, { v: 1 }); plate(c, 40, 34, '秋の連休', '#f8e8b0'); if (after(S, t, 'L7', 1)) plate(c, 40, 108, '父と、最後に出かけた旅の場所へ', '#f8f0c8');
    return { z: 1.03, fx: 150, fy: 110 };
  }
}, [['S1x', (c, t) => SC(c, t)]]);

/* ---- KE: the sign (first turn) — the old sign ahead; brakes; in his memory it said "a village ahead"; now three faded characters remain: 巨頭オ; peeled paint, he tells himself, and drives on (moves: the stop, the memory wipe, the zoom, the drive on) ---- */
const KE = {
  name: '巨頭オ', ch: '看板', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L8x', 'L9', 'L9x']);
    const road = (o = {}) => { mountainRoad(c, t, { day: true }); c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#3c3c54'); c.restore(); grass(c, t, 150, { h: 30, n: 22 }); };
    if (b === 'L9x') { road(); oldSign(c, 230, 104, { txt: '巨頭オ' }); car(c, lerp(80, 300, sg(t, at(S, 'L9x', 1), lastSe(S))), 156, t, { v: 1 }); plate(c, 40, 34, 'ペンキがはがれただけ？', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 110 }; }
    if (b === 'L9') { road(); oldSign(c, 160, 104, { txt: '巨頭オ' }); return { z: 1.6 + 0.2 * sg(t, at(S, 'L9', 0), lastSe(S)), fx: 160, fy: 88 }; }
    if (b === 'L8x') { const mem = t < at(S, 'L8x', 2) - 0.3; road(); if (mem) { c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#f8d89c'); c.restore(); oldSign(c, 160, 104, { txt: 'この先　村', fresh: true }); plate(c, 40, 34, '子どものころに見た看板', '#f8e8b0'); } else { oldSign(c, 160, 104, { txt: '巨頭オ', peel: 0.3 }); plate(c, 40, 34, '残っていたのは、3つの文字', '#f8c8c8'); } return { z: 1.05, fx: 160, fy: 96 }; }
    road(); const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 1)); oldSign(c, 250, 104, { txt: '巨頭オ' }); car(c, lerp(-40, 120, k), 156, t, { v: k < 1 ? 1 : 0 });
    return { z: 1.03, fx: 180, fy: 110 };
  }
};

/* ---- KF: the village — silent; roofs fallen, windows broken, grass everywhere; yellowed newspapers in the mailbox; a towel on the pole; the inn — same sign, same bench, all aged; "is anyone here?"; the wind in the grass (moves: the pan, the papers, the towel, the call) ---- */
const KF = withCuts({
  name: '廃村', ch: '村', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L10y', 'L10x', 'L11']);
    if (b === 'L11') { inn(c, t, { ruin: true }); grass(c, t, 176, { h: 44, wind: 7 }); plate(c, 40, 34, '返事は、ない', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L10x') { inn(c, t, { ruin: true }); person(c, SOTA, 250, 168, { f: -1, flip: true }); grass(c, t, 180, { h: 26, n: 30 }); plate(c, 40, 34, 'あの夏の旅館', '#f8e8b0'); if (after(S, t, 'L10x', 2)) plate(c, 40, 108, 'すべてが、ひどく古びていた', '#c8d0d8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L10y') { bgF(c, '#5c5444'); R(c, 60, 40, 90, 120, '#6c5c48'); R(c, 80, 70, 50, 40, '#3c3024'); R(c, 84, 66, 42, 6, '#1c1814'); for (let i = 0; i < 5; i++) R(c, 86 + i * 2, 74 - i * 3, 38, 4, i % 2 ? '#c8bc8c' : '#d8cc9c'); L(c, 180, 50, 300, 50, '#8c8c8c', 2); const sw = Math.sin(t * 1.4) * 4; PF(c, [230, 50, 250, 50, 252 + sw, 90, 232 + sw, 90], '#c8c4b0'); plate(c, 40, 108, '何年分もの新聞', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    village(c, t, {}); grass(c, t, 176, { h: 34, off: t * 4 }); person(c, SOTA, 240, 172, { f: Math.floor(t * 3) % 4 }); plate(c, 40, 34, '静まりかえった村', '#f8e8b0'); if (after(S, t, 'L10', 3)) plate(c, 40, 108, '人の気配は、どこにもない', '#c8d0d8');
    return { z: 1.02 + 0.02 * sg(t, at(S, 'L10', 0), lastSe(S)), fx: 160, fy: 110 };
  }
}, [['S2', (c, t) => SC(c, t, { bg: ['#2c2c30', '#5c5c58'] })]]);

/* ---- KG: the head (midpoint turn) — he sits on the bench; the rice ball, his father's camera; a rustle behind; something round and big sticks out above the grass and rises; a human head, more than twice the size, on a thin neck and a thin body (moves: the sit, the rustle, the slow rise, the reveal) ---- */
const KG = {
  name: '大きな頭', ch: '村', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11x', 'L12', 'L12x']);
    if (b === 'L12x') { village(c, t, {}); kyoto(c, 160, 196, t, { s: 1.9, sw: 0.06 }); grass(c, t, 196, { h: 20, n: 30 }); plate(c, 196, 108, 'ふつうの倍以上', '#f8c8c8'); return { z: 1.02 + 0.02 * sg(t, at(S, 'L12x', 0), lastSe(S)), fx: 160, fy: 104 }; }
    if (b === 'L12') { village(c, t, {}); const k = sg(t, at(S, 'L12', 1), at(S, 'L12', 2) + 1.2); kyoto(c, 200, 176 + 70 * (1 - k), t, { s: 1.3, sw: 0 }); grass(c, t, 176, { h: 50 }); person(c, SOTA, 80, 180, { f: -1, expr: 'surprise' }); return { z: 1.02 + 0.02 * k, fx: 180, fy: 110 }; }
    inn(c, t, { ruin: true }); person(c, SOTA, 104, 146, { f: -1 }); const rs = after(S, t, 'L11x', 4); grass(c, t, 176, { h: 52, wind: rs ? 8 : 2 }); if (rs) { c.save(); c.globalAlpha = 0.6; for (let i = 0; i < 4; i++) L(c, 220 + i * 5, 130, 224 + i * 5 + Math.sin(t * 9 + i) * 4, 110, '#8c8458', 2); c.restore(); }
    plate(c, 40, 34, '縁台に腰を下ろす', '#f8e8b0'); if (after(S, t, 'L11x', 2)) plate(c, 40, 108, '父が、写真を撮ってくれた', '#f8f0c8');
    return { z: 1.03, fx: 140, fy: 110 };
  }
};

/* ---- KH: more of them — one, another; ten, more; then all at once they sway, right, left, without a sound (moves: the heads rising one by one, the unison sway) ---- */
const KH = {
  name: 'ゆらり', ch: '村', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L13x']);
    village(c, t, { dusk: true });
    if (b === 'L13') { headsInGrass(c, t, 11, sg(t, at(S, 'L13', 0), lastSe(S)), { sw: 0.05 }); grass(c, t, 176, { h: 44 }); plate(c, 40, 34, '一つ。また一つ。', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    headsInGrass(c, t, 11, 1, { sync: true, sw: 0.4 * sg(t, at(S, 'L13x', 0), at(S, 'L13x', 1)) }); grass(c, t, 176, { h: 44 }); if (after(S, t, 'L13x', 2)) plate(c, 40, 34, 'ゆらり。ゆらり。', '#f8c8c8'); if (after(S, t, 'L13x', 4)) plate(c, 40, 108, '声は、ひとつも出さずに', '#c8d0d8');
    return { z: 1.02 + 0.02 * sg(t, at(S, 'L13x', 0), lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- KI: the escape — he runs; grass rustling behind; the heads swaying right behind him; into the car, the engine; they close around; full throttle (moves: the run, the chase, the circle, the burst) ---- */
const KI = {
  name: '逃げる', ch: '逃走', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L14x']);
    village(c, t, { dusk: true });
    if (b === 'L14x') { const go = sg(t, at(S, 'L14x', 4), lastSe(S)); car(c, 160 + 200 * go * go, 138, t, { v: go > 0 ? 1 : 0, lights: true }); const k = sg(t, at(S, 'L14x', 2), at(S, 'L14x', 4)); headsInGrass(c, t, 6, 1, { xs: [40, 280, 70, 250, 100, 220], y: 176, sync: true, walk: true, dx: 0, s: 0.9 }); grass(c, t, 182, { h: 20, n: 30 }); plate(c, 40, 34, 'アクセルを、思いきり', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L14', 0), lastSe(S)); person(c, SOTA, 220, 176, { f: Math.floor(t * 8) % 4, expr: 'fear' }); headsInGrass(c, t, 4, 1, { xs: [40, 90, 130, 70], y: 180, sync: true, walk: true, dx: 50 * k, s: 0.9 }); grass(c, t, 184, { h: 22, n: 30, wind: 6 });
    return { z: 1.03, fx: 170, fy: 120 };
  }
};

/* ---- KJ: the mirror — in the rear-view mirror the crowd of heads follows down the road, not running, not walking; past the sign they stop dead and stand beside it, swaying, until the car is gone (moves: the mirror, the stop, the line at the sign) ---- */
const KJ = {
  name: 'バックミラー', ch: '逃走', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L15x']);
    if (b === 'L15x' && after(S, t, 'L15x', 2)) { mountainRoad(c, t, { day: true }); c.save(); c.globalAlpha = 0.4; R(c, 0, 0, W, H, '#3c2c3c'); c.restore(); oldSign(c, 228, 104, { txt: '巨頭オ' }); for (let i = 0; i < 6; i++) kyoto(c, 40 + i * 44, 178, t, { s: 0.7, sync: true, ph: 0, sw: 0.4 }); plate(c, 40, 44, '見えなくなるまで', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    const st = b === 'L15x'; carInside(c, t, { v: st ? 30 : 60 }); R(c, 60, 44, 200, 74, '#2c2c34'); R(c, 66, 50, 188, 62, '#9c9c98'); PF(c, [120, 112, 150, 56, 170, 56, 200, 112], '#6c6c68'); for (let i = 0; i < 6; i++) { const x = 100 + i * 24 + (i % 2) * 4, y = 96 + (i % 2) * 6, sw = Math.sin(t * 1.6) * 0.35; R(c, x - 2, y, 4, 16, '#3c3c38'); c.save(); c.translate(x, y); c.rotate(sw); E(c, 0, -10, 11, 12, '#d8c4a8'); R(c, -6, -12, 3, 2, '#1c1814'); R(c, 3, -12, 3, 2, '#1c1814'); c.restore(); } R(c, 158, 26, 4, 18, '#2c2c34'); plate(c, 40, 108, st ? '看板の前で、止まった' : '頭を振りながら、追ってくる', '#f8c8c8');
    return { z: 1.02, fx: 160, fy: 90 };
  }
};

/* ---- KK: home — that night, hands still shaking; what was it, where did the kind villagers go; sleepless, he opens the box of his father's things — the photos of that trip (moves: the lamp, the hands, the box lid) ---- */
const KK = {
  name: 'その夜', ch: '写真', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L16y', 'L16x']);
    nightRoom(c, t, { box: b === 'L16x' }); person(c, SOTA, 110, 160, { f: -1, expr: b === 'L16' ? 'fear' : 'sad', arm: b === 'L16x' ? 'reach' : null });
    if (b === 'L16') plate(c, 40, 34, '手のふるえが、止まらない', '#f8e8b0'); else if (b === 'L16y') plate(c, 40, 34, 'あれは、何だったのか', '#c8d0d8'); else plate(c, 40, 34, '父の遺品の箱', '#f8e8b0');
    return { z: 1.03, fx: 150, fy: 110 };
  }
};

/* ---- KL: the photo (the pause before the truth) — the boy on the bench with a rice ball, the old woman smiling; he looks a long time and notices: her head is big — twice the boy's; and the inn windows behind: villagers lined up, looking — every head big (moves: the photo, the slow zoom to her head, the windows fill) ---- */
const KL = {
  name: 'あの夏の写真', ch: '写真', bgm: 'dread',
  init(S) { S.tR = at(S, 'L18', 0) - 0.4; S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L17x', 'L18', 'L18x']);
    if (b === 'L18x') { const k = sg(t, at(S, 'L18x', 0), at(S, 'L18x', 2)); oldPhoto(c, t, { reveal: 1, win: k }); return { z: 1.5, fx: 120, fy: 80 }; }
    if (b === 'L18') { oldPhoto(c, t, { reveal: 1 }); return { z: 1.7, fx: 150, fy: 132 }; }
    oldPhoto(c, t, { reveal: b === 'L17x' ? 0.3 * sg(t, at(S, 'L17x', 1), lastSe(S)) : 0 }); 
    return { z: 1.1 + 0.3 * sg(t, at(S, 'L17x', 0), S.tR), fx: 150, fy: 100 };
  }
};
KL.bgmTrack = (S, tr) => { tr.mute = [S.tR - 1.4, S.tR + 0.6]; };

/* ---- KM: the note — they were already like that that summer; the boy noticed nothing; on the back, his father's hand: "never going back"; his father knew — and never spoke of the village again (moves: the flip, the words, the father's figure) ---- */
const KM = {
  name: '写真の裏', ch: '写真', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L19x', 'L20', 'L20x']);
    if (b === 'L20x') { fatherRoom(c, t, {}); person(c, CHICHI, 140, 166, { f: -1 }); c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#c89c5c'); c.restore(); plate(c, 40, 34, '父は、気づいていた', '#f8e8b0'); return { z: 1.03, fx: 150, fy: 110 }; }
    if (b === 'L20' || b === 'L19x') { oldPhoto(c, t, { back: true, note: b === 'L20' ? 'もう、二度と行かない' : '' }); return { z: 1.03, fx: 160, fy: 100 }; }
    oldPhoto(c, t, { reveal: 1, win: 1, y: 104, sc: 0.7 }); plate(c, 40, 34, '子どものソウタは、気づかなかった', '#c8d0d8');
    return { z: 1.0, fx: 160, fy: 120 };
  }
};

/* ---- KN: the words — "come again, when you're bigger"; maybe they were waiting for that child to grow up and come home; this story ends here (moves: her face, the sign at night, the waiting heads) ---- */
const KN = {
  name: '大きくなったら', ch: '結び', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L21x', 'L22']);
    if (b === 'L21') { OC(c, t, { bg: ['#2c2418', '#5c4c34'] }); plate(c, 40, 44, '大きくなったら、きっとね', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }
    mountainRoad(c, t, {}); oldSign(c, 160, 110, { txt: '巨頭オ' }); for (let i = 0; i < 5; i++) kyoto(c, 70 + i * 45, 152, t, { s: 0.6, sync: true, sw: 0.3, dark: true });
    if (b === 'L21x') plate(c, 40, 108, '帰ってくるのを、待っていた？', '#f8c8c8');
    return { z: 1.02 + 0.02 * sg(t, at(S, 'L21x', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- KO: about the legend — said to come from a post on an internet board; a short story, the strange sign and the big heads stayed in memory; 巨頭 originally means a big head; some say the village name wore away; many villages have vanished from maps (moves: the board, the card, the fading map) ---- */
const KO = {
  name: '噂の正体', ch: '噂について', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L23y', 'L23x']);
    if (b === 'L23x') { roadMap(c, t, { circle: 1 }); c.save(); c.globalAlpha = sg(t, at(S, 'L23x', 1), lastSe(S)) * 0.8; R(c, 190, 40, 50, 36, '#e8e0c8'); c.restore(); plate(c, 40, 108, '地図から消えた村', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 80 }; }
    if (b === 'L23y') { bgF(c, '#1c1814'); R(c, 100, 60, 120, 80, '#f0ece0'); TX(c, '巨頭', 144, 70, '#1c1410', 16, null); TX(c, '＝ 大きな頭', 120, 104, '#3c3428', 16, null); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#0c0c14'); R(c, 50, 40, 220, 120, '#e8e8e0'); R(c, 50, 40, 220, 14, '#5c6c8c'); for (let i = 0; i < 7; i++) R(c, 60, 66 + i * 12, 180 - (i * 23 % 60), 3, '#8c8c94'); plate(c, 40, 108, 'インターネットの掲示板', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- KP: the ending — if you find the sign on a narrow mountain road, go no further; in the grass, a big head may be waiting (moves: the road at dusk, the head in the grass, the iris out) ---- */
const KP = {
  name: 'ここまで', ch: '結び', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 3.0; },
  draw(c, t, S) {
    mountainRoad(c, t, { day: true }); c.save(); c.globalAlpha = 0.4; R(c, 0, 0, W, H, '#3c2c4c'); c.restore(); grass(c, t, 150, { h: 34, n: 24 }); oldSign(c, 160, 104, { txt: '巨頭オ' });
    if (after(S, t, 'L24', 3)) { const k = sg(t, at(S, 'L24', 3), at(S, 'L24', 4)); kyoto(c, 270, 152 + 30 * (1 - k), t, { s: 0.7, sw: 0.3 }); grass(c, t, 152, { h: 24, n: 10, off: 230 }); }
    return { z: 1.02 + 0.02 * sg(t, 0, S.dur), fx: 170, fy: 100 };
  }
};
KP.ending = true;
KP.bgmTrack = (S, tr) => { tr.fin = 3; };

/* ---- short-only ---- */
const SS1 = { name: '巨頭オ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { mountainRoad(c, t, { day: true }); c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#3c3c54'); c.restore(); grass(c, t, 150, { h: 30, n: 22 }); oldSign(c, 160, 104, { txt: '巨頭オ' }); return { z: 1.1 + 0.3 * sg(t, at(S, 'S1', 2), S.dur), fx: 160, fy: 92 }; } };
const SST = { name: '草むら', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { village(c, t, { dusk: true }); headsInGrass(c, t, 9, sg(t, 0, S.dur), { sw: 0.08 }); grass(c, t, 176, { h: 44 }); return { z: 1.03, fx: 160, fy: 110 }; } };
const SS2 = { name: 'ゆらり', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.5; }, draw(c, t, S) { village(c, t, { dusk: true }); const k = sg(t, 0, S.dur); headsInGrass(c, t, 7, 1, { sync: true, sw: 0.4, walk: true, s: 1 + 0.4 * k, y: 176 + 10 * k }); grass(c, t, 182, { h: 30 }); return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; } };

[KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KL, KM, KN, KO, KP, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
