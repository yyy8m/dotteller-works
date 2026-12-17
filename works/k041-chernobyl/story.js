/* ================= 記録 #041 チェルノブイリ原子力発電所事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { akimov: { name: 'アキーモフ（班長）', bg: BG_CTRL }, bryukhanov: { name: 'ブリュハーノフ所長（電話）', bg: BG_DARK } };
const HOOK = ['チェルノブイリ原発事故', '止めるボタンが、引き金に'];
const PLAN_FULL = [
  { sc: KZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.2, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.0, 'L4', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: KB, pre: 1.3, items: ['L6', 1.0, 'L7', 1.0, 'L8', 1.0, 'L9', 1.0, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: KC, pre: 1.3, items: ['L11', 1.0, 'L12', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: KD, pre: 1.3, items: ['L14', 1.0, 'L15', 1.4, 'L16', 1.2, 'L17', 1.0, 'L18', 1.2, 'L19'], tr: 'dither', td: 1.2 }, // midpoint: the button that started it
  { sc: KE, pre: 1.3, items: ['L20', 1.0, 'L21', 1.0, 'L22', 1.0, 'L23', 0.5, 'BR1', 1.0, 'L24', 1.0, 'L25'], tr: 'dither', td: 1.0 },
  { sc: KF, pre: 1.3, items: ['L26', 1.0, 'L27', 1.0, 'L28'], tr: 'blinds', td: 1.0 },
  { sc: KG, pre: 1.3, items: ['L29', 1.0, 'L30', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: KH, pre: 1.3, items: ['L32', 1.0, 'L33', 1.0, 'L34'], tr: 'dither', td: 1.0 },
  { sc: KI, pre: 1.3, items: ['L35', 1.0, 'L36', 0.6, 'AK1', 1.4, 'L37'], tr: 'dither', td: 1.2 },
  { sc: KJ, pre: 1.3, items: ['L38', 1.0, 'L39', 1.0, 'L40'], tr: 'dither', td: 1.0 },
  { sc: KK, pre: 2.0, items: ['L41', 1.6, 'L42', 1.2, 'L43'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: KL, pre: 1.3, items: ['L44', 1.0, 'L45', 1.0, 'L46'], tr: 'dither', td: 1.0 },
  { sc: KM, pre: 1.3, items: ['L47', 1.2, 'L48'], tr: 'iris', td: 1.4 },
];
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: KD, pre: 0.1, items: ['L17', 0.2, 'L18'], tr: 'dither', td: 0.3 },
  { sc: KE, pre: 0.1, items: ['BR1'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: KZ, pre: 0.1, items: ['C1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: KD, pre: 0.1, items: ['L17', 0.2, 'L18'], tr: 'dither', td: 0.3 },
  { sc: KE, pre: 0.1, items: ['L23', 0.2, 'BR1'], tr: 'dither', td: 0.3 },
  { sc: KF, pre: 0.1, items: ['L27'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
KZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'C0', 4), 'tick'); ev(at(S, 'C1', 1), 'slam'); ev(at(S, 'C1', 1) + 0.3, 'heart'); ev(at(S, 'C2', 2), 'thunder'); ev(at(S, 'C2', 3), 'siren'); ev(at(S, 'C2', 4), 'sting'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'tick'); ev(at(S, 'S1', 4), 'slam'); ev(at(S, 'S1', 4) + 0.3, 'siren'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'T2', 2), 'thunder'); ev(at(S, 'T2', 2) + 0.2, 'crackle', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'crackle', 2); ev(at(S, 'S2', 2), 'heart'); };
function TITLE_DECO(c, t) { }
[KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KL, KM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
limitSE([KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KL, KM, SS1, SST, SS2], { heart: [KZ, KD, KK, SS2], sting: [KZ, KD, KE, KA] });
