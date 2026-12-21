/* ================= 文庫 #025 よだかの星: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { yodaka: { name: 'よだか', bg: ['#141018', '#4c3c34'] }, taka: { name: '鷹', bg: ['#1c0c08', '#7c3c1c'] }, tori: { name: '小さな鳥', bg: ['#1c1c14', '#5c5c3c'] }, kawasemi: { name: 'かわせみ', bg: ['#081020', '#1c4c7c'] }, ohisama: { name: 'お日さま', bg: ['#5c3c0c', '#f8c040'] }, ooinu: { name: '大犬座', bg: ['#040818', '#2c3c7c'] }, ookuma: { name: '大熊星', bg: ['#040818', '#3c4c6c'] }, washi: { name: '鷲の星', bg: ['#040818', '#4c4c6c'] } };
const HOOK = ['よだかの星', 'みにくい鳥は、なぜ星になった'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 0.8, items: ['L2', 0.6, 'TO1', 0.5, 'TO2'], tr: 'dither', td: 1.0 },
  { sc: YC, pre: 1.0, items: ['L3', 0.8, 'L4', 0.8, 'L5'], tr: 'dither', td: 1.0 },
  { sc: YD, pre: 1.0, items: ['L6', 0.8, 'TA1', 0.5, 'YO1', 0.5, 'TA2'], tr: 'white', td: 1.0 },
  { sc: YE, pre: 0.8, items: ['L7', 0.6, 'TA3', 0.8, 'YO2'], tr: 'dither', td: 1.0 },
  { sc: YF, pre: 1.0, items: ['L8', 0.8, 'YO3'], tr: 'dither', td: 1.0 },
  { sc: YG, pre: 1.2, items: ['L9', 0.8, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: YH, pre: 1.0, items: ['L11', 1.0, 'L12', 1.2, 'YO4', 0.8, 'YO5'], tr: 'white', td: 1.2 },
  { sc: YI, pre: 1.2, items: ['L13', 0.6, 'KA1', 0.5, 'YO6', 0.5, 'KA2', 0.6, 'YO7', 0.6, 'YO8'], tr: 'iris', td: 1.2 },
  { sc: YJ, pre: 1.4, items: ['L14'], tr: 'white', td: 1.2 },
  { sc: YK, pre: 1.0, items: ['L15', 0.6, 'YO9', 0.8, 'L16', 0.4, 'HI1', 0.8, 'L17'], tr: 'white', td: 1.0 },
  { sc: YL, pre: 1.4, items: ['L18', 0.8, 'L19', 0.5, 'YO10', 0.8, 'L20'], tr: 'iris', td: 1.2 },
  { sc: YM, pre: 0.6, items: ['OI1', 0.8, 'L21', 0.5, 'OK1'], tr: 'dither', td: 1.0 },
  { sc: YN, pre: 0.8, items: ['L22', 0.5, 'WA1', 1.0, 'L23', 1.0, 'L24'], tr: 'dither', td: 1.0 },
  { sc: YO, pre: 1.6, items: ['L25', 1.0, 'L26'], tr: 'white', td: 0.8 },
  { sc: YP, pre: 1.0, items: ['L27', 0.8, 'L28', 0.8, 'L29'], tr: 'dither', td: 1.2 },
  { sc: YQ, pre: 2.0, items: ['L30', 2.0, 'L31'], tr: 'dither', td: 1.6 },
  { sc: YR, pre: 1.6, items: ['L32', 1.0, 'L33', 1.2, 'L34'], tr: 'white', td: 1.6 },
  { sc: YS, pre: 1.4, items: ['L35', 1.0, 'L36'], tr: 'iris', td: 1.4 },
];
// Short (40-55 s): S1 (the ugly bird) → the hawk's threat → the beetles → T2 (the stars refuse) → the hawk's cry → S2 loops into S1 (cut before the end)
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YE, pre: 0.1, items: ['TA3'], tr: 'dither', td: 0.3 },
  { sc: YH, pre: 0.1, items: ['YO4'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: YO, pre: 0.1, items: ['L25'], tr: 'white', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the gossip, the sun and a star's refusal
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YE, pre: 0.1, items: ['TA3'], tr: 'dither', td: 0.3 },
  { sc: YH, pre: 0.1, items: ['YO4'], tr: 'dither', td: 0.3 },
  { sc: YK, pre: 0.1, items: ['YO9'], tr: 'white', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: YM, pre: 0.1, items: ['OI1'], tr: 'dither', td: 0.3 },
  { sc: YO, pre: 0.1, items: ['L25'], tr: 'white', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
YZ.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'sparkle'); ev(at(S, 'C1', 0), 'wind', 2); ev(at(S, 'C2', 0), 'sting'); };
YA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'wind', 2); ev(at(S, 'L1', 4), 'creak'); };
YB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L2', 1), 'whoosh'); for (let k = 0; k < 4; k++) ev(at(S, 'TO1', 0) + k * 0.5, 'tick'); ev(at(S, 'TO2', 1), 'excl'); };
YC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L3', 0), 'snap'); ev(at(S, 'L4', 0), 'sparkle'); ev(at(S, 'L4', 2), 'splash'); ev(at(S, 'L5', 0), 'whoosh'); ev(at(S, 'L5', 3), 'excl'); };
YD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L6', 3), 'wind', 2); ev(at(S, 'L6', 3) + 1.1, 'thud'); ev(at(S, 'TA1', 0), 'sting'); ev(at(S, 'TA2', 1), 'slam'); };
YE.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 4; k++) ev(at(S, 'L7', 2) + k * 1.4, 'step'); ev(at(S, 'TA3', 1), 'stab'); ev(at(S, 'YO2', 0), 'heart'); };
YF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 0), 'wind', 2); ev(at(S, 'YO3', 0), 'shine'); ev(at(S, 'YO3', 3), 'snap'); };
YG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L9', 0), 'crackle'); ev(at(S, 'L9', 3), 'burn'); ev(at(S, 'L10', 0), 'whoosh'); ev(at(S, 'L10', 2), 'whoosh'); };
YH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L11', 0), 'snap'); ev(at(S, 'L11', 3), 'drip'); ev(at(S, 'L12', 2), 'snap'); ev(at(S, 'L12', 4), 'heart'); ev(at(S, 'YO4', 0), 'toll'); };
YI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L13', 0), 'splash'); ev(at(S, 'KA2', 0), 'heart'); ev(at(S, 'YO8', 3), 'wind', 2); };
YJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L14', 0), 'wind', 3); ev(at(S, 'L14', 3), 'excl'); ev(at(S, 'L14', 8), 'whoosh'); };
YK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L15', 0), 'shine'); ev(at(S, 'YO9', 0), 'sparkle'); ev(at(S, 'HI1', 0), 'toll'); ev(at(S, 'L17', 1), 'fall', 1.2); ev(at(S, 'L17', 3), 'thud'); };
YL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L18', 0), 'drip'); ev(at(S, 'L18', 6), 'whoosh'); ev(at(S, 'L19', 0), 'sparkle'); ev(at(S, 'L20', 1), 'fall', 1.2); };
YM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'OI1', 0), 'sting'); ev(at(S, 'L21', 0), 'fall', 1.2); ev(at(S, 'OK1', 4), 'splash'); };
YN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L22', 0), 'sparkle'); ev(at(S, 'WA1', 0), 'gavel'); ev(at(S, 'L23', 0), 'fall', 1.2); ev(at(S, 'L24', 0), 'heart'); };
YO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L25', 0), 'whoosh'); ev(at(S, 'L25', 2), 'flash'); ev(at(S, 'L25', 4), 'siren'); ev(at(S, 'L26', 0), 'wind', 2); };
YP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L27', 0), 'wind', 4); ev(at(S, 'L28', 0), 'breath'); ev(at(S, 'L28', 4), 'snap'); ev(at(S, 'L29', 4), 'heart'); };
YQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L30', 0), 'toll'); ev(at(S, 'L31', 4), 'shine'); };
YR.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L32', 3), 'sparkle'); ev(at(S, 'L33', 0), 'shine'); ev(at(S, 'L34', 6), 'sparkle'); };
YS.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L35', 0), 'whoosh'); ev(S.tEnd, 'end'); };
YS.bgmTrack = (S, tr) => { tr.fin = 3; };
YS.ending = true;
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'fall', 1.2); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'whoosh'); };
const ALL = [YZ, YA, YB, YC, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, YN, YO, YP, YQ, YR, YS, SS1, SST, SS2];
ALL.forEach(sc => sc.wideDY = 30);
YQ.grade = { k: 0.3 };
limitSE(ALL, { heart: [YE, YH, YI, YN, YP], sting: [YZ, YD, YM, SS1] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 22; i++) { const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); c.save(); c.globalAlpha = tw; P(c, hash(i * 5) * W, hash(i * 11) * 190, i % 3 ? '#a8c8ff' : '#f8f0d8'); c.restore(); } }
