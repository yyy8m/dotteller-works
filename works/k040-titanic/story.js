/* ================= 記録 #040 タイタニック号沈没事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { phillips: { name: 'フィリップス（無線）', bg: BG_RADIO }, fleet: { name: 'フリート（見張り）', bg: BG_NIGHT }, moody: { name: 'ムーディ（船橋）', bg: BG_NAVY }, andrews: { name: 'アンドリューズ（技師）', bg: ['#14141c', '#34343c'] }, lightoller: { name: 'ライトラー（二等航海士）', bg: BG_NAVY }, smith: { name: 'スミス船長', bg: BG_NAVY } };
const HOOK = ['タイタニック号沈没事故', '氷山の警告は、7件届いていた'];
const PLAN_FULL = [
  { sc: NZ, pre: 0.8, items: ['C0', 1.2, 'C1', 1.4, 'C2'], tr: 'fromBlack', td: 0.6 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2', 1.0, 'L3', 1.0, 'L4'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.3, items: ['L5', 1.0, 'L6', 1.0, 'L7', 1.0, 'L8', 0.6, 'P1', 1.0, 'L9'], tr: 'blinds', td: 1.0 },
  { sc: NC, pre: 1.3, items: ['L10', 1.0, 'L11', 1.0, 'L12', 1.2, 'L13', 0.4, 'F1', 0.3, 'M1', 0.8, 'L14', 0.8, 'L15'], tr: 'dither', td: 1.0 },
  { sc: ND, pre: 1.3, items: ['L16', 1.0, 'L17', 1.0, 'L18', 1.4, 'AN1', 1.4, 'L19'], tr: 'dither', td: 1.2 }, // midpoint turn: the pause before "doomed to sink"
  { sc: NE, pre: 1.3, items: ['L20', 1.0, 'L21', 1.0, 'L22', 1.0, 'L23', 1.0, 'L24'], tr: 'blinds', td: 1.0 },
  { sc: NF, pre: 1.3, items: ['L25', 0.6, 'LT1', 0.6, 'SM1', 1.0, 'L26', 1.0, 'L27', 1.0, 'L28', 1.0, 'L29', 1.0, 'L30'], tr: 'dither', td: 1.0 },
  { sc: NG, pre: 1.3, items: ['L31', 1.0, 'L32', 1.0, 'L33', 1.0, 'L34', 0.6, 'SM2'], tr: 'dither', td: 1.2 },
  { sc: NH, pre: 1.6, items: ['L35', 1.2, 'L36', 2.0, 'L37', 2.4, 'L38'], tr: 'fromBlack', td: 1.2 }, // the pause before the truth
  { sc: NI, pre: 1.6, items: ['L39', 1.2, 'L40', 1.0, 'L41'], tr: 'dither', td: 1.2 },
  { sc: NJ, pre: 1.3, items: ['L42', 1.0, 'L43', 1.0, 'L44', 1.2, 'L45'], tr: 'dither', td: 1.2 },
  { sc: NK, pre: 1.3, items: ['L46', 1.0, 'L47', 1.0, 'L48', 1.0, 'L49', 1.0, 'L50', 1.6, 'L51'], tr: 'iris', td: 1.4 },
];
const SST = { name: '7番ボート', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { shipSide(c, t, { k: sg(t, 0, S.dur), n: 5 }); if (after(S, t, 'T2', 2)) plate(c, 40, 196, '28人', '#f8c8c8'); else plate(c, 40, 196, '定員65人', '#f8e8b0'); return { z: 1.04, fx: 200, fy: 110 }; } };
SST.wideDY = 30;
// Short: S1 the bell → the scrape → "doomed to sink" → mid-hook T2 the half-empty boat → the rockets seen from the Californian → S2 "its operator was asleep" loops into S1
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['L15'], tr: 'dither', td: 0.3 },
  { sc: ND, pre: 0.1, items: ['AN1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L30'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
// TikTok (60-75 s): the short plus the phone call and the flooding
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: NC, pre: 0.1, items: ['F1', 0.2, 'M1', 0.3, 'L15'], tr: 'dither', td: 0.3 },
  { sc: ND, pre: 0.1, items: ['L17', 0.3, 'AN1'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L29', 0.2, 'L30'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); if (S.t1 < 1e8) { ev(S.t1 + 0.4, 'heart'); ev(at(S, 'C1', 2), 'sting'); } if (S.t2 < 1e8) { ev(S.t2 + 0.3, 'toll'); } };
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 2), 'whoosh'); ev(at(S, 'L2', 0) + 0.4, 'tick'); ev(at(S, 'L3', 2), 'drip'); ev(at(S, 'L4', 4), 'stamp'); };
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L5', 0), 'type', 6); ev(at(S, 'L6', 2), 'whoosh'); ev(at(S, 'L7', 0), 'type', 4); ev(at(S, 'L8', 0), 'wind', 2); ev(at(S, 'P1', 0) - 0.2, 'slam'); ev(at(S, 'L9', 2), 'tick'); ev(at(S, 'L9', 4), 'tick'); };
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 0), 'wind', 3); ev(at(S, 'L13', 2) - 0.2, 'heart'); ev(at(S, 'L13', 4), 'clang'); ev(at(S, 'L13', 4) + 0.5, 'clang'); ev(at(S, 'L13', 4) + 1.0, 'clang'); ev(at(S, 'F1', 0) - 0.2, 'sting'); ev(at(S, 'L14', 1), 'creak'); ev(at(S, 'L14', 3), 'clang'); ev(at(S, 'L15', 3), 'crackle', 3); ev(at(S, 'L15', 4), 'thud'); };
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L16', 0), 'thump'); ev(at(S, 'L17', 0), 'splash'); ev(at(S, 'L17', 1), 'rain', 3); ev(at(S, 'L18', 0), 'step', 6); ev(at(S, 'AN1', 0) - 0.3, 'toll'); ev(at(S, 'L19', 2), 'drip'); ev(at(S, 'L19', 4), 'tick'); };
ND.bgmTrack = (S, tr) => { tr.mute = [at(S, 'AN1', 0) - 1.4, at(S, 'AN1', 0) + 0.3]; };
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 0), 'siren'); ev(at(S, 'L21', 0), 'door'); ev(at(S, 'L22', 1), 'tick'); ev(at(S, 'L23', 0), 'type'); ev(at(S, 'L24', 2), 'hit'); };
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 1), 'creak'); ev(at(S, 'L26', 3), 'splash'); ev(at(S, 'L27', 0), 'wind', 2); ev(at(S, 'L28', 0), 'type', 6); ev(at(S, 'L29', 0), 'tick'); ev(at(S, 'L30', 0), 'whoosh'); ev(at(S, 'L30', 0) + 1, 'whoosh'); ev(at(S, 'L30', 2), 'sting'); };
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L31', 2), 'clang'); ev(at(S, 'L34', 1), 'creak'); ev(at(S, 'L34', 2), 'splash'); ev(at(S, 'SM2', 0) - 0.3, 'toll'); };
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L35', 0), 'creak'); ev(at(S, 'L36', 0), 'thunder'); ev(at(S, 'L36', 1), 'snap'); ev(at(S, 'L37', 0), 'crackle', 3); ev(at(S, 'L37', 0) + 0.2, 'heart'); ev(at(S, 'L38', 1), 'toll'); };
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L39', 0), 'wind', 4); ev(at(S, 'L41', 1), 'splash'); };
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L42', 0), 'whoosh'); ev(at(S, 'L43', 0), 'wind', 3); ev(at(S, 'L44', 0), 'shine'); ev(at(S, 'L45', 0) + 0.3, 'tick'); ev(at(S, 'L45', 1), 'tick'); };
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L46', 0), 'type'); ev(at(S, 'L47', 1), 'stamp'); ev(at(S, 'L47', 2), 'stamp'); ev(at(S, 'L47', 3), 'stamp'); ev(at(S, 'L48', 0), 'gavel'); ev(at(S, 'L49', 0), 'drip'); ev(at(S, 'L51', 0), 'wind', 4); ev(S.tEnd, 'end'); };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'wind', 2); ev(at(S, 'S1', 3), 'clang'); ev(at(S, 'S1', 4), 'sting'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'creak'); ev(at(S, 'T2', 2) - 0.2, 'sting'); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.4, 'whoosh'); ev(1.6, 'whoosh'); ev(at(S, 'S2', 2), 'heart'); };
function TITLE_DECO(c, t) { liner(c, 160 + Math.sin(t) * 4, 214, 0.32, {}); }
limitSE([NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, SS1, SST, SS2], { heart: [NZ, NC, NH, SS2], sting: [NZ, NC, NF, SS1, SST] });
