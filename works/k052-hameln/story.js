/* ================= 記録 #052 ハーメルンの笛吹き男: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['ハーメルンの笛吹き男', '130人の子どもが消えた'];
const PLAN_FULL = [
  { sc: HZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.2, items: ['L4', 1.0, 'L5', 1.0, 'L6'], tr: 'dither', td: 1.0 },
  { sc: HC, pre: 1.2, items: ['L7', 1.0, 'L8', 1.4, 'L9'], tr: 'blinds', td: 1.0 },
  { sc: HD, pre: 1.2, items: ['L10', 1.0, 'L11', 1.2, 'L12', 1.4, 'L13'], tr: 'fromBlack', td: 1.2 },
  { sc: HE, pre: 1.6, items: ['L14', 1.2, 'L15', 1.0, 'L16', 1.0, 'L17'], tr: 'white', td: 1.0 },
  { sc: HF, pre: 1.0, items: ['L18', 1.2, 'L19'], tr: 'dither', td: 1.0 },
  { sc: HG, pre: 1.2, items: ['L20', 1.0, 'L21'], tr: 'dither', td: 1.0 },
  { sc: HH, pre: 1.2, items: ['L22', 1.0, 'L23', 1.0, 'L24', 1.0, 'L25'], tr: 'dither', td: 1.0 },
  { sc: HI, pre: 1.4, items: ['L26', 2.2, 'L27', 1.4, 'L28', 1.0, 'L29'], tr: 'fromBlack', td: 1.2 }, // midpoint turn: no rats in the old records
  { sc: HJ, pre: 1.2, items: ['L30', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: HK, pre: 1.4, items: ['L32', 2.4, 'L33', 1.0, 'L34', 1.0, 'L35'], tr: 'fromBlack', td: 1.2 }, // the pause before the answer
  { sc: HL, pre: 1.2, items: ['L36', 1.0, 'L37', 1.0, 'L38'], tr: 'dither', td: 1.0 },
  { sc: HM, pre: 1.2, items: ['L39', 1.0, 'L40', 1.2, 'L41'], tr: 'dither', td: 1.0 },
  { sc: HN, pre: 1.2, items: ['L42', 1.0, 'L43', 1.0, 'L44', 1.0, 'L45'], tr: 'blinds', td: 1.0 },
  { sc: HO, pre: 1.2, items: ['L46', 1.0, 'L47', 1.0, 'L48', 1.0, 'L49'], tr: 'dither', td: 1.0 },
  { sc: HP, pre: 1.2, items: ['L50', 1.0, 'L51'], tr: 'dither', td: 1.0 },
  { sc: HQ, pre: 1.6, items: ['L52', 1.6, 'L53', 1.6, 'L54'], tr: 'iris', td: 1.4 },
];
// Short: S1 130 children gone, the piper → the rats and the tune (L2, L5) → the doors, the hillside, the sealed cave (L10, L11, L12) → T2 the lane → the wedding music stops (L25) → T3 → S2 loops before what the old record says
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HA, pre: 0.1, items: ['L2'], tr: 'dither', td: 0.3 },
  { sc: HB, pre: 0.1, items: ['L5'], tr: 'dither', td: 0.3 },
  { sc: HD, pre: 0.1, items: ['L11', 0.3, 'L12'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: HH, pre: 0.1, items: ['L25'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
HZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); if (S.t1 < 1e8) ev(S.t1 + 0.3, 'sparkle'); if (S.t3 < 1e8) { ev(at(S, 'C3', 0), 'tick', 3); ev(at(S, 'C3', 1), 'sting'); } };
HA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L2', 0), 'tick', 4); ev(at(S, 'L3', 1), 'shine'); };
HB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L4', 0), 'step', 3); ev(at(S, 'L5', 0), 'sparkle'); ev(at(S, 'L5', 1), 'tick', 4); ev(at(S, 'L6', 0), 'splash'); };
HC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 1), 'slam'); ev(at(S, 'L8', 0), 'step', 3); ev(at(S, 'L9', 0), 'wind', 3); ev(at(S, 'L9', 2), 'sting'); };
HD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 0), 'sparkle'); ev(at(S, 'L10', 1), 'door'); ev(at(S, 'L11', 0), 'step', 4); ev(at(S, 'L12', 0), 'thud'); ev(at(S, 'L13', 0), 'wind', 3); };
HE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 0), 'whoosh'); ev(at(S, 'L15', 0), 'toll'); ev(at(S, 'L16', 0), 'shine'); };
HF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'toll'); ev(at(S, 'L19', 0), 'wind', 3); };
HG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 0), 'clang'); ev(at(S, 'L20', 2), 'shine'); ev(at(S, 'L21', 0), 'whoosh'); };
HH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L22', 0), 'whoosh'); ev(at(S, 'L23', 0), 'wind', 2); ev(at(S, 'L24', 0), 'step', 3); ev(at(S, 'L25', 0), 'sparkle'); };
HI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 0), 'sting'); ev(at(S, 'L27', 1), 'toll'); ev(at(S, 'L28', 0), 'whoosh'); ev(at(S, 'L29', 1), 'toll'); };
HJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L30', 0), 'whoosh'); ev(at(S, 'L31', 0), 'type', 3); };
HK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 0), 'heart'); ev(at(S, 'L33', 0), 'whoosh'); ev(at(S, 'L34', 0), 'step', 3); ev(at(S, 'L35', 0), 'shine'); };
HL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L36', 0), 'whoosh'); ev(at(S, 'L37', 0), 'whoosh'); ev(at(S, 'L38', 1), 'snap'); ev(at(S, 'L38', 2), 'snap'); };
HM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L39', 0), 'type', 2); ev(at(S, 'L40', 0), 'step', 4); ev(at(S, 'L41', 1), 'shine'); };
HN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L43', 0), 'wind', 3); ev(at(S, 'L44', 0), 'stamp'); ev(at(S, 'L45', 0), 'toll'); };
HO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L47', 0), 'whoosh'); ev(at(S, 'L48', 0), 'whoosh'); ev(at(S, 'L49', 0), 'whoosh'); };
HP.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L50', 0), 'whoosh'); ev(at(S, 'L51', 4), 'shine'); };
HQ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L52', 0), 'wind', 3); ev(at(S, 'L53', 0), 'sparkle'); ev(at(S, 'L54', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 2), 'sparkle'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'T2', 0), 'sparkle'); ev(at(S, 'T3', 0), 'type', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'toll'); };
HI.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L26', 0) - 0.4, at(S, 'L28', 0) - 0.4]; };
HK.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L32', 0) - 0.4, at(S, 'L33', 0) - 0.2]; };
HQ.bgmTrack = (S, tr) => { tr.fin = 3; };
function TITLE_DECO(c, t) { flute(c, 286, 206, 0.6); }
limitSE([HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, HO, HP, HQ, SS1, SST, SS2], { sting: [HZ, HC, HI], heart: [HK] });
