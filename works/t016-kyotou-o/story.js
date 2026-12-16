/* ================= 都市伝説 #016 巨頭オ: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { sota: { name: 'ソウタ', bg: ['#1c2430', '#3c4c5c'] }, obaa: { name: '旅館のおばあさん', bg: ['#4c3c24', '#8c7444'] } };
const HOOK = ['巨頭オ', '看板の先の、頭の大きな人たち'];
const PLAN_FULL = [
  { sc: KZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KA, pre: 1.2, items: ['L1', 1.0, 'L1x', 1.0, 'L2', 1.0, 'L2x', 1.2, 'L3'], tr: 'dither', td: 1.0 },
  { sc: KB, pre: 1.2, items: ['L4', 1.4, 'L5', 1.0, 'L5x'], tr: 'blinds', td: 1.0 },
  { sc: KC, pre: 1.2, items: ['L6', 1.0, 'L6x', 0.6, 'B1'], tr: 'dither', td: 1.0 },
  { sc: KD, pre: 1.2, items: ['L7', 1.0, 'L7x', 1.0, 'L7y', 0.8, 'S1x'], tr: 'dither', td: 1.0 },
  { sc: KE, pre: 1.2, items: ['L8', 1.0, 'L8x', 1.4, 'L9', 1.4, 'L9x'], tr: 'dither', td: 1.0 },
  { sc: KF, pre: 1.2, items: ['L10', 1.0, 'L10y', 1.0, 'L10x', 0.8, 'S2', 1.2, 'L11'], tr: 'dither', td: 1.0 },
  { sc: KG, pre: 1.0, items: ['L11x', 1.4, 'L12', 1.2, 'L12x'], tr: 'dither', td: 1.0 }, // midpoint turn: the head rises
  { sc: KH, pre: 1.0, items: ['L13', 1.2, 'L13x'], tr: 'dither', td: 1.0 },
  { sc: KI, pre: 0.6, items: ['L14', 0.8, 'L14x'], tr: 'dither', td: 0.6 },
  { sc: KJ, pre: 0.8, items: ['L15', 1.0, 'L15x'], tr: 'dither', td: 1.2 },
  { sc: KK, pre: 1.6, items: ['L16', 1.0, 'L16y', 1.0, 'L16x'], tr: 'fromBlack', td: 1.0 },
  { sc: KL, pre: 1.2, items: ['L17', 1.2, 'L17x', 2.0, 'L18', 1.2, 'L18x'], tr: 'dither', td: 1.0 }, // the pause before the truth (L18)
  { sc: KM, pre: 1.2, items: ['L19', 1.0, 'L19x', 1.2, 'L20', 1.4, 'L20x'], tr: 'dither', td: 1.0 },
  { sc: KN, pre: 1.2, items: ['L21', 1.4, 'L21x', 1.8, 'L22'], tr: 'dither', td: 1.2 },
  { sc: KO, pre: 1.6, items: ['L23', 1.0, 'L23y', 1.0, 'L23x'], tr: 'dither', td: 1.2 },
  { sc: KP, pre: 1.3, items: ['L24'], tr: 'iris', td: 1.4 },
];
// Short: S1 the sign → the village is silent → mid-hook T2 heads rise from the grass → they sway, all at once → the mirror → S2 "swaying, they came closer" loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: KF, pre: 0.1, items: ['L10'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: KH, pre: 0.1, items: ['L13x'], tr: 'dither', td: 0.25 },
  { sc: KJ, pre: 0.1, items: ['L15'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: KD, pre: 0.1, items: ['S1x'], tr: 'dither', td: 0.25 },
  { sc: KF, pre: 0.1, items: ['L10', 0.2, 'S2'], tr: 'dither', td: 0.25 },
  { sc: KG, pre: 0.1, items: ['L12x'], tr: 'dither', td: 0.25 },
  { sc: KH, pre: 0.1, items: ['L13', 0.2, 'L13x'], tr: 'dither', td: 0.25 },
  { sc: KJ, pre: 0.1, items: ['L15'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
KZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 4); if (S.t1 < 1e8) { ev(S.t1 + 0.3, 'creak'); ev(at(S, 'C1', 2), 'sting'); } if (S.t2 < 1e8) ev(S.t2 + 0.3, 'heart'); };
KA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1x', 3), 'stamp'); ev(at(S, 'L2', 1), 'creak'); ev(at(S, 'L2x', 1), 'whoosh'); ev(at(S, 'L3', 0), 'toll'); };
KB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5x', 1), 'open'); ev(at(S, 'L5x', 3), 'shine'); };
KC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 0), 'sparkle'); ev(at(S, 'L6x', 1), 'step', 3); };
KD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 1), 'whoosh'); ev(at(S, 'L7x', 3), 'wind', 3); ev(at(S, 'L7y', 0), 'tick'); };
KE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 1), 'thud'); ev(at(S, 'L8x', 2), 'creak'); ev(at(S, 'L9', 0) - 0.2, 'sting'); ev(at(S, 'L9x', 1), 'whoosh'); };
KE.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L9', 0) - 1.4, at(S, 'L9', 0) + 1.6]; };
KF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 0), 'wind', 3); ev(at(S, 'L10x', 0), 'step', 4); ev(at(S, 'L11', 1), 'wind', 3); };
KG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L11x', 4), 'creak'); ev(at(S, 'L12', 2), 'heart'); ev(at(S, 'L12x', 0) - 0.2, 'sting'); };
KG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L12', 0) - 1.2, at(S, 'L12x', 0)]; };
KH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L13', 0), 'creak'); ev(at(S, 'L13', 1), 'creak'); ev(at(S, 'L13x', 2), 'toll'); };
KI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 0), 'step', 8); ev(at(S, 'L14x', 0), 'slam'); ev(at(S, 'L14x', 1), 'thump'); ev(at(S, 'L14x', 4), 'whoosh'); };
KJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L15', 0), 'wind', 3); ev(at(S, 'L15x', 0), 'stamp'); };
KK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L16', 0), 'tick'); ev(at(S, 'L16x', 1), 'open'); };
KL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0), 'drop'); ev(at(S, 'L18', 0) - 0.2, 'heart'); ev(at(S, 'L18x', 2), 'sting'); };
KM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L19x', 0), 'whoosh'); ev(at(S, 'L20', 0), 'toll'); };
KN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21x', 0), 'wind', 3); ev(at(S, 'L22', 0), 'toll'); };
KO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L23', 0), 'type'); ev(at(S, 'L23y', 0), 'stamp'); };
KP.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'wind', 4); ev(at(S, 'L24', 3), 'creak'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 2) - 0.2, 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'creak'); ev(1.0, 'creak'); ev(at(S, 'T2', 1), 'heart'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'step', 4); ev(at(S, 'S2', 2), 'heart'); };
function TITLE_DECO(c, t) { oldSign(c, 160, 220, { txt: '巨頭オ' }); }
limitSE([KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KL, KM, KN, KO, KP, SS1, SST, SS2], { heart: [KZ, KG, KL, SST, SS2], sting: [KZ, KE, KG, KL, SS1] });
