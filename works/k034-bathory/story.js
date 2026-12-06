/* ================= 記録 #034 バートリ・エルジェーベト: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { heishi: { name: '見張りの兵士', bg: ['#2c2c34', '#4c4c54'] }, musume: { name: '逃げた娘', bg: ['#2c3c4c', '#4c5c6c'] } };
const HOOK = ['バートリ・エルジェーベト', '血の伯爵夫人'];
const PLAN_FULL = [
  { sc: BZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.0, 'H1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: BA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: BB, pre: 1.0, items: ['L3', 1.0, 'L4'], tr: 'dither', td: 1.0 },
  { sc: BC, pre: 1.0, items: ['L5', 1.0, 'L6'], tr: 'dither', td: 1.0 },
  { sc: BD, pre: 1.2, items: ['L7', 1.0, 'L8'], tr: 'blinds', td: 1.0 },
  { sc: BE, pre: 1.0, items: ['L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: BF, pre: 1.2, items: ['L12', 0.6, 'G1', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: BG, pre: 1.0, items: ['L14', 1.0, 'L15'], tr: 'dither', td: 1.0 },
  { sc: BH, pre: 1.2, items: ['L16', 1.2, 'L17', 1.2, 'L18'], tr: 'dither', td: 1.0 },
  { sc: BI, pre: 1.0, items: ['L19', 1.0, 'L20', 1.0, 'L21'], tr: 'blinds', td: 1.0 },
  { sc: BJ, pre: 2.0, items: ['L22', 1.2, 'L23', 1.0, 'L24', 1.0, 'L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28'], tr: 'dither', td: 1.2 },
  { sc: BK, pre: 1.2, items: ['L29', 1.0, 'L30', 1.0, 'L31', 1.0, 'L32', 1.0, 'L33'], tr: 'dither', td: 1.0 },
  { sc: BL, pre: 4.4, items: ['L34', 1.5, 'L35'], tr: 'dither', td: 1.0 },
  { sc: BM, pre: 1.5, items: ['L36', 1.2, 'L37'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 walled room → the girls drawn in → the escape and the search → mid-hook T2 (80 / 650) → walled in → S2 loops into S1 (cut before the death)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: BE, pre: 0.1, items: ['L9'], tr: 'dither', td: 0.3 },
  { sc: BF, pre: 0.1, items: ['L12', 0.2, 'G1', 0.2, 'L13'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: BI, pre: 0.1, items: ['L20', 0.2, 'L21'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
BZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); for (let k = 0; k < 5; k++) ev(at(S, 'C1', 0) + 0.3 + k * 0.5, 'step'); ev(at(S, 'C1', 3) - 0.2, 'creak'); ev(at(S, 'C1', 3) + 0.9, 'heart'); ev(at(S, 'H1', 0), 'breath'); ev(at(S, 'C2', 3), 'toll'); };
BA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'tick'); ev(at(S, 'L1', 2), 'shine'); ev(at(S, 'L2', 0), 'drip'); ev(at(S, 'L2', 2), 'sting'); };
BB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L3', 0), 'toll'); ev(at(S, 'L3', 1), 'sparkle'); ev(at(S, 'L4', 0), 'wind', 2); for (let k = 0; k < 6; k++) ev(at(S, 'L4', 0) + 0.5 + k * 0.45, 'step'); ev(at(S, 'L4', 2), 'clang'); };
BC.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 6; k++) ev(at(S, 'L5', 0) + k * 0.45, 'step'); ev(at(S, 'L5', 2), 'type'); ev(at(S, 'L5', 5), 'stamp'); ev(at(S, 'L6', 0), 'sparkle'); ev(at(S, 'L6', 3), 'shine'); };
BD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L7', 0), 'toll'); ev(at(S, 'L7', 2), 'wind', 2); ev(at(S, 'L8', 0), 'creak'); ev(at(S, 'L8', 2), 'sting'); };
BE.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 5; k++) ev(at(S, 'L9', 0) + k * 0.5, 'step'); ev(at(S, 'L9', 2), 'open'); ev(at(S, 'L10', 0), 'type'); ev(at(S, 'L10', 3), 'close'); ev(at(S, 'L11', 1), 'whoosh'); };
BF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L12', 0), 'tick'); for (let k = 0; k < 8; k++) ev(at(S, 'L12', 1) + k * 0.22, 'step'); ev(at(S, 'G1', 0), 'breath'); ev(at(S, 'L13', 0), 'door'); for (let k = 0; k < 4; k++) ev(at(S, 'L13', 0) + 0.3 + k * 0.4, 'step'); ev(at(S, 'L13', 1), 'sting'); ev(at(S, 'L13', 4), 'dig'); };
BG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 0), 'toll'); ev(at(S, 'L15', 0), 'gavel'); ev(at(S, 'L15', 3), 'sting'); };
BH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L16', 0), 'drip'); ev(at(S, 'L16', 3), 'drip'); ev(at(S, 'L17', 0), 'creak'); ev(at(S, 'L17', 2), 'heart'); ev(at(S, 'L18', 1), 'tick'); ev(at(S, 'L18', 3), 'tick'); ev(at(S, 'L18', 5), 'sting'); };
BI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L19', 0), 'stamp'); ev(at(S, 'L19', 1), 'slam'); ev(at(S, 'L19', 2), 'burn'); ev(at(S, 'L20', 0), 'gavel'); for (let k = 0; k < 4; k++) ev(at(S, 'L20', 2) + k * 0.5, 'step'); for (let k = 0; k < 5; k++) ev(at(S, 'L21', 0) + k * 0.6, 'dig'); ev(at(S, 'L21', 2), 'slam'); ev(at(S, 'L21', 4), 'wind', 2); };
BJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L22', 0), 'heart'); ev(at(S, 'L23', 1) - 0.2, 'stamp'); ev(at(S, 'L24', 0), 'tick'); ev(at(S, 'L25', 2), 'whoosh'); ev(at(S, 'L26', 4), 'stamp'); ev(at(S, 'L27', 2), 'stamp'); ev(at(S, 'L28', 2), 'creak'); };
BK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L29', 0), 'wind', 2); ev(at(S, 'L30', 1), 'drip'); ev(at(S, 'L30', 3), 'sparkle'); ev(at(S, 'L31', 0), 'drip'); ev(at(S, 'L31', 3), 'clang'); ev(at(S, 'L32', 2), 'whoosh'); ev(at(S, 'L33', 0), 'open'); ev(at(S, 'L33', 3), 'stamp'); };
BL.sfx = (S, ev0) => { const ev = EV(ev0); ev(S.th + 0.3, 'sting'); ev(S.th + 1.2, 'heart'); ev(S.th + 2.4, 'heart'); ev(at(S, 'L34', 0), 'wind', 2); ev(at(S, 'L35', 1) - 0.2, 'creak'); ev(at(S, 'L35', 1) + 0.6, 'toll'); };
BM.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L36', 0), 'toll'); ev(at(S, 'L36', 3), 'sparkle'); ev(at(S, 'L37', 0), 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'toll'); ev(0.5, 'heart'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'heart'); ev(at(S, 'T2', 1), 'tick'); ev(at(S, 'T2', 2), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'heart'); ev(at(S, 'S2', 3) - 0.2, 'creak'); };
BM.bgmTrack = (S, tr) => { tr.fin = 3; };
BM.ending = true;
[BZ, BA, BB, BC, BD, BE, BF, BG, BH, BI, BJ, BK, BL, BM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { castle(c, t, { night: true, lit: true, walled: true, x: 160, y: 226 }); }
