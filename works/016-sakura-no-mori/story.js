/* ================= 文庫 #016 桜の森の満開の下: story plan ================= */
const EXPR = {};
['L37', 'L49', 'L51'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { bandit: { name: '山賊', bg: ['#1c140c', '#4c3c24'] }, onna: { name: '美しい女', bg: ['#2c0c1c', '#7c3c5c'] } };
const HOOK = ['桜の森の満開の下', '背中の女は、人だったのか'];
const PLAN_FULL = [
  { sc: SZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: SA, pre: 1.0, items: ['L1', 0.8, 'L2', 0.8, 'L3', 0.8, 'L4'], tr: 'dither', td: 1.0 },
  { sc: SB, pre: 1.0, items: ['L5', 0.8, 'L6', 0.8, 'L7'], tr: 'dither', td: 1.0 },
  { sc: SC, pre: 1.0, items: ['L8', 0.6, 'B1', 0.6, 'L9', 0.6, 'L10', 0.4, 'W1', 0.4, 'B2', 0.4, 'W2'], tr: 'blinds', td: 1.0 },
  { sc: SD, pre: 1.0, items: ['L11', 0.4, 'W3', 0.5, 'B3', 0.4, 'W4', 0.8, 'L12', 0.3, 'W5', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: SE, pre: 1.2, items: ['L14', 1.0, 'L15'], tr: 'dither', td: 1.2 },
  { sc: SF, pre: 1.0, items: ['L16', 0.4, 'W6', 0.8, 'L17', 0.8, 'L18', 0.8, 'L19', 0.6, 'W7', 0.4, 'B4'], tr: 'blinds', td: 1.0 },
  { sc: SG, pre: 1.0, items: ['L20', 0.5, 'B5', 0.3, 'W8', 0.3, 'B6', 0.4, 'W9', 0.4, 'B7', 1.0, 'L21', 1.0, 'L22', 0.8, 'L23'], tr: 'dither', td: 1.2 },
  { sc: SH, pre: 1.2, items: ['L24', 0.8, 'L25', 1.5, 'L26', 0.8, 'L27', 0.8, 'L28'], tr: 'iris', td: 1.2 },
  { sc: SI, pre: 1.0, items: ['L29', 0.4, 'B8', 0.8, 'L30', 1.0, 'L31', 0.8, 'L32'], tr: 'dither', td: 1.0 },
  { sc: SJ, pre: 1.0, items: ['W10', 0.6, 'B9', 0.5, 'W11', 0.4, 'B10', 1.0, 'L33', 1.0, 'L34'], tr: 'dither', td: 1.0 },
  { sc: SK, pre: 1.2, items: ['L35', 0.6, 'B11', 1.0, 'L36', 0.4, 'B12', 0.8, 'L37', 0.4, 'W12', 1.0, 'L38', 1.0, 'L39'], tr: 'white', td: 1.0 },
  { sc: SL, pre: 1.2, items: ['L40', 0.4, 'W13', 0.6, 'L41', 0.4, 'W14', 0.3, 'B13', 0.8, 'L42', 1.0, 'L43', 1.0, 'L44'], tr: 'dither', td: 1.0 },
  { sc: SM, pre: 1.5, items: ['L45', 1.0, 'L46', 0.8, 'L47', 1.5, 'L48'], tr: 'white', td: 0.6 },
  { sc: SN, pre: 1.6, items: ['L49', 1.2, 'L50', 1.2, 'L51', 1.0, 'L52', 1.2, 'L53'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 (she says: kill that woman) → the seven wives, "you killed my husband" → mid-hook T2 (what she wanted most: heads) → the shadows behind the screens → S2 loops into S1 (cut before the forest and the demon)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SD, pre: 0.1, items: ['W3', 0.2, 'B3', 0.2, 'W4', 0.2, 'L12', 0.2, 'W5'], tr: 'dither', td: 0.3 },
  { sc: SH, pre: 0.1, items: ['T2', 0.2, 'L26', 0.2, 'L27'], tr: 'dither', td: 0.3 },
  { sc: SI, pre: 0.1, items: ['B8'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = f => (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; f(S, ev); };
SZ.sfx = EV((S, ev) => { ev(0.3, 'wind', 3); if (S.t1 < 1e8) for (let k = 0; k < 6; k++) ev(S.t1 + 0.4 + k * 0.5, 'step'); ev(at(S, 'C2', 0) - 0.3, 'sting'); });
SA.sfx = EV((S, ev) => { ev(at(S, 'L1', 4), 'sting'); for (let k = 0; k < 8; k++) ev(at(S, 'L2', 3) + k * 0.25, 'step'); ev(at(S, 'L3', 3), 'breath'); ev(at(S, 'L4', 0), 'wind', 2); });
SB.sfx = EV((S, ev) => { ev(at(S, 'L5', 3), 'whoosh'); ev(at(S, 'L6', 1), 'wind', 3); ev(at(S, 'L6', 3), 'heart'); ev(at(S, 'L7', 5), 'tick'); });
SC.sfx = EV((S, ev) => { for (let k = 0; k < 4; k++) ev(at(S, 'L8', 2) + k * 0.25, 'step'); ev(at(S, 'L8', 6), 'shine'); ev(at(S, 'L8', 9), 'stab'); ev(at(S, 'L8', 9) + 0.2, 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L10', 0) + k * 0.6, 'step'); });
SD.sfx = EV((S, ev) => { ev(at(S, 'W3', 0) - 0.3, 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'L12', 2) + k * 1.2, 'stab'); ev(at(S, 'L13', 0), 'heart'); });
SE.sfx = EV((S, ev) => { ev(at(S, 'L14', 1), 'clang'); ev(at(S, 'L15', 5), 'heart'); ev(at(S, 'L15', 7), 'wind', 2); });
SF.sfx = EV((S, ev) => { ev(at(S, 'L16', 3), 'thud'); for (let k = 0; k < 6; k++) ev(at(S, 'L17', 5) + k * 0.3, 'hit'); ev(at(S, 'L18', 1), 'sparkle'); ev(at(S, 'L19', 7), 'shine'); });
SG.sfx = EV((S, ev) => { ev(at(S, 'L21', 0), 'sting'); ev(at(S, 'L21', 6), 'stab'); ev(at(S, 'L22', 3), 'wind', 2); ev(at(S, 'L23', 2), 'wind', 4); for (let k = 0; k < 10; k++) ev(at(S, 'L23', 8) + k * 0.2, 'step'); });
SH.sfx = EV((S, ev) => { for (let k = 0; k < 4; k++) ev(at(S, 'L25', 1) + k * 0.4, 'step'); ev(at(S, 'L25', 8) - 0.3, 'sting'); ev(at(S, 'T2', 4) - 0.3, 'sting'); ev(at(S, 'L26', 2), 'heart'); ev(at(S, 'L28', 3), 'sparkle'); });
SI.sfx = EV((S, ev) => { ev(at(S, 'L30', 5), 'stab'); ev(at(S, 'L31', 3), 'wind', 2); ev(at(S, 'L32', 4), 'heart'); });
SJ.sfx = EV((S, ev) => { ev(at(S, 'B9', 0) - 0.2, 'thud'); ev(at(S, 'L33', 3), 'whoosh'); ev(at(S, 'L33', 6), 'sting'); for (let k = 0; k < 6; k++) ev(at(S, 'L34', 5) + k * 0.5, 'step'); });
SK.sfx = EV((S, ev) => { ev(at(S, 'L35', 0), 'wind', 2); ev(at(S, 'L35', 5), 'sparkle'); ev(at(S, 'L37', 0), 'drip'); ev(at(S, 'L38', 6), 'heart'); ev(at(S, 'L39', 3), 'sting'); });
SL.sfx = EV((S, ev) => { for (let k = 0; k < 8; k++) ev(at(S, 'L41', 0) + k * 0.6, 'step'); ev(at(S, 'L43', 0), 'shine'); ev(at(S, 'L44', 3), 'wind', 3); ev(at(S, 'L44', 6), 'heart'); });
SM.sfx = EV((S, ev) => { ev(at(S, 'L45', 2), 'sting'); ev(at(S, 'L46', 0), 'thunder'); ev(at(S, 'L47', 0), 'wind', 3); ev(at(S, 'L47', 1), 'hit'); ev(at(S, 'L48', 2), 'heart'); });
SN.sfx = EV((S, ev) => { ev(at(S, 'L49', 6), 'breath'); ev(at(S, 'L50', 0), 'wind', 2); ev(at(S, 'L52', 3), 'shine'); ev(S.tEnd, 'end'); });
SM.bgmTrack = (S, tr) => { const a = at(S, 'L48', 0); if (a < 1e8) tr.mute = [a - 0.4, a + 6]; };
SN.bgmTrack = (S, tr) => { tr.fin = 3; };
SS1.sfx = EV((S, ev) => { ev(0.1, 'sting'); });
SS2.sfx = EV((S, ev) => { ev(0.2, 'heart'); });
[SZ, SA, SB, SC, SD, SE, SF, SG, SH, SI, SJ, SK, SL, SN, SS1, SS2].forEach(sc => sc.wideDY = 30);
SM.wideDY = 30;
function TITLE_DECO(c, t) { for (let i = 0; i < 12; i++) { const x = 120 + ((i * 23 + t * 10) % 90), y = 206 + ((i * 7 + t * 8) % 20); R(c, x, y, 2, 1, '#f8d8e4'); } }
