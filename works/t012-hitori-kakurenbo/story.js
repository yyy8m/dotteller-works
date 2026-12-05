/* ================= 都市伝説 #012 ひとりかくれんぼ: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { aya: { name: 'アヤ', bg: ['#2c2838', '#5c5470'] }, rina: { name: 'リナ', bg: ['#3c2c1c', '#8c6c44'] }, koe: { name: '？？？', bg: ['#040306', '#1c1418'] } };
const HOOK = ['ひとりかくれんぼ', '鬼は、ぬいぐるみ'];
const PLAN_FULL = [
  { sc: HZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.2, items: ['L2', 1.0, 'L2x', 1.0, 'L3', 1.0, 'L3x', 1.0, 'L4', 1.0, 'L4x'], tr: 'blinds', td: 1.0 },
  { sc: HC, pre: 1.2, items: ['L5', 1.2, 'L6', 1.0, 'L6x', 0.8, 'A1'], tr: 'dither', td: 1.0 },
  { sc: HD, pre: 1.2, items: ['L7', 1.0, 'L7x', 1.0, 'A2', 1.0, 'L8'], tr: 'dither', td: 1.0 },
  { sc: HE, pre: 1.0, items: ['L9', 0.8, 'A3', 1.0, 'L10', 0.8, 'A4', 1.0, 'L11', 1.0, 'L11x'], tr: 'dither', td: 1.0 },
  { sc: HF, pre: 1.4, items: ['L12', 1.2, 'L13', 1.2, 'L14', 1.2, 'L15', 1.2, 'L15x'], tr: 'blinds', td: 1.0 },
  { sc: HG, pre: 1.0, items: ['L16', 1.2, 'L16x', 2.0, 'L16y'], tr: 'dither', td: 1.0 },
  { sc: HH, pre: 1.2, items: ['L17', 0.8, 'R1', 1.0, 'L18', 1.0, 'L18x'], tr: 'dither', td: 1.0 },
  { sc: HI, pre: 1.2, items: ['L19', 1.0, 'L19x', 1.2, 'L20'], tr: 'dither', td: 1.0 },
  { sc: HJ, pre: 1.5, items: ['L21', 1.2, 'L22', 0.8, 'A5', 1.4, 'L23'], tr: 'dither', td: 1.2 },
  { sc: HK, pre: 1.3, items: ['L24', 1.0, 'L24x', 1.4, 'L25', 1.2, 'L26', 1.5, 'V1'], tr: 'blinds', td: 1.2 },
  { sc: HM, pre: 1.4, items: ['L27', 1.2, 'L28', 1.0, 'L28x', 1.0, 'L29', 1.2, 'L30', 1.2, 'L31'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → 5 min, 10 min, the static stops, a splash, wet steps → mid-hook T2 (the doll is gone from the tub) → the rule, the steps circle and stop at the closet → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HF, pre: 0.1, items: ['L12', 0.2, 'L13', 0.2, 'L14', 0.2, 'L15'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: HF, pre: 0.1, items: ['L15x'], tr: 'dither', td: 0.3 },
  { sc: HG, pre: 0.1, items: ['L16', 0.2, 'L16x'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
HZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'crackle'); ev(0.3, 'wind', 3); if (S.t1 < 1e8) { ev(S.t1 + 0.2, 'drip'); ev(S.t1 + 1.4, 'drip'); } if (S.t1b < 1e8) ev(S.t1b + 0.3, 'breath'); if (S.t2 < 1e8) { ev(S.t2 + 0.2, 'heart'); ev(at(S, 'C2', 5) - 0.2, 'stamp'); ev(at(S, 'C2', 5) + 0.3, 'toll'); } };
HA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L1', 1), 'sparkle'); ev(at(S, 'L1x', 0), 'type'); for (let k = 0; k < 4; k++) ev(at(S, 'L1x', 2) + k * 0.5, 'type'); };
HB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L2', 3), 'drop'); ev(at(S, 'L2', 5), 'snap'); ev(at(S, 'L2x', 2), 'drip'); ev(at(S, 'L3', 1), 'tick'); ev(at(S, 'L3', 5), 'splash'); ev(at(S, 'L3x', 0), 'close'); ev(at(S, 'L3x', 1), 'crackle'); for (let k = 0; k < 4; k++) ev(at(S, 'L3x', 4) + k * 0.3, 'tick'); ev(at(S, 'L3x', 8), 'stab'); ev(at(S, 'L4', 3), 'door'); ev(at(S, 'L4', 6), 'splash'); ev(at(S, 'L4x', 1), 'stamp'); ev(at(S, 'L4x', 3), 'stamp'); ev(at(S, 'L4x', 5), 'burn'); };
HC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L6', 4), 'type'); ev(at(S, 'L6x', 5), 'crackle'); ev(at(S, 'L6x', 8), 'type'); ev(at(S, 'L6x', 9), 'type'); };
HD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L7', 2), 'snap'); ev(at(S, 'L7', 3), 'drop'); ev(at(S, 'L7', 7), 'drip'); for (let k = 0; k < 6; k++) ev(at(S, 'L7x', 0) + k * 1.0, 'tick'); ev(at(S, 'L8', 1), 'splash'); ev(at(S, 'L8', 2), 'close'); ev(at(S, 'L8', 3), 'crackle'); for (let k = 0; k < 5; k++) ev(at(S, 'L8', 4) + k * 0.35, 'tick'); };
HE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 4; k++) ev(at(S, 'L9', 0) + k * 0.45, 'step'); ev(at(S, 'L9', 3), 'heart'); ev(at(S, 'L10', 1), 'stab'); ev(at(S, 'L10', 2), 'drip'); ev(at(S, 'L11', 1), 'slam'); ev(at(S, 'L11x', 2), 'breath'); };
HF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 4; k++) ev(at(S, 'L12', 0) + k * 1.0, 'tick'); ev(S.tCut, 'sting'); ev(at(S, 'L14', 1) - 0.1, 'splash'); [0, 1, 2, 4, 5, 6].forEach(k => ev(at(S, 'L15', k), 'drip')); ev(at(S, 'L15x', 0), 'heart'); ev(at(S, 'L15x', 5), 'heart'); };
HG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 8; k++) ev(at(S, 'L16', 0) + k * 0.9, 'drip'); for (let k = 0; k < 4; k++) ev(at(S, 'L16x', 1) + k * 0.4, 'drip'); ev(S.tStop + 0.6, 'heart'); ev(S.tStop + 1.4, 'heart'); ev(at(S, 'L16x', 5), 'breath'); };
HH.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L17', 1), 'sparkle'); ev(at(S, 'R1', 0), 'type'); ev(at(S, 'R1', 2), 'type'); for (let k = 0; k < 4; k++) ev(at(S, 'L18', 0) + k, 'tick'); ev(at(S, 'L18x', 4), 'creak'); };
HI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L19', 2), 'drip'); ev(at(S, 'L19x', 3), 'heart'); for (let k = 0; k < 3; k++) ev(at(S, 'L20', 0) + k * 0.45, 'step'); ev(S.tE, 'sting'); };
HJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(S.tR - 1.0, 'heart'); ev(S.tR, 'sting'); ev(at(S, 'L21', 5), 'drip'); ev(at(S, 'L22', 1), 'splash'); ev(at(S, 'L22', 2), 'splash'); ev(at(S, 'L23', 1), 'wind', 2); ev(at(S, 'L23', 3), 'sparkle'); };
HK.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L24', 1), 'burn'); ev(at(S, 'L24x', 2), 'close'); ev(at(S, 'L25', 3), 'crackle'); ev(at(S, 'L25', 7), 'tick'); ev(at(S, 'L26', 1), 'creak'); ev(S.tV - 0.8, 'heart'); ev(S.tV, 'sting'); };
HM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L28', 0), 'type'); ev(at(S, 'L29', 2), 'stab'); ev(at(S, 'L29', 5), 'stamp'); ev(at(S, 'L31', 2), 'crackle'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(0.3, 'drip'); ev(at(S, 'S1', 2), 'slam'); };
SST.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'sting'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 5; k++) ev(k * 0.35, 'drip'); ev(at(S, 'S2', 2), 'heart'); };
HM.bgmTrack = (S, tr) => { tr.fin = 3; };
HM.ending = true;
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { bear(c, 270, 222, 0.6, { sew: true }); }
