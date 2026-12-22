/* ================= 文庫 #028 ろくろ首: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { kairyu: { name: '回龍', bg: ['#0c0c14', '#2c2c44'] }, aruji: { name: '主人', bg: ['#140c08', '#4c3420'] }, onna: { name: '女の首', bg: ['#0a040a', '#2c1424'] }, rojin: { name: '年老いた役人', bg: ['#1c140c', '#5c4430'] }, tozoku: { name: '追いはぎ', bg: ['#14140c', '#4c4c2c'] } };
const HOOK = ['ろくろ首', '眠る五人に、首がない'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 0.8, 'C1', 1.0, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 1.0, items: ['L2', 0.8, 'L3'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 0.8, items: ['L4', 0.8, 'L5'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 1.0, items: ['L6', 0.8, 'L7'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 0.8, items: ['L8', 0.6, 'KI1', 0.5, 'KA1', 0.5, 'KI2', 0.6, 'L9'], tr: 'dither', td: 1.0 },
  { sc: AF, pre: 0.8, items: ['L10', 0.6, 'L11', 0.6, 'L12'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 0.8, items: ['L13', 0.6, 'L14', 0.6, 'KA2', 0.5, 'KI3', 0.4, 'KI4', 0.6, 'KA3'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 1.0, items: ['L15', 0.8, 'L16', 0.8, 'L17'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.6, items: ['L18', 1.2, 'L19', 1.0, 'L20', 0.6, 'KA4'], tr: 'blinds', td: 1.0 },
  { sc: AJ, pre: 0.8, items: ['L21', 0.6, 'L22'], tr: 'dither', td: 1.0 },
  { sc: AK, pre: 0.8, items: ['L23', 0.6, 'KI5', 0.5, 'KI6'], tr: 'iris', td: 1.0 },
  { sc: AL, pre: 0.6, items: ['L24', 0.5, 'ON1', 0.6, 'L25', 0.4, 'KI7'], tr: 'dither', td: 1.0 },
  { sc: AM, pre: 0.6, items: ['L26', 0.6, 'L27', 0.6, 'L28'], tr: 'white', td: 0.8 },
  { sc: AN, pre: 1.0, items: ['L29', 0.6, 'L30', 0.5, 'KA5', 0.6, 'L31'], tr: 'dither', td: 1.0 },
  { sc: AO, pre: 1.0, items: ['L32', 0.6, 'L33'], tr: 'dither', td: 1.0 },
  { sc: AP, pre: 0.8, items: ['KA6', 0.6, 'L34', 0.8, 'RO1'], tr: 'dither', td: 1.0 },
  { sc: AQ, pre: 2.2, items: ['L35', 1.6, 'RO2', 0.6, 'RO3', 0.6, 'KA7'], tr: 'iris', td: 1.2 },
  { sc: AR, pre: 0.8, items: ['L36'], tr: 'dither', td: 1.0 },
  { sc: AS, pre: 1.2, items: ['L37', 1.0, 'L38', 0.6, 'TO1', 0.5, 'KA8', 0.6, 'L39'], tr: 'dither', td: 1.0 },
  { sc: AT, pre: 0.8, items: ['L40', 0.8, 'L41', 1.0, 'L42'], tr: 'dither', td: 1.4 },
];
// Short (40-55 s): S1 (headless sleepers) → no blood → the heads in the wood → "the body is gone" → the master's head rages → S2 loops
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AI, pre: 0.1, items: ['L20'], tr: 'dither', td: 0.3 },
  { sc: AK, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['ON1', 0.3, 'L25'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the old book's rule and the head biting the sleeve
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AI, pre: 0.1, items: ['L20', 0.3, 'KA4'], tr: 'dither', td: 0.3 },
  { sc: AK, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['ON1', 0.3, 'L25'], tr: 'dither', td: 0.3 },
  { sc: AM, pre: 0.1, items: ['L27'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'C0', 0), 'door'); ev(at(S, 'C1', 1), 'stamp'); ev(at(S, 'C3', 0), 'whoosh'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L2', 0), 'wind', 3); ev(at(S, 'L3', 0), 'fall', 2); };
AC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L4', 2), 'toll'); ev(at(S, 'L4', 2) + 0.1, 'stamp'); ev(at(S, 'L5', 0), 'step', 4); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L6', 0), 'wind', 3); ev(at(S, 'L7', 0), 'breath'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 0), 'step', 3); ev(at(S, 'L9', 1), 'step', 3); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L10', 0), 'step', 4); ev(at(S, 'L11', 1), 'shine'); ev(at(S, 'L12', 0), 'rain', 6); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L13', 0), 'crackle'); ev(at(S, 'KI3', 3), 'stamp'); };
AH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L15', 0), 'toll'); ev(at(S, 'L16', 0), 'wind', 3); ev(at(S, 'L17', 2), 'creak'); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L18', 2), 'heart'); ev(at(S, 'L19', 1), 'stamp'); ev(at(S, 'L20', 0), 'sting'); ev(at(S, 'KA4', 3), 'stamp'); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L21', 0), 'thud'); ev(at(S, 'L22', 1), 'creak'); ev(at(S, 'L22', 2), 'step', 3); };
AK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L23', 1), 'whoosh'); ev(at(S, 'L23', 3), 'excl'); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L24', 0), 'whoosh'); ev(at(S, 'L24', 3), 'whoosh'); ev(at(S, 'L25', 0), 'sting'); ev(at(S, 'KI7', 8), 'stamp'); };
AM.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 5; k++) ev(at(S, 'L26', 1) + k * 0.45, 'whoosh'); ev(at(S, 'L27', 3), 'snap'); ev(at(S, 'L28', 3), 'thud'); };
AN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L29', 2), 'step', 3); ev(at(S, 'L30', 0), 'shine'); ev(at(S, 'L31', 0), 'step', 4); };
AO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L32', 2), 'excl'); ev(at(S, 'L33', 0), 'clang'); };
AP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L34', 4), 'stamp'); ev(at(S, 'L34', 6), 'step'); };
AQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L35', 2), 'heart'); ev(at(S, 'RO2', 2), 'stamp'); ev(at(S, 'KA7', 2), 'stamp'); };
AR.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L36', 0), 'sparkle'); ev(at(S, 'L36', 4), 'step', 3); };
AS.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L37', 0), 'toll'); ev(at(S, 'TO1', 4), 'stamp'); ev(at(S, 'L39', 0), 'step', 3); };
AT.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L41', 3), 'thud'); ev(at(S, 'L42', 0), 'toll'); ev(S.tEnd, 'end'); };
AT.bgmTrack = (S, tr) => { tr.fin = 3; };
AT.ending = true;
AQ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L35', 0) - 2.2, at(S, 'RO2', 0) + 0.3]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'creak'); ev(2.5, 'stamp'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'whoosh'); };
const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, AR, AS, AT, SS1, SS2];
ALL.forEach(sc => sc.wideDY = 30);
ALL.forEach(sc => { const d0 = sc.draw; sc.draw = function (c, t, S) { const r = d0.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.018 + 0.018 * Math.sin(t * 0.45), fx: (r.fx == null ? 160 : r.fx) + 5 * Math.sin(t * 0.31), fy: (r.fy == null ? 100 : r.fy) + 3 * Math.sin(t * 0.23) }); }; });
AQ.grade = { k: 0.2 }; AI.grade = { k: 0.2 };
limitSE(ALL, { heart: [AI, AQ], sting: [AI, AL] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 3; i++) flyHead(c, 110 + i * 50, 172 + 5 * Math.sin(t * 2 + i), t, { s: 0.9, i, female: i === 1 }); }
