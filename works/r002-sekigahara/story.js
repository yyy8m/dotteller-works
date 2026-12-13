/* ================= 歴史 #002 関ヶ原の戦い: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）：通常／surp（驚愕）／grin（ニヤリ）／serious（深刻）
[['O2', 'serious'], ['L13', 'grin'], ['L18', 'serious'], ['L22', 'grin'], ['L28', 'grin'], ['L30', 'surp'], ['L31', 'serious'], ['L34', 'serious'], ['L38', 'serious'], ['L41', 'grin']].forEach(([id, e]) => EXPR[id] = [[0, e]]);
const SPEAKERS_EXTRA = { ieyasu: { name: '徳川家康', bg: ['#14100a', '#4c3c1c'] }, mitsunari: { name: '石田三成', bg: ['#0c0c18', '#2c2c4c'] }, hideaki: { name: '小早川秀秋', bg: ['#14100a', '#5c4818'] } };
const HOOK = ['関ヶ原の戦い', '寝返りの真相'];
const GH2 = Object.assign({}, GH, { name: '秀秋', ch: '' });
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ① movie cut: the decisive moment first (0:00-0:06)
  { sc: GZ, pre: 0.5, items: ['O1', 0.8, 'O2'], tr: 'fromBlack', td: 0.25 }, // the result in one line → the question → three promises
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: GA, pre: 1.2, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: GB, pre: 1.0, items: ['L3', 1.0, 'L4', 1.0, 'L5', 1.0, 'L6', 1.0, 'L7'], tr: 'dither', td: 1.0 },
  { sc: GC, pre: 1.2, items: ['L8', 1.0, 'L9', 0.6, 'M1'], tr: 'blinds', td: 1.0 },
  { sc: GD, pre: 1.0, items: ['L10', 1.0, 'L11', 1.0, 'L12', 0.6, 'I1'], tr: 'dither', td: 1.0 },
  { sc: GE, pre: 1.0, items: ['L13', 1.0, 'L14', 1.0, 'L15', 0.6, 'I2', 1.0, 'L16'], tr: 'dither', td: 1.0 },
  { sc: GF, pre: 1.2, items: ['L17', 1.0, 'L18', 1.0, 'L19'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ② movie cut: the morning fog — the midpoint pause
  { sc: GG, pre: 0.6, items: ['L20', 1.0, 'L21', 0.5, 'M2'], tr: 'fromBlack', td: 0.25 },
  { sc: GH, pre: 1.2, items: ['L22', 1.0, 'L23', 0.5, 'I3', 0.8, 'L24'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ③ movie cut: Hideaki on the hill
  { sc: GH2, pre: 0.3, items: ['H1'], tr: 'fromBlack', td: 0.25 },
  { sc: CD, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ④ movie cut: the charge
  { sc: GI, pre: 0.4, items: ['L25', 1.0, 'L26', 1.0, 'L27'], tr: 'fromBlack', td: 0.25 },
  { sc: GJ, pre: 1.4, items: ['L28', 1.0, 'L29', 2.2, 'L30', 1.8, 'L31', 1.0, 'L32', 1.0, 'L33', 1.0, 'L34'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: GK, pre: 1.4, items: ['L35', 0.5, 'I4', 1.0, 'L36', 0.5, 'M3', 1.0, 'L37', 0.5, 'M4', 1.4, 'L38'], tr: 'dither', td: 1.0 },
  { sc: GL, pre: 1.2, items: ['L39', 1.0, 'L40'], tr: 'dither', td: 1.0 },
  { sc: GM, pre: 1.3, items: ['L41'], tr: 'iris', td: 1.4 },
];
// YouTube Short (40-55 s): the first fact outright (S1: over by noon; T2: the betrayal decided it) … the famous scene … the second mystery sent to the main video (S2)
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: GH, pre: 0.1, items: ['L23', 0.2, 'I3'], tr: 'dither', td: 0.25 },
  { sc: GH2, pre: 0.1, items: ['H1'], tr: 'dither', td: 0.25 },
  { sc: GI, pre: 0.1, items: ['L25'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): + the fog of the morning and Mitsunari holding the line
const PLAN_TIKTOK = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: GG, pre: 0.1, items: ['L20', 0.2, 'M2'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: GH, pre: 0.1, items: ['L23', 0.2, 'I3', 0.2, 'L24'], tr: 'dither', td: 0.25 },
  { sc: GH2, pre: 0.1, items: ['H1'], tr: 'dither', td: 0.25 },
  { sc: GI, pre: 0.1, items: ['L25', 0.2, 'L26'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const guns = (ev, t0, n, dt = 0.45) => { for (let k = 0; k < n; k++) ev(t0 + k * dt + (k % 3) * 0.13, 'gun'); };
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'wind', 5); steps(ev, 0.4, 10, 0.5); ev(1.2, 'toll'); ev(3.4, 'whoosh'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.04, 'toll'); ev(0.1, 'wind', 1.4); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'rain', 5.6); ev(0.4, 'wind', 5); ev(3.0, 'creak'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'wind', 5); guns(ev, 1.6, 3, 0.7); ev(4.2, 'heart'); };
CD.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); steps(ev, 0.5, 14, 0.38); ev(0.6, 'whoosh'); ev(2.4, 'clang'); ev(3.6, 'clang'); ev(5.0, 'hit'); };
GZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 0), 'thud'); guns(ev, at(S, 'O1', 2), 4); ev(at(S, 'O1', 3) - 0.1, 'stamp'); ev(at(S, 'O1', 3) + 0.3, 'toll'); ev(at(S, 'O1', 5), 'whoosh'); ev(at(S, 'O1', 6), 'gavel'); ev(at(S, 'O2', 0) - 0.2, 'heart'); ev(at(S, 'O2', 3), 'tick'); ev(at(S, 'O2', 4), 'tick'); ev(at(S, 'O2', 7), 'sting'); };
GA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'thud'); ev(at(S, 'L1', 3), 'toll'); ev(at(S, 'L1', 4), 'sparkle'); ev(at(S, 'L2', 3), 'tick'); ev(at(S, 'L2', 4), 'tick'); };
GB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L3', 3), 'stamp'); ev(at(S, 'L4', 3), 'clang'); ev(at(S, 'L4', 5), 'thud'); ev(at(S, 'L5', 2), 'whoosh'); ev(at(S, 'L5', 3), 'slam'); ev(at(S, 'L6', 2), 'door'); ev(at(S, 'L7', 1), 'toll'); ev(at(S, 'L7', 4) - 0.05, 'stamp'); };
GC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L8', 4), 'sting'); steps(ev, at(S, 'L8', 8), 8, 0.45); ev(at(S, 'L9', 0), 'wind', 2); ev(at(S, 'M1', 0) - 0.2, 'toll'); };
GD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L10', 0), 'whoosh'); ev(at(S, 'L10', 3), 'stamp'); ev(at(S, 'L11', 0), 'toll'); ev(at(S, 'L12', 3), 'whoosh'); ev(at(S, 'I1', 0) - 0.2, 'thump'); };
GE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L13', 4), 'tick'); ev(at(S, 'L14', 3), 'stamp'); guns(ev, at(S, 'L14', 2), 3); steps(ev, at(S, 'L15', 1), 8, 0.4); ev(at(S, 'L15', 4), 'thump'); ev(at(S, 'I2', 0), 'whoosh'); steps(ev, at(S, 'L16', 0), 8, 0.55); };
GF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L17', 1), 'tick'); ev(at(S, 'L17', 3), 'tick'); ev(at(S, 'L18', 0), 'heart'); ev(at(S, 'L18', 4), 'close'); ev(at(S, 'L19', 2), 'whoosh'); ev(at(S, 'L19', 4), 'toll'); };
GG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L20', 1), 'rain', 6); ev(at(S, 'L20', 2), 'wind', 3); ev(at(S, 'L21', 0), 'whoosh'); guns(ev, at(S, 'L21', 1), 8, 0.35); ev(at(S, 'L21', 6), 'clang'); ev(at(S, 'L21', 8), 'clang'); ev(at(S, 'M2', 0), 'hit'); };
GH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L22', 0), 'thud'); ev(at(S, 'L23', 1), 'tick'); ev(at(S, 'L23', 2), 'tick'); guns(ev, at(S, 'L23', 4), 5); ev(at(S, 'I3', 0) - 0.2, 'thump'); guns(ev, at(S, 'L24', 0), 3, 0.5); ev(at(S, 'L24', 3), 'toll'); ev(at(S, 'H1', 0) - 0.2, 'sting'); };
GI.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'L25', 0), 10, 0.3); ev(at(S, 'L25', 2), 'clang'); ev(at(S, 'L25', 4), 'whoosh'); ev(at(S, 'L26', 0), 'toll'); ev(at(S, 'L26', 2), 'fall', 1.2); steps(ev, at(S, 'L26', 3), 8, 0.3); ev(at(S, 'L27', 0), 'wind', 3); ev(at(S, 'L27', 6), 'gavel'); };
GJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L28', 0), 'thud'); ev(at(S, 'L29', 2), 'whoosh'); ev(at(S, 'L30', 0) - 0.05, 'stamp'); ev(at(S, 'L31', 3), 'tick'); ev(at(S, 'L31', 4), 'toll'); ev(at(S, 'L32', 4), 'stamp'); ev(at(S, 'L33', 3), 'whoosh'); ev(at(S, 'L34', 4), 'wind', 3); };
GJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L30', 0) - 2.0, at(S, 'L31', 4)]; };
GK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L35', 3), 'gavel'); ev(at(S, 'L36', 1), 'wind', 2); ev(at(S, 'L36', 5), 'door'); ev(at(S, 'M3', 0) - 0.2, 'thump'); ev(at(S, 'L37', 3), 'slam'); ev(at(S, 'L38', 0), 'toll'); ev(at(S, 'L38', 4), 'wind', 3); };
GL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L39', 7), 'drop'); ev(at(S, 'L39', 9), 'sparkle'); ev(at(S, 'L40', 1), 'toll'); ev(at(S, 'L40', 4), 'wind', 2); };
GM.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); ev(at(S, 'L41', 2), 'gun'); ev(at(S, 'L41', 7), 'toll'); ev(S.tEnd, 'end'); };
GM.bgmTrack = (S, tr) => { tr.fin = 3; };
GM.ending = true;
SS1.sfx = (S, ev0) => { const ev = EV(ev0); guns(ev, 0.1, 4); ev(at(S, 'S1', 1) - 0.1, 'stamp'); ev(at(S, 'S1', 3), 'gavel'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'T2', 1), 'whoosh'); ev(at(S, 'T2', 2), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'whoosh'); ev(at(S, 'S2', 3), 'heart'); };
[GZ, GA, GB, GC, GD, GE, GF, GG, GH, GH2, GI, GJ, GK, GL, GM, SS1, SST, SS2, CA, CB, CC, CD, CS].forEach(sc => sc.wideDY = 30);
GH2.sfx = GH.sfx;
// 連絡45 rule 7: heart/sting at most 3 each in the main
limitSE([CA, GZ, GA, GB, GC, GD, GE, GF, CB, GG, GH, CC, GH2, CD, GI, GJ, GK, GL, GM, SS1, SST, SS2], { heart: [GZ, CC, SS2], sting: [GZ, GC, GH, SST] }, { heart: 'thump', sting: 'toll' });
