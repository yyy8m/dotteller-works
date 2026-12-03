/* ================= 記録 #031 和歌山毒物カレー事件: story plan ================= */
const EXPR = {};
['L9', 'L33', 'L34'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { jumin: { name: '近所の住民', bg: ['#5c5c5c', '#8c8c84'] } };
const HOOK = ['和歌山毒物カレー事件', '67人がヒ素中毒、4人が死亡'];
const PLAN_FULL = [
  { sc: WKZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: WKA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: WKB, pre: 1.2, items: ['L4', 1.0, 'L5', 0.8, 'J1', 0.8, 'J1x', 1.2, 'L6', 1.2, 'L6x', 1.2, 'L6y'], tr: 'blinds', td: 1.0 },
  { sc: WKC, pre: 1.3, items: ['L7', 1.0, 'L7x', 1.2, 'L8', 1.6, 'L9'], tr: 'dither', td: 1.0 },
  { sc: WKD, pre: 1.3, items: ['L10', 1.0, 'L11', 1.0, 'L12', 1.2, 'L13', 1.0, 'L14'], tr: 'dither', td: 1.0 },
  { sc: WKE, pre: 1.3, items: ['L15', 1.0, 'L16', 1.2, 'L17', 1.0, 'L18', 1.2, 'L19'], tr: 'blinds', td: 1.0 },
  { sc: WKF, pre: 1.3, items: ['L20', 1.2, 'L21', 1.0, 'L21x', 1.4, 'L22', 1.0, 'L23', 1.0, 'L24', 1.0, 'L25', 1.0, 'L25x', 1.0, 'L26'], tr: 'dither', td: 1.0 },
  { sc: WKG, pre: 1.3, items: ['L27', 1.0, 'L28', 1.2, 'L29', 1.0, 'L29x', 1.2, 'L30', 1.0, 'L31', 1.0, 'L32'], tr: 'dither', td: 1.2 },
  { sc: WKM, pre: 1.4, items: ['L33', 1.5, 'L34'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the noon garage, the forty minutes → mid-hook T2 → the evening, the victims → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: WKB, pre: 0.1, items: ['L5', 0.1, 'J1', 0.1, 'J1x', 0.2, 'L6'], tr: 'dither', td: 0.3 },
  { sc: WKC, pre: 0.1, items: ['T2', 0.2, 'L8', 0.2, 'L9'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
WKZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); if (S.t67 < 1e8) { ev(S.t67 + 0.3, 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'C1', 1) + k * 0.3, 'tick'); } if (S.tCourt < 1e8) { ev(at(S, 'C2', 3) - 0.2, 'gavel'); ev(at(S, 'C2', 4) + 0.6, 'toll'); } };
WKA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L2', 0), 'type'); ev(at(S, 'L3', 0), 'type'); };
WKB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 4; k++) ev(at(S, 'L4', 1) + k * 0.5, 'step'); ev(at(S, 'L5', 0), 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'L6', 0) + k * 0.5, 'step'); ev(at(S, 'L6', 1), 'tick'); ev(at(S, 'L6', 3), 'heart'); ev(at(S, 'L6x', 0), 'tick'); ev(at(S, 'L6y', 2), 'stamp'); };
WKC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L7x', 0), 'door'); ev(at(S, 'T2', 0), 'heart'); ev(at(S, 'L8', 0), 'siren', 2.4); ev(at(S, 'L9', 0) - 0.8, 'sting'); ev(at(S, 'L9', 1), 'toll'); };
WKD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L10', 0), 'type'); ev(at(S, 'L11', 0), 'drip'); ev(at(S, 'L12', 0), 'stamp'); ev(at(S, 'L13', 0), 'drip'); ev(at(S, 'L14', 0), 'creak'); ev(at(S, 'L14', 1), 'sting'); };
WKE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L15', 0), 'sting'); ev(at(S, 'L17', 0), 'thump'); for (let k = 0; k < 6; k++) ev(at(S, 'L18', 0) + k * 0.33, 'flash'); ev(at(S, 'L19', 0), 'door'); };
WKF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 4; k++) ev(at(S, 'L20', 1) + k * 0.3, 'tick'); ev(at(S, 'L21', 1) - 0.2, 'gavel'); for (const id of ['L23', 'L24', 'L25', 'L26']) ev(at(S, id, 0), 'stamp'); };
WKG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L27', 1), 'gavel'); ev(at(S, 'L28', 0), 'gavel'); ev(at(S, 'L30', 0), 'type'); ev(at(S, 'L31', 0), 'stamp'); ev(at(S, 'L32', 0), 'stamp'); };
WKM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L34', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(at(S, 'S1', 1), 'heart'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'tick'); };
WKM.bgmTrack = (S, tr) => { tr.fin = 3; };
WKM.ending = true;
[WKZ, WKA, WKB, WKC, WKD, WKE, WKF, WKG, WKM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { lightsRow(c, t, 4, 230, 214, 16); }
