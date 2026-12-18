/* ================= 記録 #042 千日デパート火災: scenes =================
   No victims are shown: nobody falls, no bodies. The night is told by the cut-open building, smoke, the 7F plan and the street. */
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };

/* ---- the 3F sales floor after closing: racks of clothes, bedding at the far end, work lamps, a ladder.
   o.dark (main lights off: only work lamps), o.fire 0..1 (flames at the far bedding corner), o.smoke 0..1 (black smoke along the ceiling),
   o.alarm (the red alarm box at the left), o.press (a worker presses it), o.ext (workers run with extinguishers) ---- */
function shopFloor(c, t, o = {}) {
  R(c, 0, 0, W, H, o.dark ? '#141418' : '#5c5c58'); R(c, 0, 30, W, 8, o.dark ? '#0c0c10' : '#3c3c3c');
  if (!o.dark) for (let i = 0; i < 6; i++) R(c, 16 + i * 52, 40, 30, 3, '#f0f0e0');
  R(c, 0, 132, W, 108, o.dark ? '#1c1c20' : '#7c7468'); for (let i = 0; i < 8; i++) L(c, i * 48, 132, i * 48 - 30, 172, o.dark ? '#24242a' : '#8c8478');
  // far wall + bedding
  R(c, 190, 70, 130, 62, o.dark ? '#1c1a20' : '#8c8478'); for (let i = 0; i < 4; i++) { R(c, 200 + i * 28, 104, 24, 22, ['#c8a8b8', '#a8b8c8', '#d8c8a0', '#b8c8a8'][i]); R(c, 200 + i * 28, 104, 24, 4, '#f0ece4'); }
  tag(c, 232, 82, '寝具', '#f4ecd8', '#3c3c44');
  // racks
  for (let i = 0; i < 3; i++) { const x = 20 + i * 60; L(c, x, 92, x + 44, 92, '#a8a8a8', 2); for (let k = 0; k < 6; k++) R(c, x + 2 + k * 7, 93, 6, 26, ['#8c3c4c', '#3c5c8c', '#c8b070', '#5c7c5c', '#e8e0d0', '#6c4c7c'][(k + i) % 6]); L(c, x, 92, x, 132, '#8c8c8c'); L(c, x + 44, 92, x + 44, 132, '#8c8c8c'); }
  // ladder + work lamp
  L(c, 150, 132, 160, 56, '#c8b070', 2); L(c, 162, 132, 172, 56, '#c8b070', 2); for (let k = 0; k < 7; k++) L(c, 151 + k * 1.4, 124 - k * 10, 163 + k * 1.4, 124 - k * 10, '#c8b070');
  if (o.dark) { glow(c, 170, 60, 40, 24, '#f8f0c8', 0.35); E(c, 170, 58, 3, 3, '#f8f8e0'); }
  if (o.alarm) { R(c, 40, 72, 16, 20, '#c82c24'); E(c, 48, 82, 4, 4, o.press && Math.sin(t * 12) > 0 ? '#f8f0a0' : '#f8d8d0'); tag(c, 34, 56, '報知機', '#f4ecd8', '#5c1c14'); }
  if (o.fire) { const k = o.fire; glow(c, 260, 104, 80 * k, 40 * k, FIREC, 0.4 + 0.1 * Math.sin(t * 9)); for (let i = 0; i < 8; i++) { const fx = 204 + i * 14, h = (10 + 26 * k) * (0.6 + 0.4 * hash(i)) + Math.sin(t * 11 + i * 2) * 4; PF(c, [fx - 6, 128, fx, 128 - h, fx + 6, 128], '#f8902c'); PF(c, [fx - 3, 128, fx, 128 - h * 0.55, fx + 3, 128], '#f8e890'); } }
  if (o.smoke) { const k = o.smoke; c.save(); c.globalAlpha = 0.85; VG(c, 0, 30, W, 70 * k, ['#0c0c0e', 'rgba(20,20,24,0.6)', 'rgba(20,20,24,0)']); c.restore(); for (let i = 0; i < 9; i++) { const u = fr(t * 0.15 + i / 9); if (u > k + 0.1) continue; c.save(); c.globalAlpha = 0.7; E(c, 300 - u * 320, 40 + (i % 3) * 8 + 30 * k * u, 20, 8, '#141416'); c.restore(); } }
}

/* ---- the guard room on 1F: a desk, a black telephone, the alarm panel with one lamp lit ---- */
function guardRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#3c4048'); R(c, 0, 30, W, 6, '#2c3038'); R(c, 0, 132, W, 108, '#4c4c48');
  R(c, 200, 50, 90, 60, '#6c7078'); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const on = o.lamp && i === 1 && k === 1; E(c, 214 + i * 20, 64 + k * 16, 4, 4, on && Math.sin(t * 10) > 0 ? '#f8402c' : '#2c2c30'); }
  tag(c, 210, 38, '報知機の盤', '#f4ecd8', '#2c3038');
  R(c, 60, 116, 130, 8, '#6c4c34'); R(c, 66, 124, 6, 30, '#5c3c2c'); R(c, 178, 124, 6, 30, '#5c3c2c'); R(c, 120, 106, 22, 10, '#141414'); E(c, 131, 104, 11, 4, '#1c1c1c');
  person(c, GUARD, 100, 158, { arm: o.call ? 'up' : null, s: 1.2 });
}

/* ---- bells: which rooms hear the alarm ---- */
function bellIcon(c, x, y, on, t) { const sw = on ? Math.sin(t * 20) * 0.3 : 0; c.save(); c.translate(x, y); c.rotate(sw); PF(c, [-6, 4, -5, -3, 0, -6, 5, -3, 6, 4], on ? '#f8d040' : '#5c5c64'); R(c, -1, 4, 2, 2, on ? '#f8d040' : '#5c5c64'); c.restore(); }
function alarmMap(c, t, k) { // the button on 3F reaches only 1F and B1
  bldg(c, t, { fire: { 3: 0.5 }, lit7: true });
  const bx = BX0 + 14, by = flY(3) + 6; E(c, bx, by, 3, 3, '#f82c24');
  if (k > 0) { const ys = [flY(1) + 6, GY + 6], u = Math.min(1, k * 1.5); for (const y of ys) { L(c, bx, by, bx, lerp(by, y, u), '#f8e060'); if (u >= 1) { L(c, bx, y, bx + 30, y, '#f8e060'); bellIcon(c, bx + 40, y, true, t); } } }
  if (k >= 1) { plate(c, 40, 68, '1階 保安室', '#f8e060'); plate(c, 40, 92, '地下 電気室', '#f8e060'); }
  if (k > 1.2) for (const f of [2, 4, 5, 6, 7]) { bellIcon(c, BX1 - 14, flY(f) + 7, false, t); xMark(c, BX1 - 14, flY(f) + 7, 4); }
}

/* ---- NZ: cold open. A Saturday night; fire on 3F; 7F never burned; 96 of 118 died there ---- */
const NZ = {
  name: '7階', ch: '火災', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + (TIKTOK ? 0.6 : 1.4); },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0' && !after(S, t, 'C0', 3)) { facade(c, t, { closed: true }); yearFlash(c, t, 0.4, '1972', 216, 10, '5月13日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '土曜日の夜', '#f8e8b0'); if (after(S, t, 'C0', 2)) plate(c, 40, 68, '大阪ミナミ', '#c8d8f8'); return { z: 1.02 + 0.04 * sg(t, 0, at(S, 'C0', 3)), fx: 160, fy: 100 }; }
    if (b === 'C0') { bldg(c, t, { fire: { 3: sg(t, at(S, 'C0', 3), at(S, 'C0', 4) + 1) }, hl: 3 }); plate(c, 40, 44, '閉店後の3階', '#f8e8b0'); if (after(S, t, 'C0', 4)) plate(c, 40, 68, '出火', '#f8c8c8'); return { z: 1.05, fx: 230, fy: 110 }; }
    if (b === 'C1') { const k = sg(t, at(S, 'C1', 0), at(S, 'C1', 1) + 0.8); bldg(c, t, { fire: { 3: 1, 4: k, 2: k }, void: 'open', hl: after(S, t, 'C1', 2) ? 7 : null }); plate(c, 40, 44, '燃えたのは', '#f8e8b0'); if (after(S, t, 'C1', 1)) plate(c, 40, 68, '2階〜4階', '#f8c8c8'); if (after(S, t, 'C1', 2)) plate(c, 40, 100, '7階には', '#f8e0a0'); if (after(S, t, 'C1', 3)) plate(c, 40, 124, '火は届かず', '#c8f0c8'); return { z: 1.04, fx: 220, fy: 100 }; }
    if (!after(S, t, 'C2', 4)) { bldg(c, t, { fire: { 2: 1, 3: 1, 4: 1 }, void: 'open', up: 1, fill7: 0.8, hl: 7 }); counterBig(c, t, at(S, 'C2', 1), 40, 50, 118, '人', '#f8e8b0'); if (after(S, t, 'C2', 2)) counterBig(c, t, at(S, 'C2', 2), 40, 94, 96, '人', '#f8c8c8'); if (after(S, t, 'C2', 3)) tag(c, 122, 112, '7階で', '#1c1c1c', '#f8e0a0'); return { z: 1.03, fx: 200, fy: 100 }; }
    bldg(c, t, { fire: { 2: 1, 3: 1, 4: 1 }, up: 1, fill7: 1, hl: 7, labels: false }); dim(c, 0.45); plate(c, 40, 44, '7階の人たちに', '#f8e8b0'); if (after(S, t, 'C2', 5)) { plate(c, 40, 68, '何が、', '#f8c8c8'); plate(c, 40, 92, '届かなかったのか', '#f8c8c8'); }
    return { z: 1.06, fx: 240, fy: 60 };
  }
};
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(0.4, 'stamp'); ev(at(S, 'C0', 3), 'crackle'); ev(at(S, 'C0', 4), 'burn', 3); ev(at(S, 'C1', 1), 'whoosh'); ev(at(S, 'C1', 3), 'tick'); ev(at(S, 'C2', 1), 'toll'); ev(at(S, 'C2', 2), 'heart'); ev(at(S, 'C2', 5), 'sting'); };

/* ---- NA: the building, the 7F cabaret open till 11, left out of the night rounds ---- */
const NA = {
  name: '千日デパート', ch: '千日デパート', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L1' && !after(S, t, 'L1', 3)) { facade(c, t, { crowd: 18 }); plate(c, 40, 44, '千日デパート', '#f8e8b0'); if (after(S, t, 'L1', 1)) plate(c, 230, 44, '地上7階', '#c8d8f8'); if (after(S, t, 'L1', 2)) plate(c, 230, 68, '地下1階', '#c8d8f8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L1', 0), at(S, 'L1', 3)), fx: 160, fy: 100 }; }
    if (b === 'L1') { bldg(c, t, { dimF: {}, lit7: true }); for (const f of [2, 3, 4]) tag(c, BX0 + 30, flY(f) + 1, '売り場', '#1c1c1c', '#e8d8a8'); plate(c, 40, 44, '2〜4階 売り場', '#f8e8b0'); if (after(S, t, 'L1', 5)) plate(c, 40, 68, '夜9時 閉店', '#c8d8f8'); return { z: 1.03, fx: 220, fy: 100 }; }
    if (b === 'L2' && !after(S, t, 'L2', 4)) { bldg(c, t, { lit7: true, hl: 7 }); plate(c, 40, 44, '7階だけ', '#f8e0a0'); if (after(S, t, 'L2', 2)) plate(c, 40, 68, '夜11時まで', '#f8e8b0'); return { z: 1.04 + 0.1 * sg(t, at(S, 'L2', 1), at(S, 'L2', 4)), fx: 240, fy: 60 }; }
    if (b === 'L2') { club(c, t, {}); plate(c, 40, 44, 'プレイタウン', '#f8e0a0'); if (after(S, t, 'L2', 6)) plate(c, 40, 68, '生演奏とショー', '#c8d8f8'); return { z: 1.03, fx: 180, fy: 110 }; }
    bldg(c, t, { lit7: true }); plate(c, 40, 44, '閉店後の見回り', '#f8e8b0');
    if (after(S, t, 'L3', 2)) for (let f = 1; f <= 6; f++) { const k = eOut(sg(t, at(S, 'L3', 2) + f * 0.15, at(S, 'L3', 2) + f * 0.15 + 0.2)); if (k > 0) TX(c, '✓', BX1 - 14, flY(f) + 1, '#8ce0a0', 12, null); }
    if (after(S, t, 'L3', 3)) xMark(c, BX1 - 10, flY(7) + 7, 5);
    if (after(S, t, 'L3', 1)) plate(c, 40, 68, '7階は管理の外', '#f8c8c8');
    return { z: 1.03, fx: 220, fy: 100 };
  }
};
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 1), 'tick'); ev(at(S, 'L1', 5), 'close'); ev(at(S, 'L2', 1), 'shine'); ev(at(S, 'L2', 4), 'sparkle'); for (let f = 1; f <= 6; f++) ev(at(S, 'L3', 2) + f * 0.15, 'tick', 1); ev(at(S, 'L3', 3), 'thud'); };

/* ---- NB: the wiring job on a darkened 3F; 22:32 the crackle and the flames 40 m away ---- */
const NB = {
  name: '3階の工事', ch: '出火', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    if (b === 'L4') { const dk = after(S, t, 'L4', 6); shopFloor(c, t, { dark: dk }); person(c, WORKER, 166, 106, { arm: 'up', s: 1.0 }); person(c, WORKER, 120, 158, { f: -1, s: 1.15, flip: true }); person(c, WORKER, 80, 158, { arm: 'fwd', s: 1.15 }); person(c, WORKER, 214, 136, { s: 0.8, flip: true }); person(c, WORKER, 284, 136, { arm: 'up', s: 0.8 }); plate(c, 40, 44, '3階 電気工事', '#f8e8b0'); if (after(S, t, 'L4', 3)) plate(c, 40, 68, '作業員6人', '#c8d8f8'); if (after(S, t, 'L4', 4) && !dk) plate(c, 40, 92, '午後9時半', '#f8e8b0'); if (dk) plate(c, 40, 92, '明かりが落とされる', '#f8c8c8'); return { z: 1.03, fx: 140, fy: 110 }; }
    const fk = sg(t, at(S, 'L5', 4), at(S, 'L5', 5) + 1.2), sk = sg(t, at(S, 'L5', 6), at(S, 'L5', 7) + 1.5);
    shopFloor(c, t, { dark: true, fire: fk, smoke: sk }); person(c, WORKER, 120, 158, { s: 1.15, flip: false, expr: after(S, t, 'L5', 3) ? 'shock' : 'normal' });
    plate(c, 40, 44, '午後10時32分ごろ', '#f8e8b0');
    if (after(S, t, 'L5', 2) && !after(S, t, 'L5', 4)) { const k = eOut(sg(t, at(S, 'L5', 2), at(S, 'L5', 2) + 0.3)); c.save(); c.translate(250, 62); c.rotate(-0.1); c.scale(1 + k * 0.4, 1 + k * 0.4); TX(c, 'パリパリ…', -36, -8, '#f8f0c8', 16, null); c.restore(); }
    if (after(S, t, 'L5', 4)) plate(c, 40, 68, '40m先の寝具売り場', '#f8c8c8');
    return { z: 1.03 + 0.06 * fk, fx: 220, fy: 100 };
  }
};
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L4', 2), 'dig'); ev(at(S, 'L4', 6), 'close'); ev(at(S, 'L5', 0), 'tick'); ev(at(S, 'L5', 2), 'crackle'); ev(at(S, 'L5', 4), 'burn', 4); ev(at(S, 'L5', 6), 'whoosh'); };

/* ---- NC: the alarm only reaches the guard room and the electrical room; too late for extinguishers ---- */
const NC = {
  name: '鳴らない報知機', ch: '報知機', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7']);
    if (b === 'L6' && !after(S, t, 'L6', 3)) { const pr = after(S, t, 'L6', 1); shopFloor(c, t, { dark: true, fire: 0.8, smoke: 0.6, alarm: true, press: pr }); person(c, WORKER, 70, 158, { arm: pr ? 'fwd' : null, s: 1.2, flip: true }); plate(c, 140, 44, '火災報知機', '#f8e8b0'); return { z: 1.06, fx: 80, fy: 100 }; }
    if (b === 'L6') { alarmMap(c, t, sg(t, at(S, 'L6', 3), at(S, 'L6', 5)) + (after(S, t, 'L6', 6) ? 1 : 0)); plate(c, 40, 44, '知らせる先は', '#f8e8b0'); if (after(S, t, 'L6', 6)) plate(c, 40, 124, '全館には鳴らず', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 100 }; }
    const k = sg(t, at(S, 'L7', 0), at(S, 'L7', 2)); shopFloor(c, t, { dark: true, fire: 1, smoke: 0.9 });
    for (let i = 0; i < 3; i++) { const x = lerp(-20 + i * 30, 70 + i * 34, k); person(c, WORKER, x, 158, { f: k < 1 ? Math.floor(t * 8 + i) % 4 : -1, arm: 'fwd', s: 1.15 }); R(c, x + 6, 128, 5, 10, '#d82c24'); if (k >= 1) { c.save(); c.globalAlpha = 0.6; E(c, x + 26 + Math.sin(t * 9 + i) * 2, 128, 10, 4, '#e8ecf0'); c.restore(); } }
    plate(c, 40, 44, '消火器', '#f8e8b0'); if (after(S, t, 'L7', 2)) plate(c, 40, 68, 'もう消せない', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
NC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 1), 'clang'); ev(at(S, 'L6', 4), 'tick'); ev(at(S, 'L6', 5), 'tick'); ev(at(S, 'L6', 7), 'drop'); ev(at(S, 'L7', 0), 'step', 5); ev(at(S, 'L7', 3), 'burn', 3); };

/* ---- ND: the open escalator shutters; the 119 call at 22:40; nothing sent up to 7F ---- */
const ND = {
  name: '開いたシャッター', ch: '延焼', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9']);
    if (b === 'L8') { const k4 = sg(t, at(S, 'L8', 4), at(S, 'L8', 4) + 1.2), k2 = sg(t, at(S, 'L8', 5), at(S, 'L8', 5) + 1.2); bldg(c, t, { fire: { 3: 1, 4: k4, 2: k2 }, void: 'open', lit7: true });
      if (after(S, t, 'L8', 1)) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6); c.strokeStyle = '#f8e060'; c.strokeRect(SH.esc - 10, flY(6), 20, flY(1) - flY(6) + FH); c.restore(); tag(c, 60, 94, 'エスカレーター', '#1c1c1c', '#f8e060'); }
      plate(c, 40, 44, '防火シャッター', '#f8e8b0'); if (after(S, t, 'L8', 2)) plate(c, 40, 68, '開いたまま', '#f8c8c8'); if (after(S, t, 'L8', 4)) plate(c, 40, 118, after(S, t, 'L8', 5) ? '4階へ　2階へ' : '4階へ', '#f8c8a0'); return { z: 1.03, fx: 230, fy: 100 }; }
    if (!after(S, t, 'L9', 3)) { guardRoom(c, t, { lamp: true, call: after(S, t, 'L9', 2) }); plate(c, 40, 44, '午後10時40分', '#f8e8b0'); if (after(S, t, 'L9', 2)) plate(c, 40, 68, '119番通報', '#c8d8f8'); return { z: 1.04, fx: 130, fy: 110 }; }
    bldg(c, t, { fire: { 2: 1, 3: 1, 4: 1 }, void: 'open', lit7: true, hl: after(S, t, 'L9', 5) ? 7 : null });
    if (after(S, t, 'L9', 6)) { const x = BX0 - 8; for (let y = flY(1); y > flY(7) + 10; y -= 6) R(c, x, y, 1, 3, '#a8a8b0'); xMark(c, x, flY(7) + 6, 5); }
    plate(c, 40, 44, '7階へは', '#f8e0a0'); if (after(S, t, 'L9', 6)) plate(c, 40, 68, '何の知らせも', '#f8c8c8'); if (after(S, t, 'L9', 7)) plate(c, 40, 92, 'なし', '#f8c8c8');
    return { z: 1.03, fx: 220, fy: 80 };
  }
};
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 1), 'whoosh'); ev(at(S, 'L8', 4), 'burn', 2); ev(at(S, 'L8', 5), 'burn', 2); ev(at(S, 'L9', 0), 'tick'); ev(at(S, 'L9', 2), 'type', 4); ev(at(S, 'L9', 6), 'drop'); ev(at(S, 'L9', 7), 'heart'); };

/* ---- NE: 7F at 22:3x — the band, 181 people; white smoke; "it'll be fine"; 22:41 black smoke ---- */
const NE = {
  name: '7階のプレイタウン', ch: '7階', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13']);
    if (b === 'L10') { club(c, t, {}); plate(c, 40, 44, 'そのころの7階', '#f8e0a0'); counterBig(c, t, at(S, 'L10', 5), 40, 72, 181, '人', '#f8e8b0'); if (after(S, t, 'L10', 6)) plate(c, 40, 124, '閉店まで あと20分', '#c8d8f8'); return { z: 1.03, fx: 180, fy: 110 }; }
    if (b === 'L11') { const k = sg(t, at(S, 'L11', 1), at(S, 'L11', 2) + 1.5); club(c, t, { wisp: k }); plate(c, 120, 44, '白い煙', '#e8e8e0'); if (after(S, t, 'L11', 3)) plate(c, 120, 68, 'トイレの通風口からも', '#e8e8e0'); return { z: 1.06 + 0.06 * k, fx: 70, fy: 100 }; }
    if (b === 'L12') { club(c, t, { wisp: 1 }); plate(c, 120, 44, 'エレベーターの故障？', '#f8e8b0'); if (after(S, t, 'L12', 2)) plate(c, 120, 68, '前の小火はすぐ消えた', '#f8e8b0'); if (after(S, t, 'L12', 5)) plate(c, 120, 92, '大丈夫だろう', '#c8f0c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L13', 2), at(S, 'L13', 3) + 1.2); club(c, t, { wisp: 1 - k, black: k }); plate(c, 120, 44, '午後10時41分', '#f8e8b0'); if (after(S, t, 'L13', 3)) plate(c, 120, 68, '黒い煙', '#f8c8c8');
    return { z: 1.03 + 0.05 * k, fx: 160, fy: 90 };
  }
};
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 2), 'sparkle'); ev(at(S, 'L10', 5), 'tick'); ev(at(S, 'L11', 2), 'whoosh'); ev(at(S, 'L12', 6), 'drip'); ev(at(S, 'L13', 0), 'tick'); ev(at(S, 'L13', 2), 'sting'); ev(at(S, 'L13', 3), 'whoosh'); };
NE.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L13', 0) - 0.4, at(S, 'L13', 2)]; };

/* ---- NF: the lifts lost to smoke; four stairs (A sign + lock, F behind the curtain, E locked); the keys in the office; B ---- */
const NF = {
  name: '4つの階段', ch: '階段', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17']);
    if (b === 'L14' && !after(S, t, 'L14', 4)) { const k = sg(t, at(S, 'L14', 3), at(S, 'L14', 3) + 1.4); club(c, t, { black: 0.6, rush: k }); plate(c, 120, 44, '地上への道は', '#f8e8b0'); if (after(S, t, 'L14', 2)) plate(c, 120, 68, 'エレベーター2基だけ', '#f8e0a0'); return { z: 1.03, fx: 90, fy: 110 }; }
    if (b === 'L14') { plan7(c, t, { evSmoke: sg(t, at(S, 'L14', 5), at(S, 'L14', 6) + 1), path: [['EV', 1]] }); plate(c, 40, 44, 'ホールは', '#f8e8b0'); if (after(S, t, 'L14', 6)) plate(c, 40, 68, '煙で近づけず', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 90 }; }
    const lk = [], o = { evSmoke: 1 };
    if (b === 'L15') {
      if (after(S, t, 'L15', 4)) { o.signA = true; o.hl = 'A'; } if (after(S, t, 'L15', 5)) lk.push('A');
      if (after(S, t, 'L15', 7)) { o.curtainF = true; o.hl = 'F'; }
      if (after(S, t, 'L15', 9)) { o.hl = 'E'; } if (after(S, t, 'L15', 10)) lk.push('E');
      o.lock = lk; plan7(c, t, o); plate(c, 40, 44, '階段は4つ', '#f8e8b0');
      if (after(S, t, 'L15', 4)) plate(c, 40, 68, 'A 看板と鍵', '#f8c8c8'); if (after(S, t, 'L15', 7)) plate(c, 40, 92, 'F 幕の裏', '#f8c8c8'); if (after(S, t, 'L15', 10)) plate(c, 40, 116, 'E 鍵', '#f8c8c8');
      return { z: 1.03, fx: 220, fy: 90 };
    }
    if (b === 'L16') { plan7(c, t, { evSmoke: 1, signA: true, curtainF: true, lock: ['A', 'E'], keys: true, ductSmoke: sg(t, at(S, 'L16', 4), at(S, 'L16', 5) + 1), hl: null }); plate(c, 40, 44, '鍵は事務所', '#f8e8b0'); if (after(S, t, 'L16', 4)) plate(c, 40, 68, 'ダクトの煙', '#f8c8c8'); return { z: 1.06, fx: 270, fy: 110 }; }
    plan7(c, t, { evSmoke: 1, signA: true, curtainF: true, lock: ['A', 'E'], keys: true, ductSmoke: 1, hl: 'B', path: after(S, t, 'L17', 2) ? [['B', sg(t, at(S, 'L17', 3), at(S, 'L17', 4))]] : [] });
    plate(c, 40, 44, 'B階段', '#c8f0c8'); if (after(S, t, 'L17', 2)) plate(c, 40, 68, 'クローク係', '#f8e8b0'); if (after(S, t, 'L17', 4)) plate(c, 40, 92, '地上へ', '#c8f0c8'); if (after(S, t, 'L17', 6)) plate(c, 40, 116, '客は知らず', '#f8c8c8');
    return { z: 1.04, fx: 170, fy: 110 };
  }
};
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 3), 'step', 6); ev(at(S, 'L14', 6), 'whoosh'); ev(at(S, 'L15', 1), 'tick'); ev(at(S, 'L15', 5), 'clang'); ev(at(S, 'L15', 7), 'creak'); ev(at(S, 'L15', 10), 'clang'); ev(at(S, 'L16', 2), 'clang'); ev(at(S, 'L16', 4), 'whoosh'); ev(at(S, 'L17', 1), 'shine'); ev(at(S, 'L17', 3), 'step', 4); ev(at(S, 'L17', 7), 'drip'); };

/* ---- NG: 22:48 the shutter behind the curtain is opened and the smoke rushes in; 22:49 the lights go out ---- */
const NG = {
  name: '幕の裏のシャッター', ch: '暗闇', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19']);
    if (b === 'L18') { const k = sg(t, at(S, 'L18', 3), at(S, 'L18', 6) + 1); plan7(c, t, { evSmoke: 1, signA: true, curtainF: !after(S, t, 'L18', 2), lock: ['A', 'E'], keys: true, ductSmoke: 1, hl: 'F', inflow: k, path: after(S, t, 'L18', 1) && !after(S, t, 'L18', 3) ? [['F', sg(t, at(S, 'L18', 1), at(S, 'L18', 2))]] : [] }); plate(c, 40, 44, '午後10時48分', '#f8e8b0'); if (after(S, t, 'L18', 2)) plate(c, 40, 68, 'Fを開ける', '#f8e0a0'); if (after(S, t, 'L18', 4)) plate(c, 40, 92, '煙と熱気', '#f8c8c8'); return { z: 1.03 + 0.04 * k, fx: 250, fy: 120 }; }
    if (!after(S, t, 'L19', 4)) { club(c, t, { black: 1, people: false }); plate(c, 120, 44, '午後10時49分', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 120, 68, '電線が焼ける', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 90 }; }
    club(c, t, { black: 1, people: false, dark: true }); for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = 0.12; E(c, ((i * 61 + t * 8) % 380) - 30, 80 + (i % 3) * 20, 40, 12, '#8c8c90'); c.restore(); }
    plate(c, 120, 44, '明かりが消えた', '#c8c8d0'); if (after(S, t, 'L19', 5)) plate(c, 120, 68, '煙と暗闇', '#c8c8d0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'tick'); ev(at(S, 'L18', 2), 'creak'); ev(at(S, 'L18', 3), 'slam'); ev(at(S, 'L18', 5), 'whoosh'); ev(at(S, 'L19', 2), 'snap'); ev(at(S, 'L19', 4), 'close'); ev(at(S, 'L19', 5), 'heart'); };
NG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L19', 4) - 0.2, at(S, 'L19', 7)]; };

/* ---- NH: the windows; the one rescue chute nobody knew how to use; never drilled ---- */
const NH = {
  name: '救助袋', ch: '救助袋', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23']);
    if (b === 'L20') { facade(c, t, { closed: true, dark7: true, fire: { 2: 0.8, 3: 1, 4: 0.8 }, smoke: 1, wave: after(S, t, 'L20', 3), crowd: 30 }); plate(c, 40, 44, '窓際で', '#f8e8b0'); if (after(S, t, 'L20', 3)) plate(c, 230, 44, '助けを求める', '#f8e0a0'); return { z: 1.12, fx: 160, fy: 70 }; }
    if (b === 'L21') { chute(c, t, {}); plate(c, 40, 44, '避難の道具は', '#f8e8b0'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, '一つだけ', '#f8e0a0'); if (after(S, t, 'L21', 5)) plate(c, 40, 116, '救助袋', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 100 }; }
    if (b === 'L22') {
      if (!after(S, t, 'L22', 2)) { facade(c, t, { closed: true, dark7: true, fire: { 2: 0.8, 3: 1, 4: 0.8 }, smoke: 1, bag: sg(t, at(S, 'L22', 0), at(S, 'L22', 1) + 1), crowd: 30 }); plate(c, 40, 44, '窓から下ろす', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 100 }; }
      if (!after(S, t, 'L22', 8)) { chute(c, t, { inside: after(S, t, 'L22', 4), ask: after(S, t, 'L22', 6) ? at(S, 'L22', 6) : null }); plate(c, 40, 44, '正しい使い方', '#c8f0c8'); if (after(S, t, 'L22', 7)) plate(c, 40, 116, '知る人がいない', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 100 }; }
      bgF(c, '#141410', t); report(c, 100, 40, '避難訓練の記録', { w: 120 }); stamp(c, t, at(S, 'L22', 9), 160, 94, '救助袋 0回', 120, '#c81818'); return { z: 1.03, fx: 160, fy: 100 };
    }
    facade(c, t, { closed: true, dark7: true, fire: { 2: 0.6, 3: 0.8, 4: 0.6 }, smoke: 1, bag: 1 }); dim(c, 0.55); plate(c, 40, 44, '救助袋は、外側から', '#c8c8d0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L23', 0), S.dur), fx: 170, fy: 90 };
  }
};
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 2), 'clang'); ev(at(S, 'L20', 3), 'wind', 2); ev(at(S, 'L21', 2), 'tick'); ev(at(S, 'L21', 5), 'shine'); ev(at(S, 'L22', 0), 'whoosh'); ev(at(S, 'L22', 4), 'tick'); ev(at(S, 'L22', 6), 'drip'); ev(at(S, 'L22', 9) - 0.05, 'stamp'); ev(at(S, 'L23', 0), 'heart'); ev(at(S, 'L23', 2), 'toll'); };
NH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L23', 0) - 0.4, at(S, 'L23', 3) + 1]; };

/* ---- NI: ladder trucks through a Saturday-night crowd; 50 by ladder, 3 by the net, 63 back alive ---- */
const NI = {
  name: 'はしご車', ch: '救出', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25']);
    if (b === 'L24') { const k = after(S, t, 'L24', 4) ? 0.35 + 0.05 * Math.sin(t * 2) : sg(t, at(S, 'L24', 1), at(S, 'L24', 2) + 1) * 0.45; facade(c, t, { closed: true, dark7: true, fire: { 2: 0.8, 3: 1, 4: 0.8 }, smoke: 1, wave: true, ladder: k, crowd: after(S, t, 'L24', 4) ? 60 : 20 }); plate(c, 40, 44, 'はしご車', '#f8e8b0'); if (after(S, t, 'L24', 5)) plate(c, 230, 44, '群衆3千人', '#f8e0a0'); if (after(S, t, 'L24', 6)) plate(c, 230, 68, '渋滞', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (!after(S, t, 'L25', 5)) { facade(c, t, { closed: true, dark7: true, fire: { 2: 0.6, 3: 0.8, 4: 0.6 }, smoke: 0.8, wave: true, ladder: 1, ladder2: sg(t, at(S, 'L25', 0), at(S, 'L25', 1) + 1), crowd: 40 }); plate(c, 40, 44, '午後11時23分まで', '#f8e8b0'); if (after(S, t, 'L25', 2)) plate(c, 40, 68, 'はしご車 50人', '#c8f0c8'); if (after(S, t, 'L25', 4)) plate(c, 40, 92, '救助幕 3人', '#c8f0c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#0c1418', t); plate(c, 40, 44, '7階から生還', '#f8e8b0'); counterBig(c, t, at(S, 'L25', 8), 110, 84, 63, '人', '#c8f0c8'); if (after(S, t, 'L25', 6)) tag(c, 60, 130, '自力で降りた人・アーケードの屋根へ', '#f4ecd8', '#24343c');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'siren', 4); ev(at(S, 'L24', 5), 'step', 6); ev(at(S, 'L24', 8), 'thud'); ev(at(S, 'L25', 2), 'tick'); ev(at(S, 'L25', 4), 'tick'); ev(at(S, 'L25', 8), 'shine'); };

/* ---- NJ: 7:41 next morning; 96 on 7F, 93 by carbon monoxide; the smoke went up the shafts; 118 dead, 81 hurt ---- */
const NJ = {
  name: '煙の通り道', ch: '煙', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28']);
    if (b === 'L26') { facade(c, t, { dawn: true, burnt: true, smoke: 0.3 }); yearFlash(c, t, at(S, 'L26', 0), '5月14日', 216, 10, '午前7時41分'); plate(c, 40, 44, '鎮火', '#f8e8b0'); if (after(S, t, 'L26', 3)) counterBig(c, t, at(S, 'L26', 3), 40, 72, 96, '人', '#f8e8b0'); if (after(S, t, 'L26', 4)) plate(c, 40, 124, '93人 一酸化炭素中毒', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L27') { const k = sg(t, at(S, 'L27', 2), at(S, 'L27', 5) + 1); bldg(c, t, { fire: { 2: 1, 3: 1, 4: 1 }, void: 'open', duct: true, up: k, fill7: k, hl: 7 }); plate(c, 40, 44, '火は7階に', '#f8e8b0'); plate(c, 40, 68, '届かず', '#c8f0c8'); if (after(S, t, 'L27', 3)) plate(c, 40, 100, '煙が上った', '#f8c8c8'); if (after(S, t, 'L27', 3)) { tag(c, SH.ev - 6, flY(5) + 2, 'EV', '#1c1c1c', '#c8c8d0'); tag(c, SH.st - 6, flY(5) + 2, '階段', '#1c1c1c', '#c8c8d0'); } if (after(S, t, 'L27', 4)) tag(c, SH.duct - 14, flY(6) + 2, 'ダクト', '#1c1c1c', '#c8c8d0'); return { z: 1.03, fx: 230, fy: 100 }; }
    bgF(c, '#141418', t); plate(c, 40, 44, '死者', '#f8e8b0'); counterBig(c, t, at(S, 'L28', 1), 120, 40, 118, '人', '#f8e8b0'); if (after(S, t, 'L28', 2)) { plate(c, 40, 96, '負傷者', '#c8d8f8'); counterBig(c, t, at(S, 'L28', 3), 120, 92, 81, '人', '#c8d8f8'); } if (after(S, t, 'L28', 6)) plate(c, 40, 134, '日本のビル火災で最大', '#f8c8c8');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 0), 'wind', 3); ev(at(S, 'L26', 3), 'toll'); ev(at(S, 'L26', 4), 'tick'); ev(at(S, 'L27', 2), 'whoosh'); ev(at(S, 'L27', 5), 'heart'); ev(at(S, 'L28', 1), 'toll'); ev(at(S, 'L28', 3), 'tick'); };

/* ---- NK: the 7-8 minutes between the first smoke and the black smoke ---- */
const NK = {
  name: '7、8分', ch: '7、8分', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    bgF(c, '#0c0e14', t); const k = sg(t, at(S, 'L29', 1), at(S, 'L29', 3) + 0.8), x0 = 60, x1 = 270, y = 108;
    R(c, x0, y, x1 - x0, 3, '#8c8c94'); E(c, x0, y + 1, 4, 4, '#e8e8e0'); plate(c, 44, 120, '最初の煙', '#e8e8e0');
    if (k > 0) { c.save(); c.globalAlpha = 0.5; R(c, x0, y - 26, (x1 - x0) * k, 24, '#3c8c5c'); c.restore(); }
    if (k >= 1) { E(c, x1, y + 1, 4, 4, '#5c5c60'); plate(c, 230, 120, '黒い煙', '#c8c8d0'); TX(c, '7〜8分', (x0 + x1) / 2 - 22, y - 22, '#f8f8f0', 16, null); }
    if (!after(S, t, 'L29', 5)) plate(c, 40, 44, '残されていた時間', '#f8e8b0'); else plate(c, 40, 44, '正しい知らせがあれば', '#c8f0c8');
    if (after(S, t, 'L29', 6)) { plate(c, 40, 68, 'エレベーター', '#c8f0c8'); if (after(S, t, 'L29', 7)) plate(c, 160, 68, 'B階段', '#c8f0c8'); }
    return { z: 1.02, fx: 160, fy: 100 };
  }
};
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 1), 'tick', 8); ev(at(S, 'L29', 3), 'heart'); ev(at(S, 'L29', 6), 'shine'); ev(at(S, 'L29', 8), 'drip'); };
NK.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L29', 0) - 1, at(S, 'L29', 4)]; };

/* ---- NL: the foreman arrested, not charged, cause unknown; the trials, 18 years 6 months ---- */
const NL = {
  name: '裁判', ch: '裁判', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31']);
    if (b === 'L30') { bgF(c, '#141410', t); report(c, 150, 40, '火災の原因', { w: 120 }); if (after(S, t, 'L30', 3)) { plate(c, 40, 44, 'たばこの火？', '#f8e8b0'); } if (after(S, t, 'L30', 6)) stamp(c, t, at(S, 'L30', 6), 210, 90, '不起訴', 90, '#3c5c8c'); if (after(S, t, 'L30', 7)) plate(c, 40, 76, '原因は不明', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#10141c', t); plate(c, 40, 44, '防火の責任者たち', '#f8e8b0');
    const st = [['1審', '無罪', '#5c7c9c', 3], ['2審', '有罪', '#9c4c3c', 4], ['最高裁', '有罪確定', '#9c4c3c', 6]];
    st.forEach(([a, r, col, k], i) => { if (!after(S, t, 'L31', k)) return; const x = 44 + i * 82, y = 88; R(c, x, y, 76, 42, '#1c2430'); R(c, x, y, 76, 3, col); TX(c, a, x + 6, y + 6, '#c8d0d8', 16, null); TX(c, r, x + 6, y + 24, '#f8f0e0', 16, null); if (i < 2) PF(c, [x + 77, y + 18, x + 81, y + 21, x + 77, y + 24], '#8c8c94'); });
    if (after(S, t, 'L31', 5) && !after(S, t, 'L31', 7)) yearFlash(c, t, at(S, 'L31', 5), '1990', 216, 10, '最高裁');
    if (after(S, t, 'L31', 8)) plate(c, 40, 64, '火事から18年6か月', '#f8e0a0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};
NL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L30', 2), 'door'); ev(at(S, 'L30', 3), 'drip'); ev(at(S, 'L30', 6) - 0.05, 'stamp'); ev(at(S, 'L31', 3), 'gavel'); ev(at(S, 'L31', 4), 'gavel'); ev(at(S, 'L31', 6), 'gavel'); ev(at(S, 'L31', 8), 'toll'); };

/* ---- NM: inspections, new laws, drills; the 1984 building with the small Jizo hall ---- */
function jizoHall(c, x, y, t) { R(c, x - 12, y - 18, 24, 18, '#8c5c3c'); PF(c, [x - 16, y - 18, x, y - 28, x + 16, y - 18], '#3c3c44'); R(c, x - 6, y - 14, 12, 14, '#2c1c14'); E(c, x, y - 7, 3, 4, '#c8c8c0'); glow(c, x, y - 8, 14, 10, '#f8e0a0', 0.25 + 0.05 * Math.sin(t * 2)); for (let i = 0; i < 2; i++) R(c, x - 20 + i * 36, y - 10, 4, 10, '#c83c2c'); }
const NM = {
  name: 'その後', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33']);
    if (b === 'L32' && !after(S, t, 'L32', 5)) { bldg(c, t, { labels: false, lit7: false }); person(c, FIREMAN, 70, 158, { arm: 'fwd', s: 1.15 }); person(c, FIREMAN, 120, 158, { s: 1.15 }); R(c, 80, 116, 10, 13, '#f0ece0'); plate(c, 40, 44, '全国で緊急査察', '#f8e8b0'); if (after(S, t, 'L32', 3)) plate(c, 40, 68, after(S, t, 'L32', 4) ? '消防と建物の法律' : '消防の法律', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L32') { chute(c, t, { inside: true }); plate(c, 40, 44, '避難訓練', '#c8f0c8'); return { z: 1.03, fx: 200, fy: 100 }; }
    facade(c, t, { dawn: true }); dim(c, 0.15, '#f8f0e0'); if (!after(S, t, 'L33', 3)) yearFlash(c, t, at(S, 'L33', 1), '1984', 216, 10, '新しいビル'); plate(c, 40, 44, '跡地に新しいビル', '#f8e8b0'); if (after(S, t, 'L33', 3)) { jizoHall(c, 70, 150, t); plate(c, 40, 68, '光明地蔵尊', '#f8e0a0'); }
    return { z: 1.03 + (after(S, t, 'L33', 3) ? 0.12 * sg(t, at(S, 'L33', 3), S.dur) : 0), fx: 90, fy: 120 };
  }
};
NM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 0), 'step', 4); ev(at(S, 'L32', 3), 'type', 4); ev(at(S, 'L32', 5), 'whoosh'); ev(at(S, 'L33', 1), 'shine'); ev(at(S, 'L33', 4), 'toll'); };

/* ---- NN: Koyasan, the memorial's words; what was missing on 7F ---- */
function koyasan(c, t, o = {}) {
  VG(c, 0, 0, W, 150, ['#3c4c5c', '#7c8c94', '#a8b0b0']); for (let i = 0; i < 9; i++) { const x = 8 + i * 38 + (i % 2) * 8; R(c, x + 6, 40, 5, 112, '#3c2c24'); PF(c, [x - 6, 120, x + 8, 30, x + 22, 120], '#1c3428'); PF(c, [x - 2, 90, x + 8, 44, x + 18, 90], '#24402c'); }
  R(c, 0, 150, W, 90, '#5c5c54'); for (let i = 0; i < 12; i++) R(c, i * 28, 150 + (i % 3) * 6, 20, 2, '#6c6c64');
  R(c, 132, 66, 56, 84, '#7c7c78'); R(c, 128, 142, 64, 10, '#6c6c68'); R(c, 136, 70, 48, 76, '#8c8c88'); for (let k = 0; k < 4; k++) R(c, 172 - k * 10, 78, 2, 58, '#5c5c58');
  if (o.flowers) { for (let i = 0; i < 2; i++) { R(c, 120 + i * 76, 138, 6, 12, '#3c3c3c'); E(c, 123 + i * 76, 134, 5, 5, ['#f8f0f0', '#e8d040'][i]); } }
  if (o.incense) for (let i = 0; i < 6; i++) { const u = fr(t * 0.2 + i / 6); c.save(); c.globalAlpha = 0.35 * (1 - u); E(c, 160 + Math.sin(u * 6 + i) * 4, 150 - u * 50, 2 + u * 3, 2, '#e8e8e8'); c.restore(); }
}
const NN = {
  name: '慰霊碑', ch: '慰霊碑', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'L36']);
    if (b === 'L34') { koyasan(c, t, { flowers: true, incense: true }); plate(c, 40, 44, '和歌山県 高野山', '#f8e8b0'); if (after(S, t, 'L34', 1)) plate(c, 200, 44, '慰霊碑', '#f8e8b0'); return { z: 1.02 + 0.05 * sg(t, at(S, 'L34', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L35') { koyasan(c, t, { flowers: true, incense: true }); dim(c, 0.55); const ls = ['逃げ場を必死に求めて', 'その苦しさに', '肉親の名を呼びながら', 'ついに力尽き']; ls.forEach((s, i) => { if (after(S, t, 'L35', i)) plate(c, 60, 44 + i * 24, s, '#f4ecd8', '#1c1c1c'); }); return { z: 1.06, fx: 160, fy: 100 }; }
    if (!after(S, t, 'L36', 3)) { bgF(c, '#0c0e14', t);
      const items = [['報知機', 0], ['知らせ', 1], ['救助袋', 2]]; items.forEach(([s, i]) => { if (!after(S, t, 'L36', i)) return; const x = 70 + i * 90, y = 96; if (i === 0) bellIcon(c, x, y - 4, false, t); else if (i === 1) { R(c, x - 9, y - 10, 18, 12, '#e8e4d8'); L(c, x - 9, y - 10, x, y - 3, '#8c8c84'); L(c, x + 9, y - 10, x, y - 3, '#8c8c84'); } else { c.save(); c.beginPath(); c.moveTo(x - 4, y - 14); c.quadraticCurveTo(x + 8, y - 4, x + 6, y + 6); c.lineTo(x + 12, y + 6); c.quadraticCurveTo(x + 12, y - 8, x + 2, y - 14); c.closePath(); c.fillStyle = '#d8d0b8'; c.fill(); c.restore(); } xMark(c, x + 10, y - 10, 4); tag(c, x - 18, y + 14, s, '#f4ecd8', '#24242c'); });
      return { z: 1.02, fx: 160, fy: 100 }; }
    facade(c, t, { closed: true }); dim(c, 0.3); plate(c, 40, 44, '足りなかったのは', '#f8e8b0'); if (after(S, t, 'L36', 5)) plate(c, 40, 68, '逃げ道を知らせる', '#f8e0a0'); if (after(S, t, 'L36', 6)) plate(c, 40, 92, 'ひと言', '#f8f0d0');
    return { z: 1.03 + 0.08 * sg(t, at(S, 'L36', 3), S.dur), fx: 160, fy: 60 };
  }
};
NN.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L34', 0), 'wind', 4); ev(at(S, 'L34', 1), 'toll'); ev(at(S, 'L35', 0), 'breath'); for (let i = 0; i < 3; i++) ev(at(S, 'L36', i), 'tick', 1); ev(at(S, 'L36', 6), 'shine'); ev(S.tEnd, 'end'); };
NN.bgmTrack = (S, tr) => { tr.fin = 3; };
NN.ending = true;

/* ---- short / TikTok ---- */
const SS1 = { name: '3階', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (!after(S, t, 'S1', 2)) { facade(c, t, { closed: true }); plate(c, 40, 44, '1972年5月', '#f8e8b0'); plate(c, 40, 68, '千日デパート', '#f8e0a0'); return { z: 1.04 + 0.05 * sg(t, 0, at(S, 'S1', 2)), fx: 160, fy: 100 }; } bldg(c, t, { fire: { 3: sg(t, at(S, 'S1', 2), at(S, 'S1', 3) + 1) }, hl: 3 }); plate(c, 40, 44, '閉店後の3階', '#f8e8b0'); return { z: 1.06, fx: 230, fy: 110 }; } };
const SST = { name: '7階', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.4; }, draw(c, t, S) { bldg(c, t, { fire: { 2: 1, 3: 1, 4: 1 }, void: 'open', up: after(S, t, 'T2', 2) ? 1 : 0, fill7: after(S, t, 'T2', 2) ? 0.8 : 0, hl: 7 }); plate(c, 40, 44, '7階には', '#f8e0a0'); plate(c, 40, 68, '火は届かず', '#c8f0c8'); if (after(S, t, 'T2', 3)) counterBig(c, t, at(S, 'T2', 3), 40, 96, 96, '人', '#f8c8c8'); return { z: 1.04, fx: 220, fy: 90 }; } };
const SS2 = { name: '救助袋', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { if (!after(S, t, 'S2', 1)) { alarmMap(c, t, 2); plate(c, 40, 44, '鳴らなかった', '#f8c8c8'); plate(c, 40, 68, '報知機', '#f8e8b0'); return { z: 1.03, fx: 220, fy: 100 }; } chute(c, t, { ask: at(S, 'S2', 2) }); plate(c, 40, 44, '誰も使い方を', '#f8c8c8'); plate(c, 40, 68, '知らなかった', '#f8c8c8'); plate(c, 40, 116, '救助袋', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 100 }; } };
