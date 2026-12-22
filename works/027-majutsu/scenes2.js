/* ================= 文庫 #027 魔術: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const MIC = CU(misraFace, ['#1c1008', '#6c4420'], 'misra', {}, { glow: '#f8d080' });
const MIS = CU(misraFace, ['#1c1008', '#6c4420'], 'misra', { smile: true }, { glow: '#f8d080' });
const MIG = CU(misraFace, ['#0c0806', '#3c2410'], 'misra', { grave: true }, { glow: '#f8c060', lines: '#a87c3c' });
const MID = CU(misraFace, ['#0c0c10', '#3c3428'], 'misra', { sad: true }, { glow: '#d8c090' });
const WAC = CU(watashiFace, ['#141c24', '#3c5068'], 'watashi', {}, { glow: '#c8d8e8' });
const WAS = CU(watashiFace, ['#141c24', '#3c5068'], 'watashi', { smile: true }, { glow: '#c8d8e8' });
const WAX = CU(watashiFace, ['#1c0c04', '#6c3c0c'], 'watashi', { greed: true }, { glow: '#f8d048', lines: '#f8c048' });
const OBC = CU(obaaFace, ['#1c1814', '#4c443c'], 'obaa', {}, { glow: '#f8d080' });
const TMC = CU(tomoFace, ['#1c1008', '#5c3c1c'], 'tomo', {}, { glow: '#f8e0a0' });
const TMG = CU(tomoFace, ['#1c0c08', '#6c2c14'], 'tomo', { grin: true }, { glow: '#f8a060', lines: '#c86c3c' });
const TMF = CU(tomoFace, ['#0c0c14', '#2c2c3c'], 'tomo', { fear: true }, { glow: '#a8b8d8' });
const mStand = (c, t, x, y, o = {}) => person(c, MISRA, x, y, o);
const wStand = (c, t, x, y, o = {}) => person(c, WATASHI, x, y, o);
const misraSeat = (c, t, x, y, o = {}) => seated(c, MISRA, x, y, o);
const meSeat = (c, t, x, y, o = {}) => seated(c, WATASHI, x, y, o);
// the room seen with the two at the table: Misra at the right, "I" at the left
function roomTwo(c, t, o = {}) { misraRoom(c, t, o); meSeat(c, t, 84, 160, { blink: blinkOf(t, 3) }); misraSeat(c, t, 236, 160, { flip: true, blink: blinkOf(t + 1, 4) }); }

/* ---- AZ: cold open — coal scooped by bare hands; it rains gold; Misra's condition ---- (moves: the coins falling) */
const AZ = withCuts({
  name: '石炭と金貨', ch: 'プロローグ', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C3']);
    if (b === 'C0') { club(c, t, { chairs: [] }); const k = sg(t, at(S, 'C0', 0), at(S, 'C0', 1));
      wStand(c, t, lerp(150, 168, k), 160, { arm: 'up' }); if (k > 0.5) { for (let i = 0; i < 5; i++) { E(c, 176 + (i % 3) * 4, 90 + Math.floor(i / 3) * 3, 3, 2.2, '#c83c14'); E(c, 176 + (i % 3) * 4, 90 + Math.floor(i / 3) * 3, 2, 1.4, '#f8a030'); } glow(c, 180, 92, 20, 14, '#f87c28', 0.5); }
      plate(c, 40, 46, aft(S, t, 'C0', 1) ? '床へ、ぱっと' : '燃える石炭を、素手で', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'C1') { club(c, t, { chairs: [] }); wStand(c, t, 168, 160, { arm: 'point' }); coinRain(c, t, at(S, 'C1', 0), 70, { x: 196, y: 96, floor: 152 }); plate(c, 40, 46, '金貨の雨', '#f8d048'); return { z: 1.05 + 0.03 * pk(S, t, 'C1'), fx: 170, fy: 110 }; }
    R(c, 0, 0, W, H, '#140c04'); glow(c, 160, 110, 140, 70, '#f8c048', 0.25); coinPile(c, 160, 134, 1.6, t); stamp(c, t, at(S, 'C3', 1), 160, 64, '欲を起こせば', 140);
    return { z: 1.04 + 0.04 * pk(S, t, 'C3'), fx: 160, fy: 104 };
  }
}, [['C2', MIG]]);

/* ---- AA: "Akai Tori", January 1920 ---- (moves: the magazine slides in, the red bird flaps) */
const AA = {
  name: '赤い鳥', ch: '大正九年の短編', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    R(c, 0, 0, W, H, '#1c1410'); glow(c, 160, 96, 130, 90, '#f8d888', 0.16); const k = eOut(sg(t, at(S, 'L1', 0), at(S, 'L1', 0) + 0.8));
    c.save(); c.translate(0, (1 - k) * 30); R(c, 110, 40, 100, 116, '#c8c0a8'); R(c, 114, 44, 92, 108, '#f0e8d4'); TX(c, '赤い鳥', 136, 50, '#c81818', 16, null);
    const fl = Math.sin(t * 8) * 4; E(c, 160, 104, 12, 8, '#c81818'); E(c, 170, 98, 6, 5, '#c81818'); PF(c, [174, 98, 180, 100, 174, 101], '#e8a030'); P(c, 171, 97, '#141010'); PF(c, [154, 102, 140, 92 + fl, 162, 98], '#a81010'); PF(c, [150, 108, 136, 116, 152, 110], '#a81010');
    c.restore();
    plate(c, 40, 46, aft(S, t, 'L1', 2) ? '雨の夜の、魔術の名人' : '一九二〇年一月', '#f8e8b0');
    return { z: 1.03 + 0.04 * pk(S, t, 'L1'), fx: 160, fy: 96 };
  }
};

/* ---- AB: the rickshaw climbs the rainy slopes of Omori; the grey house in the bamboo; the new nameplate ---- (moves: wheels, rain, lantern) */
const AB = {
  name: '大森の西洋館', ch: '時雨の降る晩', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3']);
    if (b === 'L2') { if (!aft(S, t, 'L2', 3)) { const k = t * 0.25; const hy = omoriSlope(c, t, k); const y = hy(150); rickshaw(c, 128, y - 16, t, { move: true }); rain(c, t, 90); plate(c, 40, 46, '大森の坂道', '#d8e0f0'); return { z: 1.04, fx: 160, fy: 110 }; }
      westernHouse(c, t); rickshaw(c, 60, 150, t, { puller: true }); plate(c, 40, 46, '竹やぶの中の西洋館', '#d8e0f0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L2', 3), lastSe(S)), fx: 160, fy: 96 }; }
    if (!aft(S, t, 'L3', 2)) { westernHouse(c, t); lantern(c, 170, 112, t, 1.2); plate(c, 40, 46, 'はげかかったペンキ', '#d8e0f0'); return { z: 1.12, fx: 186, fy: 108 }; }
    nameplate(c, t); return { z: 1.04 + 0.03 * pk(S, t, 'L3'), fx: 160, fy: 98 };
  }
};

/* ---- AC: who is Misra — a patriot from Calcutta, the pupil of the Brahmin Hassan Khan; a month of talk, never the magic ---- (moves: the lamp flame, smoke of incense) */
const AC = {
  name: 'ミスラ君', ch: 'マティラム・ミスラ', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    if (b === 'L4') { if (!aft(S, t, 'L4', 3)) { R(c, 0, 0, W, H, '#1c1008'); glow(c, 160, 100, 140, 90, '#f8a040', 0.22); mStand(c, t, 160, 150, { s: 1.15, blink: blinkOf(t, 4) }); plate(c, 40, 46, aft(S, t, 'L4', 2) ? 'インドの独立を願う' : 'カルカッタ生まれ', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 100 }; }
      R(c, 0, 0, W, H, '#0c0604'); glow(c, 160, 80, 120, 80, '#f8c060', 0.25); for (let k = 0; k < 6; k++) { c.save(); c.globalAlpha = 0.25; E(c, 160 + Math.sin(t * 1.2 + k) * 10, 120 - k * 14 - (t * 8 % 14), 8 + k * 2, 4, '#d8c8b0'); c.restore(); }
      silh(c, 160, 148, 1.4, '#2c1c10'); E(c, 160, 70, 14, 8, '#e8d8b8'); R(c, 146, 72, 28, 4, '#e8d8b8'); plate(c, 40, 46, 'バラモン　ハッサン・カン', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    R(c, 0, 0, W, H, '#2c241c'); glow(c, 160, 90, 130, 80, '#f8e0a0', 0.18); R(c, 96, 54, 128, 86, '#f0e8d4'); R(c, 96, 54, 128, 2, '#ffffff'); for (let i = 0; i < 6; i++) R(c, 108, 68 + i * 11, 100 - (i === 5 ? 50 : 0), 2, '#8c8478');
    if (aft(S, t, 'L5', 3)) stamp(c, t, at(S, 'L5', 3), 214, 120, 'まだ一度も', 110); plate(c, 40, 46, aft(S, t, 'L5', 6) ? '魔術を、見せてください' : 'ひと月のつき合い', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};

/* ---- AD: the bell; the little old woman at the door ---- (moves: the door opens, the rain) */
const AD = withCuts({
  name: '玄関', ch: '呼び鈴', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    R(c, 0, 0, W, H, '#05070c'); R(c, 60, 20, 200, 130, '#5c6064'); for (let i = 0; i < 20; i++) R(c, 64 + hash(i * 3) * 190, 24 + hash(i * 5) * 120, 4, 2, '#3c3c40');
    const k = eOut(sg(t, at(S, 'L7', 2), at(S, 'L7', 2) + 0.8)); R(c, 120, 44, 80, 106, '#140c08'); glow(c, 160, 100, 40 * k + 1, 50 * k + 1, '#f8d080', 0.35 * k); R(c, 120 + 76 * k, 44, 80 - 76 * k, 106, '#2c241c'); R(c, 192, 96, 3, 3, '#c8a048');
    if (k > 0.6) robe(c, OBAA2, 160, 150, { f: -1, blink: blinkOf(t, 3) });
    wStand(c, t, 90, 160, { flip: false }); lantern(c, 52, 118, t, 1); rain(c, t, 70);
    plate(c, 40, 46, aft(S, t, 'L7', 3) ? '背の低い、日本人のおばあさん' : '雨の中の呼び鈴', '#d8e0f0');
    return { z: 1.04, fx: 150, fy: 104 };
  }
}, [['OB1', OBC]]);

/* ---- AE: the plain room; the worn flower cloth; Misra trims the lamp; tea and a cigar ---- (moves: lamp flame, rain on the window, cigar smoke) */
const AE = withCuts({
  name: 'ミスラ君の部屋', ch: '質素な西洋間', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10', 'L11']);
    if (b === 'L8') { misraRoom(c, t); plate(c, 40, 46, aft(S, t, 'L8', 3) ? '窓の前に机' : aft(S, t, 'L8', 2) ? '壁ぎわに本棚' : 'まん中にテーブル', '#f8e8b0'); return { z: 1.02 + 0.03 * pk(S, t, 'L8'), fx: 160, fy: 100 }; }
    if (b === 'L9') { R(c, 0, 0, W, H, '#2c2018'); glow(c, 160, 70, 140, 80, '#f8d080', 0.2); c.save(); c.translate(160, 100); c.scale(2.4, 2.4); flowerCloth(c, -60, -12, 120, 24); c.restore(); for (let i = 0; i < 16; i++) L(c, 20 + i * 18, 110, 22 + i * 18, 128, DA('#8c7c64', 0.6)); plate(c, 40, 46, '糸目があらわな、テーブル掛け', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L10') { misraRoom(c, t); misraSeat(c, t, 196, 160, { flip: true, arm: 'point', blink: blinkOf(t, 4) }); plate(c, 40, 46, '目の大きい、口ひげのミスラ君', '#f8e8b0'); return { z: 1.12, fx: 180, fy: 112 }; }
    roomTwo(c, t); cigar(c, 98, 118, 2, t); plate(c, 40, 46, aft(S, t, 'L11', 1) ? '葉巻を一本' : '紅茶', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 };
  }
}, [['M1', MIS], ['W1', WAS]]);

/* ---- AF: "Jinn?" — "just an advanced hypnotism"; the triangle in the air; a woven flower picked off the cloth, its scent; dropped back into the weave ---- (moves: the hand's triangle, the flower lifting) */
const AF = withCuts({
  name: '布の花', ch: '進歩した催眠術', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['W2', 'L12', 'L13', 'L14']);
    if (b === 'W2') { roomTwo(c, t); c.save(); c.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3); for (let k = 0; k < 7; k++) E(c, 160 + Math.sin(t * 2 + k) * (6 + k * 3), 96 - k * 9, 6 + k * 2, 4 + k, '#7c6cbc'); E(c, 160, 34, 12, 10, '#7c6cbc'); c.restore(); plate(c, 40, 46, '精霊　ジン？', '#d8c8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L12') { const k1 = sg(t, at(S, 'L12', 0), at(S, 'L12', 2)), pick = sg(t, at(S, 'L12', 4), at(S, 'L12', 5));
      R(c, 0, 0, W, H, '#241a12'); glow(c, 160, 80, 140, 80, '#f8d080', 0.2); c.save(); c.translate(160, 120); c.scale(2.4, 2.4); flowerCloth(c, -60, -12, 120, 24, { gone: pick > 0.2 ? 3 : -1 }); c.restore();
      const hx = 120 + 40 * Math.cos(k1 * TAU * 2), hy = 70 + 20 * Math.sin(k1 * TAU * 2 + 0.5);
      if (pick <= 0) { R(c, hx - 6, hy - 4, 14, 10, '#7c5034'); R(c, hx + 6, hy - 2, 6, 3, '#7c5034'); c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#f8e8b0'; c.beginPath(); c.moveTo(100, 80); c.lineTo(140, 50); c.lineTo(160, 90); c.closePath(); c.stroke(); c.restore(); }
      else { const fy = lerp(130, 96, pick); flowerSpr(c, 150, fy, 2.4); R(c, 141, fy - 22, 18, 10, '#7c5034'); }
      plate(c, 40, 46, pick > 0 ? '模様の花を、つまみ上げた' : '空に、三角形', '#f8e8b0'); return { z: 1.04, fx: 150, fy: 100 }; }
    if (b === 'L13') { R(c, 0, 0, W, H, '#1c1008'); glow(c, 160, 96, 120, 80, '#f8a0a0', 0.22); flowerSpr(c, 160, 90, 5); for (let k = 0; k < 5; k++) { const r = ((t * 22 + k * 14) % 70); c.save(); c.globalAlpha = 0.4 * (1 - r / 70); c.strokeStyle = '#f8c0c8'; c.beginPath(); c.arc(160, 90, 20 + r, 0, TAU); c.stroke(); c.restore(); } plate(c, 40, 46, '重苦しい、甘い匂い', '#f8d0d8'); return { z: 1.04 + 0.03 * pk(S, t, 'L13'), fx: 160, fy: 96 }; }
    const k = sg(t, at(S, 'L14', 0), at(S, 'L14', 1) + 0.3); R(c, 0, 0, W, H, '#241a12'); glow(c, 160, 80, 140, 80, '#f8d080', 0.2); c.save(); c.translate(160, 120); c.scale(2.4, 2.4); flowerCloth(c, -60, -12, 120, 24, { gone: k < 1 ? 3 : -1 }); c.restore(); if (k < 1) flowerSpr(c, 107, lerp(72, 130, k), 2.4, 1 - k * 0.6);
    plate(c, 40, 46, 'もとの、ただの模様', '#f8e8b0'); return { z: 1.04, fx: 150, fy: 104 };
  }
}, [['M2', MIC]]);

/* ---- AG: the lamp whirls like a top on its chimney; the yellow flame never blinks; it stops, untouched ---- (moves: the spinning lamp) */
const AG = withCuts({
  name: '回るランプ', ch: '独楽のように', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17']);
    const t0 = at(S, 'L15', 0), tS = at(S, 'L17', 1);
    const spin = t < t0 ? 0 : t < tS ? Math.min(1, 0.2 + (t - t0) / ((tS - t0) * 0.8)) : 0, blur = t > at(S, 'L17', 0) && t < tS;
    if (b === 'L16' && aft(S, t, 'L16', 2)) { R(c, 0, 0, W, H, '#0c0804'); glow(c, 160, 100, 120, 90, '#f8d080', 0.2); c.save(); c.translate(160, 150); c.scale(2.2, 2.2); oilLamp(c, 0, 0, t, { spin: 0.9 }); c.restore(); plate(c, 40, 46, 'またたかない、黄色い炎', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    roomTwo(c, t, { spin, blur }); if (b === 'L16') { stamp(c, t, at(S, 'L16', 0), 92, 80, 'ひやひや', 90); }
    plate(c, 40, 46, b === 'L17' ? (t > tS ? 'もとのように' : '澄みわたるほど') : 'ぐるぐる', '#f8e8b0');
    return { z: 1.04 + 0.08 * (b === 'L15' ? pk(S, t, 'L15') : 0), fx: 160, fy: 96 };
  }
}, [['M3', MIS]]);

/* ---- AH: books fly from the shelf like summer bats; a pyramid; they fly home; the borrowed French novel drops in my lap ---- (moves: the flapping books) */
function flyBook(c, x, y, t, k, col) { const fl = Math.sin(t * 14 + k) * 5; PF(c, [x, y, x - 10, y - 4 + fl, x - 10, y + 4 + fl, x, y + 6], col); PF(c, [x, y, x + 10, y - 4 + fl, x + 10, y + 4 + fl, x, y + 6], shadeCol(col, 1.25)); L(c, x, y, x, y + 6, '#f0ece0'); }
const AH = withCuts({
  name: '飛ぶ本', ch: 'こうもりのように', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    const cols = ['#7c2c2c', '#2c4c6c', '#5c5c3c', '#6c4c2c', '#3c3c4c', '#4c2c5c'];
    if (b === 'L18') { const k = sg(t, at(S, 'L18', 1), lastSe(S)); misraRoom(c, t, { books: [k > 0.2, k > 0.5, false, false] }); misraSeat(c, t, 236, 160, { flip: true, arm: 'point' }); for (let i = 0; i < 10; i++) { const kk = Math.max(0, k * 12 - i); if (kk <= 0) continue; const a = t * 1.3 + i * 0.63; flyBook(c, 90 + 70 * Math.cos(a) * Math.min(1, kk), 70 + 30 * Math.sin(a * 1.3) * Math.min(1, kk), t, i, cols[i % 6]); } plate(c, 40, 46, '夏の夕方の、こうもり', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 96 }; }
    if (b === 'L19') { const back = sg(t, at(S, 'L19', 2), lastSe(S) - 0.3); misraRoom(c, t, { books: [back < 0.6, back < 0.3, false, false], lamp: false }); oilLamp(c, 196, 118, t);
      const n = 10; for (let i = 0; i < n; i++) { const r = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, ci = i < 4 ? i : i < 7 ? i - 4 : i < 9 ? i - 7 : 0, px = 160 - (3 - r) * 6 + ci * 12 - 6, py = 112 - r * 7; const gone = back * n > (n - 1 - i) ? 1 : 0; if (gone) { const a = t * 2 + i; if (back < 1) flyBook(c, lerp(px, 46, (back * n - (n - 1 - i))), lerp(py, 60 + (i % 4) * 26, Math.min(1, back * n - (n - 1 - i))), t, i, cols[i % 6]); continue; } R(c, px - 5, py - 6, 11, 6, cols[i % 6]); R(c, px - 5, py - 6, 11, 1, '#e8e0c8'); }
      plate(c, 40, 46, back > 0 ? '順々に、本棚へ' : 'ピラミッドの形に', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 100 }; }
    const k = sg(t, at(S, 'L20', 0), at(S, 'L20', 1)); if (!aft(S, t, 'L20', 2)) { misraRoom(c, t); const a = t * 3; flyBook(c, lerp(160 + 30 * Math.cos(a), 92, k), lerp(70 + 12 * Math.sin(a), 140, k), t, 3, '#c8b888'); meSeat(c, t, 84, 160); plate(c, 40, 46, 'うすい、仮とじの本', '#f8e8b0'); return { z: 1.04, fx: 120, fy: 110 }; }
    R(c, 0, 0, W, H, '#2c2018'); glow(c, 160, 96, 120, 80, '#f8e0a0', 0.2); R(c, 108, 60, 104, 76, '#e8dcb8'); R(c, 108, 60, 104, 2, '#f8f0d8'); TX(c, 'ROMAN', 128, 76, '#3c3c6c', 16, null); for (let i = 0; i < 3; i++) R(c, 124, 104 + i * 8, 72, 2, '#8c8478'); R(c, 96, 128, 30, 12, '#ecd0b0'); R(c, 194, 128, 30, 12, '#ecd0b0');
    plate(c, 40, 46, '貸したフランスの小説', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['M5', MIS]]);

/* ---- AI: "can anyone use it?" — "anyone. Only..." — "not a man with greed. Can you give it up?" ---- (moves: Misra's gaze closes in) */
const AI = withCuts({
  name: '欲のある人間', ch: 'ただ、ひとつだけ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    roomTwo(c, t); dim(c, 0.2 + 0.25 * sg(t, at(S, 'L21', 0), lastSe(S)));
    plate(c, 40, 46, 'いつになく、まじめな口調', '#f8e8b0');
    return { z: 1.04 + 0.08 * sg(t, at(S, 'L21', 0), lastSe(S)), fx: 200, fy: 104 };
  }
}, [['W3', WAC], ['M6', MIC], ['M7', (c, t, S) => { const r = MIG(c, t); if (aft(S, t, 'M7', 2)) stamp(c, t, at(S, 'M7', 2), 250, 60, '欲を捨てる', 120); return r; }]]);

/* ---- AJ: "I think I can." — "...if only you teach me." — the doubtful eyes; "stay the night. Granny, make up the bed" ---- (moves: the old woman passes with bedding) */
const AJ = withCuts({
  name: 'できるつもりです', ch: '今夜は、お泊まりなさい', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24']);
    if (b === 'L22') { R(c, 0, 0, W, H, '#141c24'); glow(c, 160, 100, 120, 80, '#c8d8e8', 0.2); WAC(c, t); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L23') { MID(c, t); return { z: 1.04, fx: 160, fy: 100 }; }
    roomTwo(c, t); const k = sg(t, at(S, 'L24', 0) - 4, at(S, 'L24', 0) + 2); if (k > 0 && k < 1) { robe(c, OBAA2, lerp(320, 260, k), 160, { f: walk(t) }); }
    plate(c, 40, 46, '胸を躍らせて', '#f8e8b0'); return { z: 1.06, fx: 120, fy: 104 };
  }
}, [['W4', WAC], ['W5', WAC], ['M8', MIS]]);

/* ---- AK: a month later — rain again; the Ginza club; bright lamps, leather, parquet; "show us your magic" ---- (moves: car lights in the rain, the fire) */
const AK = withCuts({
  name: '銀座の倶楽部', ch: 'ひと月後', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26']);
    club(c, t); for (let i = 0; i < 4; i++) seated(c, FR[i], [40, 76, 200, 236][i], 166, { flip: i > 1, blink: blinkOf(t + i, 3 + i) }); meSeat(c, t, 168, 166, {}); cigar(c, 172, 122, 3, t);
    plate(c, 40, 46, b === 'L25' ? '銀座の、ある倶楽部' : '明るい電灯', '#f8e8b0');
    return { z: 1.03, fx: 150, fy: 100 };
  }
}, [['T1', TMC], ['W6', WAS]]);

/* ---- AL: the coal in bare palms; flung on the parquet; a second rain — of gold; "real gold, two hundred thousand yen" ---- (moves: the coal turning to coins) */
const AL = withCuts({
  name: '金貨の雨', ch: '種も仕掛けもない', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L30']);
    if (b === 'L27') { club(c, t, { chairs: [] }); wStand(c, t, 160, 160, { arm: 'up' }); for (let i = 0; i < 3; i++) person(c, FR[i], [56, 250, 286][i] + (aft(S, t, 'L27', 1) ? (i ? 10 : -10) : 0), 160, { flip: i > 0 }); if (aft(S, t, 'L27', 0)) { for (let i = 0; i < 6; i++) { E(c, 170 + (i % 3) * 4, 90 + Math.floor(i / 3) * 3, 3, 2.2, '#1c0c08'); E(c, 170 + (i % 3) * 4, 90 + Math.floor(i / 3) * 3, 2, 1.4, '#f86c20'); } glow(c, 174, 92, 20, 14, '#f87c28', 0.5); } plate(c, 40, 46, '燃える石炭を、手のひらに', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 100 }; }
    if (b === 'L28') { club(c, t, { chairs: [] }); wStand(c, t, 160, 160, { arm: 'point' }); for (let i = 0; i < 3; i++) person(c, FR[i], [46, 260, 296][i], 160, { flip: i > 0 }); const t0 = at(S, 'L28', 1); if (t > t0) { for (let i = 0; i < 14; i++) { const k = Math.min(1, (t - t0) * 2); E(c, 170 + (hash(i) - 0.5) * 80 * k, 92 + 60 * k * k + hash(i * 3) * 6, 2, 1.5, '#f86c20'); } } if (aft(S, t, 'L28', 3)) stamp(c, t, at(S, 'L28', 3), 160, 72, 'もうひとつの雨', 130); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L29') { club(c, t, { chairs: [] }); wStand(c, t, 160, 160, {}); for (let i = 0; i < 3; i++) person(c, FR[i], [46, 260, 296][i], 160, { flip: i > 0 }); coinRain(c, t, at(S, 'L29', 0), 80, { x: 166, y: 100, floor: 150, sp: 220 }); plate(c, 40, 46, '数えきれない、美しい金貨', '#f8d048'); return { z: 1.05 + 0.04 * pk(S, t, 'L29'), fx: 160, fy: 110 }; }
    if (b === 'T2' || b === 'L30') { club(c, t, { chairs: [] }); R(c, 116, 128, 88, 6, '#4c3020'); R(c, 122, 134, 4, 16, '#3c2418'); R(c, 194, 134, 4, 16, '#3c2418'); coinPile(c, 160, 124, 1.2, t); person(c, KYUJI, 230, 160, { flip: true }); L(c, 222, 120, 210, 150, '#8c6c3c', 2); for (let i = 0; i < 3; i++) person(c, FR[i], [40, 76, 280][i], 160, { flip: i > 1 }); plate(c, 40, 46, '山のような金貨', '#f8d048'); return { z: 1.04, fx: 160, fy: 104 }; }
    return { z: 1 };
  }
}, [['T2', TMC]]);

/* ---- AM: TURNING POINT — "I'll throw it back in the fire"; the sly friend sneers: "then play cards for it... or is your 'no greed' a lie?" ---- (moves: the friends lean in; the sneer) */
const AM = withCuts({
  name: 'ずるがしこい男', ch: '欲を捨てた、決心', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33']);
    club(c, t); R(c, 116, 128, 88, 6, '#4c3020'); R(c, 122, 134, 4, 16, '#3c2418'); R(c, 194, 134, 4, 16, '#3c2418'); coinPile(c, 160, 124, 1.0, t);
    wStand(c, t, 92, 160, { arm: b === 'L32' ? 'clasp' : null }); person(c, TOMO, 226, 160, { flip: true, arm: b === 'L31' ? 'point' : null, blink: blinkOf(t, 4) }); person(c, FR[0], 266, 160, { flip: true }); person(c, FR[1], 294, 160, { flip: true });
    if (b === 'L33') { playCard(c, 150, 96, '', { back: true, r: -0.2 }); playCard(c, 170, 96, '', { back: true, r: 0.2 }); }
    plate(c, 40, 46, b === 'L31' ? 'もったいない' : b === 'L32' ? 'じろじろと見比べる' : 'トランプの勝負', b === 'L33' ? '#f8c8c8' : '#f8e8b0');
    return { z: 1.04 + 0.04 * (b === 'L33' ? 1 : 0), fx: 160, fy: 100 };
  }
}, [['W7', WAC], ['T3', TMG], ['T4', (c, t, S) => { const r = TMG(c, t); if (aft(S, t, 'T4', 2)) stamp(c, t, at(S, 'T4', 2), 248, 60, '怪しいものだ', 120); return r; }]]);

/* ---- AN: the card table; I win and win; absorbed; the friends sweat; "I stake everything — land, house, horse, car" ---- (moves: the cards dealt, the pile shifting) */
const AN = withCuts({
  name: '勝負', ch: 'うそのように勝つ', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35']);
    R(c, 0, 0, W, H, '#1c120c'); glow(c, 160, 40, 120, 60, '#fff4c8', 0.3); E(c, 160, 22, 10, 5, '#c8a048'); L(c, 160, 0, 160, 18, '#2c2018');
    E(c, 160, 128, 120, 30, '#1c4c2c'); E(c, 160, 126, 116, 28, '#2c6c3c'); R(c, 40, 126, 240, 30, '#1c4c2c');
    const deal = Math.floor(t * 2) % 5; for (let i = 0; i < 5; i++) playCard(c, 112 + i * 24, 120, ['7', 'A', 'Q', 'J', '10'][i], { red: i % 2, s: 0.9, back: i > deal });
    const win = b === 'L35' ? sg(t, at(S, 'L35', 0), lastSe(S)) : sg(t, at(S, 'L34', 1), lastSe(S)) * 0.4; coinPile(c, 60, 118, 0.7 + 0.5 * win, t); coinPile(c, 262, 118, 1.0 - 0.6 * win, t);
    if (b === 'L35') { for (let k = 0; k < 3; k++) { const ph = (t * 1.3 + k * 0.4) % 1; c.save(); c.globalAlpha = 1 - ph; R(c, 236 + k * 18, 60 + ph * 20, 2, 4, '#a8c8f8'); c.restore(); } }
    plate(c, 40, 46, b === 'L35' ? '一度も負けない' : aft(S, t, 'L34', 3) ? '夢中で、札を引く' : 'その夜に限って', '#f8e8b0');
    return { z: 1.04 + 0.03 * Math.sin(t * 0.8), fx: 160, fy: 104 };
  }
}, [['T5', (c, t, S) => { const r = TMF(c, t); const items = ['土地', '家', '馬', '自動車']; for (let i = 0; i < items.length; i++) if (aft(S, t, 'T5', 2 + Math.min(i, 2))) plate(c, 20, 50 + i * 22, items[i], '#f8d048'); return r; }]]);

/* ---- AO: the moment greed comes; the scales in my head; I use the magic secretly; "nine." — "KING." ---- (moves: the scale tips; the hand's triangle) */
const AO = withCuts({
  name: '欲が出た', ch: 'この瞬間に', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38', 'T6', 'W9']);
    if (b === 'L36') { WAX(c, t); stamp(c, t, at(S, 'L36', 0) + 0.6, 250, 70, '欲', 64); return { z: 1.06 + 0.04 * pk(S, t, 'L36'), fx: 160, fy: 100 }; }
    if (b === 'L37') { R(c, 0, 0, W, H, '#140c04'); const tip = Math.sin(Math.min(1, sg(t, at(S, 'L37', 0), lastSe(S))) * Math.PI / 2) * 0.25 + 0.05 * Math.sin(t * 3);
      R(c, 158, 50, 4, 100, '#a88838'); R(c, 140, 148, 40, 4, '#8c7030'); c.save(); c.translate(160, 56); c.rotate(-tip); R(c, -96, -2, 192, 4, '#c8a048'); c.restore();
      const lx = 160 - 96 * Math.cos(tip), ly = 56 + 96 * Math.sin(tip), rx = 160 + 96 * Math.cos(tip), ry = 56 - 96 * Math.sin(tip);
      L(c, lx, ly, lx - 20, ly + 40, '#c8a048'); L(c, lx, ly, lx + 20, ly + 40, '#c8a048'); R(c, lx - 24, ly + 40, 48, 4, '#c8a048'); coinPile(c, lx, ly + 38, 0.6, t);
      L(c, rx, ry, rx - 20, ry + 40, '#c8a048'); L(c, rx, ry, rx + 20, ry + 40, '#c8a048'); R(c, rx - 24, ry + 40, 48, 4, '#c8a048'); for (let i = 0; i < 3; i++) playCard(c, rx - 12 + i * 12, ry + 26, '', { back: true, s: 0.6 });
      plate(c, 186, 126, aft(S, t, 'L37', 2) ? '全財産が、一度に' : '負けたら最後', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L38') { R(c, 0, 0, W, H, '#1c4c2c'); glow(c, 160, 90, 120, 80, '#f8e8b0', 0.18); R(c, 96, 72, 30, 30, '#4c4438'); R(c, 96, 98, 30, 4, '#f0ece4'); E(c, 146, 88, 22, 14, '#ecd0b0'); for (let k = 0; k < 4; k++) { const fx = 160 + k * 7; R(c, fx, 92 + Math.sin(t * 5 + k) * 2, 6, 18, '#ecd0b0'); R(c, fx, 108 + Math.sin(t * 5 + k) * 2, 6, 2, '#d8b898'); } E(c, 140, 76, 8, 5, '#ecd0b0'); c.save(); c.globalAlpha = 0.6 + 0.3 * Math.sin(t * 6); c.strokeStyle = '#f8d048'; c.beginPath(); c.moveTo(130, 130); c.lineTo(160, 112); c.lineTo(190, 130); c.closePath(); c.stroke(); c.restore(); playCard(c, 160, 140, '', { back: true }); plate(c, 40, 46, 'そっと、魔術を', '#f8d048'); return { z: 1.05, fx: 160, fy: 104 }; }
    if (b === 'T6') { R(c, 0, 0, W, H, '#1c4c2c'); playCard(c, 160, 100, '9', { s: 2.4, suit: true }); return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#1c4c2c'); glow(c, 160, 100, 120, 90, '#f8d048', 0.3); kingCard(c, 160, 100, t, { s: 2.6 }); stamp(c, t, at(S, 'W9', 0) + 0.2, 250, 60, '王様', 80); return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['W8', WAX]]);

/* ---- AP: the king lifts his crowned head, steps out of the card, grins — and speaks in Misra's voice; the Omori rain returns ---- (moves: the king climbing out) */
const AP = withCuts({
  name: '札の王様', ch: '聞き覚えのある声', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L39', 'L40', 'K1', 'L41']);
    if (b === 'L39') { club(c, t, { chairs: [] }); R(c, 100, 120, 120, 6, '#2c6c3c'); wStand(c, t, 110, 160, { arm: 'point' }); person(c, TOMO, 216, 160, { flip: true, expr: 'shock' }); playCard(c, 160, 104, 'K', { red: true }); plate(c, 40, 46, '勝ちほこった声', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 }; }
    if (b === 'L41') { const k = sg(t, at(S, 'L41', 0), at(S, 'L41', 0) + 2.5); westernHouse(c, t, { lit: true }); rain(c, t, 120, '#8c9cb8', 0.7); if (k < 1) { c.save(); c.globalAlpha = 1 - k; R(c, 0, 0, W, H, '#0c1410'); kingCard(c, 160, 124, t, { s: 2.4, rise: 1, grin: true }); c.restore(); } plate(c, 40, 46, '竹やぶにしぶく、雨', '#d8e0f0'); return { z: 1.03 + 0.04 * k, fx: 160, fy: 96 }; }
    const rise = b === 'L40' ? sg(t, at(S, 'L40', 1), at(S, 'L40', 3)) : 1;
    R(c, 0, 0, W, H, '#0c1410'); glow(c, 160, 90, 130, 90, '#c8f0c8', 0.15); kingCard(c, 160, 124, t, { s: 2.4, rise, grin: b !== 'L40' || aft(S, t, 'L40', 4) });
    if (b === 'L41') { rain(c, t, 90, '#8c9cb8', 0.6); bamboo(c, t, -10, 3, { h: 170 }); bamboo(c, t, 280, 3, { h: 170 }); plate(c, 20, 100, '雨の音', '#d8e0f0'); }
    else if (b === 'L40') plate(c, 20, 100, aft(S, t, 'L40', 2) ? '札の外へ' : '冠の頭をもたげて', '#f8e8b0');
    return { z: 1.04 + 0.05 * rise, fx: 160, fy: 96 };
  }
}, [['K1', (c, t) => closeUp(c, t, misraFace({ smile: true, blink: blinkOf(t, 5) }), { bg: ['#0c1410', '#2c4c34'], glow: '#c8f0c8', spk: 'misra', after: cc => { const y0 = 34; PF(cc, [118, y0 + 26, 118, y0, 134, y0 + 14, 150, y0 - 6, 160, y0 + 12, 170, y0 - 6, 186, y0 + 14, 202, y0, 202, y0 + 26], '#f8d048'); R(cc, 118, y0 + 22, 84, 5, '#c89828'); E(cc, 160, y0 + 16, 4, 4, '#c81818'); E(cc, 136, y0 + 18, 3, 3, '#2c6cc8'); E(cc, 184, y0 + 18, 3, 3, '#2c6cc8'); } })]]);

/* ---- AQ: THE TRUTH — a long beat of black; I am still in Misra's dim room; the unfallen ash; two or three minutes of dream ---- (moves: the ash on the cigar trembles) */
const AQ = {
  name: '二、三分の夢', ch: '真実', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L42', 'L43', 'L44', 'L45']);
    if (b === 'L42') { const k = sg(t, at(S, 'L42', 0), lastSe(S) * 0 + at(S, 'L42', 0) + 3); R(c, 0, 0, W, H, '#000000'); c.save(); c.globalAlpha = k; misraRoom(c, t); c.restore(); return { z: 1.1 - 0.06 * k, fx: 160, fy: 100 }; }
    if (b === 'L43') { roomTwo(c, t); if (aft(S, t, 'L43', 3)) { const k = sg(t, at(S, 'L43', 3), at(S, 'L43', 3) + 0.6); c.save(); c.globalAlpha = k; closeUp(c, t, misraFace({ smile: true, blink: blinkOf(t, 5) }), { bg: ['#1c1008', '#6c4420'], glow: '#f8d080', talk: false }); c.restore(); } else plate(c, 40, 46, 'うす暗い、石油ランプ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L44') { R(c, 0, 0, W, H, '#1c1008'); glow(c, 160, 100, 120, 80, '#f8d080', 0.22); c.save(); c.translate(160, 100); c.scale(4, 4); R(c, -18, -2, 12, 8, '#ecd0b0'); R(c, -6, -1, 4, 6, '#ecd0b0'); cigar(c, -14, 0, 14, t); c.restore(); plate(c, 40, 46, aft(S, t, 'L44', 2) ? 'ほんの二、三分' : '落ちない、葉巻の灰', '#f8e8b0'); return { z: 1.04 + 0.03 * pk(S, t, 'L44'), fx: 160, fy: 100 }; }
    misraRoom(c, t); meSeat(c, t, 84, 166, { blink: 2 }); misraSeat(c, t, 236, 160, { flip: true }); dim(c, 0.25); stamp(c, t, at(S, 'L45', 1), 160, 64, '資格のない人間', 150); return { z: 1.05, fx: 120, fy: 110 };
  }
};

/* ---- AR: Misra, sorry for me, elbows on the red-flowered cloth: "you are not ready"; the rain on the bamboo ---- (moves: the rain, the lamp) */
const AR = withCuts({
  name: '修業', ch: '欲を捨てなければ', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L46', 'L47']);
    if (b === 'L46') { roomTwo(c, t); plate(c, 40, 46, '静かに、たしなめる', '#f8e8b0'); return { z: 1.06, fx: 200, fy: 108 }; }
    const k = sg(t, at(S, 'L47', 0), lastSe(S)); westernHouse(c, t, { lit: true }); dim(c, 0.2 * k);
    return { z: 1.02 + 0.04 * k, fx: 160, fy: 96 };
  }
}, [['M9', MID]]);

/* ---- shorts ---- */
const SS1 = { name: '魔術', bgm: 'paradise', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { club(c, t, { chairs: [] }); wStand(c, t, 150, 160, { arm: 'point' }); coinRain(c, t, 0.2, 60, { x: 176, y: 96, floor: 150 }); return { z: 1.06, fx: 160, fy: 110 }; } };
const SS2 = { name: '王様', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { R(c, 0, 0, W, H, '#0c1410'); glow(c, 160, 90, 130, 90, '#c8f0c8', 0.15); kingCard(c, 160, 124, t, { s: 2.4, rise: Math.min(1, t / 3), grin: t > 2 }); return { z: 1.04, fx: 160, fy: 96 }; } };
