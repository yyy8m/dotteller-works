/* ================= 記録 #037 グリゴリー・ラスプーチン: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { ras: { name: 'ラスプーチン', bg: ['#140c0c', '#2c1410'] }, giin: { name: 'ミリュコーフ議員', bg: ['#1c1810', '#4c3c24'] }, giin2: { name: 'プリシケヴィチ議員', bg: ['#1c1810', '#4c3c24'] }, yusu: { name: 'ユスポフ', bg: ['#0c0c14', '#24243c'] } };
const HOOK = ['怪僧ラスプーチン', '毒も効かなかった男'];
const PLAN_FULL = [
  { sc: RZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: RA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 0.5, 'RA0', 0.7, 'L3b', 1.0, 'L4', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: RB, pre: 1.2, items: ['L6', 1.0, 'L7', 1.0, 'L8', 1.0, 'L9', 1.0, 'L10'], tr: 'blinds', td: 1.0 },
  { sc: RC, pre: 1.2, items: ['L11', 0.6, 'RA1', 1.0, 'L12', 1.0, 'L13', 1.0, 'L14'], tr: 'dither', td: 1.0 },
  { sc: RD, pre: 1.2, items: ['L15', 1.0, 'L16', 1.0, 'L17'], tr: 'dither', td: 1.0 },
  { sc: RE, pre: 1.6, items: ['L18', 1.0, 'L19', 0.6, 'RA2', 1.2, 'L20'], tr: 'blinds', td: 1.2 },
  { sc: RF, pre: 1.2, items: ['L21', 1.0, 'L22', 1.0, 'L23', 1.0, 'L24', 1.0, 'L25'], tr: 'dither', td: 1.0 },
  { sc: RG, pre: 1.2, items: ['L26', 0.6, 'MI1', 0.8, 'L27', 0.6, 'PU1', 1.2, 'L28'], tr: 'dither', td: 1.0 },
  { sc: RH, pre: 1.2, items: ['L29', 1.0, 'L30', 1.2, 'L31'], tr: 'dither', td: 1.2 },
  { sc: RI, pre: 1.4, items: ['L32', 1.0, 'L33', 1.0, 'L34', 1.6, 'L35', 1.0, 'L36', 1.2, 'L37'], tr: 'dither', td: 1.2 },
  { sc: RJ, pre: 1.2, items: ['L38', 0.6, 'YU1', 1.0, 'L39', 1.0, 'L40', 1.0, 'L41', 1.5, 'L42'], tr: 'dither', td: 1.0 },
  { sc: RK, pre: 1.2, items: ['L43', 1.0, 'L44', 1.0, 'L45', 1.0, 'L46', 1.0, 'L47'], tr: 'blinds', td: 1.0 },
  { sc: RL, pre: 1.2, items: ['L48', 1.4, 'L49', 1.0, 'L50'], tr: 'dither', td: 1.2 },
  { sc: RM, pre: 1.4, items: ['L51', 1.2, 'L52'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 the man the poison did not fell → the heir's illness and the prayer → "the monarchy will collapse" → the plot, the warning → mid-hook T2 two shots, the eyes open → the cakes → S2 (the winter, the cellar) loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: RB, pre: 0.1, items: ['L7', 0.1, 'L8'], tr: 'dither', td: 0.25 },
  { sc: RE, pre: 0.1, items: ['RA2'], tr: 'dither', td: 0.25 },
  { sc: RG, pre: 0.1, items: ['L28'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: RH, pre: 0.1, items: ['L30'], tr: 'dither', td: 0.25 },
  { sc: RI, pre: 0.1, items: ['L33'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
RZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(0.8, 'step'); if (S.t1 < 1e8) { ev(S.t1 + 0.3, 'door'); ev(at(S, 'C1', 1), 'heart'); ev(at(S, 'C1', 3), 'sting'); } if (S.t2 < 1e8) { ev(S.t2 + 0.2, 'toll'); ev(at(S, 'C2', 1), 'heart'); } };
RA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'wind', 3); ev(at(S, 'L2', 2), 'type'); ev(at(S, 'L3', 0), 'door'); ev(at(S, 'L3', 1), 'step', 6); ev(at(S, 'L4', 0), 'toll'); ev(at(S, 'L5', 2), 'stamp'); };
RB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 1), 'shine'); ev(at(S, 'L6', 2), 'toll'); ev(at(S, 'L7', 2), 'heart'); ev(at(S, 'L8', 1), 'sparkle'); ev(at(S, 'L8', 2), 'shine'); ev(at(S, 'L9', 2), 'drip'); ev(at(S, 'L10', 1), 'sparkle'); };
RC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L11', 0), 'wind', 2); ev(at(S, 'L11', 2), 'type'); ev(at(S, 'RA1', 0), 'heart'); ev(at(S, 'L12', 1), 'shine'); ev(at(S, 'L13', 0), 'breath'); ev(at(S, 'L14', 0) + 0.4, 'stamp'); ev(at(S, 'L14', 1), 'stamp'); ev(at(S, 'L14', 3), 'sting'); };
RD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L15', 1), 'heart'); ev(at(S, 'L15', 2), 'whoosh'); ev(at(S, 'L15', 2) + 0.8, 'stab'); ev(at(S, 'L16', 0), 'hit'); ev(at(S, 'L16', 2), 'siren'); ev(at(S, 'L16', 4), 'shine'); ev(at(S, 'L17', 1), 'toll'); };
RE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0) - 0.6, 'sting'); ev(at(S, 'L18', 1), 'thunder'); ev(at(S, 'L19', 2), 'type'); ev(at(S, 'L19', 3), 'type'); ev(at(S, 'RA2', 0), 'heart'); ev(at(S, 'L20', 0), 'drop'); ev(at(S, 'L20', 1), 'step', 8); ev(at(S, 'L20', 2), 'toll'); };
RF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 1), 'thunder'); ev(at(S, 'L21', 2), 'thud'); ev(at(S, 'L22', 0), 'wind', 2); ev(at(S, 'L22', 2), 'sting'); ev(at(S, 'L23', 0), 'step', 5); ev(at(S, 'L23', 3), 'heart'); ev(at(S, 'L24', 0), 'creak'); ev(at(S, 'L24', 2), 'creak'); ev(at(S, 'L25', 0), 'breath'); ev(at(S, 'L25', 2), 'stamp'); };
RG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 0), 'gavel'); ev(at(S, 'MI1', 0), 'heart'); ev(at(S, 'L27', 0), 'slam'); ev(at(S, 'L27', 0) + 0.6, 'slam'); ev(at(S, 'L27', 0) + 1.2, 'slam'); ev(at(S, 'PU1', 0), 'sting'); ev(at(S, 'L28', 0), 'crackle'); ev(at(S, 'L28', 3), 'heart'); };
RH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 0), 'tick'); ev(at(S, 'L29', 3), 'type'); ev(at(S, 'L30', 0), 'door'); ev(at(S, 'L30', 3), 'heart'); ev(at(S, 'L31', 0), 'wind', 2); ev(at(S, 'L31', 1), 'door'); };
RI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 0), 'creak'); ev(at(S, 'L32', 2), 'heart'); ev(at(S, 'L33', 1), 'drip'); ev(at(S, 'L33', 3), 'sting'); ev(at(S, 'L34', 0), 'tick'); const ts = at(S, 'L34', 3); ev(ts, 'gun'); ev(ts + 0.35, 'gun'); ev(ts + 0.8, 'thud'); ev(at(S, 'L35', 0), 'heart'); ev(at(S, 'L35', 1), 'sting'); ev(at(S, 'L35', 3), 'step', 6); const tp = at(S, 'L36', 0) + 0.8; for (let i = 0; i < 4; i++) ev(tp + i * 0.4, 'gun'); ev(at(S, 'L36', 2), 'thud'); ev(at(S, 'L36', 3), 'heart'); ev(at(S, 'L36', 4), 'gun'); ev(at(S, 'L37', 0), 'door'); ev(at(S, 'L37', 2), 'splash'); };
RI.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L34', 0) - 1.6, at(S, 'L34', 3) + 1.4]; };
RJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 0), 'wind', 2); ev(at(S, 'L38', 1), 'step'); ev(at(S, 'YU1', 0), 'heart'); ev(at(S, 'L39', 0) + 1.2, 'stamp'); ev(at(S, 'L39', 1), 'drip'); ev(at(S, 'L40', 0), 'toll'); ev(at(S, 'L40', 2), 'stamp'); ev(at(S, 'L41', 0), 'wind', 3); ev(at(S, 'L41', 4), 'sting'); ev(at(S, 'L42', 0) + 0.6, 'stamp'); ev(at(S, 'L42', 1) + 0.4, 'stamp'); ev(at(S, 'L42', 2), 'stamp'); };
RJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L42', 0) - 1.7, at(S, 'L42', 0) + 0.3]; };
RK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L43', 0), 'drop'); ev(at(S, 'L43', 2), 'sting'); ev(at(S, 'L44', 3), 'stamp'); ev(at(S, 'L45', 0), 'heart'); ev(at(S, 'L46', 0), 'step'); ev(at(S, 'L46', 3), 'whoosh'); ev(at(S, 'L47', 1), 'step', 5); ev(at(S, 'L47', 3), 'gavel'); };
RL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L48', 0), 'thunder'); ev(at(S, 'L48', 1), 'step', 8); ev(at(S, 'L48', 3), 'whoosh'); ev(at(S, 'L48', 3) + 1.4, 'clang'); ev(at(S, 'L49', 0), 'type'); ev(at(S, 'L49', 2), 'toll'); ev(at(S, 'L50', 1), 'stamp'); ev(at(S, 'L50', 2), 'burn'); ev(at(S, 'L50', 3), 'crackle'); };
RM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'toll'); ev(at(S, 'L52', 0), 'wind', 3); ev(at(S, 'L52', 2), 'shine'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'toll'); ev(0.6, 'heart'); ev(2.0, 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.5, 'gun'); ev(0.85, 'gun'); ev(1.4, 'thud'); ev(at(S, 'T2', 1), 'heart'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 2); ev(2.2, 'heart'); ev(4.0, 'door'); };
RM.bgmTrack = (S, tr) => { tr.fin = 3; };
RM.ending = true;
[RZ, RA, RB, RC, RD, RE, RF, RG, RH, RI, RJ, RK, RL, RM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { for (let i = 0; i < 40; i++) { const x = (i * 37 + t * 8) % W, y = (i * 53 + t * 18) % H; P(c, x, y, '#e8ecf4'); } }
/* Muse 連絡45 rule 7: heartbeats and stings only at the cold open, the last weeks and the night at the Moika (main); the short keeps its own */
limitSE([RZ, RA, RB, RC, RD, RE, RF, RG, RH, RI, RJ, RK, RL, RM, SS1, SST, SS2], { heart: [RZ, RH, RI, SS1, SST, SS2], sting: [RZ, RI, RK, SS1] });
