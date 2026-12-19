/* ================= 文庫 #024 死後の恋: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { kor: { name: 'コルニコフ', bg: ['#1c0c08', '#4c2c1c'] }, rya: { name: 'リヤトニコフ', bg: ['#2c1c14', '#7c4c2c'] } };
const HOOK = ['死後の恋', '黒い宝石は、だれのもの――'];
const PLAN_FULL = [
  { sc: DZ, pre: 0.8, items: ['C0', 0.8, 'C1', 0.8, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: LA, pre: 1.0, items: ['L1', 0.8, 'L2', 0.6, 'L3'], tr: 'dither', td: 1.0 },
  { sc: LB, pre: 0.6, items: ['K1', 0.8, 'L4'], tr: 'dither', td: 1.0 },
  { sc: LC, pre: 1.0, items: ['K2', 0.6, 'L5', 0.8, 'L6'], tr: 'blinds', td: 1.0 },
  { sc: LD, pre: 1.0, items: ['L7', 0.8, 'L8'], tr: 'dither', td: 1.0 },
  { sc: LE, pre: 1.0, items: ['L9', 0.8, 'L10'], tr: 'dither', td: 1.0 },
  { sc: LF, pre: 1.0, items: ['L11', 0.8, 'L12', 1.0, 'L13', 0.6, 'R1'], tr: 'dither', td: 1.0 },
  { sc: LG, pre: 1.0, items: ['L14', 0.8, 'L15', 0.4, 'R2', 0.8, 'L16'], tr: 'dither', td: 1.0 },
  { sc: LH, pre: 1.0, items: ['L17', 1.0, 'L18', 0.8, 'L19'], tr: 'blinds', td: 1.0 },
  { sc: LI, pre: 0.8, items: ['K3', 0.6, 'L20', 0.8, 'K4', 0.8, 'L21'], tr: 'dither', td: 1.2 },
  { sc: LJ, pre: 1.2, items: ['L22', 0.8, 'L23'], tr: 'white', td: 1.0 },
  { sc: LK, pre: 0.4, items: ['L24', 0.6, 'L25'], tr: 'flash', td: 0.6 },
  { sc: LL, pre: 1.0, items: ['L26', 1.4, 'L27'], tr: 'dither', td: 1.0 },
  { sc: LM, pre: 1.0, items: ['L28', 0.8, 'L29'], tr: 'dither', td: 1.0 },
  { sc: LN, pre: 1.2, items: ['L30', 0.8, 'L31', 0.6, 'K5', 0.8, 'L32'], tr: 'iris', td: 1.2 },
  { sc: LO, pre: 1.4, items: ['L33', 1.0, 'L34'], tr: 'flash', td: 0.8 },
  { sc: LP, pre: 1.0, items: ['L35', 0.8, 'L36', 1.5, 'L37'], tr: 'dither', td: 1.0 },
  { sc: LQ, pre: 1.2, items: ['L38', 0.8, 'L39', 1.0, 'K6'], tr: 'blinds', td: 1.0 },
  { sc: LR, pre: 1.0, items: ['L40', 0.8, 'L41'], tr: 'dither', td: 1.2 },
  { sc: LS, pre: 1.0, items: ['L42', 0.8, 'L42b', 0.4, 'K7', 0.6, 'L43', 1.2, 'L44'], tr: 'dither', td: 1.0 },
  { sc: LT, pre: 0.6, items: ['K8', 0.8, 'L45', 1.5, 'K9'], tr: 'dither', td: 1.4 },
  { sc: LU, pre: 1.4, items: ['L46', 0.8, 'L47', 0.8, 'L48', 0.8, 'L49'], tr: 'iris', td: 1.2 },
  { sc: LV, pre: 1.0, items: ['L50', 0.8, 'L51'], tr: 'dither', td: 1.0 },
  { sc: LW, pre: 1.0, items: ['L52', 1.0, 'L53'], tr: 'dither', td: 1.4 },
];
// Short (40-55 s): the black jewels → "look, they are yours" → one night old → the forest shots → loops before the reveal
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: DZ, pre: 0.1, items: ['C1'], tr: 'dither', td: 0.3 },
  { sc: LF, pre: 0.1, items: ['R1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: LC, pre: 0.1, items: ['K2'], tr: 'dither', td: 0.3 },
  { sc: LI, pre: 0.1, items: ['K4'], tr: 'dither', td: 0.3 },
  { sc: LK, pre: 0.1, items: ['L24'], tr: 'dither', td: 0.3 },
  { sc: SS3, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the box opening, the greed and the silent forest
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: DZ, pre: 0.1, items: ['C1'], tr: 'dither', td: 0.3 },
  { sc: LC, pre: 0.1, items: ['K2'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: LF, pre: 0.1, items: ['L13', 0.2, 'R1'], tr: 'dither', td: 0.3 },
  { sc: LI, pre: 0.1, items: ['K4'], tr: 'dither', td: 0.3 },
  { sc: LK, pre: 0.1, items: ['L24'], tr: 'dither', td: 0.3 },
  { sc: SS3, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: LL, pre: 0.1, items: ['L27'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
DZ.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'toll'); ev(at(S, 'C0', 3), 'thud'); ev(at(S, 'C1', 0), 'sparkle'); ev(at(S, 'C2', 2), 'shine'); ev(at(S, 'C2', 3), 'sting'); ev(at(S, 'C3', 0) + 0.4, 'stamp'); ev(at(S, 'C3', 1) + 0.3, 'stamp'); };
LA.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L1', 0), 'shine'); ev(at(S, 'L2', 0), 'wind', 2); for (let k = 0; k < 4; k++) ev(at(S, 'L3', 0) + k * 0.4, 'step'); ev(at(S, 'L3', 2), 'door'); };
LB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'K1', 0), 'heart'); ev(at(S, 'L4', 3), 'excl'); };
LC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L5', 2), 'whoosh'); for (let k = 0; k < 8; k++) ev(at(S, 'L6', 1) + k * 0.5, 'tick'); ev(at(S, 'L6', 3), 'toll'); };
LD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L7', 0), 'burn'); ev(at(S, 'L7', 0) + 0.6, 'gun'); for (let k = 0; k < 5; k++) ev(at(S, 'L7', 2) + k * 0.4, 'step'); ev(at(S, 'L8', 2), 'step'); };
LE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L9', 0), 'shine'); ev(at(S, 'L10', 1), 'snap'); };
LF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L11', 0), 'type'); ev(at(S, 'L12', 2), 'creak'); ev(at(S, 'L12', 4), 'snap'); ev(at(S, 'L13', 0), 'sparkle'); };
LG.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L14', 0), 'toll'); ev(at(S, 'L15', 0), 'breath'); ev(at(S, 'L16', 2), 'heart'); };
LH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L17', 0), 'whoosh'); ev(at(S, 'L17', 1), 'gun'); for (let k = 0; k < 5; k++) ev(at(S, 'L18', 0) + 0.3 + k * 0.25, 'tick'); ev(at(S, 'L18', 4), 'stamp'); };
LI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'K4', 0), 'burn'); ev(at(S, 'L21', 0), 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'L21', 3) + k * 0.45, 'step'); ev(at(S, 'L21', 4), 'sting'); };
LJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L22', 0), 'whoosh'); ev(at(S, 'L23', 0), 'wind', 3); ev(at(S, 'L23', 4), 'shine'); };
LK.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 10; k++) ev(at(S, 'L24', 1) + k * 0.12, 'gun'); ev(at(S, 'L24', 2), 'hit'); ev(at(S, 'L24', 2) + 0.2, 'fall', 0.8); for (let k = 0; k < 6; k++) ev(at(S, 'L25', 2) + k * 0.3, 'step'); };
LL.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 16; k++) ev(at(S, 'L26', 1) + k * 0.17, 'gun'); ev(at(S, 'L27', 0), 'wind', 3); };
LM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L28', 0), 'breath'); ev(at(S, 'L28', 3), 'gun'); ev(at(S, 'L28', 4), 'gun'); ev(at(S, 'L29', 2), 'shine'); };
LN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L30', 0), 'wind', 2); ev(at(S, 'L31', 2), 'heart'); ev(at(S, 'L32', 0), 'crackle'); ev(at(S, 'L32', 3), 'snap'); };
LO.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L33', 0) - 0.8, 'burn'); ev(at(S, 'L33', 1), 'sting'); ev(at(S, 'L34', 0), 'crackle'); ev(at(S, 'L34', 2), 'heart'); };
LP.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L35', 1), 'breath'); ev(at(S, 'L35', 3), 'whoosh'); ev(at(S, 'L36', 2), 'heart'); ev(at(S, 'L37', 0) - 0.6, 'toll'); ev(at(S, 'L37', 0) + 0.3, 'fall', 0.8); };
LQ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L39', 3), 'gun'); ev(at(S, 'L39', 4), 'gun'); ev(at(S, 'K6', 0), 'drip'); };
LR.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L40', 0), 'shine'); ev(at(S, 'L41', 0), 'wind', 2); ev(at(S, 'L41', 4), 'sparkle'); };
LS.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L42', 4), 'excl'); ev(at(S, 'K7', 0), 'shine'); ev(at(S, 'L43', 0), 'drop'); ev(at(S, 'L44', 0), 'thud'); };
LT.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 4; k++) ev(at(S, 'L45', 0) + k * 0.4, 'step'); ev(at(S, 'L45', 1), 'door'); ev(at(S, 'K9', 0), 'toll'); };
LU.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L46', 0), 'whoosh'); ev(at(S, 'L47', 0), 'stamp'); ev(at(S, 'L48', 0), 'stamp'); ev(at(S, 'L49', 0), 'stamp'); };
LV.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L51', 0), 'tick'); };
LW.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L52', 0), 'wind', 2); ev(S.tEnd, 'end'); };
LW.bgmTrack = (S, tr) => { tr.fin = 3; };
LW.ending = true;
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); ev(1.0, 'sparkle'); };
SST.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 6; k++) ev(0.3 + k * 0.5, 'tick'); };
SS3.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 10; k++) ev(1.0 + k * 0.18, 'gun'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'breath'); ev(1.4, 'heart'); };
const ALLSC = [DZ, LA, LB, LC, LD, LE, LF, LG, LH, LI, LJ, LK, LL, LM, LN, LO, LP, LQ, LR, LS, LT, LU, LV, LW, SS1, SST, SS3, SS2];
ALLSC.forEach(sc => sc.wideDY = 30);
LO.grade = { k: 0.3 }; LP.grade = { k: 0.3 };
limitSE(ALLSC, { heart: [LB, LG, LI, LN, LO, LP, SS2], sting: [DZ, LI, LO, SS1] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 12; i++) { const u = fr(t * 0.12 + hash(i)); jewel(c, (hash(i * 5) * W) % W, 200 - u * 200, JCOL[i % 7], t, i, 1, 0.3); } }
