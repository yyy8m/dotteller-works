/* ================= 歴史 #007 赤穂事件: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）
[['O2', 'serious'], ['O3', 'grin'], ['L5', 'serious'], ['L8', 'grin'], ['L9', 'serious'], ['L12', 'serious'], ['L14b', 'surp'], ['L22', 'serious'], ['L23', 'serious'], ['L30', 'serious'], ['L32', 'surp'], ['L33', 'serious'], ['L35', 'grin'], ['L36', 'surp'], ['L41', 'grin'], ['L43', 'grin']].forEach(([id, e]) => EXPR[id] = e);
const SPEAKERS_EXTRA = {};
const HOOK = ['赤穂事件', '本当の「忠臣蔵」は'];
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: AZ, pre: 0.5, items: ['O1', 0.8, 'O2', 0.8, 'O3'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.2, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 1.0, items: ['L4', 1.0, 'L5', 1.0, 'L6', 1.0, 'L7', 1.2, 'L8'], tr: 'blinds', td: 1.0 },
  { sc: AC, pre: 1.0, items: ['L9', 1.0, 'L10', 1.0, 'L11', 1.2, 'L12', 1.2, 'L13'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: AD, pre: 0.4, items: ['L14', 1.0, 'L14b', 1.0, 'L15', 1.0, 'L16', 1.0, 'L17'], tr: 'fromBlack', td: 0.25 },
  { sc: AE, pre: 1.0, items: ['L18', 1.0, 'L19', 1.0, 'L20', 1.0, 'L21'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // midpoint
  { sc: AF, pre: 0.4, items: ['L22', 1.2, 'L23', 1.0, 'L24', 1.0, 'L25', 1.0, 'L25b'], tr: 'fromBlack', td: 0.25 },
  { sc: AG, pre: 1.0, items: ['L26', 1.0, 'L27', 1.0, 'L28'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 0.8, items: ['L29', 1.0, 'L30', 1.0, 'L31', 1.0, 'L32'], tr: 'blinds', td: 1.0 },
  { sc: AI, pre: 2.4, items: ['L33'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: AJ, pre: 1.4, items: ['L34', 1.0, 'L35', 1.0, 'L36'], tr: 'dither', td: 1.0 },
  { sc: AK, pre: 1.0, items: ['L37', 1.0, 'L38', 1.0, 'L39'], tr: 'dither', td: 1.0 },
  { sc: AL, pre: 1.2, items: ['L40', 1.0, 'L41', 1.0, 'L42', 1.2, 'L43'], tr: 'iris', td: 1.4 },
];
// Short: the raid → the hope ends (T2) → the meeting → the gates → T3 not revenge → S2 "where it began" loops into S1
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: AF, pre: 0.1, items: ['L23', 0.2, 'L24'], tr: 'dither', td: 0.25 },
  { sc: AG, pre: 0.1, items: ['L27', 0.2, 'L28'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.25 },
  { sc: AJ, pre: 0.1, items: ['L35'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.3, 'wind', 5); steps(ev, 0.6, 10, 0.35); ev(4.4, 'creak'); ev(5.4, 'toll'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.3, 'creak'); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 5); steps(ev, 0.6, 14, 0.25); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 6); ev(4.0, 'shine'); };
AZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 2), 'toll'); steps(ev, at(S, 'O1', 2), 6, 0.3); ev(at(S, 'O1', 4), 'slam'); ev(at(S, 'O2', 1), 'clang'); ev(at(S, 'O2', 2), 'stamp'); ev(at(S, 'O2', 4), 'heart'); ev(at(S, 'O3', 0), 'whoosh'); ev(at(S, 'O3', 3), 'sting'); };
AA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 2), 'toll'); steps(ev, at(S, 'L1', 3), 8, 0.4); ev(at(S, 'L2', 3), 'whoosh'); ev(at(S, 'L3', 4), 'whoosh'); };
AB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L4', 4), 'stamp'); steps(ev, at(S, 'L5', 3), 5, 0.3); ev(at(S, 'L5', 5), 'whoosh'); ev(at(S, 'L6', 2), 'clang'); ev(at(S, 'L6', 6), 'whoosh'); ev(at(S, 'L7', 2), 'thud'); ev(at(S, 'L8', 2), 'heart'); ev(at(S, 'L8', 6), 'type', 2); };
AC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L9', 3), 'stamp'); ev(at(S, 'L10', 1), 'drip'); ev(at(S, 'L11', 1), 'thump'); ev(at(S, 'L12', 0), 'wind', 4); ev(at(S, 'L12', 5), 'toll'); ev(at(S, 'L13', 1), 'stamp'); };
AD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 0), 'whoosh'); steps(ev, at(S, 'L14', 2), 8, 0.25); ev(at(S, 'L14b', 2), 'heart'); ev(at(S, 'L15', 3), 'shine'); ev(at(S, 'L16', 1), 'thump'); ev(at(S, 'L17', 1), 'stamp'); };
AE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L18', 1), 'toll'); steps(ev, at(S, 'L18', 1), 6, 0.4); ev(at(S, 'L19', 2), 'thump'); ev(at(S, 'L20', 3), 'door'); ev(at(S, 'L21', 2), 'stamp'); steps(ev, at(S, 'L21', 5), 5, 0.45); };
AF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L22', 1), 'toll'); ev(at(S, 'L23', 3), 'stamp'); ev(at(S, 'L24', 4), 'slam'); ev(at(S, 'L25', 3), 'drop'); ev(at(S, 'L25', 6), 'type', 2); ev(at(S, 'L25b', 3), 'drip'); };
AG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L26', 1), 'stamp'); ev(at(S, 'L27', 1), 'drop'); ev(at(S, 'L27', 3), 'toll'); steps(ev, at(S, 'L28', 1), 8, 0.3); ev(at(S, 'L28', 3), 'creak'); for (let k = 0; k < 3; k++) ev(at(S, 'L28', 4) + k * 0.5, 'thump'); ev(at(S, 'L28', 5), 'slam'); };
AH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L29', 1), 'excl'); for (let k = 0; k < 4; k++) ev(at(S, 'L29', 3) + k * 0.35, 'hit'); ev(at(S, 'L30', 1), 'breath'); ev(at(S, 'L30', 4), 'door'); ev(at(S, 'L30', 5), 'stab'); ev(at(S, 'L31', 3), 'toll'); ev(at(S, 'L32', 1), 'wind', 3); ev(at(S, 'L32', 6), 'sting'); };
AI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L33', 0), 'wind', 2); ev(at(S, 'L33', 3), 'heart'); };
AJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L34', 2), 'type', 2); ev(at(S, 'L34', 4), 'stamp'); ev(at(S, 'L35', 3), 'gavel'); ev(at(S, 'L36', 4), 'sting'); };
AK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L37', 0), 'toll'); ev(at(S, 'L38', 3), 'drip'); ev(at(S, 'L39', 1), 'whoosh'); ev(at(S, 'L39', 4), 'stamp'); };
AL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L40', 1), 'shine'); ev(at(S, 'L41', 2), 'stamp'); ev(at(S, 'L42', 2), 'shine'); ev(at(S, 'L43', 0), 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, 0.1, 8, 0.3); ev(at(S, 'S1', 2), 'slam'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'stamp'); ev(at(S, 'T2', 3), 'sting'); ev(at(S, 'T3', 2), 'gavel'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'whoosh'); ev(at(S, 'S2', 4), 'heart'); };
const ALL = [CA, AZ, AA, AB, AC, CB, AD, AE, CC, AF, AG, AH, AI, AJ, AK, AL, SS1, SST, SS2, CS];
ALL.forEach(sc => sc.wideDY = 30);
limitSE(ALL.filter(sc => sc !== CS), { heart: [AZ, AB, AI], sting: [AZ, AH, SST] }, { heart: 'thump', sting: 'toll' });
