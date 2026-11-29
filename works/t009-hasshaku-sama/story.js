/* ================= 都市伝説 #009 八尺様: story plan ================= */
const EXPR = {};
['L23', 'L23x'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { hasshaku: { name: '八尺様', bg: ['#d8dce0', '#8c9cac'] }, oji: { name: '祖父', bg: ['#1c1810', '#4c4030'] } };
const HOOK = ['八尺様', '身の丈2メートル40の、白い女'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['M1', 1.2, 'C0', 1.0, 'C1', 1.2, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 1.2, items: ['L2', 1.0, 'L2x', 1.0, 'L3', 0.8, 'M2', 1.0, 'L4', 1.0, 'L4x', 1.6, 'L5', 1.0, 'L5x'], tr: 'blinds', td: 1.0 },
  { sc: YC, pre: 1.3, items: ['L6', 0.8, 'N1', 1.0, 'L7', 1.0, 'L8', 1.0, 'L8x'], tr: 'dither', td: 1.0 },
  { sc: YD, pre: 1.3, items: ['L9', 0.8, 'N2', 1.2, 'L10', 1.0, 'L10x', 1.4, 'L11', 1.0, 'L11x', 0.8, 'M3', 1.4, 'L12', 1.4, 'L13', 0.6, 'N3', 1.2, 'L14', 1.6, 'L14x', 1.2, 'L15', 1.4, 'L16', 1.0, 'L16x'], tr: 'blinds', td: 0.4 },
  { sc: YH0, pre: 0, items: [], tr: 'dither', td: 0.3 },
  { sc: YE, pre: 1.3, items: ['L17', 0.8, 'N4', 1.0, 'L18', 1.0, 'L18x', 1.4, 'L19', 0.8, 'M4', 1.0, 'L20', 1.6, 'L21', 1.0, 'L21x', 1.2, 'L22'], tr: 'dither', td: 1.0 },
  { sc: YF, pre: 1.3, items: ['L23', 1.0, 'L23x', 1.4, 'L24', 1.0, 'L24x', 1.6, 'L25', 1.4, 'L26', 1.0, 'L26x'], tr: 'dither', td: 1.2 },
  { sc: YG, pre: 1.2, items: ['L27', 1.0, 'L27x', 1.2, 'L28', 1.0, 'L28x', 1.0, 'L29', 1.0, 'L29x'], tr: 'dither', td: 1.2 },
  { sc: YM, pre: 1.2, items: ['L30', 0.8, 'M5', 1.2, 'L31', 1.4, 'L32'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the hat, the legend, the sealed room, the tapping → mid-hook T2 → seven o'clock, the black salt → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YD, pre: 0.1, items: ['L9', 0.1, 'N2', 0.2, 'L11', 0.2, 'M3', 0.2, 'L12', 0.3, 'T2', 0.4, 'L15', 0.2, 'L16'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const PO = (ev, t0, n = 4, gap = 0.3) => { for (let k = 0; k < n; k++) ev(t0 + k * gap, 'tick'); };
YZ.sfx = (S, ev) => { PO(ev, 0.3, 4); ev(1.8, 'wind', 3); if (S.tHigh < 1e8) ev(S.tHigh + 0.3, 'sting'); if (S.tTall < 1e8) { ev(S.tTall + 0.3, 'heart'); ev(at(S, 'C2', 6) - 0.2, 'toll'); } };
YA.sfx = (S, ev) => { ev(0.3, 'type'); if (S.tCmp < 1e8) ev(S.tCmp + 0.3, 'whoosh'); };
YB.sfx = (S, ev) => { for (let k = 0; k < 5; k++) ev(0.4 + k * 0.5, 'step'); if (S.tPorch < 1e8) ev(S.tPorch + 0.3, 'wind', 3); if (S.tHat < 1e8) ev(S.tHat + 0.3, 'heart'); if (S.tGone < 1e8) ev(S.tGone + 0.3, 'whoosh'); };
YC.sfx = (S, ev) => { ev(0.3, 'crackle'); if (S.tCall < 1e8) ev(S.tCall + 0.3, 'tick'); if (S.tTell < 1e8) ev(S.tTell + 0.3, 'heart'); if (S.tJizo < 1e8) ev(S.tJizo + 0.3, 'toll'); };
YD.sfx = (S, ev) => { ev(0.3, 'door'); if (S.tNight < 1e8) ev(S.tNight + 0.4, 'wind', 3); if (S.tKnock < 1e8) for (let k = 0; k < 4; k++) ev(S.tKnock + 1.5 + k * 0.5, 'thump'); if (S.tDoor < 1e8) ev(S.tDoor + 0.3, 'creak'); if (S.tTwo < 1e8) { ev(S.tTwo + 0.2, 'sting'); ev(S.tTwo + 1.0, 'heart'); } if (S.tWait < 1e8) for (let k = 0; k < 4; k++) ev(S.tWait + 0.6 + k * 0.8, 'thump'); if (S.tMorn < 1e8) ev(S.tMorn + 0.3, 'door'); if (S.tSalt < 1e8) ev(S.tSalt + 0.2, 'sting'); };
YH0.sfx = (S, ev) => { ev(0.2, 'sting'); ev(1.4, 'heart'); ev(2.4, 'heart'); };
YE.sfx = (S, ev) => { ev(0.3, 'door'); if (S.tRoll < 1e8) for (let k = 0; k < 6; k++) ev(S.tRoll + 0.4 + k * 0.8, 'thump'); if (S.tPace < 1e8) ev(S.tPace + 0.3, 'heart'); if (S.tLook < 1e8) ev(S.tLook + 0.2, 'sting'); if (S.tCut < 1e8) { ev(S.tCut, 'whoosh'); ev(S.tCut + 0.6, 'toll'); } };
YF.sfx = (S, ev) => { ev(0.3, 'wind'); if (S.tYears < 1e8) for (let k = 0; k < 3; k++) ev(at(S, 'L24', 1) + k * 0.6, 'tick'); if (S.tBroken < 1e8) ev(S.tBroken + 0.3, 'thud'); if (S.tEnd < 1e8) ev(S.tEnd + 0.3, 'wind', 3); };
YG.sfx = (S, ev) => { ev(0.3, 'type'); if (S.tPics < 1e8) for (let i = 0; i < 5; i++) ev(S.tPics + 0.4 + i * 0.5, 'stamp'); if (S.tNight < 1e8) ev(S.tNight + 0.3, 'heart'); if (S.tVillage < 1e8) ev(S.tVillage + 0.3, 'wind', 3); };
YM.sfx = (S, ev) => { ev(0.3, 'wind'); ev(S.tEnd - 2, 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev) => { ev(0.2, 'sting'); PO(ev, 0.6, 4); };
SS2.sfx = (S, ev) => { for (let k = 0; k < 6; k++) ev(0.3 + k * 0.5, 'step'); };
YM.bgmTrack = (S, tr) => { tr.fin = 3; };
YM.ending = true;
[YZ, YA, YB, YC, YD, YH0, YE, YF, YG, YM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { hasshaku(c, t, 282, 230, { s: 0.9 }); }
