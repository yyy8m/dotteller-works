/* ================= 文庫 #022 鼻: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { naigu: { name: '禅智内供', bg: ['#1c140c', '#5c3c2c'] }, deshi: { name: '弟子の僧', bg: ['#141418', '#3c3c4c'] }, chudoji: { name: '中童子', bg: ['#2c1c0c', '#8c6c3c'] } };
const HOOK = ['鼻', '短くなったら、もっと笑われた'];
const PLAN_FULL = [
  { sc: HZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.0, items: ['L1', 0.8, 'L2'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.0, items: ['L3', 0.8, 'L4', 0.8, 'L5'], tr: 'dither', td: 1.0 },
  { sc: HC, pre: 1.0, items: ['L6', 0.8, 'L7'], tr: 'dither', td: 1.0 },
  { sc: HD, pre: 1.0, items: ['L8', 0.8, 'L9'], tr: 'dither', td: 1.0 },
  { sc: HE, pre: 1.2, items: ['L10', 0.8, 'L11', 0.8, 'L12'], tr: 'white', td: 1.0 },
  { sc: HF, pre: 1.0, items: ['L13', 0.8, 'L14', 0.6, 'DE1', 0.8, 'L15'], tr: 'dither', td: 1.0 },
  { sc: HG, pre: 1.0, items: ['L16', 0.6, 'DE2', 0.6, 'NA1', 0.8, 'L17', 0.8, 'L18'], tr: 'dither', td: 1.0 },
  { sc: HH, pre: 1.2, items: ['L19', 1.2, 'L20', 0.8, 'L21', 0.8, 'L22'], tr: 'white', td: 1.2 },
  { sc: HI, pre: 1.4, items: ['L23', 0.8, 'L24', 0.8, 'L25', 0.6, 'NA2', 0.8, 'L26'], tr: 'iris', td: 1.2 },
  { sc: HJ, pre: 1.2, items: ['L27', 0.8, 'L28'], tr: 'dither', td: 1.0 },
  { sc: HK, pre: 1.0, items: ['L29', 0.8, 'L30', 0.4, 'CD1', 0.8, 'L31', 1.0, 'L32'], tr: 'dither', td: 1.0 },
  { sc: HL, pre: 1.2, items: ['L33', 0.6, 'NA3'], tr: 'blinds', td: 1.0 },
  { sc: HM, pre: 1.4, items: ['L34', 0.8, 'L35', 1.8, 'L36', 0.8, 'L37', 0.6, 'NA4', 0.8, 'L38'], tr: 'white', td: 1.4 },
  { sc: HN, pre: 1.4, items: ['L39', 1.0, 'L40'], tr: 'iris', td: 1.4 },
];
// Short (40-55 s): S1 (the nose) → the porridge → mid-hook T2 → the shrunken nose → the laughter → S2 loops into S1 (cut before the morning)
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HB, pre: 0.1, items: ['L5'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: HH, pre: 0.1, items: ['L20'], tr: 'dither', td: 0.3 },
  { sc: HI, pre: 0.1, items: ['L24'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): adds the board at meals and the boiling
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HB, pre: 0.1, items: ['L4', 0.2, 'L5'], tr: 'dither', td: 0.3 },
  { sc: HF, pre: 0.1, items: ['DE1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: HH, pre: 0.1, items: ['L20'], tr: 'dither', td: 0.3 },
  { sc: HI, pre: 0.1, items: ['L25'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
HZ.sfx = (S, e) => { const ev = EV(e); ev(0.3, 'toll'); ev(at(S, 'C1', 1), 'sparkle'); ev(at(S, 'C2', 0), 'sting'); };
HA.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 5; k++) ev(at(S, 'L1', 0) + k * 0.7, 'step'); ev(at(S, 'L1', 6), 'jump'); };
HB.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L3', 4), 'drop'); ev(at(S, 'L4', 2), 'creak'); ev(at(S, 'L5', 1), 'excl'); ev(at(S, 'L5', 1) + 0.6, 'splash'); };
HC.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L6', 1), 'heart'); ev(at(S, 'L7', 0), 'shine'); };
HD.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L8', 5), 'sparkle'); ev(at(S, 'L9', 0), 'thud'); ev(at(S, 'L9', 6), 'drop'); };
HE.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L10', 0), 'wind', 2); for (let k = 0; k < 4; k++) ev(at(S, 'L10', 0) + k * 0.6, 'step'); };
HF.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L13', 0), 'crackle'); ev(at(S, 'L14', 0), 'splash'); ev(at(S, 'L15', 0), 'drop'); };
HG.sfx = (S, e) => { const ev = EV(e); for (let k = 0; k < 6; k++) ev(at(S, 'L16', 3) + k * 0.38, 'thud'); for (let k = 0; k < 4; k++) ev(at(S, 'L17', 2) + k * 0.38, 'thud'); ev(at(S, 'L18', 2), 'tick'); };
HH.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L19', 0), 'crackle'); ev(at(S, 'L20', 1), 'sparkle'); ev(at(S, 'L21', 0), 'shine'); ev(at(S, 'L22', 5), 'sparkle'); };
HI.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L23', 0), 'sting'); ev(at(S, 'L25', 3), 'snap'); ev(at(S, 'NA2', 0), 'heart'); };
HJ.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L27', 4), 'drop'); ev(at(S, 'L28', 5), 'stamp'); };
HK.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L29', 0), 'thud'); for (let k = 0; k < 3; k++) ev(at(S, 'L30', 0) + k * 0.5, 'snap'); ev(at(S, 'L31', 2), 'hit'); ev(at(S, 'L31', 4), 'sting'); };
HL.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L33', 0), 'wind', 4); for (let k = 0; k < 4; k++) ev(at(S, 'L33', 1) + k * 0.8, 'clang'); ev(at(S, 'L33', 8), 'heart'); };
HM.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L34', 5), 'shine'); ev(at(S, 'L35', 0), 'breath'); ev(at(S, 'L36', 2), 'jump'); ev(at(S, 'L37', 2), 'sparkle'); ev(at(S, 'L38', 0), 'wind', 3); };
HN.sfx = (S, e) => { const ev = EV(e); ev(at(S, 'L39', 0), 'whoosh'); ev(S.tEnd, 'end'); };
HN.bgmTrack = (S, tr) => { tr.fin = 3; };
HN.ending = true;
SS1.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); ev(0.4, 'jump'); };
SST.sfx = (S, e) => { const ev = EV(e); ev(0.1, 'sting'); };
SS2.sfx = (S, e) => { const ev = EV(e); ev(0.2, 'heart'); };
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
HJ.grade = { k: 0.4 }; HL.grade = { k: 0.35 };
limitSE([HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, SS1, SST, SS2], { heart: [HC, HI, HL, SS2], sting: [HZ, HI, HK, SS1, SST] }, { heart: 'thump', sting: 'toll' });
function TITLE_DECO(c, t) { for (let i = 0; i < 18; i++) { const u = fr(t * 0.25 + hash(i)); R(c, (hash(i * 5) * W + u * 60) % W, u * 190, 2, 2, i % 2 ? '#f0c848' : '#e8a830'); } }
