/* ================= 記録 #054 ツングースカ大爆発: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['ツングースカ大爆発', '穴もかけらもない大爆発'];
const PLAN_FULL = [
  { sc: TUZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.8, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: TUA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: TUB, pre: 1.0, items: ['L3', 1.0, 'L4'], tr: 'dither', td: 1.0 },
  { sc: TUC, pre: 1.2, items: ['L5', 1.0, 'L6', 1.0, 'L7'], tr: 'fromBlack', td: 1.0 },
  { sc: TUD, pre: 1.2, items: ['L8', 1.2, 'L9', 1.0, 'L10'], tr: 'dither', td: 1.0 },
  { sc: TUE, pre: 1.2, items: ['L11', 1.0, 'L12', 1.0, 'L13'], tr: 'blinds', td: 1.0 },
  { sc: TUF, pre: 1.0, items: ['L14', 1.0, 'L15', 1.0, 'L16', 1.0, 'L17'], tr: 'dither', td: 1.0 },
  { sc: TUG, pre: 1.2, items: ['L18', 1.2, 'L19', 1.6, 'L20'], tr: 'dither', td: 1.0 }, // midpoint turn: then what exploded?
  { sc: TUH, pre: 1.6, items: ['L21', 1.0, 'L22', 1.2, 'L23'], tr: 'fromBlack', td: 1.2 },
  { sc: TUI, pre: 1.2, items: ['L24', 1.0, 'L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28'], tr: 'dither', td: 1.0 },
  { sc: TUJ, pre: 1.2, items: ['L29', 1.0, 'L30', 1.0, 'L31', 1.2, 'L32', 1.0, 'L33', 1.0, 'L34'], tr: 'dither', td: 1.0 },
  { sc: TUK, pre: 2.4, items: ['L35', 1.4, 'L36', 1.0, 'L37', 1.2, 'L38', 1.0, 'L39', 1.0, 'L40'], tr: 'fromBlack', td: 1.2 }, // the pause before the answer
  { sc: TUN, pre: 1.2, items: ['L41', 1.0, 'L42', 1.0, 'L43'], tr: 'blinds', td: 1.0 },
  { sc: TUM, pre: 1.6, items: ['L44', 1.4, 'L45', 1.6, 'L46'], tr: 'iris', td: 1.4 },
];
// Short: S1 the blast → T2 London → windows, the quake (L4) → Kulik found nothing (L18) → T3 → no radioactivity (L23) → the comet theory (L30) → S2 loops before the minerals
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: TUB, pre: 0.1, items: ['L4'], tr: 'dither', td: 0.3 },
  { sc: TUG, pre: 0.1, items: ['L18'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: TUH, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: TUJ, pre: 0.1, items: ['L30'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
TUZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'C1', 0) - 0.3, 'whoosh'); ev(at(S, 'C1', 0) + 1.2, 'thunder'); ev(at(S, 'C2', 0), 'crackle', 3); ev(at(S, 'C3', 0), 'wind', 3); };
TUA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'tick', 2); ev(at(S, 'L2', 0), 'wind', 3); };
TUB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 0), 'burn'); ev(at(S, 'L3', 1), 'crackle', 4); ev(at(S, 'L4', 0), 'snap'); ev(at(S, 'L4', 2), 'thunder'); ev(at(S, 'L4', 4), 'thud'); };
TUC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 0), 'sting'); ev(at(S, 'L6', 0), 'sparkle'); ev(at(S, 'L7', 0), 'toll'); };
TUD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 0), 'wind', 3); ev(at(S, 'L9', 0), 'toll'); ev(at(S, 'L10', 1), 'stamp'); ev(at(S, 'L10', 2), 'stamp'); ev(at(S, 'L10', 3), 'stamp'); };
TUE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L11', 0), 'shine'); ev(at(S, 'L11', 3), 'step'); ev(at(S, 'L12', 1), 'whoosh'); ev(at(S, 'L12', 3), 'thud'); ev(at(S, 'L13', 0), 'type'); };
TUF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 0), 'step'); ev(at(S, 'L15', 0), 'tick', 3); ev(at(S, 'L16', 0), 'splash'); ev(at(S, 'L17', 0), 'wind', 3); };
TUG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'stamp'); ev(at(S, 'L18', 4), 'drop'); ev(at(S, 'L19', 0), 'drip'); ev(at(S, 'L20', 0), 'heart'); };
TUH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 0), 'type'); ev(at(S, 'L22', 0), 'step'); ev(at(S, 'L23', 0), 'tick', 3); ev(at(S, 'L23', 1), 'stamp'); };
TUI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'type'); ev(at(S, 'L25', 0), 'whoosh'); ev(at(S, 'L26', 0), 'wind', 2); ev(at(S, 'L27', 0), 'sparkle'); ev(at(S, 'L28', 0), 'clang'); };
TUJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 0), 'toll'); ev(at(S, 'L30', 0), 'whoosh'); ev(at(S, 'L31', 0), 'drip'); ev(at(S, 'L32', 0), 'wind', 3); ev(at(S, 'L33', 0), 'splash'); ev(at(S, 'L34', 0), 'type'); };
TUK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L35', 0), 'sting'); ev(at(S, 'L36', 0), 'dig'); ev(at(S, 'L37', 0), 'sparkle'); ev(at(S, 'L38', 1), 'shine'); ev(at(S, 'L40', 0), 'whoosh'); ev(at(S, 'L40', 3), 'thunder'); ev(at(S, 'L40', 4), 'stamp'); };
TUN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 0), 'type'); ev(at(S, 'L42', 0), 'shine'); ev(at(S, 'L43', 0), 'sparkle'); };
TUM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L44', 0), 'wind', 4); ev(at(S, 'L45', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'whoosh'); ev(1.4, 'thunder'); ev(at(S, 'S1', 3), 'crackle', 3); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'T2', 0), 'sparkle'); ev(at(S, 'T3', 0), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'dig'); ev(at(S, 'S2', 1), 'tick', 3); };
TUG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L20', 0) - 0.4, lastSe(S) + 0.6]; };
TUK.bgmTrack = (S, tr) => { tr.mute = [0, at(S, 'L35', 1)]; };
TUM.bgmTrack = (S, tr) => { tr.fin = 3; };
function TITLE_DECO(c, t) { meteor(c, t, 286, 204, 0.8); }
limitSE([TUZ, TUA, TUB, TUC, TUD, TUE, TUF, TUG, TUH, TUI, TUJ, TUK, TUN, TUM, SS1, SST, SS2], { sting: [TUC, TUK, SST], heart: [TUG] });
