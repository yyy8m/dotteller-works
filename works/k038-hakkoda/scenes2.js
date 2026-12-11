/* ================= 記録 #038 八甲田雪中行軍遭難事件: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
const KNC = (c, t) => closeUp(c, t, kanFace({ blink: blinkOf(t, 3), sad: 1 }), { bg: ['#0c0c14', '#2c3044'], spk: 'kannari' });
const YMC = (c, t) => closeUp(c, t, yamFace({ blink: blinkOf(t, 5) }), { bg: ['#2c3040', '#5c6478'], spk: 'yamaguchi' });
const HSC = (c, t) => closeUp(c, t, haseFace({ blink: blinkOf(t, 7) }), { bg: ['#141824', '#3c4458'], spk: 'hase' });
const SDC = (c, t) => closeUp(c, t, sdFace({ blink: blinkOf(t, 9) }), { bg: ['#141824', '#4c5468'], spk: 'heishi' });
const OBC = (c, t) => closeUp(c, t, obaFace({ blink: blinkOf(t, 11) }), { bg: ['#4c4434', '#8c7c64'], spk: 'obara' });

/* ---- HZ: cold open — the column leaves the barracks at dawn; a lone soldier standing in the snow, eyes open; 210 → 199 (moves: the march, the blizzard, the count) ---- */
const HZ = {
  name: '八甲田へ', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0); S.t2 = at(S, 'C2', 0); S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (t < S.t1 - 0.3) { barracks(c, t); column(c, t, lerp(-60, 330, sg(t, 0.3, 9)) - 200, 156, 10, { s: 0.6, dx: 20 }); plate(c, 40, 48, '1902年1月　青森', '#f8e8b0'); if (t > at(S, 'C0', 1) - 0.3) plate(c, 40, 72, '210人', '#c8d8f0'); return { z: 1.04 + 0.04 * sg(t, 0, S.t1), fx: 160, fy: 104 }; }
    if (t < S.t2 - 0.3) { mountains(c, t, { storm: 0.7 }); soldier(c, 160, 154, t, { s: 1.1, coat: 1, sil: '#2c3444', k: 'z' }); R(c, 148, 140, 24, 16, '#e8ecf4'); if (t > at(S, 'C1', 2) - 0.3) { R(c, 155, 104, 2, 2, '#f0f0f0'); R(c, 163, 104, 2, 2, '#f0f0f0'); } plate(c, 40, 48, '雪の中に立つ兵士', '#f8e8b0'); return { z: 1.08 + 0.08 * sg(t, S.t1, S.t2), fx: 160, fy: 104 }; }
    mountains(c, t, { storm: 1.2, time: 'night' }); dim(c, 0.35); bigNum(c, t, S.t2 + 0.6, 120, 88, 199, 0, '人', '#f86868'); if (t > at(S, 'C2', 1) - 0.3) plate(c, 40, 44, '世界最大の山岳遭難', '#f8e8b0'); else plate(c, 40, 44, '210人のうち、死者', '#c8d8f0'); return { z: 1, fx: 160, fy: 104 };
  }
};

/* ---- HA: why — the war with Russia ahead; the bay, warships, the cut railway; sleds over the mountains (moves: waves, the ships, the sled) ---- */
const HA = {
  name: '対ロシア', ch: '雪中行軍の目的', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1') { mountains(c, t, { time: 'grey' }); snowfall(c, t, 40, 3, 6, 14); column(c, t, 40, 156, 8, { s: 0.6, dx: 30, walk: false, flip: true }); plate(c, 40, 48, '明治の陸軍', '#f8e8b0'); if (t > at(S, 'L1', 1) - 0.3) plate(c, 40, 72, '雪の中での行動を研究', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    const k = sg(t, at(S, 'L2', 1), at(S, 'L2', 1) + 4); sky(c, 'grey'); R(c, 0, 96, W, 70, '#4c6c8c'); for (let i = 0; i < 8; i++) R(c, (i * 47 + t * 10) % W, 110 + (i % 3) * 14, 18, 1, '#8cacc8'); for (let i = 0; i < 2; i++) { const x = lerp(-60, 80, k) + i * 70; R(c, x, 92, 50, 8, '#2c2c34'); R(c, x + 16, 80, 12, 12, '#2c2c34'); R(c, x + 30, 84, 3, 10, '#2c2c34'); } R(c, 0, 164, W, H - 164, '#e8ecf4'); R(c, 0, 158, W, 3, '#3c3c3c'); for (let i = 0; i < 16; i++) R(c, i * 22, 160, 12, 2, '#5c4c3c'); if (t > at(S, 'L2', 2) - 0.3) { L(c, 170, 150, 200, 170, '#c81818', 3); L(c, 200, 150, 170, 170, '#c81818', 3); } plate(c, 40, 48, 'もし鉄道が止まったら', '#f8e8b0'); if (t > at(S, 'L2', 3) - 0.3) { plate(c, 40, 72, '人の力で引くソリで', '#c8d8f0'); sled(c, 250, 150, 1.2, { rope: 1 }); } return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- HB: the plan — Yamaguchi, Kannari; the map, 20 km; the rehearsal in sunshine; 210 men, 14 sleds, 1.2 t (moves: the route drawn, the count) ---- */
const HB = {
  name: '計画', ch: '行軍の計画', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5']);
    if (b === 'L3') { if (t < at(S, 'L3', 2) - 0.3) { R(c, 0, 0, W, H, '#1c2030'); c.drawImage(yamFace({}), 70, 66, 72, 72); c.drawImage(kanFace({}), 178, 66, 72, 72); plate(c, 66, 48, '山口鋠 少佐', '#f8e8b0'); plate(c, 176, 140, '神成文吉 大尉', '#c8d8f0'); return { z: 1, fx: 160, fy: 104 }; } R(c, 0, 0, W, H, '#3c3024'); mapCard(c, t, sg(t, at(S, 'L3', 2), at(S, 'L3', 2) + 4), { km: '片道 約20km・1泊2日' }); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L4') { mountains(c, t, { time: 'clear' }); E(c, 270, 30, 14, 14, '#f8e8a8'); column(c, t, lerp(20, 120, sg(t, at(S, 'L4', 0), at(S, 'L4', 0) + 6)), 156, 6, { s: 0.6, dx: 22 }); sled(c, lerp(-30, 70, sg(t, at(S, 'L4', 0), at(S, 'L4', 0) + 6)), 162, 0.8); plate(c, 40, 48, '予行の行軍　晴天', '#f8e8b0'); if (t > at(S, 'L4', 1) - 0.3) plate(c, 40, 72, '格別の支障なし', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    barracks(c, t, { time: 'grey', snow: 10 }); for (let i = 0; i < 7; i++) sled(c, 40 + i * 40, 140, 0.8); for (let i = 0; i < 7; i++) sled(c, 60 + i * 40, 158, 0.8); plate(c, 40, 48, '210人　ソリ14台', '#f8e8b0'); if (t > at(S, 'L5', 1) - 0.3) plate(c, 40, 72, '荷物 約1.2トン', '#c8d8f0'); if (t > at(S, 'L5', 2) - 0.3) plate(c, 176, 72, '1台 80kg', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HC: the eve — the doctor's warning (don't sleep); the farewell party into the night; Hasegawa: "a towel, nothing else" (moves: lanterns, the clock) ---- */
const HC = {
  name: '前夜', ch: '出発の前夜', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'HA1']);
    if (b === 'L6') { if (t < at(S, 'L6', 2) - 0.3) { office(c, t); fig(c, DOCT, 120, 150, { s: 0.8, arm: 'point' }); plate(c, 40, 48, '軍医の注意', '#f8e8b0'); if (t > at(S, 'L6', 1) - 0.3) plate(c, 40, 72, '露営では眠らないこと', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; } barracks(c, t, { time: 'night', lit: 1, snow: 10 }); for (let i = 0; i < 6; i++) { const x = 40 + i * 48; L(c, x, 40, x + 48, 44, '#3c3c3c'); E(c, x + 24, 46, 6, 8, i % 2 ? '#f86848' : '#f8d868'); } plate(c, 40, 48, '壮行会', '#f8e8b0'); if (t > at(S, 'L6', 3) - 0.3) plate(c, 40, 72, '宴会は深夜まで', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L7') { HSC(c, t); plate(c, 40, 48, '長谷川特務曹長', '#f8e8b0'); return { z: 1, fx: 160, fy: 104 }; }
    HSC(c, t); if (t > at(S, 'HA1', 2) - 0.3) { R(c, 214, 150, 60, 14, '#f0ece0'); R(c, 214, 154, 60, 2, '#4c7cc8'); R(c, 214, 160, 60, 2, '#4c7cc8'); } return { z: 1, fx: 160, fy: 104 };
  }
};

/* ---- HD: day 1 — 6:55, −6 °C, out the gate; Tamogino: the villagers offer a guide, refused; the map and the compass; Kotoge 11:30, the storm, the frozen rice; the officers' talk, on they go (moves: the march, the snow thickening) ---- */
const HD = {
  name: '1月23日', ch: '1日目', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10', 'L11']);
    if (b === 'L8') { barracks(c, t, { time: 'dawn', snow: 15 }); column(c, t, lerp(80, 260, sg(t, at(S, 'L8', 0), at(S, 'L8', 0) + 8)) - 180, 156, 9, { s: 0.6, dx: 20 }); yearCard(c, 40, 40, '1月23日', '午前6時55分'); plate(c, 176, 48, '零下6度', '#a8d0f8'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L9') { if (t < at(S, 'L9', 3) - 0.3) { sky(c, 'grey'); R(c, 0, 118, W, H - 118, '#e0e4ec'); for (let i = 0; i < 3; i++) { R(c, 20 + i * 64, 92, 46, 28, '#5c4c3c'); PF(c, [16 + i * 64, 94, 43 + i * 64, 76, 70 + i * 64, 94], '#e8ecf0'); } for (let i = 0; i < 3; i++) fig(c, VILL[i], 70 + i * 22, 156, { s: 0.75, arm: i === 0 ? 'wave' : null }); column(c, t, 190, 156, 5, { s: 0.6, dx: 22, walk: false, flip: true }); plate(c, 40, 48, '田茂木野村', '#f8e8b0'); if (t > at(S, 'L9', 1) - 0.3) plate(c, 40, 72, '「道案内をします」', '#c8d8f0'); if (t > at(S, 'L9', 2) - 0.3) stamp(c, t, at(S, 'L9', 2), 240, 110, '断る', 64); return { z: 1.04, fx: 160, fy: 104 }; } R(c, 0, 0, W, H, '#3c3024'); mapCard(c, t, 0.4); compass(c, 262, 118, t); plate(c, 150, 46, '地図と方位磁針だけで', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L10') { const k = sg(t, at(S, 'L10', 1) - 0.3, at(S, 'L10', 1) + 2); mountains(c, t, { storm: 0.2 + 0.8 * k, time: k > 0.5 ? 'storm' : 'grey' }); column(c, t, 70, 156, 8, { s: 0.6, dx: 24, walk: false }); if (t > at(S, 'L10', 2) - 0.3) { R(c, 206, 40, 84, 56, '#1c1c28'); riceBall(c, 248, 68, 1, 2); } plate(c, 40, 48, '午前11時半　小峠', '#f8e8b0'); if (t > at(S, 'L10', 1) - 0.3) plate(c, 40, 72, '天気が急変', '#c8d8f0'); if (t > at(S, 'L10', 2) - 0.3) plate(c, 40, 96, '凍りついた飯', '#a8d0f8'); return { z: 1.04, fx: 160, fy: 104 }; }
    mountains(c, t, { storm: 0.8 }); for (let i = 0; i < 4; i++) fig(c, OFF, 110 + i * 30, 156, { s: 0.75, flip: i > 1, arm: i === 1 ? 'point' : null }); plate(c, 40, 48, '引き返すか', '#f8e8b0'); if (t > at(S, 'L11', 1) - 0.3) plate(c, 40, 72, '案内人は、もう断っていた', '#c8d8f0'); if (t > at(S, 'L11', 3) - 0.3) stamp(c, t, at(S, 'L11', 3), 250, 104, '続行', 64); return { z: 1.06, fx: 160, fy: 110 };
  }
};

/* ---- HE: the first night — snow to the chest, the sleds abandoned, loads on backs; the scouts: "impassable"; 8:15 p.m., 1.5 km short; the snow pit, 40 men, no roof (moves: the wading, the fire in the pit) ---- */
const HE = {
  name: '平沢の森', ch: '最初の夜', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'SE1', 'L14', 'L15']);
    if (b === 'L12') { mountains(c, t, { storm: 0.7, time: 'night' }); column(c, t, lerp(60, 110, sg(t, at(S, 'L12', 0), at(S, 'L12', 0) + 10)), 160, 8, { s: 0.65, dx: 24, deep: t > at(S, 'L12', 1) - 0.3 ? 22 : 8, snowCol: '#c8ccd8' }); if (t > at(S, 'L12', 2) - 0.3) { sled(c, 60, 150, 1); E(c, 60, 144, 30, 6, '#e8ecf4'); } plate(c, 40, 48, '1時間に2キロも進めない', '#f8e8b0'); if (t > at(S, 'L12', 1) - 0.3) plate(c, 40, 72, '雪は胸のあたりまで', '#c8d8f0'); if (t > at(S, 'L12', 3) - 0.3) plate(c, 40, 96, 'ソリを捨て、背負って運ぶ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L13') { gully(c, t, { time: 'night', storm: 0.6 }); for (let i = 0; i < 3; i++) soldier(c, 100 + i * 24, 166, t, { s: 0.6, walk: true, ph: i }); plate(c, 40, 48, '斥候', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 140 }; }
    if (b === 'SE1') { SDC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L14') { mountains(c, t, { storm: 0.5, time: 'night' }); for (let i = 0; i < 6; i++) { const x = 60 + i * 40; L(c, x, 160, x, 120, '#1c2420', 3); PF(c, [x, 104, x - 12, 140, x + 12, 140], '#1c2c24'); } plate(c, 40, 48, '午後8時15分　平沢の森', '#f8e8b0'); if (t > at(S, 'L14', 1) - 0.3) plate(c, 40, 72, '目的地まで、あと1.5キロ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    snowPit(c, t, { fire: t > at(S, 'L15', 3) - 0.3 }); plate(c, 40, 48, '6畳ほどに40人', '#f8e8b0'); if (t > at(S, 'L15', 2) - 0.3) plate(c, 40, 72, '座ることもできない', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- HF: day 2, 1 a.m. — half-cooked rice, −20 °C, singing to stay awake, stamping; 2:30 a.m., back to the barracks, into the dark (moves: stamping, the thermometer, the column leaving) ---- */
const HF = {
  name: '午前2時半', ch: '帰営の命令', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17']);
    if (b === 'L16') { snowPit(c, t, { fire: 1 }); const bob = Math.floor(t * 4) % 2; if (bob) R(c, 60, 150, 200, 2, '#8c94a4'); thermo(c, 284, 50, sg(t, at(S, 'L16', 1), at(S, 'L16', 1) + 2)); if (t > at(S, 'L16', 1) - 0.3) plate(c, 176, 96, '零下20度', '#a8d0f8'); plate(c, 40, 48, '生煮えの飯', '#f8e8b0'); if (t > at(S, 'L16', 2) - 0.3) plate(c, 40, 72, '眠れば凍傷', '#a8d0f8'); return { z: 1.04, fx: 150, fy: 104 }; }
    mountains(c, t, { storm: 1, time: 'night' }); dim(c, 0.4); column(c, t, lerp(40, 180, sg(t, at(S, 'L17', 2), at(S, 'L17', 2) + 8)), 160, 7, { s: 0.6, dx: 22, deep: 12, snowCol: '#9ca4b4', sil: '#141824' }); yearCard(c, 40, 40, '午前2時半', '帰営を命じる'); if (t > at(S, 'L17', 3) - 0.3) plate(c, 176, 48, '夜明けを待たず', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- HG: midpoint — lost; the gully, the river; 29 m/s, −20 to −25 °C, 6–9 m of snow; men falling; a quarter lost; 600 m from last night; the office in Aomori, untroubled (moves: the blizzard, the fallen) ---- */
const HG = {
  name: '鳴沢', ch: '道を失う', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20', 'L21', 'L22']);
    if (b === 'L18') { gully(c, t, { storm: 1 }); column(c, t, 70, 168, 6, { s: 0.6, dx: 26, deep: 14, snowCol: '#e8ecf4' }); plate(c, 40, 48, '遭難', '#f86868'); if (t > at(S, 'L18', 1) - 0.3) plate(c, 40, 72, '道を失い、谷へ', '#f8e8b0'); if (t > at(S, 'L18', 2) - 0.3) plate(c, 40, 96, '露営地へも戻れない', '#c8d8f0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L18', 0), at(S, 'L18', 0) + 6), fx: 160, fy: 120 }; }
    if (b === 'L19') { mountains(c, t, { storm: 1.6, time: 'storm' }); plate(c, 40, 48, '風速 約29m', '#f8e8b0'); if (t > at(S, 'L19', 1) - 0.3) plate(c, 40, 72, '零下20〜25度', '#a8d0f8'); if (t > at(S, 'L19', 2) - 0.3) plate(c, 40, 96, '雪の深さ 6〜9m', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L20') { mountains(c, t, { storm: 1.1 }); column(c, t, 40, 160, 4, { s: 0.6, dx: 26, deep: 12 }); for (let i = 0; i < 4; i++) fallen(c, 160 + i * 36, 170 + (i % 2) * 8, 1, i); stamp(c, t, at(S, 'L20', 2) + 0.4, 160, 100, '4分の1を失う', 130); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L21') { R(c, 0, 0, W, H, '#3c3024'); R(c, 40, 40, 240, 120, '#e8ecf4'); for (let i = 0; i < 6; i++) L(c, 40 + i * 40, 40, 40 + i * 40, 160, '#c8ccd8'); E(c, 200, 100, 6, 6, '#1c5c1c'); TX(c, '平沢', 190, 110, '#1c1c1c', 12, null); E(c, 120, 100, 6, 6, '#c81818'); TX(c, '鳴沢', 106, 110, '#1c1c1c', 12, null); const k = sg(t, at(S, 'L21', 0), at(S, 'L21', 0) + 5); PL(c, Array.from({ length: Math.max(2, Math.floor(30 * k)) }, (_, i) => { const u = i / 29 * 6.28; return [160 + Math.cos(u) * 70 * (1 - i / 60), 100 + Math.sin(u) * 40]; }).flat(), '#c81818', 2); plate(c, 40, 46, 'わずか600m西', '#f8e8b0'); if (t > at(S, 'L21', 2) - 0.3) plate(c, 40, 70, '燃料も飯もない', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    office(c, t); plate(c, 40, 48, '青森の連隊本部', '#f8e8b0'); if (t > at(S, 'L22', 1) - 0.3) plate(c, 40, 72, '「田代でもう一泊だろう」', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- HH: day 3 — 3 a.m., the false dawn; a third dead, a third frostbitten; 10 a.m. "the rescuers!"; the bugle frozen to the lips; the column is a row of trees (moves: the shout, the sway of the trees) ---- */
const HH = {
  name: '木の列', ch: '3日目', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24', 'SE2', 'L25', 'L26']);
    if (b === 'L23') { mountains(c, t, { storm: 0.5, time: 'dawn' }); column(c, t, 90, 160, 5, { s: 0.6, dx: 26, deep: 12 }); for (let i = 0; i < 3; i++) fallen(c, 70 + i * 90, 190, 1, i); yearCard(c, 40, 40, '午前3時', '夜明けと見誤る'); if (t > at(S, 'L23', 2) - 0.3) plate(c, 176, 48, '3分の1が死亡', '#f86868'); if (t > at(S, 'L23', 3) - 0.3) plate(c, 176, 72, '3分の1が凍傷', '#a8d0f8'); return { z: 1.04, fx: 160, fy: 110 }; }
    const far = (sil) => { treeRow(c, t, 196, 112, 7, { sway: sil ? 1.5 : 0.4 }); };
    if (b === 'L24' || b === 'SE2') { mountains(c, t, { storm: 0.15, time: 'grey' }); far(0); dim(c, 0.15); for (let i = 0; i < 7; i++) fig(c, SOLD, 198 + i * 16, 112, { s: 0.35, sil: '#2c2c34', k: 'far' }); soldier(c, 90, 168, t, { s: 1, coat: 1, arm: 'point' }); if (b === 'SE2') exclaim(c, 84, 100, t - at(S, 'SE2', 0)); plate(c, 40, 48, '午前10時ごろ', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L25') { mountains(c, t, { storm: 0.15, time: 'grey' }); for (let i = 0; i < 7; i++) fig(c, SOLD, 198 + i * 16, 112, { s: 0.35, sil: '#2c2c34', k: 'far' }); fig(c, OFF, 110, 166, { s: 1, arm: 'point' }); soldier(c, 150, 166, t, { s: 1, coat: 1 }); bugle(c, 160, 128, 1); if (t > at(S, 'L25', 3) - 0.3) for (let i = 0; i < 3; i++) P(c, 186 + i * 3, 124 - i * 3, '#c8e0f8'); plate(c, 40, 48, '「本当に来た」', '#f8e8b0'); if (t > at(S, 'L25', 3) - 0.3) plate(c, 40, 72, 'ラッパが唇に凍りつく', '#a8d0f8'); return { z: 1.06, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L26', 1), at(S, 'L26', 1) + 1.8); mountains(c, t, { storm: 0.15, time: 'grey' }); c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 7; i++) fig(c, SOLD, 198 + i * 16, 112, { s: 0.35, sil: '#2c2c34', k: 'far' }); c.restore(); c.save(); c.globalAlpha = k; far(1); c.restore(); plate(c, 40, 48, '1時間待っても、動かない', '#f8e8b0'); if (k >= 1) plate(c, 40, 72, '風に揺れる、木の列', '#f86868'); return { z: 1.04 + 0.2 * k, fx: 250, fy: 100 };
  }
};

/* ---- HI: Kannari: "Heaven has forsaken us"; the morale gone; noon, a way back found; day 4, the bay in sight, the blizzard again, left and right (moves: the parting) ---- */
const HI = {
  name: '天は', ch: '天は我らを', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'KA1', 'L28', 'L29']);
    if (b === 'L27') { mountains(c, t, { storm: 0.6 }); soldier(c, 130, 166, t, { s: 1, coat: 1 }); fig(c, OFF, 190, 166, { s: 1, flip: true }); plate(c, 40, 48, '小原伍長の証言', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'KA1') { KNC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L28') { mountains(c, t, { storm: 0.4 }); column(c, t, lerp(60, 140, sg(t, at(S, 'L28', 1), at(S, 'L28', 1) + 6)), 162, 5, { s: 0.6, dx: 24, deep: 12 }); plate(c, 40, 48, '気力を失わせた', '#f8e8b0'); if (t > at(S, 'L28', 1) - 0.3) plate(c, 40, 72, '正午　帰り道を見つけ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    const st = t > at(S, 'L29', 2) - 0.3, k = sg(t, at(S, 'L29', 3), at(S, 'L29', 3) + 5); mountains(c, t, { storm: st ? 1 : 0, time: st ? 'storm' : 'clear' }); if (!st) { R(c, 200, 88, 120, 10, '#4c84c8'); } column(c, t, 150 - 80 * k, 162, 3, { s: 0.6, dx: 18, deep: 10, flip: true }); column(c, t, 180 + 80 * k, 162, 3, { s: 0.6, dx: 18, deep: 10 }); plate(c, 40, 48, '4日目', '#f8e8b0'); if (!st && t > at(S, 'L29', 1) - 0.3) plate(c, 40, 72, '青森の湾が見える', '#c8d8f0'); if (t > at(S, 'L29', 3) - 0.3) { plate(c, 40, 72, '神成大尉は左へ', '#c8d8f0'); plate(c, 176, 96, '倉石大尉は右へ', '#c8d8f0'); } return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- HJ: day 5 — the rescue party; Goto standing in the snow; three accounts; Kannari found 100 m away (moves: the rescuers approaching, the cards) ---- */
const HJ = {
  name: '後藤伍長', ch: '救援隊', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32']);
    if (b === 'L30') { mountains(c, t, { time: 'grey' }); snowfall(c, t, 30, 2, 8, 12); soldier(c, 220, 160, t, { s: 1, coat: 1 }); R(c, 206, 148, 28, 14, '#e8ecf4'); column(c, t, lerp(-40, 70, sg(t, at(S, 'L30', 0), at(S, 'L30', 0) + 6)), 162, 4, { s: 0.6, dx: 20 }); yearCard(c, 40, 40, '1月27日', '午前11時ごろ'); if (t > at(S, 'L30', 2) - 0.3) plate(c, 176, 48, '後藤房之助 伍長', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 110 }; }
    if (b === 'L31') { R(c, 0, 0, W, H, '#2c3040'); const cards = ['目だけを動かして立っていた', '叫んで、その場に倒れた', '仮死の状態で立っていた']; for (let i = 0; i < 3; i++) if (t > at(S, 'L31', 1 + i) - 0.3) plate(c, 40, 70 + i * 24, cards[i], i === 2 ? '#f8e8b0' : '#c8d8f0'); plate(c, 40, 44, '伝えられ方は、いくつも', '#a8b0c0'); return { z: 1, fx: 160, fy: 104 }; }
    mountains(c, t, { time: 'grey' }); snowfall(c, t, 30, 2, 8, 12); soldier(c, 90, 166, t, { s: 1, coat: 1, arm: 'point' }); fallen(c, 240, 178, 1.2, 1); R(c, 236, 162, 2, 14, '#5c4c3c'); plate(c, 40, 48, '神成大尉は', '#f8e8b0'); if (t > at(S, 'L32', 1) - 0.3) plate(c, 40, 72, '100m先で、すでに', '#c8d8f0'); return { z: 1.04, fx: 170, fy: 120 };
  }
};

/* ---- HK: under the cliff — Kuraishi and Yamaguchi; "I will die here"; Jan 31, the rabbit, the charcoal hut, 2 alive; the cliff, 9 rescued; Feb 2, Hasegawa's four, rubbing hands; Muramatsu and the hot-spring water (moves: the rabbit, the hut door, the rope) ---- */
const HK = {
  name: '崖の下', ch: '生き残った人々', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'YA1', 'L34', 'L35', 'L36', 'L37']);
    if (b === 'L33') { gully(c, t, { storm: 0.4 }); fig(c, OFF, 120, 166, { s: 0.9 }); fig(c, OFF, 170, 166, { s: 0.9, flip: true, arm: 'point' }); plate(c, 40, 48, '川沿いの崖の下', '#f8e8b0'); if (t > at(S, 'L33', 2) - 0.3) plate(c, 40, 72, '倉石大尉と山口少佐', '#c8d8f0'); return { z: 1.06, fx: 150, fy: 130 }; }
    if (b === 'YA1') { YMC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L34') { mountains(c, t, { time: 'clear' }); const k = sg(t, at(S, 'L34', 1), at(S, 'L34', 1) + 4), rx = lerp(60, 230, k), hop = Math.abs(Math.sin(t * 10)) * 6; E(c, rx, 176 - hop, 6, 4, '#f4f4f4'); E(c, rx + 5, 172 - hop, 3, 3, '#f4f4f4'); R(c, rx + 5, 166 - hop, 1, 5, '#f4f4f4'); fig(c, VILL[0], rx - 50, 172, { s: 0.75, f: walk(t) }); if (t > at(S, 'L34', 2) - 0.3) charHut(c, 260, 180, 0.8, { open: t > at(S, 'L34', 3) - 0.3 }); plate(c, 40, 48, '1月31日', '#f8e8b0'); if (t > at(S, 'L34', 3) - 0.3) plate(c, 40, 72, '炭焼き小屋に、2人', '#c8d8f0'); return { z: 1.04, fx: 170, fy: 120 }; }
    if (b === 'L35') { gully(c, t, { storm: 0, time: 'grey' }); L(c, 160, 0, 160, lerp(0, 150, sg(t, at(S, 'L35', 1), at(S, 'L35', 1) + 3)), '#8c7c5c', 2); for (let i = 0; i < 5; i++) soldier(c, 100 + i * 28, 170, t, { s: 0.6, coat: i % 2 === 1 }); plate(c, 40, 48, '崖の下から、声', '#f8e8b0'); if (t > at(S, 'L35', 2) - 0.3) plate(c, 40, 72, '9人を救出', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 130 }; }
    if (b === 'L36') { R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 150, W, H - 150, '#2c2418'); const f = 0.8 + 0.2 * Math.sin(t * 9); E(c, 200, 150, 30 * f, 10 * f, '#4c2c1c'); fire(c, t, 200, 152, 0.7); fig(c, SOLD2, 120, 166, { s: 1, k: 'hs' }); const r = Math.sin(t * 12) * 2; glove(c, 140 + r, 120, '#d8b494'); glove(c, 150 - r, 122, '#d8b494'); plate(c, 40, 48, '2月2日　長谷川ら4人', '#f8e8b0'); if (t > at(S, 'L36', 1) - 0.3) plate(c, 40, 72, '火にかざさず、こすり続けた', '#c8d8f0'); return { z: 1.06, fx: 150, fy: 120 }; }
    mountains(c, t, { time: 'grey' }); charHut(c, 120, 180, 1); for (let i = 0; i < 5; i++) { const u = fr(t * 0.4 + i / 5); E(c, 230 + Math.sin(u * 6 + i) * 6, 170 - u * 40, 6 * (1 - u) + 2, 4, '#e8ecf4'); } E(c, 230, 176, 20, 6, '#8cc0d8'); plate(c, 40, 48, '村松伍長', '#f8e8b0'); if (t > at(S, 'L37', 2) - 0.3) plate(c, 40, 72, '温泉の湯を飲んで', '#c8d8f0'); if (t > at(S, 'L37', 3) - 0.3) plate(c, 40, 96, '寝たまま、雪を食べた', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HL: the toll — 17 rescued, 6 died in hospital; May 28; Yamaguchi dead a day after admission; heart failure? suicide? murder? — the pause — the frostbitten hands, no proof, still in the fog (moves: the count, the stamps, the fog) ---- */
const HL = {
  name: '霧の中', ch: '山口少佐の死', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41', 'L42']);
    if (b === 'L38') { R(c, 0, 0, W, H, '#1c2030'); for (let i = 0; i < 17; i++) { const x = 40 + (i % 9) * 28, y = 100 + Math.floor(i / 9) * 30; fig(c, SOLD2, x, y, { s: 0.4, sil: i < 6 && t > at(S, 'L38', 1) - 0.3 ? '#3c3c4c' : null, k: 'cnt' }); } plate(c, 40, 48, '助け出されたのは17人', '#f8e8b0'); if (t > at(S, 'L38', 1) - 0.3) plate(c, 40, 72, '6人が病院で死亡', '#f86868'); if (t > at(S, 'L38', 3) - 0.3) plate(c, 40, 96, '最後の収容　5月28日', '#c8d8f0'); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L39') { R(c, 0, 0, W, H, '#2c2c34'); R(c, 0, 130, W, H - 130, '#24242c'); R(c, 110, 110, 110, 24, '#e8e4ec'); R(c, 106, 96, 8, 44, '#8c8c8c'); R(c, 216, 104, 8, 36, '#8c8c8c'); R(c, 114, 108, 24, 8, '#ffffff'); R(c, 140, 110, 76, 10, '#b8c0d0'); yearCard(c, 40, 40, '2月2日', '入院から1日'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L40' || b === 'L41') { YMC(c, t); stamp(c, t, at(S, 'L40', 0) + 0.6, 230, 60, '心臓麻痺', 96, '#c8c8c8'); if (b === 'L41') { stamp(c, t, at(S, 'L41', 0) + 0.8, 60, 120, '自殺説', 72); stamp(c, t, at(S, 'L41', 1) + 0.6, 262, 128, '殺害説', 72); } return { z: 1, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#3c4048'); if (sg(t, at(S, 'L42', 3) - 0.3, at(S, 'L42', 3) + 2) < 0.6) for (let i = 0; i < 3; i++) glove(c, 110 + i * 40, 110, '#d8c8b8'); if (t > at(S, 'L42', 2) - 0.3) plate(c, 40, 72, '殺害の説にも、証拠はない', '#c8d8f0'); plate(c, 40, 48, 'ひじ・ひざから先は、ひどい凍傷', '#a8d0f8'); const f = sg(t, at(S, 'L42', 3) - 0.3, at(S, 'L42', 3) + 2); c.save(); c.globalAlpha = Math.min(1, f * 1.1); c.fillStyle = '#c8ccd4'; c.fillRect(0, 0, W, H); c.restore(); if (f > 0.6) plate(c, 120, 110, '今も、霧の中', '#2c2c34', '#e8ecf4'); return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- HM: the causes — the cold wave; two wool greatcoats; no spare gloves; Kuraishi's rubber boots; Obara; ring wandering (moves: the isobars, the circle) ---- */
const HM = {
  name: '原因', ch: '遭難の原因', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45', 'OB1', 'L46']);
    if (b === 'L43') { R(c, 0, 0, W, H, '#2c3c5c'); PF(c, [150, 60, 180, 50, 200, 80, 190, 130, 160, 170, 140, 150, 160, 110], '#5c8c4c'); for (let i = 0; i < 4; i++) { c.save(); c.strokeStyle = '#a8c8f8'; c.lineWidth = 1; c.beginPath(); c.arc(60, 80, 30 + i * 22 + (t * 6) % 22, -0.6, 1.2); c.stroke(); c.restore(); } TX(c, '寒気団', 40, 124, '#a8d0f8', 16, null); plate(c, 40, 48, '原因は、ひとつではない', '#f8e8b0'); if (t > at(S, 'L43', 1) - 0.3) plate(c, 40, 72, '観測史上最低の気温', '#a8d0f8'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L44') { R(c, 0, 0, W, H, '#3c3428'); coat(c, 70, 98); coat(c, 124, 104); TX(c, '×2', 176, 120, '#f8e8b0', 16, null); if (t > at(S, 'L44', 2) - 0.3) { glove(c, 216, 112, '#e8e4d8', 1.6); sock(c, 262, 104); for (const xx of [222, 268]) { L(c, xx - 18, 100, xx + 18, 140, '#c81818', 3); L(c, xx + 18, 100, xx - 18, 140, '#c81818', 3); } } plate(c, 40, 48, '毛糸の外套を2枚', '#f8e8b0'); if (t > at(S, 'L44', 2) - 0.3) plate(c, 40, 72, '予備の手袋も靴下もない', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L45') { R(c, 0, 0, W, H, '#8c7c68'); R(c, 0, 150, W, H - 150, '#6c5c48'); bootSide(c, 184, 54, 2); plate(c, 40, 48, '倉石大尉のゴムの靴', '#f8e8b0'); if (t > at(S, 'L45', 1) - 0.3) plate(c, 40, 72, '正月の土産', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'OB1') { OBC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#dce4ee'); blizzard(c, t, 0.6); const k = sg(t, at(S, 'L46', 0), at(S, 'L46', 0) + 6), a = k * 6.0; const pts = []; for (let i = 0; i <= 40; i++) { const u = a * i / 40; pts.push(160 + Math.sin(u) * 70, 130 - Math.cos(u) * 50 + 50); } PL(c, pts, '#5c6c8c', 2); soldier(c, 160 + Math.sin(a) * 70, 130 - Math.cos(a) * 50 + 56, t, { s: 0.6, walk: true }); plate(c, 40, 48, 'リングワンダリング', '#2c2c34', '#e8ecf4'); if (t > at(S, 'L46', 1) - 0.3) plate(c, 40, 72, 'まっすぐのつもりで、円を描く', '#2c2c34', '#e8ecf4'); return { z: 1.02, fx: 160, fy: 120 };
  }
};

/* ---- HN: the Hirosaki 31st — Fukushima and 37 men plus a reporter, the opposite way; 3 years of study, village lodgings, guides; snow holes; all back but one who left early; the guides' frostbite, known 28 years later (moves: the march, the guides) ---- */
const HN = {
  name: '弘前隊', ch: 'もうひとつの隊', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L47', 'L48', 'L49']);
    if (b === 'L47') { mountains(c, t, { time: 'grey' }); snowfall(c, t, 30, 6, 8, 14); column(c, t, lerp(330, 140, sg(t, at(S, 'L47', 0), at(S, 'L47', 0) + 8)), 160, 7, { s: 0.6, dx: 20, flip: true }); plate(c, 40, 48, '弘前　歩兵第31連隊', '#f8e8b0'); if (t > at(S, 'L47', 2) - 0.3) plate(c, 40, 72, '37人と、新聞記者1人', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L48') { mountains(c, t, { time: 'grey', storm: t > at(S, 'L48', 2) - 0.3 ? 0.6 : 0 }); for (let i = 0; i < 2; i++) fig(c, VILL[i * 2], 90 + i * 24, 160, { s: 0.7, f: walk(t + i) }); column(c, t, 140, 160, 6, { s: 0.6, dx: 22 }); plate(c, 40, 48, '3年がかりの研究', '#f8e8b0'); if (t > at(S, 'L48', 1) - 0.3) plate(c, 40, 72, '宿・食糧・案内人', '#c8d8f0'); if (t > at(S, 'L48', 3) - 0.3) plate(c, 40, 96, 'ほぼ全員が無事に帰還', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    mountains(c, t, { time: 'grey' }); for (let i = 0; i < 3; i++) fig(c, VILL[i], 120 + i * 30, 164, { s: 0.85, sil: '#3c3c4c', k: 'g' }); plate(c, 40, 48, '案内人たちの凍傷', '#f8e8b0'); if (t > at(S, 'L49', 1) - 0.3) plate(c, 40, 72, '明らかになったのは28年後', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HO: ending — skis from Norway; the Austrian officer teaches skiing; Obara, 91; the statue at Umatateba; the mountain, the twenty kilometres (moves: the snow, the light) ---- */
const HO = {
  name: '銅像', ch: 'その後', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L50', 'L51', 'L52']);
    if (b === 'L50') { mountains(c, t, { time: 'clear' }); skis(c, 120, 100, t); if (t > at(S, 'L50', 2) - 0.3) { soldier(c, lerp(200, 280, fr(t * 0.2)), 166, t, { s: 0.8 }); L(c, 180, 168, 300, 176, '#a8acb8'); } plate(c, 40, 48, 'ノルウェー国王からスキー板', '#f8e8b0'); if (t > at(S, 'L50', 2) - 0.3) plate(c, 40, 72, '陸軍にスキーの指導', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L51') { OBC(c, t); plate(c, 40, 48, '小原伍長　91歳まで', '#f8e8b0'); return { z: 1, fx: 160, fy: 104 }; }
    mountains(c, t, { time: 'dawn' }); snowfall(c, t, 50, 3, 6, 12); statue(c, 160, 178, 1); return { z: 1.04 + 0.04 * sg(t, at(S, 'L52', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- short scenes ---- */
const SS1 = {
  name: 'ショート冒頭', ch: '', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.1; },
  draw(c, t, S) { mountains(c, t, { storm: 0.6 }); column(c, t, lerp(20, 120, sg(t, 0, 5)), 160, 8, { s: 0.6, dx: 22, deep: 10 }); return { z: 1.04 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 110 }; }
};
const SST = {
  name: 'ショート中盤', ch: '', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.1; },
  draw(c, t, S) { const k = sg(t, at(S, 'T2', 1), at(S, 'T2', 1) + 1.5); mountains(c, t, { storm: 0.15, time: 'grey' }); c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 7; i++) fig(c, SOLD, 198 + i * 16, 112, { s: 0.35, sil: '#2c2c34', k: 'far' }); c.restore(); c.save(); c.globalAlpha = k; treeRow(c, t, 196, 112, 7, {}); c.restore(); soldier(c, 90, 168, t, { s: 1, coat: 1, arm: 'point' }); return { z: 1.06 + 0.1 * k, fx: 220, fy: 110 }; }
};
const SS2 = {
  name: 'ショート最後', ch: '', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.2; },
  draw(c, t, S) { R(c, 0, 0, W, H, '#3c3024'); mapCard(c, t, sg(t, 0.3, 3.5), { km: '片道 約20km' }); return { z: 1.04, fx: 160, fy: 104 }; }
};
