/* ================= 文庫 #033 河童: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { kanja: { name: '第二十三号', bg: ['#1c2028', '#5c6470'] }, bag: { name: 'バッグ', bg: ['#14200c', '#3c5c34'] }, tai: { name: 'おなかの子', bg: ['#0c1410', '#2c4c3c'] }, tok: { name: 'トック', bg: ['#141c24', '#3c5c6c'] }, mag: { name: 'マッグ', bg: ['#1c140c', '#5c4428'] }, junsa: { name: '巡査', bg: ['#0c0c14', '#2c2c44'] }, gael: { name: 'ゲエル', bg: ['#1c0c08', '#5c2c1c'] }, rou: { name: '年をとった河童', bg: ['#1c2414', '#6c8454'] } };
const HOOK = ['河童', '人間を笑う国'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 0.8, 'C1', 0.8, 'C2', 0.6, 'C3', 1.2, 'C4'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 0.8, items: ['L2', 0.8, 'L3', 0.8, 'L4', 0.8, 'L5', 0.8, 'L6', 0.8, 'L7', 0.6, 'L8'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 1.4, items: ['L9', 0.8, 'L10', 0.8, 'L11'], tr: 'white', td: 1.0 },
  { sc: AD, pre: 1.0, items: ['L12', 1.0, 'L13', 0.8, 'L14'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 1.0, items: ['L15', 0.6, 'L16', 0.8, 'L17', 1.0, 'L18'], tr: 'dither', td: 1.0 },
  { sc: AF, pre: 1.0, items: ['L19', 0.8, 'L20', 0.6, 'L21'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 1.0, items: ['L22', 0.8, 'L23', 0.6, 'L24'], tr: 'iris', td: 1.0 },
  { sc: AH, pre: 1.0, items: ['L25', 0.4, 'L26', 0.6, 'L27', 0.6, 'L28', 0.6, 'L29'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.2, items: ['L30', 0.8, 'L31', 0.8, 'L32', 1.4, 'L33', 1.0, 'L34', 1.0, 'L35', 1.0, 'L36', 1.2, 'L37'], tr: 'dither', td: 1.0 },
  { sc: AJ, pre: 1.6, items: ['L38', 1.0, 'L39', 0.6, 'L40', 0.8, 'L41', 1.0, 'L42', 0.8, 'L43'], tr: 'fromBlack', td: 1.2 },
  { sc: AK, pre: 1.2, items: ['L44', 0.8, 'L45', 0.6, 'L46', 0.6, 'L47', 0.8, 'L48', 0.5, 'L49', 1.0, 'L50', 0.6, 'L51', 0.5, 'L52'], tr: 'dither', td: 1.0 },
  { sc: AL, pre: 1.2, items: ['L53', 0.8, 'L54', 0.8, 'L55', 0.6, 'L56', 0.8, 'L57'], tr: 'white', td: 1.0 },
  { sc: AM, pre: 1.2, items: ['L58', 0.8, 'L59', 0.8, 'L60', 1.2, 'L61', 2.2, 'L62', 1.4, 'L63'], tr: 'dither', td: 1.0 },
  { sc: AN, pre: 1.2, items: ['L64', 1.2, 'L65'], tr: 'dither', td: 1.0 },
  { sc: AW, pre: 1.4, items: ['L66'], tr: 'white', td: 1.4 },
];
// Short (>60 s): the fall → the kappa on the rock → topsy-turvy → T2 → the question before birth → "performance forbidden" → S2 loops back to S1 (the ward stays unexplained)
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AB, pre: 0.1, items: ['L5'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: AE, pre: 0.1, items: ['L16', 0.4, 'L17'], tr: 'dither', td: 0.3 },
  { sc: AH, pre: 0.1, items: ['L26', 0.4, 'L27', 0.4, 'L28'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'C0', 0), 'wind', 3); ev(at(S, 'C3', 0), 'sting'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L2', 0), 'step', 4); ev(at(S, 'L4', 1), 'sting'); ev(at(S, 'L6', 0), 'whoosh'); ev(at(S, 'L8', 0), 'fall', 1.2); };
AC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L9', 0), 'heart'); ev(at(S, 'L10', 0), 'step', 4); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L12', 3), 'sparkle'); ev(at(S, 'L14', 0), 'excl'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L17', 0), 'shine'); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L19', 1), 'step', 3); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L22', 0), 'step', 3); };
AH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L26', 0), 'excl'); ev(at(S, 'L27', 1), 'clang'); ev(at(S, 'L29', 1), 'thud'); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L31', 0), 'creak'); ev(at(S, 'L33', 0), 'sting'); ev(at(S, 'L36', 1), 'step', 6); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L38', 0), 'toll'); };
AK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L50', 0), 'creak'); ev(at(S, 'L50', 1), 'shine'); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L53', 0), 'step', 4); ev(at(S, 'L57', 1), 'sting'); };
AM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L61', 0), 'creak'); ev(at(S, 'L62', 0), 'heart'); };
AN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L65', 0), 'toll'); };
AW.sfx = (S, e) => { const ev = EV(e); ev(S.tEnd, 'end'); };
AW.bgmTrack = (S, tr) => { tr.fin = 3; };
AM.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L62', 0) - 1.6, at(S, 'L62', 0) + 2.5]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'S1', 1), 'fall', 1.2); };
SST.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'T2', 0), 'sting'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
limitSE(ALL, { heart: [AC, AM], sting: [AZ, AB, AI, AL, SST] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { kp(c, TOK, 160, 196, { s: 1.4 }); }
