/* ================= 都市伝説 #009 八尺様: scenes ================= */
const OJC = (c, t) => closeUp(c, t, rojinFace({ blink: blinkOf(t, 6) }), { bg: ['#1c1810', '#4c4030'], spk: 'oji' });
const HSC = (c, t) => closeUp(c, t, hasshakuFace({}), { bg: ['#d8dce0', '#8c9cac'], spk: 'hasshaku' });
const poText = (c, t, x, y) => { for (let i = 0; i < 4; i++) { const a = 0.4 + 0.6 * Math.max(0, Math.sin(t * 4 - i)); c.save(); c.globalAlpha = a; TX(c, 'ぽ', x + i * 20, y + Math.sin(t * 3 + i) * 2, '#f8f0f0', 16, null); c.restore(); } };
// the tatami room at night: the low table, a lamp
function tatami(c, t) { bgF(c, '#2c2418', t); R(c, 0, 120, W, 70, '#8c8458'); for (let x = 0; x < W; x += 54) R(c, x, 120, 2, 70, '#6c6440'); R(c, 0, 0, W, 16, '#1c140c'); R(c, 240, 30, 60, 60, '#3c3428'); for (let i = 0; i < 3; i++) R(c, 242 + i * 20, 32, 18, 56, '#d8d0b8'); R(c, 138, 130, 54, 6, '#6c5038'); R(c, 140, 136, 3, 10, '#4c3420'); R(c, 187, 136, 3, 10, '#4c3420'); glow(c, 160, 40, 80, 50, '#f8d890', 0.15); }

/* ---- YZ: cold open — "po, po, po"; a summer garden; a white hat gliding along the top of a hedge more than 2 m high; eight shaku: the tall woman who takes young men (moves: the hat glides, the measuring line rises, the figure appears) ---- */
const YZ = withCuts({
  name: '生け垣の上の帽子', ch: '噂', bgm: 'dread',
  init(S) { S.tHat = at(S, 'C1', 1) - 0.3; S.tHigh = at(S, 'C1', 2) - 0.3; S.tTall = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    if (t > S.tTall) { garden(c, t, { cicada: false }); dim(c, 0.35); hasshaku(c, t, 200, 150, { s: 1.1 }); L(c, 236, 150, 236, 47, '#f8e8b0'); L(c, 230, 47, 242, 47, '#f8e8b0'); if (t > at(S, 'C2', 1) - 0.3) plate(c, 248, 90, '八尺', '#f8e8b0'); return { z: 1.04 + 0.08 * sg(t, S.tTall, S.dur), fx: 200, fy: 90 }; }
    garden(c, t, {}); const x = lerp(80, 250, sg(t, 0.5, S.tTall)); if (t > 0.5) hatOnHedge(c, t, x, { shoulders: t > S.tHat }); if (t > S.tHigh) { L(c, 300, 62, 300, 118, '#f8e8b0'); plate(c, 210, 140 - 10, '2m以上', '#f8e8b0'); }
    return { z: 1.06, fx: 170, fy: 90 };
  }
}, [['M1', HSC]]);

/* ---- YA: what it is — a story from an internet board; eight shaku, about 2.4 m, against a person; many versions (moves: the two figures side by side, the measure) ---- */
const YA = {
  name: '八尺', ch: '八尺様とは', bgm: 'eerie',
  init(S) { S.tCmp = at(S, 'L1', 2) - 0.3; S.tVar = at(S, 'L1x', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tVar) { bgF(c, '#14141c', t); for (let i = 0; i < 3; i++) hasshaku(c, t, 90 + i * 70, 170, { s: 0.8 + i * 0.1, a: 0.3 + i * 0.25 }); plate(c, 40, 44, '話す人によって少しずつ違う', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    bgF(c, '#1c1c24', t); R(c, 0, 170, W, 20, '#2c2c34'); person(c, BOY, 120, 170, { k: 'ab', blink: blinkOf(t, 4) }); if (t > S.tCmp) { hasshaku(c, t, 200, 170, { s: 1.1 }); L(c, 236, 170, 236, 57, '#f8e8b0'); plate(c, 244, 100, '約2.4m', '#f8e8b0'); } else plate(c, 40, 44, '掲示板で広まった怪談', '#f8e8b0');
    return { z: 1.04, fx: 170, fy: 110 };
  }
};

/* ---- YB: the summer visit — a high-school boy alone at his grandparents' farmhouse; the hedge; on the veranda "po po po"; the hat moves along the hedge, the shoulders under it; it vanishes at the gap (moves: the bus leaves, cicadas, the hat glides, a pause, gone) ---- */
const YB = withCuts({
  name: '夏休み', ch: '祖父母の村', bgm: 'memory',
  init(S) { S.tHouse = at(S, 'L2x', 0) - 0.3; S.tPorch = at(S, 'L3', 0) - 0.3; S.tHat = at(S, 'L4', 1) - 0.3; S.tSh = at(S, 'L4x', 0) - 0.3; S.tGone = at(S, 'L5', 0) - 0.3; S.tThink = at(S, 'L5x', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tThink) { garden(c, t, {}); seatedFig(c, BOY, 40, 140, { k: 'bt', expr: 'shock', blink: blinkOf(t, 4) }); TX(c, '？', 50, 70, '#f8f8f0', 16, null); return { z: 1.1, fx: 120, fy: 96 }; }
    if (t > S.tHat) { garden(c, t, {}); seatedFig(c, BOY, 40, 140, { k: 'bh', expr: t > S.tSh ? 'shock' : 'normal', blink: blinkOf(t, 4) }); const x = lerp(110, 290, sg(t, S.tHat, S.tGone)); if (t < S.tGone + 0.4) hatOnHedge(c, t, x, { shoulders: t > S.tSh }); return { z: 1.06, fx: 170, fy: 90 }; }
    if (t > S.tPorch) { garden(c, t, {}); seatedFig(c, BOY, 40, 140, { k: 'bp', blink: blinkOf(t, 4) }); return { z: 1.08, fx: 120, fy: 100 }; }
    if (t > S.tHouse) { garden(c, t, {}); person(c, OBA, 30, 150, { k: 'bo', expr: 'smile' }); person(c, BOY, 140, 160, { k: 'bb', f: Math.floor(t * 4) & 3 }); return { z: 1.04, fx: 160, fy: 96 }; }
    villageRoad(c, t, {}); person(c, BOY, lerp(40, 160, sg(t, 0.5, S.tHouse)), 158, { k: 'bw', f: Math.floor(t * 4) & 3 }); yearFlash(c, t, 0.4, '夏', 216, 10, '夏休み');
    return { z: 1.04, fx: 140, fy: 100 };
  }
}, [['M2', HSC]]);

/* ---- YC: that night — the grandfather's face changes: "taller than the hedge?"; the phone call, the grandmother holding his hand; the legend of the village; the jizo at the borders (moves: the lamp, the phone cord, the map with four jizo) ---- */
const YC = withCuts({
  name: '祖父の顔色', ch: '八尺様の言い伝え', bgm: 'eerie',
  init(S) { S.tCall = at(S, 'L7', 0) - 0.3; S.tTell = at(S, 'L8', 0) - 0.3; S.tJizo = at(S, 'L8x', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tJizo) { bgF(c, '#1c2418', t); E(c, 160, 100, 110, 60, '#3c5c3c'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6; jizo(c, 160 + Math.cos(a) * 104, 104 + Math.sin(a) * 54, 0.5); } hatOnHedge(c, t, 160 + Math.sin(t) * 20, {}); if (t > at(S, 'L8x', 4) - 0.3) plate(c, 40, 30 + 14, '魅入られた者は逃げられない', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (t > S.tTell) { tatami(c, t); seatedFig(c, OJI, 110, 160, { k: 'ct', blink: blinkOf(t, 6) }); seatedFig(c, BOY, 220, 160, { k: 'cb', flip: true, expr: 'sad' }); return { z: 1.08, fx: 160, fy: 110 }; }
    if (t > S.tCall) { tatami(c, t); person(c, OJI, 70, 160, { k: 'cc', arm: 'hold' }); R(c, 40, 118, 24, 14, '#2c2c2c'); seatedFig(c, OBA, 232, 160, { k: 'co', flip: false, expr: 'sad' }); seatedFig(c, BOY, 266, 160, { k: 'cb2', flip: true, expr: 'sad' }); return { z: 1.06, fx: 150, fy: 110 }; }
    tatami(c, t); seatedFig(c, OJI, 110, 160, { k: 'c0', blink: blinkOf(t, 6), expr: t > at(S, 'L6', 1) - 0.3 ? 'shock' : 'normal' }); seatedFig(c, BOY, 220, 160, { k: 'c0b', flip: true, blink: blinkOf(t, 4) });
    return { z: 1.06, fx: 160, fy: 110 };
  }
}, [['N1', OJC]]);

/* ---- YD: the sealed room — newspaper over the windows, salt in the corners, a small Buddha; "don't come out until seven"; night; tapping on the glass, two floors up; "po po po"; the grandfather's voice at the door; the clock says two; ears covered until morning; seven: the real grandfather, the salt turned black (moves: the paper breathes, the knocks, the door glow, the clock, the salt darkens) ---- */
const YD = withCuts({
  name: '盛り塩の部屋', ch: '朝の七時まで', bgm: 'chase',
  init(S) { S.tNight = at(S, 'L10', 0) - 0.3; S.tKnock = at(S, 'L11', 0) - 0.3; S.tHigh = at(S, 'L12', 0) - 0.3; S.tDoor = Math.min(at(S, 'L13', 0), at(S, 'T2', 0)) - 0.3; S.tStop = at(S, 'L14', 2) - 0.3; S.tTwo = Math.min(at(S, 'L14x', 0), at(S, 'T2', 3)) - 0.3; S.tWait = at(S, 'L15', 0) - 0.3; S.tMorn = at(S, 'L16', 0) - 0.3; S.tSalt = at(S, 'L16', 5) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const clock = (txt) => { R(c, 140, 40, 60, 24, '#0c0c0c'); TX(c, txt, 150, 44, '#f84040', 16, null); };
    if (t > S.tMorn) { sealedRoom(c, t, { black: t > S.tSalt }); R(c, 226, 46, 48, 80, '#f8e8b0'); person(c, OJI, 250, 128, { k: 'dm', expr: 'smile' }); seatedFig(c, BOY, 110, 150, { k: 'dmb', blink: blinkOf(t, 4) }); clock('7:00'); if (t > S.tSalt && t < at(S, 'L16x', 0) - 0.3) plate(c, 40, 100, '真っ黒な盛り塩', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 110 }; }
    if (t > S.tWait) { sealedRoom(c, t, { knock: true, door: true }); seatedFig(c, BOY, 110, 150, { k: 'dw', arm: 'up', expr: 'sad' }); dim(c, 0.45); clock('3:00'); return { z: 1.1, fx: 160, fy: 120 }; }
    if (t > S.tTwo) { sealedRoom(c, t, { door: true }); seatedFig(c, BOY, 110, 150, { k: 'd2', expr: 'shock' }); dim(c, 0.4); clock('2:00'); return { z: 1.12 + 0.06 * sg(t, S.tTwo, S.tWait), fx: 175, fy: 70 }; }
    if (t > S.tDoor) { sealedRoom(c, t, { door: true }); seatedFig(c, BOY, 110, 150, { k: 'dd', expr: 'normal', blink: blinkOf(t, 4) }); dim(c, 0.4); return { z: 1.08, fx: 220, fy: 100 }; }
    if (t > S.tHigh) { VG(c, 0, 0, W, 190, ['#04040c', '#0c0c1c', '#14142a']); R(c, 100, 40, 140, 150, '#3c3428'); R(c, 140, 60, 50, 40, '#d8d0b8'); for (let i = 0; i < 3; i++) R(c, 100, 100 + i * 30, 140, 2, '#2c241c'); R(c, 0, 170, W, 20, '#1c1c14'); L(c, 260, 60, 260, 170, '#f8e8b0'); plate(c, 40, 44, '二階の窓', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (t > S.tKnock) { sealedRoom(c, t, { knock: true }); seatedFig(c, BOY, 110, 150, { k: 'dk', expr: 'shock' }); dim(c, 0.4); clock('1:00'); return { z: 1.06 + 0.04 * sg(t, S.tKnock, S.tHigh), fx: 90, fy: 80 }; }
    if (t > S.tNight) { sealedRoom(c, t, {}); seatedFig(c, BOY, 110, 150, { k: 'dn', blink: blinkOf(t, 4) }); dim(c, 0.35 * sg(t, S.tNight, S.tNight + 3)); if (t > at(S, 'L10x', 0) - 0.3) { person(c, OBA, 250, 128, { k: 'do', expr: 'sad' }); R(c, 236, 88, 10, 8, '#f0ece0'); } return { z: 1.06, fx: 160, fy: 110 }; }
    sealedRoom(c, t, {}); person(c, OJI, 250, 128, { k: 'd0', blink: blinkOf(t, 6) }); seatedFig(c, BOY, 110, 150, { k: 'd0b', blink: blinkOf(t, 4) });
    return { z: 1.06, fx: 180, fy: 110 };
  }
}, [['N2', OJC], ['M3', HSC]]);
// the cut after the night: the face under the brim
const YH0 = { name: '帽子の下', bgm: null, init(S) { S.dur = 4.2; }, draw(c, t, S) { horrorCloseup(c, t, hasshakuFace({ dark: true }), [[19, 21], [29, 21]], S.dur); return { z: 1, fx: 160, fy: 120, sx: t < 0.5 ? Math.round(Math.sin(t * 90) * 2) : 0 }; } };

/* ---- YE: the escape — relatives' cars front and back; "don't look up"; head down; "po po po" keeping pace; one glance: the white dress walking beside the car, the face above the window; the arms swaying; past the border jizo, the voice stops (moves: the convoy rolls, the figure strides, the jizo passes, silence) ---- */
const YE = withCuts({
  name: '車の列', ch: '村を出る', bgm: 'chase',
  init(S) { S.tRoll = at(S, 'L18', 0) - 0.3; S.tGrass = at(S, 'L18x', 0) - 0.3; S.tVoice = at(S, 'L19', 0) - 0.3; S.tPace = at(S, 'L20', 0) - 0.3; S.tLook = at(S, 'L21', 0) - 0.3; S.tArms = at(S, 'L21x', 0) - 0.3; S.tPass = at(S, 'L22', 0) - 0.3; S.tCut = at(S, 'L22', 1) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const convoy = (v) => [[60, '#5c6c7c'], [140, '#e8e4d8'], [220, '#7c5c4c']];
    if (t > S.tPass) { const jx = lerp(320, 40, sg(t, S.tPass, S.tCut + 1)); villageRoad(c, t, { v: 60, jizo: jx, cars: convoy() }); if (t < S.tCut) hasshaku(c, t, 180, 150, { s: 1.0, a: 1 - sg(t, S.tCut - 0.6, S.tCut) }); return { z: 1.04, fx: 160, fy: 110 }; }
    if (t > S.tArms) { carIn(c, t); for (let i = 0; i < 2; i++) { const sw = Math.sin(t * 2 + i * 1.5) * 18; L(c, 120 + i * 80, 24, 120 + i * 80 + sw, 110, '#f0f0ec', 7); E(c, 120 + i * 80 + sw, 112, 5, 6, '#e8d8c8'); } R(c, 40, 150, 240, 40, '#3c3c44'); dim(c, 0.2); return { z: 1.06, fx: 160, fy: 90 }; }
    if (t > S.tLook) { villageRoad(c, t, { v: 60 }); hasshaku(c, t, 250, 128, { s: 1 }); convoy().forEach(([x, col]) => car(c, x - 40, 158, col)); return { z: 1.08, fx: 190, fy: 80 }; }
    if (t > S.tPace) { carIn(c, t); seatedFig(c, BOY, 150, 214, { s: 2, k: 'ep', expr: 'shock' }); return { z: 1.1, fx: 160, fy: 110 }; }
    if (t > S.tVoice) { carIn(c, t); seatedFig(c, BOY, 150, 214, { s: 2, k: 'ev', expr: 'sad', blink: 2 }); poText(c, t, 200, 60); return { z: 1.08, fx: 160, fy: 110 }; }
    if (t > S.tGrass) { villageRoad(c, t, { v: 80, cars: convoy() }); return { z: 1.04, fx: 160, fy: 100 }; }
    if (t > S.tRoll) { carIn(c, t); villageRoadMini(c, t); seatedFig(c, BOY, 150, 214, { s: 2, k: 'er', expr: 'sad', blink: 2 }); return { z: 1.08, fx: 160, fy: 110 }; }
    villageRoad(c, t, {}); for (let i = 0; i < 3; i++) person(c, KIN[i], 100 + i * 80, 142, { k: 'ek' + i }); [[30, '#5c6c7c'], [110, '#e8e4d8'], [190, '#7c5c4c']].forEach(([x, col]) => car(c, x, 158, col)); if (t > at(S, 'L17', 2) - 0.3) plate(c, 40, 44, '真ん中の車に少年', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 110 };
  }
}, [['N4', OJC], ['M4', HSC]]);
function carIn(c, t) { bgF(c, '#2c2c34', t); R(c, 30, 24, 260, 96, '#8cacc8'); villageRoadMini(c, t); R(c, 30, 24, 260, 4, '#1c1c24'); R(c, 156, 24, 8, 96, '#1c1c24'); R(c, 0, 120, W, 70, '#3c3c44'); R(c, 40, 126, 240, 40, '#5c5c64'); }
function villageRoadMini(c, t) { c.save(); c.beginPath(); c.rect(30, 28, 260, 92); c.clip(); c.translate(0, -10); villageRoad(c, t, { v: 60 }); c.restore(); }

/* ---- YF: years later — never go back, not even for the funeral; the charm; a phone call; one jizo at the border broken; no one knows what became of him (moves: the city room, the phone rings, the cracked jizo) ---- */
const YF = {
  name: '壊れた地蔵', ch: 'それから', bgm: 'requiem',
  init(S) { S.tCharm = at(S, 'L23x', 0) - 0.3; S.tYears = at(S, 'L24', 0) - 0.3; S.tBroken = at(S, 'L25', 0) - 0.3; S.tEnd = at(S, 'L26', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tEnd) { garden(c, t, { cicada: false }); dim(c, 0.4); if (t > at(S, 'L26x', 0) - 0.3) hatOnHedge(c, t, 160 + Math.sin(t * 0.5) * 60, {}); return { z: 1.04, fx: 160, fy: 90 }; }
    if (t > S.tBroken) { villageRoad(c, t, {}); jizo(c, 160, 150, 1.6); L(c, 150, 100, 170, 130, '#2c2c2c', 2); L(c, 170, 130, 158, 146, '#2c2c2c', 2); R(c, 172, 140, 14, 8, '#a8a8a0'); return { z: 1.1, fx: 160, fy: 110 }; }
    if (t > S.tYears) { bgF(c, '#1c1c24', t); R(c, 0, 130, W, 60, '#3c3c44'); R(c, 200, 100, 40, 30, '#2c2c2c'); R(c, 204, 92, 32, 8, '#3c3c3c'); if (Math.floor(t * 4) % 2) TX(c, '♪', 244, 80, '#f8e8b0', 16, null); person(c, BOY, 140, 150, { k: 'fy', arm: 'hold', s: 1.15, blink: blinkOf(t, 5) }); R(c, 152, 92, 4, 10, '#2c2c2c'); return { z: 1.06, fx: 170, fy: 110 }; }
    if (t > S.tCharm) { bgF(c, '#1c1c24', t); R(c, 140, 70, 40, 60, '#c83c3c'); R(c, 144, 74, 32, 52, '#d84c4c'); TX(c, '守', 152, 90, '#f8e8b0', 16, null); return { z: 1.1, fx: 160, fy: 100 }; }
    villageRoad(c, t, {}); car(c, lerp(120, 330, sg(t, 0.5, S.tCharm)), 158, '#e8e4d8'); person(c, OJI, 60, 175, { k: 'fo', expr: 'sad' });
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- YG: why it frightens — spread on the boards, now one of the best-known tales; the hat, the white dress, the voice; a night when even family voices lie; a nostalgic summer village with something in it (moves: drawings pile up, the voice, the empty road) ---- */
const YG = {
  name: 'なぜ怖いのか', ch: '夏の暗がり', bgm: 'eerie',
  init(S) { S.tPics = at(S, 'L27x', 0) - 0.3; S.tWhy = at(S, 'L28', 0) - 0.3; S.tNight = at(S, 'L28x', 0) - 0.3; S.tVillage = at(S, 'L29', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tVillage) { garden(c, t, {}); if (t > at(S, 'L29', 2) - 0.3) hatOnHedge(c, t, 230, {}); return { z: 1.04, fx: 170, fy: 90 }; }
    if (t > S.tNight) { sealedRoom(c, t, { door: true }); dim(c, 0.5); seatedFig(c, BOY, 110, 150, { k: 'gn', arm: 'up', expr: 'sad' }); return { z: 1.06, fx: 160, fy: 110 }; }
    if (t > S.tWhy) { villageRoad(c, t, { jizo: 160 }); dim(c, 0.3); return { z: 1.04, fx: 160, fy: 100 }; }
    bgF(c, '#1c1c24', t); const n = t > S.tPics ? Math.min(6, 1 + Math.floor(sg(t, S.tPics, S.tPics + 3) * 6)) : 2; for (let i = 0; i < n; i++) { const x = 30 + (i % 3) * 94, y = 30 + Math.floor(i / 3) * 70; R(c, x, y, 80, 60, '#f0ece0'); hasshaku(c, t, x + 40, y + 58, { s: 0.45 }); }
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- YM: if you see the hat this summer — po po po — do not turn around (moves: dusk, the hat glides, the dim) ---- */
const YM = withCuts({
  name: '振り向かないで', ch: 'おわりに', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 1.0; S.dur = 1e9; },
  draw(c, t, S) { garden(c, t, { night: true }); hatOnHedge(c, t, 80 + ((t * 18) % 220), {}); dim(c, 0.25 * sg(t, 3, 14)); return { z: 1.06, fx: 170, fy: 90 }; }
}, [['M5', HSC]]);

/* ---- SS1 / SS2: Short & TikTok bookends ---- */
const SS1 = { name: '白い帽子', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { garden(c, t, {}); hatOnHedge(c, t, lerp(90, 260, sg(t, 0.3, S.dur)), { shoulders: t > at(S, 'S1', 2) - 0.3 }); if (t > at(S, 'S1', 2) - 0.3) { L(c, 300, 62, 300, 118, '#f8e8b0'); plate(c, 210, 130, '2m以上', '#f8e8b0'); } return { z: 1.08, fx: 170, fy: 90 }; } };
const SS2 = { name: '夏休み', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { villageRoad(c, t, {}); person(c, BOY, lerp(40, 160, sg(t, 0.3, S.dur)), 158, { k: 's2', f: Math.floor(t * 4) & 3 }); return { z: 1.04, fx: 140, fy: 100 }; } };
