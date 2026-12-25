/* ================= 記録 #046 全日空機雫石衝突事故: scenes ================= */
const FCU = (k, bg, o = {}) => (c, t) => closeUp(c, t, FACE[k]({ blink: blinkOf(t, 3 + k.length) }), Object.assign({ bg, spk: k }, o));
const BG_RADIO = ['#0c1c2c', '#2c4c6c'];
const RDC = FCU('radio', BG_RADIO);
const SOUTH = Math.PI / 2; // heading down the map

/* ---- NZ: cold open — 30 July 1971, about 2 pm, 8,500 m over Shizukuishi; the trainee came down by parachute, all 162 aboard died;
   a clear sky — why did two aircraft meet?; the jet route, the temporary area 'Morioka', a map without the route ---- */
const NZ = {
  name: '雫石の上空', ch: '事故', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) {
      if (t < at(S, 'C3', 1) - 0.2) { tohokuMap(c, t, { route: true }); plate(c, 40, 44, 'ジェット機の通り道', '#e8ecf4'); return { z: 1.03, fx: 180, fy: 100 }; }
      if (t < at(S, 'C3', 3) - 0.2) { tohokuMap(c, t, { route: true, area: true, labels: [['盛岡', 6, -6]] }); plate(c, 40, 44, '臨時の訓練空域「盛岡」', '#f8c8a0'); return { z: 1.04, fx: 180, fy: 96 }; }
      officeMap(c, t, { n: 0 }); plate(c, 40, 44, '通り道の書かれていない地図', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'C3', 3), S.dur), fx: 160, fy: 88 };
    }
    if (t > S.t2) { skyHigh(c, t, {}); const u = t * 0.02 % 1; b727(c, 250 - u * 20, 80, 0.9, { trail: true }); f86(c, 90, 108, 0.8, {}); plate(c, 40, 44, 'よく晴れた空', '#f8e8b0'); if (after(S, t, 'C2', 1)) plate(c, 40, 120, 'なぜ、出会ってしまったのか', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; }
    if (t > S.t1) {
      if (t < at(S, 'C1', 1) - 0.2) { paddy(c, t, 0.4 + 0.4 * sg(t, S.t1, at(S, 'C1', 1))); plate(c, 40, 44, '訓練生は、パラシュートで', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 90 }; }
      skyHigh(c, t, {}); dim(c, 0.55); counterBig(c, t, at(S, 'C1', 1), 110, 70, 162, '人', '#f8c8c8'); plate(c, 40, 120, '旅客機の全員が、亡くなった', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 };
    }
    skyHigh(c, t, {}); const k = sg(t, 0.4, at(S, 'C0', 3)); b727(c, lerp(200, 250, k), 84, 1, { trail: true }); f86(c, lerp(170, 205, k), 92, 0.8, { tilt: -0.3 });
    yearFlash(c, t, 0.4, '1971', 216, 10, '7月30日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '午後2時ごろ', '#f8e8b0'); if (after(S, t, 'C0', 3)) plate(c, 40, 120, '高さ およそ8,500m', '#f8e8b0');
    return { z: 1.03 + 0.02 * k, fx: 200, fy: 90 };
  }
};

/* ---- NA: the sky of 1971 — traffic growing, jets and props on the same routes; no route radar in Tohoku; control by position reports on a map; jet route J11L ---- */
const NA = {
  name: '1971年の空', ch: '空の道', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { tohokuMap(c, t, { route: true, labels: [['函館', 8, 4]], only: ['函館', '盛岡', '松島'] }); plate(c, 40, 44, 'ジェットルート', '#e8ecf4'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L2') { controlBoard(c, t); plate(c, 40, 44, '航空路のレーダーは、まだない', '#f8c8c8'); if (after(S, t, 'L2', 2)) plate(c, 40, 68, '位置の知らせで、地図の上を', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    skyHigh(c, t, {}); const u = (t * 0.05) % 1; b727(c, 330 - u * 380, 70, 0.8, { trail: true }); c.save(); c.translate(lerp(-40, 360, (t * 0.03) % 1), 104); R(c, -30, -3, 30, 6, '#e8e4d8'); R(c, -20, 2, 12, 2, '#a8a8a8'); R(c, -32, -10, 6, 8, '#e8e4d8'); for (const px of [-10, -20]) R(c, px, -1, 2, 6, '#5c5c5c'); c.restore();
    yearFlash(c, t, at(S, 'L1', 0), '1971', 216, 10, ''); if (after(S, t, 'L1', 2)) plate(c, 56, 120, 'ジェット機もプロペラ機も', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 90 };
  }
};

/* ---- NB: Chitose, ANA flight 58 for Haneda, 45 minutes late; a new Boeing 727 (built March); 155 passengers, 7 crew; 122 from the Yoshiwara bereaved families' tour;
   takeoff 13:33, past Hakodate, turning for Matsushima, 28,000 ft on autopilot ---- */
const NB = {
  name: '全日空58便', ch: '58便', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6', 'L7']);
    if (b === 'L7') { const k = sg(t, at(S, 'L7', 0), lastSe(S)); tohokuMap(c, t, { route: true, labels: [['函館', 8, 4], ['松島', 8, -8]], only: ['函館', '松島'], plane: { x: lerp(152, 178, k), y: lerp(10, 66, k), a: SOUTH } }); plate(c, 40, 44, '13時33分 離陸', '#f8e8b0'); if (after(S, t, 'L7', 3)) plate(c, 40, 68, '高さ およそ8,500m・自動操縦', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 70 }; }
    if (b === 'L6') { apron(c, t, 250); for (let i = 0; i < 10; i++) person(c, i % 3 ? PASS1 : PASS2, 40 + i * 14, 158, { f: Math.floor(t * 4 + i) % 2, s: 0.5 }); plate(c, 40, 44, '静岡県富士市の旅行団', '#f8e8b0'); counterBig(c, t, at(S, 'L6', 0) + 0.4, 40, 86, 122, '人', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 100 }; }
    if (b === 'L5') { apron(c, t, 250); plate(c, 40, 44, 'ボーイング727', '#f8e8b0'); if (after(S, t, 'L5', 1)) plate(c, 40, 68, '3月に作られたばかり', '#c8d0e0'); if (after(S, t, 'L5', 3)) plate(c, 150, 92, '乗客155人・乗員7人', '#f8e8b0'); return { z: 1.04, fx: 200, fy: 110 }; }
    const k = sg(t, at(S, 'L4', 2), lastSe(S) + 1); apron(c, t, lerp(250, 330, k)); yearFlash(c, t, at(S, 'L4', 0), '千歳空港', 216, 10, '7月30日'); plate(c, 40, 44, '全日空58便', '#f8e8b0'); if (after(S, t, 'L4', 2)) plate(c, 40, 68, '45分遅れ', '#f8c8c8');
    return { z: 1.03, fx: 180, fy: 110 };
  }
};

/* ---- NC: Matsushima air base, two F-86F take off for formation training; a 31-year-old instructor, a 22-year-old trainee; area 'Morioka', no route or height briefed;
   the restricted zone either side of J11L; the instructor's belief that J11L ran over Morioka city ---- */
const NC = {
  name: '松島基地', ch: '訓練', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10', 'L11']);
    if (b === 'L11') { tohokuMap(c, t, { route: true, belief: after(S, t, 'L11', 2), labels: [['盛岡', 14, -6]], only: ['盛岡', '岩手山', '雫石'] }); plate(c, 40, 44, '教官の思いこみ', '#f8c060'); if (after(S, t, 'L11', 2)) plate(c, 40, 128, 'J11Lは盛岡の市街の上？', '#f8c060'); return { z: 1.04, fx: 190, fy: 100 }; }
    if (b === 'L10') { tohokuMap(c, t, { route: true, only: ['盛岡', '松島'] }); c.save(); c.globalAlpha = 0.25 + 0.1 * Math.sin(t * 3); PF(c, [158, -10, 190, -10, 198, 240, 166, 240], '#f86040'); c.restore(); plate(c, 40, 44, '飛行制限空域：訓練は禁止', '#f8c8c8'); if (after(S, t, 'L10', 1)) plate(c, 40, 128, '中心線の両側9km', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L9') { briefing(c, t, { blank: after(S, t, 'L9', 3), arm: after(S, t, 'L9', 2) }); if (after(S, t, 'L9', 3)) plate(c, 150, 128, '経路と高さの説明は、なし', '#f8c8c8'); else plate(c, 150, 128, '教官31歳・訓練生22歳', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }
    const k = sg(t, at(S, 'L8', 1), lastSe(S)); airBase(c, t, [lerp(60, 380, k), lerp(20, 340, k)], k * 40); plate(c, 40, 44, '航空自衛隊 松島基地', '#f8e8b0'); if (after(S, t, 'L8', 1)) plate(c, 40, 68, 'F-86F戦闘機 2機', '#c8d0e0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- ND: the formation turns near Mt Iwate; the instructor's right turn, straight, left turn; he sees the trainee and the 727 closing from behind;
   'break away'; the trainee sees a large aircraft close on his right; a 60-degree bank to the left; 2 seconds, 500 m: too late ---- */
const ND = {
  name: '岩手山の近く', ch: '接近', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15', 'L16']);
    if (b === 'L16') { const k = sg(t, at(S, 'L16', 0), lastSe(S)); skyHigh(c, t, {}); b727(c, lerp(150, 240, k), 84, 1.4, {}); f86(c, lerp(230, 250, k), 96, 1.2, { tilt: -0.9 }); plate(c, 40, 44, '左へ大きく傾いて', '#f8e8b0'); if (after(S, t, 'L16', 1)) plate(c, 40, 120, '衝突2秒前・およそ500m', '#f8c8c8'); return { z: 1.04 + 0.04 * k, fx: 220, fy: 92 }; }
    if (b === 'L15') { skyHigh(c, t, {}); b727(c, 170, 80, 1.3, {}); f86(c, 240, 98, 1.1, { tilt: -0.2 }); plate(c, 40, 44, '「離れろ」', '#f8c8c8'); if (after(S, t, 'L15', 1)) plate(c, 40, 120, '右のすぐ近くに、大きな機体', '#f8e8b0'); return { z: 1.04, fx: 210, fy: 92 }; }
    if (b === 'L14') { tohokuMap(c, t, { route: true, only: ['岩手山', '雫石'], plane: { x: 178, y: 80, a: SOUTH }, fighters: [[182, 94, SOUTH + 0.6], [172, 104, -1.2]] }); c.save(); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.strokeRect(162, 66, 34, 34); c.restore(); plate(c, 40, 44, '後ろの方に、迫る旅客機', '#f8c8c8'); return { z: 1.08, fx: 180, fy: 90 }; }
    if (b === 'L13') { const k = sg(t, at(S, 'L13', 0), lastSe(S)); tohokuMap(c, t, { route: true, only: ['岩手山', '雫石'], plane: { x: 178, y: lerp(50, 78, k), a: SOUTH } }); c.save(); c.strokeStyle = '#f8c060'; c.lineWidth = 2; c.beginPath(); c.arc(170, 104, 10, -1.6, 1.6 * Math.min(1, k * 2)); c.stroke(); if (k > 0.5) { c.beginPath(); c.arc(184, 100, 8, 3.1, 3.1 + 3 * (k - 0.5)); c.stroke(); } c.restore(); plate(c, 40, 44, '右へ旋回 → 左へ旋回', '#f8c060'); yearFlash(c, t, at(S, 'L13', 0), '14:00', 216, 10, 'ごろ'); return { z: 1.06, fx: 180, fy: 90 }; }
    skyHigh(c, t, { ground: true }); const a = t * 0.6; f86(c, 140 + Math.cos(a) * 50, 70 + Math.sin(a) * 14, 0.8, { tilt: Math.sin(a) * 0.3 }); f86(c, 120 + Math.cos(a - 0.5) * 50, 82 + Math.sin(a - 0.5) * 14, 0.8, { tilt: Math.sin(a - 0.5) * 0.3 }); plate(c, 40, 44, '岩手山の近くの空で', '#f8e8b0'); TX(c, '岩手山', 226, 112, '#f0f0e8', 16, '#000000');
    return { z: 1.02, fx: 160, fy: 90 };
  }
};

/* ---- NE: 14:02:39 — the 727's left tailplane tip catches the trainee's right wing root (impact = a white flash);
   (midpoint turn) no cockpit voice recorder, but radio-key carriers picked up nearby; the captain gripped the yoke 7 s and 2.5 s before;
   9 s after: emergency calls from the 727 and from the instructor ---- */
const NE = withCuts({
  name: '午後2時2分39秒', ch: '衝突', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19', 'L20']);
    if (b === 'L20') { skyHigh(c, t, {}); b727(c, 200, 90, 1.1, { tilt: 0.25, noStab: true }); waves(c, t, 210, 82, '#f8e060'); f86(c, 90, 60, 0.7, { tilt: 0.3 }); waves(c, t + 0.4, 96, 56, '#f8c060', 3); plate(c, 40, 120, '衝突の9秒後、緊急の通信', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L19') { cockpit(c, t, { key: (Math.floor(t * 2) % 2) === 0, f86: [200, 70, 0.6] }); plate(c, 40, 44, '衝突7秒前・2.5秒前', '#f8e8b0'); if (after(S, t, 'L19', 3)) plate(c, 40, 68, '見ていたのかもしれない', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L18') { cockpit(c, t, { key: Math.sin(t * 3) > 0.6 }); waves(c, t, 108, 120, '#f86060', 3); plate(c, 40, 44, '声を録る装置は、なかった', '#f8e8b0'); if (after(S, t, 'L18', 2)) plate(c, 150, 68, '無線のボタンの電波', '#f8c8a0'); return { z: 1.04, fx: 120, fy: 110 }; }
    const k = sg(t, at(S, 'L17', 0), at(S, 'L17', 0) + 1.6); skyHigh(c, t, {}); b727(c, lerp(150, 236, k), 84, 1.5, { noStab: k >= 1 }); f86(c, 236, 74, 1.2, { tilt: k >= 1 ? 0.8 + t : -0.9, noWing: k >= 1 });
    if (k >= 1) flashScreen(c, 0.8 * (1 - sg(t, at(S, 'L17', 0) + 1.6, at(S, 'L17', 0) + 2.8)));
    yearFlash(c, t, at(S, 'L17', 0), '14:02', 216, 10, '39秒ごろ'); if (after(S, t, 'L17', 2)) plate(c, 40, 120, '水平尾翼の左の先が、右の主翼に', '#f8c8c8');
    return { z: 1.05, fx: 220, fy: 90 };
  }
}, [['RD1', RDC]]);

/* ---- NF: the 727 lost its tailplane and elevator, could not recover, went past the speed of sound and broke up around 15,000 ft;
   a boom and a flash seen in Morioka 15 km away; a clear Friday afternoon; all 162 died — then Japan's worst air accident.
   (No victims are drawn: a white vapour trail going down, then a quiet sky and the number.) ---- */
const NF = {
  name: '空中分解', ch: '墜落', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L23') { skyHigh(c, t, { ground: true }); dim(c, 0.5); counterBig(c, t, at(S, 'L23', 0), 110, 64, 162, '人', '#f8c8c8'); if (after(S, t, 'L23', 1)) plate(c, 40, 120, '当時、日本の航空事故で最多', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    if (b === 'L22') { skyHigh(c, t, { ground: true }); for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = 0.5 - i * 0.1; R(c, 120 + i * 6, 30 + i * 24, 4, 26, '#ffffff'); c.restore(); } flashScreen(c, 0.5 * (1 - sg(t, at(S, 'L22', 0), at(S, 'L22', 0) + 0.8))); plate(c, 40, 44, '「ドーン」という音と光', '#f8e8b0'); if (after(S, t, 'L22', 2)) plate(c, 40, 120, '晴れた金曜日の昼間', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    const k = sg(t, at(S, 'L21', 0), lastSe(S)); skyHigh(c, t, { ground: true }); b727(c, lerp(150, 230, k), lerp(50, 130, k), 1.0 - 0.4 * k, { tilt: 0.3 + 0.5 * k, noStab: true }); for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = 0.5; E(c, lerp(150, 230, k) - 40 - i * 14, lerp(50, 130, k) - 30 - i * 10, 6, 3, '#ffffff'); c.restore(); }
    plate(c, 40, 44, '水平安定板と昇降舵を失う', '#f8c8c8'); if (after(S, t, 'L21', 3)) plate(c, 40, 68, '音の速さを超えて', '#f8e8b0');
    return { z: 1.03, fx: 180, fy: 96 };
  }
};

/* ---- NG: the trainee's aircraft in a spin; he could not reach the ejection handle; the canopy was gone, he unbuckled and got out; parachute to a rice field near Shizukuishi station;
   the instructor circled and reported, landed at Matsushima 14:59; debris over 6 km x 6 km; a wheel through a roof, an 81-year-old woman hurt ---- */
const NG = {
  name: '脱出', ch: '訓練生', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26', 'L27']);
    if (b === 'L27') { tohokuMap(c, t, { only: ['雫石', '盛岡'], labels: [['雫石', 8, -16]] }); c.save(); c.strokeStyle = '#f8e060'; c.setLineDash([3, 3]); c.strokeRect(166, 90, 24, 24); c.restore(); plate(c, 40, 44, '東西6km・南北6km', '#f8e8b0'); if (after(S, t, 'L27', 2)) plate(c, 40, 128, '81歳の女性がけが', '#f8e8b0'); return { z: 1.08, fx: 178, fy: 100 }; }
    if (b === 'L26') { skyHigh(c, t, { ground: true }); const a = t * 0.5; f86(c, 160 + Math.cos(a) * 80, 60 + Math.sin(a) * 10, 0.8, { tilt: Math.sin(a) * 0.2 }); waves(c, t, 160 + Math.cos(a) * 80, 56 + Math.sin(a) * 10, '#f8e060', 3); plate(c, 40, 44, '教官機は上空を回り、知らせ続けた', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    if (b === 'L25') { paddy(c, t, sg(t, at(S, 'L25', 0), lastSe(S))); if (after(S, t, 'L25', 2)) plate(c, 40, 120, '雫石駅の近くの田んぼへ', '#c8d0a8'); else plate(c, 40, 120, '自分の力で抜け出す', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    skyHigh(c, t, { ground: true }); f86(c, 170, 80 + Math.sin(t) * 4, 1.4, { tilt: t * 4, noWing: true }); plate(c, 40, 44, 'きりもみ', '#f8c8c8'); if (after(S, t, 'L24', 2)) plate(c, 40, 120, '回転の力で、手が動かせない', '#f8e8b0');
    return { z: 1.03, fx: 170, fy: 86 };
  }
};

/* ---- NH: the investigation committee in the Prime Minister's Office; cause 1: the instructor strayed into J11L without noticing;
   late warnings, the trainee watching the leader, the 727 crew not expecting a collision; arrest 33 hours later; first trial 4 years / 2 years 8 months; trainee acquitted on appeal ---- */
const NH = {
  name: '事故の調べ', ch: '原因と裁判', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30', 'L31']);
    if (b === 'L31') { courtRoom(c, t); plate(c, 40, 44, '一審：教官 禁錮4年', '#f8c8c8'); if (after(S, t, 'L31', 2)) plate(c, 40, 120, '二審：訓練生は無罪', '#f8e8b0'); else if (after(S, t, 'L31', 1)) plate(c, 40, 120, '訓練生 禁錮2年8か月', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L30') { bgF(c, '#3c4454', t); R(c, 0, 150, W, 90, '#2c3038'); person(c, PIL_I, 130, 156, { f: -1, s: 1.3 }); person(c, PIL_T, 196, 158, { f: -1, s: 1.25 }); plate(c, 40, 44, '33時間後に逮捕・起訴', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L29') { tohokuMap(c, t, { route: true, only: ['雫石'], plane: { x: 178, y: 86, a: SOUTH }, fighters: [[186, 96, 2.2], [168, 104, 0.4]] }); plate(c, 40, 44, '気づくのが、遅れた', '#f8e8b0'); if (after(S, t, 'L29', 3)) plate(c, 40, 118, '旅客機も、直前まで避けなかった', '#f8e8b0'); return { z: 1.08, fx: 178, fy: 92 }; }
    tohokuMap(c, t, { route: true, area: true, only: ['盛岡', '雫石'], fighters: [[180, 94, SOUTH]] }); plate(c, 40, 44, '第1の原因', '#f8c8c8'); if (after(S, t, 'L28', 2)) plate(c, 40, 128, '訓練空域を外れ、J11Lの中へ', '#f8e8b0');
    return { z: 1.04, fx: 180, fy: 96 };
  }
};

/* ---- NI: (the pause before the truth) how was 'Morioka' decided? — the usual area was taken that morning; the deputy set a temporary one without the restricted zone;
   a 1:1,000,000 map without jet routes; the flight leader and squadron commander approved; the chief instructor passed it on unchecked;
   the Supreme Court: negligence in lookout, but an order on a careless plan — 3 years suspended; no superior was charged ---- */
const NI = {
  name: '臨時の訓練空域', ch: '「盛岡」', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34', 'L35', 'L36', 'L37']);
    if (b === 'L37') { officeMap(c, t, { n: 3, stamp: 3 }); dim(c, 0.35); plate(c, 40, 44, '上司の幹部は、誰も起訴されず', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L36') { courtRoom(c, t); plate(c, 40, 44, '最高裁：見張りを怠った過失', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 120, '禁錮3年・執行猶予3年', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L35') { briefing(c, t, { blank: true }); plate(c, 150, 128, '確かめないまま、伝えた', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L34') { const n = after(S, t, 'L34', 2) ? 3 : 1; officeMap(c, t, { n, stamp: after(S, t, 'L34', 3) ? 3 : after(S, t, 'L34', 2) ? 2 : 1 }); plate(c, 40, 44, '通り道の書かれていない地図', '#f8e8b0'); if (after(S, t, 'L34', 1)) plate(c, 40, 68, '100万分の1', '#c8d0a8'); return { z: 1.04 + 0.02 * sg(t, at(S, 'L34', 0), lastSe(S)), fx: 160, fy: 90 }; }
    if (b === 'L33') { officeMap(c, t, { n: 1 }); plate(c, 40, 44, 'その日の朝', '#f8e8b0'); if (after(S, t, 'L33', 2)) plate(c, 40, 68, '飛行制限空域を考えないまま', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
    tohokuMap(c, t, { area: true, labels: [['盛岡', 8, -6]], only: ['盛岡'] }); dim(c, 0.3); plate(c, 40, 44, '「盛岡」は、どう決まったのか', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L32', 0), lastSe(S)), fx: 180, fy: 96 };
  }
};

/* ---- NJ: no route radar, an airway crossing training areas; 8 days later training areas and airways fully separated; the defence chief and air chief of staff resigned;
   1975 aviation law revision; route radar — 17 sites cover Japan by 1991; collision avoidance equipment required; no similar accident since ---- */
const NJ = {
  name: 'その後', ch: '変わったこと', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41', 'L42']);
    if (b === 'L42') { skyHigh(c, t, {}); b727(c, 200 + Math.sin(t * 0.5) * 6, 80, 0.9, { trail: true }); plate(c, 40, 120, '同じような事故は、起きていない', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    if (b === 'L41') { radarNet(c, t, sg(t, at(S, 'L41', 0), at(S, 'L41', 3))); yearFlash(c, t, at(S, 'L41', 1), '1991', 216, 10, ''); counterBig(c, t, at(S, 'L41', 1), 30, 92, 17, '基のレーダー', '#80f8b0'); return { z: 1.02, fx: 150, fy: 100 }; }
    if (b === 'L40') { courtRoom(c, t); dim(c, 0.4); yearFlash(c, t, at(S, 'L40', 0), '1975', 216, 10, '航空法改正'); plate(c, 40, 44, '訓練は、原則禁止', '#f8e8b0'); if (after(S, t, 'L40', 3)) plate(c, 40, 120, '自衛隊機にも同じ決まり', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L39') { tohokuMap(c, t, { route: true, only: ['盛岡'] }); c.save(); c.strokeStyle = '#40e8a0'; c.lineWidth = 2; c.strokeRect(120, 60, 34, 60); c.strokeRect(210, 60, 30, 60); c.restore(); plate(c, 40, 44, '訓練空域と航空路を、分ける', '#40e8a0'); if (after(S, t, 'L39', 2)) plate(c, 40, 128, '防衛庁長官・航空幕僚長が辞任', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 96 }; }
    tohokuMap(c, t, { route: true, area: true, only: ['盛岡'] }); plate(c, 40, 44, 'レーダーなし', '#f8c8c8'); if (after(S, t, 'L38', 1)) plate(c, 40, 128, '訓練空域を横切る航空路', '#f8e8b0');
    return { z: 1.03, fx: 180, fy: 96 };
  }
};

/* ---- NK: the instructor lost his post, never flew again, died 2005; the trainee flew rescue aircraft until retirement; the memorial forest → Morinoshizuku Park (2020), the tower facing Mt Fuji; closing ---- */
const NK = {
  name: '森のしずく公園', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45']);
    if (b === 'L45') { skyHigh(c, t, {}); const u = t * 0.02 % 1; b727(c, 250 - u * 20, 80, 0.9, { trail: true }); dim(c, 0.15 + 0.45 * sg(t, at(S, 'L45', 2), lastSe(S))); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L44') { forestPark(c, t); plate(c, 40, 44, '森のしずく公園', '#f8e8b0'); if (after(S, t, 'L44', 3)) plate(c, 40, 120, '塔は、富士山の方角へ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#1c2430', t); person(c, PIL_I, 110, 150, { f: -1, s: 1 }); person(c, PIL_T, 210, 150, { f: -1, s: 1 }); plate(c, 40, 44, '教官：2005年に死去', '#f8e8b0'); if (after(S, t, 'L43', 3)) plate(c, 150, 68, '訓練生：救難機のパイロットに', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};
NK.bgmTrack = (S, tr) => { tr.fin = 3; };
NK.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '雫石の上空', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const k = sg(t, 0.2, S.dur); skyHigh(c, t, {}); b727(c, lerp(170, 236, k), 84, 1.4, {}); f86(c, 236, 76, 1.1, { tilt: -0.9 }); yearFlash(c, t, 0.2, '1971', 216, 10, '7月30日'); plate(c, 40, 120, '上空8,500m', '#f8e8b0'); return { z: 1.04, fx: 210, fy: 90 }; } };
const SST = { name: '盛岡', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { skyHigh(c, t, { ground: true }); dim(c, 0.5); counterBig(c, t, at(S, 'T3', 0), 110, 64, 162, '人', '#f8c8c8'); if (after(S, t, 'T3', 2)) plate(c, 40, 120, '訓練生は、助かった', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
  officeMap(c, t, { n: 3, stamp: 3 }); plate(c, 40, 44, '訓練空域「盛岡」', '#f8c8a0'); if (after(S, t, 'T2', 1)) plate(c, 40, 68, '旅客機の通り道が、ない', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 90 }; } };
const SS2 = { name: '晴れた空', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { skyHigh(c, t, {}); b727(c, 200, 80, 1.0, { trail: true }); f86(c, 120, 100, 0.8, {}); if (after(S, t, 'S2', 1)) plate(c, 40, 120, '晴れた空の上で', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; } };

[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
