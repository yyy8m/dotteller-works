/* ================= 記録 #030 松本サリン事件: story plan ================= */
const EXPR = {};
['L35', 'L36', 'L37'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { kono: { name: '河野義行さん', bg: ['#2c3444', '#5c6c7c'] } };
const HOOK = ['松本サリン事件', '無実の通報者が、犯人扱いされた'];
const PLAN_FULL = [
  { sc: MSZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.3, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: MSA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.4, 'L3', 1.2, 'L4'], tr: 'dither', td: 1.0 },
  { sc: MSB, pre: 1.2, items: ['L5', 1.0, 'L6', 1.0, 'L7', 1.0, 'L7x', 1.2, 'L9', 1.4, 'L10', 1.0, 'L11', 1.2, 'L8', 1.0, 'L34', 1.2, 'L12', 0.8, 'K0', 0.6, 'K1'], tr: 'blinds', td: 1.0 },
  { sc: MSC, pre: 1.4, items: ['L13', 1.2, 'L14', 1.0, 'L15', 1.4, 'L16', 1.0, 'L17', 1.0, 'L15x', 1.2, 'L18'], tr: 'dither', td: 1.0 },
  { sc: MSD, pre: 1.2, items: ['L19', 1.0, 'L20', 1.4, 'L21'], tr: 'dither', td: 1.0 },
  { sc: MSE, pre: 1.3, items: ['L22', 1.0, 'L23', 1.0, 'L23x', 1.0, 'L23y', 1.0, 'L24', 1.2, 'L25', 1.0, 'L26', 0.8, 'L26x', 1.2, 'L27', 1.0, 'L27x', 1.4, 'L28', 1.2, 'L29', 1.2, 'L30'], tr: 'blinds', td: 1.0 },
  { sc: MSF, pre: 1.2, items: ['L31', 1.0, 'L32', 1.0, 'L32x', 1.2, 'L33'], tr: 'dither', td: 1.0 },
  { sc: MSM, pre: 1.4, items: ['L35', 1.5, 'L36', 1.5, 'L37'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the search, the questioning, leaks and headlines → mid-hook T2 (no mixing that day) → the letters → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: MSB, pre: 0.1, items: ['L5', 0.1, 'L7', 0.2, 'L9', 0.2, 'T2', 0.2, 'L11', 0.2, 'L12'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
MSZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); if (S.tLights < 1e8) for (let k = 0; k < 7; k++) ev(S.tLights + 0.3 + k * 0.28, 'tick'); if (S.tHouse < 1e8) { ev(S.tHouse + 0.2, 'siren', 2.4); ev(at(S, 'C2', 2) + 0.4, 'toll'); } };
MSA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L1', 1), 'breath'); ev(at(S, 'L2', 0), 'heart'); ev(at(S, 'L3', 0), 'tick'); ev(at(S, 'L3', 2), 'tick'); ev(at(S, 'L3', 3), 'tick'); ev(at(S, 'L4', 0), 'whoosh'); };
MSB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 5; k++) ev(at(S, 'L5', 0) + k * 0.45, 'step'); ev(at(S, 'L6', 0), 'heart'); for (let k = 0; k < 8; k++) ev(at(S, 'L7', 0) + k * 0.2, 'snap'); ev(at(S, 'L7x', 4), 'stamp'); for (let k = 0; k < 6; k++) ev(at(S, 'L9', 0) + k * 0.4, 'type'); ev(at(S, 'L10', 1), 'stamp'); ev(at(S, 'T2', 0), 'stamp'); for (let k = 0; k < 3; k++) ev(at(S, 'L11', 1 + k) - 0.3, 'whoosh'); ev(at(S, 'L8', 1), 'stamp'); ev(at(S, 'L34', 2), 'toll'); for (let k = 0; k < 6; k++) ev(at(S, 'L12', 0) + k * 0.3, 'drop'); };
MSC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L13', 0), 'type'); ev(at(S, 'L14', 1), 'whoosh'); for (let k = 0; k < 6; k++) ev(at(S, 'L15', 1) + k * 0.2, 'type'); ev(at(S, 'L15', 1) + 1.4, 'sting'); ev(at(S, 'L17', 2), 'whoosh'); ev(at(S, 'L15x', 0), 'heart'); ev(at(S, 'L18', 1), 'thunder'); };
MSD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'whoosh'); ev(at(S, 'L19', 2), 'siren', 2.4); ev(at(S, 'L20', 2), 'stamp'); ev(at(S, 'L21', 0), 'shine'); };
MSE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(0.3 + k * 0.3, 'tick'); ev(at(S, 'L23', 3), 'step'); ev(at(S, 'L25', 0), 'sting'); ev(at(S, 'L26', 0), 'door'); ev(at(S, 'L27', 0), 'tick'); ev(at(S, 'L28', 1), 'breath'); ev(at(S, 'L28', 3), 'door'); ev(at(S, 'L29', 0), 'wind', 3); ev(at(S, 'L30', 1), 'gavel'); };
MSF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L31', 1), 'step'); ev(at(S, 'L32', 0), 'type'); ev(at(S, 'L33', 0), 'stamp'); };
MSM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L35', 2), 'toll'); ev(at(S, 'L37', 0), 'shine'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'siren', 2.4); ev(at(S, 'S1', 1), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'heart'); };
MSM.bgmTrack = (S, tr) => { tr.fin = 3; };
MSM.ending = true;
[MSZ, MSA, MSB, MSC, MSD, MSE, MSF, MSM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { lightsRow(c, t, 8, 200, 214, 14); }
