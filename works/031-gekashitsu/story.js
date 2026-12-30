/* ================= 文庫 #031 外科室: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { fujin: { name: '伯爵夫人', bg: ['#e8e4e0', '#a8a4b8'] }, takamine: { name: '高峰', bg: ['#2c3430', '#8c9894'] }, hakushaku: { name: '貴船伯爵', bg: ['#1c1c24', '#4c4c5c'] }, koshaku: { name: '侯爵', bg: ['#2c2018', '#5c4c3c'] }, aya: { name: '腰元・綾', bg: ['#2c1c34', '#5c3c6c'] }, kango: { name: '看護婦', bg: ['#5c6864', '#9ca8a4'] }, hakase: { name: '医博士', bg: ['#1c2028', '#3c4450'] }, shonin1: { name: '若い商人', bg: ['#2c3c24', '#5c7c4c'] }, shonin2: { name: '吉さん', bg: ['#2c3c24', '#5c7c4c'] } };
const HOOK = ['外科室', '麻酔を拒んだ、伯爵夫人'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 0.8, 'C1', 1.0, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.0, items: ['L1'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 0.8, items: ['L2', 0.8, 'L3'], tr: 'dither', td: 1.0 },
  { sc: AC, pre: 0.8, items: ['L4', 0.8, 'L6'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 0.8, items: ['L8', 0.6, 'L9', 0.8, 'L10'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 0.8, items: ['L11', 0.8, 'L12', 0.8, 'L13'], tr: 'dither', td: 1.0 },
  { sc: AF, pre: 0.8, items: ['L14', 0.5, 'L15', 0.6, 'L16', 0.4, 'L17', 0.4, 'L18', 0.8, 'L19'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 0.8, items: ['L21', 0.6, 'L22', 0.4, 'L23', 0.4, 'L24', 0.6, 'L25', 0.6, 'L26', 0.8, 'L27', 0.4, 'L28', 0.4, 'L29'], tr: 'dither', td: 1.0 },
  { sc: AH, pre: 0.6, items: ['L30', 0.4, 'L31', 0.4, 'L32'], tr: 'dither', td: 1.0 },
  { sc: AI, pre: 1.0, items: ['L33', 0.6, 'L34', 0.5, 'L35', 1.0, 'L36', 0.6, 'L37', 0.6, 'L38'], tr: 'dither', td: 1.0 },
  { sc: AJ, pre: 0.8, items: ['L40', 0.4, 'L41', 0.6, 'L42', 0.6, 'L43', 0.6, 'L44', 0.4, 'L45'], tr: 'dither', td: 1.0 },
  { sc: AK, pre: 0.6, items: ['L46', 0.4, 'L47', 0.4, 'L48', 0.6, 'L49', 0.4, 'L50'], tr: 'dither', td: 1.0 },
  { sc: AL, pre: 1.2, items: ['L51', 1.0, 'L52', 0.8, 'L53', 0.4, 'L54'], tr: 'white', td: 1.0 },
  { sc: AM, pre: 0.8, items: ['L55', 0.6, 'L56', 0.4, 'L57', 0.5, 'L58', 0.4, 'L59'], tr: 'dither', td: 1.0 },
  { sc: AN, pre: 0.8, items: ['L60', 0.4, 'L61', 0.5, 'L62', 0.3, 'L63', 0.3, 'L64', 0.5, 'L65', 0.6, 'L66', 0.5, 'L67'], tr: 'dither', td: 1.0 },
  { sc: AO, pre: 1.2, items: ['L68', 1.2, 'L69', 0.6, 'L70', 0.6, 'L71', 0.4, 'L72', 0.4, 'L73', 0.4, 'L74', 0.4, 'L75', 0.6, 'L76', 0.8, 'L77'], tr: 'dither', td: 1.0 },
  { sc: AP, pre: 1.0, items: ['L78', 0.8, 'L79', 0.6, 'L80', 1.0, 'L81', 0.8, 'L82'], tr: 'dither', td: 1.0 },
  { sc: AQ, pre: 0.8, items: ['L83', 0.5, 'L84', 0.5, 'L85', 0.6, 'L86', 0.5, 'L87', 0.8, 'L88', 0.6, 'L89'], tr: 'dither', td: 1.0 },
  { sc: AR, pre: 1.6, items: ['L90', 1.0, 'L91', 0.6, 'L92', 0.8, 'L93', 1.2, 'L94'], tr: 'white', td: 1.4 },
  { sc: AS, pre: 1.4, items: ['L95', 1.2, 'L96', 0.8, 'L97', 0.6, 'L98', 0.6, 'L99', 0.6, 'L100', 0.8, 'L101'], tr: 'iris', td: 1.2 },
  { sc: AT, pre: 0.8, items: ['L102', 0.5, 'L103', 0.3, 'L104', 0.3, 'L105', 0.5, 'L106', 0.4, 'L107', 0.6, 'L108', 0.6, 'L109', 0.4, 'L110', 0.3, 'L111', 0.8, 'L112'], tr: 'dither', td: 1.0 },
  { sc: BU, pre: 0.8, items: ['L113', 0.8, 'L114', 0.8, 'L115'], tr: 'dither', td: 1.0 },
  { sc: AV, pre: 1.0, items: ['L116', 0.8, 'L117', 1.6, 'L118', 1.2, 'L119'], tr: 'dither', td: 1.2 },
  { sc: AW, pre: 1.2, items: ['L120'], tr: 'white', td: 1.4 },
];
// Short (>60 s): the refusal → the secret → "高峰様だろうね" (mid hook) → "メスを" / "責任を負って" → "どうぞ" → S2 loops back to S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AG, pre: 0.1, items: ['L23', 0.2, 'L26'], tr: 'dither', td: 0.3 },
  { sc: AI, pre: 0.1, items: ['L34', 0.3, 'L38'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: AL, pre: 0.1, items: ['L52'], tr: 'dither', td: 0.3 },
  { sc: AM, pre: 0.1, items: ['L55', 0.3, 'L57'], tr: 'dither', td: 0.3 },
  { sc: AN, pre: 0.1, items: ['L67'], tr: 'dither', td: 0.3 },
  { sc: AO, pre: 0.1, items: ['L70', 0.3, 'L77'], tr: 'dither', td: 0.3 },
  { sc: AP, pre: 0.1, items: ['L79'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'C0', 0), 'heart'); ev(at(S, 'C3', 0), 'toll'); };
AA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); };
AC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L4', 0), 'step', 4); };
AD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 0), 'creak'); };
AE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L12', 0), 'sting'); };
AF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L14', 0), 'creak'); ev(at(S, 'L19', 0), 'heart'); };
AG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L26', 0), 'thud'); };
AI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L34', 1), 'toll'); ev(at(S, 'L37', 0), 'heart'); };
AJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L42', 2), 'crackle'); };
AL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L52', 0), 'excl'); ev(at(S, 'L52', 0) + 0.8, 'stamp'); };
AM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L55', 2), 'sting'); };
AN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L62', 0), 'step', 4); ev(at(S, 'L63', 0), 'excl'); };
AO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L69', 0), 'creak'); ev(at(S, 'L71', 3), 'shine'); ev(at(S, 'L77', 0), 'toll'); };
AP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L81', 0), 'sparkle'); ev(at(S, 'L82', 0), 'heart'); };
AQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L84', 0), 'stamp'); ev(at(S, 'L89', 0), 'heart'); };
AR.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L90', 0), 'whoosh'); ev(at(S, 'L92', 0), 'toll'); };
AS.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L96', 0), 'shine'); ev(at(S, 'L99', 2), 'sparkle'); };
BU.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L114', 0), 'sparkle'); };
AV.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L118', 0), 'toll'); };
AW.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L120', 0), 'toll'); ev(S.tEnd, 'end'); };
AW.bgmTrack = (S, tr) => { tr.fin = 3; };
AR.bgmTrack = (S, tr) => { tr.mute = [-0.4, at(S, 'L90', 0) + 0.2]; };
AQ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L89', 0) - 0.5, at(S, 'L89', 0) + 0.1]; };
SS1.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'S1', 2), 'heart'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'T2', 1), 'excl'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
limitSE(ALL, { heart: [AZ, AP, AQ], sting: [AE, AM] }, { heart: 'thump', sting: 'thud' });
function TITLE_DECO(c, t) { c.save(); c.translate(160, 176); for (let p = 0; p < 5; p++) { const a = p / 5 * TAU; E(c, Math.cos(a) * 6, Math.sin(a) * 6, 5, 5, '#d83c54'); } E(c, 0, 0, 2.5, 2.5, '#f8e070'); c.restore(); }
