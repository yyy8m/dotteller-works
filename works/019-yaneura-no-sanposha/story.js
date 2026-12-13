/* ================= 文庫 #019 屋根裏の散歩者: story plan ================= */
const EXPR = {};
['L46', 'L66'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { saburo: { name: '郷田三郎', bg: ['#0c0c14', '#2c2c44'] }, akechi: { name: '明智小五郎', bg: ['#0c1418', '#2c4c4c'] }, endo: { name: '遠藤', bg: ['#1c1418', '#4c3c44'] }, kitamura: { name: '北村', bg: ['#141c24', '#3c4c5c'] } };
const HOOK = ['屋根裏の散歩者', '天井の節穴から、毒を'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.0, items: ['L1', 0.8, 'L2', 0.8, 'L3', 0.8, 'L4', 0.6, 'SA1', 0.6, 'L5'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 1.0, items: ['L6', 0.8, 'L7', 0.6, 'SA2', 0.8, 'L8', 0.8, 'L9', 0.8, 'L10'], tr: 'dither', td: 1.0 },
  { sc: YC, pre: 1.2, items: ['L11', 0.8, 'L12', 0.8, 'L13', 0.8, 'L14', 0.5, 'SA3', 0.8, 'L15', 0.8, 'L16'], tr: 'blinds', td: 1.0 },
  { sc: YD, pre: 1.0, items: ['L17', 0.6, 'SA4', 0.8, 'L18', 0.8, 'L19', 0.8, 'L20', 0.8, 'L21', 0.8, 'L22', 0.8, 'L23'], tr: 'dither', td: 1.0 },
  { sc: YE, pre: 1.2, items: ['L24', 0.8, 'L25', 0.8, 'L26', 0.8, 'L27', 1.0, 'L28', 0.8, 'L29'], tr: 'dither', td: 1.0 },
  { sc: YF, pre: 1.6, items: ['L30', 1.0, 'L31', 0.8, 'L32', 0.5, 'EN1', 0.8, 'L33', 0.6, 'SA5', 0.8, 'L34', 0.8, 'L35', 0.8, 'L36'], tr: 'iris', td: 1.2 },
  { sc: YG, pre: 1.0, items: ['L37', 0.8, 'L38', 0.5, 'SA6', 0.8, 'L39', 0.8, 'L40'], tr: 'dither', td: 1.0 },
  { sc: YH, pre: 1.5, items: ['L41', 0.8, 'L42', 0.8, 'L43', 1.0, 'L44', 0.8, 'L45', 1.0, 'L46', 1.2, 'SA7', 0.8, 'L47', 0.8, 'L48'], tr: 'blinds', td: 1.0 },
  { sc: YI, pre: 1.0, items: ['L49', 0.6, 'SA8', 0.8, 'L50', 0.5, 'AK1', 0.8, 'L51'], tr: 'dither', td: 1.0 },
  { sc: YJ, pre: 1.0, items: ['L52', 0.5, 'KI1', 0.6, 'AK2', 0.8, 'L53', 0.8, 'L54', 0.5, 'AK3', 0.6, 'L55', 0.6, 'AK4'], tr: 'dither', td: 1.0 },
  { sc: YK, pre: 1.2, items: ['L56', 0.8, 'L57', 0.8, 'L58', 0.8, 'L59', 0.5, 'AK5', 0.6, 'L60', 0.5, 'AK6'], tr: 'dither', td: 1.0 },
  { sc: YL, pre: 1.6, items: ['AK7', 0.6, 'L61', 0.5, 'AK8', 0.8, 'L62', 1.4, 'AK9', 0.8, 'L63', 0.8, 'L64', 1.0, 'L65'], tr: 'iris', td: 1.2 },
  { sc: YM, pre: 1.2, items: ['AK10', 1.0, 'L66', 1.2, 'L67'], tr: 'dither', td: 1.4 },
];
// Short / TikTok: S1 (a man walks the attic; below the knothole, a sleeping mouth) → the string lines up → "drip poison from the knothole" → mid-hook T2 (he stole the bottle; now he waits) → the night: the mouth is there again, the drops → S2 "and above that man's head, too," loops into S1 (cut before the death)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YE, pre: 0.1, items: ['L28', 0.2, 'L29'], tr: 'dither', td: 0.3 },
  { sc: YF, pre: 0.1, items: ['L30', 0.2, 'SA5'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: YH, pre: 0.1, items: ['L41', 0.2, 'L42', 0.2, 'L43'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = f => (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; f(S, ev); };
YZ.sfx = EV((S, ev) => { ev(0.3, 'wind', 2); for (let k = 0; k < 6; k++) ev(0.6 + k * 0.5, 'creak'); ev(S.t1 + 0.4, 'breath'); ev(S.t2 + 1.8, 'drip'); ev(S.t2 + 2.6, 'sting'); });
YA.sfx = EV((S, ev) => { ev(at(S, 'L1', 1), 'tick'); for (let k = 0; k < 5; k++) ev(at(S, 'L2', 0) + k * 1.1 + 0.5, 'snap'); ev(at(S, 'L3', 2), 'drop'); for (let k = 0; k < 6; k++) ev(at(S, 'L4', 0) + k * 0.5, 'step'); ev(at(S, 'L5', 0), 'breath'); });
YB.sfx = EV((S, ev) => { ev(at(S, 'L6', 0), 'door'); ev(at(S, 'L7', 1), 'sparkle'); ev(at(S, 'SA2', 0), 'shine'); ev(at(S, 'L8', 1), 'clang'); ev(at(S, 'L9', 1), 'type'); ev(at(S, 'L9', 2), 'whoosh'); ev(at(S, 'L9', 3), 'whoosh'); ev(at(S, 'L10', 1), 'breath'); });
YC.sfx = EV((S, ev) => { ev(at(S, 'L11', 0), 'door'); ev(at(S, 'L12', 3), 'thump'); for (let k = 0; k < 3; k++) ev(at(S, 'L13', 2) + k * 0.35, 'creak'); ev(at(S, 'L14', 2), 'thud'); ev(at(S, 'L14', 2) + 0.1, 'fall', 0.8); ev(at(S, 'SA3', 0), 'breath'); ev(at(S, 'L16', 1), 'shine'); });
YD.sfx = EV((S, ev) => { ev(at(S, 'L17', 0), 'wind', 2); ev(at(S, 'SA4', 0) + 0.2, 'sparkle'); for (let k = 0; k < 6; k++) ev(at(S, 'L18', 0) + k * 0.6, 'creak'); ev(at(S, 'L19', 1), 'whoosh'); ev(at(S, 'L20', 0), 'close'); ev(at(S, 'L21', 2), 'snap'); ev(at(S, 'L22', 1), 'heart'); ev(at(S, 'L23', 2), 'sparkle'); });
YE.sfx = EV((S, ev) => { ev(at(S, 'L24', 1), 'shine'); ev(at(S, 'L25', 1), 'creak'); ev(at(S, 'L26', 0), 'breath'); ev(at(S, 'L27', 2), 'tick'); ev(at(S, 'L28', 1), 'drip'); ev(at(S, 'L29', 0), 'whoosh'); ev(at(S, 'L29', 3), 'sting'); });
YF.sfx = EV((S, ev) => { ev(at(S, 'L30', 0), 'heart'); ev(at(S, 'L30', 1), 'stamp'); ev(at(S, 'L31', 2), 'heart'); ev(at(S, 'L32', 1), 'door'); ev(at(S, 'L33', 0), 'sparkle'); ev(at(S, 'L33', 2), 'sting'); ev(at(S, 'SA5', 0), 'heart'); ev(at(S, 'L34', 0), 'close'); ev(at(S, 'L34', 1), 'stamp'); ev(at(S, 'L35', 1), 'creak'); ev(at(S, 'L35', 2), 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'L36', 1) + k * 0.8, 'drip'); });
YG.sfx = EV((S, ev) => { ev(at(S, 'L37', 2), 'heart'); ev(at(S, 'L38', 1), 'breath'); ev(at(S, 'L39', 0) + 0.6, 'stamp'); for (let k = 0; k < 6; k++) ev(at(S, 'L40', 0) + k * 0.6, 'creak'); });
YH.sfx = EV((S, ev) => { ev(at(S, 'L41', 1), 'creak'); for (let k = 0; k < 4; k++) ev(at(S, 'L42', 0) + k * 0.8, 'heart'); ev(at(S, 'L42', 3), 'sting'); ev(at(S, 'L43', 1), 'drip'); ev(at(S, 'L43', 1) + 0.4, 'drip'); ev(at(S, 'L43', 1) + 0.8, 'drip'); ev(at(S, 'L45', 1), 'creak'); ev(at(S, 'L46', 1), 'heart'); ev(at(S, 'L47', 0) + 1.8, 'drop'); ev(at(S, 'L48', 1), 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'L48', 2) + k * 0.6, 'creak'); });
YI.sfx = EV((S, ev) => { ev(at(S, 'L49', 0) + 0.8, 'stamp'); for (let k = 0; k < 5; k++) ev(at(S, 'L49', 0) + 1.2 + k * 0.5, 'step'); ev(at(S, 'SA8', 0), 'shine'); ev(at(S, 'L50', 1), 'door'); for (let k = 0; k < 8; k++) ev(at(S, 'L51', 0) + k * 0.6, 'step'); });
YJ.sfx = EV((S, ev) => { ev(at(S, 'L52', 0), 'door'); ev(at(S, 'KI1', 1) + 0.3, 'siren'); ev(at(S, 'AK2', 0) - 0.3, 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L53', 1) + k * 0.5, 'thump'); ev(at(S, 'L54', 1), 'snap'); ev(at(S, 'L55', 1), 'heart'); ev(at(S, 'AK4', 0) - 0.3, 'sting'); });
YK.sfx = EV((S, ev) => { for (let k = 0; k < 6; k++) ev(at(S, 'L56', 0) + k * 0.6, 'step'); ev(at(S, 'L57', 1), 'door'); ev(at(S, 'L58', 0) + 0.3, 'sting'); ev(at(S, 'L59', 0) + 0.5, 'heart'); ev(at(S, 'AK5', 0), 'breath'); ev(at(S, 'L60', 0), 'thump'); });
YL.sfx = EV((S, ev) => { ev(at(S, 'AK7', 1), 'shine'); ev(at(S, 'L61', 1), 'heart'); ev(at(S, 'AK8', 0) - 0.2, 'sting'); ev(at(S, 'L62', 1), 'tick'); ev(at(S, 'AK9', 3), 'stamp'); for (let k = 0; k < 4; k++) ev(at(S, 'L63', 0) + k * 0.6, 'creak'); ev(at(S, 'L64', 1), 'drop'); ev(at(S, 'L65', 1), 'heart'); });
YL.bgmTrack = (S, tr) => { tr.mute = [at(S, 'AK9', 0) - 1.6, at(S, 'AK9', 0) + 0.2]; };
YM.sfx = EV((S, ev) => { ev(at(S, 'L66', 0) + 0.5, 'door'); ev(at(S, 'L67', 0), 'wind', 3); ev(at(S, 'L67', 1), 'creak'); ev(S.tEnd, 'end'); });
YM.bgmTrack = (S, tr) => { tr.fin = 3; };
SS1.sfx = EV((S, ev) => { ev(0.1, 'sting'); ev(0.4, 'creak'); });
SST.sfx = EV((S, ev) => { ev(0.1, 'sting'); });
SS2.sfx = EV((S, ev) => { ev(0.2, 'creak'); ev(0.8, 'heart'); });
[YZ, YA, YB, YC, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
YM.ending = true;
/* Muse 連絡45 rule 7: heartbeats and stings only at the cold open, the murderous idea, that night and the truth (main); the short keeps its own */
limitSE([YZ, YA, YB, YC, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM, SS1, SST, SS2], { heart: [YF, YH, YL, SS2], sting: [YZ, YH, YK, SS1, SST] });
