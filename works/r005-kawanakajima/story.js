/* ================= 歴史 #005 川中島の戦い: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）
[['O2', 'serious'], ['L5', 'serious'], ['L9b', 'serious'], ['L13', 'grin'], ['L15', 'serious'], ['L20', 'surp'], ['L22', 'serious'], ['L25', 'surp'], ['L27', 'serious'], ['L28', 'grin'], ['L33', 'grin'], ['L36', 'surp'], ['L38', 'serious']].forEach(([id, e]) => EXPR[id] = [[0, e]]);
const SPEAKERS_EXTRA = {};
const HOOK = ['川中島の戦い', '霧の向こうの敵'];
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ① movie cut: the fog thins over Hachimanbara
  { sc: KZ, pre: 0.5, items: ['O1', 0.8, 'O2'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KA, pre: 1.2, items: ['L1', 1.0, 'L1b'], tr: 'dither', td: 1.0 },
  { sc: KB, pre: 1.0, items: ['L2', 1.0, 'L3', 1.0, 'L4'], tr: 'dither', td: 1.0 },
  { sc: KC0, pre: 1.0, items: ['L5'], tr: 'blinds', td: 1.0 },
  { sc: KD, pre: 1.0, items: ['L6', 1.0, 'L7'], tr: 'dither', td: 1.0 },
  { sc: KE, pre: 1.0, items: ['L8', 1.0, 'L9', 1.0, 'L9b'], tr: 'dither', td: 1.0 },
  { sc: KF, pre: 1.0, items: ['L10', 1.0, 'L11', 1.0, 'L12', 0.8, 'L13'], tr: 'dither', td: 1.0 },
  { sc: KG, pre: 1.0, items: ['L14'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ② movie cut: the night on Saijō-san
  { sc: KH, pre: 0.4, items: ['L15', 1.2, 'L16', 1.0, 'L17', 1.0, 'L18'], tr: 'fromBlack', td: 0.25 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ③ movie cut: the fog lifts (midpoint)
  { sc: KI, pre: 0.4, items: ['L19', 1.0, 'L19b', 2.0, 'L20'], tr: 'fromBlack', td: 0.25 }, // the pause before the enemy appears
  { sc: KJ, pre: 1.0, items: ['L21', 1.0, 'L22'], tr: 'dither', td: 1.0 },
  { sc: CD, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ④ movie cut: the rider
  { sc: KK, pre: 0.4, items: ['L23', 1.0, 'L24', 1.0, 'L25', 1.0, 'L26'], tr: 'fromBlack', td: 0.25 },
  { sc: KL, pre: 2.2, items: ['L27', 1.0, 'L28'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: KM, pre: 1.0, items: ['L29', 1.0, 'L30', 1.0, 'L31', 1.0, 'L32'], tr: 'dither', td: 1.0 },
  { sc: KN, pre: 1.0, items: ['L33', 1.0, 'L34'], tr: 'dither', td: 1.0 },
  { sc: KO, pre: 1.2, items: ['L35', 1.0, 'L36', 1.0, 'L37', 1.2, 'L38'], tr: 'iris', td: 1.4 },
];
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: KK, pre: 0.1, items: ['L24', 0.2, 'L25'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: KH, pre: 0.1, items: ['L15', 0.2, 'L17'], tr: 'dither', td: 0.25 },
  { sc: KI, pre: 0.1, items: ['L19', 0.2, 'L20'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: KK, pre: 0.1, items: ['L24', 0.2, 'L25'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'wind', 6); ev(2.2, 'heart'); ev(4.2, 'toll'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'wind', 1.4); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 5.4); ev(2.6, 'heart'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.4, 'wind', 6); ev(3.6, 'shine'); };
CD.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); steps(ev, 0.4, 14, 0.3); ev(0.6, 'whoosh'); ev(4.4, 'clang'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 1) - 0.1, 'stamp'); ev(at(S, 'S1', 4), 'excl'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'T2', 0), 'thump'); steps(ev, at(S, 'T2', 1), 6, 0.25); ev(at(S, 'T2', 2), 'clang'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'whoosh'); ev(at(S, 'S2', 1), 'heart'); ev(at(S, 'S2', 3), 'sting'); };
const ALL = [CA, KZ, KA, KB, KC0, KD, KE, KF, KG, CB, KH, CC, KI, KJ, CD, KK, KL, KM, KN, KO, SS1, SST, SS2, CS];
ALL.forEach(sc => sc.wideDY = 30);
limitSE(ALL.filter(sc => sc !== CS), { heart: [KZ, KH, KI, SS2], sting: [KZ, KE, KK, SS2] }, { heart: 'thump', sting: 'toll' });
