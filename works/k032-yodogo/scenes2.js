/* ================= 記録 #032 よど号ハイジャック事件: scenes ================= */
const RC = (c, t) => closeUp(c, t, radioFace({}), { bg: ['#1c2c1c', '#3c4c3c'], spk: 'kansei', talk: false });
const HC = (c, t) => closeUp(c, t, hijFace({}), { bg: ['#2c2c34', '#4c4c54'], spk: 'hannin', talk: false });
const MC = (c, t) => closeUp(c, t, manFace({ blink: blinkOf(t, 3) }), { bg: ['#4c5c3c', '#7c8c6c'], spk: 'otoko' });
const MAPPTS = { haneda: [240, 96], fuji: [226, 98], fukuoka: [154, 116], pyongyang: [106, 64], seoul: [114, 90], mirim: [112, 70] };

/* ---- YZ: cold open — March 31, 1970: the 727 above Mt Fuji; 122 passengers and nine men with swords, guns, bomb-like things (silhouettes); destination North Korea, four days (moves: clouds, the plane's drift, the count, the route) ---- */
const YZ = {
  name: '富士山の上空', ch: '事件', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { eaMap(c, t, { pts: [['羽田', ...MAPPTS.haneda], ['北朝鮮', 114, 54, '#f8c8c8']], route: [MAPPTS.haneda, [180, 80], [114, 54]], k: sg(t, S.t2 + 0.3, S.t2 + 3) }); if (t > at(S, 'C2', 2) - 0.3) plate(c, 40, 110, '日本初のハイジャック', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (t > S.t1) { cabin(c, t, { dark: true }); for (let i = 0; i < 9; i++) if (t > S.t1 + 0.6 + i * 0.18) shadow(c, HIJ[i], 30 + i * 32, 158, { col: '#0c0c10' }); counter(c, t, S.t1 + 0.2, 40, 48, 122, '人の乗客', '#f8e8b0'); if (t > at(S, 'C1', 3) - 0.3) plate(c, 200, 48, '9人の男', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    skyBg(c, t, {}); fuji(c, 200, 140, 200); plane727(c, 90 + t * 3, 72 + Math.sin(t) * 2, 0.9);
    yearFlash(c, t, 0.4, '1970', 216, 10, '3月31日');
    return { z: 1.04 + 0.05 * sg(t, 0, S.t1), fx: 160, fy: 96 };
  }
};

/* ---- YA: who they were — the Red Army Faction, Tamiya; "international bases"; why North Korea (as they put it); March 15: Shiomi's memo "H・J"; March 27: some came late; the statement "we are Tomorrow's Joe" (moves: papers, the memo, the clock) ---- */
const YA = {
  name: '赤軍派', ch: '計画', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L4x', 'L5']);
    if (b === 'L5') { bgF(c, '#2c2820', t); R(c, 80, 40, 160, 90, '#f0ece0'); for (let i = 0; i < 6; i++) R(c, 92, 50 + i * 8, 130 - (i % 3) * 20, 2, '#8c8c8c'); if (t > at(S, 'L5', 5) - 0.3) plate(c, 96, 104, '明日のジョーである', '#c81818', '#f0ece0'); plate(c, 40, 48, '出発前の声明文', '#f8e8b0'); return { z: 1.04 + 0.03 * sg(t, at(S, 'L5', 0), at(S, 'L5', 5)), fx: 160, fy: 96 }; }
    if (b === 'L4x') { runway(c, t, { term: true }); for (let i = 0; i < 5; i++) shadow(c, HIJ[i], 170 + i * 22, 156, { col: '#1c1c24', f: Math.floor(t * 3 + i) % 4 }); for (let i = 5; i < 9; i++) shadow(c, HIJ[i], -40 + (i - 5) * 22 + sg(t, at(S, 'L4x', 4), at(S, 'L4x', 5)) * 40, 156, { col: '#1c1c24', f: Math.floor(t * 5 + i) % 4 }); yearFlash(c, t, at(S, 'L4x', 2), '1970', 216, 10, '3月27日'); if (t > at(S, 'L4x', 4) - 0.3) plate(c, 40, 48, '一部が遅刻', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L4') { bgF(c, '#1c1c24', t); R(c, 100, 50, 120, 70, '#f4f0e4'); R(c, 100, 50, 120, 3, '#c8c0a8'); TX(c, 'H・J', 140, 74, '#1c1c5c', 16, null); yearFlash(c, t, at(S, 'L4', 0), '1970', 216, 10, '3月15日'); if (t > at(S, 'L4', 4) - 0.3) plate(c, 40, 48, 'ハイジャックの計画', '#f8c8c8'); if (t > at(S, 'L4', 5) - 0.3) stamp(c, t, at(S, 'L4', 5) - 0.2, 110, 112, '見逃し', 70, '#5c5c8c'); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L3') { eaMap(c, t, { pts: [['北朝鮮', 114, 54, '#f8c8c8'], ['日本', 210, 100]] }); plate(c, 40, 118, '「日本帝国主義」と敵対する国', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L2') { eaMap(c, t, {}); const k = sg(t, at(S, 'L2', 0), at(S, 'L2', 1)); for (let i = 0; i < 3; i++) glow(c, [70, 100, 30][i], [40, 60, 20][i], 20 * k, 12 * k, '#f84c4c', 0.4); plate(c, 40, 48, '国際根拠地論', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    newsroom(c, t, { night: true }); for (let i = 0; i < 9; i++) shadow(c, HIJ[i], 40 + i * 30, 160, { col: '#0c0c10' }); plate(c, 40, 48, '共産主義者同盟赤軍派', '#f8e8b0'); if (t > at(S, 'L1', 2) - 0.3) plate(c, 160, 72, 'リーダー 田宮高麿', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- YB: the hijack — 7:33 over Fuji: rope, men moved to the window seats; the cockpit, "go to Pyongyang"; fuel; Itazuke 8:59; the jets block the runway; 13:35, 23 people get off (moves: the rope, the gauges, the fighters, the stairs) ---- */
const YB = {
  name: '乗っ取り', ch: '乗っ取り', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8', 'L9', 'L10']);
    if (b === 'L10') { runway(c, t, { term: true }); plane727(c, 210, 104, 1); stairs(c, 212, 128); const n = Math.floor(sg(t, at(S, 'L10', 3), at(S, 'L10', 7) + 2) * 6); for (let i = 0; i < n; i++) person(c, PAX[i], 196 - i * 22, 150, { f: Math.floor(t * 4 + i) % 4, s: 0.8 }); counter(c, t, at(S, 'L10', 3), 40, 48, 23, '人が降りる', '#f8e8b0'); yearFlash(c, t, at(S, 'L10', 3), '13:35', 216, 10); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L9') { runway(c, t, { term: true }); plane727(c, 230, 104, 0.8); fighter(c, 110, 118, 1.6, true); fighter(c, 60, 122, 1.4, true); plate(c, 40, 48, '故障を装って、滑走路をふさぐ', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L8') { const land = t > at(S, 'L8', 7) - 0.3; if (land) { runway(c, t, { term: true, roll: 1 }); plane727(c, 160, 104 - 30 * (1 - sg(t, at(S, 'L8', 7), at(S, 'L8', 7) + 1.5)), 1, { gear: true }); plate(c, 40, 48, '福岡・板付空港', '#f8e8b0'); yearFlash(c, t, at(S, 'L8', 7), '8:59', 216, 10); } else { cockpit(c, t, { hij: true }); R(c, 140, 110, 40, 14, '#0c1c0c'); TX(c, 'FUEL', 144, 108, '#7cf87c', 16, null); plate(c, 40, 48, '燃料が足りない？', '#f8e8b0'); } return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L7') { cockpit(c, t, { hij: true }); plate(c, 40, 48, '平壌へ向かえ', '#f8c8c8'); return { z: 1.06 + 0.03 * sg(t, at(S, 'L7', 0), at(S, 'L7', 4)), fx: 160, fy: 96 }; }
    cabin(c, t, { dark: true }); for (let i = 0; i < 4; i++) shadow(c, HIJ[i], 120 + i * 26, 160 + (i % 2) * 4, { col: '#0c0c10', arm: 'fwd' }); L(c, 40, 120, 40 + 80 * sg(t, at(S, 'L6', 4), at(S, 'L6', 4) + 1.5), 124, '#c8a868', 2); yearFlash(c, t, at(S, 'L6', 0), '7:33', 216, 10, '富士山上空'); plate(c, 40, 48, '男性の乗客を窓側へ', '#f8e8b0');
    return { z: 1.04 + 0.04 * sg(t, at(S, 'L6', 0), S.dur), fx: 160, fy: 100 };
  }
};

/* ---- YC: north with a torn map — 13:59 takeoff; the atlas page from a middle-school atlas, no route; "listen on 121.5MC"; 14:40 west; a fighter with no markings, thumb down; "This is JAL 351"; then: "Pyongyang approach" (moves: the page flutters, the dial, the fighter passes) ---- */
const YC = withCuts({
  name: '破り取った地図', ch: '北へ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13', 'L14']);
    if (b === 'L14') { cockpit(c, t, { hij: true }); radioSet(c, 115, 108, t, '121.5'); plate(c, 40, 48, 'こちら JAL351', '#f8e8b0'); if (t > at(S, 'L14', 4) - 0.3 && t < at(S, 'L14', 6) - 0.3) plate(c, 180, 72, '応答なし', '#a8a8c0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L13') { skyBg(c, t, {}); const k = sg(t, at(S, 'L13', 4), at(S, 'L13', 4) + 1.5); plane727(c, 140, 84, 0.8, { tilt: -0.12 * sg(t, at(S, 'L13', 1), at(S, 'L13', 2)) * (1 - sg(t, at(S, 'L13', 2) + 0.5, at(S, 'L13', 3))) }); if (t > at(S, 'L13', 4) - 0.3) { fighter(c, lerp(340, 200, k) + 160 * sg(t, at(S, 'L13', 6), at(S, 'L13', 6) + 1.4), 104, 1.2, false, '#8c949c'); if (t > at(S, 'L13', 5) - 0.3 && t < at(S, 'L13', 6) + 0.6) plate(c, 40, 48, '親指を下げて、降下の合図', '#f8e8b0'); } yearFlash(c, t, at(S, 'L13', 0), '14:40', 216, 10); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L12') { bgF(c, '#2c2418', t); atlasPage(c, 164, 44, { note: sg(t, at(S, 'L12', 1), at(S, 'L12', 2)) }); if (t > at(S, 'L12', 3) - 0.3) plate(c, 40, 48, '緊急用の周波数', '#f8e8b0'); return { z: 1.06 + 0.03 * sg(t, at(S, 'L12', 1), at(S, 'L12', 3)), fx: 190, fy: 84 }; }
    if (t < at(S, 'L11', 2) - 0.3) { runway(c, t, { term: true }); plane727(c, 120 + 60 * sg(t, at(S, 'L11', 0), at(S, 'L11', 2)), 104 - 40 * sg(t, at(S, 'L11', 0) + 0.6, at(S, 'L11', 2)), 1, { tilt: -0.15 * sg(t, at(S, 'L11', 0) + 0.4, at(S, 'L11', 0) + 1) }); yearFlash(c, t, at(S, 'L11', 0), '13:59', 216, 10); return { z: 1.04, fx: 160, fy: 96 }; }
    bgF(c, '#2c2418', t); atlasPage(c, 170 + Math.sin(t * 3) * 1, 44, {}); plate(c, 40, 48, '中学生用の地図帳', '#f8e8b0'); if (t > at(S, 'L11', 4) - 0.3) plate(c, 40, 100, '航路の線は、ない', '#f8c8c8');
    return { z: 1.06, fx: 160, fy: 96 };
  }
}, [['R1', (c, t) => RC(c, t)]]);

/* ---- YD: the landing — the radio says to change frequency; the captain senses something; the hijackers cannot follow the English; slowly south; 15:16 touchdown: the placard, the soldiers in North Korean uniforms; (pause) not Pyongyang — Gimpo, Seoul (moves: the route bends, the wheels, the placard, the reveal) ---- */
const YD = {
  name: '平壌到着歓迎', ch: '着陸', bgm: 'dread',
  init(S) { S.tR = at(S, 'L18', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tR) { const k = sg(t, S.tR, S.tR + 0.8); runway(c, t, { term: true }); plane727(c, 200, 104, 0.9, { gear: true }); placard(c, 60, 106, '平壌到着歓迎'); dim(c, 0.5 * k); if (t > at(S, 'L18', 0) - 0.1) stamp(c, t, at(S, 'L18', 0), 220, 92, '平壌ではない', 120); if (t > at(S, 'L18', 2) - 0.3) plate(c, 40, 48, 'ソウル・金浦国際空港', '#f8c8c8'); return { z: 1.04 + 0.04 * k, fx: 160, fy: 96 }; }
    const b = beat(S, t, ['L15', 'L17']);
    if (b === 'L17') { const k = sg(t, at(S, 'L17', 0), at(S, 'L17', 0) + 2); runway(c, t, { term: true, roll: 1 - k }); plane727(c, lerp(360, 200, k), 104 - 20 * (1 - k), 0.9, { gear: true }); if (t > at(S, 'L17', 3) - 0.3) placard(c, 60, 106, '平壌到着歓迎'); if (t > at(S, 'L17', 5) - 0.3) for (let i = 0; i < 4; i++) person(c, SOLD, 186 + i * 16, 152, { s: 0.8 }); yearFlash(c, t, at(S, 'L17', 0), '15:16', 216, 10); return { z: 1.04, fx: 160, fy: 100 }; }
    const k = sg(t, at(S, 'L15', 8), at(S, 'L15', 8) + 3);
    if (t < at(S, 'L15', 5) - 0.3) { cockpit(c, t, { hij: true }); radioSet(c, 115, 108, t, t > at(S, 'L15', 0) + 1 ? '???.?' : '121.5'); if (t > at(S, 'L15', 4) - 0.3) plate(c, 40, 48, '小さな違和感', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    eaMap(c, t, { pts: [['平壌', ...MAPPTS.pyongyang], ['ソウル', ...MAPPTS.seoul]], route: [[170, 74], [132, 72], [118, 80], [114, 90]], k: k * 0.95 + 0.3 * (1 - k) });
    if (t < at(S, 'L15', 8) - 0.3) plate(c, 40, 118, '英語の無線がわからない', '#f8e8b0');
    return { z: 1.04, fx: 140, fy: 80 };
  }
};

/* ---- YE: the disguise — KCIA in under 8 hours: the North Korean flag, Korean and Western planes sent away, logos painted yellow; the controller was Korean air force, told it was the president's order; Ezaki knew Gimpo; a US airliner; "Is this Pyongyang?" "It is."; the five-year plan; the portrait; no starter: the standoff (moves: flag, the paint roller, the passing airliner) ---- */
const YE = withCuts({
  name: '偽りの平壌', ch: '偽装', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18x', 'L18y', 'L16', 'L19', 'L20', 'L20x', 'L21', 'L22']);
    if (b === 'L22') { runway(c, t, { term: true, eve: t > at(S, 'L22', 5) }); plane727(c, 180, 104, 0.9, { gear: true }); for (let i = 0; i < 5; i++) person(c, SOLD, 40 + i * 14, 152, { s: 0.75 }); plate(c, 40, 48, 'エンジンを始動できない', '#f8e8b0'); if (t > at(S, 'L22', 5) - 0.3) plate(c, 40, 72, 'にらみ合い', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L21') { bgF(c, '#2c2c34', t); emptyFrame(c, 200, 40); plate(c, 40, 48, '金日成の大きな写真', '#f8e8b0'); if (t > at(S, 'L21', 6) - 0.3) stamp(c, t, at(S, 'L21', 6) - 0.2, 236, 100, '偽装だ', 70); if (t > at(S, 'L21', 8) - 0.3) plate(c, 40, 118, '経緯には諸説', '#a8a8c0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L20x') { runway(c, t, { term: true }); person(c, SOLD, 180, 152, { expr: 'sad' }); shadow(c, HIJ[0], 110, 152, { col: '#0c0c10', flip: true }); plate(c, 40, 48, '五か年計画は？', '#f8e8b0'); return { z: 1.1, fx: 150, fy: 110 }; }
    if (b === 'L20') { runway(c, t, { term: true }); plane727(c, 230, 104, 0.9, { gear: true }); person(c, SOLD, lerp(40, 150, sg(t, at(S, 'L20', 0), at(S, 'L20', 0) + 1.5)), 152, { f: Math.floor(t * 4) % 4 }); shadow(c, HIJ[1], 270, 106, { col: '#0c0c10', s: 0.45 }); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L19') { runway(c, t, { term: true }); plane727(c, 230, 100, 0.6, { flip: true, stripe: '#2c5cac' }); R(c, 196, 100, 66, 2, '#2c5cac'); plate(c, 40, 48, 'アメリカの航空会社の機', '#f8e8b0'); return { z: 1.06, fx: 200, fy: 100 }; }
    if (b === 'L16') { cockpit(c, t, { hij: true, land: true }); plate(c, 40, 48, '副操縦士は、気づいていた', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'L18y') { bgF(c, '#1c2c1c', t); radioSet(c, 115, 70, t, '???.?'); plate(c, 40, 48, '韓国空軍の管制官', '#f8e8b0'); if (t > at(S, 'L18y', 2) - 0.3) plate(c, 40, 118, '大統領の命令として', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    runway(c, t, { term: true }); const k = sg(t, at(S, 'L18x', 3), at(S, 'L18x', 3) + 1.5); nkFlag(c, 232, 44, t); if (t > at(S, 'L18x', 4) - 0.3) plane727(c, 240 + 140 * sg(t, at(S, 'L18x', 4), at(S, 'L18x', 4) + 2.5), 96 - 40 * sg(t, at(S, 'L18x', 4) + 0.8, at(S, 'L18x', 4) + 2.5), 0.5); if (t > at(S, 'L18x', 5) - 0.3) { const p = sg(t, at(S, 'L18x', 5), at(S, 'L18x', 5) + 2); truck(c, 30, 140, p > 0.5 ? '#e8c820' : '#c8c8c8'); if (p <= 0.5) TX(c, 'KAL', 40, 120, '#2c4c9c', 16, null); truck(c, 210, 140, '#e8c820'); } plate(c, 40, 48, '8時間足らずの偽装', '#f8e8b0'); if (t > at(S, 'L18x', 3) - 0.3 && t < at(S, 'L18x', 4)) plate(c, 40, 72, '北朝鮮の国旗', '#f8e8b0');
    return { z: 1.04 + 0.03 * k, fx: 160, fy: 96 };
  }
}, [['P1', (c, t) => HC(c, t)], ['P2', (c, t) => MC(c, t)]]);

/* ---- YF: four days on the ground — the special plane, Yamamura; Korean ministers speaking Japanese; the paper cup out of the cockpit window; special forces called off; Korea's own hijacked KAL crew; Japan presses; April 3: Yamamura becomes the hostage; the swap on the stairs; the song (moves: night lights, the falling cup, the stairs) ---- */
const YF = {
  name: '金浦のにらみ合い', ch: '交渉', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24', 'L25', 'L26', 'L27', 'L28', 'L28x']);
    if (b === 'L28x') { runway(c, t, { night: true, term: true }); plane727(c, 180, 104, 0.9, { gear: true }); for (let i = 0; i < 8; i++) { const a = 0.5 + 0.4 * Math.sin(t * 2 + i); c.save(); c.globalAlpha = a; R(c, 40 + i * 30 + Math.sin(t + i) * 3, 60 - i % 3 * 6, 3, 3, '#f8e8b0'); c.restore(); } plate(c, 40, 48, '詩吟と、北帰行', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L28x', 0), S.dur), fx: 160, fy: 96 }; }
    if (b === 'L28') { runway(c, t, { term: true }); plane727(c, 230, 104, 1, { gear: true }); stairs(c, 232, 128); const n = Math.floor(sg(t, at(S, 'L28', 1), at(S, 'L28', 5)) * 6); for (let i = 0; i < n; i++) person(c, PAX[i], 210 - i * 22, 152, { f: Math.floor(t * 4 + i) % 4, s: 0.8 }); if (t > at(S, 'L28', 5) - 0.3) { shadow(c, HIJ[3], 274, 90, { col: '#0c0c10', s: 0.6 }); person(c, OFFICIAL, 236, 152, { s: 0.8 }); plate(c, 40, 48, 'タラップの上で、入れ替わる', '#f8e8b0'); } if (t > at(S, 'L28', 7) - 0.3) person(c, STEW, 70, 152, { s: 0.8 }); return { z: 1.06, fx: 160, fy: 104 }; }
    if (b === 'L27') { bgF(c, '#1c1c24', t); person(c, OFFICIAL, 160, 150); yearFlash(c, t, at(S, 'L27', 0), '1970', 216, 10, '4月3日'); plate(c, 40, 48, '乗客の身代わりに', '#f8e8b0'); if (t > at(S, 'L27', 3) - 0.3) stamp(c, t, at(S, 'L27', 3) - 0.2, 100, 104, '合意', 60, '#2c6c2c'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L26') { eaMap(c, t, { pts: [['ソウル', ...MAPPTS.seoul, null, true], ['東京', ...MAPPTS.haneda]] }); L(c, 236, 92, lerp(236, 118, sg(t, at(S, 'L26', 0), at(S, 'L26', 0) + 1.5)), lerp(92, 88, sg(t, at(S, 'L26', 0), at(S, 'L26', 0) + 1.5)), '#f8e8b0', 2); plate(c, 40, 118, '乗客の解放を条件に', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L25') { bgF(c, '#2c2c34', t); plane727(c, 160, 90, 0.9, { tilt: 0 }); R(c, 100, 88, 120, 2, '#2c5cac'); plate(c, 40, 48, '前の年の、大韓航空機', '#f8e8b0'); if (t > at(S, 'L25', 0) + 1.5) plate(c, 40, 118, '乗員・乗客は、まだ帰らない', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L24') { cockpit(c, t, { hij: true, land: true }); const t0 = at(S, 'L24', 4); if (t > t0) paperCupNote(c, 250, lerp(70, 140, sg(t, t0, t0 + 1.6)), t - t0); plate(c, 40, 48, '犯人の数・場所・武器', '#f8e8b0'); if (t > at(S, 'L24', 5) - 0.3) plate(c, 40, 118, '突入は、取りやめ', '#f8c8c8'); return { z: 1.06, fx: 200, fy: 100 }; }
    runway(c, t, { night: true, term: true }); plane727(c, 180, 104, 0.8, { gear: true }); const k = sg(t, at(S, 'L23', 0), at(S, 'L23', 0) + 3); plane727(c, lerp(-60, 70, k), 104 - 30 * (1 - k), 0.6, { gear: true }); yearFlash(c, t, at(S, 'L23', 0), '1970', 216, 10, '4月1日'); plate(c, 40, 48, '山村新治郎 政務次官', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- YG: the real Pyongyang — 18:05 across the line; no map, no radio, no fighters; dusk; a small runway seen by eye: Mirim, 19:21; the weapons were toys; no starter; April 5: twenty air bottles; four men fly home (moves: the sky darkens, the landing, the bottles hiss) ---- */
const YG = {
  name: '美林飛行場', ch: '本物の平壌', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32']);
    if (b === 'L32') { if (t > at(S, 'L32', 6) - 0.3) { skyBg(c, t, {}); plane727(c, 80 + (t - at(S, 'L32', 6)) * 10, 84, 0.9); plate(c, 40, 118, '4人で、羽田へ', '#f8e8b0'); yearFlash(c, t, at(S, 'L32', 2), '1970', 216, 10, '4月5日'); return { z: 1.04, fx: 160, fy: 96 }; } runway(c, t, { term: false }); plane727(c, 200, 100, 0.9, { gear: true }); bottles(c, 30, 150, Math.floor(sg(t, at(S, 'L32', 4), at(S, 'L32', 6)) * 20)); yearFlash(c, t, at(S, 'L32', 2), '1970', 216, 10, '4月5日'); plate(c, 40, 48, '空気ボンベ 約20本', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L31') { bgF(c, '#2c2820', t); sword(c, 70, 104); toyGun(c, 150, 96); bomb(c, 220, 100); if (t > at(S, 'L31', 5) - 0.3) stamp(c, t, at(S, 'L31', 5) - 0.2, 160, 54, 'おもちゃ・模造品', 130, '#5c5c8c'); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L30') { const land = t > at(S, 'L30', 4) - 0.3; runway(c, t, { eve: !land, night: land, term: false }); const k = sg(t, at(S, 'L30', 3), at(S, 'L30', 4) + 1); plane727(c, lerp(360, 170, k), 104 - 50 * (1 - k), 0.8, { gear: true }); if (land) { plate(c, 40, 48, '美林飛行場', '#f8e8b0'); yearFlash(c, t, at(S, 'L30', 4), '19:21', 216, 10); } return { z: 1.04, fx: 160, fy: 96 }; }
    skyBg(c, t, { eve: true }); plane727(c, 150 + (t - at(S, 'L29', 0)) * 5, 84, 0.8); yearFlash(c, t, at(S, 'L29', 0), '18:05', 216, 10); if (t > at(S, 'L29', 5) - 0.3) plate(c, 40, 48, 'まともな地図は、ない', '#f8e8b0'); if (t > at(S, 'L29', 6) - 0.3) plate(c, 40, 118, '無線の応答もない', '#a8a8c0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- YM: after — the 1970 law (not retroactive; robbery, abduction charges; the clock is stopped); the Yodo-go group and the abduction question (their denial); three dead, two convicted, four in the North; silent since 2024; the airframe scrapped in 2012; the torn page, one frequency (moves: page drift, fade) ---- */
const YM = {
  name: '切れはしの地図', ch: 'その後', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34', 'L35', 'L35x', 'L36', 'L37']);
    if (b === 'L37') { bgF(c, '#1c1814', t); atlasPage(c, 113 + Math.sin(t) * 2, 44, { note: 1 }); dim(c, sg(t, lastSe(S), S.dur) * 0.7); return { z: 1.04 + 0.05 * sg(t, at(S, 'L37', 0), S.dur), fx: 160, fy: 90 }; }
    if (b === 'L36') { bgF(c, '#2c2820', t); const k = sg(t, at(S, 'L36', 4), at(S, 'L36', 4) + 2); if (k < 1) { c.save(); c.globalAlpha = 1 - k; plane727(c, 130, 90, 0.9); c.restore(); } if (k > 0) { c.save(); c.globalAlpha = k; for (let i = 0; i < 7; i++) { c.save(); c.translate(50 + i * 26, 104 + (i % 3) * 6); c.rotate((i % 2 ? 0.3 : -0.2)); R(c, -10, -3, 20 + (i % 3) * 6, 7, i % 2 ? '#c8ccd4' : '#a8acb4'); if (i === 2) R(c, -8, 0, 16, 2, '#c81818'); c.restore(); } PF(c, [180, 108, 190, 84, 198, 84, 196, 108], '#b8bcc4'); c.restore(); } yearFlash(c, t, at(S, 'L36', 3), '2012', 216, 10, 'コンゴ'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L35x') { bgF(c, '#1c1c24', t); R(c, 60, 50, 120, 60, '#f0ece0'); TX(c, 'MAIL', 100, 56, '#2c2c5c', 16, null); for (let i = 0; i < 3; i++) R(c, 70, 80 + i * 8, 100 - i * 20, 2, '#8c8c8c'); yearFlash(c, t, at(S, 'L35x', 0), '2024', 216, 10, '11月'); if (t > at(S, 'L35x', 4) - 0.3) plate(c, 40, 118, '消息不明（2025年3月の報道）', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L35') { bgF(c, '#4c4c58', t); for (let i = 0; i < 9; i++) { const st = i < 3 ? 0.3 : 1; c.save(); c.globalAlpha = st; shadow(c, HIJ[i], [40, 64, 88, 132, 156, 210, 234, 258, 282][i], 160, { col: '#0c0c10' }); c.restore(); } plate(c, 40, 48, '死亡3人', '#c8c8c8'); plate(c, 128, 72, '帰国2人', '#f8e8b0'); if (t > at(S, 'L35', 3) - 0.3) plate(c, 200, 48, '北朝鮮に4人', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L34') { bgF(c, '#4c4c58', t); for (let i = 0; i < 9; i++) shadow(c, HIJ[i], 40 + i * 30, 160, { col: '#0c0c10' }); plate(c, 40, 48, 'よど号グループ', '#f8e8b0'); if (t > at(S, 'L34', 3) - 0.3 && t < at(S, 'L34', 4) - 0.3) plate(c, 40, 72, '拉致への関与が確実視される者も', '#f8c8c8'); if (t > at(S, 'L34', 4) - 0.3) plate(c, 40, 72, 'グループ側は冤罪と主張', '#c8c8e0'); return { z: 1.04, fx: 160, fy: 96 }; }
    bgF(c, '#2c2820', t); R(c, 40, 40, 160, 70, '#f0ece0'); TX(c, 'ハイジャック防止法', 48, 48, '#1c1c1c', 16, null); for (let i = 0; i < 4; i++) R(c, 50, 72 + i * 8, 130 - i * 12, 2, '#8c8c8c'); yearFlash(c, t, at(S, 'L33', 0), '1970', 216, 10, '6月'); if (t > at(S, 'L33', 3) - 0.3) plate(c, 40, 118, 'さかのぼっては使えない', '#f8c8c8');
    return { z: 1.04, fx: 160, fy: 90 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '空', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { skyBg(c, t, {}); fuji(c, 210, 140, 200); plane727(c, 110 + t * 4, 76, 0.9); return { z: 1.06, fx: 160, fy: 96 }; } };
const SS2 = { name: '平壌？', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { runway(c, t, { term: true }); plane727(c, 200, 104, 0.9, { gear: true }); placard(c, 60, 106, '平壌到着歓迎'); dim(c, 0.3); return { z: 1.06 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 96 }; } };
