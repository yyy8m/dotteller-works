/* ================= 記録 #047 ホテルニュージャパン火災: scenes ================= */
const TIME = (c, t, t0, hm, sub = '') => yearFlash(c, t, t0, hm, 216, 10, sub);

/* ---- NZ: cold open — 8 Feb 1982, after 3 am, a guest room on the 9th floor; 33 died, 13 of them by jumping (numbers only);
   a cigarette in bed; why so many?; the bell, the PA, the sprinkler ---- */
const NZ = {
  name: '永田町のホテル', ch: '火災', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) {
      if (t < at(S, 'C3', 1) - 0.2) { guardRoom(c, t, {}); plate(c, 40, 44, '鳴らなかった非常ベル', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 90 }; }
      if (t < at(S, 'C3', 2) - 0.2) { paRack(c, t); plate(c, 40, 44, '流れなかった館内放送', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
      sprinkler(c, t, { gap: after(S, t, 'C3', 3) }); plate(c, 40, 110, '水の届かないスプリンクラー', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'C3', 2), S.dur), fx: 160, fy: 70 };
    }
    if (t > S.t2) { room938(c, t, { fire: 0.3 + 0.3 * sg(t, S.t2, at(S, 'C2', 2)) }); plate(c, 40, 44, '火元は、寝タバコ', '#f8e8b0'); if (after(S, t, 'C2', 1)) plate(c, 40, 68, 'なぜ、ここまで', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 110 }; }
    if (t > S.t1) {
      if (t < at(S, 'C1', 1) - 0.2) { hotelExt(c, t, { fire: 1, smoke: 1 }); plate(c, 40, 44, '9階と10階へ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 70 }; }
      hotelExt(c, t, { fire: 0.8, smoke: 1 }); dim(c, 0.6); counterBig(c, t, at(S, 'C1', 1), 110, 60, 33, '人', '#f8c8c8'); if (after(S, t, 'C1', 2)) plate(c, 40, 110, 'うち13人は、窓から', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 };
    }
    const k = sg(t, 0.4, lastSe(S)); hotelExt(c, t, { fire: 0.3 * sg(t, at(S, 'C0', 1), at(S, 'C0', 3) + 1), smoke: 0.5 * k });
    yearFlash(c, t, 0.4, '1982', 216, 10, '2月8日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '午前3時すぎ', '#f8e8b0'); if (after(S, t, 'C0', 2)) plate(c, 40, 68, 'ホテルニュージャパン', '#f8e8b0');
    return { z: 1.03 + 0.03 * k, fx: 160, fy: 74 };
  }
};

/* ---- NA: the hotel — opened 1960, 2 basements + 10 floors, Nagatacho; the Y-shaped plan, 120-degree corridors, dead ends; hard to find your way ---- */
const NA = {
  name: 'ホテルニュージャパン', ch: 'ホテル', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { floorPlan(c, t, { dead: true }); plate(c, 40, 44, '方角が分かりにくい', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L2') { floorPlan(c, t, { dead: after(S, t, 'L2', 2) }); plate(c, 40, 44, 'Y字の建物', '#f8e8b0'); if (after(S, t, 'L2', 1)) plate(c, 40, 68, '廊下は120度に分かれる', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    hotelExt(c, t, {}); yearFlash(c, t, at(S, 'L1', 0), '1960', 216, 10, '開業'); if (after(S, t, 'L1', 1)) plate(c, 40, 44, '地下2階・地上10階', '#f8e8b0'); if (after(S, t, 'L1', 2)) plate(c, 40, 68, '東京・永田町', '#f8e8b0');
    return { z: 1.02 + 0.02 * sg(t, at(S, 'L1', 0), lastSe(S)), fx: 160, fy: 96 };
  }
};

/* ---- NB: the law and the owner — Sennichi 1972 (118 dead), the fire law revised, sprinklers retroactively required, deadline 31 Mar 1979;
   May 1979 Yokoi buys the hotel; 410 staff cut to under 180; every expense needs his approval; nothing inspected or repaired ---- */
const NB = {
  name: '消防法とオーナー', ch: '備え', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6', 'L7', 'L8']);
    if (b === 'L8') { paRack(c, t); dim(c, 0.3); plate(c, 40, 44, '支出には、社長の決裁', '#f8e8b0'); if (after(S, t, 'L8', 1)) plate(c, 40, 68, '点検も修理も、されない', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L7') { frontDesk(c, t, {}); const n = Math.round(lerp(410, 180, eOut(sg(t, at(S, 'L7', 1), at(S, 'L7', 1) + 2)))); for (let i = 0; i < Math.round(n / 41); i++) person(c, CLERK, 50 + i * 24, 160, { f: -1, s: 0.8 }); plate(c, 40, 44, after(S, t, 'L7', 2) ? '社員 410人→180人足らず' : '社員 ' + (after(S, t, 'L7', 1) ? n : 410) + '人', '#f8e8b0'); if (after(S, t, 'L7', 2)) plate(c, 40, 68, '給料の支払いは遅れた', '#c8d0e0'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L6') { hotelExt(c, t, {}); owner(c, t, 160, 148, 1.2); yearFlash(c, t, at(S, 'L6', 0), '1979', 216, 10, '5月'); plate(c, 40, 44, '横井英樹が買い取る', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L5') { sprinkler(c, t, {}); plate(c, 40, 92, 'スプリンクラーが義務に', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 116, '期限：1979年3月31日', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 80 }; }
    sennichi(c, t); yearFlash(c, t, at(S, 'L4', 0), '1972', 216, 10, '大阪'); plate(c, 40, 44, '千日デパート火災', '#f8e8b0'); if (after(S, t, 'L4', 1)) counterBig(c, t, at(S, 'L4', 1), 40, 68, 118, '人', '#f8c8c8'); if (after(S, t, 'L4', 2)) plate(c, 40, 120, '消防法が改められる', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- NC: 8 Feb 1982 after 3 am — 352 guests, 4 on duty at the front; a clerk goes up to nap, a smell on 9F; smoke from 938, a layer under the ceiling, about 3:15;
   alone and uneasy, he goes back down by lift and does not think of the house phone ---- */
const NC = {
  name: '9階の煙', ch: '発見', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11', 'L12']);
    if (b === 'L12') { corridor(c, t, { lift: true, smoke: 0.6 }); person(c, CLERK, 30, 152, { f: -1, s: 1, flip: true }); plate(c, 40, 44, '1人では不安', '#f8e8b0'); if (after(S, t, 'L12', 1)) plate(c, 40, 68, '内線電話は、使わなかった', '#f8c8c8'); return { z: 1.03, fx: 80, fy: 110 }; }
    if (b === 'L11') { if (t < at(S, 'L11', 1) - 0.2) { floorPlan(c, t, { mark938: true, fire: true }); plate(c, 40, 44, '938号室', '#f8e060'); return { z: 1.05, fx: R938[0] - 20, fy: R938[1] - 10 }; } corridor(c, t, { smoke: 0.3 + 0.4 * sg(t, at(S, 'L11', 1), lastSe(S)) }); TIME(c, t, at(S, 'L11', 2), '3:15', 'ごろ'); plate(c, 40, 110, '天井の下に、煙の層', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 80 }; }
    if (b === 'L10') { corridor(c, t, { lift: true, smoke: 0.15 }); person(c, CLERK, 40 + 20 * sg(t, at(S, 'L10', 0), at(S, 'L10', 2)), 152, { f: Math.floor(t * 4) % 2, s: 1 }); plate(c, 40, 44, '仮眠を取ろうと、9階へ', '#f8e8b0'); if (after(S, t, 'L10', 1)) plate(c, 40, 68, '嫌なにおい', '#f8c8a0'); return { z: 1.03, fx: 100, fy: 110 }; }
    frontDesk(c, t, {}); for (let i = 0; i < 4; i++) person(c, CLERK, 70 + i * 50, 150, { f: -1, s: 0.9 }); yearFlash(c, t, at(S, 'L9', 0), '1982', 216, 10, '2月8日'); if (after(S, t, 'L9', 1)) plate(c, 40, 44, '宿泊客', '#f8e8b0'); counterBig(c, t, at(S, 'L9', 1), 40, 66, 352, '人', '#f8e8b0'); if (after(S, t, 'L9', 2)) plate(c, 40, 104, '当直の従業員：4人', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- ND: back up with two others and the master key; a cry in English; the British guest staggers out; the fire reaching the ceiling;
   the extinguisher, the fire returns from inside the bed; the hose cabinet, the hose torn from his hands ---- */
const ND = {
  name: '938号室', ch: '初期消火', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15', 'L16']);
    if (b === 'L16') { hoseCab(c, t, { drop: after(S, t, 'L16', 1) }); plate(c, 40, 44, '消火栓のホース', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 40, 68, '消火は、あきらめた', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L15') { const re = after(S, t, 'L15', 3); room938(c, t, { fire: re ? 0.3 + 0.5 * sg(t, at(S, 'L15', 2), lastSe(S)) : 0.4 * (1 - sg(t, at(S, 'L15', 0), at(S, 'L15', 2))), spray: !re }); plate(c, 40, 44, re ? 'ベッドの中に、火が残っていた' : '消火器で、いったん消える', re ? '#f8c8c8' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L14') { room938(c, t, { fire: 0.7 }); person(c, GUEST, lerp(30, 60, sg(t, at(S, 'L14', 0), at(S, 'L14', 1))), 152, { f: Math.floor(t * 3) % 2, s: 1, arm: 'cover' }); plate(c, 40, 44, 'イギリス人の男性客', '#f8e8b0'); if (after(S, t, 'L14', 1)) plate(c, 40, 68, '炎が、天井へ', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    corridor(c, t, { smoke: 0.5, fireX: after(S, t, 'L13', 2) ? 158 : null }); for (let i = 0; i < 3; i++) person(c, CLERK, 196 + i * 16, 152, { f: -1, s: 1, arm: i === 0 && after(S, t, 'L13', 1) ? 'fwd' : null });
    plate(c, 40, 44, 'マスターキーを持って', '#f8e8b0'); if (after(S, t, 'L13', 2)) plate(c, 40, 68, '中から、英語の声', '#f8c8a0');
    return { z: 1.03, fx: 150, fy: 100 };
  }
};

/* ---- NE: midpoint turn — the other clerk calls the guard room; no alarm lamp lit, so 'a false alarm'; the guard told to ring the bell does not know how;
   the PA broken; 103 guests on 9F and 10F, not told; no staff guided anyone ---- */
const NE = {
  name: '知らされなかった客', ch: '警報', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19', 'L20', 'L21']);
    if (b === 'L21') { corridor(c, t, { smoke: 0.8 }); dim(c, 0.25); plate(c, 40, 110, '避難の案内は、なかった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L20') { floorPlan(c, t, { smoke: 0.3 }); counterBig(c, t, at(S, 'L20', 0), 40, 44, 103, '人', '#f8e8b0'); plate(c, 40, 82, '9階と10階の客', '#f8e8b0'); if (after(S, t, 'L20', 1)) plate(c, 40, 120, '知らされないまま', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L19') { paRack(c, t); plate(c, 40, 120, '非常放送の設備は、故障', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L18') { guardRoom(c, t, { q: after(S, t, 'L18', 1) }); person(c, GUARD, 150, 160, { f: -1, s: 1 }); plate(c, 40, 120, '使い方を、知らなかった', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 100 }; }
    frontDesk(c, t, { ring: true }); person(c, CLERK, 210, 150, { f: -1, s: 1, arm: 'reach' }); plate(c, 40, 44, '警備室へ電話', '#f8e8b0'); if (after(S, t, 'L17', 1)) plate(c, 40, 68, '報知器は、鳴っていない', '#c8d0e0'); if (after(S, t, 'L17', 2)) plate(c, 40, 92, '「誤作動だ」', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- NF: flashover about 3:24 in 938 and the corridor; fire and smoke through wooden doors and gaps; first 119 at 3:39 from a taxi driver;
   staff called about 20 minutes after discovery, afraid of the owner ---- */
const NF = {
  name: 'フラッシュオーバー', ch: '延焼', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24', 'L25']);
    if (b === 'L25') { frontDesk(c, t, {}); person(c, CLERK, 220, 150, { f: -1, s: 1, arm: Math.sin(t * 1.5) > 0 ? 'reach' : null }); dim(c, 0.3); plate(c, 40, 44, '従業員の通報は、20分ほどあと', '#f8e8b0'); if (after(S, t, 'L25', 1)) plate(c, 40, 68, '社長に叱られることを恐れた', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L24') { phoneBox(c, t); TIME(c, t, at(S, 'L24', 0), '3:39', 'ごろ'); plate(c, 40, 44, '最初の119番', '#f8e8b0'); if (after(S, t, 'L24', 1)) plate(c, 40, 68, 'タクシーの運転手', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L23') { floorPlan(c, t, { smoke: 0.4 + 0.6 * sg(t, at(S, 'L23', 0), lastSe(S)), fire: true }); plate(c, 40, 44, '木のドア、壁のすき間から', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    const k = sg(t, at(S, 'L22', 1), at(S, 'L22', 2)); corridor(c, t, { smoke: 0.8, fireX: 158 }); if (k > 0) { c.save(); c.globalAlpha = 0.7 * k; R(c, 0, 34, W, 60 * k, '#f87020'); c.restore(); glow(c, 160, 70, 200, 60, '#f8a040', 0.4 * k); }
    TIME(c, t, at(S, 'L22', 0), '3:24', 'ごろ'); if (after(S, t, 'L22', 2)) plate(c, 40, 110, 'フラッシュオーバー', '#f8c8a0');
    return { z: 1.03 + 0.04 * k, fx: 160, fy: 80 };
  }
};

/* ---- NG: the firefighters see guests calling from 9F windows, sheets tied as ropes; 13 jumped (number only, no figures falling);
   the Japanese-American businessman who helped others; the special rescue team on the roof, four pulled up by hand; about 20 flashovers in an hour ---- */
const NG = {
  name: '窓と屋上', ch: '救助', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28', 'L29', 'L30']);
    if (b === 'L30') { hotelExt(c, t, { fire: 1, smoke: 1, trucks: true }); const n = Math.min(20, Math.floor(sg(t, at(S, 'L30', 0), at(S, 'L30', 0) + 3) * 20)); plate(c, 40, 44, '1時間に ' + n + '回', '#f8c8a0'); if (after(S, t, 'L30', 1)) plate(c, 40, 68, '3分に1回', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L29') { roofRescue(c, t); plate(c, 40, 44, '特別救助隊', '#f8e8b0'); if (after(S, t, 'L29', 1)) plate(c, 40, 68, '素手で、4人を', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L28') { corridor(c, t, { smoke: 0.9 }); dim(c, 0.3); person(c, GUEST, 120, 152, { f: -1, s: 1, arm: 'wave' }); plate(c, 40, 44, '日系アメリカ人の実業家', '#f8e8b0'); if (after(S, t, 'L28', 1)) plate(c, 40, 68, 'ほかの客を、逃がそうと', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 110 }; }
    if (b === 'L27') { hotelExt(c, t, { fire: 1, smoke: 1 }); dim(c, 0.65); counterBig(c, t, at(S, 'L27', 1), 110, 60, 13, '人', '#f8c8c8'); plate(c, 40, 110, '熱さに、耐えきれず', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    hotelExt(c, t, { fire: 1, smoke: 1, trucks: true, people: true, sheet: after(S, t, 'L26', 2) }); plate(c, 40, 44, '9階の窓から', '#f8e8b0'); if (after(S, t, 'L26', 2)) plate(c, 40, 68, 'シーツをつないで', '#f8e8b0');
    return { z: 1.06, fx: 140, fy: 70 };
  }
};

/* ---- NH: the largest turnout — 627 firefighters, 12 ladder trucks, 63 rescued; fire out at 12:36; 33 dead, 34 injured, 7F–10F burnt;
   that morning the owner in a bow tie with a loudhailer: 'only 9F and 10F, a blessing in a misfortune' ---- */
const NH = {
  name: '鎮火', ch: '鎮火', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33']);
    if (b === 'L33') { hotelExt(c, t, { ruin: true, smoke: 0.4, lit: false }); owner(c, t, 170, 148, 1.3, { horn: after(S, t, 'L33', 1) }); plate(c, 40, 44, '蝶ネクタイ姿の社長', '#f8e8b0'); if (after(S, t, 'L33', 1)) plate(c, 40, 68, '「不幸中の幸い」', '#f8c8a0'); return { z: 1.04, fx: 170, fy: 110 }; }
    if (b === 'L32') { hotelExt(c, t, { ruin: true, smoke: 0.6 }); TIME(c, t, at(S, 'L32', 0), '12:36', '鎮火'); if (after(S, t, 'L32', 1)) plate(c, 40, 44, '死者33人・負傷者34人', '#f8e8b0'); if (after(S, t, 'L32', 2)) plate(c, 40, 68, '7階から10階が焼けた', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; }
    hotelExt(c, t, { fire: 0.8, smoke: 1, trucks: true }); counterBig(c, t, at(S, 'L31', 1), 40, 44, 627, '人', '#f8e8b0'); if (after(S, t, 'L31', 1)) plate(c, 40, 82, 'はしご車12台', '#f8e8b0'); if (after(S, t, 'L31', 2)) plate(c, 40, 106, '救助：63人', '#c8f0c8');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- NI: the pause before the truth — why no bell, no PA, no sprinkler?; past the deadline, none on 4F–10F; heads with no pipe; inspections every half year;
   the 1981 order, a report of repairs not done; fire doors held by carpet, no drills; the owner before the Diet ---- */
const NI = {
  name: '守られなかった備え', ch: '真相', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'L36', 'L37', 'L38', 'L39', 'L40']);
    if (b === 'L40') { dietRoom(c, t); plate(c, 40, 44, '国会で：「教育してきた」', '#f8e8b0'); if (after(S, t, 'L40', 1)) plate(c, 40, 68, '訓練は、ほとんどなかった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L39') { fireDoor(c, t, {}); plate(c, 40, 44, '閉まらなかった防火扉', '#f8c8c8'); if (after(S, t, 'L39', 1)) plate(c, 40, 68, '避難訓練も、なし', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 120 }; }
    if (b === 'L38') { inspection(c, t - at(S, 'L38', 0), { paper: true, order: true }); yearFlash(c, t, at(S, 'L38', 0), '1981', 216, 10, '9月'); plate(c, 40, 44, '命令書', '#f8c8a0'); if (after(S, t, 'L38', 1)) plate(c, 40, 68, '報告書は「直した」', '#f8e8b0'); if (after(S, t, 'L38', 2)) plate(c, 40, 116, '実際は、直されていない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L37') { inspection(c, t - at(S, 'L37', 0), { paper: after(S, t, 'L37', 1) }); plate(c, 40, 44, '半年に1度の立ち入り検査', '#f8e8b0'); if (after(S, t, 'L37', 1)) plate(c, 40, 68, 'そのたびに、指摘', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L36') { sprinkler(c, t, { gap: true }); plate(c, 40, 110, '水を送る管が、つながっていない', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 50 }; }
    if (b === 'L35') { hotelExt(c, t, { ruin: true, lit: false }); for (let f = 4; f <= 10; f++) R(c, HX - 6, floorY(f) + 3, 4, 5, '#f84040'); plate(c, 40, 44, '期限を過ぎても', '#f8e8b0'); if (after(S, t, 'L35', 1)) plate(c, 40, 68, '4階から10階に、なし', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 96 }; }
    sprinkler(c, t, {}); dim(c, 0.5 * sg(t, at(S, 'L34', 0) - 1, at(S, 'L34', 0) + 1)); if (after(S, t, 'L34', 1)) plate(c, 40, 110, 'なぜ、止めなかったのか', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L34', 0), lastSe(S)), fx: 160, fy: 70 };
  }
};

/* ---- NJ: two days later the business banned, soon closed; Yokoi tried, the Supreme Court in 1993, 3 years in prison;
   the court: if you cannot afford the equipment, do not run the hotel, close until it is fitted ---- */
const NJ = {
  name: '判決', ch: '裁判', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43']);
    if (b === 'L43') { courtRoom(c, t); plate(c, 40, 44, '設備のお金がないなら', '#f8e8b0'); if (after(S, t, 'L43', 1)) plate(c, 40, 68, '経営を引き受けるべきでない', '#f8e8b0'); if (after(S, t, 'L43', 2)) plate(c, 40, 92, '付けるまで、営業を休むべき', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L42') { courtRoom(c, t); yearFlash(c, t, at(S, 'L42', 1), '1993', 216, 10, '最高裁'); plate(c, 40, 44, '業務上過失致死傷', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 40, 68, '禁錮3年の実刑', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 96 }; }
    hotelExt(c, t, { ruin: true, lit: false }); if (after(S, t, 'L41', 1)) { c.save(); c.translate(160, 110); c.rotate(-0.12); R(c, -60, -14, 120, 28, '#c82828'); R(c, -56, -10, 112, 20, '#f8f0e0'); TX(c, '営業禁止', -32, -8, '#c82828', 16, null); c.restore(); }
    plate(c, 40, 44, '火事から2日後', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- NK: the ruin stood 14 years, pulled down in 1996, the tower opened 2002; the Kannon at Zojoji, 8 Feb 1987; the bell, the PA, the sprinkler; the many missing precautions ---- */
const NK = {
  name: '跡地', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L44', 'L45', 'L46', 'L47']);
    if (b === 'L47') { hotelExt(c, t, { lit: true }); dim(c, 0.15 + 0.5 * sg(t, at(S, 'L47', 1), lastSe(S))); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L46') { const k = t < at(S, 'L46', 1) - 0.2 ? 0 : t < at(S, 'L46', 2) - 0.2 ? 1 : 2; if (k === 0) guardRoom(c, t, {}); else if (k === 1) paRack(c, t); else sprinkler(c, t, { gap: true }); dim(c, 0.2); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L45') { kannon(c, t); yearFlash(c, t, at(S, 'L45', 0), '1987', 216, 10, '2月8日'); plate(c, 40, 44, '増上寺の観音像', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (after(S, t, 'L44', 2)) { tower(c, t); yearFlash(c, t, at(S, 'L44', 2), '2002', 216, 10, ''); plate(c, 40, 44, 'プルデンシャルタワー', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; }
    hotelExt(c, t, { ruin: true, lit: false }); plate(c, 40, 44, '14年間、廃墟のまま', '#f8e8b0'); if (after(S, t, 'L44', 1)) plate(c, 40, 68, '1996年に取り壊し', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};
NK.bgmTrack = (S, tr) => { tr.fin = 3; };
NK.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '永田町のホテル', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const k = sg(t, 0.2, S.dur); hotelExt(c, t, { fire: 0.4 + 0.5 * k, smoke: k }); yearFlash(c, t, 0.2, '1982', 216, 10, '2月8日'); if (after(S, t, 'S1', 1)) plate(c, 40, 110, '午前3時すぎ、9階', '#f8e8b0'); return { z: 1.04 + 0.03 * k, fx: 160, fy: 70 }; } };
const SST = { name: '非常ベル', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { if (after(S, t, 'T3', 1)) { sprinkler(c, t, { gap: true }); plate(c, 40, 110, '4階から上に、なかった', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 60 }; } hotelExt(c, t, { fire: 0.8, smoke: 1 }); dim(c, 0.6); counterBig(c, t, at(S, 'T3', 0), 110, 60, 33, '人', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 90 }; }
  if (after(S, t, 'T2', 2)) { paRack(c, t); plate(c, 40, 120, '放送の設備は、壊れていた', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
  guardRoom(c, t, { q: true }); person(c, GUARD, 150, 160, { f: -1, s: 1 }); plate(c, 40, 120, '使い方を、知らなかった', '#f8c8c8'); return { z: 1.04, fx: 200, fy: 100 }; } };
const SS2 = { name: '9階', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { corridor(c, t, { smoke: 0.5 + 0.3 * sg(t, 0, S.dur) }); if (after(S, t, 'S2', 2)) plate(c, 40, 110, 'その夜、9階では', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 90 }; } };

[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
