/* ================= 記録 #033 三菱銀行人質事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { hannin: { name: '犯人', bg: ['#2c2c34', '#4c4c54'] }, kanshi: { name: 'のぞき穴の監視', bg: ['#1c2c3c', '#3c4c5c'] }, haha: { name: '犯人の母', bg: ['#3c343c', '#5c4c54'] } };
const HOOK = ['三菱銀行人質事件', '猟銃の男、42時間の籠城'];
const PLAN_FULL = [
  { sc: MZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: MA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.0, 'L4', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: MB, pre: 1.2, items: ['L6', 0.8, 'H1', 0.8, 'L7', 1.0, 'L8'], tr: 'blinds', td: 1.0 },
  { sc: MC, pre: 1.0, items: ['L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: MD, pre: 1.2, items: ['L12', 0.6, 'H2', 0.8, 'L13', 1.0, 'L14', 0.6, 'H3', 1.0, 'L15'], tr: 'dither', td: 1.0 },
  { sc: ME, pre: 1.2, items: ['L16', 1.0, 'L17', 1.2, 'L18'], tr: 'dither', td: 1.0 },
  { sc: MF, pre: 1.3, items: ['L19', 1.0, 'L20', 1.0, 'L21'], tr: 'blinds', td: 1.0 },
  { sc: MG, pre: 1.3, items: ['L22', 1.0, 'L23', 1.0, 'L24', 1.5, 'L25', 1.0, 'L26'], tr: 'dither', td: 1.0 },
  { sc: MH, pre: 1.3, items: ['L27', 0.6, 'H4', 1.0, 'L28', 1.0, 'L30', 1.0, 'L29', 0.6, 'H5', 1.0, 'L29x', 0.6, 'H7', 0.8, 'L29y'], tr: 'dither', td: 1.0 },
  { sc: MI, pre: 1.2, items: ['L32', 0.6, 'H6', 1.0, 'L33', 1.0, 'L31'], tr: 'dither', td: 1.0 },
  { sc: MJ, pre: 1.3, items: ['L34', 1.0, 'L35', 0.8, 'K1', 0.6, 'K2', 0.6, 'K3', 1.0, 'L35x'], tr: 'blinds', td: 1.0 },
  { sc: MK, pre: 1.2, items: ['L36', 1.0, 'L37', 1.0, 'L38', 1.0, 'L39', 1.5, 'L40', 1.2, 'L41', 1.0, 'L42'], tr: 'dither', td: 1.2 },
  { sc: MM, pre: 1.4, items: ['L43', 0.8, 'M1', 1.2, 'L44', 1.0, 'L45', 1.5, 'L46'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → drilling the holes, the steak → the watchers' records, mid-hook T2 "隙なし" → 8:41 he dozes → S2 loops into S1 (cut before the raid)
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: MF, pre: 0.1, items: ['L20', 0.2, 'L21'], tr: 'dither', td: 0.3 },
  { sc: MJ, pre: 0.1, items: ['L35', 0.2, 'T2', 0.2, 'K1', 0.2, 'K2', 0.2, 'K3'], tr: 'dither', td: 0.3 },
  { sc: MK, pre: 0.1, items: ['L39'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
MZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); for (let k = 0; k < 7; k++) ev(at(S, 'C0', 2) + k * 0.25, 'tick'); if (S.t1 < 1e8) { ev(S.t1 + 0.3, 'heart'); ev(S.t1 + 0.9, 'breath'); } if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'whoosh'); ev(at(S, 'C2', 3), 'toll'); } };
MA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 4; k++) ev(at(S, 'L1', 2) + k * 0.4, 'step'); ev(at(S, 'L2', 3) - 0.2, 'stamp'); ev(at(S, 'L3', 1), 'door'); ev(at(S, 'L4', 2), 'siren'); ev(at(S, 'L5', 0), 'tick'); ev(at(S, 'L5', 1), 'tick'); ev(at(S, 'L5', 6) - 0.2, 'stamp'); };
MB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L6', 3), 'door'); ev(at(S, 'L6', 5), 'gun'); ev(at(S, 'L6', 5) + 0.5, 'gun'); ev(at(S, 'L7', 1), 'gun'); ev(at(S, 'L7', 1) + 0.3, 'thud'); ev(at(S, 'L8', 1), 'whoosh'); for (let k = 0; k < 4; k++) ev(at(S, 'L8', 2) + k * 0.25, 'step'); };
MC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L9', 0), 'step'); ev(at(S, 'L9', 4), 'gun'); ev(at(S, 'L9', 4) + 0.3, 'thud'); ev(at(S, 'L10', 0), 'siren'); ev(at(S, 'L10', 2) - 0.6, 'gun'); ev(at(S, 'L10', 2) - 0.3, 'thud'); ev(at(S, 'L10', 6), 'sting'); ev(at(S, 'L11', 1), 'creak'); ev(at(S, 'L11', 4), 'clang'); };
MD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L12', 2), 'heart'); for (let k = 0; k < 4; k++) ev(at(S, 'L12', 4) + 0.4 + k * 0.35, 'step'); ev(at(S, 'L14', 1), 'slam'); ev(at(S, 'L14', 6) - 0.2, 'gun'); ev(at(S, 'L15', 1), 'heart'); ev(at(S, 'L15', 3), 'sting'); };
ME.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L16', 1) - 0.2, 'gun'); ev(at(S, 'L16', 1), 'thud'); ev(at(S, 'L16', 5), 'breath'); ev(at(S, 'L17', 1), 'shine'); ev(at(S, 'L17', 6), 'sting'); ev(at(S, 'L18', 3), 'breath'); ev(at(S, 'L18', 6), 'heart'); };
MF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L19', 0), 'type'); ev(at(S, 'L19', 4), 'siren'); ev(at(S, 'L20', 2), 'dig'); ev(at(S, 'L20', 3), 'dig'); ev(at(S, 'L20', 4), 'drip'); for (let k = 0; k < 6; k++) ev(at(S, 'L21', 0) + k * 0.4, 'snap'); ev(at(S, 'L21', 7), 'sting'); };
MG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L22', 2) - 0.2, 'stamp'); ev(at(S, 'L23', 0), 'wind', 2); ev(at(S, 'L23', 4), 'sting'); ev(at(S, 'L24', 3) - 0.1, 'stamp'); ev(at(S, 'L25', 0) - 1.0, 'heart'); ev(at(S, 'L25', 2), 'gavel'); ev(at(S, 'L26', 6), 'stamp'); };
MH.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L27', 1), 'crackle'); ev(at(S, 'L28', 1), 'whoosh'); ev(at(S, 'L28', 9), 'type'); ev(at(S, 'L29', 3), 'close'); ev(at(S, 'L29', 5), 'sparkle'); ev(at(S, 'L29x', 2), 'breath'); for (let k = 0; k < 4; k++) ev(at(S, 'L29y', 2) + k * 0.35, 'step'); };
MI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L32', 2), 'clang'); ev(at(S, 'L33', 3), 'sting'); for (let k = 0; k < 4; k++) ev(at(S, 'L33', 4) + k * 0.3, 'slam'); ev(at(S, 'L33', 7), 'shine'); ev(at(S, 'L31', 0), 'door'); for (let k = 0; k < 4; k++) ev(at(S, 'L31', 7) + k * 0.4, 'step'); };
MJ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L34', 0), 'toll'); for (let k = 0; k < 8; k++) ev(at(S, 'L35', 0) + k * 1.0, 'tick'); ev(at(S, 'T2', 0), 'heart'); ev(at(S, 'K1', 0), 'type'); ev(at(S, 'K2', 0), 'type'); ev(at(S, 'K3', 0), 'type'); ev(at(S, 'L35x', 0), 'heart'); };
MK.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L36', 2), 'whoosh'); ev(at(S, 'L37', 5), 'sting'); ev(at(S, 'L38', 5), 'crackle'); for (let k = 0; k < 4; k++) ev(at(S, 'L38', 9) + k * 0.4, 'step'); for (let k = 0; k < 6; k++) ev(at(S, 'L39', 0) + k * 1.0, 'tick'); ev(S.tS, 'heart'); ev(S.tS + 0.8, 'heart'); ev(at(S, 'L41', 0), 'whoosh'); const tg = at(S, 'L41', 3); for (let i = 0; i < 8; i++) ev(tg + 0.2 + i * 0.12, 'gun'); ev(at(S, 'L42', 3), 'thud'); };
MM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L43', 0), 'heart'); ev(at(S, 'L43', 2), 'toll'); ev(at(S, 'L44', 0), 'toll'); ev(at(S, 'L45', 0), 'sparkle'); ev(at(S, 'L46', 3), 'shine'); ev(0.3, 'wind', 3); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'gun'); ev(0.4, 'heart'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'heart'); ev(1.6, 'tick'); ev(2.6, 'tick'); };
MM.bgmTrack = (S, tr) => { tr.fin = 3; };
MM.ending = true;
[MZ, MA, MB, MC, MD, ME, MF, MG, MH, MI, MJ, MK, MM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { rifle(c, 136 + Math.sin(t) * 4, 214, -0.05, 1.2); }
