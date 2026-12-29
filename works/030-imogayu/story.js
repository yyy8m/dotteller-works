/* ================= 文庫 #030 芋粥: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { goi: { name: '五位', bg: ['#141418', '#3c4048'] }, toshihito: { name: '藤原利仁', bg: ['#0c1020', '#1c3460'] }, kodomo: { name: '子ども', bg: ['#1c1408', '#6c5430'] }, roto: { name: '年老いた家来', bg: ['#1c100c', '#5c3424'] }, arihito: { name: '有仁', bg: ['#140c18', '#4c3454'] } };
const HOOK = ['芋粥', '飽きるほど、食べたかった'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 0.8, 'C1', 1.0, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 0.8, items: ['L2', 0.8, 'L3', 0.8, 'L4'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 0.8, items: ['L5', 0.8, 'L6', 0.8, 'L7'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 0.8, items: ['L8', 0.6, 'GO1', 1.0, 'L9', 0.8, 'L10', 0.8, 'L11'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 0.8, items: ['L12', 0.6, 'L13', 0.5, 'GO2', 0.6, 'L14', 0.5, 'KO1', 0.8, 'L15'], tr: 'dither', td: 1.0 },
  { sc: AF, pre: 1.0, items: ['L16', 0.8, 'L17', 0.8, 'L18', 0.8, 'L19'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 0.8, items: ['L20', 0.6, 'L21', 0.6, 'L22', 0.5, 'GO3', 0.6, 'TO1', 0.5, 'L23', 0.5, 'TO2', 0.6, 'L24', 0.5, 'TO3', 0.8, 'GO4', 0.6, 'L25', 0.8, 'L26'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 1.0, items: ['L27', 0.6, 'L28', 0.6, 'L29', 0.4, 'GO5', 0.4, 'TO4', 0.6, 'L30', 0.4, 'GO6', 0.6, 'TO5', 0.8, 'L31', 0.5, 'GO7', 0.5, 'TO6', 0.8, 'L32'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 0.8, items: ['L33', 0.5, 'TO7', 0.6, 'L34', 0.8, 'L35'], tr: 'dither', td: 1.0 },
  { sc: AJ, pre: 0.8, items: ['L36', 0.5, 'RO1', 0.4, 'RO2', 0.6, 'TO8', 0.6, 'L37'], tr: 'dither', td: 1.0 },
  { sc: AK, pre: 1.2, items: ['L38', 0.8, 'L39', 1.0, 'L40', 0.5, 'RO3', 0.8, 'L41', 0.8, 'L42'], tr: 'iris', td: 1.0 },
  { sc: AL, pre: 1.4, items: ['L43', 0.8, 'L44', 0.8, 'L45', 1.0, 'L46', 1.6, 'L47'], tr: 'white', td: 1.0 },
  { sc: AM, pre: 0.8, items: ['L48', 0.6, 'L49', 0.5, 'AR1', 0.6, 'L50', 0.5, 'TO9', 0.6, 'L51', 0.5, 'GO8', 0.4, 'AR2', 0.4, 'GO9'], tr: 'dither', td: 1.0 },
  { sc: AN, pre: 1.0, items: ['L52', 0.5, 'TO10', 0.6, 'L53'], tr: 'dither', td: 1.0 },
  { sc: AO, pre: 1.2, items: ['L54', 0.8, 'L55', 1.0, 'L56'], tr: 'dither', td: 1.0 },
  { sc: AP, pre: 1.2, items: ['L57', 0.8, 'L58', 1.6, 'L59'], tr: 'dither', td: 1.4 },
];
// Short (>60 s): the wish → "飽きるほど" → the feast and Toshihito's offer → the fox messenger → the yams to the eaves → appetite gone → S2 loops back
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AF, pre: 0.1, items: ['L19'], tr: 'dither', td: 0.3 },
  { sc: AG, pre: 0.1, items: ['GO3', 0.3, 'TO1', 0.3, 'TO2'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L44', 0.3, 'L47'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'C0', 0), 'wind', 3); ev(at(S, 'C1', 0), 'crackle'); ev(at(S, 'C3', 0), 'shine'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L4', 0), 'step', 3); };
AC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L7', 3), 'thud'); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 3), 'snap'); ev(at(S, 'L10', 0), 'sparkle'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L12', 0), 'thud'); ev(at(S, 'KO1', 2), 'stamp'); ev(at(S, 'L15', 0), 'toll'); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L16', 3), 'sparkle'); ev(at(S, 'L17', 0), 'shine'); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'TO1', 0), 'excl'); ev(at(S, 'L25', 0), 'snap'); };
AH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L27', 0), 'step', 4); ev(at(S, 'TO5', 1), 'stamp'); ev(at(S, 'L30', 0), 'step', 4); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L33', 2), 'whoosh'); ev(at(S, 'L33', 4), 'excl'); ev(at(S, 'L34', 0), 'whoosh'); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L36', 2), 'step', 4); ev(at(S, 'RO1', 5), 'sting'); };
AK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L39', 0), 'heart'); ev(at(S, 'L40', 0), 'toll'); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L43', 1), 'creak'); ev(at(S, 'L44', 0), 'sting'); ev(at(S, 'L45', 0), 'crackle'); ev(at(S, 'L47', 0), 'heart'); };
AM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L48', 0), 'shine'); ev(at(S, 'AR2', 3), 'stamp'); };
AN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L52', 0), 'sparkle'); ev(at(S, 'L53', 0), 'whoosh'); };
AO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L56', 1), 'sparkle'); };
AP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L58', 0), 'wind', 3); ev(at(S, 'L58', 4), 'stamp'); ev(at(S, 'L59', 0), 'toll'); ev(S.tEnd, 'end'); };
AP.bgmTrack = (S, tr) => { tr.fin = 3; };
AL.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L46', 0) - 0.4, at(S, 'L47', 0) + 0.3]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'S1', 2), 'sparkle'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'T2', 1), 'whoosh'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
limitSE(ALL, { heart: [AK, AL], sting: [AJ, AL] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { wan(c, 160, 176, 1.6, { full: true, steam: true, t }); }
