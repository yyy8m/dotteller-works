/* ================= 記録 #053 ヒンデンブルク号爆発事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['ヒンデンブルク号爆発事故', '32秒で燃え落ちた飛行船'];
const PLAN_FULL = [
  { sc: GZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: GA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.0, 'L4'], tr: 'dither', td: 1.0 },
  { sc: GB, pre: 1.2, items: ['L5', 1.0, 'L6'], tr: 'dither', td: 1.0 },
  { sc: GC, pre: 1.2, items: ['L7', 1.0, 'L8', 1.0, 'L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: GD, pre: 1.4, items: ['L12', 1.0, 'L13', 1.0, 'L14', 1.2, 'L15', 1.0, 'L16'], tr: 'fromBlack', td: 1.2 },
  { sc: GE, pre: 0.6, items: ['L17', 2.4, 'L18', 0.8, 'L19', 1.6, 'L20', 1.4, 'L21', 1.0, 'L22'], tr: 'dither', td: 0.8 }, // the pause before the fire
  { sc: GF, pre: 1.6, items: ['L23', 1.4, 'L24', 1.0, 'L25', 1.2, 'L26', 1.0, 'L27', 1.0, 'L28'], tr: 'fromBlack', td: 1.2 }, // midpoint turn: why?
  { sc: GG, pre: 1.6, items: ['L29', 2.2, 'L30', 1.0, 'L31', 1.0, 'L32', 1.2, 'L33', 1.0, 'L34', 1.2, 'L35', 1.0, 'L36'], tr: 'fromBlack', td: 1.2 }, // the pause before the answer
  { sc: GH, pre: 1.2, items: ['L37', 1.0, 'L38'], tr: 'blinds', td: 1.0 },
  { sc: GI, pre: 1.2, items: ['L39', 1.0, 'L40', 1.0, 'L41', 1.0, 'L42', 1.0, 'L43', 1.0, 'L44', 1.4, 'L45'], tr: 'dither', td: 1.0 },
  { sc: GJ, pre: 1.2, items: ['L46', 1.2, 'L47'], tr: 'dither', td: 1.0 },
  { sc: GK, pre: 1.6, items: ['L48', 1.4, 'L49', 1.6, 'L50'], tr: 'iris', td: 1.4 },
];
// Short: S1 the airship bursts into flame → T2 the Atlantic in 2.5 days → 12 hours late, 97 aboard (L15, L16) → the fire, 32 s (L18, L19) → T3 → the hydrogen theory, the company's own test (L24, L27) → S2 loops before Bain's answer
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: GD, pre: 0.1, items: ['L15', 0.2, 'L16'], tr: 'dither', td: 0.3 },
  { sc: GE, pre: 0.1, items: ['L18', 0.2, 'L19'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: GF, pre: 0.1, items: ['L27'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
GZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); if (S.t1 < 1e8) { ev(at(S, 'C1', 3), 'thud'); ev(at(S, 'C1', 3) + 0.1, 'burn'); } if (S.t2 < 1e8) ev(S.t2 + 0.3, 'crackle', 3); if (S.t3 < 1e8) ev(at(S, 'C3', 0), 'tick', 3); };
GA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'wind', 3); ev(at(S, 'L2', 0), 'whoosh'); ev(at(S, 'L3', 0), 'clang'); ev(at(S, 'L4', 0), 'whoosh'); };
GB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 0), 'siren'); ev(at(S, 'L5', 3), 'whoosh'); ev(at(S, 'L6', 1), 'sparkle'); };
GC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L7', 1), 'shine'); ev(at(S, 'L8', 0), 'whoosh'); ev(at(S, 'L9', 0), 'wind', 3); ev(at(S, 'L10', 0), 'tick', 2); ev(at(S, 'L11', 0), 'whoosh'); };
GD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'wind', 3); ev(at(S, 'L13', 0), 'wind', 4); ev(at(S, 'L14', 0), 'thunder'); ev(at(S, 'L14', 0), 'rain', 4); ev(at(S, 'L15', 0), 'wind', 3); ev(at(S, 'L16', 1), 'tick', 2); };
GE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0), 'heart'); ev(at(S, 'L18', 1), 'thud'); ev(at(S, 'L18', 1) + 0.1, 'burn'); ev(at(S, 'L19', 0), 'crackle', 4); ev(at(S, 'L20', 0), 'toll'); ev(at(S, 'L21', 0), 'tick', 2); };
GF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L23', 0), 'sting'); ev(at(S, 'L24', 0), 'whoosh'); ev(at(S, 'L26', 0), 'door'); ev(at(S, 'L27', 2), 'snap'); ev(at(S, 'L28', 3), 'clang'); };
GG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 1), 'toll'); ev(at(S, 'L30', 0), 'shine'); ev(at(S, 'L32', 0), 'tick', 2); ev(at(S, 'L33', 2), 'whoosh'); ev(at(S, 'L34', 3), 'snap'); ev(at(S, 'L35', 0), 'sparkle'); };
GH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L37', 0), 'sting'); ev(at(S, 'L38', 0), 'stamp'); };
GI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L39', 0), 'wind', 3); ev(at(S, 'L41', 0), 'door'); ev(at(S, 'L42', 0), 'siren'); ev(at(S, 'L43', 1), 'clang'); ev(at(S, 'L44', 0), 'thunder'); ev(at(S, 'L45', 0), 'toll'); };
GJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L46', 0), 'tick', 3); ev(at(S, 'L47', 0), 'toll'); };
GK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L48', 0), 'wind', 4); ev(at(S, 'L49', 2), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 3), 'thud'); ev(at(S, 'S1', 3) + 0.1, 'burn'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'T2', 0), 'whoosh'); ev(at(S, 'T3', 0), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'tick', 3); };
GE.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L17', 0) - 0.4, at(S, 'L20', 0) - 0.2]; };
GG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L29', 0) - 0.4, at(S, 'L30', 0) - 0.2]; };
GK.bgmTrack = (S, tr) => { tr.fin = 3; };
function TITLE_DECO(c, t) { airship(c, t, 286, 204, 0.22, {}); }
limitSE([GZ, GA, GB, GC, GD, GE, GF, GG, GH, GI, GJ, GK, SS1, SST, SS2], { sting: [GF, GH, SST], heart: [GE] });
