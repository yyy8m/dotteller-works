/* ================= 歴史 #006 長篠の戦い: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）
[['O2', 'serious'], ['O3', 'grin'], ['L7', 'serious'], ['L12', 'surp'], ['L13', 'serious'], ['L19', 'serious'], ['L28', 'serious'], ['L30', 'grin'], ['L31', 'surp'], ['L34', 'grin'], ['L37', 'serious'], ['L42', 'grin']].forEach(([id, e]) => EXPR[id] = e);
const SPEAKERS_EXTRA = {};
const HOOK = ['長篠の戦い', '三段撃ちは本当か'];
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: KZ, pre: 0.5, items: ['O1', 0.8, 'O2', 0.8, 'O3'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KA, pre: 1.2, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: KB, pre: 1.0, items: ['L4', 1.0, 'L5', 1.0, 'L6', 1.0, 'L7'], tr: 'blinds', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: KC0, pre: 0.4, items: ['L8', 1.0, 'L9', 1.0, 'L9b', 1.0, 'L10'], tr: 'fromBlack', td: 0.25 },
  { sc: KD, pre: 1.0, items: ['L11', 1.0, 'L12', 1.6, 'L13', 1.4, 'L14'], tr: 'dither', td: 1.0 },
  { sc: KE, pre: 1.0, items: ['L15', 1.0, 'L16', 1.0, 'L17', 1.0, 'L18'], tr: 'dither', td: 1.0 },
  { sc: KF, pre: 1.0, items: ['L19', 1.0, 'L20'], tr: 'dither', td: 1.0 },
  { sc: KG, pre: 1.0, items: ['L21', 1.0, 'L22', 1.0, 'L23'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // midpoint
  { sc: KH, pre: 0.4, items: ['L24', 1.0, 'L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28', 1.0, 'L29', 1.0, 'L29b'], tr: 'fromBlack', td: 0.25 },
  { sc: KI, pre: 2.2, items: ['L30'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: KJ, pre: 1.4, items: ['L31', 1.0, 'L32', 1.0, 'L33', 1.0, 'L34'], tr: 'dither', td: 1.0 },
  { sc: KK, pre: 1.0, items: ['L35', 1.0, 'L36', 1.0, 'L37', 1.0, 'L37b'], tr: 'dither', td: 1.0 },
  { sc: KL, pre: 1.0, items: ['L38', 1.0, 'L39', 1.0, 'L40', 1.0, 'L41'], tr: 'dither', td: 1.0 },
  { sc: KM, pre: 1.2, items: ['L42'], tr: 'iris', td: 1.4 },
];
// Short: the charge → the fence → T2 the 3,000 guns not in the record → the record → T3 → S2 'why did they lose' loops into S1
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: KH, pre: 0.1, items: ['L25'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: KJ, pre: 0.1, items: ['L31', 0.2, 'L32'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.25 },
  { sc: KJ, pre: 0.1, items: ['L34'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); steps(ev, 0.3, 12, 0.3); ev(3.0, 'gun'); ev(3.4, 'gun'); ev(4.4, 'toll'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.3, 'gun'); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 5); ev(1.6, 'splash'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 6); ev(3.6, 'shine'); };
KZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 4), 'thump'); steps(ev, at(S, 'O1', 4), 6, 0.3); ev(at(S, 'O2', 5), 'gun'); ev(at(S, 'O2', 6), 'gun'); ev(at(S, 'O2', 8), 'heart'); ev(at(S, 'O3', 3), 'stamp'); ev(at(S, 'O3', 6), 'sting'); };
KA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 2), 'toll'); ev(at(S, 'L2', 2), 'whoosh'); ev(at(S, 'L3', 3), 'whoosh'); };
KB.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'L4', 4), 6); ev(at(S, 'L5', 2), 'stamp'); ev(at(S, 'L6', 3), 'gun'); ev(at(S, 'L7', 1), 'burn'); };
KC0.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L8', 4), 'splash'); ev(at(S, 'L9', 1), 'whoosh'); ev(at(S, 'L9', 3), 'thump'); ev(at(S, 'L10', 5), 'clang'); };
KD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L11', 3), 'stamp'); ev(at(S, 'L12', 1), 'excl'); ev(at(S, 'L13', 3), 'toll'); ev(at(S, 'L14', 1), 'shine'); };
KE.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'L15', 1), 6); ev(at(S, 'L17', 5), 'whoosh'); ev(at(S, 'L18', 0), 'dig'); ev(at(S, 'L18', 3), 'thud'); ev(at(S, 'L18', 6), 'stamp'); };
KF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L19', 4), 'stamp'); ev(at(S, 'L20', 1), 'drip'); };
KG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L21', 4), 'stamp'); ev(at(S, 'L22', 1), 'whoosh'); ev(at(S, 'L22', 6), 'clang'); ev(at(S, 'L23', 1), 'stamp'); };
KH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L24', 2), 'thump'); for (let k = 0; k < 4; k++) ev(at(S, 'L25', 4) + k * 0.4, 'gun'); for (let k = 0; k < 3; k++) ev(at(S, 'L26', 3) + k * 0.5, 'gun'); ev(at(S, 'L27', 2), 'toll'); ev(at(S, 'L28', 6), 'heart'); ev(at(S, 'L29b', 3), 'type', 2); };
KI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L30', 0), 'wind', 2); ev(at(S, 'L30', 3), 'heart'); };
KJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L31', 1), 'type', 2); ev(at(S, 'L31', 6), 'sting'); ev(at(S, 'L32', 2), 'stamp'); ev(at(S, 'L33', 3), 'whoosh'); ev(at(S, 'L34', 0), 'gun'); };
KK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L35', 3), 'stamp'); ev(at(S, 'L36', 1), 'gun'); ev(at(S, 'L37', 3), 'thump'); };
KL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L38', 2), 'shine'); ev(at(S, 'L39', 4), 'toll'); ev(at(S, 'L40', 1), 'shine'); };
KM.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L42', 0), 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, 0.1, 8, 0.3); ev(at(S, 'S1', 5), 'gun'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'stamp'); ev(at(S, 'T2', 4), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'whoosh'); ev(at(S, 'S2', 2), 'heart'); };
const ALL = [CA, KZ, KA, KB, CB, KC0, KD, KE, KF, KG, CC, KH, KI, KJ, KK, KL, KM, SS1, SST, SS2, CS];
ALL.forEach(sc => sc.wideDY = 30);
limitSE(ALL.filter(sc => sc !== CS), { heart: [KZ, KH, KI], sting: [KZ, KJ, SST] }, { heart: 'thump', sting: 'toll' });
