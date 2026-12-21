/* ================= 文庫 #026 赤い部屋: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { tshi: { name: 'T氏', bg: ['#1c0204', '#6c1014'] }, hana: { name: '花ちゃん（給仕）', bg: ['#2c0c10', '#7c3c3c'] }, untenshu: { name: '運転手', bg: ['#04040c', '#2c2c3c'] }, amma: { name: 'あんまのN', bg: ['#3c3c44', '#8c8c94'] }, ekichou: { name: '駅長', bg: ['#0c0c14', '#3c3c4c'] } };
const HOOK = ['赤い部屋', '九十九人を殺した男'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2', 1.2, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 1.0, items: ['L2', 0.8, 'L3', 0.8, 'L4', 0.8, 'L5'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 0.8, items: ['T1', 0.8, 'L6', 1.0, 'T2', 1.4, 'L7'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 1.0, items: ['L8', 0.5, 'UN1', 0.6, 'L9', 0.6, 'T3'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 1.0, items: ['L10', 0.6, 'T4', 0.8, 'L11'], tr: 'white', td: 1.0 },
  { sc: AF, pre: 1.0, items: ['T5', 0.8, 'L12', 0.6, 'T6'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 1.0, items: ['L13', 0.6, 'T7', 0.6, 'L14', 0.8, 'L15'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 1.0, items: ['L16', 0.8, 'L17', 0.6, 'T8', 0.4, 'AN1', 0.6, 'L18', 0.8, 'T9'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.0, items: ['L19', 0.6, 'T10', 0.8, 'L20', 0.4, 'T11', 0.6, 'L21', 0.4, 'T12', 0.6, 'L22', 0.8, 'L23'], tr: 'iris', td: 1.0 },
  { sc: AJ, pre: 1.0, items: ['L24', 0.6, 'L25', 0.6, 'L26', 0.6, 'L27', 0.6, 'T13', 0.4, 'EK1', 0.6, 'L28', 0.8, 'T14'], tr: 'blinds', td: 1.0 },
  { sc: AK, pre: 1.2, items: ['L29', 0.8, 'T15', 1.4, 'L30'], tr: 'dither', td: 1.2 },
  { sc: AL, pre: 1.6, items: ['L31', 0.6, 'L32', 0.6, 'T16', 0.4, 'L33', 0.6, 'L34', 0.6, 'T17', 0.5, 'HA1', 0.4, 'T18'], tr: 'dither', td: 1.0 },
  { sc: AM, pre: 0.6, items: ['L35', 1.2, 'L36', 1.0, 'L37', 0.8, 'L38', 1.0, 'L39'], tr: 'white', td: 0.6 },
  { sc: AN, pre: 2.4, items: ['L40', 1.4, 'T19', 0.6, 'L41', 0.6, 'T20', 0.6, 'L42', 0.6, 'T21', 0.8, 'T22'], tr: 'dither', td: 1.4 },
  { sc: AO, pre: 1.0, items: ['L43', 1.0, 'L44'], tr: 'white', td: 1.2 },
  { sc: AP, pre: 1.4, items: ['L45', 1.0, 'L46'], tr: 'iris', td: 1.4 },
];
// Short (40-55 s): S1 (the red room) → "ninety-nine" → the pit → T2 (never breaks the law) → the second shot → S2 loops before the twist
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AZ, pre: 0.1, items: ['C1'], tr: 'dither', td: 0.3 },
  { sc: AH, pre: 0.1, items: ['T8', 0.2, 'AN1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['TT2'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['HA1', 0.2, 'T18'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the wrong doctor and the stone on the line
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AZ, pre: 0.1, items: ['C1'], tr: 'dither', td: 0.3 },
  { sc: AD, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: AF, pre: 0.1, items: ['T5'], tr: 'dither', td: 0.3 },
  { sc: AH, pre: 0.1, items: ['T8', 0.2, 'AN1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['TT2'], tr: 'dither', td: 0.3 },
  { sc: AJ, pre: 0.1, items: ['T14'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['HA1', 0.2, 'T18'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'heart'); ev(at(S, 'C1', 2), 'stamp'); ev(at(S, 'C3', 1), 'sting'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L2', 0), 'step', 4); ev(at(S, 'L3', 1), 'creak'); ev(at(S, 'L4', 0), 'heart'); ev(at(S, 'L5', 0), 'breath'); };
AC.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 5; k++) ev(at(S, 'L6', 1) + k * 0.4, 'snap'); ev(at(S, 'T2', 3), 'stamp'); ev(at(S, 'L7', 0), 'tick'); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 0), 'wind', 2); ev(at(S, 'L8', 4), 'thud'); ev(at(S, 'L9', 1), 'breath'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L10', 4), 'excl'); ev(at(S, 'L11', 3), 'toll'); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'T5', 2), 'tick'); ev(at(S, 'T5', 3), 'tick'); ev(at(S, 'T5', 4), 'sting'); ev(at(S, 'L12', 2), 'stamp'); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'T7', 0), 'excl'); ev(at(S, 'L14', 0), 'siren'); ev(at(S, 'L14', 1), 'excl'); ev(at(S, 'L15', 1), 'tick'); };
AH.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 4; k++) ev(at(S, 'L17', 1) + k * 0.5, 'step'); ev(at(S, 'L18', 0) + 0.6, 'fall', 1.2); ev(at(S, 'L18', 1), 'thud'); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L19', 0), 'wind', 2); ev(at(S, 'L21', 0) + 0.8, 'splash'); ev(at(S, 'L22', 0) + 0.8, 'splash'); ev(at(S, 'L22', 1), 'drip'); ev(at(S, 'L23', 0), 'toll'); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L24', 0), 'whoosh'); ev(at(S, 'L26', 2), 'thud'); ev(at(S, 'L27', 1), 'step', 6); ev(at(S, 'T13', 0), 'door'); ev(at(S, 'L28', 2), 'siren'); ev(at(S, 'T14', 0), 'stamp'); };
AK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L29', 0), 'tick'); ev(at(S, 'L30', 0), 'heart'); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L31', 1), 'shine'); ev(at(S, 'L33', 3), 'gun'); ev(at(S, 'L34', 0), 'snap'); };
AM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L35', 0), 'gun'); ev(at(S, 'L35', 2) + 0.6, 'thud'); ev(at(S, 'L36', 0), 'toll'); ev(at(S, 'L38', 1), 'stamp'); ev(at(S, 'L39', 0), 'breath'); };
AN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L40', 0), 'heart'); ev(at(S, 'L41', 1), 'creak'); ev(at(S, 'T21', 10), 'stamp'); };
AO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L43', 0), 'snap'); ev(at(S, 'L43', 0) + 0.1, 'flash'); };
AP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L45', 0), 'shine'); ev(S.tEnd, 'end'); };
AP.bgmTrack = (S, tr) => { tr.fin = 3; };
AP.ending = true;
AN.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L40', 0) - 2.4, at(S, 'T19', 0) + 0.3]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'heart'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'stamp'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'gun'); };
const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, SS1, SST, SS2];
ALL.forEach(sc => sc.wideDY = 30);
// a slow, living camera drift so held shots never freeze
ALL.forEach(sc => { const d0 = sc.draw; sc.draw = function (c, t, S) { const r = d0.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.018 + 0.018 * Math.sin(t * 0.45), fx: (r.fx == null ? 160 : r.fx) + 5 * Math.sin(t * 0.31), fy: (r.fy == null ? 100 : r.fy) + 3 * Math.sin(t * 0.27 + 1) }); }; });
AM.grade = { k: 0.3 }; AN.grade = { k: 0.25 };
limitSE(ALL, { heart: [AZ, AB, AK, AN, SS1], sting: [AZ, AF] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 3; i++) { const x = 120 + i * 40; glow(c, x, 170, 20, 16, '#f8a040', 0.25 + 0.1 * Math.sin(t * 8 + i)); } }
