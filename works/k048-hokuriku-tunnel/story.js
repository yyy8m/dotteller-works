/* ================= 記録 #048 北陸トンネル火災事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['北陸トンネル火災事故', '決まりどおり止まった'];
const PLAN_FULL = [
  { sc: KZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: KB, pre: 1.2, items: ['L3', 1.0, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: KC, pre: 1.2, items: ['L5', 1.0, 'L6'], tr: 'dither', td: 1.0 },
  { sc: KD, pre: 1.2, items: ['L7', 1.0, 'L8', 1.0, 'L9'], tr: 'dither', td: 1.0 },
  { sc: KE, pre: 1.2, items: ['L10', 1.0, 'L11', 1.0, 'L12', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: KF, pre: 1.0, items: ['L14', 1.4, 'L15', 1.4, 'L16', 1.2, 'L17'], tr: 'white', td: 0.8 }, // midpoint turn: the power goes
  { sc: KG, pre: 1.4, items: ['L18', 1.0, 'L19', 1.0, 'L20'], tr: 'fromBlack', td: 1.2 },
  { sc: KH, pre: 1.2, items: ['L21', 1.0, 'L22', 1.0, 'L23', 1.0, 'L24'], tr: 'dither', td: 1.0 },
  { sc: KI, pre: 1.2, items: ['L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28'], tr: 'blinds', td: 1.0 },
  { sc: KJ, pre: 1.4, items: ['L29', 1.2, 'L30', 1.4, 'L31', 1.2, 'L32'], tr: 'dither', td: 1.2 },
  { sc: KK, pre: 1.4, items: ['L33', 1.6, 'L34', 1.0, 'L35', 1.0, 'L36', 1.0, 'L37', 1.0, 'L38', 1.0, 'L39', 1.0, 'L40'], tr: 'dither', td: 1.2 },
  { sc: KL, pre: 1.2, items: ['L41', 2.2, 'L42', 1.0, 'L43', 1.2, 'L44', 1.0, 'L45'], tr: 'dither', td: 1.2 }, // the pause before the truth
  { sc: KM, pre: 1.2, items: ['L46', 1.2, 'L47'], tr: 'dither', td: 1.0 },
  { sc: KN, pre: 1.2, items: ['L48', 1.0, 'L49', 1.0, 'L50'], tr: 'dither', td: 1.2 },
  { sc: KO, pre: 1.4, items: ['L51', 1.4, 'L52'], tr: 'iris', td: 1.4 },
];
// Short: S1 the stopped train, fire in the diner → the rule says stop (T2) → the power goes (L15) → 30 dead, lights off (T3) → S2 loops before the cause
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: KD, pre: 0.1, items: ['L8', 0.2, 'L9'], tr: 'dither', td: 0.3 },
  { sc: KF, pre: 0.1, items: ['L15', 0.2, 'L16'], tr: 'dither', td: 0.3 },
  { sc: KG, pre: 0.1, items: ['L20'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: KH, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): the short without the 1:13 stop line
const PLAN_TIKTOK = PLAN_SHORT.map(p => p.sc === KD ? Object.assign({}, p, { items: ['L9'] }) : p);
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
KZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); if (S.t1 < 1e8) { ev(S.t1 + 0.3, 'crackle', 2); ev(at(S, 'C1', 1), 'heart'); } if (S.t2 < 1e8) { ev(S.t2 + 0.2, 'snap'); ev(S.t2 + 0.5, 'thud'); } if (S.t3 < 1e8) ev(at(S, 'C3', 1), 'sting'); };
KA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'whoosh'); ev(at(S, 'L2', 0), 'wind', 2); };
KB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 0), 'whoosh'); ev(at(S, 'L3', 1), 'tick', 4); ev(at(S, 'L4', 0), 'stamp'); };
KC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 0), 'door'); ev(at(S, 'L6', 1), 'tick'); };
KD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 1), 'crackle', 2); ev(at(S, 'L7', 2), 'step', 3); ev(at(S, 'L8', 0), 'clang'); ev(at(S, 'L8', 0) + 0.3, 'thud'); ev(at(S, 'L9', 0), 'splash'); ev(at(S, 'L9', 1), 'clang'); };
KE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 1), 'clang'); ev(at(S, 'L11', 0), 'tick', 3); ev(at(S, 'L12', 0), 'clang'); ev(at(S, 'L13', 0), 'clang'); ev(at(S, 'L13', 1), 'stamp'); };
KF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 1), 'creak'); ev(at(S, 'L15', 0), 'snap'); ev(at(S, 'L15', 1), 'snap'); ev(at(S, 'L15', 2), 'thud'); ev(at(S, 'L16', 0), 'heart'); ev(at(S, 'L17', 0), 'tick', 3); ev(at(S, 'L17', 3), 'stamp'); };
KG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'wind', 3); ev(at(S, 'L19', 2), 'tick', 4); ev(at(S, 'L20', 0), 'step', 6); ev(at(S, 'L20', 3), 'sting'); };
KH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 0), 'whoosh'); ev(at(S, 'L22', 0), 'creak'); ev(at(S, 'L23', 0), 'door'); ev(at(S, 'L23', 1), 'step', 4); ev(at(S, 'L24', 1), 'whoosh'); };
KI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L25', 0), 'tick'); ev(at(S, 'L25', 1), 'tick'); ev(at(S, 'L26', 1), 'stamp'); ev(at(S, 'L27', 0), 'siren'); ev(at(S, 'L28', 0), 'crackle', 3); };
KJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 0), 'wind', 2); ev(at(S, 'L30', 0), 'toll'); ev(at(S, 'L32', 0), 'toll'); };
KK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L33', 0), 'sting'); ev(at(S, 'L34', 0), 'type', 3); ev(at(S, 'L35', 1), 'creak'); ev(at(S, 'L36', 0), 'tick', 2); ev(at(S, 'L37', 1), 'burn'); ev(at(S, 'L38', 1), 'stamp'); ev(at(S, 'L39', 2), 'crackle', 3); ev(at(S, 'L40', 1), 'burn'); };
KL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 0), 'heart'); ev(at(S, 'L42', 0), 'type', 3); ev(at(S, 'L43', 2), 'slam'); ev(at(S, 'L44', 2), 'whoosh'); ev(at(S, 'L45', 0), 'stamp'); };
KM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L46', 3), 'gavel'); ev(at(S, 'L47', 2), 'gavel'); };
KN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L48', 0), 'whoosh'); ev(at(S, 'L48', 1), 'burn'); ev(at(S, 'L49', 2), 'stamp'); ev(at(S, 'L50', 0), 'shine'); };
KO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L51', 0), 'wind', 3); ev(at(S, 'L52', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 2), 'crackle', 2); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'stamp'); ev(at(S, 'T3', 0), 'toll'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 2); };
function TITLE_DECO(c, t) { R(c, 252, 200, 48, 32, '#5c5c58'); c.save(); c.beginPath(); c.moveTo(260, 232); c.lineTo(260, 216); c.quadraticCurveTo(276, 202, 292, 216); c.lineTo(292, 232); c.closePath(); c.fillStyle = '#040406'; c.fill(); c.restore(); glow(c, 276, 224, 10, 6, '#f86020', 0.4 + 0.2 * Math.sin(t * 8)); }
limitSE([KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KL, KM, KN, KO, SS1, SST, SS2], { heart: [KZ, KF, KL], sting: [KZ, KG, KK] });
