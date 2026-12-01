/* ================= 都市伝説 #010 くねくね: story plan ================= */
const EXPR = {};
['L21', 'L23'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { ani: { name: '兄', bg: ['#3c6c8c', '#8cc0e8'] }, shonen: { name: '少年', bg: ['#3c5c3c', '#8cb07c'] }, sobo: { name: '祖母', bg: ['#2c2418', '#6c5c44'] } };
const HOOK = ['くねくね', '正体がわかったら、戻れない'];
const PLAN_FULL = [
  { sc: KNZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.3, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KNA, pre: 1.2, items: ['L1', 1.0, 'L1y', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: KNB, pre: 1.2, items: ['L2', 1.0, 'L2x', 1.2, 'L2y', 0.8, 'O0', 1.0, 'L2z'], tr: 'blinds', td: 1.0 },
  { sc: KNC, pre: 1.3, items: ['L3', 1.0, 'L3x', 1.4, 'L4', 0.6, 'A1', 1.2, 'L5', 1.0, 'L5x', 1.2, 'L6', 1.0, 'L6x', 1.0, 'L6y', 1.2, 'L7', 0.6, 'A2'], tr: 'dither', td: 1.0 },
  { sc: KND, pre: 0.8, items: ['L8', 1.0, 'L8x', 1.6, 'L9', 1.4, 'L9x', 0.8, 'B1', 1.4, 'L10', 1.0, 'A3', 1.4, 'L11', 1.0, 'L11x'], tr: 'blinds', td: 0.4 },
  { sc: KNH0, pre: 0, items: [], tr: 'dither', td: 0.3 },
  { sc: KNE, pre: 1.0, items: ['L12', 0.8, 'O1', 1.2, 'L13', 1.0, 'L13x'], tr: 'dither', td: 1.0 },
  { sc: KNF, pre: 1.3, items: ['L14', 1.4, 'L14x', 1.6, 'L15', 0.8, 'O2', 1.2, 'L16', 1.2, 'L17'], tr: 'dither', td: 1.0 },
  { sc: KNG, pre: 1.3, items: ['L18', 0.8, 'O3', 1.2, 'L18x', 1.2, 'L19', 1.0, 'L19x', 1.6, 'L20', 1.2, 'L20x', 1.2, 'L21'], tr: 'blinds', td: 1.0 },
  { sc: KNI, pre: 1.2, items: ['L22', 1.4, 'L23'], tr: 'dither', td: 1.2 },
  { sc: KNJ, pre: 1.2, items: ['L24', 1.0, 'L24x', 1.2, 'L25', 1.0, 'L25x', 1.0, 'L26', 1.0, 'L26y', 1.0, 'L26x'], tr: 'dither', td: 1.2 },
  { sc: KNM, pre: 1.2, items: ['L27', 1.0, 'L28', 1.4, 'L29'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the brother stops, the thing twists, no wind → he lifts the binoculars → mid-hook T2 (his hands shake) → "What did you see?" "Don't look." → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: KNC, pre: 0.1, items: ['L4', 0.1, 'A1', 0.2, 'L5', 0.1, 'L5x', 0.2, 'L6'], tr: 'dither', td: 0.3 },
  { sc: KND, pre: 0.1, items: ['L8', 0.1, 'L8x', 0.4, 'T2', 0.3, 'B1', 0.3, 'L10', 0.2, 'A3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
KNZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); for (let k = 0; k < 4; k++) ev(0.8 + k * 0.9, 'tick'); ev(at(S, 'C1', 2), 'heart'); ev(at(S, 'C2', 0) - 0.2, 'sting'); ev(at(S, 'C2', 3) + 0.4, 'toll'); };
KNA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(0.4 + k * 0.4, 'type'); ev(at(S, 'L1y', 2), 'sting'); ev(at(S, 'L1x', 0), 'whoosh'); };
KNB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(at(S, 'L2', 0) + k * 0.5, 'step'); ev(at(S, 'L2x', 1), 'sparkle'); ev(at(S, 'L2y', 0), 'wind'); ev(at(S, 'O0', 0) - 0.3, 'heart'); };
KNC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(at(S, 'L3', 0) + k * 0.5, 'step'); ev(at(S, 'L3x', 1), 'sting'); ev(at(S, 'L4', 0), 'step'); ev(at(S, 'L5', 2), 'heart'); ev(at(S, 'L5x', 0), 'creak'); ev(at(S, 'L5x', 3), 'creak'); ev(at(S, 'L6y', 0), 'toll'); ev(at(S, 'L7', 0), 'breath'); };
KND.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L8', 0), 'snap'); for (let k = 0; k < 3; k++) ev(at(S, 'L8x', 1) + k * 0.4, 'tick'); ev(at(S, 'L8x', 2) + 0.2, 'sting'); ev(at(S, 'T2', 0), 'heart'); ev(at(S, 'L9', 0), 'heart'); ev(at(S, 'L9x', 0), 'heart'); ev(at(S, 'L10', 0), 'breath'); ev(at(S, 'L11', 3), 'breath'); };
KNH0.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'sting'); ev(1.4, 'heart'); ev(2.4, 'heart'); };
KNE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 8; k++) ev(at(S, 'L12', 0) + k * 0.22, 'step'); ev(at(S, 'L13', 0), 'snap'); for (let k = 0; k < 8; k++) ev(at(S, 'L13x', 0) + k * 0.3, 'slam'); };
KNF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L14', 4), 'breath'); ev(at(S, 'L14x', 0), 'creak'); ev(at(S, 'L14x', 2), 'heart'); ev(at(S, 'L15', 0), 'drip'); ev(at(S, 'L16', 2), 'sting'); ev(at(S, 'L17', 0), 'toll'); };
KNG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L18', 0), 'door'); ev(at(S, 'L18x', 1), 'toll'); ev(at(S, 'L19', 0), 'whoosh'); ev(at(S, 'L20', 1), 'heart'); ev(at(S, 'L20', 2), 'heart'); ev(at(S, 'L21', 0), 'sting'); };
KNI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L22', 1), 'creak'); ev(at(S, 'L23', 0), 'wind', 3); };
KNJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 3; k++) ev(at(S, 'L24', 3 + k) - 0.2, 'whoosh'); ev(at(S, 'L24x', 0), 'wind'); ev(at(S, 'L25', 0), 'heart'); ev(at(S, 'L26', 1), 'sting'); ev(at(S, 'L26y', 2), 'whoosh'); };
KNM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); for (let k = 0; k < 4; k++) ev(0.8 + k * 1.1, 'tick'); ev(at(S, 'L28', 0), 'heart'); ev(at(S, 'L29', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(at(S, 'S1', 2), 'heart'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'wind', 3); };
KNM.bgmTrack = (S, tr) => { tr.fin = 3; };
KNM.ending = true;
[KNZ, KNA, KNB, KNC, KND, KNH0, KNE, KNF, KNG, KNI, KNJ, KNM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { kune(c, t, 270, 214, { s: 0.6 }); }
