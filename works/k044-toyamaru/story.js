/* ================= 記録 #044 洞爺丸事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { oshima: { name: '渡島丸（無線）', bg: BG_RADIO }, crew: { name: '船内の放送', bg: BG_NAVY }, radio: { name: '洞爺丸（無線）', bg: BG_RADIO } };
const HOOK = ['洞爺丸事故', '晴れ間を信じて、出航した'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L3', 1.0, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.3, items: ['L5', 1.0, 'L6', 1.0, 'L7', 0.6, 'OS1', 1.0, 'L8'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.3, items: ['L9', 1.0, 'L10', 1.0, 'L11', 1.2, 'L12', 1.2, 'L13'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.3, items: ['L14', 1.0, 'L15', 1.0, 'L16', 1.0, 'L17'], tr: 'blinds', td: 1.0 },
  { sc: NF, pre: 1.3, items: ['L18', 1.0, 'L19', 1.0, 'L20'], tr: 'dither', td: 1.0 },
  { sc: NG, pre: 1.3, items: ['L21', 1.0, 'L22', 1.6, 'L23'], tr: 'dither', td: 1.2 }, // midpoint turn: the pause before "the observatory had not caught it"
  { sc: NH, pre: 1.3, items: ['L24', 1.0, 'L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28'], tr: 'dither', td: 1.0 },
  { sc: NI, pre: 1.3, items: ['L29', 0.6, 'AN1', 1.0, 'L30', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: NJ, pre: 1.3, items: ['L32', 1.0, 'L33', 1.0, 'L34', 1.0, 'L35', 0.6, 'RD1', 1.0, 'L36', 0.6, 'RD2', 1.2, 'L37'], tr: 'dither', td: 1.2 },
  { sc: NL, pre: 1.6, items: ['L38', 1.2, 'L39', 1.0, 'L40', 2.4, 'L41'], tr: 'fromBlack', td: 1.2 },
  { sc: NM, pre: 1.6, items: ['L42', 1.2, 'L43', 1.0, 'L44'], tr: 'dither', td: 1.2 },
  { sc: NN, pre: 1.4, items: ['L45', 2.2, 'L46', 1.0, 'L47', 1.0, 'L48'], tr: 'dither', td: 1.2 }, // the pause before the truth about the clear sky
  { sc: NK, pre: 1.3, items: ['L49', 1.0, 'L50', 1.0, 'L51', 1.0, 'L52', 1.6, 'L53'], tr: 'iris', td: 1.4 },
];
// Short: S1 the capsized ferry → the clear sky → departure → mid-hook T2 the storm outside → T3 45° → S2 "the sky was clear… everyone thought" loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NE, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L18'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2', 0.2, 'T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): the short plus the two-minute blackout and the dragging anchor
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: ND, pre: 0.1, items: ['L11', 0.2, 'L12'], tr: 'dither', td: 0.3 },
  { sc: NE, pre: 0.1, items: ['L14', 'L17'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L18'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NH, pre: 0.1, items: ['L24'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 4); ev(0.3, 'rain', 3); ev(at(S, 'C0', 5), 'creak'); if (S.t1 < 1e8) { ev(S.t1 + 0.4, 'heart'); ev(at(S, 'C1', 3), 'sting'); } if (S.t2 < 1e8) ev(S.t2 + 0.3, 'shine'); if (S.t3 < 1e8) { ev(at(S, 'C3', 1), 'thud'); ev(at(S, 'C3', 3), 'wind', 2); } };
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 1), 'whoosh'); ev(at(S, 'L1', 3), 'tick'); ev(at(S, 'L2', 1), 'stamp'); ev(at(S, 'L2', 3), 'clang'); };
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 1), 'wind', 3); ev(at(S, 'L3', 4), 'whoosh'); ev(at(S, 'L4', 1), 'tick'); ev(at(S, 'L4', 4), 'stamp'); };
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 1), 'tick'); ev(at(S, 'L5', 2), 'tick'); ev(at(S, 'L6', 0), 'thump'); ev(at(S, 'L7', 1), 'type', 4); ev(at(S, 'OS1', 0) - 0.2, 'crackle', 2); ev(at(S, 'L8', 3), 'whoosh'); };
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L9', 0), 'step', 6); ev(at(S, 'L10', 0), 'clang'); ev(at(S, 'L10', 6), 'creak'); ev(at(S, 'L11', 1), 'snap'); ev(at(S, 'L11', 4), 'slam'); ev(at(S, 'L12', 1), 'stamp'); ev(at(S, 'L13', 0) + 0.2, 'heart'); };
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 1), 'rain', 3); ev(at(S, 'L14', 4), 'shine'); ev(at(S, 'L15', 1), 'tick'); ev(at(S, 'L15', 2), 'tick'); ev(at(S, 'L15', 3), 'tick'); ev(at(S, 'L16', 4), 'thump'); ev(at(S, 'L17', 0), 'type', 4); };
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'toll'); ev(at(S, 'L19', 1), 'wind', 4); ev(at(S, 'L20', 1), 'splash'); ev(at(S, 'L20', 3), 'clang'); };
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 1), 'type', 5); ev(at(S, 'L22', 2), 'heart'); ev(at(S, 'L23', 0), 'sting'); ev(at(S, 'L23', 5), 'thunder'); };
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'wind', 5); ev(at(S, 'L24', 5), 'creak'); ev(at(S, 'L25', 2), 'splash'); ev(at(S, 'L26', 2), 'drip'); ev(at(S, 'L27', 1), 'snap'); ev(at(S, 'L28', 1), 'thud'); ev(at(S, 'L28', 3), 'thud'); };
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 3), 'wind', 3); ev(at(S, 'AN1', 0) - 0.2, 'crackle', 2); ev(at(S, 'L30', 0), 'toll'); ev(at(S, 'L31', 4), 'shine'); };
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 4), 'thud'); ev(at(S, 'L32', 4) + 0.5, 'thud'); ev(at(S, 'L32', 4) + 1.0, 'thud'); ev(at(S, 'L32', 6), 'creak'); ev(at(S, 'L34', 2), 'splash'); ev(at(S, 'L35', 2), 'type', 6); ev(at(S, 'RD1', 0) - 0.2, 'crackle', 3); ev(at(S, 'RD2', 0) - 0.2, 'crackle', 2); ev(at(S, 'L37', 2), 'heart'); };
NL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 3), 'snap'); ev(at(S, 'L39', 0), 'splash'); ev(at(S, 'L39', 3), 'hit'); ev(at(S, 'L40', 1), 'crackle', 2); ev(at(S, 'L41', 3), 'splash'); };
NM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L42', 0), 'tick'); ev(at(S, 'L42', 2), 'toll'); ev(at(S, 'L43', 0), 'wind', 3); ev(at(S, 'L44', 3), 'toll'); };
NN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L45', 0), 'wind', 2); ev(at(S, 'L46', 1), 'sting'); ev(at(S, 'L47', 1), 'stamp'); ev(at(S, 'L47', 2), 'stamp'); ev(at(S, 'L48', 2), 'whoosh'); ev(at(S, 'L48', 6), 'wind', 3); };
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L49', 0), 'gavel'); ev(at(S, 'L50', 5), 'type'); ev(at(S, 'L51', 2), 'slam'); ev(at(S, 'L52', 3), 'whoosh'); ev(at(S, 'L53', 4), 'wind', 4); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 3), 'creak'); ev(at(S, 'S1', 3) + 0.4, 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'T3', 3), 'creak'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.4, 'shine'); ev(at(S, 'S2', 4), 'heart'); };
function TITLE_DECO(c, t) { ferry(c, 160 + Math.sin(t) * 4, 222, 0.3, { lights: true }); }
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NL, NM, NN, NK, SS1, SST, SS2], { heart: [NZ, ND, NG, NJ, SS2], sting: [NZ, NG, NN, SS1] });
