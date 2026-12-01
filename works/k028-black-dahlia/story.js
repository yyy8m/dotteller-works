/* ================= 記録 #028 ブラック・ダリア事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { hannin: { name: '犯人を名乗る男', bg: ['#06060a', '#1c1c2c'] }, hodel: { name: 'ジョージ・ホーデル', bg: ['#0c0c10', '#2c2c34'] }, betty: { name: 'ベティ・バーシンガー', bg: ['#5c6c7c', '#a8b4bc'] } };
const HOOK = ['ブラック・ダリア事件', '犯人を名乗る男から、新聞社に電話'];
const PLAN_FULL = [
  { sc: BDZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.3, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: BDA, pre: 1.3, items: ['L1', 1.0, 'L3', 1.1, 'L4', 1.2, 'L5', 1.0, 'L6'], tr: 'dither', td: 1.0 },
  { sc: BDB, pre: 1.2, items: ['L7', 1.0, 'L8', 1.1, 'L9', 1.0, 'L10', 1.0, 'L11', 1.2, 'L11b'], tr: 'blinds', td: 1.0 },
  { sc: BDC, pre: 1.2, items: ['L12', 1.0, 'L13', 1.2, 'L14'], tr: 'dither', td: 1.0 },
  { sc: BDD, pre: 1.2, items: ['L15', 1.0, 'L16', 1.0, 'L17'], tr: 'dither', td: 1.0 },
  { sc: BDE, pre: 1.2, items: ['L18', 1.0, 'L19', 1.0, 'L20', 1.4, 'L21'], tr: 'blinds', td: 1.0 },
  { sc: BDF, pre: 1.3, items: ['L22', 0.8, 'B1', 1.0, 'L23', 1.0, 'L24', 1.6, 'L25', 1.2, 'L26'], tr: 'dither', td: 1.0 },
  { sc: BDG, pre: 1.2, items: ['L28', 1.0, 'L29', 1.2, 'L30', 1.0, 'L31', 1.2, 'L32', 1.2, 'L34'], tr: 'dither', td: 1.0 },
  { sc: BDH, pre: 1.4, items: ['L35', 1.0, 'L37', 0.8, 'H1', 1.4, 'L38', 1.0, 'L39', 0.8, 'H2', 1.0, 'L40', 1.4, 'L41', 1.0, 'L41b', 1.0, 'L42'], tr: 'blinds', td: 1.0 },
  { sc: BDI, pre: 1.2, items: ['L43', 1.0, 'L44', 1.0, 'L46'], tr: 'dither', td: 1.0 },
  { sc: BDJ, pre: 1.2, items: ['L48', 0.8, 'H3', 1.2, 'L49', 1.2, 'L50', 0.8, 'H4', 1.2, 'L51', 1.0, 'L52', 1.0, 'L53'], tr: 'dither', td: 1.0 },
  { sc: BDK, pre: 1.2, items: ['L55', 1.0, 'L56', 1.2, 'L57', 1.0], tr: 'blinds', td: 0.4 },
  { sc: BDH0, pre: 0, items: [], tr: 'dither', td: 0.3 },
  { sc: BDK, pre: 0.6, items: ['L58'], tr: 'dither', td: 1.0 },
  { sc: BDL, pre: 1.3, items: ['L59', 1.0, 'L60', 1.2, 'L61', 1.2, 'D1', 1.4, 'L63', 1.0, 'L62'], tr: 'dither', td: 1.2 },
  { sc: BDM, pre: 1.3, items: ['L64', 1.2, 'L65', 1.4, 'L66', 1.5, 'L67'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the call, "expect souvenirs", the pasted envelope → mid-hook T2 (washed in gasoline) → the Avenger's letter, no one came → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: BDH, pre: 0.1, items: ['L37', 0.1, 'H1', 0.2, 'L38', 0.1, 'L39', 0.1, 'H2', 0.3, 'T2'], tr: 'dither', td: 0.3 },
  { sc: BDJ, pre: 0.1, items: ['L48', 0.1, 'H3', 0.2, 'L49'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const RING = (ev, t0, n = 6) => { for (let k = 0; k < n; k++) ev(t0 + k * 0.12 + Math.floor(k / 3) * 0.5, 'tick'); };
BDZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); for (let k = 0; k < 5; k++) ev(0.5 + k * 0.5, 'step'); if (S.tFace < 1e8) ev(S.tFace + 0.3, 'heart'); if (S.tCnt < 1e8) { ev(S.tCnt + 0.3, 'type'); ev(at(S, 'C2', 2), 'type'); ev(at(S, 'C2', 4), 'stamp'); ev(at(S, 'C2', 5) + 0.6, 'toll'); } };
BDA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L3', 0), 'fall', 1.6); ev(at(S, 'L3', 3), 'stamp'); ev(at(S, 'L4', 0), 'splash'); ev(at(S, 'L5', 1), 'type'); ev(at(S, 'L6', 0), 'wind'); };
BDB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L7', 1), 'open'); ev(at(S, 'L9', 0), 'whoosh'); ev(at(S, 'L10', 1), 'slam'); ev(at(S, 'L11', 2), 'siren'); ev(at(S, 'L11b', 0), 'stamp'); };
BDC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L13', 0), 'open'); ev(at(S, 'L14', 0), 'sparkle'); if (S.tFall < 1e8) { ev(S.tFall + 0.2, 'whoosh'); ev(S.tFall + 2.0, 'thud'); ev(S.tFall + 2.6, 'toll'); } };
BDD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(0.5 + k * 0.45, 'step'); ev(at(S, 'L17', 0), 'shine'); };
BDE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.4, 'wind'); ev(at(S, 'L19', 1), 'door'); RING(ev, at(S, 'L20', 0), 3); for (let k = 0; k < 6; k++) ev(at(S, 'L21', 0) + k * 0.5, 'tick'); };
BDF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); for (let k = 0; k < 6; k++) ev(at(S, 'L22', 1) + k * 0.5, 'step'); ev(at(S, 'L23', 0), 'heart'); for (let k = 0; k < 8; k++) ev(at(S, 'L24', 0) + k * 0.22, 'step'); ev(at(S, 'L25', 0) - 1.0, 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'L26', 0) + k * 1.33, 'flash'); };
BDG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L28', 1), 'type'); ev(at(S, 'L29', 1), 'stamp'); RING(ev, at(S, 'L30', 0)); ev(at(S, 'L31', 0), 'heart'); ev(at(S, 'L32', 0), 'whoosh'); ev(at(S, 'L34', 0), 'type'); };
BDH.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; RING(ev, at(S, 'L35', 1)); ev(at(S, 'H1', 0) - 0.3, 'sting'); ev(at(S, 'L38', 0), 'step'); for (let k = 0; k < 9; k++) ev(at(S, 'H2', 0) + k * 0.3, 'snap'); ev(at(S, 'L40', 4), 'heart'); ev(at(S, 'T2', 0), 'drip'); ev(at(S, 'L41', 0), 'drip'); ev(at(S, 'L41', 1), 'sting'); ev(at(S, 'L41b', 1), 'whoosh'); ev(at(S, 'L42', 0), 'creak'); };
BDI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.4, 'step'); ev(at(S, 'L44', 1), 'stamp'); for (let k = 0; k < 6; k++) ev(at(S, 'L46', 0) + k * 0.6, 'step'); ev(at(S, 'L46', 2), 'type'); };
BDJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L48', 0), 'open'); ev(at(S, 'H3', 0) - 0.2, 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L49', 0) + k * 0.5, 'tick'); ev(at(S, 'L50', 0), 'tick'); for (let k = 0; k < 10; k++) ev(at(S, 'H4', 0) + k * 0.4, 'snap'); for (let k = 0; k < 8; k++) ev(at(S, 'L51', 0) + k * 0.35, 'type'); ev(at(S, 'L51', 3), 'stamp'); ev(at(S, 'L52', 0), 'wind', 3); ev(at(S, 'L53', 3), 'stamp'); };
BDK.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L56', 1), 'creak'); ev(at(S, 'L56', 3), 'heart'); for (let k = 0; k < 5; k++) ev(at(S, 'L57', 0) + k * 0.5, 'step'); ev(at(S, 'L57', 4) + 0.6, 'door'); ev(at(S, 'L58', 1), 'stamp'); };
BDH0.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'sting'); ev(1.4, 'heart'); ev(2.4, 'heart'); };
BDL.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L60', 1), 'stamp'); ev(at(S, 'L61', 0), 'crackle'); ev(at(S, 'D1', 0) - 0.3, 'crackle'); ev(at(S, 'L63', 0), 'wind'); ev(at(S, 'L62', 0), 'shine'); };
BDM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); for (let k = 0; k < 8; k++) ev(at(S, 'L64', 0) + k * 0.3, 'step'); ev(at(S, 'L65', 1), 'stamp'); ev(at(S, 'L66', 0), 'whoosh'); ev(at(S, 'L67', 1), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; RING(ev, 0.1); ev(at(S, 'S1', 1) - 0.2, 'sting'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'wind', 3); };
BDM.bgmTrack = (S, tr) => { tr.fin = 3; };
BDM.ending = true;
[BDZ, BDA, BDB, BDC, BDD, BDE, BDF, BDG, BDH, BDI, BDJ, BDK, BDH0, BDL, BDM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { dahlia(c, 262, 196, t, { r: 12 }); }
