/* ================= 記録 #032 よど号ハイジャック事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { kansei: { name: '「平壌」の管制', bg: ['#1c2c1c', '#3c4c3c'] }, hannin: { name: '犯人', bg: ['#2c2c34', '#4c4c54'] }, otoko: { name: '機に近づいた男', bg: ['#4c5c3c', '#7c8c6c'] } };
const HOOK = ['よど号ハイジャック事件', '日本初のハイジャック、行き先は北朝鮮'];
const PLAN_FULL = [
  { sc: YZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: YA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.2, 'L4', 1.0, 'L4x', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: YB, pre: 1.3, items: ['L6', 1.0, 'L7', 1.0, 'L8', 1.0, 'L9', 1.0, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: YC, pre: 1.3, items: ['L11', 1.0, 'L12', 1.2, 'L13', 1.0, 'L14', 0.8, 'R1'], tr: 'dither', td: 1.0 },
  { sc: YD, pre: 1.0, items: ['L15', 1.0, 'L17', 1.6, 'L18'], tr: 'dither', td: 1.0 },
  { sc: YE, pre: 1.3, items: ['L18x', 1.0, 'L18y', 1.0, 'L16', 1.2, 'L19', 1.0, 'L20', 0.6, 'P1', 0.8, 'P2', 1.0, 'L20x', 1.0, 'L21', 1.0, 'L22'], tr: 'blinds', td: 1.0 },
  { sc: YF, pre: 1.3, items: ['L23', 1.0, 'L24', 1.0, 'L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28', 1.2, 'L28x'], tr: 'dither', td: 1.0 },
  { sc: YG, pre: 1.3, items: ['L29', 1.0, 'L30', 1.4, 'L31', 1.0, 'L32'], tr: 'dither', td: 1.2 },
  { sc: YM, pre: 1.4, items: ['L33', 1.0, 'L34', 1.0, 'L35', 1.0, 'L35x', 1.0, 'L36', 1.5, 'L37'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the torn map, "This is JAL 351", "Pyongyang approach" → mid-hook T2 → the placard, the soldiers → "Is this Pyongyang?" "It is." → S2 loops into S1 (cut before the reveal)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: YC, pre: 0.1, items: ['L12', 0.2, 'L14', 0.2, 'R1'], tr: 'dither', td: 0.3 },
  { sc: YD, pre: 0.1, items: ['T2', 0.2, 'L17'], tr: 'dither', td: 0.3 },
  { sc: YE, pre: 0.1, items: ['L19', 0.2, 'L20', 0.2, 'P1', 0.3, 'P2', 0.2, 'L20x'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
YZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(0.8, 'whoosh'); if (S.t1 < 1e8) { ev(S.t1 + 0.3, 'heart'); for (let k = 0; k < 9; k++) ev(S.t1 + 0.6 + k * 0.18, 'tick'); } if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'whoosh'); ev(at(S, 'C2', 2), 'toll'); } };
YA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L1', 0), 'type'); ev(at(S, 'L2', 0), 'sparkle'); ev(at(S, 'L4', 0), 'type'); ev(at(S, 'L4', 5) - 0.2, 'stamp'); for (let k = 0; k < 4; k++) ev(at(S, 'L4x', 4) + k * 0.3, 'step'); ev(at(S, 'L5', 5), 'sting'); };
YB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L6', 0), 'sting'); ev(at(S, 'L6', 4), 'slam'); ev(at(S, 'L7', 0), 'door'); ev(at(S, 'L7', 4), 'heart'); ev(at(S, 'L8', 7), 'whoosh'); ev(at(S, 'L8', 7) + 1.4, 'thud'); ev(at(S, 'L9', 0), 'whoosh'); ev(at(S, 'L10', 3), 'step'); ev(at(S, 'L10', 3) + 0.5, 'step'); };
YC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L11', 0), 'whoosh'); ev(at(S, 'L11', 2), 'crackle'); ev(at(S, 'L12', 2), 'type'); ev(at(S, 'L13', 4), 'whoosh'); ev(at(S, 'L13', 6), 'whoosh'); ev(at(S, 'L14', 0), 'crackle'); ev(at(S, 'L14', 6), 'crackle'); ev(at(S, 'R1', 0) - 0.3, 'sting'); };
YD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L15', 0), 'crackle'); ev(at(S, 'L15', 4), 'heart'); ev(at(S, 'T2', 0), 'heart'); ev(at(S, 'L17', 0), 'whoosh'); ev(at(S, 'L17', 0) + 2, 'thud'); ev(at(S, 'L18', 0) - 0.1, 'sting'); ev(at(S, 'L18', 2), 'toll'); };
YD.bgmTrack = (S, tr) => { if (S.tR < 1e8) tr.mute = [S.tR - 1.4, S.tR + 1.6]; };
YE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L18x', 4), 'whoosh'); ev(at(S, 'L18x', 5), 'drip'); ev(at(S, 'L18y', 0), 'crackle'); ev(at(S, 'L19', 0), 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'L20', 0) + k * 0.4, 'step'); ev(at(S, 'L20x', 1), 'heart'); ev(at(S, 'L21', 6) - 0.2, 'stamp'); ev(at(S, 'L22', 5), 'toll'); };
YF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L23', 0), 'whoosh'); ev(at(S, 'L24', 4), 'fall', 1.6); ev(at(S, 'L24', 5), 'close'); ev(at(S, 'L26', 0), 'type'); ev(at(S, 'L27', 3) - 0.2, 'stamp'); for (let k = 0; k < 6; k++) ev(at(S, 'L28', 1) + k * 0.5, 'step'); ev(at(S, 'L28x', 0), 'wind', 3); };
YG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L29', 0), 'whoosh'); ev(at(S, 'L30', 3), 'whoosh'); ev(at(S, 'L30', 4), 'thud'); ev(at(S, 'L31', 5) - 0.2, 'stamp'); for (let k = 0; k < 5; k++) ev(at(S, 'L32', 4) + k * 0.3, 'clang'); ev(at(S, 'L32', 6), 'whoosh'); };
YM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L33', 0), 'type'); ev(at(S, 'L34', 0), 'toll'); ev(at(S, 'L35x', 0), 'type'); ev(at(S, 'L36', 4), 'clang'); ev(0.3, 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(0.4, 'whoosh'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'heart'); };
YM.bgmTrack = (S, tr) => { tr.fin = 3; };
YM.ending = true;
[YZ, YA, YB, YC, YD, YE, YF, YG, YM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { plane727(c, 160 + Math.sin(t) * 6, 214, 0.5); }
