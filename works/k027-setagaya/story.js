/* ================= 記録 #027 世田谷一家殺害事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['世田谷一家殺害事件', '指紋もDNAも残して、25年未解決'];
const PLAN_FULL = [
  { sc: GZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.3, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: GA, pre: 1.3, items: ['L1', 1.0, 'L1b', 1.1, 'L2', 1.1, 'L3', 1.1, 'L4', 1.1, 'L5', 1.0, 'L5b'], tr: 'dither', td: 1.0 },
  { sc: GB, pre: 1.3, items: ['L6', 1.1, 'L7', 1.1, 'L8', 1.0, 'L8b', 1.4, 'L9', 1.8, 'L10', 1.6, 'L11', 1.1, 'L11b'], tr: 'blinds', td: 1.0 },
  { sc: GC, pre: 1.3, items: ['L12', 1.1, 'L12b'], tr: 'dither', td: 1.0 },
  { sc: GD, pre: 1.6, items: ['L13', 1.8, 'L14', 1.1, 'L14b', 1.2, 'L15', 1.1, 'L16', 1.1, 'L16b', 1.1, 'L17', 1.0, 'L17b', 1.2, 'L18', 1.1, 'L18b'], tr: 'blinds', td: 0.4 },
  { sc: GH0, pre: 0, items: [], tr: 'dither', td: 0.3 },
  { sc: GE, pre: 1.4, items: ['L19', 1.1, 'L20', 1.1, 'L20b', 1.1, 'L21', 1.1, 'L22', 1.0, 'L22b'], tr: 'dither', td: 1.0 },
  { sc: GF, pre: 1.3, items: ['L23', 1.1, 'L24', 1.0, 'L24b', 1.0, 'L24c', 1.2, 'L25', 1.0, 'L25b'], tr: 'dither', td: 1.0 },
  { sc: GG, pre: 1.3, items: ['L26', 1.1, 'L27', 1.1, 'L28', 1.2, 'L29'], tr: 'dither', td: 1.2 },
  { sc: GM, pre: 1.4, items: ['L30', 1.3, 'L31', 1.4, 'L32', 1.2, 'L33'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the night, the thud, the way in → mid-hook T2 → what he did next, the PC → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: GB, pre: 0.1, items: ['L9', 0.4, 'L11'], tr: 'dither', td: 0.3 },
  { sc: GD, pre: 0.1, items: ['T2', 0.2, 'L14', 0.1, 'L14b', 0.1, 'L15', 0.1, 'L18'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
GZ.sfx = (S, ev) => { ev(0.3, 'wind', 3); if (S.tLost < 1e8) for (let i = 0; i < 4; i++) ev(S.tLost + 0.3 + i * 0.6, 'tick'); if (S.tClues < 1e8) for (let i = 0; i < 3; i++) ev(S.tClues + 0.4 + i * 0.6, 'stamp'); if (S.tStay < 1e8) ev(S.tStay + 0.3, 'heart'); if (S.tYears < 1e8) { ev(S.tYears + 0.3, 'whoosh'); ev(at(S, 'C2', 2) - 0.2, 'toll'); } };
GA.sfx = (S, ev) => { ev(0.3, 'wind'); if (S.tFam < 1e8) ev(S.tFam + 0.4, 'sparkle'); if (S.tDad < 1e8) for (let i = 0; i < 6; i++) ev(S.tDad + 0.5 + i * 0.3, 'tick'); if (S.tHouse < 1e8) for (let i = 0; i < 4; i++) ev(at(S, 'L5', 1 + i) - 0.2, 'step'); if (S.tLadder < 1e8) ev(S.tLadder + 0.3, 'creak'); };
GB.sfx = (S, ev) => { for (let k = 0; k < 6; k++) ev(0.4 + k * 0.5, 'step'); if (S.t7 < 1e8) ev(S.t7 + 0.3, 'tick'); if (S.t938 < 1e8) ev(S.t938 + 0.3, 'type'); if (S.t10 < 1e8) ev(S.t10 + 0.3, 'type'); if (S.t1130 < 1e8) { ev(at(S, 'L9', 2) - 0.2, 'thud'); ev(at(S, 'L9', 2) + 0.5, 'heart'); } if (S.tNight < 1e8) ev(S.tNight + 0.4, 'toll'); if (S.tFound < 1e8) ev(S.tFound + 0.3, 'wind', 3); if (S.tNews < 1e8) ev(S.tNews + 0.2, 'whoosh'); };
GC.sfx = (S, ev) => { ev(0.3, 'wind', 3); if (S.tHigh < 1e8) ev(S.tHigh + 0.3, 'tick'); if (S.tMarks < 1e8) { ev(S.tMarks + 0.3, 'step'); ev(S.tMarks + 1.2, 'snap'); } };
GD.sfx = (S, ev) => { ev(0.3, 'sting'); if (S.tFridge < 1e8) ev(at(S, 'L14', 2) - 0.2, 'open'); if (S.tCups < 1e8) for (let i = 0; i < 4; i++) ev(S.tCups + 0.4 + i * 0.6, 'snap'); if (S.tAid < 1e8) ev(S.tAid + 0.3, 'open'); if (S.tDraw < 1e8) for (let i = 0; i < 4; i++) ev(S.tDraw + 0.5 + i * 0.5, 'creak'); if (S.tTub < 1e8) ev(S.tTub + 0.3, 'drip'); if (S.tNap < 1e8) ev(S.tNap + 0.3, 'breath'); if (S.tPC < 1e8) ev(S.tPC + 0.4, 'type'); if (S.tHours < 1e8) for (let k = 0; k < 6; k++) ev(S.tHours + 0.4 + k * 0.6, 'tick'); if (S.tNight < 1e8) for (let k = 0; k < 4; k++) ev(S.tNight + 0.4 + k * 0.4, 'step'); };
GH0.sfx = (S, ev) => { ev(0.2, 'sting'); ev(1.4, 'heart'); ev(2.4, 'heart'); };
GE.sfx = (S, ev) => { ev(0.3, 'type'); if (S.tItems < 1e8) for (let i = 0; i < 8; i++) ev(at(S, 'L20', Math.min(11, 3 + i + (i === 7 ? 1 : 0))) - 0.2, 'stamp'); if (S.tShoe < 1e8) ev(S.tShoe + 0.3, 'shine'); if (S.tCount < 1e8) for (let k = 0; k < 5; k++) ev(S.tCount + 0.4 + k * 0.35, 'tick'); if (S.tNo < 1e8) ev(S.tNo + 0.3, 'sting'); };
GF.sfx = (S, ev) => { ev(0.3, 'shine'); if (S.t18 < 1e8) ev(S.t18 + 0.3, 'stamp'); if (S.t25 < 1e8) ev(S.t25 + 0.3, 'stamp'); if (S.tJizo < 1e8) ev(S.tJizo + 0.3, 'wind', 3); if (S.tSix < 1e8) ev(S.tSix + 0.3, 'toll'); };
GG.sfx = (S, ev) => { ev(0.3, 'wind'); if (S.tLaw < 1e8) ev(at(S, 'L27', 2) - 0.2, 'stamp'); if (S.tReward < 1e8) ev(S.tReward + 0.3, 'shine'); if (S.t2020 < 1e8) ev(S.t2020 + 0.3, 'door'); };
GM.sfx = (S, ev) => { ev(0.3, 'wind'); ev(2.0, 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev) => { ev(0.2, 'sting'); if (S.tC < 1e8) { ev(S.tC + 0.3, 'stamp'); ev(at(S, 'S1', 6) - 0.2, 'toll'); } };
SS2.sfx = (S, ev) => { ev(0.2, 'wind', 3); };
GM.bgmTrack = (S, tr) => { tr.fin = 3; };
GM.ending = true;
[GZ, GA, GB, GC, GD, GH0, GE, GF, GG, GM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { lights4(c, t, 250, 210); }
