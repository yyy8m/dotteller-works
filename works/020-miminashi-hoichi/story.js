/* ================= 文庫 #020 耳なし芳一: story plan ================= */
const EXPR = {};
['HO3', 'L35', 'JU6', 'JU7'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { hoichi: { name: '芳一', bg: ['#141420', '#3c3c58'] }, bushi: { name: '迎えの侍', bg: ['#04060c', '#1c2438'] }, rojo: { name: '老女', bg: ['#1c0c1c', '#4c2c4c'] }, jushoku: { name: '住職', bg: ['#1c1810', '#4c4430'] }, genan: { name: '寺男', bg: ['#1c140c', '#4c3c24'] } };
const HOOK = ['耳なし芳一', '呼ばれても、答えるな'];
const PLAN_FULL = [
  { sc: GZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: GA, pre: 1.0, items: ['L1', 0.8, 'L2'], tr: 'dither', td: 1.0 },
  { sc: GB, pre: 1.0, items: ['L3', 0.8, 'L4'], tr: 'dither', td: 1.0 },
  { sc: GC_, pre: 1.0, items: ['L5'], tr: 'dither', td: 1.0 },
  { sc: GD, pre: 1.0, items: ['L6', 0.8, 'L7', 0.8, 'L8'], tr: 'dither', td: 1.0 },
  { sc: GE, pre: 1.0, items: ['L9', 0.8, 'L10', 0.6, 'SA1', 0.6, 'L11', 0.4, 'SA2', 0.6, 'HO1', 0.6, 'SA3'], tr: 'blinds', td: 1.0 },
  { sc: GF, pre: 1.0, items: ['L12', 0.8, 'L13', 0.6, 'SA4', 0.8, 'L14'], tr: 'dither', td: 1.0 },
  { sc: GG, pre: 1.0, items: ['RO1', 0.6, 'HO2', 0.6, 'RO2', 0.8, 'L15', 0.8, 'L16', 0.8, 'L17'], tr: 'dither', td: 1.0 },
  { sc: GH, pre: 1.0, items: ['RO3', 0.6, 'RO4', 0.8, 'L18'], tr: 'dither', td: 1.0 },
  { sc: GI, pre: 1.0, items: ['L19', 0.6, 'JU1', 0.6, 'HO3', 0.8, 'L20'], tr: 'dither', td: 1.0 },
  { sc: GJ, pre: 1.2, items: ['L21', 0.8, 'L22', 1.0, 'L23', 0.6, 'GE1', 0.6, 'HO4'], tr: 'iris', td: 1.2 },
  { sc: GK, pre: 1.0, items: ['L24', 1.8, 'JU2', 1.0, 'JU3'], tr: 'dither', td: 1.0 },
  { sc: GL, pre: 1.0, items: ['JU4', 0.8, 'L25', 0.8, 'JU5'], tr: 'dither', td: 1.0 },
  { sc: GM, pre: 1.2, items: ['L26', 1.0, 'L27', 0.8, 'SA5', 1.2, 'L28', 1.0, 'SA6', 1.0, 'L29', 0.8, 'SA7', 0.8, 'L30'], tr: 'blinds', td: 1.2 },
  { sc: GN, pre: 1.0, items: ['SA8', 1.6, 'SA9', 0.8, 'L31', 1.5, 'L32'], tr: 'dither', td: 1.0 },
  { sc: GO, pre: 1.4, items: ['L33', 1.0, 'L34', 0.8, 'JU6', 0.8, 'L35', 0.8, 'JU7', 0.8, 'JU8'], tr: 'white', td: 1.2 },
  { sc: GP, pre: 1.0, items: ['L36', 0.8, 'L37', 1.0, 'L38'], tr: 'iris', td: 1.2 },
];
// Short (about 45 s): S1 (the mansion was the graveyard) → the lantern finds him before the emperor's tomb → mid-hook T2 → "Hōichi!" unanswered → "only two ears" → S2 (the hand reaches) loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: GJ, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: GM, pre: 0.1, items: ['SA5', 0.3, 'L28'], tr: 'dither', td: 0.3 },
  { sc: GN, pre: 0.1, items: ['SA8'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the first summons and the sutra
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: GE, pre: 0.1, items: ['SA1', 0.2, 'HO1'], tr: 'dither', td: 0.3 },
  { sc: GJ, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: GL, pre: 0.1, items: ['L25'], tr: 'dither', td: 0.3 },
  { sc: GM, pre: 0.1, items: ['SA5', 0.3, 'L28'], tr: 'dither', td: 0.3 },
  { sc: GN, pre: 0.1, items: ['SA8'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
GZ.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'rain'); ev(at(S, 'C1', 0), 'whoosh'); ev(at(S, 'C2', 1), 'sting'); };
GA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 2), 'clang'); ev(at(S, 'L1', 4), 'whoosh'); ev(at(S, 'L2', 3), 'splash'); ev(at(S, 'L2', 4), 'toll'); };
GB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L3', 5), 'whoosh'); ev(at(S, 'L3', 7), 'wind', 3); ev(at(S, 'L4', 3), 'splash'); ev(at(S, 'L4', 5), 'heart'); };
GC_.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L5', 2), 'toll'); ev(at(S, 'L5', 7), 'wind', 2); };
GD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L7', 5), 'sparkle'); ev(at(S, 'L8', 6), 'shine'); };
GE.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 6; k++) ev(at(S, 'L10', 2) + k * 0.45, 'step'); ev(at(S, 'L10', 5), 'heart'); ev(at(S, 'SA1', 0) - 0.15, 'excl'); ev(at(S, 'SA2', 0) - 0.15, 'thud'); };
GF.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 6; k++) ev(at(S, 'L12', 7) + k * 0.35, 'clang'); ev(at(S, 'SA4', 0) + 0.8, 'creak'); ev(at(S, 'SA4', 0) + 1.2, 'door'); ev(at(S, 'L14', 3), 'door'); };
GG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L15', 4), 'splash'); ev(at(S, 'L15', 5), 'whoosh'); ev(at(S, 'L15', 6), 'clang'); ev(at(S, 'L15', 7), 'splash'); ev(at(S, 'L17', 2), 'toll'); };
GH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'RO4', 1), 'breath'); for (let k = 0; k < 3; k++) ev(at(S, 'L18', 5) + k * 0.45, 'step'); };
GI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L19', 3), 'thud'); ev(at(S, 'L20', 6), 'breath'); };
GJ.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'rain'); ev(at(S, 'L21', 7), 'whoosh'); ev(at(S, 'L22', 3), 'thunder'); ev(at(S, 'L23', 0) - 0.2, 'sting'); ev(at(S, 'L23', 6), 'whoosh'); ev(at(S, 'GE1', 0) - 0.1, 'excl'); };
GK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'JU2', 5) - 0.2, 'sting'); ev(at(S, 'JU3', 6), 'heart'); };
GL.sfx = (S, e) => { const ev = EV(e); for (let k = 4; k <= 10; k++) ev(at(S, 'L25', k), 'tick'); ev(at(S, 'JU5', 1), 'toll'); };
GM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L26', 0), 'wind', 3); for (let k = 0; k < 8; k++) ev(at(S, 'L27', 2) + k * 0.5, 'step'); ev(at(S, 'SA5', 0) - 0.15, 'thud'); ev(at(S, 'L28', 1), 'heart'); ev(at(S, 'SA6', 0) - 0.15, 'thud'); for (let k = 0; k < 4; k++) ev(at(S, 'L30', 0) + k * 0.6, 'creak'); ev(at(S, 'L30', 5), 'heart'); };
GN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'SA8', 4), 'sting'); ev(at(S, 'L31', 3), 'hit'); ev(at(S, 'L31', 3) + 0.05, 'slam'); for (let k = 0; k < 6; k++) ev(at(S, 'L32', 5) + k * 0.5, 'step'); };
GO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L33', 4), 'drip'); ev(at(S, 'L33', 7), 'sting'); ev(at(S, 'JU7', 3), 'toll'); };
GP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L37', 9), 'stamp'); ev(at(S, 'L38', 6), 'wind', 2); ev(S.tEnd, 'end'); };
GP.bgmTrack = (S, tr) => { tr.fin = 3; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); ev(0.3, 'rain'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
[GZ, GA, GB, GC_, GD, GE, GF, GG, GH, GI, GJ, GK, GL, GM, GN, GO, GP, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
GZ.grade = { k: 0.5 }; GJ.grade = { k: 0.5 }; GN.grade = { k: 0.4 };
// 連絡45 rule 7: heart / sting about 3 each in the main
limitSE([GZ, GA, GB, GC_, GD, GE, GF, GG, GH, GI, GJ, GK, GL, GM, GN, GO, GP, SS1, SST, SS2], { heart: [GM, GK, SS2], sting: [GJ, GK, GN, SS1, SST] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = 0.6; onibi(c, 120 + i * 26, 214, t, i, 0.8); c.restore(); } }
GP.ending = true;
