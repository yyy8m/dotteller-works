/* ================= 歴史 #001 本能寺の変: story plan ================= */
const EXPR = {}; // 文蔵の表情（連絡48）：通常／surp（驚愕）／grin（ニヤリ）／serious（深刻）
[['L9x', 'grin'], ['L16x', 'grin'], ['L33x', 'grin'], ['L19', 'surp'], ['L18', 'surp'], ['L20', 'serious'], ['L23', 'serious'], ['L27x', 'serious'], ['L31', 'serious'], ['L32', 'serious'], ['O2', 'serious']].forEach(([id, e]) => EXPR[id] = [[0, e]]);
const SPEAKERS_EXTRA = { nobunaga: { name: '織田信長', bg: ['#140c08', '#3c2414'] }, ranmaru: { name: '森蘭丸', bg: ['#1c0c10', '#4c2028'] }, mitsuhide: { name: '明智光秀', bg: ['#0c1020', '#2c3c5c'] }, honjo: { name: '本城惣右衛門', bg: ['#0c1018', '#24304c'] }, murai: { name: '村井貞勝', bg: ['#1c140c', '#4c3c24'] } };
const HOOK = ['本能寺の変', '是非に及ばず'];
// HH / HI are split around the movie cuts ③ and ④ (same drawing and cues; a cue whose line is not in the half never fires)
const HH2 = Object.assign({}, HH, { name: '是非に及ばず', ch: '' }), HI2 = Object.assign({}, HI, { name: '炎の中（2）', ch: '' });
const PLAN_FULL = [
  { sc: CA, pre: 1.0, items: ['N0'], tr: 'fromBlack', td: 0.05 }, // ① movie cut: the climax first (0:00-0:06)
  { sc: HZ, pre: 0.5, items: ['O1', 0.8, 'O2'], tr: 'fromBlack', td: 0.25 }, // the result in one line → the question → three promises
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.2, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.0, items: ['L3', 1.0, 'L4', 1.0, 'L5', 1.0, 'L5x'], tr: 'dither', td: 1.0 },
  { sc: HC_, pre: 1.2, items: ['L6', 1.0, 'L7', 1.0, 'L8'], tr: 'blinds', td: 1.0 },
  { sc: HD, pre: 1.0, items: ['L9', 0.8, 'M1', 1.2, 'L9x'], tr: 'dither', td: 1.0 },
  { sc: HE, pre: 1.2, items: ['L10', 1.0, 'L11', 1.0, 'L11x'], tr: 'dither', td: 1.0 },
  { sc: HF, pre: 1.2, items: ['L12', 1.0, 'L13', 1.0, 'L14', 0.5, 'M2', 0.7, 'L14b'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ② movie cut: the turning point (the Katsura) — the midpoint pause
  { sc: HG, pre: 0.8, items: ['L15', 0.5, 'M3', 1.0, 'L16', 0.6, 'H1', 0.8, 'L16x', 1.0, 'L17'], tr: 'fromBlack', td: 0.25 },
  { sc: HH, pre: 1.2, items: ['L18', 1.0, 'L19', 0.6, 'N3', 0.8, 'L19x', 0.4, 'R2'], tr: 'dither', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ③ movie cut: the danger made certain (the bellflower banners)
  { sc: HH2, pre: 0.3, items: ['N4', 1.4, 'L20'], tr: 'fromBlack', td: 0.25 },
  { sc: HI, pre: 1.0, items: ['L21', 1.0, 'L22', 0.8, 'L22x', 0.4, 'N5'], tr: 'dither', td: 1.0 },
  { sc: CD, pre: 0, items: [], tr: 'fromBlack', td: 0.05 }, // ④ movie cut: the climax (into the fire)
  { sc: HI2, pre: 0.3, items: ['L23', 1.4, 'L23x'], tr: 'fromBlack', td: 0.25 },
  { sc: HJ, pre: 1.2, items: ['L24', 0.6, 'MU1', 0.8, 'L25', 1.0, 'L26', 1.0, 'L27', 1.0, 'L27x'], tr: 'blinds', td: 1.0 },
  { sc: HK, pre: 1.4, items: ['L28', 1.0, 'L29', 1.0, 'L30', 1.0, 'L30x'], tr: 'dither', td: 1.0 },
  { sc: HL, pre: 1.4, items: ['L31', 1.8, 'L32', 1.0, 'L33', 1.0, 'L33x'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth ("実は、分かっていません")
  { sc: HM, pre: 1.3, items: ['L34'], tr: 'iris', td: 1.4 },
];
// YouTube Short (Muse 連絡44: 40-55 s; the flashiest second of the movie cut first, the first fact said outright, the second mystery sent to the main video)
const PLAN_SHORT = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SY, pre: 0.1, items: ['Y1'], tr: 'fromBlack', td: 0.2 },
  { sc: HG, pre: 0.1, items: ['L15', 0.3, 'M3'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: SY2, pre: 0.2, items: ['Y2'], tr: 'dither', td: 0.25 },
];
// TikTok (60-75 s): the movie-cut second → S1 "是非に及ばず" — the temple surrounded → the Katsura, fuses lit → mid-hook T2 (they thought it was Ieyasu), the soldier's own words → 4 a.m., the gate open → the war cry, "こは謀反か" → S2 "Ranmaru reports… Nobunaga said one word," loops into S1 "是非に及ばず"
const PLAN_TIKTOK = [
  { sc: CS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: HG, pre: 0.1, items: ['L15', 0.3, 'M3'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: HG, pre: 0.1, items: ['H1'], tr: 'dither', td: 0.25 },
  { sc: HH, pre: 0.1, items: ['L18', 0.2, 'L19', 0.2, 'N3'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const guns = (ev, t0, n, dt = 0.45) => { for (let k = 0; k < n; k++) ev(t0 + k * dt + (k % 3) * 0.13, 'gun'); };
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
HZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'crackle'); ev(at(S, 'O1', 3) - 0.1, 'stamp'); ev(at(S, 'O1', 3) + 0.3, 'toll'); steps(ev, at(S, 'O1', 4), 6, 0.45); ev(at(S, 'O1', 6), 'wind', 2); ev(at(S, 'O2', 0) - 0.2, 'heart'); ev(at(S, 'O2', 2), 'tick'); ev(at(S, 'O2', 3), 'tick'); ev(at(S, 'O2', 7), 'sting'); };
// movie cuts: a low hit on the cut, then only the place (fire / water / wind)
CA.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.05, 'burn'); ev(0.4, 'crackle'); ev(at(S, 'N0', 0) - 0.3, 'heart'); ev(S.dur - 0.6, 'crackle'); };
CS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.04, 'toll'); ev(0.1, 'burn'); ev(0.5, 'crackle'); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'wind', 5.5); for (let k = 0; k < 5; k++) ev(1.0 + k * 1.05, 'splash'); steps(ev, 0.8, 9, 0.55); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'wind', 5); for (let k = 0; k < 5; k++) ev(0.8 + k * 0.55, 'whoosh'); ev(3.6, 'toll'); };
CD.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.26, 'thud'); ev(0.3, 'burn'); steps(ev, 0.8, 5, 0.65); ev(4.1, 'door'); ev(5.3, 'slam'); ev(5.4, 'crackle'); };
SY.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'crackle'); ev(at(S, 'Y1', 3) - 0.1, 'stamp'); ev(at(S, 'Y1', 3) + 0.3, 'toll'); };
SY2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'burn'); ev(at(S, 'Y2', 2) - 0.2, 'sting'); ev(at(S, 'Y2', 4), 'heart'); };
HA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 3), 'sparkle'); steps(ev, at(S, 'L1', 7), 6, 0.6); ev(at(S, 'L2', 0), 'tick'); ev(at(S, 'L2', 2), 'tick'); ev(at(S, 'L2', 3), 'tick'); };
HB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L3', 8) - 0.1, 'stamp'); ev(at(S, 'L4', 5), 'open'); ev(at(S, 'L5', 0), 'sting'); ev(at(S, 'L5', 9), 'thump'); ev(at(S, 'L5x', 2), 'toll'); ev(at(S, 'L5x', 5), 'heart'); };
HC_.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L7', 0), 'whoosh'); ev(at(S, 'L7', 6), 'gavel'); ev(at(S, 'L7', 8), 'wind', 2); ev(at(S, 'L8', 3), 'wind', 3); ev(at(S, 'L8', 10), 'tick'); ev(at(S, 'L8', 11), 'tick'); };
HD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'M1', 0) - 0.2, 'toll'); ev(at(S, 'L9x', 1), 'tick'); ev(at(S, 'L9x', 4), 'tick'); ev(at(S, 'L9x', 6), 'stamp'); ev(at(S, 'L9x', 8), 'sting'); };
HE.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'L10', 0), 8, 0.55); ev(at(S, 'L11', 0), 'sparkle'); ev(at(S, 'L11x', 0), 'tick'); ev(at(S, 'L11x', 1) + 0.6, 'tick'); ev(at(S, 'L11x', 3), 'close'); };
HF.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'L12', 0), 12, 0.42); ev(at(S, 'L13', 0), 'crackle'); ev(at(S, 'L13', 4), 'sting'); ev(at(S, 'L14', 2), 'whoosh'); };
HG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L15', 0), 'splash'); ev(at(S, 'L15', 2), 'snap'); ev(at(S, 'M3', 0), 'crackle'); ev(at(S, 'H1', 0) - 0.2, 'heart'); ev(at(S, 'L16x', 7) - 0.1, 'stamp'); ev(at(S, 'L17', 0), 'wind', 2); steps(ev, at(S, 'L17', 0), 10, 0.45); };
HH.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'L18', 0), 8, 0.4); ev(at(S, 'L18', 3), 'creak'); ev(at(S, 'L19', 7), 'thunder'); guns(ev, at(S, 'L19', 8), 6); ev(at(S, 'L19x', 0), 'slam'); ev(at(S, 'N4', 0) - 0.4, 'heart'); ev(at(S, 'L20', 0), 'toll'); };
HI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L21', 0), 'clang'); ev(at(S, 'L21', 2), 'clang'); ev(at(S, 'L21', 5), 'toll'); ev(at(S, 'L22', 2), 'snap'); ev(at(S, 'L22', 4), 'clang'); ev(at(S, 'L22', 6), 'hit'); ev(at(S, 'L22x', 0), 'step', 3); ev(at(S, 'L23', 0), 'burn'); ev(at(S, 'L23', 2), 'slam'); ev(at(S, 'L23', 3), 'crackle'); ev(at(S, 'L23x', 0), 'wind', 3); };
HJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L24', 4), 'step'); ev(at(S, 'L25', 0), 'door'); ev(at(S, 'L26', 0), 'thunder'); ev(at(S, 'L26', 6), 'clang'); ev(at(S, 'L26', 9), 'clang'); guns(ev, at(S, 'L27', 0), 6, 0.5); ev(at(S, 'L27', 6), 'burn'); ev(at(S, 'L27x', 0), 'crackle'); };
HK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L28', 0), 'thud'); ev(at(S, 'L29', 2), 'sting'); ev(at(S, 'L30', 0), 'toll'); ev(at(S, 'L30', 4), 'thump'); ev(at(S, 'L30x', 0), 'sparkle'); };
HK.bgmTrack = (S, tr) => { };
HL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L32', 0), 'stamp'); for (let i = 0; i < 4; i++) ev(at(S, 'L33', i * 2 + 1), 'tick'); ev(at(S, 'L33x', 0), 'sting'); };
HL.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L32', 0) - 1.8, at(S, 'L32', 0) + 0.3]; };
HM.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'crackle'); ev(at(S, 'L34', 2), 'toll'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'toll'); ev(at(S, 'S1', 3), 'thunder'); guns(ev, at(S, 'S1', 4), 4); };
SST.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'crackle'); ev(at(S, 'T2', 3), 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.2, 'slam'); ev(at(S, 'S2', 2), 'heart'); };
HM.bgmTrack = (S, tr) => { tr.fin = 3; };
HM.ending = true;
[HZ, HA, HB, HC_, HD, HE, HF, HG, HH, HH2, HI, HI2, HJ, HK, HL, HM, SS1, SST, SS2, CA, CB, CC, CD, CS, SY, SY2].forEach(sc => sc.wideDY = 30);
HH2.sfx = HH.sfx; HI2.sfx = HI.sfx; HH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'N3', 0) - 0.5, S.dur + 1]; }; HH2.bgmTrack = (S, tr) => { tr.mute = [0, at(S, 'L20', 0) + 0.4]; };
// 連絡45 rule 7: heart/sting about 3 each in the main (the drops fall back to a quieter cue)
limitSE([HZ, CA, HA, HB, HC_, HD, HE, HF, HG, HH, HH2, HI, HI2, HJ, HK, HL, HM, SS1, SST, SS2], { heart: [HZ, HG, HH, HH2, SS2], sting: [HZ, HK, HL, SST] }, { heart: 'thump', sting: 'toll' });
