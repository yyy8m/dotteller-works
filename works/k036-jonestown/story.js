/* ================= 記録 #036 人民寺院（ジョーンズタウン）: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { jones: { name: 'ジム・ジョーンズ', bg: ['#140c14', '#2c1c2c'] }, tsuma: { name: 'ジョーンズの妻', bg: ['#1c2030', '#3c4458'] } };
const HOOK = ['人民寺院', 'ジャングルの楽園と、900人'];
const PLAN_FULL = [
  { sc: JZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: JA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.0, 'L4', 1.2, 'L5', 1.0, 'L5b'], tr: 'dither', td: 1.0 },
  { sc: JB, pre: 1.2, items: ['L6', 1.0, 'L7', 1.0, 'L8', 1.0, 'L9', 1.0, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: JC, pre: 1.2, items: ['L11', 1.0, 'L12', 1.0, 'L13', 0.6, 'MA1', 1.0, 'L14', 0.6, 'JJ1'], tr: 'dither', td: 1.0 },
  { sc: JD, pre: 1.2, items: ['L15', 1.0, 'L16', 0.6, 'JJ2', 1.2, 'L17', 1.0, 'L17b'], tr: 'dither', td: 1.0 },
  { sc: JE, pre: 1.2, items: ['L18', 1.0, 'L19', 0.6, 'JJ3', 1.2, 'L20', 1.0, 'L20b', 1.0, 'L21', 1.0, 'L21b'], tr: 'blinds', td: 1.0 },
  { sc: JF, pre: 1.4, items: ['L22', 1.0, 'L23', 1.2, 'L24', 0.6, 'JJ4'], tr: 'dither', td: 1.2 },
  { sc: JG, pre: 1.2, items: ['L25', 1.0, 'L26', 1.2, 'L27'], tr: 'dither', td: 1.0 },
  { sc: JH, pre: 1.4, items: ['L28', 2.0, 'L29'], tr: 'dither', td: 1.4 },
  { sc: JI, pre: 1.4, items: ['L30', 1.2, 'L31', 1.2, 'L32', 1.0, 'L33'], tr: 'dither', td: 1.0 },
  { sc: JJ, pre: 1.2, items: ['L34', 1.4, 'L35'], tr: 'dither', td: 1.2 },
  { sc: JK, pre: 1.2, items: ['L36', 1.0, 'L37', 1.0, 'L38'], tr: 'dither', td: 1.2 },
  { sc: JL, pre: 1.4, items: ['L39'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 the village → the fake healing → "socialist paradise", 900+ → mid-hook T2 "I want to leave" → "Ryan is a CIA spy" → the airstrip → S2 (the drink prepared) loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: JA, pre: 0.1, items: ['L4'], tr: 'dither', td: 0.3 },
  { sc: JE, pre: 0.1, items: ['L21'], tr: 'dither', td: 0.3 },
  { sc: JF, pre: 0.1, items: ['T2', 0.2, 'JJ4'], tr: 'dither', td: 0.3 },
  { sc: JG, pre: 0.1, items: ['L25', 0.2, 'L26'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
JZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(1.2, 'creak'); if (S.t1 < 1e8) { ev(S.t1 + 0.4, 'heart'); ev(at(S, 'C1', 3), 'drip'); ev(at(S, 'C1', 5) - 0.2, 'sting'); } if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'toll'); ev(at(S, 'C2', 3), 'heart'); } };
JA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'toll'); ev(at(S, 'L1', 5), 'door'); ev(at(S, 'L2', 4), 'step'); ev(at(S, 'L2', 5), 'step'); ev(at(S, 'L3', 1), 'sparkle'); ev(at(S, 'L4', 0), 'shine'); ev(at(S, 'L4', 3), 'sting'); ev(at(S, 'L5', 3), 'type'); ev(at(S, 'L5b', 2), 'heart'); };
JB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 1), 'thunder'); ev(at(S, 'L6', 1) + 0.4, 'thud'); ev(at(S, 'L7', 0), 'whoosh'); ev(at(S, 'L8', 2), 'whoosh'); ev(at(S, 'L9', 1), 'clang'); ev(at(S, 'L10', 1), 'drop'); ev(at(S, 'L10', 2), 'close'); };
JC.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 4; k++) ev(at(S, 'L11', 2) + k * 0.4, 'drop'); ev(at(S, 'L11', 5), 'stamp'); ev(at(S, 'L12', 1), 'shine'); ev(at(S, 'L13', 0), 'type'); ev(at(S, 'MA1', 0), 'heart'); ev(at(S, 'L14', 1), 'slam'); ev(at(S, 'JJ1', 0), 'sting'); };
JD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L15', 2), 'whoosh'); ev(at(S, 'L15', 4), 'whoosh'); ev(at(S, 'L16', 2), 'door'); ev(at(S, 'JJ2', 0), 'heart'); ev(at(S, 'L17', 1), 'toll'); ev(at(S, 'L17b', 2), 'stamp'); };
JE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'type'); ev(at(S, 'L19', 0), 'tick'); ev(at(S, 'L19', 0) + 0.4, 'tick'); ev(at(S, 'L19', 2), 'type'); ev(at(S, 'JJ3', 0), 'heart'); ev(at(S, 'L20', 0), 'whoosh'); ev(at(S, 'L21', 2), 'sparkle'); ev(at(S, 'L21b', 0), 'wind', 2); };
JF.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 5; k++) ev(at(S, 'L22', 0) + k * 0.4, 'step'); ev(at(S, 'L23', 0) + 0.5, 'heart'); ev(at(S, 'T2', 0) + 0.5, 'heart'); ev(at(S, 'L24', 0), 'breath'); ev(at(S, 'JJ4', 0), 'sting'); };
JG.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 5; k++) ev(at(S, 'L25', 1) + k * 0.4, 'step'); ev(at(S, 'L26', 0), 'whoosh'); const ts = at(S, 'L26', 0) + 2.2; for (let i = 0; i < 6; i++) ev(ts + i * 0.25, 'gun'); ev(at(S, 'L26', 3), 'toll'); ev(at(S, 'L27', 0), 'tick'); ev(at(S, 'L27', 3), 'sting'); };
JH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L28', 0), 'wind', 2); ev(at(S, 'L29', 0) - 1.0, 'heart'); ev(at(S, 'L29', 2), 'drip'); ev(at(S, 'L29', 3), 'sting'); };
JH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L29', 0) - 1.6, at(S, 'L29', 3) + 0.4]; };
JI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L30', 0), 'type'); ev(at(S, 'L31', 1), 'stamp'); ev(at(S, 'L32', 0), 'tick'); ev(at(S, 'L32', 3), 'heart'); ev(at(S, 'L33', 0), 'step'); ev(at(S, 'L33', 2), 'toll'); };
JJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L34', 0), 'toll'); ev(at(S, 'L34', 2), 'heart'); ev(at(S, 'L35', 0), 'toll'); };
JK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L36', 1), 'stamp'); ev(at(S, 'L36', 3), 'gavel'); ev(at(S, 'L37', 1), 'thunder'); ev(at(S, 'L37', 1) + 0.5, 'fall', 1.2); ev(at(S, 'L37', 3), 'sparkle'); ev(at(S, 'L38', 0), 'type'); for (let i = 0; i < 3; i++) ev(at(S, 'L38', 3) + i * 0.5, 'stamp'); };
JL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(at(S, 'L39', 2), 'toll'); ev(at(S, 'L39', 6), 'shine'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'toll'); ev(0.5, 'wind', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'heart'); ev(2.4, 'drip'); ev(3.6, 'heart'); };
JL.bgmTrack = (S, tr) => { tr.fin = 3; };
JL.ending = true;
[JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JK, JL, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { for (let i = 0; i < 5; i++) { const x = 30 + i * 64, sw = Math.sin(t * 0.8 + i) * 2; c.fillStyle = '#1c3c24'; c.fillRect(x, 200, 3, 40); for (let a = 0; a < 5; a++) { const ang = -2.6 + a * 0.55; L(c, x + 1, 200, x + 1 + Math.cos(ang) * 16 + sw, 200 + Math.sin(ang) * 9 + 5, '#2c5c34'); } } }
/* Muse 連絡45 rule 7: heartbeats and stings only at the cold open, the defection and the last evening (main); the short keeps its own */
limitSE([JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JK, JL, SS1, SS2], { heart: [JZ, JF, JH, SS2], sting: [JZ, JF, JH] });
