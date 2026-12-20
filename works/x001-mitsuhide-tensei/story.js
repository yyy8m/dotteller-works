/* ================= 歴史 特別回 光秀転生: story plan (Muse 連絡78 添付1・2) ================= */
const EXPR = {}; // 文蔵の表情（連絡48）
[['O1', 'serious'], ['P4', 'serious'], ['P10', 'surp'], ['A3', 'grin'], ['A8', 'serious'], ['B4', 'serious'], ['C4', 'grin'], ['C7', 'serious'], ['D5', 'grin'], ['E4', 'surp'], ['E7', 'serious'], ['Z8', 'serious'], ['Z9', 'grin']].forEach(([id, e]) => EXPR[id] = [[0, e]]);
const SPEAKERS_EXTRA = {};
const HOOK = ['光秀に転生したら', '天下を取れる成功率21%'];
// the brand card without a line (the script has no 「ドット語り歴史…」 line; the words stay as Muse wrote them)
const S0X = Object.assign({}, S0, { init(S) { S.dur = 4.2; }, draw(c, t, S) { return S0.draw(c, t, Object.assign({}, S, { lines: [{ t0: -9, se: -9, env: [] }] })); } });
// top-right status (連絡78): 選択肢◯/5 + この動画の計算（仮説） / 史実 / 仮説
function HUD(T) {
  if (!TL) return null; const S = TL.scenes[sceneAt(T)]; if (!S) return null; const sc = S.sc;
  if (sc.opt) return [['選択肢' + sc.opt + '/5　' + OPT[sc.opt], '#f8e070'], ['この動画の計算（仮説）', '#f8c8a8']];
  if (sc.hud === 'shi') return [['史実', '#a8d8ff']];
  if (sc.hud === 'kasetsu') return [['この動画の計算（仮説）', '#f8c8a8']];
  return null;
}
const PLAN_FULL = [
  { sc: X0, pre: 0.3, items: ['O1', 0.8, 'O2', 0.6, 'O3'], tr: 'fromBlack', td: 0.25 },     // cut 1–2
  { sc: S0X, pre: 0, items: [], tr: 'white', td: 1.0 },
  { sc: PA, pre: 1.0, items: ['P1'], tr: 'dither', td: 1.0 },
  { sc: CX1, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },                                // cut 3 (movie)
  { sc: PA, pre: 0.4, items: ['P2', 0.8, 'P3'], tr: 'fromBlack', td: 0.25 },
  { sc: PB, pre: 0.8, items: ['P4'], tr: 'blinds', td: 0.8 },
  { sc: PC, pre: 0.8, items: ['P5'], tr: 'dither', td: 1.0 },                                // cut 4
  { sc: PD, pre: 0.8, items: ['P6', 1.0, 'P7'], tr: 'dither', td: 1.0 },                    // cut 5
  { sc: PE, pre: 0.8, items: ['P8'], tr: 'dither', td: 1.0 },
  { sc: PF0, pre: 1.2, items: ['P9', 1.0, 'P10', 1.0, 'P11'], tr: 'iris', td: 1.2 },
  { sc: PG, pre: 0.8, items: ['P12', 0.8, 'P13'], tr: 'dither', td: 1.0 },
  { sc: A0, pre: 1.0, items: ['A1'], tr: 'blinds', td: 0.8 },                                // cut 6
  { sc: AA, pre: 0.6, items: ['A2'], tr: 'dither', td: 0.8 },                                // cut 7
  { sc: AB, pre: 0.6, items: ['A3', 0.6, 'A4'], tr: 'dither', td: 0.8 },
  { sc: AC, pre: 0.8, items: ['A5', 0.8, 'A6', 0.8, 'A7'], tr: 'dither', td: 1.0 },
  { sc: AD, pre: 0.8, items: ['A8', 1.0, 'A9'], tr: 'dither', td: 1.0 },
  { sc: B0, pre: 1.0, items: ['B1'], tr: 'blinds', td: 0.8 },                                // cut 8
  { sc: BA, pre: 0.6, items: ['B2', 0.8, 'B3'], tr: 'dither', td: 0.8 },
  { sc: BB, pre: 0.6, items: ['B4'], tr: 'dither', td: 0.8 },                                // cut 9
  { sc: BC, pre: 0.8, items: ['B5', 0.8, 'B6', 0.8, 'B7', 1.2, 'B8'], tr: 'dither', td: 1.0 },
  { sc: C0, pre: 1.0, items: ['C1'], tr: 'blinds', td: 0.8 },                                // cut 10
  { sc: CA, pre: 0.6, items: ['C2', 0.8, 'C3'], tr: 'dither', td: 0.8 },                    // cut 11
  { sc: CB, pre: 0.6, items: ['C4', 0.8, 'C5'], tr: 'dither', td: 0.8 },
  { sc: CC, pre: 0.8, items: ['C6', 1.0, 'C7'], tr: 'dither', td: 1.0 },
  { sc: D0, pre: 1.0, items: ['D1'], tr: 'blinds', td: 0.8 },                                // cut 12
  { sc: DA0, pre: 0.6, items: ['D2', 0.8, 'D3'], tr: 'dither', td: 0.8 },                   // cut 13
  { sc: DB, pre: 0.6, items: ['D4', 0.8, 'D5'], tr: 'dither', td: 0.8 },
  { sc: DC, pre: 0.8, items: ['D6', 0.8, 'D7', 0.8, 'D8', 0.6, 'D9'], tr: 'dither', td: 1.0 },
  { sc: E0, pre: 1.2, items: ['E1'], tr: 'blinds', td: 0.8 },                                // cut 14
  { sc: EA, pre: 0.6, items: ['E2', 0.8, 'E3'], tr: 'dither', td: 0.8 },                    // cut 15
  { sc: CX2, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },                                // (movie) Yamazaki
  { sc: EB, pre: 1.0, items: ['E4', 1.2, 'E5'], tr: 'fromBlack', td: 0.6 },                 // the pause before the number
  { sc: EC, pre: 1.0, items: ['E6', 1.0, 'E7', 1.2, 'E8', 0.8, 'E9'], tr: 'dither', td: 1.0 },
  { sc: ZA, pre: 1.4, items: ['Z1', 0.6, 'Z2', 0.5, 'Z3', 0.5, 'Z4', 0.5, 'Z5', 0.5, 'Z6', 1.2, 'Z7'], tr: 'iris', td: 1.2 }, // cut 16
  { sc: ZB, pre: 1.0, items: ['Z8', 1.2, 'Z9', 1.0, 'Z10'], tr: 'dither', td: 1.0 },
];
const PLAN_SHORT = [
  { sc: CXS, pre: 0, items: [], tr: 'fromBlack', td: 0.05 },
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: AB, pre: 0.1, items: ['A3', 0.2, 'A4'], tr: 'dither', td: 0.25 },
  { sc: EB, pre: 0.1, items: ['E4'], tr: 'dither', td: 0.25 },
  { sc: ST1, pre: 0.1, items: ['T1'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.2 },
  { sc: PF0, pre: 0.1, items: ['P10'], tr: 'dither', td: 0.25 },
  { sc: AB, pre: 0.1, items: ['A3', 0.2, 'A4'], tr: 'dither', td: 0.25 },
  { sc: EB, pre: 0.1, items: ['E4', 0.3, 'E5'], tr: 'dither', td: 0.25 },
  { sc: ST1, pre: 0.1, items: ['T1'], tr: 'dither', td: 0.25 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const EV = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
const steps = (ev, t0, n, dt = 0.5) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'step'); };
const tick = (ev, t0, n, dt = 0.12) => { for (let k = 0; k < n; k++) ev(t0 + k * dt, 'tick'); };
CX1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'wind', 5); for (let i = 0; i < 5; i++) ev(0.4 + i * 0.6, 'whoosh'); ev(4.2, 'toll'); };
CX2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'wind', 6); ev(2.4, 'heart'); ev(4.6, 'toll'); };
CXS.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.02, 'thud'); ev(0.1, 'crackle', 1.3); };
X0.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'crackle', 6); ev(at(S, 'O1', 5) - 0.1, 'stamp'); ev(at(S, 'O1', 6), 'heart'); for (let i = 0; i < 5; i++) ev(at(S, 'O2', 1) + i * 0.12, 'tick'); for (let i = 1; i <= 3; i++) ev(at(S, 'O3', i) - 0.2, 'thump'); };
PA.sfx = (S, ev0) => { const ev = EV(ev0); if (ln(S, 'P2')) { ev(at(S, 'P2', 2), 'thunder'); ev(at(S, 'P2', 2) + 0.4, 'crackle', 4); ev(at(S, 'P3', 1), 'stamp'); } };
PB.sfx = (S, ev0) => { const ev = EV(ev0); tick(ev, at(S, 'P4', 1) - 0.2, 11, 0.16); ev(at(S, 'P4', 2) + 1.2, 'stamp'); };
PC.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'P5', 0), 16, 0.5); ev(at(S, 'P5', 3), 'sting'); };
PD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'P6', 2), 'whoosh'); ev(at(S, 'P6', 3), 'whoosh'); ev(at(S, 'P6', 4), 'stamp'); ev(at(S, 'P7', 2), 'toll'); steps(ev, at(S, 'P7', 5), 4, 0.35); steps(ev, at(S, 'P7', 7), 4, 0.35); };
PE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'P8', 3), 'thump'); ev(at(S, 'P8', 4), 'stamp'); };
PF0.sfx = (S, ev0) => { const ev = EV(ev0); if (ln(S, 'P9')) ev(at(S, 'P9', 2), 'shine'); ev(at(S, 'P10', 1) - 0.1, 'sting'); ev(at(S, 'P10', 4), 'stamp'); ev(at(S, 'P10', 7), 'heart'); if (ln(S, 'P11')) for (let i = 0; i < 4; i++) ev(at(S, 'P11', 2) + i * 0.9, 'tick'); };
PG.sfx = (S, ev0) => { const ev = EV(ev0); tick(ev, at(S, 'P12', 1), 14, 0.14); ev(at(S, 'P13', 1), 'thump'); };
[A0, C0, D0, E0].forEach(sc => sc.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.06, 'whoosh'); ev(0.4, 'stamp'); });
B0.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.06, 'whoosh'); ev(0.4, 'stamp'); ev(at(S, 'B1', 3), 'thump'); ev(at(S, 'B1', 5), 'tick'); };
AA.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'A2', 4), 8, 0.4); };
AB.sfx = (S, ev0) => { const ev = EV(ev0); tick(ev, at(S, 'A3', 1), 10); ev(at(S, 'A3', 1) + 1.3, 'shine'); if (ln(S, 'A4')) { tick(ev, at(S, 'A4', 1), 6); ev(at(S, 'A4', 1) + 1.0, 'thump'); } };
AC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'A6', 0), 'tick'); ev(at(S, 'A6', 0) + 0.3, 'tick'); ev(at(S, 'A7', 0), 'thump'); };
AD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'A8', 2), 'toll'); ev(at(S, 'A8', 4), 'stamp'); ev(at(S, 'A8', 6), 'heart'); };
BA.sfx = (S, ev0) => { const ev = EV(ev0); tick(ev, at(S, 'B2', 1), 8); tick(ev, at(S, 'B2', 2), 8); ev(at(S, 'B3', 1), 'crackle', 3); };
BB.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'B4', 1) - 0.4, 8, 0.25); ev(at(S, 'B4', 3), 'clang'); ev(at(S, 'B4', 3) + 0.6, 'clang'); ev(at(S, 'B4', 4), 'thump'); };
BC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'B6', 2), 'toll'); ev(at(S, 'B7', 1), 'rain', 3); ev(at(S, 'B8', 0), 'tick'); };
CA.sfx = (S, ev0) => { const ev = EV(ev0); for (let i = 4; i <= 6; i++) ev(at(S, 'C2', i), 'sparkle'); ev(at(S, 'C3', 1), 'tick'); ev(at(S, 'C3', 2), 'tick'); };
CB.sfx = (S, ev0) => { const ev = EV(ev0); tick(ev, at(S, 'C4', 1), 10); ev(at(S, 'C5', 1), 'whoosh'); ev(at(S, 'C5', 2), 'whoosh'); ev(at(S, 'C5', 3), 'shine'); };
CC.sfx = (S, ev0) => { const ev = EV(ev0); steps(ev, at(S, 'C6', 1), 8, 0.3); ev(at(S, 'C7', 2), 'sting'); ev(at(S, 'C7', 3), 'heart'); };
DA0.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'D2', 2), 'whoosh'); steps(ev, at(S, 'D2', 2), 10, 0.35); if (ln(S, 'D3')) ev(at(S, 'D3', 2) + 0.4, 'stamp'); };
DB.sfx = (S, ev0) => { const ev = EV(ev0); for (let i = 0; i < 6; i++) ev(at(S, 'D4', 2) + i * 0.5, 'hit'); tick(ev, at(S, 'D5', 1), 8); tick(ev, at(S, 'D5', 2), 8); };
DC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'D6', 2), 'shine'); ev(at(S, 'D7', 1), 'sting'); for (let i = 5; i <= 7; i++) ev(at(S, 'D8', i), 'thump'); };
EA.sfx = (S, ev0) => { const ev = EV(ev0); for (let i = 0; i < 4; i++) ev(at(S, 'E2', i), 'tick'); ev(at(S, 'E3', 0), 'shine'); };
EB.sfx = (S, ev0) => { const ev = EV(ev0); tick(ev, at(S, 'E4', 1), 14); ev(at(S, 'E4', 1) + 1.6, 'stamp'); if (ln(S, 'E5')) { ev(at(S, 'E5', 2), 'thump'); ev(at(S, 'E5', 3), 'toll'); } };
EC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'E6', 2), 'thump'); ev(at(S, 'E6', 3), 'thump'); ev(at(S, 'E6', 4), 'thump'); ev(at(S, 'E7', 3) + 0.8, 'stamp'); ev(at(S, 'E8', 2), 'shine'); ev(at(S, 'E9', 1), 'heart'); };
ZA.sfx = (S, ev0) => { const ev = EV(ev0); for (let i = 2; i <= 6; i++) { ev(at(S, 'Z' + i, 0), 'tick'); } ev(at(S, 'Z7', 3), 'stamp'); };
ZB.sfx = (S, ev0) => { const ev = EV(ev0); for (let i = 4; i <= 6; i++) ev(at(S, 'Z8', i), 'thump'); ev(at(S, 'Z10', 0), 'end'); };
SS1.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'crackle', 3); ev(at(S, 'S1', 3) - 0.1, 'stamp'); };
ST1.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'T1', 1), 'stamp'); };
SS2.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.1, 'crackle', 2); ev(at(S, 'S2', 1), 'stamp'); };
const ALL = [X0, PA, PB, PC, PD, PE, PF0, PG, A0, AA, AB, AC, AD, B0, BA, BB, BC, C0, CA, CB, CC, D0, DA0, DB, DC, E0, EA, EB, EC, ZA, ZB, SS1, ST1, SS2, CX1, CX2, CXS];
ALL.forEach(sc => { if (!sc.cine) sc.wideDY = 24; });
limitSE(ALL.filter(sc => sc !== CXS), { heart: [X0, AD, CC, EC], sting: [PC, PF0, CC, DC] }, { heart: 'thump', sting: 'toll' });
