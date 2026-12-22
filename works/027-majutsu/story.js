/* ================= 文庫 #027 魔術: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { misra: { name: 'ミスラ君', bg: ['#1c1008', '#6c4420'] }, watashi: { name: '私', bg: ['#141c24', '#3c5068'] }, obaa: { name: 'おばあさん', bg: ['#1c1814', '#4c443c'] }, tomo: { name: '友人', bg: ['#1c1008', '#5c3c1c'] } };
const HOOK = ['魔術', '欲を出せば、二度と使えない'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 0.8, 'C1', 1.0, 'C2', 1.2, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 1.0, items: ['L2', 0.8, 'L3'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 1.0, items: ['L4', 0.8, 'L5'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 0.8, items: ['L7', 0.6, 'OB1'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 1.0, items: ['L8', 0.6, 'L9', 0.6, 'M1', 0.5, 'L10', 0.5, 'W1', 0.6, 'L11'], tr: 'white', td: 1.0 },
  { sc: AF, pre: 0.8, items: ['W2', 0.5, 'M2', 0.6, 'L12', 0.8, 'L13', 0.6, 'L14'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 0.8, items: ['M3', 0.5, 'L15', 0.6, 'L16', 0.6, 'L17'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 0.8, items: ['M4', 0.5, 'L18', 0.6, 'L19', 0.6, 'L20', 0.6, 'M5'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.0, items: ['W3', 0.6, 'M6', 0.8, 'L21', 0.8, 'M7'], tr: 'iris', td: 1.0 },
  { sc: AJ, pre: 0.8, items: ['W4', 0.6, 'L22', 0.4, 'W5', 0.8, 'L23', 0.6, 'M8', 0.6, 'L24'], tr: 'dither', td: 1.2 },
  { sc: AK, pre: 1.4, items: ['L25', 0.6, 'L26', 0.6, 'T1', 0.4, 'W6'], tr: 'blinds', td: 1.0 },
  { sc: AL, pre: 0.8, items: ['L27', 0.6, 'L28', 0.4, 'L29', 0.8, 'T2', 0.6, 'L30'], tr: 'dither', td: 1.0 },
  { sc: AM, pre: 1.0, items: ['W7', 0.6, 'L31', 0.5, 'T3', 0.6, 'L32', 0.4, 'T4', 0.8, 'L33'], tr: 'dither', td: 1.0 },
  { sc: AN, pre: 0.8, items: ['L34', 0.6, 'L35', 0.6, 'T5'], tr: 'dither', td: 1.0 },
  { sc: AO, pre: 1.2, items: ['L36', 1.0, 'L37', 0.6, 'L38', 0.6, 'W8', 0.8, 'T6', 1.0, 'W9'], tr: 'white', td: 0.8 },
  { sc: AP, pre: 0.6, items: ['L39', 0.6, 'L40', 0.8, 'K1', 1.0, 'L41'], tr: 'white', td: 1.4 },
  { sc: AQ, pre: 2.4, items: ['L42', 1.6, 'L43', 0.8, 'L44', 0.8, 'L45'], tr: 'dither', td: 1.0 },
  { sc: AR, pre: 0.8, items: ['M9', 1.0, 'L46', 1.2, 'L47'], tr: 'iris', td: 1.4 },
];
// Short (40-55 s): S1 → coins → "only, not for a man with greed" → the sly bet → greed → the king grins (cut before he speaks) → S2 loops
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AI, pre: 0.1, items: ['M7'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L29'], tr: 'dither', td: 0.3 },
  { sc: AM, pre: 0.1, items: ['T4'], tr: 'dither', td: 0.3 },
  { sc: AO, pre: 0.1, items: ['L36', 0.3, 'W9'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the flower from the cloth and the spinning lamp (the mid hook), and the stake of everything
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AF, pre: 0.1, items: ['L12'], tr: 'dither', td: 0.3 },
  { sc: AG, pre: 0.1, items: ['M3'], tr: 'dither', td: 0.3 },
  { sc: AI, pre: 0.1, items: ['M7'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L29'], tr: 'dither', td: 0.3 },
  { sc: AM, pre: 0.1, items: ['T4'], tr: 'dither', td: 0.3 },
  { sc: AO, pre: 0.1, items: ['L36', 0.3, 'W9'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'C0', 0), 'crackle'); ev(at(S, 'C1', 0), 'sparkle'); for (let k = 0; k < 6; k++) ev(at(S, 'C1', 0) + 0.3 + k * 0.25, 'clang'); ev(at(S, 'C3', 1), 'stamp'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L2', 0), 'rain', 6); ev(at(S, 'L2', 3), 'step', 3); ev(at(S, 'L3', 2), 'shine'); };
AC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L4', 3), 'toll'); ev(at(S, 'L5', 3), 'stamp'); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L7', 1), 'tick'); ev(at(S, 'L7', 2), 'door'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 0), 'creak'); ev(at(S, 'L11', 0), 'clang'); ev(at(S, 'L11', 1), 'snap'); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'W2', 0), 'breath'); ev(at(S, 'L12', 3), 'whoosh'); ev(at(S, 'L12', 5), 'sparkle'); ev(at(S, 'L13', 0), 'shine'); ev(at(S, 'L14', 1), 'drop'); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L15', 1), 'whoosh'); ev(at(S, 'L16', 0), 'excl'); ev(at(S, 'L17', 0), 'wind', 2); ev(at(S, 'L17', 1), 'thump'); };
AH.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 6; k++) ev(at(S, 'L18', 1) + k * 0.35, 'whoosh'); ev(at(S, 'L19', 0), 'thud'); ev(at(S, 'L20', 1), 'drop'); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L21', 0), 'heart'); ev(at(S, 'M7', 2), 'stamp'); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L22', 0), 'breath'); ev(at(S, 'L24', 0), 'step', 3); };
AK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L25', 0), 'rain', 4); ev(at(S, 'L26', 0), 'crackle'); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L27', 0), 'crackle'); ev(at(S, 'L28', 1), 'whoosh'); ev(at(S, 'L28', 3), 'stamp'); ev(at(S, 'L29', 0), 'sparkle'); for (let k = 0; k < 8; k++) ev(at(S, 'L29', 0) + 0.2 + k * 0.2, 'clang'); ev(at(S, 'L30', 0), 'step', 2); };
AM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L31', 2), 'sting'); ev(at(S, 'T4', 2), 'stamp'); ev(at(S, 'L33', 1), 'snap'); };
AN.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 6; k++) ev(at(S, 'L34', 1) + k * 0.6, 'snap'); ev(at(S, 'L35', 1), 'clang'); ev(at(S, 'T5', 0), 'excl'); };
AO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L36', 0) + 0.6, 'stamp'); ev(at(S, 'L37', 0), 'heart'); ev(at(S, 'L38', 1), 'sparkle'); ev(at(S, 'T6', 0), 'snap'); ev(at(S, 'W9', 0) + 0.2, 'stamp'); };
AP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L40', 1), 'creak'); ev(at(S, 'L40', 3), 'sting'); ev(at(S, 'L41', 1), 'rain', 6); };
AQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L43', 0), 'toll'); ev(at(S, 'L45', 1), 'stamp'); };
AR.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L47', 0), 'rain', 6); ev(S.tEnd, 'end'); };
AR.bgmTrack = (S, tr) => { tr.fin = 3; };
AR.ending = true;
AQ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L42', 0) - 2.4, at(S, 'L43', 0) + 0.3]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'sparkle'); for (let k = 0; k < 5; k++) ev(0.4 + k * 0.22, 'clang'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'creak'); };
const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, AR, SS1, SS2];
ALL.forEach(sc => sc.wideDY = 30);
// a slow, living camera drift so held shots never freeze
ALL.forEach(sc => { const d0 = sc.draw; sc.draw = function (c, t, S) { const r = d0.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.018 + 0.018 * Math.sin(t * 0.45), fx: (r.fx == null ? 160 : r.fx) + 5 * Math.sin(t * 0.31), fy: (r.fy == null ? 100 : r.fy) + 3 * Math.sin(t * 0.27 + 1) }); }; });
AQ.grade = { k: 0.25 }; AP.grade = { k: 0.2 };
limitSE(ALL, { heart: [AI, AO], sting: [AM, AP] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 5; i++) { const x = 100 + i * 30, y = 170 + 6 * Math.sin(t * 3 + i); coin(c, x, y, 1.2, t * 4 + i); } }
