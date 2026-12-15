/* ================= 文庫 #023 D坂の殺人事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { watashi: { name: '私', bg: ['#141c24', '#3c4c5c'] }, akechi: { name: '明智小五郎', bg: ['#0c1418', '#2c4c4c'] }, kobayashi: { name: '小林刑事', bg: ['#0c0c10', '#2c2c34'] }, gakusei1: { name: '学生', bg: ['#04040c', '#1c1c2c'] }, gakusei2: { name: 'もう一人の学生', bg: ['#2c2c34', '#6c6c78'] } };
const HOOK = ['D坂の殺人事件', '犯人は、煙のように消えた'];
const PLAN_FULL = [
  { sc: DZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: DA_, pre: 1.0, items: ['L1', 0.8, 'L2'], tr: 'dither', td: 1.0 },
  { sc: DB, pre: 1.0, items: ['L3', 0.8, 'L4'], tr: 'dither', td: 1.0 },
  { sc: DC, pre: 1.0, items: ['L5', 0.6, 'AK1', 0.8, 'L6'], tr: 'dither', td: 1.0 },
  { sc: DD, pre: 1.0, items: ['L7', 1.2, 'L8', 0.6, 'AK2'], tr: 'blinds', td: 1.0 },
  { sc: DE, pre: 1.0, items: ['L9', 0.8, 'L10'], tr: 'dither', td: 1.0 },
  { sc: DF, pre: 1.0, items: ['KB1', 0.6, 'L11'], tr: 'dither', td: 1.0 },
  { sc: DG, pre: 1.0, items: ['L12', 0.8, 'L13', 0.8, 'L14'], tr: 'dither', td: 1.0 },
  { sc: DH, pre: 1.0, items: ['L15', 0.6, 'G1', 0.6, 'G2', 0.8, 'L16'], tr: 'dither', td: 1.0 },
  { sc: DI, pre: 1.0, items: ['L17', 0.8, 'L18'], tr: 'dither', td: 1.0 },
  { sc: DJ, pre: 1.4, items: ['L19', 0.8, 'L20', 0.6, 'AK3'], tr: 'white', td: 1.2 },
  { sc: DK, pre: 1.0, items: ['L21', 0.8, 'L22', 0.8, 'L23', 0.6, 'WA1'], tr: 'dither', td: 1.0 },
  { sc: DL, pre: 1.0, items: ['L24', 0.4, 'AK4'], tr: 'iris', td: 1.0 },
  { sc: DM, pre: 1.0, items: ['L25', 0.8, 'L26', 0.8, 'L27', 0.6, 'AK5'], tr: 'dither', td: 1.0 },
  { sc: DN, pre: 1.0, items: ['L28', 0.8, 'L29', 1.8, 'L30'], tr: 'dither', td: 1.0 },
  { sc: DO, pre: 1.2, items: ['L31', 0.8, 'L32', 0.6, 'AK6'], tr: 'blinds', td: 1.0 },
  { sc: DPX, pre: 1.2, items: ['L33', 0.8, 'L34', 0.6, 'AK7', 0.8, 'L35'], tr: 'dither', td: 1.2 },
  { sc: DQ, pre: 1.4, items: ['L36', 0.8, 'L37', 1.0, 'L38'], tr: 'iris', td: 1.4 },
];
// Short (40-55 s): S1 (the night street) → three ways shut → mid-hook T2 → black / white → the accusation → S2 loops before Akechi's answer
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: DG, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: DH, pre: 0.1, items: ['G1', 0.2, 'G2'], tr: 'dither', td: 0.3 },
  { sc: DK, pre: 0.1, items: ['WA1'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the slammed lattice and "both true?"
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: DB, pre: 0.1, items: ['L4'], tr: 'dither', td: 0.3 },
  { sc: DC, pre: 0.1, items: ['AK1'], tr: 'dither', td: 0.3 },
  { sc: DG, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: DH, pre: 0.1, items: ['G1', 0.2, 'G2', 0.2, 'L16'], tr: 'dither', td: 0.3 },
  { sc: DK, pre: 0.1, items: ['WA1'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
DZ.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'toll'); ev(at(S, 'C0', 2), 'slam'); ev(at(S, 'C1', 0) + 0.5, 'stamp'); ev(at(S, 'C1', 1) + 0.3, 'stamp'); ev(at(S, 'C2', 1), 'sting'); };
DA_.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); ev(at(S, 'L2', 1), 'drip'); };
DB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L3', 5), 'sparkle'); ev(at(S, 'L4', 1), 'slam'); ev(at(S, 'L4', 2), 'heart'); };
DC.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 5; k++) ev(at(S, 'L5', 0) + k * 0.5, 'step'); ev(at(S, 'AK1', 2), 'stamp'); for (let k = 0; k < 4; k++) ev(at(S, 'L6', 3) + k * 0.5, 'step'); };
DD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L7', 1), 'door'); ev(at(S, 'L7', 3), 'tick'); ev(at(S, 'L8', 0), 'flash'); ev(at(S, 'L8', 1), 'sting'); };
DE.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 4; k++) ev(at(S, 'L9', 0) + k * 0.35, 'step'); ev(at(S, 'L10', 0), 'door'); };
DF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'KB1', 0) + 0.3, 'slam'); ev(at(S, 'L11', 5), 'sparkle'); };
DG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L12', 0), 'wind', 2); ev(at(S, 'L13', 1), 'clang'); ev(at(S, 'L14', 1), 'stamp'); ev(at(S, 'L14', 2), 'stamp'); ev(at(S, 'L14', 3), 'stamp'); ev(at(S, 'L14', 5), 'whoosh'); };
DH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L15', 3), 'slam'); ev(at(S, 'G1', 0), 'tick'); ev(at(S, 'G2', 0), 'tick'); ev(at(S, 'L16', 1), 'stamp'); };
DI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L17', 0), 'breath'); for (let k = 0; k < 6; k++) ev(at(S, 'L18', 0) + k * 0.3, 'tick'); };
DJ.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 4; k++) ev(at(S, 'L19', 0) + k * 0.5, 'step'); ev(at(S, 'L20', 0), 'creak'); ev(at(S, 'L20', 1), 'thud'); };
DK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L21', 4), 'whoosh'); ev(at(S, 'L22', 1), 'stamp'); ev(at(S, 'L23', 0), 'tick'); ev(at(S, 'L23', 1), 'tick'); ev(at(S, 'L23', 2), 'tick'); ev(at(S, 'WA1', 2), 'gavel'); };
DL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L24', 2), 'excl'); };
DM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L25', 4), 'snap'); ev(at(S, 'L25', 5), 'shine'); ev(at(S, 'L26', 2), 'whoosh'); ev(at(S, 'L27', 1), 'drop'); ev(at(S, 'AK5', 0), 'heart'); };
DN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L28', 0), 'breath'); ev(at(S, 'L30', 0), 'toll'); ev(at(S, 'L30', 1), 'sting'); };
DO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L31', 0), 'heart'); ev(at(S, 'L32', 3), 'drop'); ev(at(S, 'L32', 4), 'creak'); };
DPX.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L34', 0), 'step'); ev(at(S, 'L34', 1), 'snap'); ev(at(S, 'AK7', 0), 'breath'); ev(at(S, 'L35', 0), 'shine'); };
DQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L36', 0), 'whoosh'); ev(S.tEnd, 'end'); };
DQ.bgmTrack = (S, tr) => { tr.fin = 3; };
DQ.ending = true;
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); ev(1.2, 'slam'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'whoosh'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
[DZ, DA_, DB, DC, DD, DE, DF, DG, DH, DI, DJ, DK, DL, DM, DN, DO, DPX, DQ, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
DD.grade = { k: 0.3 }; DN.grade = { k: 0.35 }; DO.grade = { k: 0.3 };
limitSE([DZ, DA_, DB, DC, DD, DE, DF, DG, DH, DI, DJ, DK, DL, DM, DN, DO, DPX, DQ, SS1, SST, SS2], { heart: [DB, DM, DO, SS2], sting: [DZ, DD, DN, SS1] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 10; i++) { const u = fr(t * 0.15 + hash(i)); E(c, (hash(i * 5) * W) % W, 200 - u * 200, 3 + i % 3, 2, DA('#c8c8d0', 0.25 * Math.sin(u * Math.PI))); } }
