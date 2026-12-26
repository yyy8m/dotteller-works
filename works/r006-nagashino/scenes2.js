/* ================= 歴史 #006 長篠の戦い: scenes =================
   Maps carry the moves; the fighting is shown as banners, riders and gun smoke. No wounds, no bodies, no execution shown. */
function yearFlash(c, t, t0, big, x, y, sub) { if (t < t0) return; const e = eOut(sg(t, t0, t0 + 0.35)); y = Math.max(y, 44); x = Math.min(x, 226); c.save(); c.globalAlpha = e; R(c, x, y, 86, sub ? 48 : 24, '#141008'); R(c, x + 2, y + 2, 82, sub ? 44 : 20, '#2c2418'); TX(c, big, x + 8, y + 4, '#f8e070', 16, null); if (sub) TX(c, sub, x + 8, y + 24, '#f4ecd8', 16, null); c.restore(); }
const KyC = (c, t, o = {}) => closeUp(c, t, katsuFace({ blink: blinkOf(t, 5), grim: o.grim }), { bg: o.bg || ['#180c0a', '#4c2418'] });
const NbC = (c, t) => closeUp(c, t, nobuFace({ blink: blinkOf(t, 6) }), { bg: ['#14100a', '#4c3c14'] });
const IyC = (c, t) => closeUp(c, t, ieyaFace({ blink: blinkOf(t, 7) }), { bg: ['#0c140a', '#2c3c24'] });
const SnC = (c, t, o = {}) => closeUp(c, t, suneFace({ blink: blinkOf(t, 4), grim: o.grim }), { bg: o.bg || ['#0a0c18', '#24304c'] });
// routes on the map
const RT = {
  okazaki: [[232, 84], [210, 140], [150, 148], [90, 150], [40, 140]],
  back: [[40, 140], [100, 150], [170, 148], [236, 120]],
  detour: [[128, 130], [150, 152], [210, 146], [250, 136], [276, 120]],
  attack: [[180, 100], [150, 100]],
  retreat: [[180, 90], [230, 70], [300, 50]],
};

/* ---- KZ: the opening — the attack at Shitaragahara; what waited: river, earth walls, fence, guns; the question of the 3,000 guns ---- */
const KZ = {
  name: '設楽原', ch: '設楽原', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2', 'O3']);
    if (b === 'O3') {
      if (!after(S, t, 'O3', 4)) { textbook(c, t); plate(c, 40, 44, '鉄砲3千丁の三段撃ち？', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
      book(c, t, { title: '信長公記', lines: ['鉄砲', '奉行'] }); plate(c, 40, 44, 'どこから来た話か', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'O3', 4), lastSe(S)), fx: 160, fy: 100 };
    }
    if (b === 'O2') {
      if (!after(S, t, 'O2', 6)) { fenceView(c, t, { guns: after(S, t, 'O2', 5) }); const L = [[1, '川'], [2, '土の壁'], [3, '木の柵'], [5, '鉄砲']]; let y = 44; for (const [k, s] of L) if (after(S, t, 'O2', k)) { plate(c, 40, y, s, '#f8e8b0'); y += 24; } return { z: 1.03, fx: 120, fy: 110 }; }
      fenceView(c, t, { guns: true, fire: true, smoke: 1 }); plate(c, 40, 44, '昼過ぎまで', '#f8e8b0'); if (after(S, t, 'O2', 8)) plate(c, 40, 68, '名だたる重臣を、失う', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 };
    }
    if (!after(S, t, 'O1', 4)) { dateCard(c, t, '5月21日', '1575年　三河・設楽原', { era: '天正3年' }); return { z: 1.03 + 0.03 * sg(t, 0, at(S, 'O1', 4)), fx: 160, fy: 88 }; }
    fenceView(c, t, { riders: 0.35 + 0.5 * sg(t, at(S, 'O1', 4), lastSe(S) + 0.5) }); plate(c, 40, 44, '武田勝頼の軍勢', '#f8c8a8');
    return { z: 1.04, fx: 200, fy: 120 };
  }
};

/* ---- KA: after Shingen — Shingen dies, the army goes home; Katsuyori succeeds; Nobunaga rises; Ieyasu takes land back; Okudaira Sadamasa at Nagashino ---- */
const KA = {
  name: '信玄の死のあと', ch: '信玄の死', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { if (!after(S, t, 'L3', 3)) { IyC(c, t); plate(c, 40, 44, '徳川家康', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; } nagaCastle(c, t, {}); robe(c, SADA, 160, 150, { s: 1 }); plate(c, 40, 44, '長篠城', '#f8e8b0'); plate(c, 40, 68, '奥平貞昌', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L2') { if (!after(S, t, 'L2', 3)) { KyC(c, t); plate(c, 40, 44, '武田勝頼', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 96 }; } NbC(c, t); plate(c, 40, 44, after(S, t, 'L2', 5) ? '織田信長：天下人の座へ' : '織田信長', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; }
    honjin(c, t, { side: 'tkd', sky: ['#3c3448', '#6c5c6c', '#a88c7c'] }); dim(c, 0.3 * sg(t, at(S, 'L1', 1), at(S, 'L1', 2) + 1)); plate(c, 40, 44, '武田信玄', '#f8e8b0'); if (after(S, t, 'L1', 2)) plate(c, 40, 68, '三河攻めのさなかに、急死', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- KB: April 1575 Katsuyori marches; 15,000 surround Nagashino; 500 defenders with 200 guns and the river ravines; the granary burns ---- */
const KB = {
  name: '長篠城を囲む', ch: '長篠城', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6', 'L7']);
    if (b === 'L7') { nagaCastle(c, t, { siege: true, fire: after(S, t, 'L7', 1) }); plate(c, 40, 44, '兵糧の蔵が焼ける', '#f8c8a8'); if (after(S, t, 'L7', 4)) plate(c, 40, 68, '数日のうちに落ちる', '#f8c8c8'); return { z: 1.04, fx: 190, fy: 90 }; }
    if (b === 'L6') { nagaCastle(c, t, { siege: true }); plate(c, 40, 44, '城を守る兵：500', '#f8e8b0'); if (after(S, t, 'L6', 3)) plate(c, 40, 68, '鉄砲200丁', '#f8e8b0'); if (after(S, t, 'L6', 4)) plate(c, 40, 92, '城を囲む谷川', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L5') { nagaMap(c, t, { siege: after(S, t, 'L5', 1), labels: ['長篠城'] }); if (after(S, t, 'L5', 3)) plate(c, 40, 44, '武田軍 1万5千', '#f8c8a8'); return { z: 1.05, fx: 230, fy: 100 }; }
    honjin(c, t, { side: 'tkd' }); robe(c, KATSU, 160, 166, { s: 1.1 }); yearFlash(c, t, at(S, 'L4', 0), '1575年', 226, 44, '4月'); if (after(S, t, 'L4', 3)) plate(c, 40, 44, '信玄の三回忌のあと', '#f8e8b0'); if (after(S, t, 'L4', 4)) plate(c, 40, 68, '甲府から三河へ', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* ---- KC0: Torii Sune'emon slips out on the night of the 14th, swims under the watch; 65 km to Okazaki; the 30,000 and 8,000 ready; told they march; caught at the castle on the 16th ---- */
const KC0 = {
  name: '鳥居強右衛門', ch: '鳥居強右衛門', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L9b', 'L10']);
    if (b === 'L10') { if (!after(S, t, 'L10', 2)) { nagaMap(c, t, { okazaki: true, arrows: [[RT.back, sg(t, at(S, 'L10', 0), at(S, 'L10', 2) + 1), '#c8d8f8']], labels: ['長篠城'] }); plate(c, 40, 44, '一刻も早く、城へ', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; } nagaCastle(c, t, { siege: true }); robe(c, SUNE, 150, 168, { s: 1 }); robe(c, ASHI_T, 128, 168, { s: 1, arm: 'staff' }); robe(c, ASHI_T, 174, 168, { s: 1, arm: 'staff', flip: true }); plate(c, 40, 44, '16日の朝', '#f8e8b0'); if (after(S, t, 'L10', 5)) plate(c, 40, 68, '武田の兵に捕らえられる', '#f8c8c8'); return { z: 1.04, fx: 150, fy: 120 }; }
    if (b === 'L9b') { honjin(c, t, { side: 'tkd', sky: ['#9cb0c0', '#c8d0c8', '#e0d8c0'] }); robe(c, NOBU, 110, 166, { s: 1 }); robe(c, IEYA, 150, 166, { s: 1 }); robe(c, SUNE, 220, 166, { s: 1, flip: true, pose: 'kneel' }); plate(c, 40, 44, '城のありさまを伝える', '#f8e8b0'); if (after(S, t, 'L9b', 2)) plate(c, 40, 68, '翌日にも、大軍が出陣', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L9') { if (!after(S, t, 'L9', 2)) { nagaMap(c, t, { okazaki: true, arrows: [[RT.okazaki, sg(t, at(S, 'L9', 0), at(S, 'L9', 2)), '#f4ecd8']], labels: ['長篠城'] }); plate(c, 40, 44, 'およそ65キロ', '#f8e8b0'); return { z: 1.02, fx: 150, fy: 110 }; } VG(c, 0, 0, W, 130, ['#8cacc8', '#c8d4d8', '#e8e0cc']); PF(c, [0, 110, 80, 80, 170, 96, 250, 74, 320, 90, 320, 120, 0, 120], '#6c7c6c'); R(c, 0, 118, W, 122, '#5c6c3c'); armyLine(c, t, 160, ODA, ASHI_O, { n: 9, s: 0.7, x0: 14 }); plate(c, 40, 44, '信長の援軍 3万', '#f8e8b0'); if (after(S, t, 'L9', 4)) plate(c, 40, 68, '家康の 8千', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (!after(S, t, 'L8', 2)) { nagaCastle(c, t, { night: true }); plate(c, 40, 44, '5月14日の夜', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    SnC(c, t); plate(c, 40, 44, after(S, t, 'L8', 4) ? '川に潜り、見張りをくぐる' : '鳥居強右衛門', after(S, t, 'L8', 4) ? '#c8d8f8' : '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- KD: Katsuyori's bargain; Torii shouts the opposite; he is killed (not shown: the scene darkens on the castle); the castle holds two more days ---- */
const KD = {
  name: '城の前の叫び', ch: '叫び', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13', 'L14']);
    if (b === 'L14') { nagaCastle(c, t, {}); for (let i = 0; i < 5; i++) robe(c, ASHI_O, 124 + i * 18, 76, { s: 0.45, arm: 'up' }); plate(c, 40, 44, '城の兵は、奮い立った', '#f8e8b0'); if (after(S, t, 'L14', 2)) plate(c, 40, 68, '2日のあいだ、守り通す', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 80 }; }
    if (b === 'L13') { nagaCastle(c, t, { siege: true }); dim(c, 0.2 + 0.5 * sg(t, at(S, 'L13', 2), lastSe(S))); plate(c, 40, 44, '命令とは、まるで逆の言葉', '#f8e8b0'); if (after(S, t, 'L13', 3)) plate(c, 40, 68, 'その場で、命を奪われる', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L12') { if (!after(S, t, 'L12', 2)) { nagaCastle(c, t, { siege: true }); robe(c, SUNE, 160, 168, { s: 1.2, arm: 'up' }); plate(c, 40, 44, '城の前で、大声で', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 130 }; } SnC(c, t, { grim: true }); plate(c, 40, 44, after(S, t, 'L12', 5) ? '「持ちこたえよ」' : '「あと2〜3日で援軍が着く」', '#f8e8b0'); return { z: 1.03 + 0.02 * sg(t, at(S, 'L12', 2), lastSe(S)), fx: 160, fy: 96 }; }
    KyC(c, t); plate(c, 40, 44, after(S, t, 'L11', 5) ? '命と、望みの領地' : after(S, t, 'L11', 3) ? '「援軍は来ないと叫べ」' : '勝頼の取引', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- KE: 18 May the allies reach Shitaragahara; streams and hills, no view; Nobunaga hides his troops in broken groups, the Rengo-gawa as a moat; cut slopes, three earth walls, the horse fence ---- */
const KE = {
  name: '野原の上の城', ch: '陣城', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17', 'L18']);
    if (b === 'L18') { fenceView(c, t, { build: sg(t, at(S, 'L18', 0), at(S, 'L18', 3) + 1.5) }); plate(c, 40, 44, after(S, t, 'L18', 3) ? '馬を防ぐ柵' : after(S, t, 'L18', 1) ? '土の壁を三重に' : '斜面を削って崖に', '#f8e8b0'); if (after(S, t, 'L18', 4)) plate(c, 40, 68, '野原の上の城', '#f8c8a8'); return { z: 1.03, fx: 110, fy: 110 }; }
    if (b === 'L17') { if (!after(S, t, 'L17', 4)) { NbC(c, t); plate(c, 40, 44, after(S, t, 'L17', 3) ? '途切れ途切れに置く' : '敵から見えにくいよう', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; } nagaMap(c, t, { sides: true, labels: ['連吾川', '長篠城'] }); plate(c, 40, 44, '連吾川を堀に見立てる', '#c8d8f8'); return { z: 1.04, fx: 150, fy: 90 }; }
    if (b === 'L16') { fenceView(c, t, { build: 0 }); plate(c, 40, 44, '小さな川と丘が連なる', '#f8e8b0'); if (after(S, t, 'L16', 4)) plate(c, 40, 68, '奥までは、見渡せない', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 100 }; }
    nagaMap(c, t, { arrows: [[[[30, 140], [80, 120], [128, 100]], sg(t, at(S, 'L15', 1), at(S, 'L15', 4)), ODA]], labels: ['設楽原', '長篠城'] }); yearFlash(c, t, at(S, 'L15', 0), '5月18日', 226, 44, ''); plate(c, 40, 44, '信長3万・家康8千', '#f8e8b0');
    return { z: 1.03, fx: 140, fy: 100 };
  }
};

/* ---- KF: the Takeda council; the old retainers advise withdrawal (said to); Katsuyori chooses battle; the cups of water (said to) ---- */
const KF = {
  name: '武田の軍議', ch: '軍議', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20']);
    if (b === 'L20') { council(c, t, { night: true }); dim(c, 0.25); for (let i = 0; i < 4; i++) E(c, 86 + i * 50, 150, 4, 2, '#c8d8f8'); plate(c, 40, 44, '水杯を交わす', '#c8d8f8'); if (after(S, t, 'L20', 2)) plate(c, 40, 68, '（そう伝わる）', '#c8c0b0'); return { z: 1.04, fx: 160, fy: 130 }; }
    if (after(S, t, 'L19', 4)) { KyC(c, t, { grim: true }); plate(c, 40, 44, '勝頼は、戦うことを選ぶ', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 96 }; }
    council(c, t); plate(c, 40, 44, '武田の軍議', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 40, 68, '重臣たちは、引き上げを勧めた', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* ---- KG: night of the 20th, Sakai Tadatsugu leads about 4,000 round the Takeda front; at dawn the forts on Tobigasu-yama fall; Nagashino is relieved, the Takeda way home threatened ---- */
const KG = {
  name: '鳶ヶ巣山', ch: '鳶ヶ巣山', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L23') { nagaMap(c, t, { sides: true, fence: true, arrows: [[RT.detour, 1, TOK]], labels: ['長篠城', '鳶ヶ巣山'] }); stamp(c, t, at(S, 'L23', 1), 292, 98, '落', 30); if (after(S, t, 'L23', 2)) { c.save(); c.strokeStyle = '#3c7cd8'; c.lineWidth = 2; c.beginPath(); c.ellipse(232, 76, 16, 12, 0, 0, Math.PI * 2); c.stroke(); c.restore(); } plate(c, 40, 44, '砦は、すべて落ちた', '#f8e8b0'); if (after(S, t, 'L23', 3)) plate(c, 40, 68, '武田の帰り道が、危うい', '#f8c8a8'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L22') { nagaMap(c, t, { sides: true, fence: true, arrows: [[RT.detour, sg(t, at(S, 'L22', 1), at(S, 'L22', 6)), TOK]], labels: ['長篠城', '鳶ヶ巣山'] }); plate(c, 40, 44, '正面を回りこむ', '#f8e8b0'); if (after(S, t, 'L22', 4)) plate(c, 40, 68, '夜明け、砦を後ろから', '#f8e8b0'); return { z: 1.03, fx: 190, fy: 120 }; }
    honjin(c, t, { side: 'tkd', sky: ['#080a14', '#141a2c', '#24283c'] }); robe(c, NOBU, 120, 166, { s: 1 }); robe(c, SAKAI, 200, 166, { s: 1, flip: true }); yearFlash(c, t, at(S, 'L21', 0), '5月20日', 226, 44, '深夜'); plate(c, 40, 44, '酒井忠次', '#f8e8b0'); if (after(S, t, 'L21', 5)) plate(c, 40, 68, '別働隊 およそ4千', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* ---- KH: the 21st — the Takeda attack; Yamagata first, the gunners stay hidden and shoot; wave after wave; about 8 hours; the dead retainers named; Katsuyori to Takato; no named Oda dead; the numbers disputed ---- */
const KH = {
  name: '設楽原の決戦', ch: '決戦', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26', 'L27', 'L28', 'L29', 'L29b']);
    if (b === 'L29b') { book(c, t, { title: '信長公記', title2: '多聞院日記', lines: [] }); plate(c, 40, 44, after(S, t, 'L29b', 3) ? '多聞院日記：千余人' : '信長公記：1万人以上', after(S, t, 'L29b', 3) ? '#c8d8f8' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L29') { fenceView(c, t, { guns: true, smoke: 0.3 }); plate(c, 40, 44, '織田・徳川の側', '#f8e8b0'); plate(c, 40, 68, '名のある武将の討ち死に、なし', '#f8e8b0'); return { z: 1.03, fx: 100, fy: 110 }; }
    if (b === 'L28') { if (!after(S, t, 'L28', 8)) { bgF(c, '#1c140c'); const names = ['山県昌景', '馬場信春', '内藤昌秀', '真田信綱', '土屋昌続']; names.forEach((n, i) => { if (after(S, t, 'L28', i + 1)) plate(c, 60 + (i % 2) * 110, 44 + i * 20, n, '#f8c8c8'); }); return { z: 1.02, fx: 160, fy: 96 }; } nagaMap(c, t, { sides: true, fence: true, arrows: [[RT.retreat, sg(t, at(S, 'L28', 8), lastSe(S)), TKD]], labels: ['長篠城'] }); plate(c, 40, 44, '勝頼は、信濃の高遠城へ', '#f8c8a8'); return { z: 1.03, fx: 200, fy: 90 }; }
    if (b === 'L27') { fenceView(c, t, { guns: true, fire: true, smoke: 1, sky: ['#c8a878', '#e8c898', '#f0e0c0'] }); plate(c, 40, 44, '昼過ぎまで、およそ8時間', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L26') { fenceView(c, t, { guns: true, fire: true, smoke: 0.8, riders: 0.6 + 0.2 * Math.sin(t * 2) }); plate(c, 40, 44, after(S, t, 'L26', 2) ? '二番手、三番手' : '山県隊、退く', '#f8c8a8'); if (after(S, t, 'L26', 4)) plate(c, 40, 68, '多くが、鉄砲に倒れた', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L25') { fenceView(c, t, { guns: after(S, t, 'L25', 2), fire: after(S, t, 'L25', 4), smoke: after(S, t, 'L25', 4) ? 0.7 : 0, riders: sg(t, at(S, 'L25', 0), at(S, 'L25', 4)) * 0.6 }); plate(c, 40, 44, '一番手：山県昌景', '#f8c8a8'); if (after(S, t, 'L25', 3)) plate(c, 40, 68, '足軽は、身を隠して撃つ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    nagaMap(c, t, { sides: true, fence: true, arrows: [[RT.attack, sg(t, at(S, 'L24', 2), at(S, 'L24', 3) + 1), TKD]], labels: ['設楽原', '長篠城'] }); yearFlash(c, t, at(S, 'L24', 0), '5月21日', 226, 44, '朝');
    return { z: 1.04, fx: 150, fy: 100 };
  }
};

/* ---- KI: the pause before the truth — was it 3,000 guns and the three-rank volley? ---- */
const KI = {
  name: '三段撃ち', ch: '三段撃ち', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) { textbook(c, t); dim(c, 0.4 * sg(t, at(S, 'L30', 0) - 1, at(S, 'L30', 0) + 1)); if (after(S, t, 'L30', 2)) plate(c, 40, 44, '3千丁と、三段撃ち？', '#f8e8b0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L30', 0), lastSe(S)), fx: 160, fy: 100 }; }
};

/* ---- KJ: what the records say — Shinchō-kōki: five gun commanders, no three ranks; about 1,000 gunners; the 3,000 and the volley from the Edo-period Hoan Shinchō-ki, spread by Meiji schoolbooks; a re-enactor: impossible ---- */
const KJ = {
  name: '古い書を確かめる', ch: '記録', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33', 'L34']);
    if (b === 'L34') { bgF(c, '#1c1810'); robe(c, ASHI_O, 150, 150, { s: 1.4, arm: 'reach' }); L(c, 160, 110, 196, 110, '#2c2018', 3); c.save(); c.globalAlpha = 0.6 * (Math.sin(t * 2) > 0 ? 1 : 0.3); E(c, 210, 108, 14, 9, '#e8e8e0'); c.restore(); plate(c, 40, 44, '火縄銃の再現', '#f8e8b0'); if (after(S, t, 'L34', 1)) plate(c, 40, 68, '「三段撃ちは、できない」', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L33') { if (!after(S, t, 'L33', 3)) { book(c, t, { title: '甫庵信長記', lines: ['三千', '挺'] }); plate(c, 40, 44, '江戸時代の甫庵信長記', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; } textbook(c, t); plate(c, 40, 44, '明治の教科書', '#f8e8b0'); if (after(S, t, 'L33', 4)) plate(c, 40, 68, '一気に、広まった', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L32') { book(c, t, { title: '信長公記', lines: ['千', '計'] }); plate(c, 40, 44, after(S, t, 'L32', 4) ? '3千は、多すぎる' : '鉄砲隊：1000人ほど', after(S, t, 'L32', 4) ? '#f8c8a8' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    book(c, t, { title: '信長公記', lines: ['鉄砲', '奉行', '五人'] }); plate(c, 40, 44, after(S, t, 'L31', 5) ? '三段撃ちの記述は、ない' : after(S, t, 'L31', 3) ? '鉄砲奉行5人に指揮' : '信長公記', after(S, t, 'L31', 5) ? '#f8c8a8' : '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- KK: why the Takeda lost — the field fortress met with the old way; smoke and noise hid the defences; but attacking guns behind a fence was the normal way then ---- */
const KK = {
  name: 'なぜ敗れたのか', ch: '敗因', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L37b']);
    if (b === 'L37b') { fenceView(c, t, { guns: true, smoke: 0.4, riders: 0.4 }); plate(c, 40, 44, '織田も、かつて', '#f8e8b0'); plate(c, 40, 68, '数で劣りながら攻めかかった', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L37') { fenceView(c, t, { guns: true, riders: 0.5 }); plate(c, 40, 44, '当時は、正面からの攻め方', '#f8e8b0'); if (after(S, t, 'L37', 4)) plate(c, 40, 68, '愚かな策では、なかった', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L36') { fenceView(c, t, { guns: true, fire: true, smoke: 1 }); c.save(); for (let i = 0; i < 16; i++) { const u = (t * 0.1 + i / 16) % 1; c.globalAlpha = 0.45 * (1 - u * 0.5); E(c, 170 + (i % 4) * 36 + u * 20, 60 + Math.floor(i / 4) * 24 - u * 10, 26 + u * 10, 16 + u * 6, i % 2 ? '#e8e8e0' : '#d8d8d0'); } c.restore(); plate(c, 40, 44, '音と煙', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 68, '相手の守りが、つかめない', '#f8c8a8'); return { z: 1.03, fx: 200, fy: 100 }; }
    fenceView(c, t, {}); if (after(S, t, 'L35', 3)) plate(c, 40, 44, '川と崖、土の壁と柵', '#f8e8b0'); if (after(S, t, 'L35', 6)) plate(c, 40, 68, 'それまでどおりの攻め方', '#f8c8a8');
    return { z: 1.03, fx: 110, fy: 110 };
  }
};

/* ---- KL: after — Nobunaga stronger, Ieyasu holds Mikawa; the Takeda fall in 1582; Sadamasa becomes Nobumasa and marries Kame-hime; Torii remembered ---- */
const KL = {
  name: 'その後', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41']);
    if (b === 'L41') { nagaCastle(c, t, {}); plate(c, 40, 44, '鳥居強右衛門', '#f8e8b0'); if (after(S, t, 'L41', 2)) plate(c, 40, 68, '忠義の人として、名を残す', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L40') { hall(c, t, { day: true }); robe(c, SADA, 140, 160, { s: 1.1 }); robe(c, KAME, 190, 160, { s: 1.1, flip: true }); plate(c, 40, 44, '奥平貞昌 → 信昌', '#f8e8b0'); if (after(S, t, 'L40', 2)) plate(c, 40, 68, '家康の長女・亀姫を妻に', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L39') { honjin(c, t, { side: 'tkd', sky: ['#3c3448', '#6c5c6c', '#a88c7c'] }); dim(c, 0.2 + 0.4 * sg(t, at(S, 'L39', 2), lastSe(S))); yearFlash(c, t, at(S, 'L39', 2), '1582年', 226, 44, '7年後'); plate(c, 40, 44, '武田氏、滅びる', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (!after(S, t, 'L38', 4)) { NbC(c, t); plate(c, 40, 44, '天下人として、さらに', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 }; } IyC(c, t); plate(c, 40, 44, '徳川家康：三河を完全に', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- KM: closing — the walls, the fence, the over-told volley ---- */
const KM = {
  name: '語られすぎた話', ch: '結び', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L42', 3)) { book(c, t, { title: '信長公記', lines: ['鉄砲', '奉行'] }); dim(c, 0.1 + 0.5 * sg(t, at(S, 'L42', 4), lastSe(S) + 1)); return { z: 1.02, fx: 160, fy: 100 }; }
    fenceView(c, t, { sky: ['#3c3448', '#8c6c7c', '#e8a87c'] }); plate(c, 40, 44, after(S, t, 'L42', 1) ? '馬を防ぐ柵' : '三重の土の壁', '#f8e8b0');
    return { z: 1.02, fx: 110, fy: 110 };
  }
};
KM.bgmTrack = (S, tr) => { tr.fin = 3; };
KM.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '設楽原', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { fenceView(c, t, { riders: sg(t, 0, at(S, 'S1', 3)) * 0.7, guns: after(S, t, 'S1', 3) }); plate(c, 40, 44, '1575年 設楽原', '#f8e8b0'); let y = 68; for (const [k, s] of [[3, '川'], [4, '土の壁'], [5, '柵']]) if (after(S, t, 'S1', k)) { plate(c, 40, y, s, '#f8e8b0'); y += 24; } return { z: 1.04, fx: 160, fy: 110 }; } };
const SST = { name: '三段撃ち', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { if (after(S, t, 'T3', 1)) { book(c, t, { title: '甫庵信長記', lines: ['三千', '挺'] }); plate(c, 40, 44, '江戸時代の書物から', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; } textbook(c, t); plate(c, 40, 44, '3千丁と三段撃ち', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
  if (after(S, t, 'T2', 2)) { book(c, t, { title: '信長公記', lines: ['鉄砲', '奉行'] }); plate(c, 40, 44, '信長公記に、記述はない', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
  textbook(c, t); plate(c, 40, 44, '鉄砲3千丁の三段撃ち', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; } };
const SS2 = { name: '設楽原の朝', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { fenceView(c, t, { fog: 0.5 - 0.3 * sg(t, 0, S.dur) }); if (after(S, t, 'S2', 2)) plate(c, 40, 44, 'なぜ、敗れたのか', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; } };
