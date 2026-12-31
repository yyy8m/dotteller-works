/* ================= 記録 #051 吉展ちゃん誘拐殺人事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['吉展ちゃん誘拐殺人事件', '全国に流された犯人の声'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 1.2, items: ['L4', 1.2, 'L5', 1.0, 'L6'], tr: 'dither', td: 1.0 },
  { sc: YC, pre: 1.2, items: ['L7', 1.0, 'L8'], tr: 'blinds', td: 1.0 },
  { sc: YD, pre: 1.2, items: ['L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: YE, pre: 1.2, items: ['L12', 1.0, 'L13', 1.0, 'L14', 1.0, 'L15', 1.2, 'L16'], tr: 'dither', td: 1.0 },
  { sc: YF, pre: 1.4, items: ['L17', 1.2, 'L18', 1.0, 'L19'], tr: 'fromBlack', td: 1.2 },
  { sc: YG, pre: 1.2, items: ['L20', 1.0, 'L21', 1.0, 'L22', 1.0, 'L23'], tr: 'dither', td: 1.0 },
  { sc: YH, pre: 1.2, items: ['L24', 1.0, 'L25', 1.6, 'L26'], tr: 'dither', td: 1.0 }, // midpoint turn: the name
  { sc: YI, pre: 1.4, items: ['L27', 1.0, 'L28', 1.0, 'L29', 1.0, 'L30'], tr: 'white', td: 0.8 },
  { sc: YJ, pre: 1.2, items: ['L31', 1.0, 'L32', 1.0, 'L33', 1.0, 'L34', 1.0, 'L35'], tr: 'dither', td: 1.0 },
  { sc: YK, pre: 1.2, items: ['L36', 1.0, 'L37', 1.2, 'L38', 1.0, 'L39'], tr: 'blinds', td: 1.0 },
  { sc: YL, pre: 1.2, items: ['L40', 1.4, 'L41', 1.0, 'L42', 1.0, 'L43'], tr: 'dither', td: 1.0 },
  { sc: YM, pre: 1.4, items: ['L44', 1.4, 'L45', 2.4, 'L46', 1.6, 'L47'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: YN, pre: 1.6, items: ['L48', 1.4, 'L49'], tr: 'fromBlack', td: 1.2 },
  { sc: YO, pre: 1.2, items: ['L50', 1.0, 'L51', 1.2, 'L52'], tr: 'dither', td: 1.0 },
  { sc: YP, pre: 1.4, items: ['L53', 1.6, 'L54'], tr: 'iris', td: 1.4 },
];
// Short: S1 the voice on air, the boy gone → the empty park (L2) → the 300 m and the stolen money (L13, L15) → T2 → the broadcast, 10,000 tips (L19) → T3 → S2 loops before the name
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YA, pre: 0.1, items: ['L2'], tr: 'dither', td: 0.3 },
  { sc: YE, pre: 0.1, items: ['L13', 0.2, 'L15'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: YF, pre: 0.1, items: ['L19'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
YZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'tick', 3); if (S.t1 < 1e8) ev(S.t1 + 0.3, 'wind', 2); if (S.t2 < 1e8) ev(at(S, 'C2', 0), 'type', 2); if (S.t3 < 1e8) { ev(at(S, 'C3', 0), 'tick', 3); ev(at(S, 'C3', 1), 'sting'); } };
YA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'whoosh'); ev(at(S, 'L2', 0), 'wind', 3); ev(at(S, 'L2', 3), 'creak'); ev(at(S, 'L3', 0), 'step', 3); };
YB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L4', 0), 'type', 2); ev(at(S, 'L5', 0), 'tick', 2); ev(at(S, 'L5', 1), 'heart'); ev(at(S, 'L6', 3), 'stamp'); };
YC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 0), 'tick', 3); ev(at(S, 'L8', 0), 'snap'); };
YD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L9', 0), 'tick', 2); ev(at(S, 'L10', 0), 'step', 4); ev(at(S, 'L10', 2), 'type', 1); ev(at(S, 'L11', 0), 'tick', 2); };
YE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'tick', 2); ev(at(S, 'L13', 0), 'whoosh'); ev(at(S, 'L14', 0), 'step', 3); ev(at(S, 'L15', 2), 'sting'); ev(at(S, 'L16', 0), 'step', 4); };
YF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0), 'wind', 3); ev(at(S, 'L18', 0), 'flash'); ev(at(S, 'L19', 0), 'type', 2); };
YG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 1), 'stamp'); ev(at(S, 'L20', 3), 'stamp'); ev(at(S, 'L21', 1), 'snap'); ev(at(S, 'L22', 0), 'type', 2); ev(at(S, 'L23', 2), 'shine'); };
YH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'door'); ev(at(S, 'L25', 0), 'tick', 2); ev(at(S, 'L26', 0), 'sting'); };
YI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L27', 0), 'type', 2); ev(at(S, 'L28', 3), 'stamp'); ev(at(S, 'L30', 0), 'slam'); ev(at(S, 'L30', 1), 'stamp'); };
YJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L31', 0), 'wind', 3); ev(at(S, 'L32', 2), 'snap'); ev(at(S, 'L33', 2), 'snap'); ev(at(S, 'L34', 3), 'clang'); ev(at(S, 'L35', 0), 'whoosh'); };
YK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L36', 0), 'door'); ev(at(S, 'L37', 1), 'tick', 3); ev(at(S, 'L38', 0), 'tick', 2); ev(at(S, 'L39', 1), 'heart'); };
YL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L40', 2), 'sting'); ev(at(S, 'L41', 0), 'crackle', 2); ev(at(S, 'L42', 0), 'tick', 2); ev(at(S, 'L43', 0), 'gavel'); };
YM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L44', 0), 'tick', 2); ev(at(S, 'L46', 0), 'toll'); ev(at(S, 'L47', 1), 'toll'); };
YN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L48', 0), 'wind', 3); ev(at(S, 'L49', 3), 'tick', 2); };
YO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L50', 0), 'gavel'); ev(at(S, 'L51', 0), 'type', 2); ev(at(S, 'L52', 0), 'toll'); };
YP.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L53', 0), 'tick', 3); ev(at(S, 'L54', 0), 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'tick', 2); ev(at(S, 'S1', 3), 'heart'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'T2', 2), 'sting'); ev(at(S, 'T3', 0), 'type', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'tick', 3); };
YM.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L45', 0) - 0.6, at(S, 'L47', 0) - 0.4]; };
YP.bgmTrack = (S, tr) => { tr.fin = 3; };
function TITLE_DECO(c, t) { reelDeck(c, t, 290, 206, 0.6, {}); }
limitSE([YZ, YA, YB, YC, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, YN, YO, YP, SS1, SST, SS2], { heart: [YB, YK, SS1], sting: [YZ, YE, YH, YL] });
