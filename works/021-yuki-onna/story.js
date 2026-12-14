/* ================= 文庫 #021 雪女: story plan ================= */
const EXPR = {};
['MI1', 'MI4'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { minokichi: { name: '巳之吉', bg: ['#141c24', '#3c4c5c'] }, yukionna: { name: '白い女', bg: ['#0c1428', '#5c7ca8'] }, oyuki: { name: 'お雪', bg: ['#1c140c', '#5c442c'] } };
const HOOK = ['雪女', 'だれかに話したら、殺します'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.0, items: ['L1', 0.8, 'L2', 0.8, 'L3'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 1.0, items: ['L4', 0.8, 'L5'], tr: 'dither', td: 1.0 },
  { sc: YC_, pre: 1.0, items: ['L6'], tr: 'dither', td: 1.2 },
  { sc: YD, pre: 1.4, items: ['L7', 0.8, 'L8', 0.8, 'L9', 0.8, 'YK1', 0.8, 'YK2'], tr: 'white', td: 1.2 },
  { sc: YE, pre: 1.0, items: ['L10', 0.8, 'L11', 0.8, 'MI1', 1.2, 'L12'], tr: 'dither', td: 1.0 },
  { sc: YF, pre: 1.2, items: ['L13', 0.8, 'L14'], tr: 'white', td: 1.2 },
  { sc: YG, pre: 1.4, items: ['L15', 0.6, 'OY1', 0.8, 'L16', 0.6, 'MI2', 0.8, 'L17'], tr: 'iris', td: 1.2 },
  { sc: YH, pre: 1.0, items: ['L18', 0.8, 'L19', 0.8, 'L20'], tr: 'dither', td: 1.0 },
  { sc: YI, pre: 1.0, items: ['L21'], tr: 'dither', td: 1.0 },
  { sc: YJ, pre: 1.2, items: ['L22', 0.6, 'MI3', 0.8, 'OY2', 0.8, 'L23', 0.6, 'MI4'], tr: 'dither', td: 1.0 },
  { sc: YK, pre: 1.8, items: ['L24', 1.6, 'OY3', 0.8, 'OY4'], tr: 'blinds', td: 1.0 },
  { sc: YL, pre: 1.0, items: ['L25', 1.4, 'L26'], tr: 'dither', td: 1.0 },
  { sc: YM, pre: 1.4, items: ['L27'], tr: 'iris', td: 1.4 },
];
// Short (about 50 s): S1 (the white breath) → L8 → mid-hook T2 → ten years on: "tell me" → she rises → S2 loops into S1 (cut before the truth)
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YD, pre: 0.1, items: ['L8'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: YJ, pre: 0.1, items: ['OY2'], tr: 'dither', td: 0.3 },
  { sc: YK, pre: 0.1, items: ['L24'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds "she never grew old" and the telling
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YD, pre: 0.1, items: ['L8'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: YI, pre: 0.1, items: ['L21'], tr: 'dither', td: 0.3 },
  { sc: YJ, pre: 0.1, items: ['OY2', 0.2, 'L23'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
YZ.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'wind', 3); ev(at(S, 'C1', 0), 'breath'); ev(at(S, 'C2', 0), 'sting'); };
YA.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 4; k++) ev(at(S, 'L1', 5) + k * 1.1, 'hit'); ev(at(S, 'L2', 5), 'splash'); ev(at(S, 'L3', 4), 'crackle'); ev(at(S, 'L3', 4) + 0.4, 'splash'); };
YB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L4', 3), 'wind', 4); ev(at(S, 'L5', 1), 'door'); ev(at(S, 'L5', 6), 'close'); };
YC_.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L6', 4), 'wind', 4); ev(at(S, 'L6', 6), 'splash'); for (let k = 0; k < 3; k++) ev(at(S, 'L6', 9) + k * 0.6, 'creak'); ev(at(S, 'L6', 13), 'breath'); };
YD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L7', 0), 'wind', 2); ev(at(S, 'L7', 3), 'door'); ev(at(S, 'L7', 7), 'sting'); ev(at(S, 'L8', 2), 'breath'); ev(at(S, 'L9', 6), 'heart'); ev(at(S, 'YK2', 12), 'sting'); };
YE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L10', 2), 'wind', 3); ev(at(S, 'L11', 0), 'close'); ev(at(S, 'L11', 1), 'thud'); ev(at(S, 'L12', 6), 'heart'); ev(at(S, 'L12', 9), 'toll'); };
YF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L13', 3), 'step'); ev(at(S, 'L14', 9), 'hit'); };
YG.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 5; k++) ev(at(S, 'L15', 2) + k * 0.5, 'step'); ev(at(S, 'L15', 10), 'sparkle'); ev(at(S, 'L17', 5), 'shine'); };
YH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L18', 5), 'door'); ev(at(S, 'L19', 9), 'stamp'); ev(at(S, 'L20', 3), 'toll'); ev(at(S, 'L20', 10), 'sparkle'); };
YI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L21', 6), 'shine'); ev(at(S, 'L21', 9), 'wind', 2); };
YJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L23', 4), 'wind', 3); ev(at(S, 'MI4', 15), 'sting'); };
YK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L24', 1), 'drop'); ev(at(S, 'L24', 6), 'heart'); ev(at(S, 'OY3', 1), 'sting'); ev(at(S, 'OY3', 4), 'wind', 3); };
YL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L25', 3), 'wind', 4); ev(at(S, 'L25', 5), 'sparkle'); ev(at(S, 'L26', 0), 'toll'); };
YM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L27', 5), 'wind', 2); ev(S.tEnd, 'end'); };
YM.bgmTrack = (S, tr) => { tr.fin = 3; };
YM.ending = true;
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); ev(0.2, 'wind', 3); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
[YZ, YA, YB, YC_, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
YD.grade = { k: 0.4 }; YK.grade = { k: 0.4 };
limitSE([YZ, YA, YB, YC_, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, SS1, SST, SS2], { heart: [YD, YE, YK, SS2], sting: [YZ, YD, YK, SS1, SST] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { snowfall(c, t, 30, 7, 8, 14, '#f4f8ff'); }
