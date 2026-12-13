/* ================= 記録 #035 あさま山荘事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { sakaguchi: { name: '坂口弘', bg: ['#1c1c24', '#3c3c44'] }, hitojichi: { name: '人質', bg: ['#2c242c', '#4c3c48'] }, haha: { name: '吉野の母', bg: ['#1c2428', '#3c4448'] } };
const HOOK = ['あさま山荘事件', '人質と、218時間の籠城'];
const PLAN_FULL = [
  { sc: AZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: AA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.4, 'L4', 1.0, 'L5'], tr: 'dither', td: 1.0 },
  { sc: AB, pre: 1.2, items: ['L6', 1.0, 'L7', 1.0, 'L8', 0.8, 'SK1', 0.8, 'L9'], tr: 'blinds', td: 1.0 },
  { sc: AC, pre: 1.2, items: ['L10', 0.6, 'SK2', 1.0, 'L11', 1.0, 'L12', 1.0, 'L13'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 1.2, items: ['L13b', 1.0, 'L14', 0.6, 'HH1', 1.2, 'L15'], tr: 'dither', td: 1.0 },
  { sc: AE, pre: 1.2, items: ['L16', 1.0, 'L17', 1.2, 'L18', 1.0, 'L19', 0.8, 'L19b'], tr: 'blinds', td: 1.0 },
  { sc: AF, pre: 1.2, items: ['L20', 1.0, 'L21', 1.0, 'L22', 1.0, 'L23'], tr: 'dither', td: 1.0 },
  { sc: AG, pre: 1.4, items: ['L24', 0.8, 'HJ1', 1.0, 'SK3', 1.4, 'L25', 1.2, 'L26'], tr: 'dither', td: 1.2 },
  { sc: AH, pre: 1.3, items: ['L27', 1.0, 'L28', 1.0, 'L29'], tr: 'blinds', td: 1.0 },
  { sc: AI, pre: 1.2, items: ['L30', 1.0, 'L31', 1.0, 'L32', 0.6, 'HJ2', 1.2, 'L33'], tr: 'dither', td: 1.0 },
  { sc: AJ, pre: 1.2, items: ['L34', 1.2, 'L35', 1.8, 'L36', 1.2, 'L37'], tr: 'dither', td: 1.2 },
  { sc: AK, pre: 1.3, items: ['L38', 1.2, 'L39', 1.4, 'L40', 1.0, 'L41', 1.0, 'L42'], tr: 'dither', td: 1.2 },
  { sc: AL, pre: 1.4, items: ['L43', 1.0, 'L44', 1.4, 'L45'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 → no demands → the sleepless nights, the lemons → mid-hook T2 "why throw your life away?" → her question and his answer → S2 (the iron ball appears) loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: AC, pre: 0.1, items: ['L11'], tr: 'dither', td: 0.3 },
  { sc: AF, pre: 0.1, items: ['L22', 0.2, 'L23'], tr: 'dither', td: 0.3 },
  { sc: AG, pre: 0.1, items: ['T2', 0.2, 'HJ1', 0.2, 'SK3', 0.3, 'L25'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
AZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); if (S.t1 < 1e8) { ev(S.t1 + 0.6, 'creak'); ev(at(S, 'C1', 3), 'slam'); ev(at(S, 'C1', 3) + 0.2, 'thud'); } if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'crackle'); ev(at(S, 'C2', 3), 'toll'); } };
AA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 2), 'gun'); ev(at(S, 'L1', 3), 'siren'); ev(at(S, 'L2', 3) - 0.2, 'stamp'); ev(at(S, 'L3', 1), 'heart'); ev(at(S, 'L3', 3) - 0.2, 'stamp'); ev(at(S, 'L4', 0), 'wind', 3); for (let k = 0; k < 6; k++) ev(at(S, 'L4', 1) + k * 0.4, 'step'); ev(at(S, 'L5', 3) - 0.2, 'sting'); };
AB.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 5; k++) ev(at(S, 'L6', 0) + k * 0.4, 'step'); ev(at(S, 'L6', 3), 'door'); ev(at(S, 'L7', 2) - 0.2, 'gun'); ev(at(S, 'L7', 2) + 0.3, 'gun'); ev(at(S, 'L8', 0), 'gun'); for (let k = 0; k < 5; k++) ev(at(S, 'L8', 0) + 0.5 + k * 0.3, 'step'); ev(at(S, 'L8', 3), 'door'); ev(at(S, 'SK1', 0), 'heart'); ev(at(S, 'L9', 0), 'slam'); ev(at(S, 'L9', 3), 'sting'); };
AC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 0), 'wind', 2); ev(at(S, 'SK2', 0), 'heart'); ev(at(S, 'L11', 1), 'type'); ev(at(S, 'L11', 3), 'gun'); ev(at(S, 'L11', 3) + 0.5, 'gun'); ev(at(S, 'L12', 2), 'thump'); ev(at(S, 'L13', 0), 'stamp'); ev(at(S, 'L13', 1) - 0.2, 'sting'); };
AD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L13b', 0), 'crackle'); ev(at(S, 'L14', 0), 'crackle'); ev(at(S, 'L14', 3) - 0.2, 'gun'); ev(at(S, 'HH1', 0), 'heart'); ev(at(S, 'L15', 0), 'gun'); ev(at(S, 'L15', 1), 'clang'); ev(at(S, 'L15', 2), 'sting'); };
AE.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 6; k++) ev(at(S, 'L16', 1) + k * 0.4, 'step'); ev(at(S, 'L17', 0) + 0.6, 'gun'); ev(at(S, 'L17', 0) + 0.8, 'thud'); ev(at(S, 'L17', 4), 'toll'); ev(at(S, 'L18', 0) + 0.8, 'gun'); ev(at(S, 'L18', 0) + 1.1, 'gun'); ev(at(S, 'L18', 2), 'heart'); ev(at(S, 'L19', 0), 'close'); ev(at(S, 'L19', 2), 'shine'); ev(at(S, 'L19b', 1), 'gun'); ev(at(S, 'L19b', 1) + 0.1, 'clang'); };
AF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 0), 'wind', 3); ev(at(S, 'L20', 2), 'snap'); ev(at(S, 'L21', 1), 'sparkle'); ev(at(S, 'L22', 0), 'whoosh'); ev(at(S, 'L22', 1), 'splash'); ev(at(S, 'L22', 3), 'gun'); ev(at(S, 'L22', 3) + 0.4, 'gun'); for (let k = 0; k < 3; k++) ev(at(S, 'L22', 4) + k * 0.5, 'drop'); ev(at(S, 'L23', 0), 'whoosh'); ev(at(S, 'L23', 2), 'drip'); ev(at(S, 'L23', 3), 'breath'); };
AG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'heart'); ev(at(S, 'T2', 0), 'heart'); ev(at(S, 'HJ1', 0), 'breath'); ev(at(S, 'SK3', 0), 'heart'); ev(at(S, 'L25', 0), 'breath'); ev(at(S, 'L26', 0), 'crackle'); ev(at(S, 'L26', 3), 'toll'); };
AH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L27', 1), 'tick'); ev(at(S, 'L27', 2), 'crackle'); ev(at(S, 'L27', 3), 'siren'); for (let k = 0; k < 4; k++) ev(at(S, 'L27', 3) + 0.4 + k * 0.3, 'step'); ev(at(S, 'L28', 0), 'creak'); ev(at(S, 'L28', 2), 'clang'); ev(at(S, 'L29', 0) + 0.4, 'slam'); ev(at(S, 'L29', 0) + 0.6, 'thud'); ev(at(S, 'L29', 1), 'slam'); ev(at(S, 'L29', 2), 'splash'); };
AI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L30', 0), 'gun'); ev(at(S, 'L30', 0) + 0.3, 'gun'); ev(at(S, 'L30', 2) - 0.2, 'gun'); ev(at(S, 'L30', 2), 'thud'); ev(at(S, 'L30', 3), 'toll'); ev(at(S, 'L31', 1) - 0.2, 'gun'); ev(at(S, 'L31', 1), 'thud'); ev(at(S, 'L31', 3), 'toll'); ev(at(S, 'L32', 0), 'crackle'); ev(at(S, 'HJ2', 0), 'heart'); ev(at(S, 'L33', 0), 'whoosh'); ev(at(S, 'L33', 1), 'snap'); ev(at(S, 'L33', 2), 'wind', 2); };
AJ.sfx = (S, ev0) => { const ev = EVW(ev0); for (let k = 0; k < 4; k++) ev(at(S, 'L34', 1) + k * 0.6, 'thump'); ev(at(S, 'L35', 0) - 0.4, 'heart'); ev(at(S, 'L35', 1), 'slam'); ev(at(S, 'L36', 0) - 0.5, 'heart'); for (let k = 0; k < 6; k++) ev(at(S, 'L36', 1) + k * 0.2, 'step'); ev(at(S, 'L36', 2), 'stamp'); ev(at(S, 'L37', 0), 'sparkle'); ev(at(S, 'L37', 2), 'toll'); };
AK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 0), 'crackle'); for (let k = 0; k < 6; k++) ev(at(S, 'L38', 2) + k * 0.5, 'step'); ev(at(S, 'L39', 0), 'type'); ev(at(S, 'L39', 1), 'toll'); ev(at(S, 'L40', 1), 'gavel'); ev(at(S, 'L40', 2), 'gavel'); ev(at(S, 'L41', 2), 'whoosh'); ev(at(S, 'L41', 3) - 0.2, 'stamp'); ev(at(S, 'L42', 0), 'stamp'); ev(at(S, 'L42', 2), 'sting'); };
AL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(at(S, 'L43', 0) + 0.8, 'tick'); ev(at(S, 'L43', 2), 'tick'); ev(at(S, 'L44', 0), 'toll'); ev(at(S, 'L45', 2), 'sparkle'); ev(at(S, 'L45', 4), 'shine'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'gun'); ev(0.4, 'heart'); ev(0.6, 'wind', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'creak'); ev(1.6, 'heart'); ev(3.0, 'clang'); };
AL.bgmTrack = (S, tr) => { tr.fin = 3; };
AL.ending = true;
[AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, SS1, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { for (let i = 0; i < 24; i++) { const x = (i * 53 + t * 9) % 320, y = (i * 37 + t * 22) % 240; c.fillStyle = "#e8eef4"; c.fillRect(Math.round(x), Math.round(y), 1, 1); } }
/* Muse 連絡45 rule 7: heartbeats and stings only at the turning points and the climax (main); the short keeps its own */
limitSE([AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, SS1, SS2], { heart: [AD, AG, AJ, SS1, SS2], sting: [AA, AD, AK] });
