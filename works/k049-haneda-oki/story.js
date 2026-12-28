/* ================= 記録 #049 全日空羽田沖墜落事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['全日空羽田沖墜落事故', '最後の交信「ロング・ベース」'];
const PLAN_FULL = [
  { sc: HZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.2, items: ['L3', 1.0, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: HC, pre: 1.2, items: ['L5', 1.0, 'L6', 1.0, 'L6b'], tr: 'dither', td: 1.0 },
  { sc: HD, pre: 1.2, items: ['L7', 1.0, 'L8', 1.0, 'L9'], tr: 'dither', td: 1.0 },
  { sc: HE, pre: 1.2, items: ['L10', 1.0, 'L11', 1.0, 'L12'], tr: 'dither', td: 1.0 },
  { sc: HF, pre: 1.2, items: ['L13', 1.0, 'L14', 1.4, 'L15', 1.4, 'L16'], tr: 'white', td: 0.8 }, // midpoint turn: the last word
  { sc: HG, pre: 1.4, items: ['L17', 1.2, 'L18', 1.2, 'L19', 1.0, 'L20'], tr: 'fromBlack', td: 1.2 },
  { sc: HH, pre: 1.2, items: ['L21', 1.0, 'L22', 1.0, 'L23', 1.0, 'L24'], tr: 'dither', td: 1.0 },
  { sc: HI, pre: 1.2, items: ['L25', 1.2, 'L26', 1.2, 'L27', 1.0, 'L28', 1.0, 'L28b'], tr: 'blinds', td: 1.0 },
  { sc: HJ, pre: 1.2, items: ['L29', 1.0, 'L30', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: HK, pre: 1.2, items: ['L32', 1.0, 'L33'], tr: 'dither', td: 1.0 },
  { sc: HL, pre: 1.2, items: ['L34', 1.0, 'L35', 1.0, 'L36', 1.0, 'L37'], tr: 'dither', td: 1.0 },
  { sc: HM, pre: 1.2, items: ['L38', 1.0, 'L39', 1.0, 'L40'], tr: 'dither', td: 1.0 },
  { sc: HN, pre: 1.4, items: ['L41', 2.6, 'L42', 1.4, 'L43', 1.2, 'L44'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: HO, pre: 1.2, items: ['L45', 1.0, 'L46', 1.0, 'L47', 1.0, 'L48'], tr: 'dither', td: 1.0 },
  { sc: HP, pre: 1.4, items: ['L49', 1.4, 'L50'], tr: 'iris', td: 1.4 },
];
// Short: S1 the tower calling, no reply → the short cut (L12) → T2 the last word → no reply, no lights (L18, L19) → the fireball (L22) → T3 133 dead, no black box → S2 loops before the verdict
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HE, pre: 0.1, items: ['L11', 0.2, 'L12'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: HG, pre: 0.1, items: ['L18', 0.2, 'L19'], tr: 'dither', td: 0.3 },
  { sc: HH, pre: 0.1, items: ['L22'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
HZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'C0', 1), 'tick', 3); if (S.t1 < 1e8) { ev(S.t1 + 0.2, 'tick', 2); ev(at(S, 'C1', 2), 'heart'); } if (S.t2 < 1e8) { ev(at(S, 'C2', 1), 'type', 2); ev(at(S, 'C2', 3), 'whoosh'); } if (S.t3 < 1e8) ev(at(S, 'C3', 1), 'sting'); };
HA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'whoosh'); ev(at(S, 'L2', 0), 'toll'); };
HB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 0), 'wind', 2); ev(at(S, 'L4', 1), 'stamp'); };
HC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 0), 'step', 3); ev(at(S, 'L6', 0), 'wind', 2); ev(at(S, 'L6b', 0), 'door'); };
HD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 0), 'whoosh'); ev(at(S, 'L8', 0), 'wind', 3); ev(at(S, 'L9', 0), 'tick', 3); };
HE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 0), 'tick', 4); ev(at(S, 'L11', 2), 'snap'); ev(at(S, 'L12', 2), 'whoosh'); };
HF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L13', 0), 'tick', 2); ev(at(S, 'L14', 0), 'tick', 2); ev(at(S, 'L15', 1), 'heart'); ev(at(S, 'L16', 1), 'whoosh'); };
HG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0), 'tick', 2); ev(at(S, 'L18', 0), 'tick', 2); ev(at(S, 'L18', 2), 'tick', 2); ev(at(S, 'L19', 0), 'wind', 3); ev(at(S, 'L20', 1), 'whoosh'); };
HH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 0), 'siren'); ev(at(S, 'L22', 2), 'thud'); ev(at(S, 'L23', 1), 'crackle', 2); ev(at(S, 'L24', 0), 'wind', 2); };
HI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L25', 0), 'splash'); ev(at(S, 'L26', 0), 'tick', 4); ev(at(S, 'L27', 0), 'wind', 3); ev(at(S, 'L28', 0), 'toll'); ev(at(S, 'L28b', 0), 'toll'); };
HJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 0), 'door'); ev(at(S, 'L30', 2), 'slam'); ev(at(S, 'L31', 0), 'clang'); };
HK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 1), 'whoosh'); ev(at(S, 'L33', 0), 'stamp'); };
HL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L34', 0), 'type', 2); ev(at(S, 'L35', 1), 'clang'); ev(at(S, 'L36', 0), 'creak'); ev(at(S, 'L37', 1), 'stamp'); };
HM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 0), 'whoosh'); ev(at(S, 'L38', 2), 'creak'); ev(at(S, 'L39', 0), 'wind', 2); ev(at(S, 'L40', 1), 'door'); };
HN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 0), 'type', 3); ev(at(S, 'L42', 2), 'stamp'); ev(at(S, 'L43', 0), 'heart'); ev(at(S, 'L44', 0), 'wind', 3); };
HO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L45', 0), 'tick', 3); ev(at(S, 'L46', 1), 'snap'); ev(at(S, 'L47', 0), 'stamp'); ev(at(S, 'L48', 0), 'shine'); };
HP.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L49', 1), 'tick', 4); ev(at(S, 'L50', 0), 'wind', 3); ev(at(S, 'L50', 2), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 2), 'tick', 2); ev(at(S, 'S1', 3), 'heart'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'tick', 2); ev(at(S, 'T3', 0), 'toll'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 2); };
function TITLE_DECO(c, t) { b727N(c, t, 296, 216, 0.3, {}); }
limitSE([HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, HO, HP, SS1, SST, SS2], { heart: [HZ, HF, HN], sting: [HZ] });
