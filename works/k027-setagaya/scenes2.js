/* ================= 記録 #027 世田谷一家殺害事件: scenes ================= */
const clue = (c, x, y, txt, col = '#f8e8b0') => { R(c, x - 4, y - 4, 76, 26, '#1c1c24'); R(c, x - 4, y - 4, 76, 2, col); TX(c, txt, x, y, col, 16, null); };

/* ---- GZ: cold open — December 30, 2000, late at night: the house by the park; four windows go dark; the clues left behind; 25 years, still unsolved (moves: the windows dim one by one, the clue cards, the year counter) ---- */
const GZ = {
  name: '大晦日の家', ch: '事件', bgm: 'eerie',
  init(S) { S.tLost = at(S, 'C0', 3) - 0.3; S.tClues = at(S, 'C1', 0) - 0.3; S.tStay = at(S, 'C1', 4) - 0.3; S.tYears = at(S, 'C2', 1) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tYears) { bgF(c, '#0c0c14', t); plate(c, 100, 70, '事件から25年', '#f8e8b0'); lights4(c, t, 115, 130); if (t > at(S, 'C2', 2) - 0.3) stamp(c, t, at(S, 'C2', 2) - 0.2, 160, 110, '未解決', 90); return { z: 1.04, fx: 160, fy: 100 }; }
    if (t > S.tStay) { study(c, t, { text: '' }); R(c, 260, 130, 24, 14, '#e8e0d0'); return { z: 1.08 + 0.04 * sg(t, S.tStay, S.tYears), fx: 190, fy: 96 }; }
    if (t > S.tClues) { bgF(c, '#14141c', t); const cs = ['指紋', '血液', '遺留品']; for (let i = 0; i < 3; i++) if (t > at(S, 'C1', 1 + Math.min(i, 1)) - 0.3 + (i === 1 ? 0.6 : 0)) clue(c, 40 + i * 90, 80, cs[i]); fingerprint(c, 76, 140, 16); return { z: 1.04, fx: 160, fy: 100 }; }
    const k = t > S.tLost ? sg(t, S.tLost, S.tLost + 2.5) : 0, n = Math.floor(k * 4.99);
    house(c, t, { night: true, lit: [n < 1, n < 2, n < 3, n < 4] }); yearFlash(c, t, 0.4, '2000', 216, 10, '12月30日');
    return { z: 1.04 + 0.05 * sg(t, 0, S.dur), fx: 200, fy: 90 };
  }
};

/* ---- GA: the family and the house — Kamisoshigaya 3-chome, next to Soshigaya Park; the land already bought for the park; a family of four (lights); the father's colour work, the mother's school; a four-level two-family house; the loft ladder (moves: the lights, colour swatches, the cut-away lights up level by level) ---- */
const GA = {
  name: '公園の隣の家', ch: '一家と家', bgm: 'memory',
  init(S) { S.tLand = at(S, 'L1b', 0) - 0.3; S.tFam = at(S, 'L2', 0) - 0.3; S.tDad = at(S, 'L3', 0) - 0.3; S.tMom = at(S, 'L4', 0) - 0.3; S.tGran = at(S, 'L4', 2) - 0.3; S.tHouse = at(S, 'L5', 0) - 0.3; S.tTwo = at(S, 'L5', 5) - 0.3; S.tLadder = at(S, 'L5b', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tLadder) { crossSection(c, t, { hl: 0, ladder: true }); return { z: 1.1, fx: 160, fy: 70 }; }
    if (t > S.tTwo) { house(c, t, {}); R(c, 204, 50, 2, 80, '#5c5c64'); plate(c, 40, 44, '二世帯住宅', '#f8e8b0'); return { z: 1.08, fx: 205, fy: 90 }; }
    if (t > S.tHouse) { const lv = Math.min(3, Math.floor(sg(t, at(S, 'L5', 1) - 0.3, at(S, 'L5', 4)) * 4)); crossSection(c, t, { hl: 3 - lv }); return { z: 1.04, fx: 160, fy: 90 }; }
    if (t > S.tMom) { bgF(c, '#2c2820', t); R(c, 60, 110, 200, 8, '#6c4c2c'); for (let i = 0; i < 5; i++) { R(c, 74 + i * 38, 100, 24, 10, '#f0ece0'); R(c, 76 + i * 38, 102, 18, 1, '#5c5c5c'); } R(c, 90, 40, 140, 44, '#2c4c3c'); TX(c, 'あいうえお', 120, 54, '#f0ece0', 16, null); if (t > S.tGran) { house(c, t, {}); plate(c, 40, 44, '隣に母親の実母', '#f8e8b0'); } return { z: 1.06, fx: 160, fy: 96 }; }
    if (t > S.tDad) { bgF(c, '#1c1c24', t); const cols = ['#c83c3c', '#3c6cc8', '#3cac6c', '#e8c83c', '#8c4cac', '#e87c2c']; for (let i = 0; i < 6; i++) { const k = sg(t, S.tDad + 0.5 + i * 0.3, S.tDad + 0.9 + i * 0.3); R(c, 50 + i * 38, 70 + (1 - k) * 40, 30, 50, cols[i]); } if (t > at(S, 'L3', 4) - 0.3) plate(c, 40, 44, '企業のイメージカラー', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tFam) { bgF(c, '#14141c', t); lights4(c, t, 115, 70); const ag = ['44', '41', '8', '6']; for (let i = 0; i < 4; i++) if (t > at(S, 'L2', [2, 4, 5, 6][i]) - 0.3) TX(c, ag[i], 106 + i * 30, 96 + (i > 1 ? 14 : 0), '#c8c8e0', 16, null); return { z: 1.06, fx: 160, fy: 90 }; }
    house(c, t, {}); if (t > S.tLand) plate(c, 40, 44, '公園を広げるための土地', '#f8e8b0'); else plate(c, 40, 44, '世田谷区上祖師谷三丁目', '#f8e8b0');
    return { z: 1.04 + 0.05 * sg(t, 0, S.tFam), fx: 150, fy: 100 };
  }
};

/* ---- GB: December 30 — 6 p.m. shopping; 7 p.m. a phone call to the grandmother; 9:38 TV on the daughter's PC; e-mails after 10; 11:30 a heavy thud next door; that night; the next morning, New Year's Eve, the grandmother finds them (moves: the clock, the phone, the screen glow, the thud, the lights go out, grey morning) ---- */
const GB = {
  name: '12月30日', ch: 'その夜', bgm: 'eerie',
  init(S) { S.t7 = at(S, 'L7', 0) - 0.3; S.t938 = at(S, 'L8', 0) - 0.3; S.t10 = at(S, 'L8b', 0) - 0.3; S.t1130 = at(S, 'L9', 0) - 0.3; S.tNight = at(S, 'L10', 0) - 0.3; S.tFound = at(S, 'L11', 0) - 0.3; S.tNews = at(S, 'L11b', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const clock = (txt) => { R(c, 230, 34, 70, 26, '#0c0c0c'); TX(c, txt, 238, 39, '#f84040', 16, null); };
    if (t > S.tNews) { house(c, t, { dawn: true }); dim(c, 0.3); plate(c, 40, 44, '20世紀最後の日', '#f8e8b0'); lights4(c, t, 115, 150); return { z: 1.04, fx: 170, fy: 100 }; }
    if (t > S.tFound) { house(c, t, { dawn: true }); yearFlash(c, t, S.tFound + 0.2, '31日', 216, 10, '午前10時40分'); return { z: 1.04, fx: 190, fy: 96 }; }
    if (t > S.tNight) { bgF(c, '#06060c', t); lights4(c, t, 115, 110, { out: Math.floor(sg(t, S.tNight + 0.4, S.tNight + 3) * 4.99) }); return { z: 1.02, fx: 160, fy: 110 }; }
    if (t > S.t1130) { house(c, t, { night: true, lit: [0, 1, 0, 0] }); clock('23:30'); if (t > at(S, 'L9', 2) - 0.3) plate(c, 40, 80, 'ドスン', '#f8c8c8'); return { z: 1.06, fx: 200, fy: 96, sx: t - at(S, 'L9', 2) > -0.3 && t - at(S, 'L9', 2) < 0.2 ? 2 : 0 }; }
    if (t > S.t10) { study(c, t, {}); clock('22:38'); R(c, 170, 80, 26, 18, '#f8f8f0'); PF(c, [170, 80, 183, 90, 196, 80], '#c8c8c0'); return { z: 1.06, fx: 190, fy: 96 }; }
    if (t > S.t938) { study(c, t, {}); clock('21:38'); TX(c, 'TV', 186, 82, '#f8f8f0', 16, null); return { z: 1.06, fx: 190, fy: 96 }; }
    if (t > S.t7) { house(c, t, { night: true, lit: [1, 1, 1, 1] }); clock('19:00'); R(c, 60, 70, 20, 30, '#2c2c34'); R(c, 64, 74, 12, 8, '#8cb0d0'); return { z: 1.04, fx: 160, fy: 96 }; }
    bgF(c, '#1c1c2c', t); R(c, 0, 120, W, 70, '#3c3c44'); for (let i = 0; i < 5; i++) { R(c, 20 + i * 64, 50, 50, 70, ['#5c4c3c', '#4c5c6c', '#6c5c4c', '#4c4c5c', '#5c5c4c'][i]); R(c, 26 + i * 64, 60, 38, 24, '#f8e8a0'); } lights4(c, t, lerp(40, 160, sg(t, 0.5, 4)), 140); clock('18:00');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- GC: the way in — the mezzanine bathroom window on the park side, 3.3 m up, unlocked; footprints below, a broken branch (moves: the measuring line, the marks appear) ---- */
const GC = {
  name: '浴室の窓', ch: '侵入経路', bgm: 'pulse',
  init(S) { S.tHigh = at(S, 'L12', 3) - 0.3; S.tLock = at(S, 'L12', 5) - 0.3; S.tMarks = at(S, 'L12b', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    windowWall(c, t, { measure: t > S.tHigh, marks: t > S.tMarks }); if (t > S.tHigh && t < S.tMarks) plate(c, 230, 100, '約3.3m', '#f8e8b0'); if (t > S.tLock && t < S.tMarks) plate(c, 40, 44, '鍵はかかっていなかった', '#f8e8b0'); if (t > S.tMarks) plate(c, 40, 44, '足跡　折れた枝', '#f8e8b0');
    return { z: 1.06 + 0.04 * sg(t, 0, S.dur), fx: 220, fy: 90 };
  }
};

/* ---- GD: the turn — what the culprit did next: the fridge, four ice-cream cups crushed by hand; the first-aid box and plaster; drawers opened bottom-up, cards sorted; papers in the bathtub; a nap on the sofa; a cup with saliva, the beer untouched; the PC at 1:18 a.m.; ten hours, or gone by night (moves: the fridge light, cups appear, drawers slide, the screen, the clock) ---- */
const GD = {
  name: '犯人の行動', ch: '犯人が残したもの', bgm: 'dread',
  init(S) { S.tFridge = at(S, 'L14', 0) - 0.3; S.tCups = at(S, 'L14b', 0) - 0.3; S.tAid = at(S, 'L15', 0) - 0.3; S.tDraw = at(S, 'L16', 0) - 0.3; S.tTub = at(S, 'L16b', 0) - 0.3; S.tNap = at(S, 'L17', 0) - 0.3; S.tCup = at(S, 'L17b', 0) - 0.3; S.tBeer = at(S, 'L17b', 2) - 0.3; S.tPC = at(S, 'L18', 0) - 0.3; S.tHours = at(S, 'L18b', 0) - 0.3; S.tNight = at(S, 'L18b', 4) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tNight) { bgF(c, '#06060c', t); house(c, t, { night: true, lit: [0, 0, 0, 0] }); shadow(c, SLIM, lerp(150, 60, sg(t, S.tNight, S.dur)), 150, { k: 'gn', f: Math.floor(t * 4) & 3, flip: true }); return { z: 1.04, fx: 160, fy: 100 }; }
    if (t > S.tHours) { bgF(c, '#0c0c14', t); E(c, 160, 96, 44, 44, '#e8e4d8'); E(c, 160, 96, 40, 40, '#1c1c24'); const a = sg(t, S.tHours, S.tNight) * Math.PI * 2 * 0.83; L(c, 160, 96, 160 + Math.sin(a) * 34, 96 - Math.cos(a) * 34, '#f8e8b0', 2); L(c, 160, 96, 160 + Math.sin(a / 12 + 0.3) * 20, 96 - Math.cos(a / 12 + 0.3) * 20, '#f8e8b0', 3); plate(c, 40, 44, '10時間以上？', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tPC) { study(c, t, { text: '1:18' }); return { z: 1.1 + 0.05 * sg(t, S.tPC, S.tHours), fx: 195, fy: 92 }; }
    if (t > S.tCup) { kitchen(c, t, { cups: 0 }); R(c, 170, 82, 12, 14, '#c8d8e8'); if (t > S.tBeer) { for (let i = 0; i < 3; i++) R(c, 220 + i * 14, 76, 10, 20, i ? '#8c2c1c' : '#c8a83c'); TX(c, '手つかず', 216, 50, '#f8e8b0', 16, null); } return { z: 1.06, fx: 180, fy: 96 }; }
    if (t > S.tNap) { bgF(c, '#0c0c14', t); R(c, 60, 110, 200, 40, '#3c3c54'); R(c, 60, 90, 200, 24, '#4c4c64'); R(c, 60, 90, 14, 60, '#4c4c64'); R(c, 246, 90, 14, 60, '#4c4c64'); E(c, 160, 106, 40, 6, '#2c2c44'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (t > S.tTub) { bgF(c, '#1c2028', t); E(c, 160, 120, 90, 30, '#e8ecf0'); E(c, 160, 116, 82, 22, '#a8b4c0'); for (let i = 0; i < 8; i++) { const x = 100 + (i * 37) % 120, y = 108 + (i * 13) % 14; R(c, x, y, 18, 12, '#f0ece0'); R(c, x + 2, y + 3, 12, 1, '#8c8c8c'); } return { z: 1.06, fx: 160, fy: 110 }; }
    if (t > S.tDraw) { bgF(c, '#14141c', t); R(c, 80, 40, 120, 110, '#5c4430'); for (let i = 0; i < 4; i++) { const k = sg(t, S.tDraw + 0.4 + (3 - i) * 0.5, S.tDraw + 0.8 + (3 - i) * 0.5); R(c, 86 + k * 20, 46 + i * 26, 108, 22, '#7c5c40'); E(c, 140 + k * 20, 57 + i * 26, 3, 2, '#c8a048'); } if (t > at(S, 'L16', 2) - 0.3) for (let i = 0; i < 4; i++) R(c, 220 + (i % 2) * 34, 70 + Math.floor(i / 2) * 30, 28, 18, ['#3c6cc8', '#c83c3c', '#3c8c5c', '#e8c83c'][i]); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tAid) { kitchen(c, t, {}); R(c, 180, 70, 50, 30, '#f0ece0'); R(c, 200, 76, 10, 18, '#c81818'); R(c, 196, 82, 18, 6, '#c81818'); if (t > at(S, 'L15', 3) - 0.3) { R(c, 240, 86, 22, 8, '#e8c8a0'); R(c, 248, 86, 6, 8, '#d8b890'); } return { z: 1.08, fx: 200, fy: 90 }; }
    if (t > S.tCups) { kitchen(c, t, { open: true, cups: Math.min(4, 1 + Math.floor(sg(t, S.tCups, S.tCups + 2.5) * 4)) }); if (t > at(S, 'L14b', 2) - 0.3) plate(c, 140, 44, '手で握りつぶした', '#f8c8c8'); return { z: 1.08, fx: 190, fy: 96 }; }
    kitchen(c, t, { open: t > at(S, 'L14', 2) - 0.3 }); if (t > at(S, 'L14', 2) - 0.3) { R(c, 52, 66, 10, 18, '#c8a060'); E(c, 80, 96, 10, 8, '#a8c86c'); R(c, 66, 118, 18, 12, '#f0e8d8'); }
    return { z: 1.06, fx: 120, fy: 96 };
  }
};
// the cut after the house: a shadow in the dark, no face (the culprit is unknown)
const GH0 = { name: '影', bgm: null, init(S) { S.dur = 4.2; }, draw(c, t, S) { horrorCloseup(c, t, shadowHeadSpr(), [[18, 22], [29, 22]], S.dur); return { z: 1, fx: 160, fy: 120, sx: t < 0.5 ? Math.round(Math.sin(t * 90) * 2) : 0 }; } };

/* ---- GE: what was left — about 200,000 yen taken, the bankbook and jewellery left; the evidence board fills item by item; mass-produced goods; the Slazenger shoe, 4,530 pairs; type A, a man; a dozen fingerprints, no match (moves: items drop in one by one, the counter, the X) ---- */
const GE = {
  name: '遺留品', ch: '残された手がかり', bgm: 'pulse',
  init(S) { S.tMoney = at(S, 'L19', 0) - 0.3; S.tLeft = at(S, 'L19', 3) - 0.3; S.tItems = at(S, 'L20', 0) - 0.3; S.tMass = at(S, 'L20b', 0) - 0.3; S.tShoe = at(S, 'L21', 0) - 0.3; S.tCount = at(S, 'L21', 3) - 0.3; S.tBlood = at(S, 'L22', 0) - 0.3; S.tPrint = at(S, 'L22', 2) - 0.3; S.tNo = at(S, 'L22', 4) - 0.3; S.tDrug = at(S, 'L22b', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tDrug) { bgF(c, '#14141c', t); plate(c, 60, 60, '薬物反応なし', '#f8e8b0'); plate(c, 60, 100, 'たばこを吸わない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tBlood) { bgF(c, '#14141c', t); R(c, 50, 60, 16, 50, '#c8d8e8'); R(c, 52, 80, 12, 30, '#a82c2c'); TX(c, 'A型', 76, 70, '#f8e8b0', 16, null); TX(c, '男性', 76, 92, '#f8e8b0', 16, null); if (t > S.tPrint) fingerprint(c, 180, 90, 22); if (t > S.tNo) { L(c, 150, 60, 210, 120, '#f84040', 3); L(c, 210, 60, 150, 120, '#f84040', 3); TX(c, '前歴の記録と一致せず', 110, 140 - 10, '#f8c8c8', 16, null); } return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tShoe) { bgF(c, '#1c1c24', t); sneaker(c, 160, 100, 2.4); if (t > S.tCount) plate(c, 100, 140 - 10, Math.floor(lerp(0, 4530, sg(t, S.tCount + 0.3, S.tCount + 2))) + '足', '#f8e8b0'); else plate(c, 40, 44, 'スラセンジャー', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tMass) { bgF(c, '#2c2c34', t); for (let r = 0; r < 3; r++) { R(c, 20, 40 + r * 40, 280, 4, '#8c8c94'); for (let i = 0; i < 9; i++) itemIcon(c, (i + r) % 7, 30 + i * 30, 18 + r * 40); } plate(c, 40, 160 - 30, '大量生産の品', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tItems) { bgF(c, '#1c1c24', t); R(c, 20, 40, 280, 70, '#2c2c34'); let last = -1; for (let i = 0; i < 8; i++) { const ti = at(S, 'L20', Math.min(11, 3 + i + (i === 7 ? 1 : 0))) - 0.3; if (t > ti) { last = i; itemIcon(c, i, 48 + (i % 4) * 68, 52 + Math.floor(i / 4) * 40); } } if (last >= 0) plate(c, 110, 116, ITEMS[last], '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; }
    if (t > S.tLeft) { bgF(c, '#14141c', t); R(c, 60, 70, 60, 40, '#3c6c4c'); TX(c, '通帳', 70, 80, '#f0ece0', 16, null); R(c, 140, 76, 50, 30, '#c8a048'); E(c, 230, 90, 16, 16, '#e8e4f0'); E(c, 230, 90, 10, 10, '#a8a8c8'); plate(c, 40, 44, '持ち出されなかった', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    bgF(c, '#14141c', t); R(c, 110, 70, 100, 50, '#5c4430'); R(c, 110, 70, 100, 10, '#3c2c1c'); plate(c, 90, 140 - 10, 'およそ20万円', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 96 };
  }
};

/* ---- GF: who — DNA, Asian on the father's side and Mediterranean on the mother's; 2018: a slim man of 15 to his twenties; 2025: thirties; about 170 cm; day 100: a jizo by the river path, a mark like 六 (moves: the helix turns, the profile changes, the jizo) ---- */
const GF = {
  name: '犯人像', ch: '犯人像と地蔵', bgm: 'eerie',
  init(S) { S.tDNA = at(S, 'L23', 0) - 0.3; S.t18 = at(S, 'L24', 0) - 0.3; S.t25 = at(S, 'L24b', 0) - 0.3; S.tTall = at(S, 'L24c', 0) - 0.3; S.tJizo = at(S, 'L25', 0) - 0.3; S.tSix = at(S, 'L25b', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tSix) { bgF(c, '#14141c', t); jizo(c, 160, 140, 2); TX(c, '六', 152, 116, '#2c2c2c', 16, null); return { z: 1.1, fx: 160, fy: 110 }; }
    if (t > S.tJizo) { VG(c, 0, 0, W, 120, ['#8ca8c8', '#b8c8d8', '#e0e0d8']); R(c, 0, 120, W, 70, '#7c8c6c'); R(c, 0, 128, 120, 40, '#5c7c8c'); R(c, 130, 134, 190, 14, '#a8a090'); jizo(c, 150, 140, 1); yearFlash(c, t, S.tJizo + 0.3, '2001', 216, 10, '4月9日'); if (t > at(S, 'L25', 4) - 0.3) plate(c, 40, 44, '情報提供を求めています', '#f8e8b0'); return { z: 1.06, fx: 190, fy: 110 }; }
    if (t > S.tTall) { bgF(c, '#14141c', t); R(c, 0, 146, W, 3, '#3c3c48'); shadow(c, SLIM, 160, 146, { k: 'gt', col: '#5c5c70' }); L(c, 200, 88, 200, 146, '#f8e8b0'); TX(c, '約170cm', 210, 104, '#f8e8b0', 16, null); return { z: 1.1, fx: 170, fy: 110 }; }
    if (t > S.t18) { bgF(c, '#14141c', t); R(c, 0, 146, W, 3, '#3c3c48'); shadow(c, SLIM, 160, 146, { k: 'g18', col: '#5c5c70' }); if (t > S.t25) { yearFlash(c, t, S.t25 + 0.2, '2025', 216, 10, ''); plate(c, 40, 44, '30代の可能性', '#f8e8b0'); } else { yearFlash(c, t, S.t18 + 0.2, '2018', 216, 10, ''); plate(c, 40, 44, '15歳〜20代　細身', '#f8e8b0'); } return { z: 1.06, fx: 160, fy: 120 }; }
    bgF(c, '#0c0c18', t); helix(c, t, 110, 110); if (t > at(S, 'L23', 1) - 0.3) plate(c, 170, 70, '父方　アジア系', '#c8d8f8'); if (t > at(S, 'L23', 2) - 0.3) plate(c, 170, 104, '母方　地中海系', '#f8d0c0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- GG: the families — the bereaved found the Sora no Kai in 2009; April 27, 2010, the statute of limitations for murder abolished that same day; the reward; the house still standing, shown to the press in 2020 (moves: people gather, the stamp, the reward plates, the house) ---- */
const GG = {
  name: '遺族', ch: '時効の廃止', bgm: 'requiem',
  init(S) { S.tLaw = at(S, 'L27', 0) - 0.3; S.tReward = at(S, 'L28', 0) - 0.3; S.tHouse = at(S, 'L29', 0) - 0.3; S.t2020 = at(S, 'L29', 2) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.tHouse) { house(c, t, { dawn: true }); if (t > S.t2020) { yearFlash(c, t, S.t2020 + 0.2, '2020', 216, 10, ''); plate(c, 40, 44, '家の中を初めて公開', '#f8e8b0'); } return { z: 1.06, fx: 190, fy: 96 }; }
    if (t > S.tReward) { bgF(c, '#1c1814', t); R(c, 200, 34, 90, 110, '#f0ece0'); R(c, 200, 34, 90, 18, '#2c4c8c'); TX(c, '情報を', 214, 60, '#1c1c1c', 16, null); TX(c, 'お寄せ', 214, 80, '#1c1c1c', 16, null); TX(c, 'ください', 206, 100, '#1c1c1c', 16, null); R(c, 226, 122, 30, 14, '#2c2c2c'); plate(c, 40, 60, '捜査特別報奨金', '#f8e8b0'); if (t > at(S, 'L28', 3) - 0.3) plate(c, 60, 94, '＋ 民間の懸賞金', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tLaw) { bgF(c, '#1c1814', t); docPaper(c, 90, 30, 140, 100, '刑事訴訟法'); stamp(c, t, at(S, 'L27', 2) - 0.2, 200, 110, '時効廃止', 90); yearFlash(c, t, S.tLaw + 0.2, '2010', 216, 150 - 140, '4月27日'); return { z: 1.04, fx: 160, fy: 90 }; }
    bgF(c, '#1c1c24', t); const n = Math.min(5, 1 + Math.floor(sg(t, 0.5, 4) * 5)); R(c, 0, 148, W, 42, '#2c2c34'); for (let i = 0; i < n; i++) shadow(c, FAMILIES[i], 70 + i * 44, 150, { k: 'gf' + i, col: '#6c6c80' }); lights4(c, t, 115, 60); yearFlash(c, t, at(S, 'L26', 0) + 1, '2009', 216, 10, '宙の会');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- GM: still unsolved — fingerprints, DNA, evidence, and still no culprit; 25 years; the police still ask for information; prayers for the four (moves: the clue cards fade, the four lights, the slow dim) ---- */
const GM = {
  name: '25年', ch: 'おわりに', bgm: 'ending',
  init(S) { S.tAsk = at(S, 'L31', 0) - 0.3; S.tPray = at(S, 'L32', 0) - 0.3; S.tEnd = lastSe(S) + 1.0; S.dur = 1e9; },
  draw(c, t, S) {
    if (t > S.tPray) { house(c, t, { night: true, lit: [1, 1, 1, 1] }); lights4(c, t, 115, 160); dim(c, 0.25 * sg(t, S.tPray + 2, S.tPray + 14)); return { z: 1.06, fx: 180, fy: 100 }; }
    if (t > S.tAsk) { policeStation(c, t, { night: true }); plate(c, 40, 44, '情報提供を', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    bgF(c, '#0c0c14', t); const cs = ['指紋', 'DNA', '遺留品']; for (let i = 0; i < 3; i++) clue(c, 40 + i * 90, 70, cs[i]); TX(c, '？', 154 + Math.sin(t * 2) * 2, 120, '#c8c8e0', 16, null);
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- SS1 / SS2: Short & TikTok bookends ---- */
const SS1 = { name: '大晦日', ch: '', bgm: 'eerie', init(S) { S.tC = at(S, 'S1', 3) - 0.3; S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (t > S.tC) { bgF(c, '#14141c', t); const cs = ['指紋', '血液']; for (let i = 0; i < 2; i++) clue(c, 70 + i * 110, 70, cs[i]); if (t > at(S, 'S1', 6) - 0.3) stamp(c, t, at(S, 'S1', 6) - 0.2, 160, 120, '未解決', 90); return { z: 1.04, fx: 160, fy: 100 }; } house(c, t, { night: true, lit: [0, 0, 0, 0] }); return { z: 1.06, fx: 200, fy: 90 }; } };
const SS2 = { name: '公園の隣', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { house(c, t, { night: true, lit: [1, 1, 1, 1] }); yearFlash(c, t, 0.3, '2000', 216, 10, '12月30日'); return { z: 1.04 + 0.06 * sg(t, 0, S.dur), fx: 200, fy: 90 }; } };
