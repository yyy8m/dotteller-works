/* ================= 都市伝説 #014 隙間女: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { sota: { name: 'ソウタ', bg: ['#1c2030', '#3c4c6c'] }, mina: { name: 'ミナ', bg: ['#2c2030', '#5c4458'] }, sukima: { name: '？？？', bg: ['#020204', '#0c0c14'] } };
const HOOK = ['隙間女', '数ミリの隙間から、見ている'];
const PLAN_FULL = [
  { sc: KZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: KA, pre: 1.2, items: ['L1', 1.0, 'L1x'], tr: 'dither', td: 1.0 },
  { sc: KB, pre: 1.0, items: ['L2', 1.2, 'L2x'], tr: 'dither', td: 1.0 },
  { sc: KC, pre: 1.2, items: ['L3', 1.0, 'L3x', 1.2, 'L4'], tr: 'blinds', td: 1.0 },
  { sc: KD, pre: 1.2, items: ['L5', 1.0, 'L5x', 1.0, 'L5y'], tr: 'dither', td: 1.0 },
  { sc: KE, pre: 1.2, items: ['L6', 1.0, 'L6x', 0.6, 'S0a', 1.0, 'L6y'], tr: 'dither', td: 1.0 },
  { sc: KF, pre: 1.2, items: ['L7', 0.6, 'M1', 0.8, 'L7x', 0.6, 'M2', 1.0, 'L8', 1.0, 'L8x', 0.6, 'M3'], tr: 'dither', td: 1.0 },
  { sc: KG, pre: 1.2, items: ['L9', 1.0, 'L9x', 1.0, 'L9y', 1.2, 'L10', 0.6, 'S1a', 1.0, 'L11'], tr: 'blinds', td: 1.0 },
  { sc: KH, pre: 1.6, items: ['L12', 1.0, 'L12x', 1.0, 'L12y', 1.6, 'L13'], tr: 'dither', td: 1.2 },
  { sc: KI, pre: 1.2, items: ['L14', 1.0, 'L14x', 1.0, 'L15', 1.0, 'L15x', 0.5, 'S1b', 1.2, 'L16', 1.5, 'L16x', 1.0, 'L17', 0.8, 'W1'], tr: 'dither', td: 1.0 },
  { sc: KJ, pre: 1.4, items: ['L18', 0.6, 'S2a', 1.2, 'L19', 1.0, 'L19x', 1.0, 'L19y', 1.2, 'L20', 1.6, 'L20x'], tr: 'dither', td: 1.2 },
  { sc: KK, pre: 2.0, items: ['L21', 1.8, 'L22'] /* 連絡45 rule 9: the musing after the story (L22x, L22y) is cut; the ending is L23 alone */, tr: 'dither', td: 1.2 },
  { sc: KM, pre: 1.3, items: ['L23'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 the gap, the eye → the stare from the shelf → "something moved in the gap" → mid-hook T2 (taped every gap; the last tenant too) → the vanished tenant → the lifted tape, the door → S2 "from that gap," loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: KE, pre: 0.1, items: ['L6', 0.1, 'L6x'], tr: 'dither', td: 0.25 },
  { sc: KF, pre: 0.1, items: ['L7x'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: KH, pre: 0.1, items: ['L12x'], tr: 'dither', td: 0.25 },
  { sc: KI, pre: 0.1, items: ['L14', 0.1, 'L16'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
KZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'tick', 6); ev(at(S, 'C0', 1), 'heart'); ev(at(S, 'C1', 2), 'sting'); ev(at(S, 'C2', 2) - 0.1, 'stamp'); ev(at(S, 'C2', 2) + 0.3, 'toll'); };
KA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'tick', 4); ev(at(S, 'L1', 2), 'step', 6); ev(at(S, 'L1x', 0), 'door'); ev(at(S, 'L1x', 3), 'heart'); };
KB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L2', 1), 'breath'); ev(at(S, 'L2', 3), 'whoosh'); ev(at(S, 'L2x', 2), 'heart'); ev(at(S, 'L2x', 3), 'sting'); };
KC.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 1; k <= 4; k++) ev(at(S, 'L3', 1) + (k - 1) * 2.4, 'whoosh'); ev(at(S, 'L3x', 0), 'heart'); ev(at(S, 'L3x', 2), 'sting'); ev(at(S, 'L4', 0), 'sparkle'); };
KD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L5', 0), 'step', 6); ev(at(S, 'L5', 2), 'door'); ev(at(S, 'L5x', 1), 'creak'); ev(at(S, 'L5y', 0), 'wind', 2); };
KE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L6', 0), 'type', 6); ev(at(S, 'L6', 1), 'heart'); ev(at(S, 'L6x', 3), 'sting'); ev(at(S, 'L6y', 1), 'creak'); ev(at(S, 'L6y', 2), 'tick', 4); };
KF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L7', 0), 'door'); ev(at(S, 'L7', 1), 'sparkle'); ev(at(S, 'L7x', 2), 'heart'); ev(at(S, 'M2', 0), 'sting'); ev(at(S, 'L8', 0), 'snap'); ev(at(S, 'L8x', 0), 'step'); ev(at(S, 'M3', 0) + 1.5, 'door'); };
KG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L9', 1), 'creak'); ev(at(S, 'L9', 3), 'wind', 2); ev(at(S, 'L9x', 1), 'breath'); ev(at(S, 'L9x', 2), 'breath'); ev(at(S, 'L9y', 2), 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L10', 1) + k * 0.9, 'snap'); ev(at(S, 'L11', 0), 'sparkle'); };
KH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L12', 0) - 0.8, 'sting'); ev(at(S, 'L12x', 2), 'heart'); ev(at(S, 'L12x', 4), 'toll'); ev(at(S, 'L12y', 1), 'heart'); ev(at(S, 'L13', 2), 'stamp'); ev(at(S, 'L13', 2) + 0.4, 'sting'); };
KH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L13', 0) - 1.8, at(S, 'L13', 0) + 0.2]; };
KI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 1), 'heart'); ev(at(S, 'L14', 2), 'creak'); ev(at(S, 'L14x', 1), 'sting'); ev(at(S, 'L15', 1), 'creak'); ev(at(S, 'L15', 3), 'creak'); ev(at(S, 'L15x', 2), 'breath'); ev(at(S, 'L16', 1), 'creak'); ev(at(S, 'L16x', 2), 'heart'); ev(at(S, 'L16x', 3), 'sting'); ev(at(S, 'W1', 0), 'heart'); };
KI.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L16', 0) - 0.5, at(S, 'L16x', 2) + 0.2]; };
KJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L18', 1), 'tick'); ev(at(S, 'S2a', 0), 'type', 6); ev(at(S, 'L19', 0), 'door'); ev(at(S, 'L19x', 1), 'sting'); ev(at(S, 'L19y', 0), 'siren'); ev(at(S, 'L20', 3), 'heart'); ev(at(S, 'L20x', 1), 'sting'); };
KJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L20x', 0) - 1.8, at(S, 'L20x', 0) + 0.2]; };
KK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L22', 0), 'wind', 3); ev(at(S, 'L22x', 0), 'heart'); };
KM.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'tick', 4); ev(at(S, 'L23', 3), 'creak'); ev(at(S, 'L23', 6), 'heart'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'toll'); ev(at(S, 'S1', 2), 'sting'); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'snap'); ev(at(S, 'T2', 2), 'stamp'); ev(at(S, 'T2', 2) + 0.3, 'heart'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'creak'); ev(at(S, 'S2', 1), 'heart'); };
KM.bgmTrack = (S, tr) => { tr.fin = 3; };
KM.ending = true;
[KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);

/* Muse 連絡45 rule 7: heartbeats and stings only at the first stare, the open door and the empty room (main); the short keeps its own */
limitSE([KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KM, SS1, SST, SS2], { heart: [KE, KI, KJ, SST, SS2], sting: [KC, KI, KJ, SS1] });
