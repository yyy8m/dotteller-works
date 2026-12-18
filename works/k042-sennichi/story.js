/* ================= 記録 #042 千日デパート火災: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['千日デパート火災', '7階に届かなかったもの'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.2, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L4', 1.2, 'L5'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.2, items: ['L6', 1.0, 'L7'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.2, items: ['L8', 1.0, 'L9'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.3, items: ['L10', 1.0, 'L11', 1.0, 'L12', 1.4, 'L13'], tr: 'dither', td: 1.2 },
  { sc: NF, pre: 1.2, items: ['L14', 1.0, 'L15', 1.0, 'L16', 1.0, 'L17'], tr: 'dither', td: 1.0 },
  { sc: NG, pre: 1.2, items: ['L18', 1.2, 'L19'], tr: 'dither', td: 1.0 },
  { sc: NH, pre: 1.3, items: ['L20', 1.0, 'L21', 1.0, 'L22', 1.4, 'L23'], tr: 'dither', td: 1.2 },
  { sc: NI, pre: 1.3, items: ['L24', 1.0, 'L25'], tr: 'blinds', td: 1.0 },
  { sc: NJ, pre: 1.6, items: ['L26', 1.0, 'L27', 1.2, 'L28'], tr: 'fromBlack', td: 1.2 },
  { sc: NK, pre: 2.0, items: ['L29'], tr: 'dither', td: 1.2 },
  { sc: NL, pre: 1.3, items: ['L30', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: NM, pre: 1.3, items: ['L32', 1.0, 'L33'], tr: 'dither', td: 1.0 },
  { sc: NN, pre: 1.4, items: ['L34', 1.2, 'L35', 1.6, 'L36'], tr: 'iris', td: 1.4 },
];
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L6'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L6'], tr: 'dither', td: 0.3 },
  { sc: NE, pre: 0.1, items: ['L13'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: NH, pre: 0.1, items: ['L22'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 2), 'crackle'); ev(at(S, 'S1', 3), 'burn', 3); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'T2', 1), 'tick'); ev(at(S, 'T2', 2), 'whoosh'); ev(at(S, 'T2', 3), 'toll'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'drop'); ev(at(S, 'S2', 2), 'drip'); ev(at(S, 'S2', 3), 'heart'); };
function TITLE_DECO(c, t) { }
[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, NL, NM, NN, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, NL, NM, NN, SS1, SST, SS2], { heart: [NZ, NH, NK, SS2], sting: [NZ, NE] });
