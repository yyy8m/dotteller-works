/* ================= 歴史 #008 池田屋事件: story plan ================= */
const EXPR = {}; // 文蔵の表情
[['O2', 'serious'], ['O3', 'grin'], ['L7', 'serious'], ['L8', 'serious'], ['L16', 'serious'], ['L18', 'serious'], ['L20', 'serious'], ['L24', 'serious'], ['L25', 'surp'], ['L27', 'grin'], ['L31', 'serious'], ['L33', 'surp'], ['L35', 'grin'], ['L37', 'grin'], ['L40', 'serious'], ['L41', 'grin'], ['L43', 'grin']].forEach(([id, e]) => EXPR[id] = e);
const SPEAKERS_EXTRA = {};
const HOOK = ['池田屋事件', '御所焼き討ち計画は本当か'];
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: IZ, pre: 0.5, items: ['O1', 0.8, 'O2', 0.8, 'O3'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: IA, pre: 1.2, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: IB, pre: 1.0, items: ['L4', 1.0, 'L5', 1.0, 'L6'], tr: 'blinds', td: 1.0 },
  { sc: IC, pre: 1.0, items: ['L7', 1.2, 'L8', 1.0, 'L9'], tr: 'dither', td: 1.0 },
  { sc: ID, pre: 1.0, items: ['L10', 1.0, 'L11', 1.0, 'L12', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: IE, pre: 1.2, items: ['L14', 1.0, 'L15', 1.6, 'L16'], tr: 'fromBlack', td: 1.0 },
  { sc: IF, pre: 0.8, items: ['L17', 1.0, 'L18', 1.0, 'L18b', 1.0, 'L19', 1.0, 'L20'], tr: 'dither', td: 1.0 },
  { sc: IG, pre: 1.2, items: ['L21', 1.0, 'L22', 1.0, 'L23', 1.0, 'L24'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // midpoint
  { sc: IH, pre: 0.4, items: ['L25', 1.2, 'L26', 1.0, 'L27'], tr: 'fromBlack', td: 0.25 },
  { sc: II, pre: 1.0, items: ['L28', 1.0, 'L29', 1.0, 'L30'], tr: 'dither', td: 1.0 },
  { sc: IJ, pre: 1.2, items: ['L31'], tr: 'fromBlack', td: 1.0 },
  { sc: IK, pre: 2.4, items: ['L32', 1.0, 'L33', 1.2, 'L34', 1.0, 'L35'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: IL, pre: 1.0, items: ['L36', 1.0, 'L37', 1.0, 'L38', 1.0, 'L39', 1.2, 'L40'], tr: 'dither', td: 1.0 },
  { sc: IM, pre: 1.2, items: ['L41', 1.0, 'L42', 1.4, 'L43'], tr: 'iris', td: 1.4 },
];
// Short: the raid (S1) → the plan (T2) → 4 men, 20 men (L15) → two left, Hijikata arrives (L19) → T3 not in their records → Kido's diary (L34) → S2 "a charcoal dealer" loops into the opening
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: IE, pre: 0.1, items: ['L15'], tr: 'dither', td: 0.25 },
  { sc: IF, pre: 0.1, items: ['L19'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.25 },
  { sc: IK, pre: 0.1, items: ['L34'], tr: 'dither', td: 0.25 },
  { sc: IL, pre: 0.1, items: ['L36'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.3, 'wind', 5); steps(ev, 0.6, 12, 0.35); ev(5.0, 'creak'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.3, 'creak'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 5); ev(3.0, 'toll'); };
IZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 0), 'wind', 4); steps(ev, at(S, 'O2', 2), 6, 0.3); ev(at(S, 'O2', 4), 'door'); ev(at(S, 'O3', 0), 'toll'); };
IA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'wind', 3); ev(at(S, 'L2', 0), 'gavel'); steps(ev, at(S, 'L3', 2), 6, 0.4); };
IB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L4', 0), 'tick', 3); ev(at(S, 'L5', 2), 'sting'); ev(at(S, 'L6', 0), 'creak'); };
IC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L7', 0), 'door'); ev(at(S, 'L7', 2), 'slam'); ev(at(S, 'L8', 0), 'wind', 4); ev(at(S, 'L9', 4), 'sting'); };
ID.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L10', 0), 'breath'); steps(ev, at(S, 'L11', 1), 8, 0.35); ev(at(S, 'L12', 2), 'whoosh'); ev(at(S, 'L13', 0), 'type'); };
IE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 0), 'toll'); steps(ev, at(S, 'L15', 0), 5, 0.3); ev(at(S, 'L15', 3), 'door'); ev(at(S, 'L16', 0), 'heart'); };
IF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L17', 0), 'clang'); ev(at(S, 'L17', 3), 'thud'); ev(at(S, 'L18', 0), 'slam'); ev(at(S, 'L18b', 0), 'type'); steps(ev, at(S, 'L19', 2), 8, 0.25); ev(at(S, 'L20', 2), 'stamp'); };
IG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L21', 0), 'wind', 3); steps(ev, at(S, 'L22', 4), 8, 0.4); ev(at(S, 'L23', 0), 'shine'); ev(at(S, 'L24', 0), 'toll'); };
IH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L25', 0), 'sting'); ev(at(S, 'L26', 0), 'door'); ev(at(S, 'L27', 0), 'type'); };
II.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L28', 0), 'stamp'); ev(at(S, 'L29', 0), 'crackle', 4); steps(ev, at(S, 'L30', 0), 8, 0.4); };
IJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); };
IK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L32', 0), 'toll'); ev(at(S, 'L33', 1), 'stamp'); ev(at(S, 'L34', 0), 'type'); ev(at(S, 'L35', 0), 'tick', 3); };
IL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L36', 0), 'type'); ev(at(S, 'L37', 0), 'tick', 6); steps(ev, at(S, 'L38', 3), 6, 0.3); ev(at(S, 'L39', 2), 'shine'); ev(at(S, 'L40', 0), 'gavel'); };
IM.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L41', 4), 'stamp'); ev(at(S, 'L42', 0), 'wind', 3); ev(at(S, 'L43', 2), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'S1', 2), 6, 0.3); ev(at(S, 'S1', 4), 'door'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'T2', 0), 'wind', 3); ev(at(S, 'T3', 1), 'stamp'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'tick', 3); };
IE.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L16', 0) - 1.6, at(S, 'L16', 0) + 0.2]; };
IM.bgmTrack = (S, tr) => { tr.fin = 3; };
[CA, CC, CS].forEach(sc => sc.wideDY = 30);
limitSE([CA, CC, IZ, IA, IB, IC, ID, IE, IF, IG, IH, II, IJ, IK, IL, IM, SS1, SST, SS2], { sting: [IB, IC, IH], heart: [IE] }, { heart: 'thump', sting: 'toll' });
