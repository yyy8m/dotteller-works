/* ================= 文庫 #014 高野聖: story plan ================= */
const EXPR = {};
['L13', 'L26'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { sho: { name: '高野聖', bg: ['#1c1610', '#3c3024'] }, kusuri: { name: '富山の薬売り', bg: ['#2c3c24', '#5c6c4c'] }, onna: { name: '山家の女', bg: ['#0c1018', '#2c3c5c'] }, oyaji: { name: '親仁', bg: ['#2c3c2c', '#5c6c4c'] } };
const HOOK = ['高野聖', '山奥の女と、獣の夜'];
const PLAN_FULL = [
  { sc: HZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2', 1.2, 'V0'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.0, items: ['L1', 0.8, 'L2'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.0, items: ['L3', 0.8, 'L4', 0.8, 'L5', 0.6, 'K1', 0.8, 'L6'], tr: 'dither', td: 1.0 },
  { sc: HC, pre: 1.2, items: ['L7', 1.0, 'L8', 0.8, 'L9', 1.0, 'L10', 1.0, 'L11'], tr: 'blinds', td: 1.0 },
  { sc: HD, pre: 1.2, items: ['L12', 0.8, 'L13', 0.6, 'W1', 0.8, 'L14'], tr: 'dither', td: 1.0 },
  { sc: HE, pre: 1.2, items: ['L15', 0.6, 'W2', 0.8, 'L16', 1.2, 'L17', 0.5, 'W3', 0.8, 'L18'], tr: 'dither', td: 1.0 },
  { sc: HF, pre: 1.0, items: ['L18a', 0.8, 'L18b', 0.8, 'L18c', 1.2, 'L18d'], tr: 'dither', td: 1.0 },
  { sc: HG, pre: 1.4, items: ['L19', 1.0, 'L19x', 0.6, 'W4', 0.8, 'L20'], tr: 'blinds', td: 1.2 },
  { sc: HH, pre: 1.2, items: ['L21', 1.0, 'L22', 0.6, 'O1', 0.8, 'L23', 0.6, 'O2', 1.5, 'L23b', 0.8, 'O2b', 1.2, 'L24'], tr: 'dither', td: 1.2 },
  { sc: HI, pre: 1.2, items: ['L25', 0.8, 'L26', 1.0, 'L27', 0.8, 'O3'], tr: 'dither', td: 1.2 },
  { sc: HJ, pre: 1.2, items: ['L28', 1.0, 'L29', 1.2, 'L30', 1.0, 'L31', 1.2, 'L32'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → she washes his back; the monkey; "three times" → mid-hook T2 → the night of beasts, "we have a guest tonight" → S2 loops into S1 (cut before the horse's truth)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HE, pre: 0.1, items: ['W2', 0.2, 'L16', 0.2, 'W3', 0.2, 'L18'], tr: 'dither', td: 0.3 },
  { sc: HG, pre: 0.1, items: ['T2', 0.2, 'L19', 0.2, 'L19x', 0.2, 'W4'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
HZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'creak'); ev(at(S, 'C2', 5), 'heart'); } ev(at(S, 'V0', 0) - 0.3, 'sting'); };
HA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 6; k++) ev(at(S, 'L1', 0) + k * 0.45, 'tick'); ev(at(S, 'L2', 6), 'door'); };
HB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L3', 0), 'wind'); for (let k = 0; k < 4; k++) ev(at(S, 'L4', 6) + k * 0.25, 'step'); for (let k = 0; k < 4; k++) ev(at(S, 'L5', 1) + k * 0.4, 'step'); ev(at(S, 'K1', 0) - 0.2, 'sting'); };
HC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L7', 3), 'sting'); ev(at(S, 'L8', 3), 'drip'); for (let k = 0; k < 6; k++) ev(at(S, 'L9', 6) + k * 0.4, 'drip'); ev(at(S, 'L10', 4), 'heart'); for (let k = 0; k < 6; k++) ev(at(S, 'L11', 0) + k * 0.25, 'step'); };
HD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L12', 3), 'excl'); ev(at(S, 'L13', 5), 'shine'); for (let k = 0; k < 3; k++) ev(at(S, 'L14', 3) + k * 0.4, 'step'); };
HE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L15', 5), 'thud'); ev(at(S, 'L16', 0), 'splash'); ev(at(S, 'L17', 1), 'whoosh'); ev(at(S, 'L17', 5), 'jump'); ev(at(S, 'W3', 0) - 0.4, 'jump'); ev(at(S, 'L18', 6), 'heart'); };
HF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L18a', 0), 'excl'); ev(at(S, 'L18b', 1), 'thud'); ev(at(S, 'L18b', 5), 'heart'); ev(at(S, 'L18c', 3), 'sparkle'); for (let k = 0; k < 6; k++) ev(at(S, 'L18c', 6) + k * 0.5, 'step'); ev(at(S, 'L18d', 3), 'shine'); };
HG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'T2', 0), 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'L19', 6) + k * 0.5, 'step'); ev(at(S, 'L19x', 0), 'breath'); ev(at(S, 'L19x', 1), 'whoosh'); for (let k = 0; k < 6; k++) ev(at(S, 'L19x', 3) + k * 0.35, 'step'); ev(at(S, 'L20', 3), 'creak'); ev(at(S, 'L20', 4), 'thump'); ev(S.tW - 0.6, 'wind', 2); };
HH.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L22', 2), 'hit'); ev(at(S, 'L22', 6), 'shine'); ev(at(S, 'O2', 0) - 0.3, 'sting'); ev(at(S, 'L23b', 0), 'heart'); ev(at(S, 'L24', 2), 'toll'); };
HI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L25', 3), 'sparkle'); ev(at(S, 'L26', 8), 'rain', 4); ev(at(S, 'L26', 9), 'thunder'); ev(at(S, 'L27', 5), 'sting'); };
HJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L28', 7), 'thunder'); ev(at(S, 'L29', 5), 'rain', 4); ev(at(S, 'L29', 5), 'thunder'); ev(at(S, 'L31', 2), 'wind', 3); ev(S.tEnd, 'end'); };
HH.bgmTrack = (S, tr) => { const a = at(S, 'O2', 0); if (a < 1e8) tr.mute = [a - 0.4, at(S, 'L24', 0) + 3]; };
HJ.bgmTrack = (S, tr) => { tr.fin = 3; };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(0.4, 'splash'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'heart'); };
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { for (let i = 0; i < 3; i++) { const a = 0.5 + 0.3 * Math.sin(t * 1.3 + i * 2); c.save(); c.globalAlpha = a; R(c, 140 + i * 18, 214, 2, 2, '#e8d850'); R(c, 145 + i * 18, 214, 2, 2, '#e8d850'); c.restore(); } }
