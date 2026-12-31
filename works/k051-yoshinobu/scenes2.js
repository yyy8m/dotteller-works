/* ================= 記録 #051 吉展ちゃん誘拐殺人事件: scenes ================= */
// The boy is never drawn: the empty park, the swing, a small shoe, the Jizo stand in for him. His death is told in words only.
const TIME = (c, t, t0, hm, sub = '') => yearFlash(c, t, t0, hm, 216, 10, sub);
const HIC = (o = {}) => (c, t) => closeFace(c, t, hiraFace('h', Object.assign({ blink: blinkOf(t) }, o)), { spk: 'hira' });
const OHC = (o = {}) => (c, t) => closeFace(c, t, oharaFace('o', Object.assign({ blink: blinkOf(t, 3.7) }, o)), { spk: 'ohara', bg: ['#0c0a08', '#3c3428'], glow: '#d8c8a8' });

/* ---- YZ: cold open — 25 April 1963, the voice on every TV and radio; a 4-year-old taken; the first case to rouse the country through the media; whose voice? ---- */
const YZ = {
  name: '犯人の声', ch: '声', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { bgF(c, '#0c0c10', t); reelDeck(c, t, 160, 110, 2.2, { rec: false }); plate(c, 40, 44, '声の主は、だれなのか', '#f8e8b0'); if (after(S, t, 'C3', 1)) plate(c, 40, 68, '答えまで、2年3か月', '#f8c8a0'); return { z: 1.03 + 0.03 * sg(t, S.t3, S.dur), fx: 160, fy: 110 }; }
    if (t > S.t2) { homeRoom(c, t, { night: true }); radio(c, t, 110, 140, 1.4); tvSet(c, t, 220, 132, 1.3, { scr: 'wave' }); plate(c, 40, 44, '声を流して、情報を求める', '#f8e8b0'); if (after(S, t, 'C2', 2)) plate(c, 40, 68, '初めての事件', '#f8c8a0'); return { z: 1.04, fx: 170, fy: 120 }; }
    if (t > S.t1) { park(c, t, { dark: true }); plate(c, 40, 44, '4歳の男の子', '#f8e8b0'); if (after(S, t, 'C1', 1)) plate(c, 40, 68, '身代金を奪った、誘拐犯', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, S.t1, S.t2), fx: 230, fy: 120 }; }
    storeTV(c, t, {}); crowd(c, t, 160, 5, 50, 56); TIME(c, t, 0.3, '1963', '4月25日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, 'テレビ、ラジオで', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, 0, S.t1), fx: 160, fy: 110 };
  }
};

/* ---- YA: 31 March 1963, Iriya, Taito-ku; the boy goes to the park and is gone; the parents think he is lost ---- */
const YA = {
  name: '入谷の公園', ch: '行方不明', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { koban(c, t, {}); person(c, FATHER, 222, 160, { flip: true, expr: 'sad' }); person(c, MOTHER, 248, 160, { flip: true, expr: 'sad' }); person(c, POL, 186, 160, {}); plate(c, 40, 44, after(S, t, 'L3', 2) ? '新聞も、行方不明と' : '迷子だと思った', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 120 }; }
    if (b === 'L2') { park(c, t, {}); plate(c, 40, 44, '家の近くの公園', '#f8e8b0'); if (after(S, t, 'L2', 3)) plate(c, 40, 68, '行方が、わからない', '#f8c8c8'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L2', 0), lastSe(S)), fx: 230, fy: 120 }; }
    shitamachi(c, t, {}); TIME(c, t, at(S, 'L1', 0), '1963', '3月31日'); if (after(S, t, 'L1', 2)) plate(c, 40, 44, '東京 台東区 入谷町', '#f8e8b0'); if (after(S, t, 'L1', 3)) plate(c, 40, 68, '身代金目的の誘拐', '#f8c8c8');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L1', 0), at(S, 'L2', 0)), fx: 160, fy: 110 };
  }
};

/* ---- YB: a witness — a man in his thirties; HQ set up; 2 April 17:48, the phone: 500,000 yen; the first press agreement ---- */
const YB = withCuts({
  name: '身代金の電話', ch: '50万円', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6']);
    if (b === 'L6') { newspaper(c, t, { head: '報道協定' }); plate(c, 40, 116, '報道を、控える', '#f8e8b0'); if (after(S, t, 'L6', 3)) plate(c, 40, 140, '日本で初めての報道協定', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L5') { homeRoom(c, t, { night: true }); const ring = !after(S, t, 'L5', 2); blackPhone(c, 155, 124, 1.4, { ring, t }); TIME(c, t, at(S, 'L5', 0), '17:48', '4月2日'); if (after(S, t, 'L5', 2)) plate(c, 40, 44, '身代金、50万円', '#f8c8c8'); return { z: 1.06, fx: 155, fy: 120 }; }
    hqRoom(c, t, {}); person(c, DETV, 120, 160, { arm: 'point' }); person(c, DET2, 170, 160, { flip: true }); plate(c, 40, 44, '30代の男性と、話していた', '#f8e8b0'); if (after(S, t, 'L4', 3)) plate(c, 40, 68, '誘拐の疑い 捜査本部', '#f8e8b0');
    return { z: 1.03, fx: 150, fy: 110 };
  }
}, []);

/* ---- YC: 4 April night — the family keeps the caller talking over four minutes; the voice is recorded ---- */
const YC = {
  name: '録音', ch: '録音', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    homeRoom(c, t, { night: true }); blackPhone(c, 130, 124, 1.0, { off: true }); person(c, FATHER, 110, 160, { arm: 'up', expr: 'sad' }); person(c, DETV, 200, 160, { flip: true }); reelDeck(c, t, 236, 112, 0.9, { rec: true });
    if (after(S, t, 'L8', 0)) { plate(c, 40, 44, '犯人の声の録音に、成功', '#f8e060'); if (after(S, t, 'L8', 1)) plate(c, 40, 68, 'のちに公開される声', '#f8e8b0'); return { z: 1.05, fx: 220, fy: 110 }; }
    TIME(c, t, at(S, 'L7', 0), '22:18', '4月4日'); if (after(S, t, 'L7', 2)) plate(c, 40, 44, '無事を、確かめさせて', '#f8e8b0'); if (after(S, t, 'L7', 3)) counterBig(c, t, at(S, 'L7', 3), 40, 64, 4, '分以上', '#f8e8b0', 0.6);
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- YD: nine calls; 6 April, the phone box at Ueno — the mother waits, no one comes; she leaves a note; that night: "a policeman was there" ---- */
const YD = {
  name: '上野駅', ch: '電話ボックス', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L11') { homeRoom(c, t, { night: true }); blackPhone(c, 155, 124, 1.3, { ring: !after(S, t, 'L11', 1), t }); plate(c, 40, 44, '警察官がいて、近寄れなかった', '#f8c8c8'); if (after(S, t, 'L11', 3)) plate(c, 40, 68, '今度は、子どもの靴を置く', '#f8e8b0'); return { z: 1.04, fx: 155, fy: 120 }; }
    uenoBooth(c, t, { memo: b === 'L10' && after(S, t, 'L10', 2) });
    if (b === 'L10') { const k = sg(t, at(S, 'L10', 2), at(S, 'L10', 4)); person(c, MOTHER, lerp(250, 150, k), 160, { f: k > 0 && k < 1 ? Math.floor(t * 4) % 4 : -1, flip: k > 0, expr: 'sad' }); plate(c, 40, 44, '犯人は、現れない', '#f8e8b0'); if (after(S, t, 'L10', 2)) memoNote(c, 40, 72, '現金は持って帰ります'); return { z: 1.04, fx: 220, fy: 120 }; }
    counterBig(c, t, at(S, 'L9', 0), 40, 44, 9, '回の電話', '#f8e8b0', 0.8); if (after(S, t, 'L9', 2)) plate(c, 40, 92, '4月6日の朝', '#f8e8b0'); if (after(S, t, 'L9', 3)) plate(c, 40, 116, '上野駅前の電話ボックス', '#f8e8b0');
    return { z: 1.03, fx: 220, fy: 120 };
  }
};

/* ---- YE: 7 April 1:25 — "Come now, alone"; 300 m from home, a three-wheeled truck; the shoe; the envelope; in the gap before the watch began, the money is gone; a man in a suit walks past ---- */
const YE = {
  name: '300メートル', ch: '身代金', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15', 'L16']);
    if (b === 'L16') { shitamachi(c, t, { night: true }); const k = sg(t, at(S, 'L16', 1), at(S, 'L16', 5)); person(c, SUIT, lerp(300, 170, k), 160, { f: Math.floor(t * 4) % 4, flip: true }); person(c, DETV, lerp(60, 150, k), 160, { f: Math.floor(t * 4) % 4 }); plate(c, 40, 44, '連絡が、十分ではなかった', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 40, 68, '背広姿の男と、すれちがう', '#f8c8c8'); return { z: 1.04, fx: 170, fy: 120 }; }
    if (b === 'L15') { const gone = after(S, t, 'L15', 2); dealerLot(c, t, { shoe: !gone, env: !gone }); if (gone) { c.save(); c.globalAlpha = 0.5 * (1 - sg(t, at(S, 'L15', 2), at(S, 'L15', 3))); person(c, SUIT, 120, 160, { f: Math.floor(t * 6) % 4, flip: true }); c.restore(); } plate(c, 40, 44, '見張りが始まる前の、すき', '#f8e8b0'); if (gone) plate(c, 40, 68, '身代金を奪い、逃げた', '#f8c8c8'); return { z: 1.06, fx: 200, fy: 130 }; }
    if (b === 'L14') { dealerLot(c, t, { shoe: true, env: after(S, t, 'L14', 3) }); person(c, MOTHER, 140, 160, { arm: after(S, t, 'L14', 3) ? 'fwd' : null, expr: 'sad' }); plate(c, 40, 44, '子どもの靴が、置いてあった', '#f8e8b0'); if (after(S, t, 'L14', 3)) plate(c, 40, 68, '50万円の封筒', '#f8e8b0'); return { z: 1.08, fx: 180, fy: 130 }; }
    if (b === 'L13') { shitamachi(c, t, { night: true }); dim(c, 0.4); const k = sg(t, at(S, 'L13', 0), at(S, 'L13', 2)); R(c, 60, 134, 200 * k, 3, '#f8e060'); E(c, 60, 135, 4, 4, '#f8f0d8'); if (k >= 1) E(c, 260, 135, 4, 4, '#f86040'); TX(c, '家', 52, 140, '#f8f0d8', 16, null); counterBig(c, t, at(S, 'L13', 1), 40, 44, 300, 'メートル', '#f8e060', 0.8); if (after(S, t, 'L13', 2)) plate(c, 160, 92, '軽三輪自動車', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    homeRoom(c, t, { night: true }); blackPhone(c, 155, 124, 1.3, { ring: !after(S, t, 'L12', 1), t }); TIME(c, t, at(S, 'L12', 0), '1:25', '4月7日'); if (after(S, t, 'L12', 1)) plate(c, 40, 116, '今すぐ、一人で持って来い', '#f8c8c8');
    return { z: 1.05, fx: 155, fy: 120 };
  }
};

/* ---- YF: no more calls; the boy does not come home; the superintendent's appeal; open investigation; 25 April the voice is broadcast; 10,000 tips ---- */
const YF = {
  name: '公開捜査', ch: '公開捜査', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19']);
    if (b === 'L19') { storeTV(c, t, {}); crowd(c, t, 160, 5, 50, 56); TIME(c, t, at(S, 'L19', 0), '1963', '4月25日'); plate(c, 40, 44, '犯人の声を、公開', '#f8e8b0'); if (after(S, t, 'L19', 3)) plate(c, 40, 68, '情報は、1万件', '#f8e060'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L18') { pressRoom(c, t, {}); person(c, CHIEF, 160, 140, {}); plate(c, 40, 44, '子どもを、親に返してやってくれ', '#f8e8b0'); if (after(S, t, 'L18', 3)) plate(c, 40, 68, '公開の捜査へ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    park(c, t, { dark: true, still: true }); plate(c, 40, 44, '連絡は、とだえた', '#f8e8b0'); if (after(S, t, 'L17', 1)) plate(c, 40, 68, '帰ってこなかった', '#f8c8c8');
    return { z: 1.02 + 0.03 * sg(t, 0, at(S, 'L18', 0)), fx: 230, fy: 120 };
  }
};

/* ---- YG: why it dragged on: no serial numbers, no tracing, a wrong age; the linguists: southern Tohoku / north Kanto; south of Koriyama ---- */
const YG = {
  name: '声の手がかり', ch: '長引く捜査', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23']);
    if (b === 'L23') { tohokuMap(c, t, { area: 'narrow', kori: true }); plate(c, 40, 44, '言語学者 鬼春人', '#f8e8b0'); if (after(S, t, 'L23', 2)) plate(c, 40, 68, '郡山市より南の出身', '#f8e060'); return { z: 1.03, fx: 170, fy: 130 }; }
    if (b === 'L22') { tohokuMap(c, t, { area: 'wide' }); plate(c, 40, 44, '言語学者 金田一春彦', '#f8e8b0'); if (after(S, t, 'L22', 2)) plate(c, 40, 68, '言葉のアクセント', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 120 }; }
    if (b === 'L21') { hqRoom(c, t, { board: 'list', items: [['40〜55歳？', 1]] }); person(c, DET2, 230, 160, { flip: true, expr: 'sad' }); plate(c, 40, 92, 'まちがった方へ、導く', '#f8c8c8'); return { z: 1.03, fx: 120, fy: 90 }; }
    hqRoom(c, t, { board: 'list', items: [['紙幣の番号', after(S, t, 'L20', 1)], ['逆探知', after(S, t, 'L20', 3)]] }); person(c, DETV, 230, 160, { flip: true }); plate(c, 40, 92, '捜査は、長引く', '#f8e8b0');
    return { z: 1.03, fx: 120, fy: 90 };
  }
};

/* ---- YH: May 1963 — a radio reporter hears of a man whose voice is like it; the interview in a bar; the name: Obara Tamotsu (midpoint) ---- */
const YH = withCuts({
  name: '声に似た男', ch: '小原保', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26']);
    if (b === 'L25') { kissaten(c, t, { bar: true }); person(c, REP, 130, 160, { arm: 'fwd' }); person(c, OHARA, 190, 160, { flip: true }); reelDeck(c, t, 100, 140, 0.5, { rec: true }); plate(c, 40, 44, '録音しながら、インタビュー', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 120 }; }
    kissaten(c, t, {}); person(c, REP, 180, 160, {}); person(c, FOLK[0], 236, 160, { flip: true, arm: 'point' }); TIME(c, t, at(S, 'L24', 1), '1963', '5月'); if (after(S, t, 'L24', 2)) plate(c, 40, 44, 'ラジオ局の記者', '#f8e8b0'); if (after(S, t, 'L24', 4)) plate(c, 40, 116, '声によく似た人を、知っている', '#f8e060');
    return { z: 1.03, fx: 200, fy: 120 };
  }
}, [['L26', (c, t, S) => { const r = OHC({})(c, t); plate(c, 40, 44, '小原保', '#f8e060'); if (after(S, t, 'L26', 1)) plate(c, 40, 68, '時計の修理工 30歳', '#f8e8b0'); return r; }]]);

/* ---- YI: a suspect, but no proof: Fukushima alibi, lie detector "clear", the bad leg; prison for theft; March 1965, the HQ disbanded ---- */
const YI = {
  name: '決め手がない', ch: 'アリバイ', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L30']);
    if (b === 'L30') { prisonWall(c, t, {}); plate(c, 40, 44, '盗みの罪で、刑務所へ', '#f8e8b0'); if (after(S, t, 'L30', 1)) { TIME(c, t, at(S, 'L30', 1), '1965', '3月'); plate(c, 40, 68, '捜査本部を、解散', '#f8c8c8'); } return { z: 1.03, fx: 160, fy: 110 }; }
    hqRoom(c, t, { board: 'list', items: [['福島に帰っていた', false], ['うそ発見器 シロ', false], ['片足が不自由', false]].slice(0, b === 'L27' ? 0 : b === 'L28' ? 2 : 3) }); person(c, HIRA, 240, 160, { flip: true }); person(c, DET2, 280, 160, { flip: true });
    plate(c, 40, b === 'L27' ? 44 : 116, b === 'L27' ? '捜査線上の一人' : '決め手が、ない', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 100 };
  }
};

/* ---- YJ: Hiratsuka and the others go back to Fukushima: the old woman saw him on the 30th; the boy's hospital day was the 28th; the storehouse lock; the leg ---- */
const YJ = withCuts({
  name: '福島へ', ch: 'アリバイ崩し', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33', 'L34', 'L35']);
    if (b === 'L35') { snowField(c, t, { house: false, bridge: true }); person(c, HIRA, 140, 160, {}); plate(c, 40, 44, '身のこなしは、すばやい', '#f8e060'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L34') { kura(c, t, { lock: after(S, t, 'L34', 3) }); person(c, HIRA, 260, 160, { flip: true }); plate(c, 40, 44, '蔵の鍵は、南京錠', '#f8e8b0'); if (after(S, t, 'L34', 4)) plate(c, 40, 68, '凍み餅は、作っていない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L33') { snowField(c, t, {}); const ok = after(S, t, 'L33', 2); calSheet(c, 200, 60, 4, 2, { cross: ok }); if (ok) calSheet(c, 250, 60, 3, 28, {}); plate(c, 40, 44, '4月2日に見た？', '#f8e8b0'); if (ok) plate(c, 40, 68, '本当は、3月28日', '#f8e060'); return { z: 1.03, fx: 200, fy: 100 }; }
    if (b === 'L32') { snowField(c, t, { bridge: true, wara: true }); person(c, GRANNY, 70, 160, {}); const ok = after(S, t, 'L32', 2); calSheet(c, 200, 60, 3, 31, { cross: ok }); if (ok) calSheet(c, 250, 60, 3, 30, {}); plate(c, 40, 44, '雑貨屋のおばあさん', '#f8e8b0'); if (ok) plate(c, 40, 68, '見たのは、3月30日', '#f8e060'); return { z: 1.03, fx: 180, fy: 110 }; }
    snowField(c, t, { bridge: true }); const k = sg(t, at(S, 'L31', 0), lastSe(S)); person(c, HIRA, lerp(110, 170, k), 160, { f: Math.floor(t * 3) % 4 }); person(c, DET2, lerp(80, 140, k), 160, { f: Math.floor(t * 3 + 1) % 4 }); if (after(S, t, 'L31', 1)) plate(c, 40, 44, '平塚八兵衛', '#f8e8b0'); if (after(S, t, 'L31', 3)) plate(c, 40, 68, 'アリバイを、一から', '#f8e8b0');
    return { z: 1.03, fx: 150, fy: 120 };
  }
}, [['L31', (c, t, S) => { if (!(after(S, t, 'L31', 1) && !after(S, t, 'L31', 3))) return null; const r = HIC({ hard: true })(c, t); plate(c, 40, 44, '平塚八兵衛', '#f8e8b0'); return r; }]]);

/* ---- YK: Tokyo, ten days only; the mother's words; denial; the deadline; 3 July 1965 — called in "for a chat" to record his voice; Hiratsuka lays out the alibi ---- */
const YK = withCuts({
  name: '取調室', ch: '取り調べ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38', 'L39']);
    if (b === 'L38') { interrogation(c, t, {}); person(c, OHARA, 186, 160, { flip: true }); person(c, DET2, 124, 160, {}); reelDeck(c, t, 160, 128, 0.45, { rec: true }); TIME(c, t, at(S, 'L38', 0), '1965', '7月3日'); if (after(S, t, 'L38', 1)) plate(c, 40, 44, '声の鑑定のため', '#f8e8b0'); if (after(S, t, 'L38', 4)) plate(c, 40, 68, '雑談だけの、はず', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    interrogation(c, t, {}); person(c, OHARA, 186, 160, { flip: true, expr: b === 'L37' ? 'normal' : 'sad' }); person(c, HIRA, 124, 160, { arm: b === 'L36' && after(S, t, 'L36', 2) ? 'fwd' : null });
    if (b === 'L37') { plate(c, 40, 44, 'かかわりを、否定', '#f8e8b0'); if (after(S, t, 'L37', 1)) plate(c, 40, 68, '取り調べの期限', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 120 }; }
    plate(c, 40, 44, '取り調べは、10日間だけ', '#f8e8b0'); if (after(S, t, 'L36', 3)) plate(c, 40, 68, '真人間になるように', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
}, [['L39', (c, t, S) => { const r = HIC({ hard: true })(c, t); plate(c, 40, 44, 'アリバイの食いちがい', '#f8e8b0'); if (after(S, t, 'L39', 2)) plate(c, 40, 68, '初めて、直接ぶつけた', '#f8c8a0'); return r; }]]);

/* ---- YL: "I saw the Nippori fire from a train" — the fire was 2 April, the day of the first call; the grandmother remembered the TV; 4 July, arrest and confession ---- */
const YL = withCuts({
  name: '日暮里の火事', ch: '日暮里の大火', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42', 'L43']);
    if (b === 'L43') { newspaper(c, t, { head: '小原 自供' }); plate(c, 40, 116, '1965年7月4日 逮捕', '#f8c8c8'); if (after(S, t, 'L43', 2)) plate(c, 40, 140, 'すべてを、自供', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L42') { homeRoom(c, t, {}); tvSet(c, t, 210, 132, 1.3, { scr: 'fire' }); person(c, GRANNY, 120, 160, {}); blackPhone(c, 160, 124, 0.9, { ring: true, t }); plate(c, 40, 44, 'ニュースは、火事を伝えていた', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 40, 68, 'おばあさんが、覚えていた', '#f8e060'); return { z: 1.04, fx: 170, fy: 120 }; }
    trainWindow(c, t, { smoke: true }); TIME(c, t, at(S, 'L41', 0), '1963', '4月2日'); plate(c, 40, 44, '日暮里の大火事', '#f8e8b0'); if (after(S, t, 'L41', 2)) plate(c, 40, 68, '最初の電話の日', '#f8c8a0'); if (after(S, t, 'L41', 3)) plate(c, 40, 116, '4月3日に戻った、は崩れた', '#f8c8c8');
    return { z: 1.03, fx: 200, fy: 100 };
  }
}, [['L40', (c, t, S) => { const r = OHC({ down: !after(S, t, 'L40', 2) })(c, t); plate(c, 40, 44, '追いこまれた小原', '#f8e8b0'); if (after(S, t, 'L40', 2)) plate(c, 40, 68, '電車の中から、見た', '#f8e060'); return r; }]]);

/* ---- YM: the truth — a film trailer gave him the idea; the water pistol; then the pause: the boy had been killed the day he was taken; on 2 April he was already gone ---- */
const YM = {
  name: 'その日のうちに', ch: '明らかになったこと', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L44', 'L45', 'L46', 'L47']);
    if (b === 'L47') { bgF(c, '#0c0c10', t); calSheet(c, 140, 96, 4, 2, {}); blackPhone(c, 230, 150, 0.9, { ring: true, t }); dim(c, 0.3); plate(c, 40, 44, '最初の電話の、4月2日', '#f8e8b0'); if (after(S, t, 'L47', 1)) plate(c, 40, 68, 'もう、この世にいなかった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L46') { park(c, t, { dark: true, still: true }); dim(c, 0.55); plate(c, 40, 44, '連れ去られた、その日のうちに', '#f8c8c8'); if (after(S, t, 'L46', 2)) plate(c, 40, 68, '犯人だと、わかるから', '#f8e8b0'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L46', 0), lastSe(S)), fx: 230, fy: 120 }; }
    if (b === 'L45') { bgF(c, '#06060a', t); plate(c, 40, 44, '明らかになったこと', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 120 }; }
    movieHouse(c, t, {}); plate(c, 40, 44, '映画の予告編', '#f8e8b0'); if (after(S, t, 'L44', 2)) plate(c, 40, 68, '水鉄砲をほめて、声をかけた', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- YN: 5 July before dawn, Entsuji in Minami-senju; that morning NHK's programme: 59% ---- */
const YN = {
  name: '円通寺', ch: '円通寺', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L49', 0)) { homeRoom(c, t, {}); tvSet(c, t, 160, 126, 1.6, { scr: 'pct' }); counterBig(c, t, at(S, 'L49', 1), 132, 98, 59, '%', '#f8e060', 1.0); plate(c, 40, 44, 'ついに帰らなかった吉展ちゃん', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    templeGate(c, t, { lamps: true }); TIME(c, t, at(S, 'L48', 0), '1965', '7月5日'); if (after(S, t, 'L48', 2)) plate(c, 40, 44, '荒川区南千住 円通寺', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, 0, at(S, 'L49', 0)), fx: 160, fy: 120 };
  }
};

/* ---- YO: the death sentence 1966, final 1967, executed 1971; 1964 the special kidnap squad, phone tracing allowed; the Yoshinobu Jizo ---- */
const YO = {
  name: 'その後', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L50', 'L51', 'L52']);
    if (b === 'L52') { templeYard(c, t, {}); jizo(c, t, 160, 166, 1.4, { glow: true }); plate(c, 40, 44, 'よしのぶ地蔵', '#f8e8b0'); if (after(S, t, 'L52', 2)) plate(c, 40, 68, '今も、まつられている', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L51') { hqRoom(c, t, {}); blackPhone(c, 150, 140, 1.2, {}); person(c, DET2, 220, 160, { flip: true }); TIME(c, t, at(S, 'L51', 0), '1964', '事件の翌年'); plate(c, 40, 44, '誘拐専門の捜査係', '#f8e8b0'); if (after(S, t, 'L51', 3)) plate(c, 40, 116, '電話の逆探知が、認められる', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    courtroom(c, t, {}); const y = after(S, t, 'L50', 3) ? '1971' : after(S, t, 'L50', 1) ? '1967' : '1966'; TIME(c, t, at(S, 'L50', 0), y, after(S, t, 'L50', 3) ? '12月23日' : ''); plate(c, 40, 92, y === '1966' ? '死刑の判決' : y === '1967' ? '確定' : '刑の執行', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- YP: the voice, played across the country, never once came forward; the closing ---- */
const YP = {
  name: '名乗り出なかった声', ch: '結び', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L54', 0)) { templeYard(c, t, { dusk: true }); jizo(c, t, 160, 166, 1.4, { glow: true }); dim(c, 0.3 * sg(t, at(S, 'L54', 0), S.dur)); return { z: 1.02 + 0.03 * sg(t, at(S, 'L54', 0), S.dur), fx: 160, fy: 120 }; }
    bgF(c, '#0c0c10', t); reelDeck(c, t, 160, 110, 2.2, { spin: after(S, t, 'L53', 2) ? false : undefined }); plate(c, 40, 44, '全国に流された、一人の声', '#f8e8b0'); if (after(S, t, 'L53', 2)) plate(c, 40, 68, '名乗り出ることは、なかった', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '流された声', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'S1', 3)) { park(c, t, { dark: true }); plate(c, 40, 44, '4歳の男の子は、どこへ', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 230, fy: 120 }; }
  storeTV(c, t, {}); crowd(c, t, 160, 5, 50, 56); TIME(c, t, 0.2, '1963', ''); plate(c, 40, 44, '誘拐犯の声が、全国に', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; } };
const SST = { name: '張りこみ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (ln(S, 'T3')) { hqRoom(c, t, {}); counterBig(c, t, at(S, 'T3', 0) + 0.6, 40, 44, 10000, '件', '#f8e060', 0.8); if (after(S, t, 'T3', 2)) plate(c, 40, 92, '2年以上、見つからない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
  dealerLot(c, t, { shoe: !after(S, t, 'T2', 2) }); counterBig(c, t, at(S, 'T2', 0), 40, 44, 300, 'メートル', '#f8e060', 0.6); if (after(S, t, 'T2', 2)) plate(c, 40, 92, '張りこみの、すきをつかれた', '#f8c8c8'); return { z: 1.04, fx: 200, fy: 120 }; } };
const SS2 = { name: '声の主', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { bgF(c, '#0c0c10', t); reelDeck(c, t, 160, 110, 2.2, {}); plate(c, 40, 44, '声の主は、だれなのか', '#f8e8b0'); if (after(S, t, 'S2', 2)) plate(c, 40, 68, '2年3か月後', '#f8c8a0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
YP.ending = true;
[YZ, YA, YB, YC, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, YN, YO, YP, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
