/* ================= 都市伝説 #011 こっくりさん: story plan ================= */
const EXPR = {};
['L24', 'L26'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { saki: { name: 'サキ', bg: ['#2c3450', '#5c6c8c'] }, mika: { name: 'ミカ', bg: ['#3c2c34', '#7c5c6c'] } };
const HOOK = ['こっくりさん', '十円玉が指した「うしろ」'];
const PLAN_FULL = [
  { sc: KRZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.3, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KRA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: KRB, pre: 1.2, items: ['L2', 1.0, 'L2x', 1.0, 'L3', 1.0, 'L3x'], tr: 'dither', td: 1.0 },
  { sc: KRC, pre: 1.3, items: ['L4', 1.0, 'L4y', 1.0, 'L4x', 0.8, 'M1', 1.0, 'L5', 0.8, 'K1'], tr: 'blinds', td: 1.0 },
  { sc: KRD, pre: 1.0, items: ['L6', 1.4, 'L6x', 1.0, 'L7', 1.0, 'L8', 1.0, 'L8x', 1.0, 'L9', 0.6, 'M2', 1.2, 'L10', 0.8, 'M3', 1.2, 'L11', 1.2, 'L11x', 1.6, 'L12'], tr: 'dither', td: 1.0 },
  { sc: KRE, pre: 1.0, items: ['L13', 1.2, 'L13x', 1.0, 'L14', 1.0, 'L15', 0.8, 'K2', 1.4, 'L16', 1.0, 'L16x', 1.0, 'L17', 1.4, 'L18', 1.2, 'L19', 0.8, 'K3', 1.4, 'L20'], tr: 'blinds', td: 0.4 },
  { sc: KRH0, pre: 0, items: [], tr: 'dither', td: 0.3 },
  { sc: KRF, pre: 1.2, items: ['L21', 1.2, 'L22', 1.0, 'L22x', 1.2, 'L23', 1.6, 'L24'], tr: 'dither', td: 1.0 },
  { sc: KRG, pre: 1.3, items: ['L25', 1.2, 'L25x', 1.4, 'L25y', 1.4, 'L26'], tr: 'dither', td: 1.2 },
  { sc: KRJ, pre: 1.2, items: ['L27', 1.0, 'L27x', 1.2, 'L28', 1.0, 'L28y', 1.0, 'L28x', 1.2, 'L29', 1.0, 'L29x'], tr: 'dither', td: 1.2 },
  { sc: KRM, pre: 1.2, items: ['L30', 1.0, 'L31', 1.4, 'L32'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → it moves, "are you really here?", "where are you?" → mid-hook T2 (U-SHI-RO) → the friend lets go, the coin circles, "please go home" → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: KRD, pre: 0.1, items: ['L6x', 0.1, 'M2', 0.1, 'L10', 0.1, 'M3', 0.2, 'T2'], tr: 'dither', td: 0.3 },
  { sc: KRE, pre: 0.1, items: ['L13', 0.1, 'L14', 0.1, 'L15', 0.1, 'K2', 0.2, 'L16'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
KRZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); if (S.tMove < 1e8) { ev(S.tMove, 'creak'); ev(S.tMove + 1.5, 'heart'); } if (S.tDark < 1e8) { ev(S.tDark, 'sting'); ev(at(S, 'C2', 2) + 0.4, 'toll'); } };
KRA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'type'); ev(at(S, 'L1x', 0), 'stamp'); };
KRB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 4; k++) ev(at(S, 'L2', 0) + k * 0.6, 'type'); ev(at(S, 'L2x', 0), 'tick'); for (let k = 0; k < 4; k++) ev(at(S, 'L3', 0) + k * 1.2, 'stamp'); };
KRC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); for (let k = 0; k < 4; k++) ev(at(S, 'L4x', 1) + k * 0.4, 'type'); ev(at(S, 'K1', 0), 'breath'); };
KRD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L6x', 0), 'creak'); ev(at(S, 'L6x', 0) + 0.5, 'heart'); for (let k = 0; k < 6; k++) ev(at(S, 'L8', 2) + k * 0.6, 'tick'); ev(at(S, 'L10', 0), 'creak'); for (let k = 0; k < 3; k++) ev(at(S, 'L11', 1) + k * 1.0, 'creak'); ev(at(S, 'T2', 0), 'sting'); ev(at(S, 'L12', 0) - 0.4, 'sting'); };
KRE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L13', 0), 'heart'); ev(at(S, 'L14', 0), 'stab'); for (let k = 0; k < 8; k++) ev(at(S, 'L15', 1) + k * 0.4, 'creak'); ev(at(S, 'L16', 0), 'thud'); ev(at(S, 'L17', 0), 'wind', 3); ev(at(S, 'L18', 2), 'heart'); ev(at(S, 'L20', 3), 'shine'); };
KRH0.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'sting'); ev(1.4, 'heart'); ev(2.4, 'heart'); };
KRF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L21', 0), 'snap'); ev(at(S, 'L22', 1), 'heart'); ev(at(S, 'L22x', 2), 'drop'); ev(at(S, 'L24', 0), 'sting'); };
KRG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 5; k++) ev(0.4 + k * 0.6, 'step'); ev(at(S, 'L25', 3), 'heart'); ev(at(S, 'L25x', 0), 'sting'); ev(at(S, 'L25y', 1), 'toll'); };
KRJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L27', 0), 'creak'); ev(at(S, 'L27x', 0), 'stamp'); ev(at(S, 'L29', 0), 'heart'); };
KRM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L31', 0), 'heart'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(0.6, 'creak'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'breath'); };
KRM.bgmTrack = (S, tr) => { tr.fin = 3; };
KRM.ending = true;
[KRZ, KRA, KRB, KRC, KRD, KRE, KRH0, KRF, KRG, KRJ, KRM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { E(c, 270, 214, 9, 9, '#b8743c'); E(c, 270, 214, 7, 7, '#d8945c'); }
