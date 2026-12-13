/* ================= 記録 #039 D.B.クーパー事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { cooper: { name: '「ダン・クーパー」', bg: CUB }, shafner: { name: 'シャフナー（客室乗務員）', bg: ['#1c2c44', '#3c5474'] }, scott: { name: '操縦室（インターホン）', bg: ['#14181c', '#2c3438'] } };
const HOOK = ['D.B.クーパー事件', '20万ドルと共に、夜空へ消えた男'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.0, 'L4', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L6', 1.0, 'L7', 0.8, 'K1', 1.2, 'L8', 1.0, 'L9', 0.6, 'F1', 1.0, 'L10', 0.8, 'K2', 1.0, 'L11'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.3, items: ['L12', 1.0, 'L14', 1.0, 'L15', 1.0, 'L16', 1.0, 'L17', 0.6, 'K3', 1.0, 'L18', 1.0, 'L19'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.3, items: ['L20', 1.0, 'L21', 1.0, 'L22'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.3, items: ['L23', 0.6, 'K4', 1.0, 'L24', 1.0, 'L25', 1.0, 'L26', 1.6, 'L27'], tr: 'blinds', td: 1.2 },
  { sc: NF, pre: 1.3, items: ['L28', 1.0, 'L29', 0.6, 'K5', 1.0, 'L30', 1.2, 'L31', 0.6, 'P1', 0.5, 'K6', 1.0, 'L32', 1.8, 'L33', 2.0, 'L34', 2.4, 'L35'], tr: 'dither', td: 1.2 },
  { sc: NG, pre: 1.4, items: ['L36', 1.0, 'L37', 1.0, 'L39', 1.0, 'L40', 1.2, 'L41', 1.0, 'L42'], tr: 'dither', td: 1.0 },
  { sc: NH, pre: 1.3, items: ['L43', 1.0, 'L44', 1.0, 'L45', 1.0, 'L46'], tr: 'dither', td: 1.2 },
  { sc: NI, pre: 1.3, items: ['L47', 1.0, 'L48', 1.0, 'L49', 1.0, 'L50', 1.0, 'L52', 1.0, 'L53', 1.6, 'L54'], tr: 'iris', td: 1.4 },
];
// Short: S1 the ransom → "I have a bomb" → the flight plan → mid-hook T2 the tail lifts → S2 "where did he go?" loops into S1 (cut before the empty cabin)
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NB, pre: 0.1, items: ['K1'], tr: 'dither', td: 0.3 },
  { sc: NE, pre: 0.1, items: ['K4', 0.2, 'L27'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): the short plus the note, the bomb, the cockpit door, "No."
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NB, pre: 0.1, items: ['K1', 0.3, 'F1', 0.2, 'L10'], tr: 'dither', td: 0.3 },
  { sc: NE, pre: 0.1, items: ['K4', 0.2, 'L27'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['K5', 0.3, 'L31', 0.2, 'P1', 0.2, 'K6', 0.4, 'T2'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'rain', 4); ev(0.6, 'wind', 3); ev(2.6, 'thunder'); if (S.t1 < 1e8) { ev(S.t1 + 0.2, 'wind', 3); ev(at(S, 'C1', 2), 'heart'); } if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'sting'); ev(at(S, 'C2', 2), 'toll'); } };
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'step', 6); ev(at(S, 'L2', 0), 'type'); ev(at(S, 'L2', 3), 'stamp'); ev(at(S, 'L3', 2), 'tick'); ev(at(S, 'L4', 5), 'drop'); ev(at(S, 'L5', 1), 'whoosh'); };
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 2), 'whoosh'); ev(at(S, 'L7', 2), 'close'); ev(at(S, 'K1', 0) - 0.3, 'sting'); ev(at(S, 'L8', 0), 'whoosh'); ev(at(S, 'L10', 0), 'open'); ev(at(S, 'L10', 2), 'heart'); ev(at(S, 'K2', 0), 'tick'); ev(at(S, 'L11', 0), 'toll'); };
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'crackle'); ev(at(S, 'L13', 1), 'stamp'); ev(at(S, 'L14', 0), 'whoosh'); ev(at(S, 'L15', 1), 'type'); ev(at(S, 'L16', 0), 'thud'); ev(at(S, 'L18', 2), 'tick'); ev(at(S, 'L19', 4), 'drop'); };
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 0), 'whoosh'); ev(at(S, 'L20', 1), 'thud'); ev(at(S, 'L20', 4), 'close'); ev(at(S, 'L21', 2), 'step', 6); ev(at(S, 'L22', 1), 'step', 8); };
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L23', 0), 'drip'); ev(at(S, 'L24', 0), 'tick'); ev(at(S, 'L24', 1), 'tick'); ev(at(S, 'L24', 2), 'tick'); ev(at(S, 'L26', 2) - 0.2, 'stamp'); ev(at(S, 'L27', 5) - 0.2, 'sting'); };
NE.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L27', 0) - 1.4, at(S, 'L27', 0) + 0.2]; };
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L28', 0), 'rain', 4); ev(at(S, 'L28', 0) + 0.5, 'whoosh'); ev(at(S, 'L29', 0), 'step', 4); ev(at(S, 'L31', 0), 'excl'); ev(at(S, 'L31', 1), 'excl'); ev(at(S, 'L32', 2), 'wind', 3); ev(at(S, 'L33', 2) - 0.1, 'heart'); ev(at(S, 'L33', 2) + 0.3, 'thud'); ev(at(S, 'T2', 2) - 0.1, 'sting'); ev(at(S, 'L34', 0), 'whoosh'); ev(at(S, 'L34', 3), 'step', 6); ev(at(S, 'L35', 0) - 0.2, 'sting'); };
NF.bgmTrack = (S, tr) => { if (S.tR < 1e8) tr.mute = [S.tR - 2.4, S.tR + 1.8]; };
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L36', 0), 'type'); ev(at(S, 'L36', 6), 'snap'); ev(at(S, 'L37', 1), 'fall', 1.6); ev(at(S, 'L38', 0), 'rain', 3); ev(at(S, 'L39', 2), 'step', 8); ev(at(S, 'L40', 1), 'toll'); ev(at(S, 'L41', 3) - 0.2, 'stamp'); ev(at(S, 'L42', 1), 'type'); };
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L43', 0), 'wind', 2); ev(at(S, 'L43', 4), 'dig', 3); ev(at(S, 'L44', 0), 'sparkle'); ev(at(S, 'L44', 4), 'tick'); ev(at(S, 'L46', 0), 'type'); };
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L47', 0), 'tick'); ev(at(S, 'L48', 0), 'toll'); ev(at(S, 'L49', 0), 'rain', 3); ev(at(S, 'L50', 2), 'clang'); ev(at(S, 'L51', 0), 'excl'); ev(at(S, 'L52', 3) - 0.2, 'stamp'); ev(at(S, 'L53', 2), 'thud'); ev(at(S, 'L54', 0), 'rain', 4); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'sting'); ev(0.4, 'wind', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'rain', 3); ev(0.4, 'heart'); };
NI.bgmTrack = (S, tr) => { tr.fin = 3; };
NI.ending = true;
[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { plane727(c, 160 + Math.sin(t) * 6, 214, 0.5, { night: true, stair: 1 }); }
/* Muse 連絡45 rule 7: heartbeats and stings — the cold open, the note, the tail at 8:13, the empty cabin (main); the short keeps its own */
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, SS1, SS2], { heart: [NZ, NB, NF, SS2], sting: [NZ, NB, NF, SS1] });
