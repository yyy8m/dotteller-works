/* ================= 都市伝説 #015 ヤマノケ: scenes =================
   Every scene keeps something moving: fog drifts, the white thing hops, trees pass, candles flicker. Nothing violent is shown. */
const HC = (c, t, o = {}) => closeUp(c, t, harukiFace({ blink: o.fear ? 0 : blinkOf(t, 5), fear: o.fear, evil: o.evil, hush: o.hush }), { bg: o.bg || ['#101820', '#2c3c4c'], spk: o.spk || 'haruki' });
const MC = (c, t, o = {}) => closeUp(c, t, miyuFace({ blink: o.shut || o.blank ? 0 : blinkOf(t, 4), fear: o.fear, shut: o.shut, blank: o.blank, smile: o.smile }), { bg: o.bg || ['#1c1820', '#4c3c4c'], spk: 'miyu' });
const JC = (c, t) => closeUp(c, t, jushokuFace({ blink: blinkOf(t, 6) }), { bg: ['#1c140c', '#4c3c24'], spk: 'jushoku', glow: '#f8d888' });
const YC = (c, t) => closeUp(c, t, yamaFace({ grin: true }), { bg: ['#020306', '#141c24'], spk: 'yama' });
// the rumour / remembered parts: an old-photo look — colour drained to brown, darker edges
const sepia = (c, a = 0.3, t = 0) => { c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = 0.9; R(c, 0, 0, W, H, '#808080'); c.globalCompositeOperation = 'color'; c.globalAlpha = 0.75; R(c, 0, 0, W, H, '#a8844c'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 0.35; R(c, 0, 0, W, 10, '#1c140c'); R(c, 0, 158, W, 32, '#1c140c'); R(c, 0, 0, 12, H, '#1c140c'); R(c, 308, 0, 12, H, '#1c140c'); c.restore(); };
const nightRoad = (c, t, o = {}) => { mountainRoad(c, t, { v: o.v || 0 }); if (o.fog) fog(c, t, o.fog, 70); };

/* ---- YZ: cold open — the white thing in the headlights; it hops closer; the name ---- */
const YZ = {
  name: '白いもの', ch: '噂', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0') { windshield(c, t, { fog: 0.5, yama: { d: 0.15 + 0.1 * sg(t, 0, at(S, 'C1', 0)), hop: 0 }, nav: 'off' }); if (after(S, t, 'C0', 2)) cap(c, '頭のない、白いもの', 46, '#e8ecf8'); return { z: 1.02 + 0.06 * sg(t, 0, at(S, 'C1', 0)), fx: 160, fy: 80 }; }
    if (b === 'C1') { nightRoad(c, t, { fog: 0.8 }); const k = sg(t, at(S, 'C1', 0), at(S, 'C1', 3) + 1); yama(c, lerp(300, 170, k), 146, t, { s: 1.1 }); car(c, 70, 150, t, { lights: true, dark: true }); if (after(S, t, 'C1', 1)) cap(c, '一本の足で、跳ねてくる', 46, '#e8ecf8'); return { z: 1.03 + 0.04 * k, fx: 170, fy: 110 }; }
    bgF(c, '#06080c'); fog(c, t, 0.6, 30); yama(c, 160, 168, t, { s: 1.7, grin: after(S, t, 'C2', 1), hop: 0.8 });
    if (after(S, t, 'C2', 0)) cap(c, '人の体に、入りこむ', 46, '#e8ecf8');
    if (after(S, t, 'C2', 1)) stamp(c, t, at(S, 'C2', 1) - 0.1, 236, 120, 'ヤマノケ', 96, '#c81818');
    return { z: 1.02 + 0.04 * sg(t, at(S, 'C2', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- YA: the rumour (sepia) — a father and daughter on the night road; the engine dies; the white thing in the trees, "テン、ソウ、メツ" ---- */
const YA = {
  name: '噂の中身', ch: '噂の中身', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x']);
    if (b === 'L1') { if (after(S, t, 'L1', 3) && !after(S, t, 'L1', 6)) { oldRide(c, t, {}); sepia(c); cap(c, '父と娘、夜の山道', 46); return { z: 1.02 + 0.04 * sg(t, at(S, 'L1', 3), at(S, 'L1', 6)), fx: 160, fy: 100 }; } const stop = after(S, t, 'L1', 8); nightRoad(c, t, { v: stop ? 0 : 30 }); car(c, 150, 150, t, { lights: !stop, dark: true, v: stop ? 0 : 1 }); sepia(c); cap(c, stop ? 'エンジンが、止まる' : 'よく語られる、噂の形', 46); return { z: 1.03, fx: 150, fy: 110 }; }
    nightRoad(c, t, { fog: 0.5 }); car(c, 110, 150, t, { dark: true }); yama(c, lerp(280, 220, sg(t, at(S, 'L1x', 0), S.dur)), 140, t, { s: 0.8 }); sepia(c);
    if (after(S, t, 'L1x', 2)) { cap(c, 'テン、ソウ、メツ', 46, '#e8ecf8'); } else cap(c, '林の奥から', 46);
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L1x', 0), S.dur), fx: 200, fy: 110 };
  }
};

/* ---- YB: the father shuts his eyes; it passes; the daughter: "はいれた、はいれた" ---- */
const YB = {
  name: 'はいれた', ch: 'はいれた', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L2x']);
    if (b === 'L2') { if (!after(S, t, 'L2', 2)) { oldRide(c, t, { father: 'shut', girl: 'open', fog: 0.3 }); sepia(c); cap(c, '目をつぶり、息を殺す', 46); return { z: 1.02 + 0.04 * sg(t, at(S, 'L2', 0), at(S, 'L2', 2)), fx: 200, fy: 100 }; } nightRoad(c, t, { fog: 0.5 }); car(c, 150, 150, t, { dark: true }); const k = sg(t, at(S, 'L2', 2) - 1.2, at(S, 'L2', 3)); yama(c, lerp(110, 20, k), 140, t, { s: 0.8, a: 1 - k }); sepia(c); cap(c, 'もう、見えない', 46); return { z: 1.03, fx: 150, fy: 110 }; }
    oldRide(c, t, { girl: 'down', father: 'open' }); sepia(c);
    if (after(S, t, 'L2x', 2)) { const s = textSpr('はいれた、はいれた', 16, '#e8d8c8'); c.save(); c.translate(150, 56); c.scale(1.5, 1.5); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); c.drawImage(s, -s.width / 2, -9); c.restore(); }
    else cap(c, 'うつむいたまま', 46);
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L2x', 0), S.dur), fx: 110, fy: 110 };
  }
};

/* ---- YC: the temple; "within 49 days"; the name; "a new story" ---- */
const YCs = {
  name: '山の怪', ch: '山の怪', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L3x', 'L4']);
    if (b === 'L3') { if (!after(S, t, 'L3', 4)) { temple(c, t, {}); sepia(c); cap(c, '山のふもとの寺', 46); return { z: 1.03, fx: 160, fy: 100 }; } dayCount(c, t, 49); sepia(c, 0.2); cap(c, '49日のうちに', 124); return { z: 1.03 + 0.03 * sg(t, at(S, 'L3', 4), at(S, 'L3x', 0)), fx: 160, fy: 80 }; }
    if (b === 'L3x') { bgF(c, '#06080c'); fog(c, t, 0.5, 30); yama(c, 160, 168, t, { s: 1.5, hop: 0.7 }); if (after(S, t, 'L3x', 0)) stamp(c, t, at(S, 'L3x', 0) + 0.2, 236, 110, '山の怪', 88, '#c81818'); if (after(S, t, 'L3x', 3)) cap(c, 'その後は、誰も知らない', 46, '#c8c8d8'); return { z: 1.02 + 0.03 * Math.sin(t * 0.4), fx: 160, fy: 110 }; }
    passGate(c, t, {}); hokora(c, 236, 140, 1); cap(c, 'ここから、新しい話', 46, '#f8e8b0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L4', 0), S.dur), fx: 200, fy: 110 };
  }
};

/* ---- YD: summer, brother & sister drive to grandma's; the expressway at dusk; "a shortcut" ---- */
const YD = {
  name: '祖母の家へ', ch: '夏の終わり', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L5x', 'H1']);
    if (b === 'L5') { if (!after(S, t, 'L5', 2)) { mountainRoad(c, t, { day: true, v: 40 }); car(c, 130, 150, t, { v: 1, col: '#c8c4bc' }); cap(c, '大学2年のハルキ', 46); return { z: 1.02, fx: 140, fy: 110 }; } twoInCar(c, t, { miyu: 'open', haruki: 'open' }); cap(c, '中学生の妹、ミユ', 46); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L5x') { const dusk = after(S, t, 'L5x', 2); if (dusk) { VG(c, 0, 0, W, 150, ['#3c3c5c', '#8c6c6c', '#e8a87c']); for (let i = 0; i < 6; i++) PF(c, [i * 70 - 40, 130, i * 70 + 20, 70 + (i % 3) * 12, i * 70 + 80, 130], '#2c2c3c'); R(c, 0, 126, W, 64, '#3c3c40'); R(c, 0, 140, W, 2, '#e8e0c8'); car(c, 120 + (t % 6) * 4, 156, t, { v: 1, lights: true }); cap(c, '日が、暮れかけていた', 46); } else { mountainRoad(c, t, { day: true, v: 40 }); car(c, 130, 150, t, { v: 1 }); cap(c, '兄と妹だけの、ドライブ', 46); } return { z: 1.02 + 0.03 * sg(t, at(S, 'L5x', 0), S.dur), fx: 150, fy: 110 }; }
    HC(c, t, {}); return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- YE: the pass — the old sign "no passage at night", the mossy shrine; Miyu: "let's not"; he steps on it ---- */
const YE = {
  name: '峠の入口', ch: '峠の入口', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'M1', 'L6x']);
    if (b === 'L6') { passGate(c, t, { lights: true }); motes(c, t, '#f8d8a8', 6); if (after(S, t, 'L6', 3)) cap(c, '苔むした、小さな祠', 124, '#f8e8b0'); else if (after(S, t, 'L6', 1)) cap(c, '夜間の通行は、ご遠慮ください', 124, '#f8c8c8'); return { z: 1.03 + 0.05 * sg(t, at(S, 'L6', 0), at(S, 'M1', 0)), fx: after(S, t, 'L6', 3) ? 230 : 90, fy: 100 }; }
    if (b === 'M1') { MC(c, t, { fear: true }); return { z: 1.02, fx: 160, fy: 96 }; }
    passGate(c, t, { night: true, lights: true }); const k = sg(t, at(S, 'L6x', 0), S.dur); car(c, lerp(40, 160, k), 170 - k * 20, t, { v: 1, lights: true, dark: true, s: 1 }); return { z: 1.03 + 0.05 * k, fx: 160, fy: 120 };
  }
};

/* ---- YF: fog falls; the nav screen dies; the radio hisses; the engine stops; no signal ---- */
const YF = {
  name: '霧', ch: '霧の峠道', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L7x', 'L8']);
    if (b === 'L7') { const f = sg(t, at(S, 'L7', 0), at(S, 'L7', 2)); windshield(c, t, { fog: f, v: 30, nav: after(S, t, 'L7', 3) ? 'off' : 'on' }); if (after(S, t, 'L7', 3)) cap(c, 'カーナビが、消えた', 46); else cap(c, '急に、霧が出てきた', 46); return { z: 1.02 + 0.04 * f, fx: 160, fy: 80 }; }
    if (b === 'L7x') { if (!after(S, t, 'L7x', 1)) { radio(c, t, true); return { z: 1.04, fx: 160, fy: 84 }; } windshield(c, t, { fog: 1, v: 0, nav: 'off' }); cap(c, 'エンジンが、止まった', 46, '#f8c8c8'); return { z: 1.03, fx: 160, fy: 80 }; }
    bgF(c, '#06060a'); R(c, 120, 20, 80, 130, '#1c1c24'); R(c, 124, 28, 72, 112, '#0c0c14'); glow(c, 160, 84, 60, 60, '#5c6c9c', 0.2); TX(c, '圏外', 144, 70, '#c81818', 16, null); for (let i = 0; i < 4; i++) R(c, 136 + i * 12, 120 - i * 6, 8, 6 + i * 6, '#1c1c22'); L(c, 140, 96, 156, 112, '#c81818', 2); L(c, 156, 96, 140, 112, '#c81818', 2);
    if (after(S, t, 'L8', 0) && !after(S, t, 'L8', 2)) cap(c, 'キーを回しても、かからない', 46); if (after(S, t, 'L8', 3)) cap(c, '霧と、黒い林だけ', 46);
    return { z: 1.03 + 0.03 * Math.sin(t * 0.5), fx: 160, fy: 84 };
  }
};

/* ---- YG: silence; a white light in the trees; it hops closer; the voice "テン。ソウ。メツ。" ---- */
const YG = {
  name: '跳ねてくる', ch: '白いもの', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8x', 'L9', 'L9x', 'L10', 'Y1']);
    if (b === 'L8x') { sideWin(c, t, { hand: true }); motes(c, t, '#c8d0d8', 8); cap(c, '虫の声も、風の音も、しない', 46); return { z: 1.02 + 0.03 * sg(t, at(S, 'L8x', 0), at(S, 'L9', 0)), fx: 160, fy: 84 }; }
    if (b === 'L9') { if (after(S, t, 'L9', 1)) { forestGlow(c, t, 0.6 + 0.4 * Math.sin(t * 3)); return { z: 1.03 + 0.06 * sg(t, at(S, 'L9', 1), at(S, 'L9x', 0)), fx: 170, fy: 96 }; } windshield(c, t, { fog: 0.8, nav: 'off', yama: { d: 0.05, hop: 0, a: 0.4 + 0.4 * Math.sin(t * 3) } }); return { z: 1.04 + 0.04 * sg(t, at(S, 'L9', 0), at(S, 'L9x', 0)), fx: 160, fy: 70 }; }
    if (b === 'L9x') { const k = sg(t, at(S, 'L9x', 0), S.dur * 0.7); windshield(c, t, { fog: 0.8, nav: 'off', yama: { d: 0.05 + k * 0.3 } }); if (after(S, t, 'L9x', 2)) cap(c, 'ぴょん。ぴょん。', 46, '#e8ecf8'); return { z: 1.04 + 0.04 * k, fx: 160, fy: 76 }; }
    if (b === 'L10') { nightRoad(c, t, { fog: 1 }); car(c, 90, 150, t, { lights: true, dark: true }); yama(c, 230, 146, t, { s: 1.0 }); return { z: 1.03, fx: 180, fy: 110 }; }
    YC(c, t); return { z: 1.02 + 0.03 * sg(t, at(S, 'Y1', 0), S.dur), fx: 160, fy: 96 };
  }
};
YG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L10', 0) - 0.4, at(S, 'Y1', 0) + 2.4]; };

/* ---- YH: "shut your eyes"; Miyu shuts hers — Haruki can't; it stands at the bumper: no head, a face on the chest, a grin ---- */
const YH = {
  name: '目を閉じろ', ch: '目を閉じろ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10x', 'H2', 'L11', 'L11x']);
    if (b === 'L10x') { if (!after(S, t, 'L10x', 1)) { twoInCar(c, t, { miyu: 'fear', haruki: 'fear', fog: 0.5 }); return { z: 1.02, fx: 160, fy: 100 }; } farmhouse(c, t, { lit: true }); sepia(c, 0.4); cap(c, '祖母から聞いた話', 46); if (after(S, t, 'L10x', 3)) cap(c, '目を閉じて、声を出すな', 70, '#f8e8b0'); if (after(S, t, 'L10x', 5)) cap(c, '入るな、と念じろ', 94, '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'H2') { HC(c, t, { fear: true }); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L11') { twoInCar(c, t, { miyu: 'shut', haruki: after(S, t, 'L11', 1) ? 'fear' : 'open', fog: 0.5 }); if (after(S, t, 'L11', 2)) cap(c, '兄は、閉じられなかった', 46, '#f8c8c8'); else cap(c, '妹は、目を閉じた', 46); return { z: 1.02 + 0.04 * sg(t, at(S, 'L11', 0), at(S, 'L11x', 0)), fx: after(S, t, 'L11', 1) ? 220 : 100, fy: 100 }; }
    const k = sg(t, at(S, 'L11x', 0), at(S, 'L11x', 1)); windshield(c, t, { fog: 0.6, nav: 'off', shut: true, yama: { d: 0.4 + 0.35 * k, hop: after(S, t, 'L11x', 0) ? 0 : 1.2, grin: after(S, t, 'L11x', 4) } });
    if (after(S, t, 'L11x', 4)) cap(c, 'にたりと、笑った', 124, '#f8c8c8'); else if (after(S, t, 'L11x', 2)) cap(c, '胸に、大きな顔', 124, '#e8ecf8');
    return { z: 1.03 + 0.05 * k, fx: 160, fy: 76 };
  }
};

/* ---- YI: it circles the car; the hopping stops at his window — the white face right beside him; "入るな。入るな。入るな。" ---- */
const YI = {
  name: '窓の外', ch: '窓の外', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L12x']);
    if (b === 'L12') {
      if (!after(S, t, 'L12', 2)) { nightRoad(c, t, { fog: 0.8 }); car(c, 160, 150, t, { dark: true }); const a = (t - at(S, 'L12', 0)) * 0.9; yama(c, 160 + Math.cos(a) * 58, 150 + Math.sin(a) * 6, t, { s: 0.9 }); return { z: 1.03, fx: 160, fy: 110 }; }
      const k = sg(t, at(S, 'L12', 3), at(S, 'L12', 4) + 0.6); sideWin(c, t, { face: k, grin: false }); return { z: 1.03 + 0.06 * k, fx: 160, fy: 84 };
    }
    HC(c, t, { fear: true, hush: true }); const n = Math.min(3, Math.floor(sg(t, at(S, 'L12x', 2), at(S, 'L12x', 4) + 0.6) * 3 + (after(S, t, 'L12x', 2) ? 1 : 0)));
    for (let i = 0; i < n; i++) plate(c, 40 + i * 76, 46, '入るな', '#f8e8b0'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L12x', 0), S.dur), fx: 160, fy: 96 };
  }
};
YI.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L12', 3) - 0.6, at(S, 'L12', 4) + 0.4]; };

/* ---- YJ (after the midpoint pause): the fog lifts, the engine starts; grandma's house at 1 a.m.; he looks at the passenger seat ---- */
const YJ = {
  name: '霧が晴れて', ch: '霧が晴れて', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L13x']);
    if (b === 'L13') { const f = 1 - sg(t, at(S, 'L13', 0) - 0.4, at(S, 'L13', 1)), go = after(S, t, 'L13', 3); windshield(c, t, { fog: f, nav: go ? 'on' : 'off', v: go ? 30 : 0 }); if (go) cap(c, 'エンジンが、かかった', 46); else if (after(S, t, 'L13', 1)) cap(c, '霧が、晴れていた', 46); return { z: 1.03, fx: 160, fy: 80 }; }
    if (!after(S, t, 'L13x', 2)) { farmhouse(c, t, { car: sg(t, at(S, 'L13x', 0), at(S, 'L13x', 1) + 1) }); cap(c, '夜中の一時すぎ', 46); return { z: 1.02, fx: 160, fy: 110 }; }
    twoInCar(c, t, { miyu: 'blank', haruki: 'open' }); if (after(S, t, 'L13x', 3)) cap(c, 'ここから、始まった', 46, '#f8c8c8'); return { z: 1.02 + 0.05 * sg(t, at(S, 'L13x', 2), S.dur), fx: 100, fy: 100 };
  }
};

/* ---- YK: Miyu silent, head bowed — "はいれた。はいれた。"; the next days: not eating, sitting on the engawa at night facing the mountain, one-legged hops; humming the words ---- */
const YK = {
  name: 'ミユの様子', ch: 'ミユの様子', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'M2', 'L15', 'L15x', 'L15y']);
    if (b === 'L14') { washitsu(c, t, { miyuAct: 'sad', soboAct: after(S, t, 'L14', 1) ? 'call' : 'look' }); if (after(S, t, 'L14', 3)) cap(c, '口が、小さく動いている', 46); return { z: 1.03 + 0.05 * sg(t, at(S, 'L14', 0), at(S, 'M2', 0)), fx: 140, fy: 120 }; }
    if (b === 'M2') { MC(c, t, { blank: true, bg: ['#0c0c10', '#2c2430'] }); return { z: 1.02 + 0.04 * sg(t, at(S, 'M2', 0), at(S, 'L15', 0)), fx: 160, fy: 96 }; }
    if (b === 'L15') { if (!after(S, t, 'L15', 2)) { washitsu(c, t, { miyuAct: 'idle', soboAct: 'nod' }); c.save(); c.globalAlpha = 0.15; R(c, 0, 0, W, H, '#f8f0d8'); c.restore(); cap(c, '何も、覚えていない', 46); return { z: 1.02, fx: 150, fy: 120 }; } MC(c, t, { blank: true, bg: ['#1c1c24', '#3c3c4c'] }); cap(c, '少しずつ、変わっていく', 46); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L15x') {
      if (after(S, t, 'L15x', 4)) { bgF(c, '#1c1814'); R(c, 0, 150, W, 40, '#3c3428'); const h = Math.abs(Math.sin(t * 3)) * 8; c.save(); c.translate(0, -h); actor(c, MIYU, 160, 156, t, 'idle', { k: 'hop', seed: 5, noMark: true }); c.restore(); cap(c, '片足で、ぴょん、と', 46); return { z: 1.03, fx: 160, fy: 120 }; }
      farmhouse(c, t, { girl: after(S, t, 'L15x', 1) }); if (after(S, t, 'L15x', 1)) { cap(c, '夜中、山のほうを見ている', 46); } else cap(c, 'ごはんを、食べない', 46); return { z: 1.03 + 0.04 * sg(t, at(S, 'L15x', 0), at(S, 'L15x', 4)), fx: 150, fy: 110 };
    }
    MC(c, t, { blank: true, bg: ['#0c0c10', '#2c2430'] }); if (after(S, t, 'L15y', 1)) plate(c, 40, 46, 'テン、ソウ、メツ', '#e8ecf8'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L15y', 0), S.dur), fx: 160, fy: 96 };
  }
};

/* ---- YL: grandma's face changes; the old temple in the cedars; the priest: "something that wants to get into people ... within 49 days"; chanting morning and night ---- */
const YL = {
  name: '山のふもとの寺', ch: '寺', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L16x', 'L17', 'J1', 'L17x']);
    if (b === 'L16') { washitsu(c, t, { miyuAct: 'sad', soboAct: 'surprise' }); cap(c, '祖母は、顔色を変えた', 46); return { z: 1.03, fx: 190, fy: 120 }; }
    if (b === 'L16x') { temple(c, t, {}); motes(c, t, '#e8e0c8', 6); cap(c, 'ふもとの、古い寺', 46); return { z: 1.02 + 0.05 * sg(t, at(S, 'L16x', 0), at(S, 'L17', 0)), fx: 160, fy: 90 }; }
    if (b === 'L17') { temple(c, t, { inside: true }); return { z: 1.03 + 0.04 * sg(t, at(S, 'L17', 0), at(S, 'J1', 0)), fx: 170, fy: 110 }; }
    if (b === 'J1') { JC(c, t); return { z: 1.02, fx: 160, fy: 96 }; }
    temple(c, t, { inside: true, smoke: true }); if (after(S, t, 'L17x', 1)) cap(c, '毎朝、毎晩、お経の声', 46); return { z: 1.03 + 0.03 * Math.sin(t * 0.4), fx: 160, fy: 100 };
  }
};

/* ---- YM: day by day she comes back — eats, laughs; day 49: she runs out of the gate; "ただいま" ---- */
const YM = {
  name: '四十九日', ch: '四十九日', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L18x', 'M3']);
    if (b === 'L18') { const n = Math.max(1, Math.round(1 + 47 * sg(t, at(S, 'L18', 0), lastSe(S) * 0 + at(S, 'L18x', 0)))); dayCount(c, t, n, { bg: '#3c3428' }); if (after(S, t, 'L18', 2)) cap(c, '笑うようになった', 124); else if (after(S, t, 'L18', 1)) cap(c, 'ごはんを、食べるようになり', 124); return { z: 1.03, fx: 160, fy: 80 }; }
    if (b === 'L18x') { if (!after(S, t, 'L18x', 1)) { dayCount(c, t, 49, { bg: '#3c3428' }); return { z: 1.04, fx: 160, fy: 80 }; } temple(c, t, { morning: true }); const k = sg(t, at(S, 'L18x', 1), S.dur); actor(c, MIYU, lerp(160, 138, k), lerp(104, 156, k), t, 'run', { flip: true, k: 'rn', seed: 6, noMark: true }); actor(c, HARUKI, 100, 160, t, 'surprise', { k: 'tg', seed: 7, noMark: true }); return { z: 1.02, fx: 140, fy: 130 }; }
    MC(c, t, { smile: true, bg: ['#5c7c9c', '#a8c8e0'] }); return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- YN: on the way out the priest stops Haruki — "who had their eyes open?"; the flash back (his open eyes); "it gets in through open eyes. Your sister had hers shut."; down the stone steps, Miyu waving ---- */
const YN = {
  name: '住職の問い', ch: '住職の問い', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'J2', 'L19x', 'J3', 'L19y']);
    if (b === 'L19') { temple(c, t, { morning: true }); robe(c, JUSHOKU, 186, 112, { f: -1, flip: true }); actor(c, HARUKI, 140, 116, t, 'look', { k: 'tq', seed: 8, noMark: true }); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'J2') { JC(c, t); return { z: 1.02 + 0.03 * sg(t, at(S, 'J2', 0), S.dur), fx: 160, fy: 96 }; }
    if (b === 'L19x') { twoInCar(c, t, { miyu: 'shut', haruki: 'fear', fog: 0.4 }); sepia(c, 0.25); if (after(S, t, 'L19x', 1)) cap(c, '目を閉じていたのは、ミユだけ', 46, '#f8e8b0'); return { z: 1.02 + 0.05 * sg(t, at(S, 'L19x', 1), at(S, 'J3', 0)), fx: 220, fy: 100 }; }
    if (b === 'J3') { JC(c, t); return { z: 1.04, fx: 160, fy: 96 }; }
    temple(c, t, { morning: true }); const k = sg(t, at(S, 'L19y', 0), S.dur); actor(c, HARUKI, lerp(150, 110, k), lerp(120, 176, k), t, 'walk', { k: 'st', seed: 9, noMark: true }); actor(c, MIYU, 190, 112, t, 'call', { flip: true, k: 'wv', seed: 10, noMark: true }); robe(c, JUSHOKU, 214, 110, { f: -1, flip: true });
    return { z: 1.02, fx: 150, fy: 120 };
  }
};

/* ---- YO (after the truth pause): the mirror — the reflection smiles; he does not; its mouth moves: "はいれた。" ---- */
const YO = {
  name: '鏡', ch: '鏡', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L20x', 'H3']);
    const k = sg(t, at(S, 'L20', 2), at(S, 'L20', 3));
    if (b === 'H3') { HC(c, t, { evil: true, spk: 'harukiY', bg: ['#040406', '#14181c'] }); return { z: 1.02 + 0.06 * sg(t, at(S, 'H3', 0), S.dur), fx: 160, fy: 96 }; }
    mirror(c, t, { k: after(S, t, 'L20', 2) ? 1 : 0 }); if (after(S, t, 'L20', 3)) cap(c, 'ハルキは、笑っていない', 124, '#f8c8c8');
    return { z: 1.03 + 0.07 * sg(t, at(S, 'L20', 0), S.dur) + 0 * k, fx: 160, fy: 84 };
  }
};
YO.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L20x', 0) - 0.6, at(S, 'H3', 0) + 1.2]; };

/* ---- YP: "this story ends here"; mountains in the night, rumours of things met in the mountains all over Japan; the mountain is the world just outside ours ---- */
const YP = {
  name: '山の噂', ch: '山の噂', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L22x']);
    if (b === 'L21') { bgF(c, '#06080c'); fog(c, t, 0.4, 60); motes(c, t); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L22') { nightSky(c, t, 150); for (let i = 0; i < 5; i++) PF(c, [i * 80 - 60, 150, i * 80 + 10, 60 + (i % 2) * 20, i * 80 + 90, 150], ['#0c1410', '#101a14'][i % 2]); R(c, 0, 150, W, 40, '#0c0c0c'); fog(c, t, 0.4, 100); if (after(S, t, 'L22', 1)) cap(c, '日本の各地で、昔から', 46); return { z: 1.02 + 0.03 * sg(t, at(S, 'L22', 0), S.dur), fx: 160, fy: 100 }; }
    passGate(c, t, { night: true }); fog(c, t, sg(t, at(S, 'L22x', 1), at(S, 'L22x', 2)), 60); if (after(S, t, 'L22x', 0)) cap(c, '人が暮らす場所の、すぐ外側', 46); return { z: 1.02 + 0.04 * sg(t, at(S, 'L22x', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- YQ: ending — if your car stops on a night mountain road ... "入るな"; the white thing tiny and far in the fog ---- */
const YQ = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    windshield(c, t, { fog: 0.7, nav: 'off', yama: after(S, t, 'L23', 2) ? { d: 0.08, hop: 1.2, a: 0.8 } : null });
    if (after(S, t, 'L23', 3) && t < S.tEnd) cap(c, '目を閉じて、入るな、と', 46, '#f8e8b0');
    return { z: 1.02 + 0.06 * sg(t, at(S, 'L23', 0), S.tEnd), fx: 160, fy: 80 };
  }
};

/* ---- short / TikTok ---- */
const SS1 = { name: 'ヤマノケ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { nightRoad(c, t, { fog: 0.8 }); car(c, 70, 150, t, { lights: true, dark: true }); yama(c, lerp(225, 185, sg(t, 0, S.dur)), 146, t, { s: 1.15 }); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 180, fy: 110 }; } };
const SST = { name: '目', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { twoInCar(c, t, { miyu: 'shut', haruki: after(S, t, 'T2', 2) ? 'fear' : 'open', fog: 0.5 }); return { z: 1.02 + 0.04 * sg(t, 0, S.dur), fx: after(S, t, 'T2', 2) ? 220 : 100, fy: 100 }; } };
const SS2 = { name: '窓', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const k = sg(t, 0, at(S, 'S2', 2)); sideWin(c, t, { face: k, grin: after(S, t, 'S2', 3) }); return { z: 1.03 + 0.06 * k, fx: 160, fy: 84 }; } };
/* ---- the YouTube Short (40-55 s, Muse 連絡44): the first fact said outright (Z1: the sister came back after 49 days) … the second mystery sent to the main video (Z2: who had his eyes open?) ---- */
const SZ1 = { name: '四十九日', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.4; }, draw(c, t, S) {
  if (!after(S, t, 'Z1', 5)) { MC(c, t, { blank: true, bg: ['#0c0c10', '#2c2430'] }); if (after(S, t, 'Z1', 2)) cap(c, 'はいれた、はいれた', 46, '#f8c8c8'); return { z: 1.02 + 0.04 * sg(t, 0, at(S, 'Z1', 4)), fx: 160, fy: 96 }; }
  if (!after(S, t, 'Z1', 6)) { dayCount(c, t, Math.max(1, Math.round(49 * sg(t, at(S, 'Z1', 5) - 0.3, at(S, 'Z1', 6) - 0.4))), { bg: '#3c3428' }); return { z: 1.04, fx: 160, fy: 80 }; }
  temple(c, t, { morning: true }); const k = sg(t, at(S, 'Z1', 6), S.dur); actor(c, MIYU, lerp(160, 138, k), lerp(104, 156, k), t, 'run', { flip: true, k: 'rn', seed: 6, noMark: true }); actor(c, HARUKI, 100, 160, t, 'surprise', { k: 'tg', seed: 7, noMark: true }); cap(c, 'もとに、戻った', 46); return { z: 1.02, fx: 140, fy: 130 }; } };
const SZ2 = { name: '住職の問い', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 2.8; }, draw(c, t, S) {
  if (!after(S, t, 'Z2', 3)) { temple(c, t, { morning: true }); robe(c, JUSHOKU, 186, 112, { f: -1, flip: true }); actor(c, HARUKI, 140, 116, t, 'look', { k: 'tq', seed: 8, noMark: true }); return { z: 1.06, fx: 160, fy: 96 }; }
  JC(c, t); cap(c, '目を開けていたのは、誰？', 124, '#f8c8a8'); return { z: 1.02 + 0.04 * sg(t, at(S, 'Z2', 3), S.dur), fx: 160, fy: 96 }; } };
