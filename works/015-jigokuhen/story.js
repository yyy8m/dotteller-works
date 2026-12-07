/* ================= 文庫 #015 地獄変: story plan ================= */
const EXPR = {};
['L15', 'L27', 'L31', 'L49'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { yoshi: { name: '良秀', bg: ['#1c140c', '#4c3c24'] }, musume: { name: '良秀の娘', bg: ['#2c0c14', '#6c2c3c'] }, otono: { name: '堀川の大殿様', bg: ['#1c1428', '#4c3c6c'] }, waka: { name: '若殿様', bg: ['#0c1c2c', '#3c5c7c'] }, deshi: { name: '弟子', bg: ['#0c0c10', '#2c2c34'] }, sozu: { name: '横川の僧都', bg: ['#1c1810', '#4c4430'] } };
const HOOK = ['地獄変', '燃える牛車を、描くために'];
const PLAN_FULL = [
  { sc: JZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2', 1.2, 'Y0'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: JA, pre: 1.0, items: ['L1', 0.8, 'L2'], tr: 'dither', td: 1.0 },
  { sc: JB, pre: 1.0, items: ['L3', 0.8, 'L4', 0.8, 'L5', 0.6, 'Y1', 0.8, 'L6', 0.8, 'L6x', 0.6, 'Y2'], tr: 'dither', td: 1.0 },
  { sc: JC, pre: 1.0, items: ['L7', 0.8, 'L8', 0.8, 'L9', 0.4, 'W1', 0.6, 'L10', 0.6, 'M1', 0.6, 'L11', 0.4, 'M2', 0.8, 'L12'], tr: 'blinds', td: 1.0 },
  { sc: JD, pre: 1.0, items: ['L13', 0.8, 'L14', 0.6, 'Y3', 0.8, 'O1', 1.0, 'L15'], tr: 'dither', td: 1.0 },
  { sc: JE, pre: 1.2, items: ['L16', 1.0, 'L17', 0.8, 'L18', 0.8, 'L19', 1.2, 'L20'], tr: 'dither', td: 1.2 },
  { sc: JF, pre: 1.0, items: ['L21', 0.8, 'L22', 0.6, 'Y4', 0.5, 'Y5', 0.5, 'Y6', 0.8, 'L23'], tr: 'dither', td: 1.0 },
  { sc: JG, pre: 1.0, items: ['L24', 0.4, 'D1', 0.6, 'L25', 0.5, 'Y7', 0.8, 'L26'], tr: 'dither', td: 1.0 },
  { sc: JH, pre: 1.2, items: ['L27', 1.0, 'L28', 1.2, 'L29', 0.8, 'L30', 1.0, 'L31', 1.0, 'L32'], tr: 'blinds', td: 1.2 },
  { sc: JI, pre: 1.2, items: ['L33', 0.8, 'Y8', 0.6, 'O2', 0.6, 'Y9', 0.8, 'O3', 0.8, 'Y10', 1.0, 'Y11', 1.2, 'L34', 0.6, 'O4', 1.0, 'L35'], tr: 'dither', td: 1.2 },
  { sc: JJ, pre: 1.4, items: ['L36', 0.8, 'L37', 0.8, 'O5', 0.6, 'O6', 1.0, 'L38', 1.5, 'L39', 0.8, 'L40', 0.2, 'O7'], tr: 'iris', td: 1.2 },
  { sc: JK, pre: 0.6, items: ['L41', 1.0, 'L42', 1.0, 'L43', 1.4, 'L44', 1.0, 'L45'], tr: 'white', td: 0.8 },
  { sc: JL, pre: 1.4, items: ['L46', 0.8, 'L47', 0.4, 'Z1', 1.0, 'L48', 1.5, 'L49', 1.2, 'L50'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 (the wish: burn a carriage) → the audience: "I cannot paint what I have not seen", "burn a carriage before my eyes" → mid-hook T2 (the lord laughs: a lady inside) → the moonless night, "a sinful lady, bound", the blind is raised → S2 loops into S1 (cut before the face is seen)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: JI, pre: 0.1, items: ['Y8', 0.2, 'O2', 0.2, 'Y9', 0.2, 'O3', 0.2, 'Y11', 0.2, 'T2'], tr: 'dither', td: 0.3 },
  { sc: JJ, pre: 0.1, items: ['O5', 0.2, 'O6', 0.3, 'L38'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
JZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); if (S.t1 < 1e8) ev(S.t1 + 0.2, 'whoosh'); if (S.t2 < 1e8) ev(S.t2 + 0.3, 'heart'); ev(at(S, 'Y0', 0) - 0.3, 'sting'); };
JA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L1', 5), 'wind', 2); ev(at(S, 'L1', 7), 'thud'); ev(at(S, 'L2', 3), 'sting'); };
JB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L4', 1), 'heart'); ev(at(S, 'L6', 2), 'wind'); ev(at(S, 'L6', 3), 'breath'); ev(at(S, 'L6', 6), 'toll'); ev(at(S, 'L6x', 5), 'sting'); };
JC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(at(S, 'L9', 2) + k * 0.2, 'step'); ev(at(S, 'W1', 0) - 0.2, 'hit'); ev(at(S, 'L12', 4), 'shine'); ev(at(S, 'L12', 5), 'sparkle'); };
JD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L13', 3), 'sparkle'); ev(at(S, 'O1', 0) - 0.2, 'thud'); ev(at(S, 'L15', 3), 'heart'); };
JE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L16', 1), 'sting'); ev(at(S, 'L17', 3), 'burn'); ev(at(S, 'L19', 2), 'whoosh'); ev(at(S, 'L20', 2), 'heart'); };
JF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L22', 1), 'heart'); ev(at(S, 'Y5', 0) - 0.2, 'sting'); ev(at(S, 'L23', 0), 'splash'); };
JG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L24', 1), 'clang'); ev(at(S, 'L24', 4), 'creak'); ev(at(S, 'D1', 0) - 0.2, 'sting'); ev(at(S, 'L26', 1), 'whoosh'); };
JH.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L27', 3), 'wind', 3); ev(at(S, 'L29', 2), 'sparkle'); ev(at(S, 'L30', 1), 'door'); for (let k = 0; k < 5; k++) ev(at(S, 'L30', 7) + k * 0.4, 'step'); for (let k = 0; k < 3; k++) ev(at(S, 'L32', 3) + k * 0.7, 'sparkle'); };
JI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'Y9', 0) - 0.3, 'heart'); ev(at(S, 'Y11', 0) - 0.3, 'sting'); ev(at(S, 'T2', 0), 'sting'); ev(at(S, 'L34', 2), 'thunder'); ev(at(S, 'L35', 1), 'heart'); };
JJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'O6', 0) - 0.3, 'burn'); ev(at(S, 'L38', 1), 'whoosh'); ev(at(S, 'L39', 0) - 0.4, 'heart'); ev(at(S, 'L39', 8), 'sting'); ev(at(S, 'O7', 0) + 0.8, 'burn'); };
JK.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'burn'); ev(at(S, 'L41', 2), 'burn'); ev(at(S, 'L43', 0), 'whoosh'); ev(at(S, 'L43', 2), 'sparkle'); ev(at(S, 'L44', 3), 'shine'); ev(at(S, 'L45', 3), 'wind', 2); };
JL.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L47', 4), 'hit'); ev(at(S, 'L49', 3), 'toll'); ev(at(S, 'L50', 0), 'wind', 3); ev(S.tEnd, 'end'); };
JL.bgmTrack = (S, tr) => { tr.fin = 3; };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(0.3, 'burn'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'heart'); };
[JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JL, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { for (let i = 0; i < 5; i++) { const a = 0.5 + 0.3 * Math.sin(t * 1.3 + i * 2); c.save(); c.globalAlpha = a; flame(c, 130 + i * 15, 218, 2, t, i); c.restore(); } }
