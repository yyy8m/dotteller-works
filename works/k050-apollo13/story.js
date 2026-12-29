/* ================= 記録 #050 アポロ13号: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['アポロ13号', '月への途中、酸素タンクが爆発'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 1.2, items: ['L4', 1.0, 'L5'], tr: 'blinds', td: 1.0 },
  { sc: AC, pre: 1.2, items: ['L6'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 1.2, items: ['L7', 1.0, 'L8'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 1.2, items: ['L9', 1.0, 'L10', 1.2, 'L11'], tr: 'dither', td: 1.0 },
  { sc: AF, pre: 1.2, items: ['L12', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 1.4, items: ['L14', 1.2, 'L15', 1.2, 'L16', 1.4, 'L17', 1.4, 'L18'], tr: 'white', td: 0.8 }, // midpoint turn: into the lifeboat
  { sc: AH, pre: 1.2, items: ['L19', 1.0, 'L20', 1.0, 'L21', 1.0, 'L22'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.2, items: ['L23'], tr: 'dither', td: 1.0 },
  { sc: AJ, pre: 1.2, items: ['L24', 1.0, 'L25', 1.0, 'L26'], tr: 'blinds', td: 1.0 },
  { sc: AK, pre: 1.2, items: ['L27', 1.0, 'L28'], tr: 'dither', td: 1.0 },
  { sc: AL, pre: 1.2, items: ['L29', 1.0, 'L30', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: AM, pre: 1.2, items: ['L32', 1.0, 'L33', 1.0, 'L34', 1.2, 'L35'], tr: 'dither', td: 1.0 },
  { sc: AN, pre: 1.6, items: ['L36', 2.6, 'L37', 1.0, 'L38'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: AO, pre: 1.2, items: ['L39', 1.0, 'L40', 1.0, 'L41', 1.0, 'L42', 1.0, 'L43'], tr: 'dither', td: 1.0 },
  { sc: AP, pre: 1.4, items: ['L44', 1.0, 'L45', 1.2, 'L46', 1.8, 'L47'], tr: 'dither', td: 1.0 },
  { sc: AQ, pre: 1.4, items: ['L48', 1.0, 'L49', 1.4, 'L50'], tr: 'iris', td: 1.4 },
];
// Short: S1 the blast → no power in the CM, move to the LM (L15, L16) → T2 the lifeboat → CO2, square vs round (L25, L26) → the cold (L30) → T3 the broken gauge → S2 loops back to "Houston"
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AG, pre: 0.1, items: ['L15', 0.2, 'L16'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: AJ, pre: 0.1, items: ['L25', 0.2, 'L26'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L30'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'C0', 2), 'thud'); if (S.t1 < 1e8) { ev(S.t1 + 0.2, 'tick', 2); } if (S.t2 < 1e8) { ev(S.t2 + 0.2, 'crackle', 2); ev(at(S, 'C2', 2), 'heart'); } if (S.t3 < 1e8) ev(at(S, 'C3', 1), 'sting'); };
AA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 2), 'thud'); ev(at(S, 'L1', 2) + 0.4, 'wind', 4); ev(at(S, 'L2', 3), 'shine'); ev(at(S, 'L3', 0), 'stamp'); };
AB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L4', 2), 'tick', 2); ev(at(S, 'L5', 1), 'whoosh'); };
AC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 1), 'snap'); ev(at(S, 'L6', 3), 'snap'); ev(at(S, 'L6', 5), 'snap'); };
AD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 1), 'wind', 3); ev(at(S, 'L7', 3), 'clang'); ev(at(S, 'L8', 2), 'whoosh'); };
AE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L9', 2), 'tick', 4); ev(at(S, 'L10', 1), 'creak'); ev(at(S, 'L11', 1), 'crackle'); ev(at(S, 'L11', 2), 'thud'); };
AF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'tick', 3); ev(at(S, 'L12', 3), 'heart'); ev(at(S, 'L13', 0), 'whoosh'); };
AG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 0), 'toll'); ev(at(S, 'L15', 4), 'tick', 3); ev(at(S, 'L16', 2), 'stamp'); ev(at(S, 'L17', 1), 'door'); ev(at(S, 'L18', 1), 'shine'); };
AH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L19', 1), 'whoosh'); ev(at(S, 'L20', 2), 'stamp'); ev(at(S, 'L21', 1), 'wind', 3); ev(at(S, 'L22', 1), 'wind', 3); };
AI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L23', 0), 'wind', 4); ev(at(S, 'L23', 3), 'shine'); };
AJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 2), 'tick', 2); ev(at(S, 'L25', 2), 'heart'); ev(at(S, 'L26', 2), 'clang'); };
AK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L27', 0), 'type', 3); ev(at(S, 'L27', 3), 'tick', 3); ev(at(S, 'L28', 0), 'stamp'); };
AL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 4), 'snap'); ev(at(S, 'L30', 0), 'wind', 4); ev(at(S, 'L31', 0), 'type', 3); };
AM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 2), 'snap'); ev(at(S, 'L33', 0), 'sting'); ev(at(S, 'L34', 0), 'snap'); ev(at(S, 'L35', 0), 'splash'); ev(at(S, 'L35', 2), 'shine'); };
AN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L36', 0), 'heart'); ev(at(S, 'L37', 2), 'tick', 2); ev(at(S, 'L38', 3), 'stamp'); };
AO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L39', 2), 'clang'); ev(at(S, 'L40', 2), 'crackle', 2); ev(at(S, 'L41', 2), 'snap'); ev(at(S, 'L42', 0), 'tick', 4); ev(at(S, 'L43', 2), 'sting'); };
AP.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L44', 0), 'tick', 2); ev(at(S, 'L45', 1), 'snap'); ev(at(S, 'L46', 2), 'thud'); ev(at(S, 'L47', 0), 'heart'); ev(at(S, 'L47', 1), 'toll'); };
AQ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L48', 3), 'shine'); ev(at(S, 'L49', 0), 'stamp'); ev(at(S, 'L50', 0), 'wind', 3); ev(at(S, 'L50', 2), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 1), 'thud'); ev(at(S, 'S1', 2), 'heart'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'tick', 2); ev(at(S, 'T3', 1), 'toll'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 2); ev(at(S, 'S2', 1), 'thud'); };
function TITLE_DECO(c, t) { apollo(c, t, 280, 216, 0.4, {}); }
limitSE([AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, SS1, SST, SS2], { heart: [AZ, AF, AJ, AN, AP], sting: [AZ, AM, AO] });
