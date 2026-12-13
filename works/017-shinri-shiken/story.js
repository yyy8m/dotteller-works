/* ================= 文庫 #017 心理試験: story plan ================= */
const EXPR = {};
['L33', 'L37'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { fukiya: { name: '蕗屋清一郎', bg: ['#0c0c14', '#2c2c44'] }, saito: { name: '斎藤勇', bg: ['#141c24', '#3c4c5c'] }, hanji: { name: '笠森判事', bg: ['#1c140c', '#4c3c28'] }, akechi: { name: '明智小五郎', bg: ['#0c1418', '#2c4c4c'] }, obaa: { name: '老婆', bg: ['#14141c', '#3c3c4c'] }, junsa: { name: '巡査', bg: ['#0c1424', '#2c3c5c'] } };
const HOOK = ['心理試験', '完全な殺人を破った、ことば'];
const PLAN_FULL = [
  { sc: QZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: QA, pre: 1.0, items: ['L1', 0.8, 'L2', 0.8, 'L3', 0.6, 'SA1', 0.6, 'L4'], tr: 'dither', td: 1.0 },
  { sc: QB, pre: 1.0, items: ['L5', 0.8, 'L6', 1.0, 'L7'], tr: 'dither', td: 1.0 },
  { sc: QC, pre: 1.2, items: ['L8', 1.0, 'L9', 1.0, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: QD, pre: 1.0, items: ['L11', 0.6, 'FK1', 0.8, 'L12', 0.6, 'FK2'], tr: 'dither', td: 1.0 },
  { sc: QE, pre: 1.0, items: ['L13', 0.8, 'L14'], tr: 'dither', td: 1.0 },
  { sc: QF, pre: 1.0, items: ['L15', 0.8, 'L16', 0.8, 'L17', 0.6, 'HJ1', 0.8, 'L18'], tr: 'dither', td: 1.0 },
  { sc: QG, pre: 1.0, items: ['L19', 0.8, 'L20', 0.8, 'L21', 0.8, 'L22', 0.8, 'L23'], tr: 'blinds', td: 1.0 },
  { sc: QH, pre: 1.2, items: ['L24', 0.6, 'HJ2', 0.6, 'L25', 0.5, 'AK1', 0.6, 'L26', 0.5, 'HJ3', 0.6, 'AK2'], tr: 'dither', td: 1.0 },
  { sc: QI, pre: 1.2, items: ['L27', 0.8, 'L28', 0.8, 'L29', 0.5, 'AK3', 0.8, 'L30', 0.5, 'FK3', 0.4, 'FK4'], tr: 'dither', td: 1.0 },
  { sc: QJ, pre: 1.0, items: ['L31', 0.5, 'AK4', 0.8, 'L32', 0.8, 'L33'], tr: 'dither', td: 1.0 },
  { sc: QK, pre: 2.0, items: ['AK5', 0.6, 'HJ4', 1.0, 'L34', 1.0, 'L35', 0.6, 'AK6', 1.0, 'L36'], tr: 'iris', td: 1.2 },
  { sc: QL, pre: 1.2, items: ['L37', 1.2, 'AK7', 0.8, 'L38', 1.0, 'L39', 1.2, 'L40'], tr: 'dither', td: 1.4 },
];
// Short / TikTok: S1 (the perfect murder; he handed the money to the police) → the police desk, "I just picked this up", the grin → mid-hook T2 (the test; he rehearsed his answers) → "plant pot: pine" → the judge: "Saito six seconds" / Akechi: "Fukiya is the murderer" → S2 loops into S1 (cut before the screen's date)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: QD, pre: 0.1, items: ['FK1', 0.2, 'L12'], tr: 'dither', td: 0.3 },
  { sc: QG, pre: 0.1, items: ['T2', 0.2, 'L22'], tr: 'dither', td: 0.3 },
  { sc: QH, pre: 0.1, items: ['HJ2', 0.2, 'HJ3', 0.2, 'AK2'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = f => (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; f(S, ev); };
QZ.sfx = EV((S, ev) => { ev(0.3, 'wind', 2); for (let k = 0; k < 6; k++) ev(0.6 + k * 0.4, 'step'); if (S.t1 < 1e8) ev(S.t1 + 0.6, 'stamp'); if (S.t2 < 1e8) { ev(S.t2 + 0.2, 'heart'); ev(S.t2 + 1.5, 'sting'); } });
QA.sfx = EV((S, ev) => { ev(at(S, 'L1', 1), 'tick'); for (let k = 0; k < 6; k++) ev(at(S, 'L2', 0) + 0.3 + k * 0.45, 'step'); ev(at(S, 'L3', 1), 'sparkle'); ev(at(S, 'SA1', 2), 'heart'); ev(at(S, 'L4', 1), 'heart'); });
QB.sfx = EV((S, ev) => { ev(at(S, 'L5', 1), 'sparkle'); for (let k = 0; k < 5; k++) ev(at(S, 'L6', 1) + k * 0.4, 'whoosh'); ev(at(S, 'L6', 4), 'sting'); ev(at(S, 'L7', 3), 'shine'); ev(at(S, 'L7', 4), 'heart'); });
QC.sfx = EV((S, ev) => { for (let k = 0; k < 8; k++) ev(at(S, 'L8', 2) + k * 0.45, 'step'); ev(at(S, 'L9', 2), 'thud'); ev(at(S, 'L9', 2) + 0.4, 'breath'); ev(at(S, 'L9', 4) + 1.0, 'snap'); ev(at(S, 'L9', 4) + 1.2, 'sting'); ev(at(S, 'L10', 1), 'dig'); });
QD.sfx = EV((S, ev) => { ev(at(S, 'L11', 1), 'drop'); ev(at(S, 'L11', 2), 'creak', 2); ev(at(S, 'L11', 4), 'door'); ev(at(S, 'FK1', 0) - 0.2, 'drop'); ev(at(S, 'L12', 3), 'sparkle'); ev(at(S, 'FK2', 0) - 0.3, 'sting'); });
QE.sfx = EV((S, ev) => { ev(at(S, 'L13', 0), 'whoosh'); ev(at(S, 'L13', 1), 'stamp'); ev(at(S, 'L14', 3), 'heart'); });
QF.sfx = EV((S, ev) => { ev(at(S, 'L15', 0), 'gavel'); ev(at(S, 'L16', 1), 'heart'); ev(at(S, 'L17', 2), 'drop'); ev(at(S, 'L17', 4), 'sting'); ev(at(S, 'L18', 3), 'stamp'); });
QG.sfx = EV((S, ev) => { for (let k = 0; k < 6; k++) ev(at(S, 'L19', 1) + k * 0.8, 'heart'); for (let k = 0; k < 5; k++) ev(at(S, 'L20', 0) + 0.5 + k * 1.3, 'type'); ev(at(S, 'T2', 0) + 0.2, 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'T2', 0) + 0.6 + k * 0.5, 'type'); ev(at(S, 'L21', 1), 'type'); ev(at(S, 'L22', 3), 'tick'); ev(at(S, 'L23', 1), 'sparkle'); });
QH.sfx = EV((S, ev) => { ev(at(S, 'L24', 2), 'door'); for (let k = 0; k < 4; k++) ev(at(S, 'L24', 2) + 0.3 + k * 0.4, 'step'); ev(at(S, 'L25', 0) + 0.3, 'whoosh'); ev(at(S, 'HJ3', 0) - 0.2, 'thud'); ev(at(S, 'AK2', 0) - 0.3, 'sting'); });
QI.sfx = EV((S, ev) => { for (let k = 0; k < 6; k++) ev(at(S, 'L27', 3) + k * 0.4, 'step'); ev(at(S, 'L27', 5), 'sting'); ev(at(S, 'L28', 1), 'tick'); ev(at(S, 'L30', 0), 'heart'); ev(at(S, 'FK4', 0) + 0.4, 'shine'); });
QJ.sfx = EV((S, ev) => { ev(at(S, 'L31', 2), 'whoosh'); for (let k = 0; k < 5; k++) ev(at(S, 'AK4', 0) + k * 0.5, 'tick'); ev(at(S, 'L32', 3), 'heart'); ev(at(S, 'L33', 0), 'heart'); ev(at(S, 'L33', 2), 'heart'); });
QK.sfx = EV((S, ev) => { ev(at(S, 'HJ4', 0) + 0.2, 'stamp'); ev(at(S, 'L34', 1), 'step'); ev(at(S, 'L35', 3), 'sting'); ev(at(S, 'AK6', 0) - 0.2, 'slam'); ev(at(S, 'L36', 1), 'heart'); });
QL.sfx = EV((S, ev) => { ev(at(S, 'L37', 2), 'wind', 3); ev(at(S, 'AK7', 1), 'type'); ev(at(S, 'L38', 1), 'door'); ev(at(S, 'L38', 2), 'stamp'); ev(at(S, 'L40', 0), 'wind', 3); ev(S.tEnd, 'end'); });
QL.bgmTrack = (S, tr) => { tr.fin = 3; };
SS1.sfx = EV((S, ev) => { ev(0.1, 'sting'); ev(0.4, 'drop'); });
SS2.sfx = EV((S, ev) => { ev(0.2, 'heart'); });
[QZ, QA, QB, QC, QD, QE, QF, QG, QH, QI, QJ, QK, QL, SS1, SS2].forEach(sc => sc.wideDY = 30);
QL.ending = true;
/* Muse 連絡45 rule 7: heartbeats and stings only at the cold open, the trap and the climax (main); the short keeps its own two */
limitSE([QZ, QA, QB, QC, QD, QE, QF, QG, QH, QI, QJ, QK, QL, SS1, SS2], { heart: [QZ, QI, QK, SS2], sting: [QZ, QI, QK, SS1] });
