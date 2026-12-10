/* ================= 文庫 #014 高野聖: scenes ================= */
const FACE = (fn, bg, spk) => (c, t) => closeUp(c, t, fn({ blink: blinkOf(t, 5) }), { bg, spk });
const SC = FACE(o => shoFace(Object.assign({ old: true }, o)), ['#1c1610', '#3c3024'], 'sho');
const KC = FACE(kusuriFace, ['#2c3c24', '#5c6c4c'], 'kusuri');
const OC = FACE(onnaFace, ['#0c1018', '#2c3c5c'], 'onna');
const YC = FACE(oyajiFace, ['#2c3c2c', '#5c6c4c'], 'oyaji');
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));

/* ---- HZ: cold open — the old inn at Tsuruga, two futons, a lamp; the mountains between Hida and Shinshu; one house, a beautiful woman, and beasts around it; "No, listen first" (moves: lamp glow, mist, the eyes) ---- */
const HZ = withCuts({
  name: '敦賀の宿', ch: '旅の僧', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { house(c, t, { time: 'night', lamp: true }); if (t > at(S, 'C2', 1) - 0.3) robe(c, ONNA, 160, 150, { k: 'z' }); if (t > at(S, 'C2', 2) - 0.3) eyes(c, t, 14, sg(t, at(S, 'C2', 2), at(S, 'C2', 4)), true); return { z: 1.04 + 0.04 * sg(t, S.t2, S.dur), fx: 160, fy: 96 }; }
    if (t > S.t1) { mountains(c, t, { time: 'dusk', mist: true }); robe(c, SHO, lerp(40, 120, sg(t, S.t1, S.t2)), 150, { f: Math.floor(t * 4) % 4, arm: 'staff' }); return { z: 1.04, fx: 160, fy: 96 }; }
    inn(c, t, {}); futon(c, 60, 138); futon(c, 170, 138); sit(c, OLD_SHO, 110, 150, {}); sit(c, ME, 210, 150, { flip: true });
    return { z: 1.04 + 0.04 * sg(t, 0, S.t1), fx: 160, fy: 100 };
  }
}, [['V0', SC]]);

/* ---- HA: the train and the inn — the narrator meets the monk on the Tokaido train (the sushi of carrot and kanpyo); Koya-san, 45 or 46, gentle; the inn at Tsuruga (moves: the window scenery, the lamp) ---- */
const HA = {
  name: '東海道の汽車', ch: '出会い', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L2' && t > at(S, 'L2', 6) - 0.3) { inn(c, t, {}); futon(c, 60, 138); futon(c, 170, 138); sit(c, OLD_SHO, 110, 150, {}); sit(c, ME, 210, 150, { flip: true }); plate(c, 40, 48, '敦賀の宿', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 100 }; }
    trainCar(c, t); sit(c, ME, 110, 146, {}); sit(c, OLD_SHO, 200, 146, { flip: true }); if (b === 'L1') { if (t > at(S, 'L1', 3) - 0.3) { R(c, 140, 104, 34, 12, '#c8a868'); for (let i = 0; i < 4; i++) R(c, 144 + i * 7, 106, 5, 4, i % 2 ? '#e88c3c' : '#c8a058'); } plate(c, 40, 48, '東海道の汽車', '#f8e8b0'); } else { plate(c, 40, 48, '高野山の僧', '#f8e8b0'); if (t > at(S, 'L2', 2) - 0.3) plate(c, 160, 72, '年は四十五、六', '#f8e8b0'); }
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- HB: the teahouse and the fork — summer dawn; the peddler teases, the monk flees; the peddler overtakes; at the fork he takes the grassy right-hand slope and calls down from the rock; the farmer: "that is the old road" (moves: steam, walking, the grass) ---- */
const HB = withCuts({
  name: '峠のふもと', ch: '分かれ道', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5', 'L6']);
    if (b === 'L6') { path(c, t, { fork: true }); robe(c, FARMER, 90, 150, {}); robe(c, SHO, lerp(140, 230, sg(t, at(S, 'L6', 4), at(S, 'L6', 6) + 1.5)), lerp(150, 116, sg(t, at(S, 'L6', 4), at(S, 'L6', 6) + 1.5)), { f: t > at(S, 'L6', 4) ? Math.floor(t * 4) % 4 : -1, arm: 'staff', s: lerp(1, 0.7, sg(t, at(S, 'L6', 4), at(S, 'L6', 6) + 1.5)) }); plate(c, 40, 48, '昔の道', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L5') { path(c, t, { fork: true }); const k = sg(t, at(S, 'L5', 1), at(S, 'L5', 3) + 1); robe(c, KUSURI, lerp(170, 236, k), lerp(150, 92, k), { f: k < 1 ? Math.floor(t * 4) % 4 : -1, s: lerp(1, 0.75, k), flip: k >= 1 }); robe(c, SHO, 110, 150, { arm: 'staff' }); plate(c, 40, 48, '道が、二つに分かれる', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    teahouse(c, t); for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.4; R(c, 196 + i * 4 + Math.sin(t * 2 + i) * 2, 60 - ((t * 10 + i * 6) % 20), 2, 6, '#f0f0f0'); c.restore(); }
    if (b === 'L4') { const run = t > at(S, 'L4', 6) - 0.3; robe(c, KUSURI, 200, 150, { flip: true, arm: run ? null : 'point' }); robe(c, SHO, run ? lerp(160, 20, sg(t, at(S, 'L4', 6), at(S, 'L4', 6) + 1.5)) : 160, 150, { f: run ? Math.floor(t * 5) % 4 : -1, arm: 'staff', flip: run }); plate(c, 40, 48, '富山の薬売り', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 100 }; }
    sit(c, SHO, 180, 150, {}); plate(c, 40, 48, '夏の朝早く', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
}, [['K1', KC]]);

/* ---- HC: the old road — noon, snakes lying across the path, the third one stepped over with eyes shut; the dark forest; a leech on the arm; leeches raining from every branch; the monk's vision: the forest turning into leeches; out at last, "what became of the peddler?" (moves: snakes writhe, leeches fall, red tint) ---- */
const HC = {
  name: '蛭の森', ch: '古い道', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9', 'L10', 'L11']);
    if (b === 'L11') { path(c, t, { time: 'dusk', dark: true }); robe(c, SHO, lerp(40, 160, sg(t, at(S, 'L11', 0), at(S, 'L11', 2))), 150, { f: Math.floor(t * 6) % 4, arm: 'staff' }); if (t > at(S, 'L11', 3) - 0.3) { c.save(); c.globalAlpha = 0.5; robe(c, KUSURI, 250, 140, { k: 'g' }); c.restore(); plate(c, 40, 48, 'あの薬売りは？', '#f8e8b0'); } return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L10') { const k = sg(t, at(S, 'L10', 2), at(S, 'L10', 4) + 1); forest(c, t, { leech: 10 + Math.floor(40 * k), red: 0.35 * k }); robe(c, SHO, 160, 150, { arm: 'staff' }); if (t > at(S, 'L10', 5) - 0.3) plate(c, 40, 48, '人間が滅びる、始まり', '#f8c8c8'); return { z: 1.06 + 0.04 * k, fx: 160, fy: 100 }; }
    if (b === 'L9') { forest(c, t, { leech: 30, rain: t > at(S, 'L9', 6) - 0.3 }); robe(c, SHO, 160, 150, { arm: 'up' }); if (t > at(S, 'L9', 3) - 0.3) plate(c, 40, 48, '枝という枝に、蛭', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L8') { forest(c, t, { leech: 6 }); robe(c, SHO, lerp(60, 160, sg(t, at(S, 'L8', 0), at(S, 'L8', 2))), 150, { f: t < at(S, 'L8', 3) ? Math.floor(t * 4) % 4 : -1, arm: 'staff' }); if (t > at(S, 'L8', 3) - 0.3) { R(c, 236, 66, 70, 34, '#e0c0a0'); R(c, 236, 66, 70, 3, '#c8a484'); R(c, 226, 62, 12, 42, '#3c3c44'); const pull = t > at(S, 'L8', 5) - 0.3 ? sg(t, at(S, 'L8', 5), at(S, 'L8', 6)) * 14 : 0; PF(c, [258, 70 - pull, 274, 68 - pull, 278, 74 - pull, 276, 92 - pull * 0.5, 262, 96 - pull * 0.5, 256, 84 - pull], '#1c1414'); R(c, 262, 74 - pull, 3, 14, '#5c3c3c'); if (t > at(S, 'L8', 7) - 0.3) plate(c, 40, 48, '山蛭', '#f8c8c8'); } return { z: 1.04, fx: 160, fy: 100 }; }
    path(c, t, { time: 'noon' }); const n = t > at(S, 'L7', 3) - 0.3 ? 1 : 0; if (n) snake(c, 60, 136, t, 200); robe(c, SHO, t > at(S, 'L7', 10) - 0.3 ? lerp(40, 120, sg(t, at(S, 'L7', 10), at(S, 'L7', 10) + 2)) : 40, 150, { arm: 'staff', f: t > at(S, 'L7', 10) ? Math.floor(t * 3) % 4 : -1 }); plate(c, 40, 48, '夏の真昼', '#f8e8b0'); if (t > at(S, 'L7', 10) - 0.3) plate(c, 40, 72, '三度目は、目をつぶって', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- HD: the house in the valley — dusk, a horse neighs; a young man slumped on the porch; the woman, small, clear-voiced; the old man from the back door (moves: mist, lamp, the horse's tail) ---- */
const HD = withCuts({
  name: '谷の一軒家', ch: '一軒家', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14']);
    house(c, t, { time: 'dusk', lamp: b !== 'L12', mist: true });
    if (b === 'L12') { robe(c, SHO, lerp(-10, 40, sg(t, at(S, 'L12', 0), at(S, 'L12', 4))), 150, { f: Math.floor(t * 4) % 4, arm: 'staff' }); if (t > at(S, 'L12', 3) - 0.3) plate(c, 40, 48, '馬のいななき', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    sit(c, BOY, 100, 126, { expr: 'sad' }); robe(c, SHO, 40, 150, { arm: 'staff' });
    if (b === 'L14') { robe(c, ONNA, 170, 150, { flip: true }); robe(c, OYAJI, lerp(320, 230, sg(t, at(S, 'L14', 2), at(S, 'L14', 4))), 150, { f: t < at(S, 'L14', 4) ? Math.floor(t * 4) % 4 : -1, flip: true }); if (t > at(S, 'L14', 4) - 0.3) plate(c, 40, 48, '親仁', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (t > at(S, 'L13', 5) - 0.3) robe(c, ONNA, lerp(150, 170, sg(t, at(S, 'L13', 5), at(S, 'L13', 6))), 150, { flip: true }); if (t > at(S, 'L13', 3) - 0.3 && t < at(S, 'L13', 5)) plate(c, 40, 48, '返事はない', '#a8a8c0');
    return { z: 1.06, fx: 140, fy: 100 };
  }
}, [['W1', OC]]);

/* ---- HE: the stream by moonlight — the toad at her feet; the white water; she washes his back; the bat, the monkey on her back; "Beast, can't you see we have a guest?"; three times (moves: water, the bat's wings, the monkey's leap) ---- */
const HE = withCuts({
  name: '月夜の谷川', ch: '谷川', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    let b = beat(S, t, ['L15', 'L16', 'L17', 'W3', 'L18']); if (b === 'L15' && !ln(S, 'L15')) b = 'L16';
    riverNight(c, t);
    if (b === 'L15') { const toadOn = t > at(S, 'L15', 5) - 0.3 && t < at(S, 'L15', 7) + 0.5; robe(c, ONNA, 130, 150, {}); robe(c, SHO_B, 90, 150, {}); if (toadOn) { toad(c, 140, 146); plate(c, 40, 48, '大きな蟇', '#f8e8b0'); } return { z: 1.06, fx: 120, fy: 100 }; }
    sit(c, SHO_B, 150, 140, {}); robe(c, ONNA, 180, 150, { flip: true, arm: 'reach' });
    if (b === 'L16') { c.save(); c.globalAlpha = 0.25 * sg(t, at(S, 'L16', 2), at(S, 'L16', 6)); glow(c, 165, 110, 80, 50, '#f8d8e8', 1); c.restore(); return { z: 1.06 + 0.04 * sg(t, at(S, 'L16', 0), S.dur), fx: 160, fy: 100 }; }
    const tb = Math.min(at(S, 'L17', 1), at(S, 'W3', 0) - 1.2), tm = Math.min(at(S, 'L17', 5), at(S, 'W3', 0) - 0.4);
    R(c, 294, 20, 8, 130, '#1c1810'); L(c, 296, 82, 262, 76, '#2c2418', 3); E(c, 276, 62, 26, 10, '#1c2c1c'); E(c, 300, 50, 24, 12, '#1c2c1c'); const te = Math.max(tb + 2.5, Math.min(tm - 0.3, at(S, 'L17', 4) + 0.6)); if (t > tb - 0.3 && t < te) { for (let j = 0; j < 2; j++) bat(c, lerp(30 + j * 40, 300, sg(t, tb + j * 0.6, te)), 66 + j * 14 + Math.sin(t * 6 + j) * 8, t + j); plate(c, 40, 48, '大きな蝙蝠', '#f8e8b0'); }
    if (t > tm - 0.3) { const k = sg(t, tm, tm + 0.6), gone = b === 'L18' ? sg(t, at(S, 'L18', 0), at(S, 'L18', 2)) : 0; monkey(c, lerp(lerp(270, 186, k), 282, gone), lerp(lerp(52, 112, k), 70, gone)); }
    if (b === 'L18' && t < at(S, 'L18', 3) - 0.3 && t > at(S, 'L18', 1) - 0.3) plate(c, 40, 48, '猿は、木の上へ', '#f8e8b0'); if (b === 'L18' && t > at(S, 'L18', 3) - 0.3) { const k3 = [3, 4, 5].filter(i => t > at(S, 'L18', i) - 0.3).length; for (let i = 0; i < k3; i++) plate(c, 40 + i * 50, 48, ['蟇', '蝙蝠', '猿'][i], '#f8e8b0'); if (t > at(S, 'L18', 6) - 0.3) plate(c, 200, 72, '三度目', '#f8c8c8'); }
    return { z: 1.06, fx: 170, fy: 100 };
  }
}, [['W2', OC], ['W3', OC]]);

/* ---- HF: the grey horse — the old man leads it out to sell at the Suwa market tonight; it will not move, its nose turned to the monk; "did you meet anyone on the way?" — "the Toyama peddler"; she laughs and stands before it; it calms and goes off up the moonlit path; that night the young man sings, the monk cannot raise his face (moves: the horse strains, the rope, moonlight) ---- */
const HF = {
  name: '蘆毛の馬', ch: '馬', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18a', 'L18b', 'L18c', 'L18d']);
    if (b === 'L18d') { R(c, 0, 0, W, H, '#1c1610'); glow(c, 160, 90, 90, 60, '#f0c878', 0.25); R(c, 0, 128, W, 62, '#3c3024'); sit(c, BOY, 110, 150, {}); sit(c, ONNA, 160, 150, {}); robe(c, SHO_B, 230, 150, { pose: 'bow', flip: true }); for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); c.save(); c.globalAlpha = 1 - k; TX(c, '♪', 100 + i * 8, 100 - k * 40, '#f8e8b0', 16, null); c.restore(); } if (t > at(S, 'L18d', 4) - 0.3) plate(c, 40, 48, '木曽の御嶽山は夏でも寒い', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 100 }; }
    house(c, t, { time: 'night', lamp: true });
    if (b === 'L18c') { const go = sg(t, at(S, 'L18c', 5), at(S, 'L18c', 6) + 3); robe(c, SHO_B, 60, 150, {}); robe(c, ONNA, lerp(140, 190, sg(t, at(S, 'L18c', 3), at(S, 'L18c', 4))), 150, { flip: true }); horse(c, lerp(240, 330, go), lerp(132, 116, go), t, Math.floor(t * 4) % 2, false); robe(c, OYAJI, lerp(270, 340, go), lerp(150, 130, go), { f: go > 0 ? Math.floor(t * 4) % 4 : -1, s: lerp(1, 0.8, go) }); if (t > at(S, 'L18c', 3) - 0.3 && t < at(S, 'L18c', 5)) plate(c, 40, 48, '女は、笑った', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    const strain = b === 'L18b' ? Math.round(Math.sin(t * 10) * 1.5) : 0; horse(c, 230 + strain, 132, t, 0, true); robe(c, OYAJI, 270, 150, { arm: b === 'L18b' ? 'reach' : null }); L(c, 262, 122, 270, 128, '#8c6c44', 1); robe(c, SHO_B, 60, 150, {}); robe(c, ONNA, 140, 150, { flip: b !== 'L18b' });
    if (b === 'L18a') { plate(c, 40, 48, '蘆毛の馬', '#f8e8b0'); if (t > at(S, 'L18a', 4) - 0.3) plate(c, 40, 72, '諏訪の馬市へ', '#f8e8b0'); }
    else { plate(c, 40, 48, '一歩も動かない', '#f8c8c8'); if (t > at(S, 'L18b', 3) - 0.3) { glow(c, 200, 96, 16, 10, '#f8e8b0', 0.5); plate(c, 40, 72, '鼻面を、僧のほうへ', '#f8e8b0'); } }
    return { z: 1.06, fx: 170, fy: 100 };
  }
};

/* ---- HG: the night of beasts — he cannot sleep; footsteps; sheep, birds, cattle, something on two feet in straw sandals; twenty, thirty around the house, whispering; "We have a guest tonight"; the house shakes; dharani; wind; silence (moves: eyes in the dark, the shaking, the wind) ---- */
const HG = withCuts({
  name: '獣の夜', ch: '獣の夜', bgm: 'dread',
  init(S) { S.tW = at(S, 'L20', 9); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L19x', 'L20']);
    const shake = b === 'L20' && t > at(S, 'L20', 3) - 0.3 && t < S.tW ? Math.round(Math.sin(t * 30) * 2) : 0;
    c.save(); c.translate(shake, 0); house(c, t, { time: 'night', lamp: false }); c.restore();
    if (inLine(S, t, 'T2')) { eyes(c, t, 12, sg(t, at(S, 'T2', 0), at(S, 'T2', 2)), true); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L19') { if (t > at(S, 'L19', 4) - 0.3) eyes(c, t, 4, sg(t, at(S, 'L19', 4), at(S, 'L19', 6)), true); plate(c, 40, 48, '真夜中', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L19x') { const n = 4 + Math.floor(26 * sg(t, at(S, 'L19x', 0), at(S, 'L19x', 7) + 1)); eyes(c, t, n, 1, true); if (t > at(S, 'L19x', 3) - 0.3) for (let i = 0; i < 2; i++) { const x = 30 + i * 240; R(c, x, 140, 6, 3, '#c8b078'); R(c, x + 10, 142, 6, 3, '#c8b078'); } if (t > at(S, 'L19x', 6) - 0.3) plate(c, 40, 48, '二十、三十', '#f8c8c8'); return { z: 1.04 + 0.05 * sg(t, at(S, 'L19x', 0), S.dur), fx: 160, fy: 100 }; }
    const calm = sg(t, S.tW, S.tW + 1.5); eyes(c, t, 30, 1 - calm, true); if (t > at(S, 'L20', 6) - 0.3 && t < S.tW + 1) { c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 12; i++) { const x = ((t * 200 + i * 37) % 360) - 20, y = 50 + (i * 17) % 80; R(c, x, y, 4, 2, '#5c7c3c'); } c.restore(); } if (t > at(S, 'L20', 6) - 0.3 && t < S.tW) plate(c, 40, 48, '陀羅尼', '#f8e8b0'); if (calm > 0.5) plate(c, 40, 48, '静寂', '#a8a8c0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['W4', OC]]);

/* ---- HH: the waterfall and the truth — he leaves, his heart stays; by the falls he thinks of turning back; the old man claps his back, a golden carp in hand; "you've taken a fancy to my lady"; (pause) "you saw the horse I led away" — the horse that stared at him — "the peddler became a horse, the horse became money, the money became this carp" (moves: falls, the carp's tail, the remembered horse) ---- */
const HH = withCuts({
  name: '滝のほとり', ch: '鯉', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23', 'L23b', 'L24']);
    if (b === 'L24') { R(c, 0, 0, W, H, '#0c0c10'); const k = sg(t, at(S, 'L24', 0), at(S, 'L24', 2)); glow(c, 160, 116, 70, 50, '#5c6c9c', 0.45); c.save(); c.globalAlpha = 1 - k; robe(c, KUSURI, 160, 150, {}); c.restore(); c.save(); c.globalAlpha = k; horse(c, 160, 132, t, 0, true); c.restore(); if (t > at(S, 'L24', 2) - 0.3) plate(c, 40, 48, 'あの家の馬は、薬売り', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L23b') { house(c, t, { time: 'night' }); dim(c, 0.4, '#1c1c3c'); horse(c, 200, 132, t, 0, true); glow(c, 220, 92, 14, 8, '#f8e8b0', 0.5 + 0.2 * Math.sin(t * 3)); return { z: 1.1 + 0.05 * sg(t, at(S, 'L23b', 0), S.dur), fx: 210, fy: 100 }; }
    waterfall(c, t);
    if (b === 'L21') { sit(c, SHO, 120, 118, {}); if (t > at(S, 'L21', 5) - 0.3) { c.save(); c.globalAlpha = 0.35; robe(c, ONNA, 60, 150, { k: 'm' }); c.restore(); plate(c, 40, 48, '引き返そうか', '#f8e8b0'); } return { z: 1.04, fx: 140, fy: 100 }; }
    sit(c, SHO, 120, 118, {}); const ox = b === 'L22' ? lerp(320, 170, sg(t, at(S, 'L22', 0), at(S, 'L22', 2))) : 170; robe(c, OYAJI, ox, 150, { f: ox > 171 ? Math.floor(t * 4) % 4 : -1, flip: true }); carp(c, ox - 12, 128, t); if (b === 'L22' && t > at(S, 'L22', 6) - 0.3) plate(c, 40, 48, '金色の鱗の、鯉', '#f8e8b0');
    return { z: 1.06, fx: 150, fy: 100 };
  }
}, [['O1', YC], ['O2', YC], ['O2b', YC]]);

/* ---- HI: who she was — the doctor's daughter whose touch eased pain; the boy lamed by the operation; she took him home to the mountain village; the rains, the flood thirteen years ago: three survived; the stream water: men she tired of breathed into beasts; "go, and don't look back" (moves: rain, flood, the stream glitters) ---- */
const HI = withCuts({
  name: '十三年前', ch: '女の正体', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27']);
    if (b === 'L27') { riverNight(c, t); const k = sg(t, at(S, 'L27', 3), at(S, 'L27', 5)); c.save(); c.globalAlpha = 1 - k; robe(c, FARMER, 160, 150, { k: 'm' }); c.restore(); if (k > 0) { c.save(); c.globalAlpha = k; monkey(c, 140, 136); toad(c, 180, 146); bat(c, 160, 90, t); c.restore(); } if (t > at(S, 'L27', 2) - 0.3) plate(c, 40, 48, '男を誘う、怪しい水', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L26') { const fl = t > at(S, 'L26', 8) - 0.3; if (fl) { flood(c, t); plate(c, 40, 48, '大水', '#f8c8c8'); if (t > at(S, 'L26', 10) - 0.3) { robe(c, ONNA, 120, 150, {}); robe(c, BOY, 150, 150, {}); robe(c, OYAJI, 180, 150, {}); plate(c, 40, 72, '生き残ったのは、三人', '#f8e8b0'); } } else { mountains(c, t, { time: 'noon', mist: true }); robe(c, ONNA, lerp(60, 150, sg(t, at(S, 'L26', 2), at(S, 'L26', 5))), 150, { f: Math.floor(t * 3) % 4 }); robe(c, BOY, lerp(40, 130, sg(t, at(S, 'L26', 2), at(S, 'L26', 5))), 150, { f: Math.floor(t * 3 + 2) % 4 }); yearFlash(c, t, at(S, 'L26', 0), '十三年前', 216, 10); } return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#2c241c'); R(c, 0, 128, W, 62, '#5c4c34'); R(c, 216, 46, 68, 68, '#3c2c1c'); R(c, 220, 50, 60, 60, '#c8c0a8'); for (let k = 1; k < 4; k++) { R(c, 220 + k * 15, 50, 1, 60, '#6c5438'); R(c, 220, 50 + k * 15, 60, 1, '#6c5438'); } /* shoji window (連絡36 確認点) */ robe(c, ONNA, 140, 150, { arm: 'reach', flip: true }); sit(c, FARMER, 100, 150, {}); if (t > at(S, 'L25', 3) - 0.3) glow(c, 118, 112, 20, 14, '#f8e8a0', 0.4 + 0.2 * Math.sin(t * 3)); plate(c, 40, 48, '麓の医者の娘', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['O3', YC]]);

/* ---- HJ: the storm and the snow — the old man walks up, carp in hand; clouds pile from the summit, thunder; the monk runs down; the downpour; the monk adds no moral; morning snow at Tsuruga, the holy man climbing the slope as if riding the clouds (moves: lightning, rain, snow, the figure rising) ---- */
const HJ = {
  name: '雪の坂道', ch: '雲に乗って', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30', 'L31', 'L32']);
    if (b === 'L31' || b === 'L32') { const k = sg(t, at(S, 'L31', 2), lastSe(S) + 2); VG(c, 0, 0, W, 130, ['#8c94a4', '#b8c0cc', '#d8dce4']); PF(c, [0, 150, 320, 40, 320, 190, 0, 190], '#e8ecf0'); for (let i = 0; i < 110; i++) { const x = (i * 37 + t * 8 + Math.sin(t + i) * 4 + 400) % W, y = (i * 53 + t * 20) % 190; R(c, x, y, 2, 2, '#ffffff'); } robe(c, OLD_SHO, lerp(80, 290, k), lerp(150, 70, k), { f: Math.floor(t * 3) % 4, s: lerp(1, 0.5, k), arm: 'staff' }); c.save(); c.globalAlpha = 0.6 * k; E(c, lerp(80, 290, k), lerp(152, 72, k), 30 * (1 - k * 0.5), 6, '#f8f8f8'); c.restore(); dim(c, sg(t, lastSe(S), S.dur) * 0.7); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L30') { inn(c, t, { snow: true }); futon(c, 60, 138); futon(c, 170, 138); sit(c, OLD_SHO, 110, 150, {}); sit(c, ME, 210, 150, { flip: true }); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L29') { mountains(c, t, { time: 'storm' }); rainFx(c, t, 80); robe(c, SHO, lerp(260, 40, sg(t, at(S, 'L29', 2), at(S, 'L29', 4))), 150, { f: Math.floor(t * 6) % 4, arm: 'staff', flip: true }); lightning(c, t, at(S, 'L29', 5)); return { z: 1.04, fx: 160, fy: 100 }; }
    mountains(c, t, { time: t > at(S, 'L28', 4) - 0.3 ? 'storm' : 'noon' }); const k = sg(t, at(S, 'L28', 0), at(S, 'L28', 4)); robe(c, OYAJI, lerp(170, 260, k), lerp(150, 110, k), { f: Math.floor(t * 3) % 4, s: lerp(1, 0.7, k) }); carp(c, lerp(158, 252, k), lerp(128, 96, k), t, lerp(0.7, 0.5, k)); if (t > at(S, 'L28', 4) - 0.3) { c.save(); c.globalAlpha = 0.7; for (let i = 0; i < 5; i++) E(c, 220 + i * 18, 44 - sg(t, at(S, 'L28', 4), at(S, 'L28', 6) + 1) * 10 - i * 3, 34, 16, '#5c5c64'); c.restore(); } lightning(c, t, at(S, 'L28', 7));
    return { z: 1.04, fx: 160, fy: 96 };
  }
};
HJ.ending = true;

/* ---- shorts ---- */
const SS1 = { name: '谷川', ch: '', bgm: 'paradise', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { riverNight(c, t); sit(c, SHO_B, 150, 140, {}); robe(c, ONNA, 180, 150, { flip: true, arm: 'reach' }); return { z: 1.06 + 0.03 * sg(t, 0, S.dur), fx: 170, fy: 100 }; } };
const SS2 = { name: '馬', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { house(c, t, { time: 'night', lamp: true }); horse(c, 200, 132, t, 0, true); glow(c, 220, 92, 14, 8, '#f8e8b0', 0.5); return { z: 1.08 + 0.04 * sg(t, 0, S.dur), fx: 200, fy: 100 }; } };
