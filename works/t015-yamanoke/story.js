/* ================= 都市伝説 #015 ヤマノケ: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { haruki: { name: 'ハルキ', bg: ['#101820', '#2c3c4c'] }, harukiY: { name: 'ハルキ？', bg: ['#040406', '#14181c'] }, miyu: { name: 'ミユ', bg: ['#1c1820', '#4c3c4c'] }, jushoku: { name: '住職', bg: ['#1c140c', '#4c3c24'] }, yama: { name: '？？？', bg: ['#020306', '#141c24'] } };
const HOOK = ['ヤマノケ（山の怪）', '夜の山道で、跳ねてくる'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 1.0, items: ['L2', 1.4, 'L2x'], tr: 'dither', td: 1.0 },
  { sc: YCs, pre: 1.2, items: ['L3', 1.0, 'L3x', 1.2, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: YD, pre: 1.2, items: ['L5', 1.0, 'L5x', 0.8, 'H1'], tr: 'dither', td: 1.0 },
  { sc: YE, pre: 1.0, items: ['L6', 0.8, 'M1', 0.8, 'L6x'], tr: 'dither', td: 1.0 },
  { sc: YF, pre: 1.2, items: ['L7', 1.0, 'L7x', 1.0, 'L8'], tr: 'dither', td: 1.0 },
  { sc: YG, pre: 1.0, items: ['L8x', 1.4, 'L9', 1.2, 'L9x', 1.0, 'L10', 1.0, 'Y1'], tr: 'dither', td: 1.0 },
  { sc: YH, pre: 1.0, items: ['L10x', 0.6, 'H2', 0.8, 'L11', 1.0, 'L11x'], tr: 'dither', td: 1.0 },
  { sc: YI, pre: 1.0, items: ['L12', 1.0, 'L12x'], tr: 'dither', td: 1.2 },
  { sc: YJ, pre: 1.8, items: ['L13', 1.0, 'L13x'], tr: 'fromBlack', td: 1.0 }, // midpoint turn: the pause before "the fog had cleared"
  { sc: YK, pre: 1.2, items: ['L14', 0.8, 'M2', 1.2, 'L15', 1.0, 'L15x', 1.0, 'L15y'], tr: 'dither', td: 1.0 },
  { sc: YL, pre: 1.2, items: ['L16', 1.0, 'L16x', 0.8, 'L17', 0.6, 'J1', 1.0, 'L17x'], tr: 'blinds', td: 1.0 },
  { sc: YM, pre: 1.2, items: ['L18', 1.0, 'L18x', 0.6, 'M3'], tr: 'dither', td: 1.0 },
  { sc: YN, pre: 1.2, items: ['L19', 0.6, 'J2', 1.0, 'L19x', 1.6, 'J3', 1.2, 'L19y'], tr: 'dither', td: 1.0 }, // the pause before the truth (J3)
  { sc: YO, pre: 1.8, items: ['L20', 1.2, 'L20x', 1.0, 'H3'], tr: 'fromBlack', td: 1.2 },
  { sc: YP, pre: 2.0, items: ['L21', 1.8, 'L22', 1.0, 'L22x'], tr: 'dither', td: 1.2 },
  { sc: YQ, pre: 1.3, items: ['L23'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 "テン、ソウ、メツ" — the white thing hops toward the car → the fog, the engine dies → it comes closer → mid-hook T2 (shut your eyes; he couldn't) → it stands at the bumper, grinning → it circles to his window → S2 "its mouth moved," loops into S1 "テン、ソウ、メツ"
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: YF, pre: 0.1, items: ['L7', 0.1, 'L7x'], tr: 'dither', td: 0.25 },
  { sc: YG, pre: 0.1, items: ['L9', 0.1, 'L9x'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: YH, pre: 0.1, items: ['L11x'], tr: 'dither', td: 0.25 },
  { sc: YI, pre: 0.1, items: ['L12'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// YouTube Short (Muse 連絡44: 40-55 s; the hopping figure and a hard hit from the first frame, the first fact said outright, the second mystery sent to the main video)
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: YG, pre: 0.1, items: ['L9x'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: YH, pre: 0.1, items: ['L11x'], tr: 'dither', td: 0.25 },
  { sc: SZ1, pre: 0.1, items: ['Z1'], tr: 'dither', td: 0.25 },
  { sc: SZ2, pre: 0.2, items: ['Z2'], tr: 'dither', td: 0.25 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const hops = (ev, t0, n, dt = 0.62) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
YZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); ev(at(S, 'C0', 2), 'heart'); hops(ev, at(S, 'C1', 0), 7); ev(at(S, 'C2', 1) - 0.1, 'stamp'); ev(at(S, 'C2', 1) + 0.3, 'toll'); };
YA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 1), 'wind', 2); ev(at(S, 'L1', 3), 'snap'); hops(ev, at(S, 'L1x', 0), 6); ev(at(S, 'L1x', 2), 'sting'); };
YB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L2', 0), 'breath'); hops(ev, at(S, 'L2', 0) + 0.5, 4, 0.8); ev(at(S, 'L2x', 2), 'heart'); ev(at(S, 'L2x', 3), 'sting'); };
YCs.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L3', 0), 'toll'); ev(at(S, 'L3', 4), 'heart'); ev(at(S, 'L3x', 0) + 0.2, 'stamp'); ev(at(S, 'L4', 0), 'sparkle'); };
YD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L5', 0), 'wind', 3); ev(at(S, 'L5x', 2), 'sparkle'); };
YE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L6', 1), 'creak'); ev(at(S, 'L6', 3), 'heart'); ev(at(S, 'M1', 0), 'sting'); ev(at(S, 'L6x', 0), 'whoosh'); };
YF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L7', 0), 'wind', 3); ev(at(S, 'L7', 3), 'snap'); ev(at(S, 'L7x', 0), 'tick', 6); ev(at(S, 'L7x', 2), 'stamp'); ev(at(S, 'L8', 0), 'tick', 3); ev(at(S, 'L8', 2), 'heart'); };
YG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L8x', 2), 'breath'); ev(at(S, 'L9', 1), 'sting'); hops(ev, at(S, 'L9x', 0), 8); ev(at(S, 'L10', 0), 'heart'); ev(at(S, 'Y1', 0) - 0.3, 'whoosh'); };
YH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L10x', 0), 'heart'); ev(at(S, 'H2', 0), 'sting'); ev(at(S, 'L11', 1), 'breath'); hops(ev, at(S, 'L11x', 0) - 1.2, 3); ev(at(S, 'L11x', 1), 'heart'); ev(at(S, 'L11x', 4), 'sting'); };
YI.sfx = (S, ev0) => { const ev = EV(ev0); hops(ev, at(S, 'L12', 0), 8, 0.55); ev(at(S, 'L12', 4), 'sting'); ev(at(S, 'L12x', 2), 'heart'); ev(at(S, 'L12x', 3), 'heart'); ev(at(S, 'L12x', 4), 'heart'); };
YJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L13', 1), 'wind', 3); ev(at(S, 'L13', 3), 'tick', 4); ev(at(S, 'L13x', 0), 'door'); ev(at(S, 'L13x', 3), 'sting'); };
YK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 1), 'step'); ev(at(S, 'L14', 3), 'heart'); ev(at(S, 'M2', 0), 'sting'); ev(at(S, 'L15', 0), 'sparkle'); ev(at(S, 'L15x', 1), 'wind', 2); hops(ev, at(S, 'L15x', 4), 4, 0.7); ev(at(S, 'L15y', 1), 'sting'); };
YL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L16', 0), 'sting'); ev(at(S, 'L16x', 0), 'wind', 2); ev(at(S, 'L17', 0), 'toll'); ev(at(S, 'L17x', 1), 'toll'); };
YM.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 6; k++) ev(at(S, 'L18', 0) + k * 1.2, 'tick'); ev(at(S, 'L18x', 0), 'toll'); ev(at(S, 'L18x', 1), 'sparkle'); };
YN.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'J2', 0) - 0.3, 'heart'); ev(at(S, 'L19x', 2), 'sting'); ev(at(S, 'J3', 0) - 0.4, 'toll'); ev(at(S, 'L19y', 0), 'step', 4); };
YN.bgmTrack = (S, tr) => { tr.mute = [at(S, 'J3', 0) - 1.8, at(S, 'J3', 0) + 0.3]; };
YO.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L20', 0), 'door'); ev(at(S, 'L20', 2), 'heart'); ev(at(S, 'L20', 3), 'sting'); ev(at(S, 'H3', 0) - 0.2, 'whoosh'); };
YP.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L22', 0), 'wind', 3); ev(at(S, 'L22x', 1), 'wind', 3); };
YQ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); hops(ev, at(S, 'L23', 2), 5, 0.7); ev(at(S, 'L23', 5), 'heart'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'toll'); hops(ev, 0.4, 9); ev(at(S, 'S1', 3), 'sting'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'heart'); ev(at(S, 'T2', 2), 'stamp'); ev(at(S, 'T2', 2) + 0.3, 'heart'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'breath'); ev(at(S, 'S2', 2), 'heart'); };
YQ.bgmTrack = (S, tr) => { tr.fin = 3; };
YQ.ending = true;
[YZ, YA, YB, YCs, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, YN, YO, YP, YQ, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);

SZ1.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'Z1', 2), 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'Z1', 5) + k * 0.4, 'tick'); ev(at(S, 'Z1', 6), 'sparkle'); };
SZ2.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'Z2', 3) - 0.3, 'heart'); ev(at(S, 'Z2', 6), 'toll'); };
[SZ1, SZ2].forEach(sc => sc.wideDY = SS1.wideDY);
/* Muse 連絡45 rule 7: heartbeats and stings only at the cold open, the hopping white thing, "close your eyes", Miyu and the mirror (main); the shorts keep their own */
limitSE([YZ, YA, YB, YCs, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, YN, YO, YP, YQ, SS1, SST, SS2, SZ1, SZ2], { heart: [YZ, YH, YO, SST, SS2, SZ2], sting: [YG, YI, YK, SS1, SZ1] });
