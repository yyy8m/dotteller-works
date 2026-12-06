/* ================= 都市伝説 #013 杉沢村: scenes =================
   Every scene keeps something moving (連絡33/34): the three act through the acting library (actFig presets),
   torch beams sweep, trees scroll past the car, windows light one by one. Nothing violent is shown: the old story is told with lights going out. */
const KC = (c, t, o = {}) => closeUp(c, t, kenjiFace({ blink: blinkOf(t, 5), fear: o.fear }), { bg: o.bg || ['#1c2430', '#3c4c5c'], spk: 'kenji' });
const YC = (c, t, o = {}) => closeUp(c, t, yuiFace({ blink: blinkOf(t, 4), fear: o.fear }), { bg: o.bg || ['#1c1c2c', '#3c3c5c'], spk: 'yui' });

/* ---- UZ: cold open — a blank on the map; the torii and the warning; the village at night, "杉沢村" (moves: the map pulse, the torch on the sign, the windows) ---- */
const UZ = {
  name: '地図にない村', ch: '噂', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0') { mapAomori(c, t, { blank: after(S, t, 'C0', 1) }); if (after(S, t, 'C0', 1)) cap(c, '地図に載っていない村', 124); return { z: 1.02 + 0.08 * sg(t, 0, at(S, 'C1', 0)), fx: 156, fy: 80 }; }
    if (b === 'C1') {
      if (!after(S, t, 'C1', 1)) { mountainRoad(c, t, { fog: true }); torii(c, 160, 132, { skull: true, sign: true }); dim(c, 0.3); return { z: 1.03 + 0.05 * sg(t, at(S, 'C1', 0), at(S, 'C1', 1)), fx: 160, fy: 96 }; }
      signClose(c, t, sg(t, at(S, 'C1', 1), at(S, 'C1', 3) + 0.5)); return { z: 1.03 + 0.04 * sg(t, at(S, 'C1', 1), at(S, 'C2', 0)), fx: 160, fy: 86 };
    }
    village(c, t, { lit: Math.floor(sg(t, at(S, 'C2', 1), at(S, 'C2', 3)) * 8) });
    if (after(S, t, 'C2', 0)) cap(c, '一夜で、村人が消えた', 46, '#f8c8c8');
    if (after(S, t, 'C2', 1)) stamp(c, t, at(S, 'C2', 1) - 0.1, 220, 116, '杉沢村', 96, '#c81818');
    return { z: 1.02 + 0.05 * sg(t, at(S, 'C2', 0), S.dur), fx: 160, fy: 96 };
  }
};

/* ---- UA: the rumour — the lights of an old village go out one by one (the old story, told only with lights); the name erased from the map and the records ---- */
const UA = {
  name: '噂の中身', ch: '噂の中身', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x']);
    if (b === 'L1') {
      village(c, t, { lit: 8 - Math.floor(sg(t, at(S, 'L1', 2), at(S, 'L1', 5)) * 8) });
      c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#5c4c2c'); c.restore(); // an old, sepia tale
      if (after(S, t, 'L1', 5)) cap(c, '村には、誰もいなくなった', 46, '#f8c8c8'); else if (after(S, t, 'L1', 2)) cap(c, '一人の若い男', 46, '#f8c8c8'); else cap(c, '昭和のはじめごろ', 46);
      return { z: 1.03, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'L1x', 2)) {
      mapAomori(c, t, {}); TX(c, '杉沢村', 142, 72, '#3c2c1c', 12, null);
      const k = sg(t, at(S, 'L1x', 1), at(S, 'L1x', 1) + 1.0); if (k > 0) { R(c, 140, 76, 44 * k, 2, '#c81818'); c.save(); c.globalAlpha = k * 0.8; R(c, 138, 70, 48, 14, '#b8a478'); c.restore(); }
      cap(c, '地図から消された', 124);
      return { z: 1.04, fx: 156, fy: 80 };
    }
    bgF(c, '#1c1814'); R(c, 80, 26, 160, 116, '#e8e0cc'); R(c, 160, 26, 1, 116, '#c8bca8'); for (let i = 0; i < 9; i++) { R(c, 90, 38 + i * 11, 60, 2, '#8c8070'); R(c, 170, 38 + i * 11, 60, 2, '#8c8070'); }
    const k = sg(t, at(S, 'L1x', 2), at(S, 'L1x', 3)); R(c, 170, 70, 60 * k, 8, '#141210');
    cap(c, '町の記録からも', 124);
    if (after(S, t, 'L1x', 3)) cap(c, '…と、噂は語る', 46, '#c8c8d8');
    return { z: 1.03, fx: 160, fy: 84 };
  }
};

/* ---- UB: the entrance — the torii, the skull stone, the cold air; the ruined houses, the dark stains (moves: the fog, the breath, the torch) ---- */
const UB = {
  name: '鳥居', ch: '村の入口', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L2x']);
    if (b === 'L2') {
      mountainRoad(c, t, { fog: true }); torii(c, 170, 134, { s: 1.2, skull: after(S, t, 'L2', 1), sign: true });
      if (after(S, t, 'L2', 3)) { coldAir(c, t, 170, 96, 1.2); cap(c, '空気が、急に冷たくなる', 46, '#c8d8f8'); } else if (after(S, t, 'L2', 1)) cap(c, 'ドクロのような石', 46);
      return { z: 1.03 + 0.06 * sg(t, at(S, 'L2', 0), at(S, 'L2', 3)), fx: 150, fy: 110 };
    }
    village(c, t, {}); if (after(S, t, 'L2x', 1)) { ruinIn(c, t, { stains: true, beam: 160 + Math.sin(t * 0.7) * 60 }); cap(c, '黒ずんだしみ', 46); }
    else cap(c, '崩れかけた家々', 46);
    if (after(S, t, 'L2x', 3)) cap(c, '二度と戻らない', 70, '#f8c8c8');
    return { z: 1.03 + 0.04 * Math.sin(t * 0.3), fx: 160, fy: 96 };
  }
};

/* ---- UC: how the rumour spread — a TV programme around 2000; the many versions (three panels); "a new story" (moves: TV static, the panels slide in) ---- */
const UC = {
  name: '広まった噂', ch: '広まった噂', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L3x', 'L4']);
    if (b === 'L3') {
      bgF(c, '#2c2420'); R(c, 60, 116, 200, 30, '#4c3c2c'); R(c, 90, 30, 140, 92, '#2c2824'); R(c, 96, 36, 112, 78, '#0c0c10');
      if (!after(S, t, 'L3', 3)) { torii(c, 152, 106, { s: 0.6 }); for (let i = 0; i < 30; i++) R(c, 96 + hash(i * 3 + Math.floor(t * 12)) * 110, 36 + hash(i * 7 + Math.floor(t * 12)) * 76, 2, 1, DA('#e8e8f0', 0.3)); }
      else { for (let i = 0; i < 120; i++) R(c, 96 + hash(i * 3 + Math.floor(t * 20)) * 110, 36 + hash(i * 7 + Math.floor(t * 20)) * 76, 2, 1, i % 2 ? '#8c8c98' : '#e8e8f0'); cap(c, '噂どおりの村は、見つからない', 124); }
      R(c, 214, 50, 8, 8, '#5c5448'); R(c, 214, 66, 8, 8, '#5c5448'); glow(c, 152, 74, 90, 60, '#a8c0e8', 0.12);
      yearFlash(c, t, at(S, 'L3', 0), '2000年', 216, 10, 'ごろ');
      if (after(S, t, 'L3', 1)) cap(c, 'テレビ番組で全国に', 46);
      return { z: 1.03, fx: 160, fy: 84 };
    }
    if (b === 'L3x') {
      bgF(c, '#1c1820'); const pan = [[24, () => { signBoard(c, 66, 128, 1.6); }], [116, () => { mountainRoad(c, t, { v: 0 }); car(c, 160, 132, t, { lights: true }); }], [208, () => { R(c, 208, 24, 88, 94, '#141820'); for (let k = 0; k < 5; k++) handPrint(c, 224 + (k % 3) * 22, 56 + Math.floor(k / 3) * 30 + (k % 2) * 6, 1.4); }]];
      const ks = [1, 2, 3].map(k => after(S, t, 'L3x', k));
      pan.forEach(([x, fn], i) => { if (!ks[i]) return; const k = eOut(sg(t, at(S, 'L3x', i + 1) - 0.3, at(S, 'L3x', i + 1) + 0.2)); c.save(); c.beginPath(); c.rect(x, 24, 88, 94); c.clip(); c.translate(0, (1 - k) * 30 - 6); if (i === 1) { c.translate(x + 44 - 160 * 0.55, 30); c.scale(0.55, 0.7); } fn(); c.restore(); R(c, x, 24, 88, 2, '#8c8c98'); R(c, x, 116, 88, 2, '#8c8c98'); R(c, x, 24, 2, 94, '#8c8c98'); R(c, x + 86, 24, 2, 94, '#8c8c98'); });
      if (after(S, t, 'L3x', 0) && !after(S, t, 'L3x', 4)) cap(c, 'いくつもの形', 124);
      if (after(S, t, 'L3x', 4)) { dim(c, 0.4); torii(c, 160, 128, { s: 0.9 }); cap(c, '始まりは、古い鳥居', 124); }
      return { z: 1.02, fx: 160, fy: 84 };
    }
    R(c, 0, 0, W, H, '#0c0a10'); glow(c, 160, 90, 80, 60, '#f8c868', 0.2); E(c, 160, 96, 5, 9, '#f8d888'); E(c, 160, 98, 3, 5, '#fff8e0'); R(c, 157, 104, 6, 26, '#e8e0d0');
    cap(c, 'この噂をもとに、新しい話を', 46);
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- UD: the trip — sea road, apple orchards, a hot spring; night, lost on a mountain road; Kenji's idea, Yui's "no" (moves: the car drives, the trees scroll) ---- */
const UD = {
  name: '夏休み', ch: '青森への旅', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L5y', 'L5x', 'K1', 'Y1']);
    if (b === 'K1') return KC(c, t);
    if (b === 'Y1') return YC(c, t, { fear: true });
    if (b === 'L5') {
      VG(c, 0, 0, W, 150, ['#7cb0e0', '#a8d0f0', '#e0f0f8']); R(c, 0, 132, W, 18, '#8c8474');
      if (!after(S, t, 'L5', 3)) { actor(c, TAKUMI, 110, 150, t, 'idle', { k: 'a' }); actor(c, KENJI, 150, 150, t, 'nod', { k: 'b', t0: at(S, 'L5', 1) }); actor(c, YUI, 190, 150, t, 'idle', { k: 'c', flip: true, seed: 2 }); car(c, 260, 150, t, {}); cap(c, 'タクミ・ケンジ・ユイ', 46); }
      else { mountainRoad(c, t, { v: 60, day: true }); car(c, 160, 148, t, { v: 1 }); cap(c, '青森へ', 46); }
      return { z: 1.03, fx: 160, fy: 110 };
    }
    if (b === 'L5y') {
      const k = Math.min(2, Math.floor((t - at(S, 'L5y', 0)) / 3));
      if (k === 0) { VG(c, 0, 0, W, 110, ['#5ca0e0', '#a8d0f0']); R(c, 0, 100, W, 50, '#3c7cb8'); for (let i = 0; i < 6; i++) R(c, ((i * 60 + t * 20) % 340) - 10, 110 + (i % 3) * 10, 16, 1, '#c8e0f8'); R(c, 0, 132, W, 18, '#8c8474'); car(c, 160, 148, t, { v: 1 }); cap(c, '海沿いの道', 46); }
      else if (k === 1) { VG(c, 0, 0, W, 150, ['#8cc0e8', '#c8e0f0']); R(c, 0, 110, W, 40, '#4c7c3c'); for (let i = 0; i < 8; i++) { const x = ((i * 46 - t * 40) % 368 + 368) % 368 - 24; E(c, x, 104, 16, 14, '#3c6c2c'); for (let j = 0; j < 4; j++) E(c, x - 8 + j * 5, 100 + (j % 2) * 6, 2, 2, '#c82c24'); R(c, x - 1, 112, 3, 10, '#5c3c24'); } R(c, 0, 132, W, 18, '#8c8474'); car(c, 160, 148, t, { v: 1 }); cap(c, 'りんご畑', 46); }
      else { VG(c, 0, 0, W, 150, ['#5c7c9c', '#8ca8b8']); E(c, 160, 130, 110, 22, '#6c8c9c'); for (let i = 0; i < 8; i++) { const u = fr(t * 0.3 + i / 8); E(c, 80 + i * 22, 120 - u * 40, 8, 4, DA('#ffffff', 0.4 * (1 - u))); } for (let i = 0; i < 3; i++) { const p = Math.floor(t * 1.2 + i) % 2; E(c, 120 + i * 40, 124 + p, 6, 6, ['#f0d0b0', '#e8c4a0', '#f4d8c0'][i]); E(c, 120 + i * 40, 120 + p, 6, 4, ['#2c241c', '#4c3020', '#1c1418'][i]); } cap(c, '山の温泉', 46); }
      return { z: 1.03, fx: 160, fy: 110 };
    }
    mountainRoad(c, t, { v: 50 }); car(c, 160, 148, t, { v: 1, lights: true, dark: true });
    if (after(S, t, 'L5x', 0)) cap(c, '山あいの道で、迷う', 46);
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L5x', 0), S.dur), fx: 170, fy: 120 };
  }
};

/* ---- UE: the torii in the headlights — radio static, no signal, the road gone from the map; the torii, the sign, the skull stone; Kenji's photo flash; walking through (moves: static, the beam, the flash, the cold breath) ---- */
const UE = {
  name: '古い鳥居', ch: '古い鳥居', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6y', 'L6', 'L6x', 'L7', 'K2', 'L7x', 'L8']);
    if (b === 'K2') return KC(c, t, { bg: ['#141c24', '#2c3c4c'] });
    if (b === 'L6y') { if (!after(S, t, 'L6y', 2)) { radio(c, t, after(S, t, 'L6y', 0) && t > at(S, 'L6y', 0) + 0.6); return { z: 1.04, fx: 160, fy: 86 }; } phone(c, t, { mode: 'map', fade: sg(t, at(S, 'L6y', 3), at(S, 'L6y', 4) + 1) }); cap(c, '圏外', 46, '#f8c8c8'); return { z: 1.04, fx: 160, fy: 80 }; }
    if (b === 'L6') { mountainRoad(c, t, { v: Math.max(0, 30 - (t - at(S, 'L6', 0)) * 6), fog: true }); car(c, 60, 148, t, { lights: true, dark: true }); const k = sg(t, at(S, 'L6', 2), at(S, 'L6', 3) + 1); c.save(); c.globalAlpha = k; torii(c, 220, 140, { s: 1.0 }); c.restore(); if (after(S, t, 'L6', 3)) cap(c, '古い鳥居', 46); return { z: 1.03 + 0.05 * k, fx: 200, fy: 100 }; }
    if (b === 'L6x') { if (!after(S, t, 'L6x', 2)) { mountainRoad(c, t, { fog: true }); torii(c, 140, 140, { sign: true }); dim(c, 0.2); cap(c, '朽ちかけた看板', 46); return { z: 1.06, fx: 200, fy: 100 }; } signClose(c, t, sg(t, at(S, 'L6x', 3), at(S, 'L6x', 5) + 0.5)); return { z: 1.03 + 0.04 * sg(t, at(S, 'L6x', 2), S.dur), fx: 160, fy: 86 }; }
    if (b === 'L7') { R(c, 0, 0, W, H, '#06060a'); c.save(); c.globalAlpha = 0.3; E(c, 160, 110, 90, 50, '#f8f0c8'); c.restore(); R(c, 0, 132, W, 60, '#14140f'); skullStone(c, 160, 136, 3.2, true); if (after(S, t, 'L7', 2)) cap(c, '目のような、二つの穴', 46); if (after(S, t, 'L7', 3)) cap(c, 'ドクロの形の、石', 70, '#f8c8c8'); return { z: 1.03 + 0.06 * sg(t, at(S, 'L7', 0), at(S, 'L7', 3) + 1), fx: 160, fy: 104 }; }
    if (b === 'L7x') { mountainRoad(c, t, { fog: true }); torii(c, 210, 140, { skull: true, sign: true }); actor(c, KENJI, 100, 150, t, 'point', { k: 'p', arm: 'fwd' }); actor(c, YUI, 66, 150, t, 'fear', { k: 'q' }); const tf = at(S, 'L7x', 2); if (t > tf && t < tf + 0.5) { c.save(); c.globalAlpha = 1 - (t - tf) / 0.5; R(c, 0, 0, W, H, '#ffffff'); c.restore(); } cap(c, '白いフラッシュ', 46); return { z: 1.03, fx: 160, fy: 104 }; }
    // L8: walking through the torii; the cold air
    mountainRoad(c, t, { fog: true }); dim(c, 0.2); const t0 = at(S, 'L8', 0);
    torii(c, 160, 140, { s: 1.4, skull: true });
    [TAKUMI, KENJI, YUI].forEach((st, i) => { const x = Math.min(230, 70 + i * 22 + (t - t0) * 22); withLight(c, st, x, 150, t, after(S, t, 'L8', 1) ? 'fear' : 'walk', { t0, k: 'w' + i, seed: i, noMark: i !== 2 }); });
    if (after(S, t, 'L8', 1)) { coldAir(c, t, 180, 104, 1.4); cap(c, '首すじをなでる、冷たい空気', 46, '#c8d8f8'); }
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- UF: inside the village — the ruined houses, the stains, Yui wants to go; the calendar with a red circle; "then" — knocking (turning point) (moves: the torch sweeping, the circle drawn, the knock text) ---- */
const UF = {
  name: '廃村', ch: '廃村', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L9x', 'Y2', 'L10', 'L11', 'L11x']);
    if (b === 'Y2') return YC(c, t, { fear: true, bg: ['#100c14', '#2c2434'] });
    if (b === 'L9') { village(c, t, {}); const t0 = at(S, 'L9', 0); [TAKUMI, KENJI, YUI].forEach((st, i) => withLight(c, st, 40 + i * 24 + (t - t0) * 10, 152, t, 'look', { t0, k: 'v' + i, seed: i, sweep: 0.6 + i * 0.2, noMark: true })); cap(c, '崩れかけた家', 46); if (after(S, t, 'L9', 3)) cap(c, '虫の声さえ、しない', 70, '#c8c8d8'); return { z: 1.03, fx: 140, fy: 100 }; }
    if (b === 'L9x') { ruinIn(c, t, { stains: after(S, t, 'L9x', 1), beam: 80 + (t - at(S, 'L9x', 0)) * 30 }); if (after(S, t, 'L9x', 1)) cap(c, '点々と、黒ずんだしみ', 46); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L10') { if (!after(S, t, 'L10', 1)) { ruinIn(c, t, { cal: true, beam: 140 }); cap(c, '古いカレンダー', 46); return { z: 1.05 + 0.06 * sg(t, at(S, 'L10', 0), at(S, 'L10', 1)), fx: 140, fy: 130 }; } calendarClose(c, t, { circle: at(S, 'L10', 3), title: '昭和' }); if (after(S, t, 'L10', 3)) cap(c, '赤い丸が、ひとつ', 124, '#f8c8c8'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L10', 1), S.dur), fx: 184, fy: 96 }; }
    // L11 / L11x: the knocking; the beam finds nobody
    ruinIn(c, t, { stains: true, beam: b === 'L11x' ? 160 + Math.sin(t * 2.2) * 90 : 160 });
    const nk = after(S, t, 'L11', 2) ? Math.min(6, 1 + Math.floor((t - at(S, 'L11', 2)) / 0.7)) : 0;
    for (let i = 0; i < nk; i++) TX(c, 'こつ', 250 - i * 14 - (b === 'L11x' ? (t - at(S, 'L11x', 0)) * 8 : 0), 40 + (i % 3) * 22, i % 2 ? '#a8a8b4' : '#e8e8f0', 16, '#000000');
    actor(c, TAKUMI, 70, 152, t, 'surprise', { t0: at(S, 'L11', 0), k: 'k', noMark: false });
    if (b === 'L11x' && after(S, t, 'L11x', 2)) cap(c, '少しずつ、近づいてくる', 124, '#f8c8c8');
    return { z: 1.04 + 0.05 * sg(t, at(S, 'L11', 0), S.dur), fx: 170, fy: 90 };
  }
};

/* ---- UG: the windows light up — running out; one light after another; a figure in every window; the car will not start (moves: the run, the windows, the key) ---- */
const UG = {
  name: '窓の明かり', ch: '窓の明かり', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L12x', 'L13', 'K3']);
    if (b === 'K3') return KC(c, t, { fear: true, bg: ['#1c0c10', '#4c1c24'] });
    if (b === 'L12') {
      const t0 = at(S, 'L12', 0); village(c, t, { lit: Math.floor(sg(t, at(S, 'L12', 4), at(S, 'L12', 6) + 1) * 8) });
      if (!after(S, t, 'L12', 2)) [TAKUMI, KENJI, YUI].forEach((st, i) => actor(c, st, 120 + i * 26 + (t - t0) * 40, 152, t, 'run', { t0, k: 'r' + i, seed: i, noMark: true }));
      else [TAKUMI, KENJI, YUI].forEach((st, i) => actor(c, st, 250 + i * 20, 152, t, 'fear', { k: 'f' + i, seed: i, flip: true, noMark: i !== 0 }));
      if (after(S, t, 'L12', 7)) cap(c, '誰もいないはずの村に', 46, '#f8c8c8');
      return { z: 1.02 + 0.04 * sg(t, at(S, 'L12', 2), S.dur), fx: 150, fy: 100 };
    }
    if (b === 'L12x') { village(c, t, { lit: 8, faces: true }); cap(c, 'ひとつの窓に、ひとりずつ', 46, '#f8c8c8'); return { z: 1.04 + 0.1 * sg(t, at(S, 'L12x', 0), at(S, 'L13', 0)), fx: 116, fy: 92 }; }
    // L13: running through the torii; in the car; the key
    if (!after(S, t, 'L13', 2)) { mountainRoad(c, t, {}); torii(c, 240, 140, { skull: true }); const t0 = at(S, 'L13', 0); [TAKUMI, KENJI, YUI].forEach((st, i) => actor(c, st, 250 - i * 20 - (t - t0) * 50, 152, t, 'run', { t0, k: 'q' + i, seed: i, flip: true, noMark: true })); car(c, 60, 148, t, { dark: true }); return { z: 1.03, fx: 160, fy: 110 }; }
    c.save(); c.translate(0, -34); carInside(c, t, {}); const turn = Math.floor(t * 3) % 2; R(c, 124, 132, 22, 16, '#20202a'); R(c, 132, 138, 6, 6, '#0c0c10'); R(c, 133 + turn, 134, 4, 10, '#c8c8d0'); R(c, 134 + turn, 144, 2, 6, '#a8a8b0'); // ignition and key, turning
    R(c, 140 + turn, 136, 14, 9, '#e8c4a0'); R(c, 140 + turn, 136, 14, 2, '#c8a07c'); R(c, 154 + turn, 138, 20, 7, '#c8a45c'); // Kenji's hand on the key
    if (turn) glow(c, 60, 60, 40, 30, '#f8e8b0', 0.06); c.restore(); R(c, 0, 206, W, 34, '#16161c');
    cap(c, 'エンジンが、かからない', 46, '#f8c8c8');
    return { z: 1.04, fx: 120, fy: 120 };
  }
};

/* ---- UH: the hands — prints spreading on the glass; they are on the inside; away down the road; dawn, no marks (moves: the prints multiply, the trees race, the sunrise) ---- */
const UH = {
  name: '赤い手', ch: '赤い手', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L14x', 'L15', 'L16']);
    if (b === 'L14') { const n = after(S, t, 'L14', 3) ? 1 + Math.floor((t - at(S, 'L14', 3)) * 3) : (after(S, t, 'L14', 0) ? 1 : 0) + (after(S, t, 'L14', 1) ? 1 : 0) + (after(S, t, 'L14', 2) ? 1 : 0); carInside(c, t, { hands: Math.min(12, n) }); const sh = t - at(S, 'L14', 0) < 4 && (fr(t * 1.2) < 0.1) ? 2 : 0; if (after(S, t, 'L14', 3)) cap(c, '赤い手のあとが、増えていく', 46, '#f8c8c8'); return { z: 1.04, fx: 220 + sh, fy: 90 }; }
    if (b === 'L14x') { carInside(c, t, { hands: 12, inside: true }); dim(c, 0.2 * sg(t, at(S, 'L14x', 0), at(S, 'L14x', 2)), '#2c0408'); if (after(S, t, 'L14x', 1)) cap(c, 'ガラスの、内側', 46, '#f8b0b0'); return { z: 1.04 + 0.1 * sg(t, at(S, 'L14x', 0), at(S, 'L14x', 2) + 1), fx: 230, fy: 84 }; }
    if (b === 'L15') { if (!after(S, t, 'L15', 2)) { mountainRoad(c, t, { v: 220 }); car(c, 160, 148, t, { v: 1, lights: true, dark: true }); return { z: 1.03, fx: 160, fy: 120 }; } town(c, t, {}); car(c, 100 + (t - at(S, 'L15', 2)) * 8, 148, t, { lights: true, dark: true }); cap(c, 'ふもとの町の明かり', 46); return { z: 1.03, fx: 160, fy: 110 }; }
    town(c, t, { dawn: true }); car(c, 160, 148, t, {}); actor(c, TAKUMI, 222, 150, t, 'look', { k: 'd', t0: at(S, 'L16', 0) }); actor(c, YUI, 250, 150, t, 'sad', { k: 'e', flip: true }); actor(c, KENJI, 100, 150, t, 'think', { k: 'f' });
    if (after(S, t, 'L16', 1)) cap(c, '何の跡も、なかった', 46);
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- UI: the photo — the road by day ends in grass, no torii; the inn, the photo, the white faces; deleted, it comes back (moves: grass waving, the faces fade in, the delete) ---- */
const UI = {
  name: 'あの一枚', ch: 'あの一枚', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'K4', 'L18x', 'L19']);
    if (b === 'K4') return KC(c, t, { fear: true, bg: ['#141018', '#2c2434'] });
    if (b === 'L17') { mountainRoad(c, t, { day: true, v: after(S, t, 'L17', 3) ? 0 : 20 }); if (after(S, t, 'L17', 3)) { for (let i = 0; i < 40; i++) { const x = 140 + (i * 13 % 180), h = 10 + (i * 7 % 16); L(c, x, 150, x + Math.sin(t * 2 + i) * 3, 150 - h, '#4c6c34', 2); } cap(c, '鳥居は、どこにもない', 46); } [TAKUMI, KENJI, YUI].forEach((st, i) => actor(c, st, 60 + i * 24, 150, t, after(S, t, 'L17', 3) ? 'look' : 'walk', { k: 'g' + i, seed: i, t0: at(S, 'L17', 0), noMark: i !== 1 })); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L18') { R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 120, W, 70, '#8c7c5c'); for (let i = 0; i < 6; i++) R(c, i * 56, 120, 1, 70, '#7c6c4c'); R(c, 40, 30, 70, 50, '#1c2030'); R(c, 74, 30, 2, 50, '#5c4c3c'); actor(c, KENJI, 150, 150, t, 'idle', { k: 'h' }); actor(c, TAKUMI, 200, 150, t, 'idle', { k: 'i', flip: true }); E(c, 164, 112, 8, 5, DA('#a8c0f8', 0.4)); cap(c, '宿の部屋', 46); return { z: 1.03, fx: 170, fy: 110 }; }
    if (b === 'L18x') { const nf = Math.floor(27 * sg(t, at(S, 'L18x', 3), at(S, 'L18x', 4) + 1)); phone(c, t, { mode: 'photo', faces: nf }); if (after(S, t, 'L18x', 4)) cap(c, '何十もの、白い顔', 124, '#f8c8c8'); return { z: 1.04 + 0.2 * sg(t, at(S, 'L18x', 3), at(S, 'L18x', 5) + 1), fx: 160, fy: 96 }; }
    // L19: delete — and it comes back
    const k = sg(t, at(S, 'L19', 0), at(S, 'L19', 1)); phone(c, t, { mode: 'photo', faces: after(S, t, 'L19', 2) || k < 0.5 ? 27 : 0 });
    if (k > 0 && !after(S, t, 'L19', 2)) { c.save(); c.globalAlpha = Math.min(1, k * 2); R(c, 108, 16, 104, 124, '#000000'); TX(c, '削除しました', 120, 72, '#e8e8f0', 12, null); c.restore(); }
    if (after(S, t, 'L19', 2)) cap(c, '次の朝には、元に戻っていた', 124, '#f8c8c8');
    return { z: 1.04, fx: 160, fy: 90 };
  }
};

/* ---- UJ: a month later — Yui's message; the empty room: one hand print inside the glass, the phone, the calendar; one more face (moves: the messages pile up, the circle, the faces) ---- */
const UJ = {
  name: 'ひと月後', ch: 'ひと月後', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'Y3', 'L21', 'L21y', 'L21x']);
    if (b === 'Y3') return YC(c, t, { fear: true });
    if (b === 'L20') { phone(c, t, { mode: 'msg', n: 1 + Math.floor(sg(t, at(S, 'L20', 1), at(S, 'L20', 2) + 1) * 2), bg: '#1c1c24' }); cap(c, 'ひと月後', 46); return { z: 1.04, fx: 160, fy: 80 }; }
    if (b === 'L21') {
      if (after(S, t, 'L21', 8)) { phone(c, t, { mode: 'photo', faces: 27 }); cap(c, '開いたままの、あの写真', 124, '#f8c8c8'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L21', 8), S.dur), fx: 160, fy: 90 }; }
      R(c, 0, 0, W, H, '#c8bca8'); R(c, 0, 0, W, 10, '#b8ac98'); VG(c, 200, 30, 80, 70, ['#6c8cb0', '#a8c0d8']); R(c, 200, 30, 80, 2, '#6c5c4c'); R(c, 238, 30, 2, 70, '#6c5c4c'); R(c, 0, 132, W, 60, '#a88c68');
      R(c, 50, 104, 90, 6, '#6c5440'); R(c, 54, 110, 4, 22, '#5c4430'); R(c, 132, 110, 4, 22, '#5c4430'); R(c, 92, 100, 14, 4, '#1c1c24'); if (after(S, t, 'L21', 7)) glow(c, 99, 101, 16, 8, '#a8c0f8', 0.4);
      calendar(c, 170, 70, false);
      if (after(S, t, 'L21', 3)) handPrint(c, 256, 58, 1.2);
      actor(c, TAKUMI, 160, 152, t, after(S, t, 'L21', 1) ? 'look' : 'walk', { k: 'z', t0: at(S, 'L21', 0) }); actor(c, YUI, 186, 152, t, 'fear', { k: 'y' });
      if (after(S, t, 'L21', 1)) cap(c, '誰もいない', 46); if (after(S, t, 'L21', 3)) cap(c, '内側に、赤い手のあと', 70, '#f8c8c8');
      return { z: 1.03 + 0.05 * sg(t, at(S, 'L21', 2), at(S, 'L21', 4)), fx: 180, fy: 90 };
    }
    if (b === 'L21y') { calendarClose(c, t, { circle: at(S, 'L21y', 1), new: true, title: '7月', wall: '#c8bca8' }); if (after(S, t, 'L21y', 2)) cap(c, 'あの村と、同じ日付', 124, '#f8c8c8'); return { z: 1.03 + 0.05 * sg(t, at(S, 'L21y', 0), S.dur), fx: 184, fy: 96 }; }
    // L21x: the white faces; one more at the front
    phone(c, t, { mode: 'photo', faces: 27, front: after(S, t, 'L21x', 2) });
    if (after(S, t, 'L21x', 3)) { c.save(); c.globalAlpha = sg(t, at(S, 'L21x', 3), at(S, 'L21x', 3) + 1); blit(c, whiteFace({ kenji: true }), 270, 60, 24, 24, { s: 1.0 }); c.restore(); plate(c, 64, 116, '見覚えのある顔', '#f8b0b0'); }
    return { z: 1.04 + 0.10 * sg(t, at(S, 'L21x', 1), at(S, 'L21x', 3)), fx: 160, fy: 104 };
  }
};

/* ---- UK: what is true — the story ends; the ruined village said to be the model; no record of a case; Sugisawa is a common place name; a shadow of another case (moves: the stamp, the signs, the slow pan) ---- */
const UK = {
  name: '噂の正体', ch: '噂の正体', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L23y', 'L23x']);
    if (b === 'L22') { R(c, 0, 0, W, H, '#0c0a10'); glow(c, 160, 90, 80, 60, '#f8c868', 0.2); E(c, 160, 96, 5, 9, '#f8d888'); E(c, 160, 98, 3, 5, '#fff8e0'); R(c, 157, 104, 6, 26, '#e8e0d0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L23') { mapAomori(c, t, { blank: true }); if (after(S, t, 'L23', 1)) cap(c, '廃村は、実際にあった？', 46); if (after(S, t, 'L23', 2)) stamp(c, t, at(S, 'L23', 3), 210, 110, '記録なし', 100, '#3c3c7c'); return { z: 1.03, fx: 160, fy: 84 }; }
    if (b === 'L23y') { bgF(c, '#1c2420'); for (let i = 0; i < 4; i++) { const x = 50 + i * 66, y = 70 + (i % 2) * 20; R(c, x + 18, y + 20, 3, 50, '#5c5c5c'); R(c, x, y, 40, 22, '#2c5c8c'); R(c, x + 1, y + 1, 38, 20, '#3c6c9c'); TX(c, '杉沢', x + 4, y + 3, '#ffffff', 16, null); } cap(c, '杉沢という地名は、各地に', 46); if (after(S, t, 'L23y', 1)) cap(c, '噂とは関わりのない土地', 134); return { z: 1.02 + 0.02 * Math.sin(t * 0.4), fx: 160, fy: 96 }; }
    bgF(c, '#1c1814'); R(c, 70, 30, 180, 110, '#d8d0bc'); R(c, 80, 40, 160, 14, '#5c5448'); for (let i = 0; i < 7; i++) R(c, 84, 62 + i * 10, 150 - (i % 3) * 20, 3, '#8c8474'); c.save(); c.globalAlpha = 0.5; R(c, 70, 30, 180, 110, '#3c2c1c'); c.restore();
    cap(c, '別の土地の、実際の事件の影', 46);
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L23x', 0), S.dur), fx: 160, fy: 86 };
  }
};

/* ---- UM: the ending — a village not on the map; please don't go looking; the torii in the fog; "that is tonight's rumour" (moves: fog, the faint lights, the closing iris) ---- */
const UM = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L24x', 'L25', 'L26']);
    if (b === 'L24' || b === 'L24x') { mapAomori(c, t, { blank: true }); if (after(S, t, 'L24', 0)) cap(c, '地図にない村', 46); if (b === 'L24x' && after(S, t, 'L24x', 1)) cap(c, '今も、探しに行く人がいる', 124); return { z: 1.03, fx: 156, fy: 80 }; }
    if (b === 'L25') { mountainRoad(c, t, { fog: true }); dim(c, 0.3); cap(c, '確かめに、行かないでください', 46, '#f8e8b0'); if (after(S, t, 'L25', 1)) cap(c, '夜の山道・廃村・人の土地', 70, '#c8d8f8'); return { z: 1.02, fx: 160, fy: 100 }; }
    mountainRoad(c, t, { fog: true }); torii(c, 160, 140, { skull: true, sign: true }); for (let i = 0; i < 3; i++) { const p = 0.3 + 0.3 * Math.sin(t * 1.5 + i); R(c, 170 + i * 14, 92 - i * 2, 3, 3, DA('#f8d888', p)); }
    if (after(S, t, 'L26', 2) && t < S.tEnd) cap(c, '地図から消えた村の、入口', 46);
    return { z: 1.02 + 0.06 * sg(t, at(S, 'L26', 0), S.tEnd), fx: 160, fy: 100 };
  }
};

/* ---- short / TikTok ---- */
const SS1 = { name: '鳥居', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (!after(S, t, 'S1', 3)) { signClose(c, t, Math.max(0.45, sg(t, 0, at(S, 'S1', 2) + 0.4))); return { z: 1.06, fx: 160, fy: 86 }; } mountainRoad(c, t, { fog: true }); torii(c, 160, 140, { s: 1.3, skull: true }); const t0 = at(S, 'S1', 3); [TAKUMI, KENJI, YUI].forEach((st, i) => withLight(c, st, 80 + i * 22 + (t - t0) * 24, 150, t, 'walk', { t0, k: 's' + i, seed: i, noMark: true })); return { z: 1.04, fx: 160, fy: 104 }; } };
const SST = { name: '明かり', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { village(c, t, { lit: Math.floor(sg(t, at(S, 'T2', 1), at(S, 'T2', 3) + 0.6) * 8), faces: after(S, t, 'T2', 3) }); return { z: 1.04 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 96 }; } };
const SS2 = { name: '山道', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { mountainRoad(c, t, { fog: true, v: 16 }); car(c, 70, 148, t, { lights: true, dark: true }); const k = sg(t, at(S, 'S2', 0), at(S, 'S2', 1)); c.save(); c.globalAlpha = k; torii(c, 220, 140, { sign: after(S, t, 'S2', 1) }); c.restore(); return { z: 1.03 + 0.06 * sg(t, 0, S.dur), fx: 200, fy: 100 }; } };
