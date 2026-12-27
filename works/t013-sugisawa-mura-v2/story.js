/* ================= 都市伝説 #013 杉沢村（作り直し・台本 v7）: story plan ================= */
const EXPR = {};
const HOOK = ['杉沢村', '命の保証はない'];
// midpoint turn: UF (the old calendar matches next month, 「6人目」); the pause before the truth: 2.6 s before L39 (Kenji in the photo)
const PLAN_FULL = [
  { sc: UZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: UA, pre: 1.2, items: ['L1', 1.2, 'L2'], tr: 'dither', td: 1.0 },
  { sc: UB, pre: 1.2, items: ['L3', 0.8, 'L4', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: UC, pre: 1.2, items: ['L6', 1.0, 'L6b', 1.2, 'L7'], tr: 'dither', td: 1.0 },
  { sc: UD, pre: 1.0, items: ['L8', 1.0, 'L9', 0.8, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: UE, pre: 1.0, items: ['L12', 1.0, 'L12b', 1.0, 'L13', 1.2, 'L14'], tr: 'blinds', td: 1.0 },
  { sc: UF, pre: 1.2, items: ['L15', 1.2, 'L16', 1.0, 'L16b', 1.2, 'L17', 1.2, 'L18'], tr: 'dither', td: 1.0 },
  { sc: UG, pre: 1.0, items: ['L19', 1.0, 'L20', 1.0, 'L21', 1.2, 'L22'], tr: 'blinds', td: 1.0 },
  { sc: UH, pre: 1.6, items: ['L23', 1.0, 'L23b', 1.2, 'L24', 1.0, 'L25'], tr: 'dither', td: 1.2 },
  { sc: UI, pre: 1.2, items: ['L26', 1.0, 'L27', 0.8, 'L28', 1.0, 'L29', 1.0, 'L30', 1.2, 'L30b', 1.2, 'L31'], tr: 'dither', td: 1.0 },
  { sc: UJ, pre: 1.6, items: ['L32', 0.8, 'L33', 0.8, 'L34'], tr: 'blinds', td: 1.2 },
  { sc: UK, pre: 1.4, items: ['L35', 1.0, 'L35b', 1.2, 'L36', 1.2, 'L37'], tr: 'dither', td: 1.0 },
  { sc: UL, pre: 1.2, items: ['L38', 2.6, 'L39', 1.4, 'L40', 1.6, 'L40b'], tr: 'dither', td: 1.2 },
  { sc: UM, pre: 1.6, items: ['L41', 1.0, 'L41b', 1.2, 'L42', 1.0, 'L43', 1.6, 'L44'], tr: 'iris', td: 1.4 },
];
// Short / TikTok (連絡130): the hook (Kenji not found, the photo) → the sign → the calendar 「6人目」 (mid hook) → a figure in each window →
// the prints inside the glass → five faces → S2 (the faces increase; tomorrow is the 14th) loops into S1. Kenji's fate is not told.
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: UD, pre: 0.1, items: ['L8'], tr: 'dither', td: 0.3 },
  { sc: UF, pre: 0.1, items: ['L17'], tr: 'dither', td: 0.3 },
  { sc: UG, pre: 0.1, items: ['L20', 0.2, 'L22'], tr: 'dither', td: 0.3 },
  { sc: UI, pre: 0.1, items: ['L27'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
UZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(at(S, 'C0', 2), 'heart'); ev(at(S, 'C1', 1), 'flash'); ev(at(S, 'C2', 1), 'sting'); };
UA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 1), 'toll'); ev(at(S, 'L1', 3), 'wind', 2); ev(at(S, 'L1', 5), 'creak'); ev(at(S, 'L2', 0), 'whoosh'); };
UB.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 3; k++) ev(at(S, 'L3', 2) + k * 0.5, 'tick'); ev(at(S, 'L5', 1), 'type'); ev(at(S, 'L5', 4), 'type'); };
UC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 0), 'door'); ev(at(S, 'L6b', 0), 'wind', 2); ev(at(S, 'L7', 1), 'crackle'); ev(at(S, 'L7', 4), 'toll'); };
UD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 2), 'creak'); ev(at(S, 'L9', 2), 'flash'); for (let k = 0; k < 4; k++) ev(at(S, 'L11', 1) + k * 0.4, 'step'); ev(at(S, 'L11', 4), 'snap'); };
UE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 1), 'wind', 2); for (let k = 0; k < 5; k++) ev(at(S, 'L12b', 0) + k * 0.6, 'step'); ev(at(S, 'L13', 2), 'creak'); ev(at(S, 'L14', 0), 'drip'); };
UF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L16', 1), 'heart'); ev(at(S, 'L16b', 1), 'tick'); ev(at(S, 'L16b', 3), 'tick'); ev(at(S, 'L17', 0), 'drip'); ev(at(S, 'L17', 3), 'sting'); };
UG.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 2; k++) ev(at(S, 'L19', 1) + k * 0.7, 'step'); for (let k = 0; k < 6; k++) ev(at(S, 'L19', 4) + k * 0.22, 'step'); ev(at(S, 'L20', 0), 'door'); ev(at(S, 'L21', 0), 'crackle'); for (let k = 0; k < 4; k++) ev(at(S, 'L22', 0) + k * 0.3, 'thump'); ev(at(S, 'L22', 2), 'sting'); };
UH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L23', 2), 'sparkle'); ev(at(S, 'L24', 0), 'door'); ev(at(S, 'L25', 0), 'wind', 2); };
UI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L27', 1), 'heart'); ev(at(S, 'L29', 3), 'snap'); ev(at(S, 'L30', 1), 'creak'); ev(at(S, 'L30b', 0), 'type'); };
UJ.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 3; k++) ev(at(S, 'L32', 1) + k * 0.5, 'tick'); ev(at(S, 'L34', 1), 'slam'); ev(at(S, 'L34', 1) + 0.2, 'thud'); };
UK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L35', 0), 'door'); ev(at(S, 'L36', 1), 'sting'); ev(at(S, 'L37', 0), 'drip'); };
UL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 2), 'shine'); ev(at(S, 'L39', 1), 'heart'); ev(at(S, 'L40', 0), 'toll'); };
UM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 1), 'tick'); ev(at(S, 'L42', 3), 'heart'); ev(at(S, 'L44', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'sting'); ev(at(S, 'S1', 2), 'flash'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'heart'); ev(at(S, 'S2', 2), 'toll'); };
UM.bgmTrack = (S, tr) => { tr.fin = 3; };
UM.ending = true;
[UZ, UA, UB, UC, UD, UE, UF, UG, UH, UI, UJ, UK, UL, UM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { torii(c, 272, 224, { s: 0.6, skull: true }); }
limitSE([UZ, UA, UB, UC, UD, UE, UF, UG, UH, UI, UJ, UK, UL, UM, SS1, SS2], { heart: [UZ, UF, UI, UL, UM, SS2], sting: [UZ, UF, UG, UK, SS1] });
