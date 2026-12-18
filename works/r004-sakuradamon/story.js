/* ================= 歴史 #004 桜田門外の変: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）
[['O2', 'serious'], ['L7', 'serious'], ['L12', 'surp'], ['L18', 'serious'], ['L21', 'serious'], ['L25', 'serious'], ['L29x', 'grin'], ['L32', 'surp'], ['L34x', 'surp'], ['L36', 'serious']].forEach(([id, e]) => EXPR[id] = [[0, e]]);
const SPEAKERS_EXTRA = { ogawara: { name: '小河原秀之丞', bg: ['#1c2028', '#8c94a0'] } };
const HOOK = ['桜田門外の変', '雪の朝の数分'];
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ① movie cut: the snow morning at the gate first
  { sc: OZ, pre: 0.5, items: ['O1', 0.8, 'O2'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: OA, pre: 1.2, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: OB, pre: 1.0, items: ['L4', 1.0, 'L5'], tr: 'blinds', td: 1.0 },
  { sc: OC, pre: 1.0, items: ['L6', 1.0, 'L7'], tr: 'dither', td: 1.0 },
  { sc: OD, pre: 1.0, items: ['L8', 1.0, 'L9'], tr: 'dither', td: 1.0 },
  { sc: OE, pre: 1.0, items: ['L10', 1.0, 'L11', 1.0, 'L12'], tr: 'dither', td: 1.0 },
  { sc: OF, pre: 1.0, items: ['L13', 1.0, 'L13x'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ② movie cut: the white dawn
  { sc: OG, pre: 0.4, items: ['L14', 1.0, 'L15'], tr: 'fromBlack', td: 0.25 },
  { sc: OH, pre: 1.0, items: ['L16', 1.0, 'L17', 1.0, 'L18', 0.8, 'L18x'], tr: 'dither', td: 1.0 },
  { sc: OI, pre: 1.0, items: ['L19'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ③ movie cut: the procession, close and low
  { sc: OJ, pre: 0.4, items: ['L20', 0.8, 'L21', 0.8, 'L22'], tr: 'fromBlack', td: 0.25 },
  { sc: OK, pre: 0.8, items: ['L23', 0.8, 'L24'], tr: 'dither', td: 0.8 },
  { sc: OL, pre: 1.2, items: ['L25', 1.2, 'L26', 0.6, 'OG1'], tr: 'dither', td: 1.0 },
  { sc: CD, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ④ movie cut: the snow after
  { sc: OM, pre: 0.4, items: ['L27', 1.0, 'L28', 1.0, 'L29', 0.8, 'L29x'], tr: 'fromBlack', td: 0.25 },
  { sc: ON, pre: 1.4, items: ['L30', 1.4, 'L31', 1.0, 'L32'], tr: 'fromBlack', td: 1.2 }, // the pause before the hidden death
  { sc: OO, pre: 1.2, items: ['L33', 1.0, 'L34', 1.0, 'L34x'], tr: 'dither', td: 1.0 },
  { sc: OP, pre: 1.3, items: ['L35', 1.2, 'L36'], tr: 'iris', td: 1.4 },
];
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: OH, pre: 0.1, items: ['L17'], tr: 'dither', td: 0.25 },
  { sc: OK, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: OH, pre: 0.1, items: ['L17'], tr: 'dither', td: 0.25 },
  { sc: OI, pre: 0.1, items: ['L19'], tr: 'dither', td: 0.25 },
  { sc: OJ, pre: 0.1, items: ['L21'], tr: 'dither', td: 0.25 },
  { sc: OK, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.05, 'wind', 5.8); steps(ev, 0.6, 12, 0.42); ev(4.6, 'toll'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.05, 'wind', 1.4); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 5); ev(3.8, 'shine'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'wind', 5.4); steps(ev, 0.5, 13, 0.42); };
CD.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'wind', 5); ev(3.2, 'toll'); };
OZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 0), 'thud'); ev(at(S, 'O1', 2), 'wind', 3); ev(at(S, 'O1', 6) - 0.1, 'stamp'); ev(at(S, 'O1', 6) + 0.3, 'toll'); ev(at(S, 'O2', 1), 'tick'); ev(at(S, 'O2', 2), 'tick'); ev(at(S, 'O2', 4), 'heart'); ev(at(S, 'O2', 7), 'tick'); ev(at(S, 'O2', 8), 'tick'); ev(at(S, 'O2', 8) + 1.0, 'sting'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'wind', 3); ev(at(S, 'S1', 2) - 0.1, 'stamp'); ev(at(S, 'S1', 6), 'gun'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'T2', 0), 'thump'); ev(at(S, 'T2', 3), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'whoosh'); ev(at(S, 'S2', 1) - 0.05, 'stamp'); ev(at(S, 'S2', 2), 'type'); ev(at(S, 'S2', 4) - 0.05, 'heart'); };
[OZ, OA, OB, OC, OD, OE, OF, OG, OH, OI, OJ, OK, OL, OM, ON, OO, OP, SS1, SST, SS2, CA, CB, CC, CD, CS].forEach(sc => sc.wideDY = 30);
limitSE([CA, OZ, OA, OB, OC, OD, OE, OF, CB, OG, OH, OI, CC, OJ, OK, OL, CD, OM, ON, OO, OP, SS1, SST, SS2], { heart: [OZ, OG, OI, OJ, SS2], sting: [OZ, OI, ON, OO, SST] }, { heart: 'thump', sting: 'toll' });
