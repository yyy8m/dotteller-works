/* ================= 記録 #045 三河島事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { phone: { name: '三河島の信号扱所（電話）', bg: BG_BOX } };
const HOOK = ['三河島事故', '6分間、上りの線路は止まらなかった'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L3', 1.0, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.3, items: ['L5', 1.0, 'L6', 1.0, 'L7', 1.0, 'L8'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.3, items: ['L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.3, items: ['L12', 1.0, 'L13', 1.0, 'L14', 1.0, 'L15', 1.0, 'L16'], tr: 'dither', td: 1.0 },
  { sc: NF, pre: 1.3, items: ['L17', 1.0, 'L18', 1.0, 'L19'], tr: 'dither', td: 1.0 },
  { sc: NG, pre: 1.3, items: ['L20', 1.6, 'L21', 1.0, 'L22', 1.0, 'L23', 1.0, 'L24'], tr: 'blinds', td: 1.2 }, // midpoint turn: the pause before "the up line was not yet confirmed"
  { sc: NH, pre: 1.3, items: ['L25', 1.6, 'L26'], tr: 'dither', td: 1.0 },
  { sc: NI, pre: 1.3, items: ['L27', 1.0, 'L28', 0.6, 'PH1', 1.0, 'L29'], tr: 'dither', td: 1.0 },
  { sc: NJ, pre: 1.3, items: ['L30', 1.0, 'L31', 1.2, 'L32', 1.6, 'L33', 1.0, 'L34'], tr: 'dither', td: 1.2 },
  { sc: NL, pre: 1.6, items: ['L35', 1.2, 'L36', 1.2, 'L37'], tr: 'fromBlack', td: 1.2 },
  { sc: NM, pre: 1.4, items: ['L38', 2.2, 'L39', 1.0, 'L40', 1.0, 'L41'], tr: 'dither', td: 1.2 }, // the pause before the cause
  { sc: NN, pre: 1.3, items: ['L42', 1.2, 'L43', 1.0, 'L44'], tr: 'dither', td: 1.2 },
  { sc: NK, pre: 1.3, items: ['L45', 1.0, 'L46', 1.0, 'L47', 1.6, 'L48'], tr: 'iris', td: 1.4 },
];
// Short: S1 derailed freight, the local hits it, people walk on the rails → T2 the phone came just too late → T3 six minutes, 80 km/h → S2 "no moonlight… people were walking" loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L8'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L17'], tr: 'dither', td: 0.3 },
  { sc: NG, pre: 0.1, items: ['L21'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NH, pre: 0.1, items: ['L26'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): the short plus the red signal and the conductor's unanswered phone
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L8'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L17', 'L18'], tr: 'dither', td: 0.3 },
  { sc: NG, pre: 0.1, items: ['L21'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NH, pre: 0.1, items: ['L26'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'C0', 3), 'snap'); ev(at(S, 'C0', 4), 'thud'); if (S.t1 < 1e8) { ev(S.t1 + 0.6, 'hit'); ev(at(S, 'C1', 2), 'heart'); ev(at(S, 'C1', 3), 'sting'); } if (S.t2 < 1e8) ev(S.t2 + 0.2, 'tick', 4); if (S.t3 < 1e8) { ev(S.t3 + 0.1, 'toll'); ev(at(S, 'C3', 2), 'step', 4); } };
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 1), 'whoosh'); ev(at(S, 'L1', 4), 'stamp'); ev(at(S, 'L2', 2), 'whoosh'); };
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 1), 'type', 3); ev(at(S, 'L3', 3), 'thunder'); ev(at(S, 'L4', 0), 'tick'); };
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 0), 'whoosh'); ev(at(S, 'L5', 2), 'clang'); ev(at(S, 'L7', 0), 'whoosh'); ev(at(S, 'L8', 0), 'stamp'); };
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L9', 1), 'tick'); ev(at(S, 'L10', 1), 'heart'); ev(at(S, 'L10', 2), 'snap'); ev(at(S, 'L11', 1), 'thud'); ev(at(S, 'L11', 2), 'hit'); };
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'whoosh'); ev(at(S, 'L13', 2), 'snap'); ev(at(S, 'L14', 1), 'hit'); ev(at(S, 'L14', 2), 'thud'); ev(at(S, 'L16', 2), 'crackle', 2); };
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0), 'creak'); ev(at(S, 'L17', 2), 'step', 6); ev(at(S, 'L18', 0), 'crackle', 2); ev(at(S, 'L18', 2), 'step', 4); ev(at(S, 'L19', 0), 'drip'); };
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 1), 'clang'); ev(at(S, 'L20', 3), 'type', 3); ev(at(S, 'L21', 0), 'heart'); ev(at(S, 'L22', 2), 'wind', 3); ev(at(S, 'L24', 0), 'step', 5); };
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L25', 0), 'step', 8); ev(at(S, 'L25', 2), 'creak'); ev(at(S, 'L26', 0), 'tick', 6); };
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L27', 0), 'whoosh'); ev(at(S, 'L28', 1), 'type', 4); ev(at(S, 'PH1', 0) - 0.2, 'crackle', 2); ev(at(S, 'L29', 1), 'clang'); ev(at(S, 'L29', 2), 'whoosh'); };
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L30', 0), 'whoosh'); ev(at(S, 'L31', 1), 'heart'); ev(at(S, 'L31', 2), 'snap'); ev(at(S, 'L32', 0) + 0.9, 'hit'); ev(at(S, 'L33', 0), 'thud'); ev(at(S, 'L33', 2), 'thud'); };
NL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L35', 0), 'toll'); ev(at(S, 'L36', 0), 'wind', 2); ev(at(S, 'L37', 0), 'shine'); };
NM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 0), 'wind', 2); ev(at(S, 'L39', 1), 'sting'); ev(at(S, 'L40', 1), 'creak'); ev(at(S, 'L41', 0), 'tick'); };
NN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L42', 0), 'tick', 4); ev(at(S, 'L43', 0), 'gavel'); ev(at(S, 'L44', 3), 'stamp'); };
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L45', 0), 'clang'); ev(at(S, 'L45', 2), 'stamp'); ev(at(S, 'L46', 0), 'crackle'); ev(at(S, 'L47', 0), 'toll'); ev(at(S, 'L48', 3), 'wind', 4); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'hit'); ev(at(S, 'S1', 2), 'step', 4); ev(at(S, 'S1', 2) + 0.4, 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'crackle', 2); ev(at(S, 'T3', 0), 'whoosh'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 2); ev(at(S, 'S2', 1), 'step', 4); };
function TITLE_DECO(c, t) { emu(c, 160 + 76 + Math.sin(t) * 3, 230, { cars: 2, lit: true }); }
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NL, NM, NN, NK, SS1, SST, SS2], { heart: [NZ, ND, NG, NJ], sting: [NZ, NM, SS1] });
