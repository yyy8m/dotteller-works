/* ================= 都市伝説 #013 杉沢村: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { kenji: { name: 'ケンジ', bg: ['#2c2c1c', '#6c5c34'] }, yui: { name: 'ユイ', bg: ['#2c2838', '#5c5470'] } };
const HOOK = ['杉沢村', '地図から消えた村'];
const PLAN_FULL = [
  { sc: UZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: UA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: UB, pre: 1.2, items: ['L2', 1.0, 'L2x'], tr: 'dither', td: 1.0 },
  { sc: UC, pre: 1.2, items: ['L3', 1.0, 'L3x', 1.2, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: UD, pre: 1.2, items: ['L5', 1.0, 'L5y', 1.0, 'L5x', 0.6, 'K1', 0.6, 'Y1'], tr: 'dither', td: 1.0 },
  { sc: UE, pre: 1.2, items: ['L6y', 1.0, 'L6', 1.0, 'L6x', 1.0, 'L7', 0.6, 'K2', 0.8, 'L7x', 1.0, 'L8'], tr: 'dither', td: 1.0 },
  { sc: UF, pre: 1.2, items: ['L9', 1.0, 'L9x', 0.6, 'Y2', 1.0, 'L10', 2.0, 'L11', 1.0, 'L11x'], tr: 'dither', td: 1.0 },
  { sc: UG, pre: 0.8, items: ['L12', 1.0, 'L12x', 1.0, 'L13', 0.6, 'K3'], tr: 'blinds', td: 0.8 },
  { sc: UH, pre: 0.8, items: ['L14', 1.2, 'L14x', 1.2, 'L15', 1.2, 'L16'], tr: 'dither', td: 1.0 },
  { sc: UI, pre: 1.3, items: ['L17', 1.0, 'L18', 0.6, 'K4', 1.5, 'L18x', 1.2, 'L19'], tr: 'dither', td: 1.0 },
  { sc: UJ, pre: 1.3, items: ['L20', 0.6, 'Y3', 1.0, 'L21', 1.2, 'L21y', 1.5, 'L21x'], tr: 'blinds', td: 1.2 },
  { sc: UK, pre: 2.0, items: ['L22', 1.8, 'L23', 1.0, 'L23y', 1.0, 'L23x'], tr: 'dither', td: 1.2 },
  { sc: UM, pre: 1.3, items: ['L24', 1.0, 'L24x', 1.2, 'L25', 1.2, 'L26'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 the warning, through the torii → the cold air → the ruins, the knocking → mid-hook T2 (the windows light up) → a figure in each window, the hands on the glass, inside → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: UF, pre: 0.1, items: ['L9', 0.2, 'L11', 0.2, 'L11x'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: UG, pre: 0.1, items: ['L12x', 0.2, 'L13', 0.2, 'K3'], tr: 'dither', td: 0.3 },
  { sc: UH, pre: 0.1, items: ['L14', 0.2, 'L14x'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
UZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); ev(at(S, 'C0', 1), 'heart'); ev(at(S, 'C1', 1), 'creak'); ev(at(S, 'C1', 3), 'sting'); ev(at(S, 'C2', 1) - 0.1, 'stamp'); ev(at(S, 'C2', 1) + 0.3, 'toll'); };
UA.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 4; k++) ev(at(S, 'L1', 2) + k * 0.8, 'tick'); ev(at(S, 'L1', 5), 'toll'); ev(at(S, 'L1x', 1), 'type'); ev(at(S, 'L1x', 2), 'type'); ev(at(S, 'L1x', 3), 'whoosh'); };
UB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L2', 0), 'wind', 2); ev(at(S, 'L2', 1), 'heart'); ev(at(S, 'L2', 3), 'breath'); ev(at(S, 'L2x', 0), 'creak'); ev(at(S, 'L2x', 3), 'sting'); };
UC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L3', 0), 'crackle'); ev(at(S, 'L3', 3), 'crackle'); for (let k = 1; k <= 3; k++) ev(at(S, 'L3x', k) - 0.2, 'whoosh'); ev(at(S, 'L3x', 4), 'toll'); ev(at(S, 'L4', 0), 'sparkle'); };
UD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L5', 0), 'sparkle'); ev(at(S, 'L5', 3), 'door'); ev(at(S, 'L5y', 0), 'wind', 2); ev(at(S, 'L5y', 0) + 6, 'splash'); ev(at(S, 'L5x', 0), 'tick'); ev(at(S, 'Y1', 0), 'heart'); };
UE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L6y', 0) + 0.6, 'crackle'); ev(at(S, 'L6y', 2), 'type'); ev(at(S, 'L6', 3), 'sting'); ev(at(S, 'L6x', 2), 'creak'); ev(at(S, 'L6x', 4), 'heart'); ev(at(S, 'L7', 2), 'heart'); ev(at(S, 'L7x', 2), 'flash'); for (let k = 0; k < 4; k++) ev(at(S, 'L8', 0) + k * 0.5, 'step'); ev(at(S, 'L8', 1), 'wind', 2); ev(at(S, 'L8', 2), 'breath'); };
UF.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 4; k++) ev(at(S, 'L9', 0) + k * 0.6, 'step'); ev(at(S, 'L9', 2), 'creak'); ev(at(S, 'L9x', 1), 'drip'); ev(at(S, 'L10', 1), 'snap'); ev(at(S, 'L10', 3), 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L11', 2) + k * 0.7, 'thump'); ev(at(S, 'L11x', 2), 'heart'); ev(at(S, 'L11x', 2) + 0.8, 'heart'); };
UG.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 6; k++) ev(at(S, 'L12', 0) + k * 0.25, 'step'); for (let k = 0; k < 8; k++) ev(at(S, 'L12', 2) + k * 0.45, 'tick'); ev(at(S, 'L12x', 0), 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L13', 0) + k * 0.22, 'step'); ev(at(S, 'L13', 2), 'slam'); ev(at(S, 'L13', 3), 'tick'); ev(at(S, 'K3', 0), 'heart'); };
UH.sfx = (S, ev0) => { const ev = EV(ev0); [0, 1, 2].forEach(k => ev(at(S, 'L14', k), 'thud')); for (let k = 0; k < 5; k++) ev(at(S, 'L14', 3) + k * 0.33, 'slam'); ev(at(S, 'L14x', 1), 'sting'); ev(at(S, 'L15', 0), 'whoosh'); ev(at(S, 'L16', 0), 'sparkle'); };
UI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L17', 0), 'wind', 2); for (let k = 0; k < 4; k++) ev(at(S, 'L17', 1) + k * 0.5, 'step'); ev(at(S, 'L18', 1), 'type'); ev(at(S, 'L18x', 3), 'heart'); ev(at(S, 'L18x', 4), 'sting'); ev(at(S, 'L19', 0), 'type'); ev(at(S, 'L19', 2), 'sting'); };
UJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L20', 1), 'type'); ev(at(S, 'L20', 2), 'type'); ev(at(S, 'L21', 0), 'door'); ev(at(S, 'L21', 2), 'sting'); ev(at(S, 'L21y', 1), 'heart'); ev(at(S, 'L21x', 2), 'heart'); ev(at(S, 'L21x', 3), 'sting'); };
UK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L22', 0), 'toll'); ev(at(S, 'L23', 3), 'stamp'); ev(at(S, 'L23y', 0), 'whoosh'); ev(at(S, 'L23x', 0), 'type'); };
UM.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); ev(at(S, 'L25', 0), 'toll'); ev(at(S, 'L26', 2), 'sparkle'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'sting'); ev(at(S, 'S1', 3), 'wind', 2); for (let k = 0; k < 3; k++) ev(at(S, 'S1', 3) + k * 0.5, 'step'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'heart'); for (let k = 0; k < 8; k++) ev(at(S, 'T2', 1) + k * 0.4, 'tick'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'wind', 2); ev(at(S, 'S2', 1), 'creak'); ev(at(S, 'S2', 2), 'heart'); };
UM.bgmTrack = (S, tr) => { tr.fin = 3; };
UM.ending = true;
[UZ, UA, UB, UC, UD, UE, UF, UG, UH, UI, UJ, UK, UM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { torii(c, 272, 224, { s: 0.6, skull: true }); }
