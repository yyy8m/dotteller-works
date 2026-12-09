/* ================= 文庫 #018 ごん狐: scenes ================= */
const FACE = (fn, bg, spk, extra) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), { bg, spk });
const GC_ = (c, t) => closeUp(c, t, gonFace({ blink: blinkOf(t, 5) }), { bg: ['#1c140c', '#5c3c1c'], spk: 'gon', s: 2.8, mouthAt: [24, 39] });
const GCS = (c, t) => closeUp(c, t, gonFace({ sad: true, blink: blinkOf(t, 5) }), { bg: ['#0c0c1c', '#2c2c4c'], spk: 'gon', s: 2.8, mouthAt: [24, 39] });
const HC_ = FACE(hyojuFace, ['#1c1410', '#4c3c2c'], 'hyoju');
const KC_ = FACE(kasukeFace, ['#141c10', '#3c4c2c'], 'kasuke');
const IC_ = FACE(iwashiFace, ['#0c1424', '#3c5c7c'], 'iwashi');

/* ---- GZ: cold open — the house with the red well in autumn; chestnuts left on the earthen floor; a small fox slipping away; "his heart never reached" (moves: the leaves falling, the fox's tail, the slow pull-back) ---- */
function leaves(c, t, n = 14, col = ['#d8782c', '#c84c2c', '#e8a83c']) { for (let i = 0; i < n; i++) { const u = fr(t * 0.12 + i / n), x = (hash(i) * W + Math.sin(u * 8 + i) * 12) % W; R(c, x, u * 190, 2, 2, col[i % 3]); } }
const GZ = {
  name: '赤い井戸の家', ch: 'プロローグ', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0, 1e9); S.t2 = at(S, 'C2', 0, 1e9); S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (t < S.t1 - 0.3) { doma(c, t, { chest: 18 }); leaves(c, t, 6); plate(c, 40, 60, '毎日、だれかが栗を', '#f8e8b0'); return { z: 1.08 + 0.08 * sg(t, 0, S.t1), fx: 200, fy: 118 }; }
    hyojuHouse(c, t, { time: 'dusk' }); leaves(c, t); const k = sg(t, S.t1, S.t1 + 5); gon(c, lerp(150, 330, k), 168, { pose: 'run', f: Math.floor(t * 10) & 3 });
    if (t > S.t2 - 0.3) dim(c, 0.4 * sg(t, S.t2, S.dur));
    return { z: 1.06, fx: 180, fy: 120 };
  }
};

/* ---- GA: the little fox Gon — the village and the small castle at Nakayama; the den among the ferns; the mischief: digging potatoes, a spark in the rapeseed husks, the red peppers (moves: the fox trotting, the potatoes flying, the peppers swinging) ---- */
const GA = {
  name: 'ひとりぼっちの小狐', ch: 'ごん狐', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L1') { village(c, t, {}); leaves(c, t, 8); robe(c, { id: 'mo', robe: '#5c5c4c', robe2: '#4c4c3c', trim: '#a8a890', sash: '#3c3428', skin: '#e0c0a0', skin2: '#c0a080', hair: '#c8c8c0', old: true, beard: true }, 60, 168, {}); robe(c, { id: 'kid', robe: '#7c5c3c', robe2: '#6c4c2c', trim: '#c8b090', sash: '#3c2c1c', skin: '#f0c8a8', skin2: '#d0a888', hair: '#141418' }, 86, 168, { s: 0.75 }); plate(c, 40, 48, '茂平じいさんの、お話', '#f8e8b0'); if (t > at(S, 'L1', 2) - 0.3) plate(c, 40, 72, '中山の小さなお城', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L2') { forestDen(c, t, {}); gon(c, 200, 160, { pose: 'sit', blink: blinkOf(t, 3) }); plate(c, 40, 48, 'ひとりぼっちの、ごん', '#f8e8b0'); return { z: 1.1, fx: 200, fy: 130 }; }
    village(c, t, {}); const ph = Math.floor((t - at(S, 'L3', 0)) / 3) % 3;
    if (ph === 0) { R(c, 60, 150, 120, 20, '#6c5434'); for (let i = 0; i < 5; i++) { const u = fr(t * 0.9 + i / 5); E(c, 120 + u * 40, 150 - Math.sin(u * Math.PI) * 30, 4, 3, '#a84c5c'); } gon(c, 110, 166, { pose: 'stand', f: Math.floor(t * 8) & 3 }); plate(c, 40, 48, '芋をほりちらし', '#f8e8b0'); }
    else if (ph === 1) { R(c, 150, 140, 50, 20, '#c8a85c'); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); E(c, 170 + i * 6, 140 - u * 10, 2, 3, DA('#f8a83c', 1 - u)); } gon(c, 110, 166, { pose: 'run', f: Math.floor(t * 10) & 3, flip: true }); plate(c, 40, 48, '菜種がらに、火'); }
    else { R(c, 60, 96, 60, 2, '#5c4030'); for (let i = 0; i < 6; i++) { const sw = Math.sin(t * 3 + i) * 2; R(c, 64 + i * 9 + sw, 98, 3, 12, '#d81c1c'); } gon(c, 140, 166, { pose: 'stand', f: 1, flip: true }); plate(c, 40, 48, 'とうがらしを、むしりとる'); }
    return { z: 1.06, fx: 140, fy: 120 };
  }
};

/* ---- GB: after the rain — three days in the den; blue sky and the shrike; the swollen yellow stream; Hyoju in the water with his net, the leaf stuck to his face; eels and whiting flash white (moves: rain, the water, the net) ---- */
function rain(c, t, n = 60) { for (let i = 0; i < n; i++) { const u = fr(t * 1.6 + hash(i)), x = hash(i * 3) * W; L(c, x, u * 200, x - 2, u * 200 + 6, '#a8b8c8'); } }
const GB = {
  name: '雨あがりの小川', ch: 'うなぎ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'G1', 'L6']);
    if (b === 'L4') { const r = t < at(S, 'L4', 2) - 0.3; forestDen(c, t, { time: r ? 'rain' : 'day' }); if (r) { rain(c, t); gon(c, 210, 162, { pose: 'sit', eye: 'shut' }); plate(c, 40, 48, '三日つづいた雨', '#c8d8f0'); } else { gon(c, lerp(210, 260, sg(t, at(S, 'L4', 2), at(S, 'L4', 3))), 162, { pose: 'stand', f: walk(t) }); const bx = 80 + Math.sin(t) * 30; R(c, bx, 60, 6, 3, '#5c4c3c'); R(c, bx + 5, 58, 3, 3, '#5c4c3c'); plate(c, 40, 48, '百舌鳥の声', '#f8e8b0'); } return { z: 1.06, fx: 200, fy: 120 }; }
    if (b === 'G1') return GC_(c, t);
    river(c, t, {}); const lt = b === 'L6';
    robe(c, HYOJU, 170, 152, { arm: 'reach', blink: blinkOf(t, 3) }); R(c, 140, 140, 70, 14, DA('#a8945c', 0.9)); L(c, 150, 134 + Math.sin(t * 3) * 2, 200, 134 + Math.sin(t * 3 + 1) * 2, '#c8c0a8');
    if (lt && t > at(S, 'L6', 3) - 0.3) { R(c, 186, 114, 26, 18, DA('#c8c0a8', 0.6)); for (let i = 0; i < 4; i++) E(c, 192 + i * 5, 122 + Math.sin(t * 6 + i) * 2, 3, 1.5, '#f0f0f8'); }
    gon(c, 60, 172, { pose: 'sit', blink: blinkOf(t, 3) }); susuki(c, 40, 164, t, 6);
    plate(c, 40, 48, lt ? 'はりきり網' : '黄色くにごった川', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 124 };
  }
};

/* ---- GC: the eel — the basket left on the bank; the fish thrown into the water one by one; the big eel bites back and coils round his neck; "you thieving fox!"; the escape; under the alder (moves: splashes, the coiling eel, the run) ---- */
const GCs = {
  name: 'ぬすと狐', ch: '', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'H1', 'L9', 'L9b']);
    if (b === 'H1') return HC_(c, t);
    if (b === 'L9b') { forestDen(c, t, {}); R(c, 250, 70, 8, 80, '#4c3424'); E(c, 254, 66, 22, 18, '#3c6c34'); const k = sg(t, at(S, 'L9b', 3), at(S, 'L9b', 4)); gon(c, 230, 162, { pose: 'sit', eel: k < 1, blink: blinkOf(t, 3) }); if (k >= 1) eelFish(c, 160, 166, 0); plate(c, 40, 48, 'はんの木の下で', '#f8e8b0'); return { z: 1.08, fx: 210, fy: 130 }; }
    river(c, t, {}); bikuBasket(c, 120, 160);
    if (b === 'L7') { const k = sg(t, at(S, 'L7', 0), at(S, 'L7', 2)); robe(c, HYOJU, lerp(150, 340, k), 164, { f: walk(t), blink: 0 }); if (t > at(S, 'L7', 3) - 0.3) gon(c, lerp(40, 96, sg(t, at(S, 'L7', 3), at(S, 'L7', 3) + 0.6)), 172, { pose: 'run', f: Math.floor(t * 10) & 3 }); else gon(c, 40, 172, { pose: 'sit', blink: blinkOf(t, 3) }); if (t > at(S, 'L7', 4) - 0.3) plate(c, 40, 48, 'ちょいと、いたずら', '#f8e8b0'); return { z: 1.08, fx: 120, fy: 130 }; }
    if (b === 'L8') { const eel = t > at(S, 'L8', 3) - 0.3; gon(c, 104, 172, { pose: 'stand', eel, f: eel ? Math.floor(t * 12) & 3 : 0 }); if (!eel) for (let i = 0; i < 3; i++) { const u = fr(t * 1.2 + i / 3); E(c, 120 + u * 60, 160 - Math.sin(u * Math.PI) * 30, 3, 1.5, '#e8e8f0'); if (u > 0.9) E(c, 180, 150, 6, 2, '#e8e8f8'); } plate(c, 40, 48, eel ? 'うなぎが、首にまきつく' : 'ぽんぽん、投げこむ', '#f8e8b0'); return { z: 1.12, fx: 120, fy: 140 }; }
    const k = sg(t, at(S, 'L9', 0), at(S, 'L9', 0) + 2.5); gon(c, lerp(104, 360, k), 172, { pose: 'run', eel: true, f: Math.floor(t * 12) & 3, flip: false }); robe(c, HYOJU, 30, 164, { arm: 'up', expr: 'angry' });
    return { z: 1.06, fx: 160, fy: 130 };
  }
};

/* ---- GD: something in the village — ten days later; Yasuke's wife blackening her teeth under the fig tree, Shinbee's wife combing her hair; "a festival?"; the red well, the crowd, the pot on the outdoor fire; "a funeral" (moves: the comb, the smoke, the crowd) ---- */
const GD = {
  name: '村の様子', ch: '葬式', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10a', 'G2a', 'L10', 'G2']);
    if (b === 'G2a') return GC_(c, t);
    if (b === 'L10a') { village(c, t, {}); R(c, 52, 60, 6, 70, '#5c4030'); E(c, 55, 60, 24, 18, '#4c7c3c'); kneel(c, WIFE1, 74, 160, { arm: 'up' }); kneel(c, WIFE2, 230, 160, { arm: t % 1.2 < 0.6 ? 'up' : null, flip: true }); gon(c, lerp(110, 190, sg(t, at(S, 'L10a', 0), at(S, 'L10a', 0) + 6)), 176, { pose: 'walk', f: walk(t) }); plate(c, 40, 48, '村に、何かある', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 120 }; }
    hyojuHouse(c, t, { time: 'day' }); for (let i = 0; i < 5; i++) robe(c, i % 2 ? WIFE1 : WIFE2, 100 + i * 26, 168, { blink: blinkOf(t, i), flip: i > 2 }); R(c, 236, 150, 22, 14, '#5c4c3c'); E(c, 247, 150, 12, 4, '#2c2c2c'); for (let i = 0; i < 4; i++) { const u = fr(t * 0.4 + i / 4); E(c, 247 + Math.sin(u * 6) * 4, 146 - u * 40, 3 + u * 5, 2 + u * 3, DA('#e8e8e8', 0.5 * (1 - u))); }
    gon(c, 40, 180, { pose: 'sit', blink: blinkOf(t, 3) }); if (b === 'G2') plate(c, 40, 48, '葬式だ', '#f8e8b0');
    return { z: 1.05, fx: 160, fy: 120 };
  }
};

/* ---- GE: the funeral — Gon behind the six Jizo; red spider lilies like a red cloth; the bell; the white procession; Hyoju in white with the mortuary tablet, his face wilted; "Hyoju's mother died" (moves: the bell, the walking line, the trampled flowers) ---- */
const GE = {
  name: 'ひがん花', ch: '', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'G3']);
    if (b === 'G3') return GCS(c, t);
    graveyard(c, t, {}); gon(c, 36, 142, { pose: 'sit', blink: blinkOf(t, 3) });
    if (b === 'L11') { plate(c, 40, 48, '赤い布のような、ひがん花', '#f8c8c8'); if (t > at(S, 'L11', 4) - 0.3) plate(c, 40, 72, 'カーン、カーン', '#e8e8f0'); return { z: 1.05, fx: 140, fy: 120 }; }
    const k = sg(t, at(S, 'L12', 0), at(S, 'L12', 0) + 12); for (let i = 0; i < 6; i++) { const x = lerp(360, 120, k) + i * 28; if (i === 1) { robe(c, HYOJU_W, x, 168, { f: walk(t + i), expr: 'sad' }); R(c, x + 6, 132, 4, 8, '#2c2c2c'); } else robe(c, MOURN(i), x, 168, { f: walk(t + i) }); }
    plate(c, 40, 48, '白い着物の葬列', '#e8e8f0'); if (t > at(S, 'L12', 4) - 0.3) plate(c, 40, 72, '兵十の顔が、しおれていた', '#c8d8f0');
    return { z: 1.06, fx: 180, fy: 124 };
  }
};

/* ---- GF: in the den that night — Gon thinks it through: the mother in bed wanting eel; Hyoju with the net; the eel stolen; she died wanting it; "I wish I hadn't" (moves: the thought bubble, the moon, the drooping ears) ---- */
const GF = {
  name: '穴の中で', ch: 'ごんの後悔', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'G4', 'G5']);
    forestDen(c, t, { time: 'night' }); E(c, 60, 40, 10, 10, '#f8f0c8'); gon(c, 210, 162, { pose: 'sit', sad: true, blink: blinkOf(t, 3) });
    if (b !== 'L13') { const k = sg(t, at(S, b, 0), at(S, b, 0) + 0.8); c.save(); c.globalAlpha = 0.85 * k; E(c, 120, 82, 84, 46, '#e8e0c8'); E(c, 186, 128, 5, 4, '#e8e0c8'); E(c, 196, 140, 3, 3, '#e8e0c8');
      if (b === 'G4') { R(c, 56, 92, 60, 10, '#c8c0a8'); robe(c, { id: 'ok', robe: '#c8c0b0', robe2: '#b0a898', trim: '#e8e0d0', sash: '#8c8478', skin: '#d8c0a0', skin2: '#b8a080', hair: '#a8a4a0', hat: 'bun', female: true, old: true }, 86, 104, { pose: 'sit' }); eelFish(c, 130, 76, t); TX(c, '？', 150, 60, '#2c2c34', 12, null); robe(c, HYOJU, 176, 116, { arm: 'reach', s: 0.8 }); }
      else { R(c, 76, 96, 90, 10, '#c8c0a8'); robe(c, { id: 'ok2', robe: '#c8c0b0', robe2: '#b0a898', trim: '#e8e0d0', sash: '#8c8478', skin: '#d8c0a0', skin2: '#b8a080', hair: '#a8a4a0', hat: 'bun', female: true, old: true }, 120, 104, { pose: 'sit', expr: 'sad', blink: 2 }); c.globalAlpha = 0.4 * k; eelFish(c, 140, 64, t); }
      c.restore(); }
    if (b === 'G5' && t > at(S, 'G5', 2) - 0.3) plate(c, 40, 48, 'しなけりゃよかった', '#c8d8f0');
    return { z: 1.06, fx: 170, fy: 120 };
  }
};
GF.bgmTrack = (S, tr) => { };

/* ---- GG: the sardines — Hyoju alone, washing barley by the red well; "alone, like me"; the sardine seller's cry; the sardines thrown in at the back door; looking back from the slope (moves: the barley water, the cart, the throw) ---- */
const GG = {
  name: 'いわし', ch: 'つぐない', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'G6', 'IW1', 'L15', 'L15b', 'L16']);
    if (b === 'G6') return GCS(c, t);
    if (b === 'IW1') return IC_(c, t);
    if (b === 'L15' || b === 'L14') { hyojuHouse(c, t, {}); kneel(c, HYOJU, 236, 160, { arm: t % 1.4 < 0.7 ? 'reach' : null, expr: 'sad' }); if (b === 'L14') { gon(c, 60, 170, { pose: 'sit', sad: true, blink: blinkOf(t, 3) }); plate(c, 40, 48, 'ひとりぼっちの、兵十', '#c8d8f0'); return { z: 1.06, fx: 170, fy: 120 }; }
      const k = sg(t, at(S, 'L15', 1), at(S, 'L15', 2)); gon(c, lerp(10, 150, k), 172, { pose: 'run', f: Math.floor(t * 12) & 3 }); if (k > 0.8) { const u = sg(t, at(S, 'L15', 2), at(S, 'L15', 2) + 0.6); for (let i = 0; i < 4; i++) E(c, lerp(150, 135, u) + i * 3, lerp(150, 116, u), 3, 1, '#c8d8e8'); } plate(c, 40, 48, 'いわしを、投げこむ', '#f8e8b0'); return { z: 1.06, fx: 140, fy: 120 }; }
    sky(c, 'dusk'); hills(c, 'day'); PF(c, [0, 190, 0, 150, 200, 120, 320, 128, 320, 190], '#6c7c3c'); farmHouse(c, 250, 128, 'day'); well(c, 236, 132); kneel(c, Object.assign({}, HYOJU, { id: 'hys' }), 222, 132, { s: 0.5 }); gon(c, 120, 160, { pose: 'sit', blink: blinkOf(t, 3) });
    if (b === 'L16') plate(c, 40, 48, 'まず一つ、いいことをした', '#f8e8b0'); else plate(c, 40, 48, '坂の上でふりかえる', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 120 };
  }
};

/* ---- GH: chestnuts — Hyoju with his rice bowl, a scratch on his cheek; "beaten as a thief"; "oh no"; the chestnuts left at the shed, day after day, then matsutake too (moves: the bowl, the growing pile, the days) ---- */
const GH = {
  name: '栗とまつたけ', ch: '栗とまつたけ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'H2', 'L18', 'L19']);
    if (b === 'H2') return closeUp(c, t, hyojuFace({ scratch: true, sad: true, blink: blinkOf(t, 5) }), { bg: ['#1c1410', '#4c3c2c'], spk: 'hyoju' });
    if (b === 'L18') { const r = GCS(c, t); plate(c, 40, 48, 'これは、しまった', '#f8c8c8'); return r; }
    if (b === 'L17') { doma(c, t, {}); kneel(c, HYOJU, 70, 108, { expr: 'sad', blink: blinkOf(t, 3) }); R(c, 80, 92, 8, 6, '#e8e4dc'); if (t > at(S, 'L17', 4) - 0.3) { R(c, 58, 80, 6, 2, '#a83c3c'); } gon(c, 280, 150, { pose: 'sit', chest: true, flip: true, blink: blinkOf(t, 3) }); plate(c, 140, 48, '頬に、かすり傷', '#f8c8c8'); return { z: 1.08, fx: 160, fy: 110 }; }
    hyojuHouse(c, t, {}); const day = Math.floor(sg(t, at(S, 'L19', 1), at(S, 'L19', 4)) * 4); chestnuts(c, 44, 128, 3 + day * 4); if (t > at(S, 'L19', 4) - 0.3) { matsutake(c, 62, 128); matsutake(c, 68, 128); }
    gon(c, lerp(90, 60, fr(t * 0.25)), 172, { pose: 'walk', f: walk(t), chest: true, flip: true });
    plate(c, 140, 48, ['次の日も', 'その次の日も', 'その次の日も', 'まつたけも'][Math.min(3, day)], '#f8e8b0');
    return { z: 1.06, fx: 120, fy: 120 };
  }
};

/* ---- GI: the moonlit road — under the castle; pine crickets; Gon hides by the path; Hyoju and Kasuke: "someone gives me chestnuts every day"; Kasuke looks back; the nenbutsu house: a monk's head moving on the shoji (moves: the moon, the crickets, the shadow) ---- */
const GI = {
  name: '月のいい晩', ch: '月のいい晩', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'H3', 'K1', 'H4', 'L21', 'L21b']);
    if (b === 'H3' || b === 'H4') return HC_(c, t);
    if (b === 'K1') return KC_(c, t);
    if (b === 'L21b') { nenbutsu(c, t); gon(c, 60, 168, { pose: 'sit', blink: blinkOf(t, 3) }); plate(c, 40, 48, 'おねんぶつ', '#c8d8f0'); return { z: 1.06, fx: 150, fy: 110 }; }
    moonRoad(c, t, { castle: 60 });
    if (b === 'L20') { const k = sg(t, at(S, 'L20', 4), S.dur); robe(c, HYOJU, lerp(330, 240, k), 158, { f: walk(t), flip: true }); robe(c, KASUKE, lerp(356, 266, k), 158, { f: walk(t + 0.2), flip: true }); gon(c, 150, 168, { pose: 'sit', blink: blinkOf(t, 3) }); plate(c, 40, 48, 'チンチロリン', '#c8d8a8'); return { z: 1.06, fx: 200, fy: 120 }; }
    const k = sg(t, at(S, 'L21', 0), at(S, 'L21', 0) + 8), look = t > at(S, 'L21', 1) - 0.3 && t < at(S, 'L21', 3);
    robe(c, HYOJU, lerp(200, 40, k), 158, { f: walk(t), flip: true }); robe(c, KASUKE, lerp(226, 66, k), 158, { f: look ? -1 : walk(t + 0.2), flip: !look }); gon(c, lerp(300, 160, k), 168, { pose: look ? 'sit' : 'walk', f: walk(t), flip: true, s: look ? 0.8 : 1 });
    if (look) plate(c, 40, 48, 'びくっとして、小さくなる', '#f8e8b0');
    return { z: 1.05, fx: 150, fy: 120 };
  }
};

/* ---- GJ: "it must be the gods" — Gon steps on Hyoju's moon shadow; at the castle gate Kasuke says it is the work of a god; "is that so"; Gon: "that's no fair" (moves: the long shadows, the castle, the fox's ears) ---- */
const GJ = {
  name: '神さまのしわざ', ch: '神さまのしわざ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'T2', 'K2', 'H5', 'K3', 'L23']);
    if (b === 'K2' || b === 'K3') return KC_(c, t);
    if (b === 'H5') return HC_(c, t);
    if (b === 'L23') { const r = GCS(c, t); plate(c, 40, 48, '引き合わないなあ', '#f8e8b0'); return r; }
    moonRoad(c, t, { castle: 250 }); const k = sg(t, at(S, b, 0), at(S, b, 0) + 9);
    const hx = lerp(240, 110, k); c.save(); c.globalAlpha = 0.5; E(c, hx + 40, 176, 34, 4, '#0c0c14'); c.restore(); robe(c, HYOJU, hx, 162, { f: walk(t), flip: true }); robe(c, KASUKE, hx - 26, 162, { f: walk(t + 0.2), flip: true }); gon(c, hx + 56, 176, { pose: 'walk', f: walk(t), flip: true });
    if (b === 'T2') plate(c, 40, 48, '栗を届けるごん', '#f8e8b0'); else plate(c, 40, 48, '影法師をふみふみ', '#c8d8f0');
    return { z: 1.05, fx: 160, fy: 120 };
  }
};

/* ---- GK: the next day — Hyoju twisting rope in the shed; Gon slips in at the back with chestnuts; Hyoju looks up: "that fox again"; "Right."; the matchlock, the powder; creeping; the shot (moves: the rope, the tiptoe, the flash) ---- */
const GK = {
  name: '火縄銃', ch: 'その明くる日', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'H6', 'L26']);
    if (b === 'H6') return closeUp(c, t, hyojuFace({ blink: 0 }), { bg: ['#1c0c08', '#5c2c14'], spk: 'hyoju', lines: '#a85c3c' });
    hyojuHouse(c, t, { door: true });
    if (b === 'L24') { kneel(c, HYOJU, 52, 130, { arm: t % 1 < 0.5 ? 'reach' : null }); gon(c, lerp(330, 150, sg(t, at(S, 'L24', 2), at(S, 'L24', 4))), 140, { pose: 'walk', f: walk(t), chest: true, flip: true, s: 0.9 }); plate(c, 140, 48, 'こっそり、中へ', '#f8e8b0'); return { z: 1.06, fx: 140, fy: 110 }; }
    if (b === 'L25') { robe(c, HYOJU, 52, 130, { expr: 'angry', blink: 0 }); plate(c, 140, 48, 'またいたずらを', '#f8c8c8'); return { z: 1.1, fx: 90, fy: 104 }; }
    const shot = at(S, 'L26', 4), k = sg(t, at(S, 'L26', 2), shot - 0.3);
    robe(c, HYOJU, lerp(52, 100, k), 130 + 20 * k, { f: k > 0 && k < 1 ? walk(t * 0.5) : -1, arm: 'reach' }); if (t > at(S, 'L26', 1) - 0.3) hinawa(c, lerp(52, 100, k) + 8, 106 + 20 * k, -0.05);
    if (t > shot - 0.2 && t < shot + 0.3) { muzzleFlash(c, lerp(52, 100, k) + 40, 106 + 20 * k, 1, 1); flashScreen(c, 0.5 * (1 - sg(t, shot - 0.2, shot + 0.3))); }
    if (t > shot) gunSmoke(c, lerp(52, 100, k) + 38, 104 + 20 * k, t);
    plate(c, 140, 48, '足音をしのばせて', '#f8e8b0');
    return { z: 1.06 + 0.08 * k, fx: 120, fy: 116 };
  }
};
GK.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L26', 4) - 0.2, S.dur + 2]; };

/* ---- GL: "Gon, it was you" — Gon lying by the door; the chestnuts heaped on the earthen floor; "Oh"; "Gon, it was you who brought the chestnuts"; the nod with eyes shut; the gun falls; blue smoke from the muzzle; the autumn sky (moves: the smoke, the falling gun, the leaves) ---- */
const GL = {
  name: 'ごん、お前だったのか', ch: 'お前だったのか', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.4; S.dur = lastSe(S) + 6.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'H7', 'H8', 'L28', 'L29', 'L30']);
    if (b === 'H7' || b === 'H8') return closeUp(c, t, hyojuFace({ shock: b === 'H7', sad: b === 'H8', blink: b === 'H8' ? blinkOf(t, 5) : 0 }), { bg: ['#0c0c14', '#2c2c44'], spk: 'hyoju' });
    if (b === 'L28') { const r = closeUp(c, t, gonFace({ shut: true }), { bg: ['#0c0c1c', '#2c2c4c'], talk: false, s: 2.8 }); return Object.assign(r, { fy: 104 + (fr(t * 0.6) < 0.25 ? -2 : 0) }); }
    doma(c, t, { chest: 30, dusk: true });
    gon(c, 250, 172, { pose: 'lie' });
    if (b === 'L27') { robe(c, HYOJU, lerp(110, 200, sg(t, at(S, 'L27', 1), at(S, 'L27', 2))), 168, { f: walk(t), arm: 'reach' }); if (t > at(S, 'L27', 3) - 0.3) plate(c, 40, 48, '土間に、栗が', '#f8e8b0'); return { z: 1.08 + 0.06 * sg(t, at(S, 'L27', 3), S.dur), fx: 210, fy: 140 }; }
    if (b === 'L29') { const k = sg(t, at(S, 'L29', 1), at(S, 'L29', 1) + 0.4); robe(c, HYOJU, 200, 168, { expr: 'sad', blink: 2 }); hinawa(c, 196, lerp(130, 168, k), lerp(-0.1, 0.3, k)); gunSmoke(c, 226, lerp(128, 160, k), t); plate(c, 40, 48, '青い煙', '#a8c8f0'); return { z: 1.1, fx: 210, fy: 140 }; }
    hyojuHouse(c, t, { time: 'dusk' }); leaves(c, t, 18); dim(c, sg(t, lastSe(S), S.dur) * 0.8);
    if (t < lastSe(S)) plate(c, 40, 48, 'ひとりぼっち同士', '#f8e8b0');
    return { z: 1.04 - 0.02 * sg(t, at(S, 'L30', 0), S.dur), fx: 180, fy: 110 };
  }
};

/* ---- short-only scenes ---- */
const SS1 = { name: 'うなぎ', ch: '', bgm: 'chase', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { river(c, t, {}); bikuBasket(c, 120, 160); gon(c, 104, 172, { pose: 'stand', eel: true, f: Math.floor(t * 12) & 3 }); return { z: 1.3 + 0.1 * sg(t, 0, S.dur), fx: 120, fy: 140 }; } };
const SS2 = { name: '栗', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { hyojuHouse(c, t, { door: true }); kneel(c, HYOJU, 52, 130, {}); chestnuts(c, 44, 128, 9); gon(c, 200, 150, { pose: 'walk', f: walk(t), chest: true, flip: true }); return { z: 1.2 + 0.1 * sg(t, 0, S.dur), fx: 150, fy: 120 }; } };

/* slow camera drift so that no shot stands still */
[GZ, GA, GB, GCs, GD, GE, GF, GG, GH, GI, GJ, GK, GL].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
