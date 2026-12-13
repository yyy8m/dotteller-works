/* ================= 文庫 #018 ごん狐: story plan ================= */
const EXPR = {};
['G3', 'G5', 'G6', 'L18', 'L23', 'H8'].forEach(id => EXPR[id] = [[0, 'sad']]);
const SPEAKERS_EXTRA = { gon: { name: 'ごん', bg: ['#1c140c', '#5c3c1c'] }, hyoju: { name: '兵十', bg: ['#1c1410', '#4c3c2c'] }, kasuke: { name: '加助', bg: ['#141c10', '#3c4c2c'] }, iwashi: { name: 'いわし売り', bg: ['#0c1424', '#3c5c7c'] } };
const HOOK = ['ごん狐', 'その栗は、だれのもの'];
const PLAN_FULL = [
  { sc: GZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.0, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: GA, pre: 1.0, items: ['L1', 0.8, 'L2', 0.8, 'L3'], tr: 'dither', td: 1.0 },
  { sc: GB, pre: 1.0, items: ['L4', 0.8, 'L5', 0.6, 'G1', 0.6, 'L6'], tr: 'dither', td: 1.0 },
  { sc: GCs, pre: 0.8, items: ['L7', 0.6, 'L8', 0.4, 'H1', 0.6, 'L9', 0.8, 'L9b'], tr: 'dither', td: 1.0 },
  { sc: GD, pre: 1.0, items: ['L10a', 0.6, 'G2a', 0.8, 'L10', 0.6, 'G2'], tr: 'dither', td: 1.0 },
  { sc: GE, pre: 1.2, items: ['L11', 1.0, 'L12', 0.8, 'G3'], tr: 'blinds', td: 1.0 },
  { sc: GF, pre: 1.4, items: ['L13', 1.0, 'G4', 1.0, 'G5'], tr: 'iris', td: 1.2 },
  { sc: GG, pre: 1.2, items: ['L14', 0.6, 'G6', 0.8, 'IW1', 0.6, 'L15', 0.8, 'L15b', 0.8, 'L16'], tr: 'dither', td: 1.0 },
  { sc: GH, pre: 1.0, items: ['L17', 0.6, 'H2', 0.8, 'L18', 0.8, 'L19'], tr: 'dither', td: 1.0 },
  { sc: GI, pre: 1.2, items: ['L20', 0.6, 'H3', 0.5, 'K1', 0.5, 'H4', 0.8, 'L21', 0.8, 'L21b'], tr: 'blinds', td: 1.0 },
  { sc: GJ, pre: 1.0, items: ['L22', 0.6, 'K2', 0.5, 'H5', 0.5, 'K3', 0.8, 'L23'], tr: 'dither', td: 1.0 },
  { sc: GK, pre: 1.2, items: ['L24', 0.8, 'L25', 0.5, 'H6', 0.8, 'L26'], tr: 'dither', td: 0.8 },
  { sc: GL, pre: 2.4, items: ['L27', 1.4, 'H7', 1.2, 'H8', 1.4, 'L28', 1.2, 'L29', 1.6, 'L30'], tr: 'fromBlack', td: 1.4 },
];
// Short / TikTok: S1 (the eel; Hyoju's mother) → the river, "you thieving fox" → "I wish I hadn't" → mid-hook T2 (chestnuts every day; he thinks it is the gods) → "it's the gods" / "is that so" → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: GCs, pre: 0.1, items: ['L8', 0.2, 'H1'], tr: 'dither', td: 0.3 },
  { sc: GE, pre: 0.1, items: ['G3'], tr: 'dither', td: 0.3 },
  { sc: GF, pre: 0.1, items: ['G5'], tr: 'dither', td: 0.3 },
  { sc: GJ, pre: 0.1, items: ['T2', 0.2, 'K2', 0.2, 'H5', 0.2, 'K3'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EV = f => (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; f(S, ev); };
GZ.sfx = EV((S, ev) => { ev(0.3, 'wind', 2); ev(S.t1 + 0.4, 'whoosh'); for (let k = 0; k < 5; k++) ev(S.t1 + 0.6 + k * 0.3, 'step'); if (S.t2 < 1e8) ev(S.t2 + 1.0, 'heart'); });
GA.sfx = EV((S, ev) => { ev(at(S, 'L1', 0), 'wind', 2); ev(at(S, 'L2', 1), 'sparkle'); for (let k = 0; k < 3; k++) ev(at(S, 'L3', 0) + 0.5 + k * 3, 'whoosh'); ev(at(S, 'L3', 0) + 3.4, 'crackle'); });
GB.sfx = EV((S, ev) => { ev(at(S, 'L4', 0), 'rain', 3); ev(at(S, 'L4', 2), 'sparkle'); ev(at(S, 'L5', 0), 'splash'); ev(at(S, 'L6', 2), 'splash'); ev(at(S, 'L6', 3), 'shine'); });
GCs.sfx = EV((S, ev) => { for (let k = 0; k < 4; k++) ev(at(S, 'L7', 0) + k * 0.4, 'step'); for (let k = 0; k < 3; k++) ev(at(S, 'L8', 0) + 0.6 + k * 0.8, 'splash'); ev(at(S, 'L8', 3), 'sting'); ev(at(S, 'H1', 0) - 0.2, 'excl'); ev(at(S, 'L9', 0), 'whoosh'); for (let k = 0; k < 6; k++) ev(at(S, 'L9', 0) + 0.2 + k * 0.25, 'step'); ev(at(S, 'L9b', 3), 'drop'); });
GD.sfx = EV((S, ev) => { ev(at(S, 'L10a', 1), 'sparkle'); ev(at(S, 'L10', 1), 'crackle', 2); ev(at(S, 'G2', 0) - 0.2, 'heart'); });
GE.sfx = EV((S, ev) => { ev(at(S, 'L11', 4), 'toll'); ev(at(S, 'L11', 4) + 1.6, 'toll'); for (let k = 0; k < 8; k++) ev(at(S, 'L12', 0) + 0.4 + k * 0.6, 'step'); ev(at(S, 'G3', 0) - 0.2, 'heart'); });
GF.sfx = EV((S, ev) => { ev(at(S, 'L13', 0), 'wind', 2); ev(at(S, 'G4', 0), 'sparkle'); ev(at(S, 'G5', 0), 'breath'); ev(at(S, 'G5', 2) - 0.2, 'heart'); });
GG.sfx = EV((S, ev) => { ev(at(S, 'L14', 1), 'splash'); ev(at(S, 'IW1', 0) - 0.3, 'excl'); for (let k = 0; k < 5; k++) ev(at(S, 'L15', 1) + k * 0.25, 'step'); ev(at(S, 'L15', 2) + 0.4, 'drop'); ev(at(S, 'L16', 0), 'sparkle'); });
GH.sfx = EV((S, ev) => { ev(at(S, 'L17', 4), 'sting'); ev(at(S, 'L18', 0), 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'L19', 1) + k * 1.2, 'drop'); ev(at(S, 'L19', 4), 'sparkle'); });
GI.sfx = EV((S, ev) => { ev(at(S, 'L20', 0), 'wind', 2); for (let k = 0; k < 6; k++) ev(at(S, 'L20', 2) + k * 0.5, 'tick'); ev(at(S, 'L21', 1), 'excl'); ev(at(S, 'L21b', 1), 'toll'); });
GJ.sfx = EV((S, ev) => { for (let k = 0; k < 8; k++) ev(at(S, 'L22', 0) + 0.4 + k * 0.6, 'step'); ev(at(S, 'T2', 0) + 0.2, 'sting'); ev(at(S, 'K2', 0) - 0.2, 'sparkle'); ev(at(S, 'L23', 0), 'breath'); });
GK.sfx = EV((S, ev) => { ev(at(S, 'L24', 0), 'creak', 2); for (let k = 0; k < 4; k++) ev(at(S, 'L24', 2) + k * 0.4, 'step'); ev(at(S, 'L25', 0) - 0.2, 'excl'); ev(at(S, 'L26', 1), 'clang'); for (let k = 0; k < 4; k++) ev(at(S, 'L26', 2) + k * 0.6, 'step'); ev(at(S, 'L26', 4), 'gun'); });
GL.sfx = EV((S, ev) => { ev(at(S, 'L27', 1), 'step'); ev(at(S, 'H7', 0) - 0.3, 'heart'); ev(at(S, 'L28', 0) + 0.6, 'heart'); ev(at(S, 'L29', 1), 'drop'); ev(at(S, 'L30', 0), 'wind', 3); ev(S.tEnd, 'end'); });
GL.bgmTrack = (S, tr) => { tr.mute = [0, at(S, 'L28', 0) + 0.5]; tr.fin = 3; };
SS1.sfx = EV((S, ev) => { ev(0.1, 'sting'); ev(0.4, 'splash'); });
SS2.sfx = EV((S, ev) => { ev(0.2, 'heart'); });
[GZ, GA, GB, GCs, GD, GE, GF, GG, GH, GI, GJ, GK, GL, SS1, SS2].forEach(sc => sc.wideDY = 30);
GL.ending = true;
/* Muse 連絡45 rule 7: heartbeats only at the cold open, Gon's regret in the hole and the last scene; the short keeps its own two */
limitSE([GZ, GA, GB, GCs, GD, GE, GF, GG, GH, GI, GJ, GK, GL, SS1, SS2], { heart: [GZ, GF, GL, SS2], sting: [GCs, GH, GJ, SS1] });
