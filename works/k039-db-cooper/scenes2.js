/* ================= 記録 #039 D.B.クーパー事件: scenes ================= */
const CUB = ['#1c2434', '#3c4454'];
const KC = (sg) => (c, t) => closeUp(c, t, cooperFace({ sg, blink: blinkOf(t, 3) }), { bg: CUB, spk: 'cooper' });
const FC = (c, t) => closeUp(c, t, shafFace({ blink: blinkOf(t, 4) }), { bg: ['#1c2c44', '#3c5474'], spk: 'shafner' });
const IC = (c, t) => closeUp(c, t, interFace(), { bg: ['#14181c', '#2c3438'], spk: 'scott', talk: false });
// seat map of the 727 from above, seat 18C lit
function seatMap(c, t, k) {
  bgF(c, '#1c2430', t); E(c, 160, 104, 140, 22, '#d8dade'); E(c, 292, 104, 14, 16, '#d8dade'); PF(c, [40, 92, 20, 70, 34, 70, 60, 92], '#c8cad0'); PF(c, [40, 116, 20, 138, 34, 138, 60, 116], '#c8cad0'); PF(c, [150, 84, 180, 84, 150, 30, 136, 30], '#c8cad0'); PF(c, [150, 124, 180, 124, 150, 178, 136, 178], '#c8cad0');
  for (let r = 0; r < 20; r++) for (let s = 0; s < 6; s++) { if (s === 3) continue; const x = 268 - r * 10, y = 90 + s * 5 - (s > 3 ? 0 : 0); const hit = r === 17 && s === 2; R(c, x, y - 2 + (s > 2 ? 4 : 0), 7, 4, hit ? (Math.sin(t * 6) > 0 ? '#f84c4c' : '#f8c8c8') : '#5c7cac'); }
  R(c, 36, 100, 10, 8, '#5c5c68'); // the airstair at the tail
}

/* ---- NZ: cold open — November 24, 1971, after 8 pm: a 727 over a rain-soaked forest; the aft stair down; one man in a dark suit in the cabin; $200,000; who, and where (moves: rain, the plane's drift, the open door, the money) ---- */
const NZ = {
  name: '雨の夜空', ch: '事件', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { bgF(c, '#14141c', t); moneyBag(c, 120, 140); chutePack(c, 200, 140, { col: '#4c5c3c' }); glow(c, 160, 120, 90, 40, '#f8e8b0', 0.15); plate(c, 40, 48, '20万ドル', '#f8e8b0'); if (t > at(S, 'C2', 1) - 0.3) plate(c, 150, 72, '男は、何者か', '#f8c8c8'); if (t > at(S, 'C2', 2) - 0.3) plate(c, 150, 118, 'どこへ消えたのか', '#f8c8c8'); return { z: 1.04 + 0.04 * sg(t, S.t2, S.dur), fx: 160, fy: 110 }; }
    if (t > S.t1) { aftCabin(c, t, { dark: true, open: 0.8 }); shadow(c, COOP, 214, 148, { col: '#06060a' }); if (t > at(S, 'C1', 0)) plate(c, 40, 48, '後ろの階段は、下りたまま', '#f8e8b0'); if (t > at(S, 'C1', 2) - 0.3) plate(c, 40, 118, '客室には、男ひとり', '#f8c8c8'); return { z: 1.04 + 0.04 * sg(t, S.t1, S.t2), fx: 160, fy: 100 }; }
    rainSky(c, t, { flash: t > 2.6 && t < 2.9 ? 1 : 0 }); forest(c, t, 170, { dark: true }); plane727(c, 120 + t * 3, 86 + Math.sin(t) * 2, 1, { night: true, stair: 1 });
    yearFlash(c, t, 0.4, '1971', 216, 10, '11月24日'); if (t > at(S, 'C0', 1) - 0.3) plate(c, 40, 48, '午後8時過ぎ', '#f8e8b0');
    return { z: 1.04 + 0.05 * sg(t, 0, S.t1), fx: 160, fy: 96 };
  }
};

/* ---- NA: Portland — Thanksgiving eve; a man with a black attaché case; "Dan Cooper", flight 305 to Seattle, one way, cash; the 727, seat 18C; dark suit, black tie, mother-of-pearl tie clip, mid-forties; cigarette, bourbon and soda; 2:50 pm takeoff, a third full (moves: the walk, the ticket, the seat lights, the takeoff) ---- */
const NA = {
  name: 'ポートランド', ch: '305便', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5']);
    if (b === 'L5') { runway(c, t, { eve: true, term: true }); const k = sg(t, at(S, 'L5', 1), at(S, 'L5', 3)); plane727(c, 110 + 90 * k, 104 - 50 * sg(t, at(S, 'L5', 1) + 0.6, at(S, 'L5', 3) + 0.5), 1, { gear: k < 0.7, tilt: -0.14 * sg(t, at(S, 'L5', 1) + 0.4, at(S, 'L5', 2)) }); yearFlash(c, t, at(S, 'L5', 0), '14:50', 216, 10, 'ポートランド'); if (t > at(S, 'L5', 4) - 0.3) plate(c, 40, 118, '乗客は、定員の3分の1ほど', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L4') { closeUp(c, t, cooperFace({ blink: blinkOf(t, 3) }), { bg: CUB, talk: false }); plate(c, 40, 48, '黒いスーツ・黒いネクタイ', '#f8e8b0'); if (t > at(S, 'L4', 2) - 0.3) plate(c, 40, 72, '真珠母のタイピン', '#f8e8b0'); if (t > at(S, 'L4', 5) - 0.3) { R(c, 262, 160, 14, 18, '#c8a868'); R(c, 262, 160, 14, 4, '#e8e0c8'); R(c, 262, 176, 14, 2, '#8c8c8c'); } return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L3') { seatMap(c, t); plate(c, 40, 48, 'ボーイング727', '#f8e8b0'); if (t > at(S, 'L3', 2) - 0.3) plate(c, 92, 118, '18C（客室の後ろの方）', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L2') { counterBg(c, t); person(c, COOP, 120, 160, { arm: 'fwd' }); person(c, ALLEE, 240, 132, { }); R(c, 150, 104, 16, 10, '#f0ece0'); plate(c, 40, 48, 'ダン・クーパー', '#f8e8b0'); if (t > at(S, 'L2', 3) - 0.3) plate(c, 40, 72, '片道・現金', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 110 }; }
    runway(c, t, { eve: true, term: true }); plane727(c, 230, 104, 0.8, { gear: true }); const x = lerp(-20, 120, sg(t, at(S, 'L1', 0), at(S, 'L1', 4))); person(c, COOP, x, 160, { f: x < 120 ? Math.floor(t * 4) % 4 : -1 }); briefcase(c, x + 14, 162, {});
    yearFlash(c, t, at(S, 'L1', 0), '1971', 216, 10, '11月24日'); plate(c, 40, 48, '感謝祭の前日', '#f8e8b0'); if (t > at(S, 'L1', 3) - 0.3) plate(c, 40, 96, '黒いアタッシェケース', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- NB: the note — to Florence Schaffner on the jump seat; she thinks it's a phone number and pockets it; "you'd better read that note. I have a bomb."; felt pen, capitals, taken back; "show me the bomb"; eight red cylinders, wires, a battery; $200,000, four parachutes, a fuel truck; dark glasses (moves: the note passes, unfolds, the lid lifts) ---- */
const NB = withCuts({
  name: '一枚のメモ', ch: 'メモ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8', 'L9', 'L10', 'L11']);
    if (b === 'L11') { closeUp(c, t, cooperFace({ sg: 1 }), { bg: CUB, talk: false }); plate(c, 40, 48, '黒いサングラス', '#f8e8b0'); return { z: 1.04 + 0.03 * sg(t, at(S, 'L11', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L10') { bgF(c, '#1c1814', t); briefcase(c, 160, 140, { open: sg(t, at(S, 'L10', 0), at(S, 'L10', 1)) }); if (t > at(S, 'L10', 2) - 0.3) plate(c, 40, 48, '赤い筒が8本', '#f8c8c8'); if (t > at(S, 'L10', 3) - 0.3) plate(c, 40, 72, '赤い線と、大きな電池', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 120 }; }
    if (b === 'L9') { aftCabin(c, t, {}); seatBench(c, 196, 160, 44, '#3c5c8c'); seatedFig(c, COOP, 208, 160, {}); seatedFig(c, SHAF, 230, 160, { flip: true }); plate(c, 40, 48, '隣に座るよう言われて', '#f8e8b0'); return { z: 1.1, fx: 210, fy: 120 }; }
    if (b === 'L8') { bgF(c, '#2c2820', t); noteCard(c, 160, 104, { open: 1 }); plate(c, 40, 48, 'フェルトペン・すべて大文字', '#f8e8b0'); if (t > at(S, 'L8', 2) - 0.3) plate(c, 40, 118, 'メモそのものは残っていない', '#c8c8e0'); return { z: 1.06, fx: 160, fy: 104 }; }
    if (b === 'L7') { aftCabin(c, t, {}); seatedFig(c, SHAF, 226, 150, { flip: true }); const k = sg(t, at(S, 'L7', 2), at(S, 'L7', 3)); R(c, 236, 140, 18, 14, '#7c3c2c'); if (k < 1) noteCard(c, lerp(200, 244, k), lerp(110, 140, k), { rot: 0.3 }); plate(c, 40, 48, '電話番号だろう、と思った', '#f8e8b0'); if (t > at(S, 'L7', 2) - 0.3) plate(c, 40, 72, '開かずに、ハンドバッグへ', '#f8e8b0'); return { z: 1.1, fx: 210, fy: 116 }; }
    aftCabin(c, t, {}); seatedFig(c, SHAF, 226, 150, { flip: true }); seatBench(c, 64, 168, 40, '#3c5c8c'); seatedFig(c, COOP, 80, 168, {}); const k = sg(t, at(S, 'L6', 2), at(S, 'L6', 4)); noteCard(c, lerp(96, 200, k), lerp(128, 110, k), { rot: 0.2 });
    plate(c, 40, 48, '客室乗務員', '#f8e8b0'); if (t > at(S, 'L6', 2) - 0.3) plate(c, 40, 72, 'フローレンス・シャフナー', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 110 };
  }
}, [['K1', KC(0)], ['F1', FC], ['K2', (c, t, S) => { const r = closeUp(c, t, cooperFace({ blink: blinkOf(t, 3) }), { bg: CUB, spk: 'cooper' }); plate(c, 40, 48, '20万ドル', '#f8e8b0'); if (t > at(S, 'K2', 2) - 0.3) plate(c, 40, 72, 'パラシュート 4つ', '#f8e8b0'); if (t > at(S, 'K2', 4) - 0.3) plate(c, 40, 118, '給油車', '#f8e8b0'); return r; }]]);

/* ---- NC: two hours over the Sound — Captain William Scott radios; police and FBI; 36 passengers told "a minor mechanical problem"; the president agrees to pay; circling Puget Sound ~2 h; 10,000 twenties, all numbers on microfilm; civilian ripcord parachutes from a skydiving school; "Looks like Tacoma down there"; McChord 20 minutes by car; polite, paid for his second bourbon (moves: the radio, the loop, the counter, the window) ---- */
const NC = withCuts({
  name: '2時間の旋回', ch: '旋回', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19']);
    if (b === 'L19') { aftCabin(c, t, { dark: false }); seatBench(c, 64, 168, 40, '#3c5c8c'); seatedFig(c, COOPG, 80, 168, {}); person(c, MUCK, 150, 168, { flip: true }); R(c, 104, 128, 6, 9, '#c8a868'); plate(c, 40, 48, '穏やか・礼儀正しい', '#f8e8b0'); if (t > at(S, 'L19', 6) - 0.3) plate(c, 40, 72, '飲み物の代金を払う', '#f8e8b0'); return { z: 1.08, fx: 110, fy: 120 }; }
    if (b === 'L18') { nwMap(c, t, { pts: [['シアトル・タコマ空港', 130, 62], ['マッコード空軍基地', 116, 82, '#c8d8f8', true]], route: [[130, 62], [116, 82]], k: sg(t, at(S, 'L18', 1), at(S, 'L18', 2)) }); if (t > at(S, 'L18', 2) - 0.3) plate(c, 150, 100, '車で約20分', '#f8e8b0'); if (t > at(S, 'L18', 3) - 0.3) plate(c, 150, 124, '土地に詳しい？', '#f8c8c8'); return { z: 1.1, fx: 140, fy: 80 }; }
    if (b === 'L17') { bgF(c, '#2c2c34', t); R(c, 100, 50, 120, 90, '#dcdcd4'); E(c, 160, 95, 46, 38, '#8c9cac'); c.save(); c.beginPath(); c.ellipse(160, 95, 44, 36, 0, 0, TAU); c.clip(); VG(c, 110, 58, 100, 74, ['#c87c5c', '#7c6c5c']); for (let i = 0; i < 12; i++) R(c, 120 + (i % 4) * 22 + ((t * 4) % 22), 96 + Math.floor(i / 4) * 10, 12, 4, '#e8d888'); c.restore(); plate(c, 40, 48, 'ティナ・マックロー', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'L16') { bgF(c, '#24242c', t); for (let i = 0; i < 4; i++) chutePack(c, 70 + i * 60, 150, { col: i < 2 ? '#4c5c3c' : '#c8c8c0' }); plate(c, 40, 48, '軍のパラシュートは断る', '#f8e8b0'); if (t > at(S, 'L16', 2) - 0.3) plate(c, 40, 72, '手でひもを引く、民間のもの', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L15') { bgF(c, '#1c2018', t); const n = Math.floor(sg(t, at(S, 'L15', 1), at(S, 'L15', 3)) * 12); for (let i = 0; i < n; i++) billBundle(c, 60 + (i % 6) * 36, 150 - Math.floor(i / 6) * 18); counter(c, t, at(S, 'L15', 1), 40, 48, 10000, '枚', '#f8e8b0'); if (t > at(S, 'L15', 3) - 0.3) { plate(c, 160, 48, '番号はすべて記録', '#f8e8b0'); for (let i = 0; i < 5; i++) R(c, 40 + i * 50, 80, 40, 30, '#3c3428'); for (let i = 0; i < 5; i++) R(c, 44 + i * 50, 84, 32, 22, '#a8b4a0'); } return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L14') { nwMap(c, t, { pts: [['シアトル', ...NW.seattle], ['タコマ', ...NW.tacoma, '#f8e8b0', true]] }); const a = t * 1.2; plane727(c, 130 + Math.cos(a) * 26, 64 + Math.sin(a) * 18, 0.22, { flip: Math.sin(a) > 0 }); c.save(); c.strokeStyle = 'rgba(248,200,76,0.5)'; c.beginPath(); c.ellipse(130, 64, 26, 18, 0, 0, TAU); c.stroke(); c.restore(); plate(c, 150, 100, 'ピュージェット湾の上', '#f8e8b0'); if (t > at(S, 'L14', 2) - 0.3) plate(c, 150, 124, '約2時間の旋回', '#f8e8b0'); return { z: 1.1, fx: 140, fy: 80 }; }
    if (b === 'L13') { newsroom(c, t, {}); person(c, AGENT, 120, 160, { arm: 'point' }); plate(c, 40, 48, '航空会社の社長', '#f8e8b0'); if (t > at(S, 'L13', 1) - 0.3) plate(c, 40, 72, '身代金を払う', '#f8e8b0'); if (t > at(S, 'L13', 2) - 0.3) plate(c, 40, 96, '犯人の求めに協力', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (t > at(S, 'L12', 3) - 0.3) { cabin(c, t, {}); plate(c, 40, 48, 'ほかの乗客 36人', '#f8e8b0'); if (t > at(S, 'L12', 5) - 0.3) plate(c, 40, 118, '「機械の小さなトラブル」', '#c8d8f8'); return { z: 1.04, fx: 160, fy: 100 }; }
    cockpit(c, t, { eve: true }); plate(c, 40, 48, '機長 ウィリアム・スコット', '#f8e8b0'); if (t > at(S, 'L12', 2) - 0.3) plate(c, 40, 72, '→ 警察・FBI', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
}, [['K3', KC(1)]]);

/* ---- ND: Seattle — 5:39 pm landing at Sea-Tac; a lit, isolated apron; blinds down against snipers; Al Lee in street clothes brings the knapsack and parachutes; Mucklow takes them at the aft stair; all 36 passengers and two attendants let off (moves: landing, the walk, the stair, the passengers) ---- */
const ND = {
  name: 'シアトル', ch: '36人の解放', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22']);
    if (b === 'L22') { runway(c, t, { night: true, term: false }); glow(c, 160, 110, 160, 50, '#f8f0c8', 0.12); plane727(c, 190, 100, 1, { night: true, blind: true, stair: 1, gear: true }); const n = Math.floor(sg(t, at(S, 'L22', 1), at(S, 'L22', 4) + 1) * 8); for (let i = 0; i < n; i++) person(c, i === 6 ? SHAF : PAX[i % 6], 118 - i * 16, 158, { f: Math.floor(t * 4 + i) % 4, s: 0.7, flip: true }); counter(c, t, at(S, 'L22', 1), 40, 48, 36, '人の乗客', '#f8e8b0'); if (t > at(S, 'L22', 3) - 0.3) plate(c, 40, 72, '客室乗務員2人も', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L21') { runway(c, t, { night: true, term: false }); glow(c, 160, 110, 160, 50, '#f8f0c8', 0.12); plane727(c, 230, 100, 1, { night: true, blind: true, stair: 1, gear: true }); const x = lerp(20, 150, sg(t, at(S, 'L21', 2), at(S, 'L21', 4))); person(c, ALLEE, x, 160, { f: x < 150 ? Math.floor(t * 4) % 4 : -1 }); moneyBag(c, x + 16, 160); person(c, MUCK, 172, 150, { flip: true, s: 0.8 }); plate(c, 40, 48, '制服ではなく、普段着で', '#f8e8b0'); if (t > at(S, 'L21', 2) - 0.3) plate(c, 40, 72, 'お金のリュックと、パラシュート', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 120 }; }
    runway(c, t, { night: true, term: true, roll: 1 }); const k = sg(t, at(S, 'L20', 0), at(S, 'L20', 1) + 1); plane727(c, lerp(360, 170, k), 100 - 40 * (1 - k), 1, { night: true, gear: true, blind: t > at(S, 'L20', 5) });
    yearFlash(c, t, at(S, 'L20', 0), '17:39', 216, 10, 'シアトル'); if (t > at(S, 'L20', 4) - 0.3) plate(c, 40, 48, '人のいない場所へ', '#f8e8b0'); if (t > at(S, 'L20', 5) - 0.3) plate(c, 40, 72, '窓の覆いを閉めさせる', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- NE: the flight plan (midpoint turn) — while refuelling he lays it out: toward Mexico City, 10,000 ft max, minimum speed; gear down, flaps 15°, unpressurised; ~1,600 km range: refuel at Reno; take off with the stair down (refused); every condition is a condition for jumping (moves: the fuel truck, the diagram labels, the route, the five conditions) ---- */
const NE = withCuts({
  name: '奇妙な指示', ch: '飛び方の指示', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24', 'L25', 'L26', 'L27']);
    if (b === 'L27') { rainSky(c, t, { n: 30, a: 0.3 }); plane727(c, 170, 96, 1.6, { night: true, stair: 1, gear: true }); const L5 = [['低く', 40, 48], ['遅く', 40, 72], ['与圧なし', 40, 96], ['尾の下の階段', 150, 48]]; L5.forEach(([s, x, y], i) => { if (t > at(S, 'L27', i) - 0.3) plate(c, x, y, s, '#f8e8b0'); }); if (t > at(S, 'L27', 5) - 0.3) plate(c, 40, 118, '飛び降りるための条件', '#f8c8c8'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L27', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L26') { runway(c, t, { night: true, term: false }); plane727(c, 180, 100, 1.1, { night: true, blind: true, stair: sg(t, at(S, 'L26', 0), at(S, 'L26', 1)), gear: true }); plate(c, 40, 48, '階段を下ろしたまま離陸？', '#f8e8b0'); if (t > at(S, 'L26', 2) - 0.3) stamp(c, t, at(S, 'L26', 2) - 0.2, 110, 110, '航空会社は反対', 130, '#5c5c8c'); if (t > at(S, 'L26', 4) - 0.3) plate(c, 150, 72, '飛び立ってから、自分で', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L25') { nwMap(c, t, { pts: [['シアトル', ...NW.seattle], ['リノ', ...NW.reno, '#f8c8c8']], route: [NW.seattle, [150, 120], NW.reno], k: sg(t, at(S, 'L25', 0), at(S, 'L25', 2)) }); if (t > at(S, 'L25', 2) - 0.3) plate(c, 150, 118, 'リノで給油', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L24') { skyBg(c, t, { night: true }); plane727(c, 160, 104, 1.9, { night: true, gear: true }); const st = [['車輪は下ろしたまま', 40, 160, 'L24', 0], ['フラップ 15度', 150, 48, 'L24', 1], ['与圧なし', 40, 48, 'L24', 2]]; st.forEach(([s, x, y, id, k]) => { if (t > at(S, id, k) - 0.3) plate(c, x, y, s, '#f8e8b0'); }); if (t > at(S, 'L24', 1) - 0.3) { L(c, 150, 70, 150, 128, '#f8e8b0', 1); } return { z: 1.04, fx: 160, fy: 104 }; }
    runway(c, t, { night: true, term: false }); plane727(c, 200, 100, 1, { night: true, blind: true, gear: true }); truck(c, 60, 140); L(c, 124, 128, 170, 112, '#3c3c3c', 2); plate(c, 40, 48, '給油を待つ間', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 104 };
  }
}, [['K4', KC(1)]]);

/* ---- NF: 8:13 pm — 7:40 takeoff, five aboard, two F-106s shadowing; "go to the cockpit, close the door"; something tied around his waist; 8:00 the stair light; "anything we can do?" "No."; the pressure; (pause) 8:13 the tail lifts; (pause) 10:15 Reno, armed officers; (pause) the cabin is empty (moves: rain, the warning lamp, the door, the tail, the beam) ---- */
const NF = withCuts({
  name: '午後8時13分', ch: '夜の空へ', bgm: 'dread',
  init(S) { S.tR = at(S, 'L35', 0); S.dur = lastSe(S) + 1.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30', 'L31', 'L32', 'L33', 'T2', 'L34', 'L35']);
    if (b === 'L35') { aftCabin(c, t, { dark: true, open: 1 }); beam(c, 40, 60, 0.3, 260, 0.22, 0.4); plate(c, 40, 48, 'だれもいない', '#f8c8c8'); return { z: 1.04 + 0.04 * sg(t, S.tR, S.dur), fx: 160, fy: 100 }; }
    if (b === 'L34') { runway(c, t, { night: true, term: true }); plane727(c, 190, 100, 1, { night: true, stair: 1, gear: true }); const n = Math.floor(sg(t, at(S, 'L34', 3), at(S, 'L34', 4) + 1) * 4); for (let i = 0; i < n; i++) { person(c, AGENT, 40 + i * 22, 160, { f: Math.floor(t * 4 + i) % 4, s: 0.8 }); beam(c, 50 + i * 22, 130, -0.2, 90, 0.12, 0.25); } yearFlash(c, t, at(S, 'L34', 0), '22:15', 216, 10, 'リノ'); if (t > at(S, 'L34', 2) - 0.3) plate(c, 40, 48, '階段は、下りたまま', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L33' || b === 'T2') { const id = b, t0 = at(S, id, 0); rainSky(c, t, { flash: t > t0 + 2.4 && t < t0 + 2.6 ? 1 : 0 }); forest(c, t, 190, { dark: true }); const k = sg(t, at(S, id, 2) - 0.2, at(S, id, 2) + 0.5) * (1 - 0.6 * sg(t, at(S, id, 2) + 1.2, at(S, id, 2) + 3)); plane727(c, 160, 96, 1.4, { night: true, stair: 1, tilt: 0.12 * k }); yearFlash(c, t, t0, '20:13', 216, 10); if (t > at(S, id, 2) - 0.3) plate(c, 40, 48, '機の尾が、持ち上がる', '#f8c8c8'); return { z: 1.04 + 0.03 * k, fx: 160, fy: 96 }; }
    if (b === 'L32') { const k = sg(t, at(S, 'L32', 2), at(S, 'L32', 3) + 0.5); aftCabin(c, t, { dark: true, open: k }); shadow(c, COOP, 200, 148, { col: '#06060a' }); plate(c, 40, 48, '気圧が変わる', '#f8e8b0'); if (t > at(S, 'L32', 3) - 0.3) plate(c, 40, 72, '後ろのドアが、開いた', '#f8c8c8'); return { z: 1.06 + 0.02 * Math.sin(t * 7) * k, fx: 160, fy: 100 }; }
    if (b === 'L31') { cockpit(c, t, { night: true, warn: sg(t, at(S, 'L31', 0), at(S, 'L31', 1)) }); yearFlash(c, t, at(S, 'L31', 0), '20:00', 216, 10); if (t > at(S, 'L31', 1) - 0.3) plate(c, 40, 48, '後ろの階段が、作動', '#f8c8c8'); if (t > at(S, 'L31', 3) - 0.3) plate(c, 40, 118, 'インターホンで呼びかけ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L30') { aftCabin(c, t, { dark: true }); shadow(c, COOP, 190, 150, { col: '#06060a', arm: 'fwd' }); const k = sg(t, at(S, 'L30', 2), at(S, 'L30', 3)); L(c, 176, 122, lerp(176, 204, k), 124, '#c8b888', 2); plate(c, 40, 48, '腰に、何かを巻きつける', '#f8e8b0'); return { z: 1.1, fx: 190, fy: 116 }; }
    if (b === 'L29') { aftCabin(c, t, { dark: true }); shadow(c, COOP, 200, 150, { col: '#06060a' }); const x = lerp(140, 40, sg(t, at(S, 'L29', 0), S.dur)); person(c, MUCK, x, 160, { f: Math.floor(t * 4) % 4, flip: true, s: 0.9 }); plate(c, 40, 48, 'マックローに告げる', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    rainSky(c, t, {}); plane727(c, 150 + (t - at(S, 'L28', 0)) * 2, 90, 1, { night: true, blind: true }); fighter(c, 40, 50, 1.2, false, '#3c444c'); fighter(c, 60, 140, 1.2, false, '#3c444c');
    yearFlash(c, t, at(S, 'L28', 0), '19:40', 216, 10); if (t > at(S, 'L28', 2) - 0.3) plate(c, 40, 48, '乗っているのは5人', '#f8e8b0'); if (t > at(S, 'L28', 4) - 0.3) plate(c, 40, 118, '戦闘機2機が、後ろに', '#c8d8f8');
    return { z: 1.04, fx: 160, fy: 96 };
  }
}, [['K5', KC(1)], ['P1', IC], ['K6', KC(1)]]);

/* ---- NG: the search — 66 smudged prints, the tie and clip, two of four chutes (one with two lines cut); the sled test (~90 kg) reproduces 8:13; rain and wind below, the jets could not see; spring 1972: ~200 soldiers, 18 days in March and April, a submarine in the lake; nothing found; the name: an innocent D.B. Cooper, a reporter's mix-up (moves: items appear, the sled falls, the line of searchers, the headline) ---- */
const NG = {
  name: '消えた男', ch: '大捜索', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38', 'L39', 'L40', 'L41', 'L42']);
    if (b === 'L42') { newsroom(c, t, { night: true }); R(c, 60, 60, 200, 80, '#f0ece0'); R(c, 66, 66, 188, 14, '#2c2c2c'); TX(c, 'D.B. COOPER', 104, 90, '#141414', 16, null); for (let i = 0; i < 3; i++) R(c, 72, 116 + i * 6, 170 - i * 30, 2, '#8c8c8c'); if (t > at(S, 'L42', 3) - 0.3) plate(c, 40, 48, '名前の取り違え', '#f8c8c8'); if (t > at(S, 'L42', 5) - 0.3) plate(c, 40, 118, '名乗ったのは「ダン・クーパー」', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L41') { newsroom(c, t, { night: true }); person(c, AGENT, 120, 160, {}); person(c, DAD, 180, 160, { flip: true }); plate(c, 40, 48, '同じ名前の別の男', '#f8e8b0'); if (t > at(S, 'L41', 5) - 0.3) stamp(c, t, at(S, 'L41', 5) - 0.2, 220, 120, '疑いは晴れた', 120, '#5c5c8c'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L40') { nwMap(c, t, { zone: [160, 120, 34, 18], pts: [['ポートランド', ...NW.portland]] }); plate(c, 40, 48, 'アメリカ史上最大級の捜索', '#f8e8b0'); if (t > at(S, 'L40', 1) - 0.3) plate(c, 150, 118, '見つからない', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'L39') { const lake = false; if (lake) { skyBg(c, t, {}); R(c, 0, 110, W, 60, '#3c5c74'); forest(c, t, 110, {}); R(c, 0, 128, W, 50, '#3c5c74'); for (let i = 0; i < 6; i++) R(c, (i * 61 + t * 6) % 340 - 10, 136 + (i % 3) * 9, 18, 1, '#6c8ca4'); E(c, 170, 150 + Math.sin(t) * 2, 18, 5, '#e8c820'); R(c, 166, 140, 8, 8, '#e8c820'); plate(c, 40, 48, '湖の底にも', '#f8e8b0'); } else { skyBg(c, t, {}); forest(c, t, 130, {}); searchers(c, t, 6, 170); plate(c, 40, 48, 'ワシントン州南西部の森', '#f8e8b0'); yearFlash(c, t, at(S, 'L39', 2), '1972', 216, 10, '春'); if (t > at(S, 'L39', 3) - 0.3) plate(c, 40, 72, '陸軍の兵士 約200人', '#f8e8b0'); } return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L38') { rainSky(c, t, { n: 100, a: 0.55 }); forest(c, t, 180, { dark: true }); fighter(c, 80, 60, 1.2, false, '#2c343c'); plate(c, 40, 48, '激しい雨と風', '#f8e8b0'); if (t > at(S, 'L38', 1) - 0.3) plate(c, 40, 72, '戦闘機からは見えない', '#c8d8f8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L37') { skyBg(c, t, {}); plane727(c, 190, 80, 1.2, { stair: 1 }); const k = sg(t, at(S, 'L37', 1), at(S, 'L37', 2) + 0.5); if (k > 0) sled(c, lerp(120, 60, k), lerp(96, 200, k * k)); plate(c, 40, 48, '約90キロのそりで実験', '#f8e8b0'); if (t > at(S, 'L37', 5) - 0.3) plate(c, 40, 118, '飛び降りたのは 8時13分？', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    bgF(c, '#2c2820', t); const n = Math.floor(sg(t, at(S, 'L36', 0), at(S, 'L36', 1)) * 6); for (let i = 0; i < n; i++) fingerprint(c, 50 + (i % 3) * 30, 70 + Math.floor(i / 3) * 34, 12, '#5c5c64', 0.8); if (t > at(S, 'L36', 2) - 0.3) tieClip(c, 170, 100); if (t > at(S, 'L36', 4) - 0.3) { chutePack(c, 236, 120); chutePack(c, 274, 120, { col: '#c8c8c0', cut: t > at(S, 'L36', 6) - 0.3 }); }
    plate(c, 40, 48, '指紋 66個', '#f8e8b0'); if (t > at(S, 'L36', 4) - 0.3) plate(c, 150, 96, 'パラシュート 2つ', '#f8e8b0'); if (t > at(S, 'L36', 6) - 0.3) plate(c, 40, 118, 'ひもが2本、切り取られて', '#f8c8c8');
    return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- NH: the money on the river — Feb 10, 1980, Tena Bar on the Columbia; eight-year-old Brian Ingram digs a fire pit; three rotted bundles of twenties, rubber bands intact; $5,800 matched; how did it get there — washed down, or buried? no answer fits all; 9,710 bills still out, numbers public (moves: the rake, the bundles, the river flow, the serial grid) ---- */
const NH = {
  name: '川岸の札束', ch: '1980年の発見', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45', 'L46']);
    if (b === 'L46') { bgF(c, '#1c2018', t); for (let r = 0; r < 6; r++) for (let i = 0; i < 5; i++) { const x = 40 + i * 54, y = 60 + r * 18; R(c, x, y, 50, 14, '#3c4c3c'); TX(c, 'L' + String(Math.floor(hash(r * 7 + i) * 9e5 + 1e5)), x + 2, y - 2, '#a8c8a0', 16, null); } counter(c, t, at(S, 'L46', 0), 40, 118, 9710, '枚が、今も行方不明', '#f8c8c8'); if (t > at(S, 'L46', 2) - 0.3) plate(c, 40, 48, '番号は、インターネットで公開', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L45') { nwMap(c, t, { pts: [['ティナ・バー', ...NW.tena, '#f8c8c8', true], ['マーウィン湖', ...NW.merwin]] }); const k = (t * 0.4) % 1; E(c, lerp(200, 124, k), 136 + 6 * k, 3, 2, '#f8e8b0'); if (t > at(S, 'L45', 0) - 0.3) plate(c, 160, 96, '川に流されて？', '#f8e8b0'); if (t > at(S, 'L45', 1) - 0.3) plate(c, 160, 118, 'だれかが埋めた？', '#f8e8b0'); if (t > at(S, 'L45', 3) - 0.3) plate(c, 40, 48, 'すべてを説明する答えは、まだ', '#c8c8e0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L44') { riverBank(c, t); const k = sg(t, at(S, 'L44', 0), at(S, 'L44', 1)); for (let i = 0; i < 3; i++) if (k > i / 3) billBundle(c, 100 + i * 42, 140 + (i % 2) * 6, { worn: true, band: '#a87c4c' }); plate(c, 40, 48, '20ドル札の束が3つ', '#f8e8b0'); if (t > at(S, 'L44', 2) - 0.3) plate(c, 40, 72, '輪ゴムは残っていた', '#f8e8b0'); counter(c, t, at(S, 'L44', 4), 160, 118, 5800, 'ドル', '#f8c8c8'); return { z: 1.08, fx: 160, fy: 130 }; }
    riverBank(c, t); person(c, DAD, 240, 150, { flip: true }); const dig = Math.floor(t * 3) % 2; person(c, BOY, 140, 160, { arm: dig ? 'dig' : null }); L(c, 152, 140, 168, 160 + dig * 2, '#8c6c4c', 2);
    yearFlash(c, t, at(S, 'L43', 0), '1980', 216, 10, '2月10日'); if (t > at(S, 'L43', 1) - 0.3) plate(c, 40, 48, 'コロンビア川の岸辺', '#f8e8b0'); if (t > at(S, 'L43', 2) - 0.3) plate(c, 40, 72, '8歳の少年', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 120 };
  }
};

/* ---- NI: who was he — 800+ suspects, ~20 looked at closely, no proof; why: money needed fast, or to prove it could be done (as the investigators thought); the FBI thinks he did not survive (loafers, raincoat, rain, the dummy reserve); 1972 copycats → the Cooper vane; 1973 screening of all passengers; 1976 indictment of John Doe aka Dan Cooper; July 8, 2016 the FBI stops, 60 volumes; ending: the name is still unknown (moves: silhouettes thin out, the vane drops, the files stack, the rain) ---- */
const NI = {
  name: 'ダン・クーパー', ch: '男は、何者か', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L47', 'L48', 'L49', 'L50', 'L51', 'L52', 'L53', 'L54']);
    if (b === 'L54') { rainSky(c, t, { n: 50, a: 0.35 }); forest(c, t, 190, { dark: true }); plane727(c, 230 - (t - at(S, 'L54', 0)) * 4, 70, 0.5, { night: true, stair: 1 }); c.save(); c.globalAlpha = 0.85; wantedPoster(c, 40, 46, {}); c.restore(); dim(c, sg(t, lastSe(S), S.dur) * 0.7); return { z: 1.04 + 0.04 * sg(t, at(S, 'L54', 0), S.dur), fx: 120, fy: 100 }; }
    if (b === 'L53') { bgF(c, '#2c2820', t); fileStack(c, 70, 170, Math.floor(sg(t, at(S, 'L53', 2), at(S, 'L53', 4)) * 60)); yearFlash(c, t, at(S, 'L53', 0), '2016', 216, 10, '7月8日'); plate(c, 40, 48, 'FBI、捜査をやめる', '#f8e8b0'); if (t > at(S, 'L53', 3) - 0.3) plate(c, 40, 72, '捜査資料 60巻', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L52') { bgF(c, '#2c2820', t); docJD(c, 50, 56); yearFlash(c, t, at(S, 'L52', 0), '1976', 216, 10, 'ポートランド'); if (t > at(S, 'L52', 4) - 0.3) plate(c, 40, 118, '本人がいないまま起訴', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L51') { counterBg(c, t); securityGate(c, 130, 160); person(c, PAX[1], 100 + 40 * sg(t, at(S, 'L51', 0), at(S, 'L51', 2)), 160, { f: Math.floor(t * 4) % 4 }); person(c, AGENT, 210, 160, { flip: true }); yearFlash(c, t, at(S, 'L51', 0), '1973', 216, 10); plate(c, 40, 48, '乗客全員と、荷物の検査', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L50') { if (t < at(S, 'L50', 2) - 0.3) { skyBg(c, t, {}); for (let i = 0; i < 3; i++) plane727(c, 60 + i * 100, 70 + (i % 2) * 40, 0.6, { stair: 1 }); yearFlash(c, t, at(S, 'L50', 0), '1972', 216, 10); plate(c, 40, 118, 'よく似た手口が相次ぐ', '#f8e8b0'); } else { vaneClose(c, t, sg(t, at(S, 'L50', 2), at(S, 'L50', 3))); plate(c, 40, 48, '階段を下ろさせない装置', '#1c1c1c', '#f8e8b0'); if (t > at(S, 'L50', 4) - 0.3) plate(c, 40, 118, 'クーパー・ベーン', '#f8e8b0'); } return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L49') { rainSky(c, t, { n: 100, a: 0.5 }); forest(c, t, 170, { dark: true }); plate(c, 40, 48, 'FBIの見方：生き延びられなかった', '#f8e8b0'); if (t > at(S, 'L49', 3) - 0.3) plate(c, 40, 72, 'ローファーに、レインコート', '#f8e8b0'); if (t > at(S, 'L49', 6) - 0.3) plate(c, 40, 118, '予備は訓練用（開かない）', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L48') { closeUp(c, t, cooperFace({ blink: blinkOf(t, 3) }), { bg: ['#14141c', '#2c2c3c'], talk: false }); plate(c, 40, 48, 'なぜ？', '#f8c8c8'); if (t > at(S, 'L48', 2) - 0.3) plate(c, 40, 72, '大金が、すぐに必要だった？', '#f8e8b0'); if (t > at(S, 'L48', 4) - 0.3) plate(c, 40, 118, 'できると、確かめたかった？', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    bgF(c, '#2c2c34', t); const keep = sg(t, at(S, 'L47', 2), at(S, 'L47', 3) + 0.5); for (let i = 0; i < 40; i++) { const st = PAX[i % 6], x = 20 + (i % 10) * 30, y = 90 + Math.floor(i / 10) * 26; c.save(); c.globalAlpha = (i % 2 === 0 && i < 20) ? 1 : 1 - 0.8 * keep; shadow(c, st, x, y, { col: '#0c0c10', s: 0.5 }); c.restore(); }
    counter(c, t, at(S, 'L47', 0), 40, 48, 800, '人以上', '#f8e8b0'); if (t > at(S, 'L47', 2) - 0.3) plate(c, 180, 48, '詳しく：約20人', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '身代金', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { runway(c, t, { night: true, term: false }); plane727(c, 200, 100, 1, { night: true, blind: true, stair: 1, gear: true }); moneyBag(c, 120, 160); chutePack(c, 80, 160); yearFlash(c, t, 0.2, '1971', 216, 10); return { z: 1.06, fx: 160, fy: 110 }; } };
const SS2 = { name: '夜空', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { rainSky(c, t, {}); forest(c, t, 180, { dark: true }); plane727(c, 200 + t * 6, 70, 0.6, { night: true, stair: 1 }); dim(c, 0.2); return { z: 1.06 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 96 }; } };
