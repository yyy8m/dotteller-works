/* ================= 記録 #029 ヘンリー・リー・ルーカス: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { lucas: { name: 'ヘンリー・リー・ルーカス', bg: ['#14141c', '#3c3c44'] }, ranger: { name: '元テキサス・レンジャー', bg: ['#3c2c1c', '#8c6c44'] } };
const HOOK = ['ヘンリー・リー・ルーカス', '告白で、213件が「解決」した'];
const PLAN_FULL = [
  { sc: HLZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.3, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HLA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.1, 'L4', 1.0, 'L5', 1.2, 'L6'], tr: 'dither', td: 1.0 },
  { sc: HLB, pre: 1.2, items: ['L7', 1.0, 'L8', 1.0, 'L9', 1.4, 'L10', 1.0, 'L11', 0.8, 'U1', 1.2, 'L12'], tr: 'blinds', td: 1.0 },
  { sc: HLC, pre: 1.2, items: ['L13', 1.0, 'L14', 1.0, 'L15', 1.0, 'L16'], tr: 'dither', td: 1.0 },
  { sc: HLD, pre: 1.2, items: ['L17', 1.0, 'L18', 1.0, 'L19', 1.2, 'L20'], tr: 'dither', td: 1.0 },
  { sc: HLE, pre: 1.2, items: ['L21', 1.4, 'L22'], tr: 'blinds', td: 1.0 },
  { sc: HLF, pre: 1.4, items: ['L23', 1.0, 'L24', 1.0, 'L25', 1.2, 'L26', 1.0, 'L27', 1.2, 'L28'], tr: 'dither', td: 0.4 },
  { sc: HLH0, pre: 0, items: [], tr: 'dither', td: 0.3 },
  { sc: HLG, pre: 1.2, items: ['L29', 1.0, 'L30', 1.2, 'L31', 1.0, 'L32', 1.0, 'L33', 1.4, 'L34'], tr: 'dither', td: 1.0 },
  { sc: HLI, pre: 1.3, items: ['L35', 1.0, 'L36', 1.2, 'L37', 1.0, 'L38', 1.4, 'L39'], tr: 'dither', td: 1.0 },
  { sc: HLM, pre: 1.3, items: ['L40', 1.0, 'L41', 0.8, 'U2', 1.2, 'L42', 0.8, 'R1', 1.2, 'L43', 1.0, 'L44', 1.0, 'L44x', 1.5, 'L45'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → the perks, the files → mid-hook T2 (17,700 km a month) → the records say he wasn't there → S2 loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: HLF, pre: 0.1, items: ['L24', 0.1, 'L25', 0.1, 'L26', 0.1, 'L27'], tr: 'dither', td: 0.3 },
  { sc: HLG, pre: 0.1, items: ['T2', 0.1, 'L32'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
HLZ.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(1.0, 'tick'); ev(1.6, 'tick'); if (S.tCnt < 1e8) for (let k = 0; k < 3; k++) ev(at(S, 'C1', k) - 0.1, 'stamp'); if (S.tSolved < 1e8) { for (let k = 0; k < 8; k++) ev(S.tSolved + 0.3 + k * 0.3, 'snap'); ev(at(S, 'C2', 3) - 0.2, 'sting'); ev(at(S, 'C2', 3) + 0.6, 'toll'); } };
HLA.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind'); ev(at(S, 'L2', 1), 'hit'); ev(at(S, 'L3', 2), 'stamp'); ev(at(S, 'L4', 0), 'wind', 3); for (let k = 0; k < 6; k++) ev(at(S, 'L5', 0) + k * 0.5, 'step'); ev(at(S, 'L6', 2), 'stamp'); };
HLB.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L7', 0), 'slam'); ev(at(S, 'L8', 0), 'wind'); ev(at(S, 'L9', 2), 'heart'); ev(at(S, 'L10', 1), 'sting'); ev(at(S, 'L10', 2), 'stab'); ev(at(S, 'L12', 3), 'creak'); };
HLC.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L13', 0), 'slam'); ev(at(S, 'L14', 0), 'wind'); for (let k = 0; k < 6; k++) ev(at(S, 'L16', 0) + k * 0.4, 'hit'); };
HLD.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.4, 'whoosh'); ev(at(S, 'L18', 3), 'stamp'); for (let k = 0; k < 5; k++) ev(at(S, 'L20', 1) + k * 0.5, 'step'); };
HLE.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'siren', 2.4); ev(at(S, 'L22', 0), 'type'); };
HLF.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L23', 0), 'heart'); for (let k = 0; k < 10; k++) ev(at(S, 'L25', 0) + k * 0.25, 'snap'); for (let k = 0; k < 4; k++) ev(at(S, 'L26', k + 1) - 0.2, 'shine'); ev(at(S, 'L27', 3), 'type'); ev(at(S, 'L28', 1), 'sting'); };
HLH0.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.2, 'sting'); ev(1.4, 'heart'); ev(2.4, 'heart'); };
HLG.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(at(S, 'L29', 3), 'stamp'); ev(at(S, 'L29', 4), 'stamp'); ev(at(S, 'L30', 3), 'type'); ev(at(S, 'T2', 0), 'whoosh'); for (let k = 0; k < 6; k++) ev(at(S, 'L32', 0) + k * 0.5, 'stamp'); ev(at(S, 'L33', 0), 'type'); ev(at(S, 'L34', 1), 'stamp'); };
HLI.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L36', 0), 'type'); ev(at(S, 'L37', 3), 'stamp'); ev(at(S, 'L38', 2), 'stamp'); ev(at(S, 'L39', 1), 'shine'); };
HLM.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.3, 'wind', 3); ev(at(S, 'L40', 3), 'toll'); ev(at(S, 'L43', 0), 'type'); ev(at(S, 'L45', 5), 'heart'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; ev(0.1, 'sting'); ev(at(S, 'S1', 2), 'shine'); };
SS2.sfx = (S, ev0) => { const ev = (t, ...a) => { if (t < 1e8) ev0(t, ...a); }; for (let k = 0; k < 8; k++) ev(0.2 + k * 0.3, 'snap'); };
HLM.bgmTrack = (S, tr) => { tr.fin = 3; };
HLM.ending = true;
[HLZ, HLA, HLB, HLC, HLD, HLE, HLF, HLH0, HLG, HLI, HLM, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { socks(c, 262, 220, 0.5); }
