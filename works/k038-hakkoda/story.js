/* ================= 記録 #038 八甲田雪中行軍遭難事件: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { hase: { name: '長谷川特務曹長', bg: ['#141824', '#3c4458'] }, heishi: { name: '兵士', bg: ['#141824', '#4c5468'] }, kannari: { name: '神成大尉', bg: ['#0c0c14', '#2c3044'] }, yamaguchi: { name: '山口少佐', bg: ['#06060c', '#1c2030'] }, obara: { name: '小原伍長（後年）', bg: ['#1c1810', '#4c4434'] } };
const HOOK = ['八甲田山', '210人中199人が死亡'];
const PLAN_FULL = [
  { sc: HZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: HA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: HB, pre: 1.2, items: ['L3', 1.0, 'L4', 1.0, 'L5'], tr: 'blinds', td: 1.0 },
  { sc: HC, pre: 1.2, items: ['L6', 1.0, 'L7', 0.6, 'HA1'], tr: 'dither', td: 1.0 },
  { sc: HD, pre: 1.2, items: ['L8', 1.0, 'L9', 1.0, 'L10', 1.0, 'L11'], tr: 'dither', td: 1.0 },
  { sc: HE, pre: 1.2, items: ['L12', 1.0, 'L13', 0.6, 'SE1', 1.0, 'L14', 1.0, 'L15'], tr: 'dither', td: 1.0 },
  { sc: HF, pre: 1.2, items: ['L16', 1.0, 'L17', 0.5, 'YA2'], tr: 'dither', td: 1.0 },
  { sc: HG, pre: 1.6, items: ['L18', 0.5, 'KA0', 1.0, 'L19', 1.0, 'L20', 0.5, 'KA3', 1.0, 'L21', 1.2, 'L22'], tr: 'blinds', td: 1.2 },
  { sc: HH, pre: 1.2, items: ['L23', 0.5, 'YA0', 1.0, 'L24', 0.4, 'SE2', 0.8, 'L25', 1.5, 'L26'], tr: 'dither', td: 1.0 },
  { sc: HI, pre: 1.2, items: ['L27', 0.6, 'KA1', 1.2, 'L28', 1.0, 'L29'], tr: 'dither', td: 1.2 },
  { sc: HJ, pre: 1.2, items: ['L30', 1.0, 'L31', 1.2, 'L32'], tr: 'dither', td: 1.0 },
  { sc: HK, pre: 1.2, items: ['L33', 0.6, 'YA1', 1.2, 'L34', 1.0, 'L35', 1.0, 'L36', 1.0, 'L37'], tr: 'blinds', td: 1.0 },
  { sc: HL, pre: 1.2, items: ['L38', 1.2, 'L39', 1.0, 'L40', 1.0, 'L41', 1.6, 'L42'], tr: 'dither', td: 1.2 },
  { sc: HM, pre: 1.2, items: ['L43', 1.0, 'L44', 1.0, 'L45', 0.6, 'OB1', 1.0, 'L46'], tr: 'dither', td: 1.0 },
  { sc: HN, pre: 1.2, items: ['L47', 1.0, 'L48', 1.0, 'L49'], tr: 'dither', td: 1.2 },
  { sc: HO, pre: 1.4, items: ['L50', 1.0, 'L51', 1.4, 'L52'], tr: 'iris', td: 1.4 },
];
// Short / TikTok: S1 210 men into the snow → the villagers' offer refused → the storm, the frozen rice → the first night in the pit → lost, the quarter → mid-hook T2 "the rescuers" were trees → "Heaven has forsaken us" → S2 (20 km to a hot spring) loops into S1
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.25 },
  { sc: HD, pre: 0.1, items: ['L9'], tr: 'dither', td: 0.25 },
  { sc: HE, pre: 0.1, items: ['L14', 0.1, 'L15'], tr: 'dither', td: 0.25 },
  { sc: HG, pre: 0.1, items: ['L19'], tr: 'dither', td: 0.25 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.25 },
  { sc: HI, pre: 0.1, items: ['L27', 0.3, 'KA1'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = SHORT ? PLAN_TIKTOK : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
HZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(0.8, 'step', 6); if (S.t1 < 1e8) { ev(S.t1 + 0.2, 'wind', 3); ev(at(S, 'C1', 2), 'heart'); ev(at(S, 'C1', 3), 'sting'); } if (S.t2 < 1e8) { ev(S.t2 + 0.6, 'toll'); ev(at(S, 'C2', 1), 'heart'); } };
HA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 0), 'wind', 2); ev(at(S, 'L1', 2), 'step', 5); ev(at(S, 'L2', 1), 'thunder'); ev(at(S, 'L2', 2), 'thud'); ev(at(S, 'L2', 3), 'step', 4); };
HB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 0), 'stamp'); ev(at(S, 'L3', 1), 'stamp'); ev(at(S, 'L3', 2), 'type'); ev(at(S, 'L4', 0), 'shine'); ev(at(S, 'L4', 1), 'step', 5); ev(at(S, 'L5', 0), 'stamp'); ev(at(S, 'L5', 1), 'thud'); };
HC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 1), 'tick'); ev(at(S, 'L6', 2), 'crackle'); ev(at(S, 'L6', 3), 'toll'); ev(at(S, 'HA1', 0), 'heart'); };
HD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 0), 'toll'); ev(at(S, 'L8', 1), 'step', 8); ev(at(S, 'L9', 1), 'door'); ev(at(S, 'L9', 2), 'stamp'); ev(at(S, 'L9', 3), 'tick'); ev(at(S, 'L10', 1) - 0.2, 'wind', 4); ev(at(S, 'L10', 2), 'sting'); ev(at(S, 'L11', 0), 'breath'); ev(at(S, 'L11', 3), 'stamp'); };
HE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L12', 0), 'wind', 4); ev(at(S, 'L12', 1), 'step', 6); ev(at(S, 'L12', 2), 'thud'); ev(at(S, 'L13', 0), 'step', 3); ev(at(S, 'SE1', 0), 'heart'); ev(at(S, 'L14', 0), 'tick'); ev(at(S, 'L14', 2), 'dig'); ev(at(S, 'L15', 0), 'wind', 3); ev(at(S, 'L15', 3), 'crackle'); };
HF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L16', 0), 'tick'); ev(at(S, 'L16', 1), 'wind', 3); ev(at(S, 'L16', 3), 'step', 8); ev(at(S, 'L17', 1), 'stamp'); ev(at(S, 'L17', 2), 'wind', 4); ev(at(S, 'L17', 3), 'sting'); };
HG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0) - 0.6, 'sting'); ev(at(S, 'L18', 0), 'wind', 5); ev(at(S, 'L18', 2), 'heart'); ev(at(S, 'L19', 0), 'thunder'); ev(at(S, 'L19', 1), 'wind', 4); ev(at(S, 'L20', 0), 'thud'); ev(at(S, 'L20', 2) + 0.4, 'stamp'); ev(at(S, 'L21', 0), 'type'); ev(at(S, 'L21', 2), 'drop'); ev(at(S, 'L22', 0), 'tick'); };
HH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L23', 0), 'wind', 3); ev(at(S, 'L23', 2), 'toll'); ev(at(S, 'L24', 1), 'heart'); ev(at(S, 'SE2', 0), 'sparkle'); ev(at(S, 'L25', 2), 'breath'); ev(at(S, 'L25', 3), 'sting'); ev(at(S, 'L26', 0), 'tick'); ev(at(S, 'L26', 1), 'wind', 3); ev(at(S, 'L26', 2), 'sting'); };
HH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L26', 0) - 1.5, at(S, 'L26', 2) + 0.5]; };
HI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L27', 0), 'wind', 2); ev(at(S, 'KA1', 0), 'heart'); ev(at(S, 'L28', 1), 'step', 5); ev(at(S, 'L29', 1), 'shine'); ev(at(S, 'L29', 2), 'wind', 5); ev(at(S, 'L29', 4), 'toll'); };
HJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L30', 0), 'step', 6); ev(at(S, 'L30', 2), 'heart'); ev(at(S, 'L31', 1), 'type'); ev(at(S, 'L31', 2), 'type'); ev(at(S, 'L31', 3), 'type'); ev(at(S, 'L32', 1), 'toll'); };
HK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L33', 0), 'wind', 2); ev(at(S, 'YA1', 0), 'heart'); ev(at(S, 'L34', 1), 'step', 5); ev(at(S, 'L34', 3), 'door'); ev(at(S, 'L35', 0), 'breath'); ev(at(S, 'L35', 2), 'shine'); ev(at(S, 'L36', 0), 'crackle'); ev(at(S, 'L37', 2), 'drip'); };
HL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 0), 'toll'); ev(at(S, 'L38', 1), 'drop'); ev(at(S, 'L39', 0), 'tick'); ev(at(S, 'L39', 1), 'heart'); ev(at(S, 'L40', 0) + 0.6, 'stamp'); ev(at(S, 'L41', 0) + 0.8, 'stamp'); ev(at(S, 'L41', 1) + 0.6, 'stamp'); ev(at(S, 'L42', 0), 'heart'); ev(at(S, 'L42', 3), 'wind', 3); };
HL.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L42', 0) - 1.8, at(S, 'L42', 0) + 0.4]; };
HM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L43', 0), 'wind', 3); ev(at(S, 'L44', 0), 'stamp'); ev(at(S, 'L44', 2), 'sting'); ev(at(S, 'L45', 0), 'shine'); ev(at(S, 'OB1', 0), 'heart'); ev(at(S, 'L46', 0), 'wind', 4); ev(at(S, 'L46', 1), 'step', 6); };
HN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L47', 0), 'step', 8); ev(at(S, 'L48', 1), 'door'); ev(at(S, 'L48', 2), 'wind', 3); ev(at(S, 'L48', 3), 'shine'); ev(at(S, 'L49', 0), 'drop'); ev(at(S, 'L49', 1), 'toll'); };
HO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L50', 0), 'sparkle'); ev(at(S, 'L50', 2), 'whoosh'); ev(at(S, 'L51', 0), 'toll'); ev(at(S, 'L52', 0), 'wind', 3); ev(at(S, 'L52', 2), 'shine'); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 3); ev(0.6, 'step', 5); ev(2.0, 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'sparkle'); ev(at(S, 'T2', 1), 'sting'); ev(at(S, 'T2', 1) + 0.6, 'wind', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'type'); ev(2.2, 'heart'); ev(4.0, 'wind', 2); };
HO.bgmTrack = (S, tr) => { tr.fin = 3; };
HO.ending = true;
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, HO, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
function TITLE_DECO(c, t) { snowfall(c, t, 50, 3, 10, 16); }
/* Muse 連絡45 rule 7: heartbeats and stings only at the cold open, losing the way, the line of trees and Corporal Goto (main); the short keeps its own */
limitSE([HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, HO, SS1, SST, SS2], { heart: [HZ, HH, HJ, SS2], sting: [HZ, HG, HH, SS1, SST] });
