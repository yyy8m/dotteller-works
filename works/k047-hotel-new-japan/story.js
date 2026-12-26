/* ================= 記録 #047 ホテルニュージャパン火災: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = {};
const HOOK = ['ホテルニュージャパン火災', '鳴らなかったベル'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L4', 1.0, 'L5', 1.0, 'L6', 1.0, 'L7', 1.0, 'L8'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.3, items: ['L9', 1.0, 'L10', 1.0, 'L11', 1.0, 'L12'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.3, items: ['L13', 1.0, 'L14', 1.0, 'L15', 1.0, 'L16'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.0, items: ['L17', 1.0, 'L18', 1.0, 'L19', 1.6, 'L20', 1.2, 'L21'], tr: 'white', td: 0.8 }, // midpoint turn: no one was told
  { sc: NF, pre: 1.4, items: ['L22', 1.2, 'L23', 1.0, 'L24', 1.0, 'L25'], tr: 'fromBlack', td: 1.2 },
  { sc: NG, pre: 1.3, items: ['L26', 1.2, 'L27', 1.4, 'L28', 1.0, 'L29', 1.0, 'L30'], tr: 'dither', td: 1.0 },
  { sc: NH, pre: 1.3, items: ['L31', 1.0, 'L32', 1.2, 'L33'], tr: 'blinds', td: 1.0 },
  { sc: NI, pre: 1.4, items: ['L34', 2.2, 'L35', 1.0, 'L36', 1.0, 'L37', 1.0, 'L38', 1.0, 'L39', 1.0, 'L40'], tr: 'dither', td: 1.2 }, // the pause before the truth
  { sc: NJ, pre: 1.3, items: ['L41', 1.0, 'L42', 1.0, 'L43'], tr: 'dither', td: 1.2 },
  { sc: NK, pre: 1.3, items: ['L44', 1.0, 'L45', 1.2, 'L46', 1.6, 'L47'], tr: 'iris', td: 1.4 },
];
// Short: S1 the fire on 9F → smoke under the ceiling → the guard and the bell (T2) → the flashover → T3 33 died, no sprinklers → S2 loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L11'], tr: 'dither', td: 0.3 },
  { sc: ND, pre: 0.1, items: ['L15'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NE, pre: 0.1, items: ['L20'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: NI, pre: 0.1, items: ['L38'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = PLAN_SHORT;
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'crackle', 3); ev(at(S, 'C0', 2), 'hit'); if (S.t1 < 1e8) { ev(S.t1 + 0.4, 'whoosh'); ev(at(S, 'C1', 1), 'heart'); } if (S.t2 < 1e8) ev(S.t2 + 0.2, 'crackle', 2); if (S.t3 < 1e8) { ev(S.t3 + 0.1, 'toll'); ev(at(S, 'C3', 3), 'sting'); } };
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'whoosh'); ev(at(S, 'L2', 0), 'tick', 3); ev(at(S, 'L3', 0), 'stamp'); };
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L4', 0), 'whoosh'); ev(at(S, 'L5', 2), 'stamp'); ev(at(S, 'L6', 0), 'step', 4); ev(at(S, 'L7', 1), 'tick', 3); ev(at(S, 'L8', 1), 'stamp'); };
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L9', 1), 'tick'); ev(at(S, 'L10', 0), 'step', 4); ev(at(S, 'L11', 0), 'sting'); ev(at(S, 'L12', 0), 'step', 3); };
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L13', 1), 'door'); ev(at(S, 'L14', 0), 'crackle', 2); ev(at(S, 'L15', 0), 'whoosh'); ev(at(S, 'L15', 2), 'crackle', 2); ev(at(S, 'L16', 1), 'snap'); };
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L17', 0), 'tick', 2); ev(at(S, 'L18', 1), 'clang'); ev(at(S, 'L19', 0), 'crackle'); ev(at(S, 'L20', 0), 'heart'); ev(at(S, 'L21', 0), 'wind', 2); };
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L22', 1), 'thunder'); ev(at(S, 'L23', 0), 'crackle', 3); ev(at(S, 'L24', 0), 'tick', 3); ev(at(S, 'L25', 1), 'stamp'); };
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 0), 'crackle', 3); ev(at(S, 'L27', 1), 'toll'); ev(at(S, 'L29', 0), 'wind', 2); ev(at(S, 'L30', 0), 'thunder'); };
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L31', 0), 'whoosh'); ev(at(S, 'L32', 0), 'toll'); ev(at(S, 'L33', 1), 'stamp'); };
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L34', 0), 'wind', 2); ev(at(S, 'L35', 1), 'stamp'); ev(at(S, 'L36', 0), 'sting'); ev(at(S, 'L38', 0), 'stamp'); ev(at(S, 'L38', 2), 'stamp'); };
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 1), 'stamp'); ev(at(S, 'L42', 2), 'gavel'); ev(at(S, 'L43', 0), 'gavel'); };
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L44', 0), 'wind', 3); ev(at(S, 'L45', 0), 'shine'); ev(at(S, 'L47', 0), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'hit'); ev(at(S, 'S1', 2), 'crackle', 2); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'stamp'); ev(at(S, 'T3', 0), 'toll'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 2); };
function TITLE_DECO(c, t) { R(c, 256, 196, 40, 40, '#5c564c'); for (let f = 0; f < 4; f++) for (let i = 0; i < 3; i++) R(c, 260 + i * 12, 200 + f * 9, 7, 5, f < 1 ? (Math.sin(t * 8 + i) > 0 ? '#f8a030' : '#f86020') : '#2c3444'); }
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, SS1, SST, SS2], { heart: [NZ, NE], sting: [NZ, NC, NI] });
