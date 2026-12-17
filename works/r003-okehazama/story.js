/* ================= 歴史 #003 桶狭間の戦い: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）
[['O2', 'serious'], ['L14x', 'surp'], ['L18', 'serious'], ['L22', 'serious'], ['L23x', 'grin'], ['L27', 'grin'], ['L30', 'surp'], ['L33', 'grin'], ['L35', 'serious']].forEach(([id, e]) => EXPR[id] = [[0, e]]);
const SPEAKERS_EXTRA = { nobunaga: { name: '織田信長', bg: ['#0c1018', '#24304c'] }, karou: { name: '重臣', bg: ['#14100a', '#3c3424'] }, motoyasu: { name: '松平元康', bg: ['#0c140c', '#2c3c24'] } };
const HOOK = ['桶狭間の戦い', '奇襲の真相'];
const OJ2 = Object.assign({}, OJ, { name: '雨上がりの突撃', ch: '' });
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ① movie cut: the rain charge first
  { sc: OZ, pre: 0.5, items: ['O1', 0.8, 'O2'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: OA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: OB, pre: 1.0, items: ['L2', 1.0, 'L3', 1.0, 'L3x'], tr: 'dither', td: 1.0 },
  { sc: OC, pre: 1.0, items: ['L4', 1.0, 'L5'], tr: 'blinds', td: 1.0 },
  { sc: OD, pre: 1.0, items: ['L6', 0.8, 'L6x'], tr: 'dither', td: 1.0 },
  { sc: OE, pre: 1.2, items: ['L7', 0.6, 'K1', 0.8, 'L8'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ② movie cut: 敦盛 before dawn
  { sc: OF, pre: 0.6, items: ['L9', 1.0, 'L10', 1.0, 'L11'], tr: 'fromBlack', td: 0.25 },
  { sc: OG, pre: 1.0, items: ['L12', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: OH, pre: 1.2, items: ['L14', 1.0, 'L14x'], tr: 'dither', td: 1.0 },
  { sc: OI, pre: 1.0, items: ['L15', 1.0, 'L16', 1.0, 'L17', 0.6, 'N1'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ③ movie cut: the storm
  { sc: OJ, pre: 0.4, items: ['L18'], tr: 'fromBlack', td: 0.25 },
  { sc: CD, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ④ movie cut: the rain stops — the charge
  { sc: OJ2, pre: 0.4, items: ['L19', 1.0, 'L20', 1.0, 'L21', 1.2, 'L22'], tr: 'fromBlack', td: 0.25 },
  { sc: OK, pre: 1.0, items: ['L23', 1.0, 'L23x'], tr: 'dither', td: 1.0 },
  { sc: OL, pre: 1.2, items: ['L24', 1.0, 'L25', 0.6, 'M1', 1.0, 'L26', 1.0, 'L26x'], tr: 'dither', td: 1.0 },
  { sc: OM, pre: 1.4, items: ['L27', 1.0, 'L28', 1.0, 'L29', 2.2, 'L30', 1.4, 'L31'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: ON, pre: 1.2, items: ['L32', 1.0, 'L33', 1.0, 'L33x'], tr: 'dither', td: 1.0 },
  { sc: OP, pre: 1.3, items: ['L34', 1.0, 'L35'], tr: 'iris', td: 1.4 },
];
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: OJ, pre: 0.1, items: ['L18', 0.2, 'L19'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: OI, pre: 0.1, items: ['L16', 0.2, 'N1'], tr: 'dither', td: 0.25 },
  { sc: OJ, pre: 0.1, items: ['L18', 0.2, 'L19', 0.2, 'L22'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'rain', 5.8); steps(ev, 0.4, 12, 0.42); ev(1.2, 'thunder'); ev(3.4, 'whoosh'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.04, 'thunder'); ev(0.1, 'rain', 1.4); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.5, 'wind', 5); ev(1.0, 'excl'); ev(3.6, 'shine'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'rain', 5.4); ev(0.4, 'wind', 5); ev(1.2, 'thunder'); ev(4.0, 'thunder'); };
CD.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); steps(ev, 0.5, 14, 0.38); ev(0.6, 'whoosh'); ev(2.4, 'clang'); ev(3.6, 'clang'); ev(5.0, 'hit'); };
OZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 0), 'thud'); ev(at(S, 'O1', 2), 'whoosh'); ev(at(S, 'O1', 4) - 0.1, 'stamp'); ev(at(S, 'O1', 4) + 0.3, 'toll'); ev(at(S, 'O2', 0) - 0.2, 'heart'); ev(at(S, 'O2', 3), 'tick'); ev(at(S, 'O2', 4), 'tick'); ev(at(S, 'O2', 6), 'sting'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'thunder'); ev(at(S, 'S1', 1) - 0.1, 'stamp'); ev(at(S, 'S1', 3), 'gavel'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'T2', 0), 'thump'); ev(at(S, 'T2', 2), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'whoosh'); ev(at(S, 'S2', 1) - 0.05, 'stamp'); ev(at(S, 'S2', 3), 'heart'); };
[OZ, OA, OB, OC, OD, OE, OF, OG, OH, OI, OJ, OJ2, OK, OL, OM, ON, OP, SS1, SST, SS2, CA, CB, CC, CD, CS].forEach(sc => sc.wideDY = 30);
limitSE([CA, OZ, OA, OB, OC, OD, OE, CB, OF, OG, OH, OI, CC, OJ, CD, OJ2, OK, OL, OM, ON, OP, SS1, SST, SS2], { heart: [OZ, OI, SS2], sting: [OZ, OB, OG, SST] }, { heart: 'thump', sting: 'toll' });
