/* ================= 文庫 #032 山椒大夫: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { haha: { name: '母', bg: ['#140c18', '#4c3c5c'] }, anju: { name: '安寿', bg: ['#0c0c14', '#2c3044'] }, zushio: { name: '厨子王', bg: ['#0c0c14', '#2c3044'] }, yamaoka: { name: '山岡大夫', bg: ['#140c08', '#4c3018'] }, sansho: { name: '山椒大夫', bg: ['#140404', '#5c1c0c'] }, saburo: { name: '三郎', bg: ['#06060c', '#2c1c1c'] }, donmyo: { name: '曇猛律師', bg: ['#140c04', '#5c4020'] }, morozane: { name: '藤原師実', bg: ['#1c140c', '#6c5434'] }, roubo: { name: '盲いた女', bg: ['#1c2c3c', '#8cacc8'] } };
const HOOK = ['山椒大夫', '姉は、髪を切らせた'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 0.8, 'C1', 0.8, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 0.8, items: ['L2', 0.8, 'L3', 0.8, 'L4'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 0.8, items: ['L5', 0.6, 'L6', 0.8, 'L7', 0.8, 'L8', 0.8, 'L9'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 1.0, items: ['L10', 0.8, 'L11', 1.0, 'L12', 1.0, 'L13', 0.6, 'L14'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 0.8, items: ['L15', 0.6, 'L16', 0.5, 'L17', 0.8, 'L18'], tr: 'dither', td: 1.0 },
  { sc: AF, pre: 1.0, items: ['L19', 0.8, 'L20'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 0.8, items: ['L21', 0.6, 'L22', 0.8, 'L23'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 0.8, items: ['L24', 0.8, 'L25', 0.8, 'L26'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.0, items: ['L27', 0.5, 'L28', 0.8, 'L29', 0.5, 'L30', 0.8, 'L31'], tr: 'dither', td: 1.0 },
  { sc: AJ, pre: 1.0, items: ['L32', 1.0, 'L33'], tr: 'iris', td: 1.0 },
  { sc: AK, pre: 1.2, items: ['L34', 0.6, 'L35', 0.5, 'L36'], tr: 'dither', td: 1.0 },
  { sc: AL, pre: 1.0, items: ['L37', 0.5, 'L38', 0.6, 'L39', 0.8, 'L40', 0.5, 'L41', 0.8, 'L42'], tr: 'white', td: 1.0 },
  { sc: AM, pre: 1.2, items: ['L43', 0.6, 'L44', 0.6, 'L45', 0.6, 'L46', 0.5, 'L47', 0.5, 'L48', 0.8, 'L49', 0.5, 'L50'], tr: 'dither', td: 1.0 },
  { sc: AN, pre: 0.8, items: ['L51', 0.5, 'L52', 0.8, 'L53', 1.6, 'L54'], tr: 'dither', td: 1.0 },
  { sc: AO, pre: 1.4, items: ['L55', 0.5, 'L56', 0.8, 'L57', 0.5, 'L58', 0.8, 'L59', 0.8, 'L60'], tr: 'dither', td: 1.0 },
  { sc: AP, pre: 1.0, items: ['L61', 1.2, 'L62', 0.5, 'L63', 0.6, 'L64'], tr: 'dither', td: 1.0 },
  { sc: AQ, pre: 1.0, items: ['L65', 0.5, 'L66', 0.8, 'L67', 0.8, 'L68', 0.8, 'L69'], tr: 'white', td: 1.0 },
  { sc: AR, pre: 1.2, items: ['L70', 0.8, 'L71', 2.2, 'L72', 1.4, 'L73', 1.0, 'L74', 0.8, 'L75', 1.0, 'L76'], tr: 'dither', td: 1.0 },
  { sc: AW, pre: 1.2, items: ['L77'], tr: 'white', td: 1.4 },
];
// Short (>60 s): the cut hair → the parting at sea → the only request → why the mountain? → the hair → "run to the capital" → the Jizo → S2 loops back to S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AE, pre: 0.1, items: ['L16'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L38'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L41', 0.3, 'L42'], tr: 'dither', td: 0.3 },
  { sc: AM, pre: 0.1, items: ['L46', 0.3, 'L50'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'C0', 0), 'step', 4); ev(at(S, 'C3', 0), 'toll'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L3', 2), 'sting'); };
AC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L5', 1), 'step', 4); ev(at(S, 'L7', 0), 'crackle'); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L10', 0), 'wind', 3); ev(at(S, 'L12', 0), 'heart'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L15', 0), 'whoosh'); ev(at(S, 'L18', 1), 'thud'); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L20', 3), 'stamp'); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L21', 0), 'crackle'); };
AH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L25', 0), 'whoosh'); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L29', 0), 'creak'); ev(at(S, 'L30', 0), 'sting'); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L32', 0), 'crackle'); ev(at(S, 'L32', 2), 'excl'); ev(at(S, 'L33', 3), 'heart'); };
AK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L34', 0), 'wind', 3); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L38', 2), 'stamp'); ev(at(S, 'L42', 1), 'snap'); };
AM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L45', 2), 'shine'); ev(at(S, 'L49', 0), 'sparkle'); };
AN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L53', 0), 'step', 4); ev(at(S, 'L54', 0), 'toll'); };
AO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L55', 0), 'step', 6); ev(at(S, 'L57', 0), 'creak'); ev(at(S, 'L59', 2), 'excl'); };
AP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L61', 1), 'toll'); };
AQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L67', 0), 'sparkle'); ev(at(S, 'L68', 3), 'shine'); };
AR.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L73', 0), 'step', 3); ev(at(S, 'L74', 1), 'sparkle'); ev(at(S, 'L76', 0), 'shine'); };
AW.sfx = (S, e) => { const ev = EV(e); ev(S.tEnd, 'end'); };
AW.bgmTrack = (S, tr) => { tr.fin = 3; };
AR.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L72', 0) - 1.6, at(S, 'L72', 0) - 0.1]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'S1', 1), 'snap'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'T2', 0), 'sting'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
limitSE(ALL, { heart: [AD, AJ], sting: [AB, AI, SST] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { jizo(c, t, 160, 186, 1.4, { shine: true }); }
