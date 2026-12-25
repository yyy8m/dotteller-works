/* ================= 記録 #046 全日空機雫石衝突事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { radio: { name: '教官機（無線）', bg: BG_RADIO } };
const HOOK = ['雫石衝突事故', '地図に、旅客機の通り道はなかった'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L4', 1.0, 'L5', 1.0, 'L6', 1.0, 'L7'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.3, items: ['L8', 1.0, 'L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.3, items: ['L12', 1.0, 'L13', 1.0, 'L14', 1.0, 'L15', 1.0, 'L16'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.0, items: ['L17', 1.8, 'L18', 1.0, 'L19', 1.0, 'L20', 0.6, 'RD1'], tr: 'white', td: 0.8 }, // midpoint turn: the pause before 'there was no voice recorder'
  { sc: NF, pre: 1.6, items: ['L21', 1.2, 'L22', 1.4, 'L23'], tr: 'fromBlack', td: 1.2 },
  { sc: NG, pre: 1.3, items: ['L24', 1.0, 'L25', 1.0, 'L26', 1.0, 'L27'], tr: 'dither', td: 1.0 },
  { sc: NH, pre: 1.3, items: ['L28', 1.0, 'L29', 1.0, 'L30', 1.0, 'L31'], tr: 'blinds', td: 1.0 },
  { sc: NI, pre: 1.4, items: ['L32', 2.2, 'L33', 1.0, 'L34', 1.0, 'L35', 1.0, 'L36', 1.4, 'L37'], tr: 'dither', td: 1.2 }, // the pause before the truth
  { sc: NJ, pre: 1.3, items: ['L38', 1.0, 'L39', 1.0, 'L40', 1.0, 'L41', 1.2, 'L42'], tr: 'dither', td: 1.2 },
  { sc: NK, pre: 1.3, items: ['L43', 1.2, 'L44', 1.6, 'L45'], tr: 'iris', td: 1.4 },
];
// Short: S1 the collision at 8,500 m → the trainee's escape → T2 'Morioka' and the map without the route → the decision chain → T3 162 died, the trainee survived → S2 loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: ND, pre: 0.1, items: ['L16'], tr: 'dither', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L11'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NI, pre: 0.1, items: ['L34'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: ND, pre: 0.1, items: ['L16'], tr: 'dither', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L11'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NI, pre: 0.1, items: ['L34'], tr: 'dither', td: 0.3 },
  { sc: NI, pre: 0.1, items: ['L37'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'C0', 3), 'hit'); if (S.t1 < 1e8) { ev(S.t1 + 0.4, 'whoosh'); ev(at(S, 'C1', 1), 'heart'); } if (S.t2 < 1e8) ev(S.t2 + 0.2, 'wind', 2); if (S.t3 < 1e8) { ev(S.t3 + 0.1, 'toll'); ev(at(S, 'C3', 3), 'sting'); } };
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'whoosh'); ev(at(S, 'L2', 0), 'type', 3); ev(at(S, 'L3', 1), 'stamp'); };
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L4', 0), 'whoosh'); ev(at(S, 'L4', 2), 'tick'); ev(at(S, 'L6', 0), 'step', 4); ev(at(S, 'L7', 0), 'whoosh'); };
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 1), 'whoosh'); ev(at(S, 'L9', 3), 'stamp'); ev(at(S, 'L10', 0), 'clang'); ev(at(S, 'L11', 2), 'sting'); };
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'wind', 2); ev(at(S, 'L13', 0), 'tick'); ev(at(S, 'L14', 1), 'heart'); ev(at(S, 'L15', 0), 'snap'); ev(at(S, 'L16', 1), 'heart'); };
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0) + 1.6, 'hit'); ev(at(S, 'L18', 0), 'wind', 2); ev(at(S, 'L19', 0), 'tick', 3); ev(at(S, 'L20', 0), 'crackle', 2); ev(at(S, 'RD1', 0) - 0.2, 'crackle', 2); };
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 0), 'whoosh'); ev(at(S, 'L22', 0), 'thunder'); ev(at(S, 'L23', 0), 'toll'); };
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'whoosh'); ev(at(S, 'L25', 1), 'snap'); ev(at(S, 'L26', 0), 'crackle', 2); ev(at(S, 'L27', 2), 'thud'); };
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L28', 0), 'type', 3); ev(at(S, 'L30', 0), 'stamp'); ev(at(S, 'L31', 0), 'gavel'); };
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 0), 'wind', 2); ev(at(S, 'L34', 2), 'stamp'); ev(at(S, 'L34', 3), 'stamp'); ev(at(S, 'L36', 0), 'gavel'); ev(at(S, 'L37', 0), 'sting'); };
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L39', 0), 'stamp'); ev(at(S, 'L40', 0), 'stamp'); ev(at(S, 'L41', 1), 'shine'); };
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L44', 0), 'wind', 3); ev(at(S, 'L45', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'hit'); ev(at(S, 'S1', 2), 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'stamp'); ev(at(S, 'T3', 0), 'toll'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 2); };
function TITLE_DECO(c, t) { b727(c, 160 + 96 + Math.sin(t) * 3, 226, 0.6, { trail: true }); }
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, SS1, SST, SS2], { heart: [NZ, ND], sting: [NZ, NC, NI, SS1] });
