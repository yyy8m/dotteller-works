/* ================= 記録 #049 全日空羽田沖墜落事故: scenes ================= */
const TIME = (c, t, t0, hm, sub = '') => yearFlash(c, t, t0, hm, 216, 10, sub);

/* ---- HZ: cold open — the tower calling a jet over the night bay; no answer; the last word "Long Base"; 133 aboard: why? ---- */
const HZ = {
  name: '呼び続ける管制塔', ch: '交信', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { nightBay(c, t, {}); plate(c, 40, 44, 'なぜ、海に落ちたのか', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, S.t3, S.dur), fx: 160, fy: 130 }; }
    if (t > S.t2) { nightBay(c, t, {}); const gone = after(S, t, 'C2', 3); if (!gone) b727N(c, t, 200 + 30 * sg(t, S.t2, S.t3), 90, 0.9, {}); plate(c, 40, 44, '現在、ロング・ベース', '#f8e8b0'); if (gone) plate(c, 40, 68, '旅客機は、消えた', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (t > S.t1) { radarScope(c, t, { lost: true, other: [30, -20] }); plate(c, 40, 44, '聞こえるか', '#f8e8b0'); if (after(S, t, 'C1', 2)) plate(c, 40, 68, '返事は、ない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    towerCab(c, t, { call: true }); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '羽田空港の管制塔', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, 0, S.t1), fx: 180, fy: 110 };
  }
};

/* ---- HA: 4 Feb 1966, evening; an ANA 727 into Tokyo Bay off Haneda; all 133 dead, the worst single-aircraft accident in the world then ---- */
const HA = {
  name: '羽田沖', ch: '墜落', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L2', 0)) { nightBay(c, t, {}); dim(c, 0.4); counterBig(c, t, at(S, 'L2', 0), 40, 44, 133, '人', '#f8e8b0'); if (after(S, t, 'L2', 1)) plate(c, 40, 92, '全員が、亡くなった', '#f8c8c8'); if (after(S, t, 'L2', 2)) plate(c, 40, 116, '当時、世界で最も大きな事故', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    bayMap(c, t, { chiba: false }); yearFlash(c, t, at(S, 'L1', 0), '1966', 216, 10, '2月4日'); if (after(S, t, 'L1', 2)) plate(c, 40, 44, '全日空 ボーイング727', '#f8e8b0'); if (after(S, t, 'L1', 3)) plate(c, 40, 68, '羽田空港の沖、東京湾', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L1', 0), at(S, 'L2', 0)), fx: 120, fy: 110 };
  }
};

/* ---- HB: the aircraft — delivered the year before, three engines, the newest type; no faults reported ---- */
const HB = {
  name: 'ボーイング727', ch: '事故機', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    chitose(c, t, { x: 280 }); if (after(S, t, 'L3', 0)) plate(c, 40, 44, '前の年に引き渡されたばかり', '#f8e8b0'); if (after(S, t, 'L3', 2)) plate(c, 40, 68, 'エンジンは、3つ', '#f8e8b0');
    if (after(S, t, 'L4', 0)) plate(c, 40, 44, '導入されて間もない最新鋭機', '#c8d8f8'); if (after(S, t, 'L4', 1)) plate(c, 40, 68, '不具合の報告は、なし', '#c8d8f8');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L3', 0), lastSe(S)), fx: 220, fy: 120 };
  }
};

/* ---- HC: flight 60 from Chitose: 126 passengers, 7 crew; tourists from the Sapporo Snow Festival; prize winners, publishing people ---- */
const HC = {
  name: '60便', ch: '乗客', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L6b']);
    if (b === 'L6b') { cabin(c, t); plate(c, 40, 44, '懸賞に当たった人たち', '#f8e8b0'); if (after(S, t, 'L6b', 1)) plate(c, 40, 68, '出版の仕事の人たち', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L6') { chitose(c, t, { sculpt: true }); plate(c, 40, 44, 'さっぽろ雪まつり', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    chitose(c, t, { x: 290 }); plate(c, 40, 44, '千歳発 60便', '#f8e8b0'); counterBig(c, t, at(S, 'L5', 1), 40, 68, 126, '人', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 112, '乗員 7人', '#f8e8b0');
    return { z: 1.03, fx: 200, fy: 120 };
  }
};

/* ---- HD: 17:55 take-off; due 19:02; 18:48 over the Daigo point at 26,000 ft, descending; the first officer on the radio, calmly checking a wrong altitude ---- */
const HD = {
  name: '離陸', ch: '飛行', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9']);
    if (b === 'L9') { cockpit(c, t, { night: true }); waves(c, t, 210, 70, '#f8e060', 3); plate(c, 40, 44, '交信は、右の席の副操縦士', '#f8e8b0'); if (after(S, t, 'L9', 1)) plate(c, 40, 68, '落ち着いて、確かめ直す', '#c8d8f8'); return { z: 1.03, fx: 200, fy: 90 }; }
    if (b === 'L8') { nightBay(c, t, { sea: 170 }); b727N(c, t, 200, 112 + 10 * sg(t, at(S, 'L8', 2), lastSe(S)), 1.1, { tilt: 0.04 * sg(t, at(S, 'L8', 2), lastSe(S)) }); TIME(c, t, at(S, 'L8', 0), '18:48', '大子'); plate(c, 40, 44, '2万6000フィート', '#f8e8b0'); if (after(S, t, 'L8', 2)) plate(c, 40, 68, '降下を始める', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 90 }; }
    const k = sg(t, at(S, 'L7', 0), at(S, 'L7', 2)); chitose(c, t, { x: lerp(200, 380, k) }); TIME(c, t, at(S, 'L7', 0), '17:55', '離陸'); if (after(S, t, 'L7', 2)) plate(c, 40, 44, '羽田着の予定 19:02', '#f8e8b0');
    return { z: 1.03, fx: 200, fy: 120 };
  }
};

/* ---- HE: 18:57 radar picks it up 17-18 miles due east; a minute later it cancels IFR for VFR; the way by Kisarazu dropped for a short cut over the bay ---- */
const HE = {
  name: '近道', ch: '有視界飛行', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12']);
    if (b === 'L12') { const k = sg(t, at(S, 'L12', 2), lastSe(S)); bayMap(c, t, { ifr: 1, cut: k, pos: -1 + 1 * sg(t, at(S, 'L12', 0), at(S, 'L12', 2)) + k * 0.6 }); plate(c, 40, 44, '木更津を回るはずが…', '#8cb8f8'); if (after(S, t, 'L12', 2)) plate(c, 40, 68, '東京湾の上を、近道', '#f8c8a0'); return { z: 1.02, fx: 160, fy: 120 }; }
    if (b === 'L11') { cockpit(c, t, { night: true }); plate(c, 40, 44, '計器飛行をやめる', '#f8e8b0'); if (after(S, t, 'L11', 2)) plate(c, 40, 68, '目で見て飛ぶ、有視界飛行へ', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 90 }; }
    radarScope(c, t, { blip: [44, 0] }); TIME(c, t, at(S, 'L10', 0), '18:57', 'レーダー'); if (after(S, t, 'L10', 2)) plate(c, 40, 44, '真東に17〜18マイル', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- HF (midpoint): 18:59 the tower; runway 33R; 19:00:20 "can you see the JAL plane behind?" — "Not in sight. Now, Long Base."; it skipped the Edogawa point ---- */
const HF = {
  name: 'ロング・ベース', ch: '最後の交信', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15', 'L16']);
    if (b === 'L16') { bayMap(c, t, { edo: true, cut: 1, pos: 0.8 }); plate(c, 40, 44, '江戸川を通らず', '#f8c060'); if (after(S, t, 'L16', 1)) plate(c, 40, 116, '近道で着陸の手前へ', '#f8c8a0'); return { z: 1.03, fx: 150, fy: 100 }; }
    if (b === 'L15') { nightBay(c, t, {}); b727N(c, t, 150 + 50 * sg(t, at(S, 'L15', 0), lastSe(S)), 96, 1, { tilt: 0.05 }); plate(c, 40, 44, '今は、見えない', '#f8e8b0'); if (after(S, t, 'L15', 1)) plate(c, 40, 68, '現在、ロング・ベース', '#f8e060'); return { z: 1.04 + 0.03 * sg(t, at(S, 'L15', 0), lastSe(S)), fx: 170, fy: 100 }; }
    if (b === 'L14') { towerCab(c, t, { call: true, jal: true }); TIME(c, t, at(S, 'L14', 0), '19:00', '20秒'); if (after(S, t, 'L14', 1)) plate(c, 40, 44, '後続機が見えるか', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 100 }; }
    towerCab(c, t, { call: after(S, t, 'L13', 2) }); TIME(c, t, at(S, 'L13', 0), '18:59', '管制塔'); if (after(S, t, 'L13', 1)) plate(c, 40, 44, '着陸の許可を求める', '#f8e8b0'); if (after(S, t, 'L13', 2)) plate(c, 40, 68, '滑走路33Rへ', '#c8d8f8');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};

/* ---- HG: "continue approach" — no reply; landing lights? position? can you hear? — nothing; no lights in the sky; 19:04 JAL lands on the other runway, 33R stays empty ---- */
const HG = {
  name: '返事のない空', ch: '応答なし', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19', 'L20']);
    if (b === 'L20') { towerCab(c, t, { look: true, jal: !after(S, t, 'L20', 1) }); TIME(c, t, at(S, 'L20', 0), '19:04', ''); plate(c, 40, 44, '日本航空機が、着陸', '#f8e8b0'); if (after(S, t, 'L20', 2)) plate(c, 40, 68, '33Rは、空いたまま', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L19') { towerCab(c, t, { look: true }); plate(c, 40, 44, '返事は、ない', '#f8c8c8'); if (after(S, t, 'L19', 1)) plate(c, 40, 68, 'ライトは、どこにも見えない', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L19', 0), lastSe(S)), fx: 150, fy: 80 }; }
    if (b === 'L18') { const i = Math.min(2, Math.floor(sg(t, at(S, 'L18', 0), lastSe(S)) * 3)); towerCab(c, t, { call: true }); plate(c, 40, 44, ['着陸灯を点けよ', '現在位置を知らせよ', '聞こえるか'][i], '#f8e8b0'); return { z: 1.04, fx: 190, fy: 100 }; }
    towerCab(c, t, { call: !after(S, t, 'L17', 1) }); plate(c, 40, 44, '着陸進入を続けよ', '#f8e8b0'); if (after(S, t, 'L17', 1)) plate(c, 40, 68, '返事は、なかった', '#f8c8c8');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};

/* ---- HH: 19:13 reported missing; 19:30 the search set up; a JAL pilot saw a fireball at 19:01; a freighter saw flames off Haneda; clear sky; by 21:00 the fuel would be gone ---- */
const HH = {
  name: '火の玉', ch: '目撃', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23', 'L24']);
    if (b === 'L24') { nightBay(c, t, {}); plate(c, 40, 44, '天気は、快晴', '#c8d8f8'); if (after(S, t, 'L24', 1)) { TIME(c, t, at(S, 'L24', 1), '21:00', ''); plate(c, 40, 68, '燃料も尽きたはず', '#f8e8b0'); } return { z: 1.02 + 0.03 * sg(t, at(S, 'L24', 0), lastSe(S)), fx: 160, fy: 100 }; }
    if (b === 'L23') { nightBay(c, t, { fire: 150, fk: 0.4 + 0.6 * Math.abs(Math.sin(t * 2)) }); R(c, 230, 124, 60, 10, '#1c1c24'); R(c, 270, 114, 14, 10, '#2c2c34'); plate(c, 40, 44, '貨物船の船員', '#f8e8b0'); if (after(S, t, 'L23', 1)) plate(c, 40, 68, '海面が、一瞬明るく', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L22') { nightBay(c, t, { fire: 230, fk: after(S, t, 'L22', 5) ? 1 : 0 }); b727N(c, t, 120, 60, 0.6, {}); TIME(c, t, at(S, 'L22', 3), '19:01', '少し前'); plate(c, 40, 44, '日本航空機の操縦士', '#f8e8b0'); if (after(S, t, 'L22', 4)) plate(c, 40, 68, '右下に、火の玉', '#f8c8a0'); return { z: 1.03, fx: 180, fy: 110 }; }
    towerCab(c, t, { look: !after(S, t, 'L21', 3), two: true }); if (after(S, t, 'L21', 3)) TIME(c, t, at(S, 'L21', 3), '19:30', ''); else TIME(c, t, at(S, 'L21', 0), '19:13', ''); plate(c, 40, 44, '遭難の可能性', '#f8e8b0'); if (after(S, t, 'L21', 3)) plate(c, 40, 68, '緊急の救難の体制', '#f8c8a0');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};

/* ---- HI: 23:55 a piece of wing with the ANA mark north of Kisarazu; the clock stopped at 19:05:12; salvage in a cold sea (90 %); 132 found by 14 April, the last on 9 August; a search helicopter lost in March ---- */
const HI = {
  name: '捜索', ch: '捜索', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27', 'L28', 'L28b']);
    if (b === 'L28b') { searchSea(c, t, { heli: true }); dim(c, 0.4); plate(c, 40, 44, '翌月、捜索のヘリコプターが墜落', '#f8e8b0'); if (after(S, t, 'L28b', 1)) plate(c, 40, 68, '乗員3人が亡くなる', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 80 }; }
    if (b === 'L28') { salvage(c, t, { k: 0.3 }); dim(c, 0.3); plate(c, 40, 44, '132人が見つかる 4月14日', '#f8e8b0'); if (after(S, t, 'L28', 1)) plate(c, 40, 68, '最後の1人は 8月9日', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L27') { salvage(c, t, { k: sg(t, at(S, 'L27', 1), lastSe(S)) }); plate(c, 40, 44, '荒れた冬の海', '#f8e8b0'); if (after(S, t, 'L27', 2)) plate(c, 40, 68, '機体の9割近くを回収', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 110 }; }
    if (b === 'L26') { clockStop(c, t); plate(c, 40, 44, '19時5分12秒', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L26', 0), lastSe(S)), fx: 160, fy: 100 }; }
    if (t < at(S, 'L25', 2) - 0.2) { searchSea(c, t, { wing: after(S, t, 'L25', 1) }); TIME(c, t, at(S, 'L25', 0), '23:55', ''); plate(c, 40, 44, '翼の一部', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 130 }; }
    bayMap(c, t, { wing: true }); plate(c, 40, 44, '木更津の北の海', '#f8e8b0');
    return { z: 1.03, fx: 190, fy: 130 };
  }
};

/* ---- HJ: the investigation team under Prof Kimura (Nihon University); no black box; only the wreckage and flight tests ---- */
const HJ = {
  name: '調査団', ch: '調査', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31']);
    if (b === 'L31') { hangar(c, t); plate(c, 40, 44, '手がかりは、残骸と飛行の実験', '#f8e8b0'); if (after(S, t, 'L31', 1)) plate(c, 40, 68, '調べは、困難をきわめた', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L30') { noBox(c, t, { cross: at(S, 'L30', 2) }); plate(c, 40, 44, after(S, t, 'L30', 2) ? 'ブラックボックスは、なかった' : 'ブラックボックス', after(S, t, 'L30', 2) ? '#f8c8c8' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    teamRoom(c, t); plate(c, 40, 44, '運輸省に、調査団', '#f8e8b0'); if (after(S, t, 'L29', 1)) plate(c, 40, 68, '団長：木村秀政 教授', '#f8e8b0');
    return { z: 1.03, fx: 120, fy: 110 };
  }
};

/* ---- HK: most of the team: pilot error — a short cut, a fast descent, too low over the night sea; the 47-minute schedule, "Tokyo–Sapporo in 60 minutes", only possible flying VFR ---- */
const HK = {
  name: '操縦ミス説', ch: '操縦ミス説', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L33', 0)) { if (!after(S, t, 'L33', 2)) { chitose(c, t, { x: 280 }); plate(c, 40, 44, '羽田−札幌 最短47分', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 110 }; } adPoster(c, t, {}); plate(c, 40, 44, '広告「東京−札幌を60分で」', '#f8e8b0'); if (after(S, t, 'L33', 5)) plate(c, 40, 68, '有視界飛行が、欠かせない', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    nightBay(c, t, {}); const k = sg(t, at(S, 'L32', 1), lastSe(S)); b727N(c, t, lerp(150, 260, k), lerp(104, 132, k), 0.9, { tilt: 0.2 }); plate(c, 40, 44, '調査団の多く：操縦のミス', '#f8e8b0'); if (after(S, t, 'L32', 2)) plate(c, 40, 68, '高度を、下げすぎた？', '#f8c8a0');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};

/* ---- HL: Prof Yamana and ANA: the aircraft — engine 3 with a history of vibration, found torn off; the slide window and door levers at OPEN, belts undone; brief-fire marks; later rewritten as "unclear" ---- */
const HL = {
  name: '機体説', ch: '機体説', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'L36', 'L37']);
    if (b === 'L37') { hangar(c, t); if (!after(S, t, 'L37', 1)) plate(c, 40, 44, '一時的な火で、焼けた跡', '#f8c8a0'); else { plate(c, 40, 44, 'のちに書き直された', '#c8d8f8'); plate(c, 40, 68, '原因は、はっきりしない', '#c8d8f8'); } return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L36') { cabin(c, t); plate(c, 40, 44, 'レバーは「開」の位置', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 68, 'シートベルトを外した乗客', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L35') { enginesRear(c, t, { shake: !after(S, t, 'L35', 1), off: after(S, t, 'L35', 1) ? at(S, 'L35', 1) : 0 }); plate(c, 40, 44, '第3エンジン', '#f8e8b0'); if (after(S, t, 'L35', 0)) plate(c, 40, 68, after(S, t, 'L35', 1) ? '機体から、外れていた' : '異常な振動などのトラブル', '#f8c8a0'); return { z: 1.03, fx: 180, fy: 90 }; }
    teamRoom(c, t, { split: true }); plate(c, 40, 44, '山名正夫 教授と全日空', '#f8e8b0'); if (after(S, t, 'L34', 1)) plate(c, 40, 68, '原因は、機体の側にある', '#f8c8a0');
    return { z: 1.03, fx: 140, fy: 110 };
  }
};

/* ---- HM: 1968 a JAL 727's ground spoilers rise in flight — a design fault; Yamana's experiments: the spoilers, a stall, the fall; left out of the final report; he leaves the team ---- */
const HM = {
  name: 'スポイラー', ch: 'スポイラー説', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40']);
    if (b === 'L40') { teamRoom(c, t, { leave: true }); plate(c, 40, 44, '意見は、ぶつかり続ける', '#f8e8b0'); if (after(S, t, 'L40', 1)) plate(c, 40, 68, '山名教授は、調査団を辞める', '#f8c8a0'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L39') { spoilerDiag(c, t, 1); plate(c, 40, 44, '立ったことで、失速？', '#f8c8a0'); if (after(S, t, 'L39', 2)) plate(c, 40, 116, '最終の報告書には、入らず', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 100 }; }
    spoilerDiag(c, t, sg(t, at(S, 'L38', 2), at(S, 'L38', 4))); yearFlash(c, t, at(S, 'L38', 0), '1968', 216, 10, '日本航空機'); if (after(S, t, 'L38', 2)) plate(c, 40, 116, '着陸後にしか立たないはず', '#f8e8b0'); if (after(S, t, 'L38', 4)) plate(c, 40, 44, '原因は、機体の欠陥', '#f8c8a0');
    return { z: 1.03, fx: 200, fy: 100 };
  }
};

/* ---- HN (the truth, after a pause): five drafts; 29 Sep 1970 the final report to the minister — "cause unknown"; nothing explained; the wreckage in the hangar four years ---- */
const HN = {
  name: '原因不明', ch: '結論', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43', 'L44']);
    if (b === 'L44') { hangar(c, t, { dust: sg(t, at(S, 'L44', 0), lastSe(S)) }); plate(c, 40, 44, '羽田空港の格納庫', '#f8e8b0'); if (after(S, t, 'L44', 1)) plate(c, 40, 68, '4年近く、並べられたまま', '#f8e8b0'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L44', 0), lastSe(S)), fx: 160, fy: 120 }; }
    if (b === 'L43') { nightBay(c, t, {}); dim(c, 0.5); plate(c, 40, 44, '原因と経過は、何ひとつ', '#f8e8b0'); if (after(S, t, 'L43', 3)) plate(c, 40, 68, 'わからないまま、終わった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L42') { reportDoc(c, t, { stamp: at(S, 'L42', 2) }); return { z: 1.03 + 0.03 * sg(t, at(S, 'L42', 0), lastSe(S)), fx: 160, fy: 100 }; }
    reportDoc(c, t, { drafts: true }); plate(c, 40, 44, '草案は、5回', '#f8e8b0'); yearFlash(c, t, at(S, 'L41', 2), '1970', 216, 10, '9月29日'); if (after(S, t, 'L41', 3)) plate(c, 40, 68, '最終の報告書', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- HO: 1982 Kitaoka: the cold front's downdraught may have made the altimeter read 800 ft too high; afterwards: the 30-minute advert dropped,
   cancelling clearances to fly visually banned, black boxes fitted ---- */
const HO = {
  name: 'その後', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L45', 'L46', 'L47', 'L48']);
    if (b === 'L48') { noBox(c, t, { have: true }); plate(c, 40, 44, 'ブラックボックスを積む', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L47') { bayMap(c, t, { ifr: 1 }); plate(c, 40, 92, '目で見て飛ぶことは、禁止', '#f8c8a0'); if (after(S, t, 'L47', 2)) plate(c, 40, 116, '計画どおり、計器飛行で', '#8cb8f8'); return { z: 1.02, fx: 160, fy: 120 }; }
    if (b === 'L46') { adPoster(c, t, { osaka: true, cross: after(S, t, 'L46', 1) }); plate(c, 40, 44, '30分の広告を、やめる', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    altimeter(c, t, { k: sg(t, at(S, 'L45', 3), at(S, 'L45', 5)) }); yearFlash(c, t, at(S, 'L45', 0), '1982', 216, 10, '16年後'); if (after(S, t, 'L45', 1)) plate(c, 40, 44, '北岡龍海', '#f8e8b0'); if (after(S, t, 'L45', 3)) plate(c, 40, 116, '800フィート以上、高く表示？', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- HP: 1966, four more big accidents in Japan's skies, this the first; the closing: "Now, Long Base" and the dark sea ---- */
const HP = {
  name: '暗い海', ch: '結び', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L50', 0)) { nightBay(c, t, {}); dim(c, 0.3 * sg(t, at(S, 'L50', 2), S.dur)); plate(c, 40, 44, '現在、ロング・ベース', '#f8e8b0'); if (after(S, t, 'L50', 2)) plate(c, 40, 68, '答えは、今も海の中に', '#f8c8a0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L50', 0), S.dur), fx: 160, fy: 130 }; }
    fiveCards(c, t, 1 + Math.floor(sg(t, at(S, 'L49', 1), at(S, 'L49', 3)) * 4.99)); yearFlash(c, t, at(S, 'L49', 0), '1966', 216, 10, ''); plate(c, 40, 44, 'さらに4つの事故', '#f8e8b0'); if (after(S, t, 'L49', 4)) plate(c, 40, 68, 'その最初のひとつ', '#f8c8a0');
    return { z: 1.02, fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '呼び続ける', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'S1', 2)) { radarScope(c, t, { lost: true, other: [30, -20] }); plate(c, 40, 44, '聞こえるか', '#f8e8b0'); if (after(S, t, 'S1', 3)) plate(c, 40, 68, '返事は、ない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
  towerCab(c, t, { call: true }); yearFlash(c, t, 0.2, '1966', 216, 10, '2月4日'); if (after(S, t, 'S1', 0)) plate(c, 40, 44, '夜の東京湾', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 180, fy: 100 }; } };
const SST = { name: '最後の交信', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { if (after(S, t, 'T3', 2)) { noBox(c, t, { cross: at(S, 'T3', 2) + 0.3 }); plate(c, 40, 44, 'ブラックボックスは、なかった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; } nightBay(c, t, {}); dim(c, 0.5); counterBig(c, t, at(S, 'T3', 0), 110, 60, 133, '人', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 90 }; }
  nightBay(c, t, {}); if (!after(S, t, 'T2', 2)) b727N(c, t, 170 + 30 * sg(t, 0, S.dur), 96, 1, {}); plate(c, 40, 44, '最後の交信', '#f8e8b0'); if (after(S, t, 'T2', 2)) plate(c, 40, 68, '現在、ロング・ベース', '#f8e060'); return { z: 1.04, fx: 180, fy: 100 }; } };
const SS2 = { name: 'なぜ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { nightBay(c, t, {}); if (after(S, t, 'S2', 0)) plate(c, 40, 44, '旅客機は、なぜ落ちたのか', '#f8e8b0'); if (after(S, t, 'S2', 2)) plate(c, 40, 68, '答えは、まだ海の中に', '#f8c8a0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 120 }; } };
HP.ending = true;
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, HO, HP, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
