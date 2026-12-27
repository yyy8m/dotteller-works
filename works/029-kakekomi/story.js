/* ================= 文庫 #029 駈込み訴え: story plan ================= */
const EXPR = {};
const HOOK = ['駈込み訴え', '愛するあの人を、売りに来た'];
const PLAN_FULL = [
  { sc: JZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2', 1.2, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: JA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: JB, pre: 1.0, items: ['L2', 0.8, 'L3'], tr: 'dither', td: 1.0 },
  { sc: JC, pre: 1.0, items: ['L4', 0.8, 'L5', 0.8, 'L6', 1.0, 'L7'], tr: 'dither', td: 1.0 },
  { sc: JD, pre: 1.0, items: ['L8', 0.6, 'L9', 0.8, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: JE, pre: 1.0, items: ['L11', 0.8, 'L12', 0.8, 'L13', 0.8, 'L14', 1.0, 'L15'], tr: 'dither', td: 1.0 },
  { sc: JF, pre: 1.0, items: ['L16', 0.8, 'L17', 0.8, 'L18', 0.6, 'L19', 0.8, 'L20', 0.8, 'L21', 1.0, 'L22'], tr: 'dither', td: 1.0 },
  { sc: JG, pre: 1.0, items: ['L23', 0.8, 'L24', 1.0, 'L25'], tr: 'white', td: 1.0 },
  { sc: JH, pre: 1.0, items: ['L26', 0.8, 'L27', 1.0, 'L28'], tr: 'dither', td: 1.0 },
  { sc: JI, pre: 1.4, items: ['L29', 0.8, 'L30', 1.0, 'L31', 0.6, 'L32', 1.0, 'L33', 0.8, 'L34', 1.2, 'L35', 0.8, 'L36', 0.8, 'L37', 1.2, 'L38', 0.8, 'L39'], tr: 'iris', td: 1.2 }, // midpoint turn: the feet are washed
  { sc: JJ, pre: 1.0, items: ['L40', 1.0, 'L41', 0.8, 'L42'], tr: 'dither', td: 1.0 },
  { sc: JK, pre: 1.2, items: ['L43', 0.8, 'L44', 1.0, 'L45', 1.0, 'L46'], tr: 'dither', td: 1.2 },
  { sc: JL, pre: 1.4, items: ['L47', 2.4, 'L48'], tr: 'fromBlack', td: 1.4 }, // the pause before the name
  { sc: JM, pre: 1.4, items: ['L49', 1.2, 'L50'], tr: 'iris', td: 1.4 },
];
// Short: S1 (the man runs in) → C1 (he is cruel) → L9 (your loneliness) → T2 (loved him more than anyone) → L32 (forgive me) → T3 (heart changed) → L37 → S2 loops before the name
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: JZ, pre: 0.1, items: ['C1'], tr: 'dither', td: 0.3 },
  { sc: JD, pre: 0.1, items: ['L9', 0.2, 'L10'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: JI, pre: 0.1, items: ['L32'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: JI, pre: 0.1, items: ['L37', 0.2, 'L39'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
JZ.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'step', 6); ev(S.t1, 'slam'); ev(at(S, 'C1', 1), 'heart'); if (S.t3 < 1e8) ev(at(S, 'C3', 1), 'sting'); };
JA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
JB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L3', 0), 'step', 4); };
JC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L4', 0), 'drop'); ev(at(S, 'L5', 0), 'tick'); ev(at(S, 'L7', 0), 'shine'); };
JD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 0), 'wind', 3); ev(at(S, 'L10', 0), 'heart'); };
JE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L12', 0), 'wind', 2); ev(at(S, 'L14', 1), 'step', 4); ev(at(S, 'L15', 0), 'thud'); };
JF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L16', 0), 'door'); ev(at(S, 'L17', 0), 'drip'); ev(at(S, 'L18', 0), 'slam'); ev(at(S, 'L21', 0), 'heart'); ev(at(S, 'L22', 0), 'sting'); };
JG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L23', 1), 'step', 5); ev(at(S, 'L24', 0), 'whoosh'); ev(at(S, 'L25', 0), 'snap'); };
JH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L26', 1), 'clang'); ev(at(S, 'L26', 1) + 0.3, 'drop'); ev(at(S, 'L27', 1), 'stamp'); ev(at(S, 'L28', 0), 'heart'); };
JI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L30', 1), 'splash'); ev(at(S, 'L31', 0), 'breath'); ev(at(S, 'L33', 0), 'drip'); ev(at(S, 'L34', 0), 'shine'); ev(at(S, 'L37', 0), 'toll'); ev(at(S, 'L39', 0), 'sting'); };
JJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L40', 0), 'toll'); ev(at(S, 'L41', 2), 'thud'); ev(at(S, 'L42', 2), 'step', 8); };
JK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L43', 0), 'wind', 3); ev(at(S, 'L44', 0), 'tick', 3); ev(at(S, 'L45', 0), 'drop'); ev(at(S, 'L46', 0), 'heart'); };
JL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L47', 0), 'heart'); ev(at(S, 'L48', 2), 'toll'); };
JM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L49', 0), 'shine'); ev(at(S, 'L50', 0), 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'step', 5); ev(at(S, 'S1', 2), 'slam'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'shine'); ev(at(S, 'T3', 0), 'drip'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'drop'); ev(0.5, 'heart'); };
function TITLE_DECO(c, t) { coins(c, 276, 220, 8, t, { spread: 30 }); }
limitSE([JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JK, JL, JM, SS1, SST, SS2], { heart: [JZ, JF, JL], sting: [JZ, JF, JI] });
