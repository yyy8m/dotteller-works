/* ================= 記録 #034 バートリ・エルジェーベト: scenes =================
   Every scene keeps something moving (連絡33/34): the cast act through the acting library (actor() = act() presets),
   torches and candles flicker, the camera drifts. Victims are never drawn: they are candles and lights (SCRIPT 3.5). */

// BZ: cold open. moves: the soldier walks to the hatch and slides it open
const BZ = {
  name: '塗りふさがれた部屋', ch: '事件', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'H1', 'C2']);
    if (b === 'H1') return closeUp(c, t, soldierFace({ blink: blinkOf(t, 3) }), { bg: ['#141018', '#3c2c24'], spk: 'heishi' });
    if (b === 'C2') {
      R(c, 0, 0, W, H, '#0c080c'); glow(c, 160, 90, 110, 80, '#7c1c1c', 0.25 + 0.05 * Math.sin(t * 2));
      R(c, 112, 34, 96, 104, '#7c5c2c'); R(c, 116, 38, 88, 96, '#a8844c'); R(c, 120, 42, 80, 88, '#1c1418');
      blit(c, erzFace({ blink: blinkOf(t, 5) }), 160, 86, 24, 24, { s: 1.7 });
      if (after(S, t, 'C2', 0)) plate(c, 40, 46, 'バートリ・エルジェーベト', '#f8e8b0');
      if (after(S, t, 'C2', 3)) plate(c, 120, 106, '血の伯爵夫人', '#f8b0b0', '#3c0808');
      return { z: 1.02 + 0.06 * sg(t, at(S, 'C2', 0), at(S, 'C2', 0) + 6), fx: 160, fy: 86 };
    }
    if (b === 'C1') {
      const t0 = at(S, 'C1', 0), tOpen = at(S, 'C1', 3);
      if (t > tOpen + 0.8) { // looking in through the hatch
        walledRoom(c, t, { light: 1 }); R(c, 100, 140, 70, 10, '#2c2428'); E(c, 120, 142, 10, 5, '#3c3438'); PF(c, [118, 146, 150, 138, 172, 140, 176, 148, 120, 150], '#5c4c5c'); E(c, 112, 143, 7, 4, '#8c8488'); E(c, 104, 142, 4, 4, '#3c2418'); // a still figure on the floor: gown and ruff only
        c.save(); c.globalAlpha = 0.85; R(c, 0, 0, W, 40, '#000'); R(c, 0, 150, W, 90, '#000'); R(c, 0, 0, 40, H, '#000'); R(c, 280, 0, 40, H, '#000'); c.restore(); // the hatch frame
        plate(c, 40, 46, '動かなくなった女', '#f8c8c8');
        return { z: 1.05 + 0.1 * sg(t, tOpen + 0.8, tOpen + 5), fx: 140, fy: 130 };
      }
      hatchWall(c, t, { open: sg(t, tOpen - 0.2, tOpen + 0.6) });
      actor(c, HEISHI, Math.min(126, 20 + (t - t0) * 40), 150, t, t - t0 < 2.6 ? 'walk' : 'idle', { t0, k: 'z' });
      if (after(S, t, 'C1', 0)) plate(c, 40, 46, '1日1回、食べ物を差し入れる小窓', '#f8e8b0');
      return { z: 1.04, fx: 150, fy: 100 };
    }
    // C0: night castle
    nightSky(c, t, 150); moon(c, 260, 34, 9, t); castle(c, t, { night: true, lit: true, walled: true });
    yearFlash(c, t, at(S, 'C0', 0), '1614年', 216, 10, '8月21日');
    if (after(S, t, 'C0', 1)) plate(c, 40, 46, 'チェイテ城', '#f8e8b0');
    if (after(S, t, 'C0', 2)) { const p = 0.5 + 0.5 * Math.sin(t * 4); R(c, 205, 46, 13, 14, DA('#f8e8b0', 0.2 + 0.3 * p)); plate(c, 40, 72, '扉も窓も、塗りふさがれた', '#f8c8c8'); }
    return { z: 1.0 + 0.08 * sg(t, 0, at(S, 'C1', 0)), fx: 210, fy: 70 };
  }
};

// BA: birth and family. moves: the dragon ring of the crest turns, the child's moods swing
const BA = {
  name: '生い立ち', ch: '生い立ち', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1') {
      bgF(c, '#2c2420'); mapCard(c, t, { dot: [150, 112, 'ニールバートル'] });
      yearFlash(c, t, at(S, 'L1', 0), '1560年', 216, 10, '8月7日');
      if (after(S, t, 'L1', 2)) { crest(c, 262, 104, 1, t); plate(c, 40, 96, 'バートリ家', '#f8e8b0'); }
      if (after(S, t, 'L1', 4)) plate(c, 40, 46, '伯父は、のちにポーランド王', '#f8e8b0');
      return { z: 1.03 + 0.04 * Math.sin(t * 0.3), fx: 160, fy: 92 };
    }
    // L2: the family tree tied by red threads, and the girl whose moods swing
    bgF(c, '#1c1418');
    const nodes = [[60, 52], [120, 44], [180, 44], [240, 52], [90, 84], [210, 84]];
    const k = sg(t, at(S, 'L2', 0), at(S, 'L2', 1));
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) if ((i + j) % 2 === 1 && hash(i * 7 + j) < k) L(c, nodes[i][0], nodes[i][1], nodes[j][0], nodes[j][1], '#a82c2c');
    nodes.forEach(([x, y], i) => { R(c, x - 12, y - 8, 24, 16, '#d8c8a0'); crest(c, x, y, 0.28, t); });
    if (after(S, t, 'L2', 2)) { const p = Math.floor((t - at(S, 'L2', 2)) / 1.6) % 2; actor(c, ERZ_KID, 256, 150, t, p ? 'cry' : 'angry', { t0: at(S, 'L2', 2), k: 'kid', s: 1.2 }); }
    if (after(S, t, 'L2', 0)) plate(c, 40, 106, '血族どうしの結婚', '#f8c8c8');
    if (after(S, t, 'L2', 3)) plate(c, 40, 128, '感情の起伏', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

// BB: the wedding and the war hero. moves: candles in the church, banners in the wind, the march
const BB = {
  name: '結婚', ch: '結婚', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4']);
    if (b === 'L3') {
      hallBg(c, t, { wall: '#6c6050', floor: '#4c3c2c', torches: false });
      for (let k = 0; k < 5; k++) R(c, 136 + k * 10, 36, 8, 24, ['#a83c3c', '#3c5ca8', '#c8a83c', '#3c8c5c', '#a83c3c'][k]); // stained glass
      for (const x of [96, 224]) deskCandle(c, x, 132, t);
      yearFlash(c, t, at(S, 'L3', 0), '1575年');
      actor(c, ERZ, 140, 150, t, 'idle', { k: 'w', seed: 1 });
      actor(c, FER, 182, 150, t, after(S, t, 'L3', 1) ? 'nod' : 'idle', { flip: true, k: 'w', seed: 2, t0: at(S, 'L3', 1) });
      if (after(S, t, 'L3', 1)) plate(c, 40, 72, 'ナーダシュディ・フェレンツ', '#f8e8b0');
      if (after(S, t, 'L3', 3)) plate(c, 40, 46, '結婚後も、バートリの姓', '#f8e8b0');
      return { z: 1.04 + 0.04 * sg(t, at(S, 'L3', 0), at(S, 'L4', 0)), fx: 160, fy: 110 };
    }
    // L4: dusk battlefield
    VG(c, 0, 0, W, 150, ['#3c1c1c', '#8c3c24', '#c8703c']); R(c, 0, 120, W, 120, '#3c3024');
    for (let k = 0; k < 4; k++) { const x = 226 + k * 22; L(c, x, 120, x, 84, '#1c1410'); PF(c, [x, 84, x + 14 + Math.sin(t * 4 + k) * 2, 88, x, 92], '#2c5c3c'); E(c, x + 6, 88, 2, 2, '#e8e0c8'); } // the far banners
    for (let k = 0; k < 6; k++) { const sx = 230 + k * 14, sy = 110 - ((t * 8 + k * 13) % 30); E(c, sx, sy, 6, 4, DA('#5c5048', 0.4)); }
    for (let k = 0; k < 4; k++) actor(c, SOL, 40 + k * 26 + ((t * 10) % 26), 152, t, 'walk', { k: 's' + k, noMark: true, s: 0.8, seed: k });
    actor(c, FER, 150, 150, t, 'point', { k: 'b', arm: 'up' });
    if (after(S, t, 'L4', 0)) plate(c, 40, 46, 'オスマン帝国との戦い', '#f8e8b0');
    if (after(S, t, 'L4', 2)) plate(c, 40, 70, '英雄、そして残虐', '#f8c8c8');
    return { z: 1.03 + 0.03 * Math.sin(t * 0.4), fx: 160, fy: 110 };
  }
};

// BC: the lady of the castle. moves: the quill writes, children come in one by one, the mirror glints
const BC = {
  name: '城の女主人', ch: '城の女主人', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6']);
    if (b === 'L5') {
      hallBg(c, t, { wall: '#4c4034', banner: 250, arch: false });
      const nk = Math.min(6, Math.floor((t - at(S, 'L5', 0) + 0.3) / 0.45) + 1);
      if (after(S, t, 'L5', 0) && !after(S, t, 'L5', 2)) { for (let i = 0; i < nk; i++) actor(c, i % 2 ? Object.assign({}, FER, { id: 'kb' + i, cape: false, mustache: false, cap: null }) : Object.assign({}, ERZ_KID, { id: 'kg' + i }), 60 + i * 34, 152, t, 'idle', { s: 0.55 + i * 0.04, k: 'c' + i, seed: i, noMark: true }); counter(c, t, at(S, 'L5', 0), 40, 46, 6, '人の子ども'); actor(c, ERZ, 270, 150, t, 'idle', { flip: true, k: 'm' }); return { z: 1.03, fx: 160, fy: 110 }; }
      actor(c, ERZ, 130, 150, t, 'idle', { k: 'd', arm: 'hold' });
      R(c, 100, 118, 120, 8, '#5c3c24'); R(c, 104, 126, 6, 24, '#3c2818'); R(c, 210, 126, 6, 24, '#3c2818'); // desk
      R(c, 146, 108, 40, 10, '#efe4c8'); L(c, 166, 108, 166, 117, '#a89c80'); for (let k = 0; k < 3; k++) { L(c, 149, 110 + k * 3, 163, 110 + k * 3, '#6c5c4c'); L(c, 169, 110 + k * 3, 183, 110 + k * 3, '#6c5c4c'); } deskCandle(c, 206, 118, t);
      const qx = 190 + Math.sin(t * 6) * 3; L(c, qx, 112, qx + 8, 96, '#e8e0d0', 1);
      if (after(S, t, 'L5', 2)) plate(c, 40, 46, 'ラテン語・ギリシア語', '#f8e8b0');
      if (after(S, t, 'L5', 4)) plate(c, 40, 70, '城と領地を治める', '#f8e8b0');
      if (after(S, t, 'L5', 5)) { scroll(c, 226, 50, 54, 40, ['学生へ'], { seal: true, size: 12 }); }
      return { z: 1.05, fx: 150, fy: 104 };
    }
    // L6: the mirror
    hallBg(c, t, { wall: '#3c2c34', arch: false, torches: false });
    R(c, 186, 40, 64, 96, '#a8844c'); R(c, 190, 44, 56, 88, '#2c3c4c'); for (let k = 0; k < 3; k++) L(c, 196 + k * 14, 50, 206 + k * 14, 70, DA('#ffffff', 0.15));
    blit(c, tintSpr(eurFig(ERZ, { blink: blinkOf(t, 1) }), '#8ca8c8', 'mirE'), 218, 126, 13, 57, { s: 1, flip: true }); // the reflection
    actor(c, ERZ, 150, 150, t, 'idle', { k: 'v', seed: 3 });
    R(c, 100, 118, 40, 14, '#5c3c24'); for (let k = 0; k < 4; k++) { const sp = (Math.sin(t * 5 + k * 1.7) + 1) / 2; R(c, 106 + k * 8, 114, 3, 3, ['#f4f0e8', '#c83c3c', '#3c8cc8', '#e8c858'][k]); if (sp > 0.8) R(c, 107 + k * 8, 110, 1, 3, '#ffffff'); } // jewels
    if (after(S, t, 'L6', 0)) plate(c, 40, 46, 'ぜいたくと、美しさ', '#f8e8b0');
    if (after(S, t, 'L6', 3)) { plate(c, 40, 70, '夫婦の仲は、良かった', '#f8e8b0'); }
    return { z: 1.04 + 0.05 * sg(t, at(S, 'L6', 0), at(S, 'L6', 3)), fx: 190, fy: 100 };
  }
};

// BD: widowhood and the move to Čachtice. moves: candle flames, the carriage climbs the hill, the windows redden
const BD = {
  name: 'チェイテ城', ch: 'チェイテ城', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8']);
    if (b === 'L7') {
      if (!after(S, t, 'L7', 2)) {
        hallBg(c, t, { wall: '#2c2830', floor: '#1c1820', torches: false });
        R(c, 120, 118, 90, 22, '#3c2418'); R(c, 120, 118, 90, 3, '#5c3c24'); for (const x of [108, 222]) deskCandle(c, x, 140, t); // coffin
        actor(c, ERZ_W, 80, 150, t, 'sad', { k: 'f' });
        yearFlash(c, t, at(S, 'L7', 0), '1604年'); plate(c, 40, 46, '夫フェレンツ、死去', '#f8e8b0');
        return { z: 1.04, fx: 150, fy: 110 };
      }
      VG(c, 0, 0, W, 150, ['#5c6070', '#8c8c94', '#a8a49c']); castle(c, t, { x: 190 });
      const k = sg(t, at(S, 'L7', 2), at(S, 'L7', 2) + 6), cx = lerp(30, 120, k), cy = lerp(146, 126, k);
      R(c, cx - 12, cy - 12, 24, 12, '#1c1414'); E(c, cx - 8, cy, 4, 4, '#3c2c1c'); E(c, cx + 8, cy, 4, 4, '#3c2c1c'); E(c, cx - 22, cy - 6, 6, 4, '#2c2420'); // a carriage
      plate(c, 40, 46, 'チェイテ城（いまのスロバキア）', '#f8e8b0');
      return { z: 1.02 + 0.06 * k, fx: 180, fy: 90 };
    }
    VG(c, 0, 0, W, 150, ['#1c1024', '#5c2c34', '#8c4c3c']); castle(c, t, { dusk: true, lit: true });
    dim(c, 0.3 * sg(t, at(S, 'L8', 2), at(S, 'L8', 3)), '#3c0808');
    if (after(S, t, 'L8', 0)) plate(c, 40, 46, '召使いへの残虐な行い', '#f8c8c8');
    if (after(S, t, 'L8', 2)) plate(c, 40, 70, '夫の死のあと、いっそう', '#f8c8c8');
    return { z: 1.02 + 0.08 * sg(t, at(S, 'L8', 0), at(S, 'L8', 3) + 2), fx: 140, fy: 70 };
  }
};

// BE: the girls are drawn in; the pastor's complaint; rumours at court. moves: the girls walk, the quill, whispers
const BE = {
  name: '誘い', ch: '誘い', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.5 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L9') {
      if (!after(S, t, 'L9', 1)) {
        VG(c, 0, 0, W, 150, ['#2c2c3c', '#5c4c54', '#8c6c5c']); R(c, 0, 128, W, 112, '#3c3c2c');
        for (let k = 0; k < 4; k++) house(c, 12 + k * 46, 132, 36, 26, { roof: '#5c3c2c', wall: '#8c7c64' });
        R(c, 230, 108, 40, 22, '#141014'); E(c, 238, 132, 5, 5, '#2c2420'); E(c, 262, 132, 5, 5, '#2c2420'); // a dark carriage
        const t0 = at(S, 'L9', 0); actor(c, GIRL, 140 + (t - t0) * 12, 150, t, 'walk', { t0, k: 'v1', noMark: true }); actor(c, GIRL2, 112 + (t - t0) * 12, 150, t, 'walk', { t0, k: 'v2', noMark: true, seed: 2 });
        plate(c, 40, 46, '領地の農奴の娘たち', '#f8e8b0');
        return { z: 1.03, fx: 180, fy: 110 };
      }
      hallBg(c, t, { wall: '#5c5048', floor: '#3c3024', arch: false });
      actor(c, NOBGIRL, 130, 150, t, 'nod', { k: 'n', arm: 'hold', t0: at(S, 'L9', 2) });
      actor(c, Object.assign({}, NOBGIRL, { id: 'ng2', gown: '#7c4c5c', hair: '#5c3c20' }), 180, 150, t, 'idle', { k: 'n2', flip: true, seed: 4 });
      if (after(S, t, 'L9', 2)) scroll(c, 196, 46, 86, 52, ['礼儀作法を', '習いに'], { seal: true, size: 12 });
      plate(c, 40, 46, '下級貴族の娘たち', '#f8e8b0');
      return { z: 1.04, fx: 160, fy: 106 };
    }
    if (b === 'L10') {
      hallBg(c, t, { wall: '#3c3c40', floor: '#2c2824', arch: false, torches: false }); deskCandle(c, 96, 124, t);
      R(c, 70, 124, 70, 6, '#4c3424');
      actor(c, PAS, 110, 150, t, 'idle', { k: 'p', arm: 'hold' });
      if (after(S, t, 'L10', 1)) { actor(c, OFF, 220, 150, t, 'look', { k: 'o', flip: true, t0: at(S, 'L10', 1) }); actor(c, Object.assign({}, OFF, { id: 'of2', capCol: '#3c2c1c' }), 254, 150, t, 'think', { k: 'o2', flip: true }); }
      if (after(S, t, 'L10', 0)) plate(c, 40, 46, 'ルター派の牧師の訴え', '#f8e8b0');
      if (after(S, t, 'L10', 3)) plate(c, 40, 70, '名誉のため、表に出さず', '#f8e8b0');
      return { z: 1.03, fx: 160, fy: 104 };
    }
    hallBg(c, t, { wall: '#4c4448', floor: '#3c3430', banner: 160, arch: false }); eagle(c, 160, 46, 0.8);
    for (let k = 0; k < 4; k++) actor(c, Object.assign({}, OFF, { id: 'ct' + k, gown: ['#3c3448', '#5c3c2c', '#2c4c3c', '#4c2c3c'][k] }), 60 + k * 66, 150, t, k % 2 ? 'think' : 'look', { k: 'ct', flip: k >= 2, seed: k, t0: at(S, 'L11', 0) + k * 0.3 });
    plate(c, 40, 46, 'ハプスブルク家の王家', '#f8e8b0');
    if (after(S, t, 'L11', 1)) plate(c, 40, 70, 'うわさが広がる', '#f8c8c8');
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L11', 0), at(S, 'L11', 1) + 2), fx: 160, fy: 100 };
  }
};

// BF: 1610 the escape and the search. moves: the girl runs, torches move through the hall, candles for the dead
const BF = {
  name: '1610年', ch: '1610年', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.5 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'G1', 'L13']);
    if (b === 'G1') return closeUp(c, t, girlFace({ blink: blinkOf(t, 7) }), { bg: ['#0c0c14', '#2c2c3c'], spk: 'musume' });
    if (b === 'L12') {
      forest(c, t); moon(c, 60, 30, 7, t); castle(c, t, { x: 270, y: 126, night: true, lit: true });
      const t0 = at(S, 'L12', 1); if (t > t0 - 0.3) actor(c, GIRL, 250 - (t - t0) * 34, 152, t, 'run', { t0, flip: true, k: 'r', noMark: true });
      yearFlash(c, t, at(S, 'L12', 0), '1610年');
      if (after(S, t, 'L12', 1)) plate(c, 40, 46, '娘が一人、逃げ出す', '#f8e8b0');
      return { z: 1.04, fx: 180, fy: 110 };
    }
    if (!after(S, t, 'L13', 4)) {
      hallBg(c, t, { wall: '#2c2828', floor: '#1c1818', torches: false });
      const t0 = at(S, 'L13', 0);
      for (let k = 0; k < 3; k++) { const x = Math.min(50 + k * 34, -20 + k * 34 + (t - t0) * 30); actor(c, k === 1 ? SOL2 : OFF, x, 150, t, (t - t0) < 3 ? 'walk' : 'surprise', { t0: (t - t0) < 3 ? t0 : t0 + 3, k: 'sr' + k, arm: 'torch', seed: k, noMark: k !== 1 }); torchGlow(c, x + 11, 126, t); }
      if (after(S, t, 'L13', 1)) { for (let i = 0; i < 9; i++) candle(c, 186 + (i % 5) * 20, 136 + Math.floor(i / 5) * 12, t, i, 1); plate(c, 40, 46, '多くの遺体', '#f8c8c8'); }
      if (after(S, t, 'L13', 2)) { still(c, Object.assign({}, GIRL2, { gown: '#8c8c84' }), 166, 152, { pose: 'kneel', expr: 'sad', blink: blinkOf(t, 9) }); plate(c, 40, 70, 'わずかな生き残り', '#f8e8b0'); }
      return { z: 1.03, fx: 160, fy: 110 };
    }
    // the castle grounds at night, the graves
    nightSky(c, t, 150); castle(c, t, { night: true, x: 230, y: 120 }); R(c, 0, 132, W, 108, '#1c1c18');
    const n = Math.floor(8 * sg(t, at(S, 'L13', 4), at(S, 'L13', 5) + 1));
    for (let i = 0; i < n; i++) mound(c, 40 + i * 30, 146 - (i % 2) * 6, i);
    plate(c, 40, 46, '城のあちこちに、埋められていた', '#f8c8c8');
    return { z: 1.03, fx: 140, fy: 120 };
  }
};

// BG: the count palatine and the trial. moves: Thurzó points, the accomplices weep, the judge's banner
const BG = {
  name: '裁判', ch: '裁判', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15']);
    if (b === 'L14') {
      hallBg(c, t, { wall: '#3c3c4c', floor: '#2c2830', banner: 240 });
      actor(c, THU, 272, 150, t, after(S, t, 'L14', 1) ? 'point' : 'idle', { k: 't', flip: true });
      plate(c, 40, 46, 'ハンガリー副王', '#f8e8b0'); plate(c, 40, 70, 'トゥルゾー・ジェルジ伯爵', '#f8e8b0');
      if (after(S, t, 'L14', 2)) plate(c, 40, 96, '娘アンナの夫の、いとこ', '#f8e8b0');
      return { z: 1.04 + 0.04 * sg(t, at(S, 'L14', 0), at(S, 'L14', 2) + 2), fx: 160, fy: 100 };
    }
    hallBg(c, t, { wall: '#40383c', floor: '#2c2428', banner: 266, arch: false });
    R(c, 222, 100, 90, 26, '#5c3c24'); R(c, 222, 100, 90, 3, '#7c5434');
    still(c, THU, 266, 108, { blink: blinkOf(t, 2) });
    yearFlash(c, t, at(S, 'L15', 0), '1611年', 216, 10, '1月');
    if (after(S, t, 'L15', 1)) { actor(c, NOBGIRL, 60, 152, t, 'sad', { k: 'w1' }); actor(c, Object.assign({}, PAS, { id: 'fam', collar: false, gown: '#3c3428' }), 90, 152, t, 'sad', { k: 'w2', seed: 3 }); if (!after(S, t, 'L15', 3)) plate(c, 40, 82, '生き残りと、その家族の証言', '#f8e8b0'); }
    if (after(S, t, 'L15', 3)) { for (let k = 0; k < 3; k++) actor(c, Object.assign({}, MAID, { id: 'mk' + k, gown: ['#5c5040', '#4c4438', '#6c5c48'][k] }), 130 + k * 26, 152, t, 'cry', { pose: 'kneel', k: 'm' + k, flip: true, seed: k }); plate(c, 40, 82, '拷問の末に、罪を認めた', '#f8c8c8'); }
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

// BH: the testimony. moves: the candle gutters, the cage swings, the counts climb
const BH = {
  name: '証言', ch: '証言', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18']);
    if (b === 'L16') {
      hallBg(c, t, { wall: '#241c20', floor: '#181418', arch: false, torches: false });
      R(c, 120, 80, 100, 50, '#3c1c24'); R(c, 116, 50, 6, 84, '#2c1c14'); R(c, 218, 50, 6, 84, '#2c1c14'); R(c, 116, 48, 108, 8, '#5c2430'); R(c, 124, 96, 92, 26, '#c8c0b0'); // canopy bed
      for (let i = 0; i < 60; i++) R(c, 100 + hash(i * 3) * 140, 132 + hash(i * 5) * 18, 2, 1, '#8c8888'); // ash on the floor
      R(c, 40, 118, 50, 6, '#4c3424'); L(c, 50, 116, 74, 110, '#5c3c24', 2); for (let k = 0; k < 4; k++) L(c, 80 + k * 2, 117, 80 + k * 2, 112, '#c8ccd4'); deskCandle(c, 60, 118, t);
      if (after(S, t, 'L16', 0)) plate(c, 40, 46, '証言によれば', '#f8e8b0');
      if (after(S, t, 'L16', 3)) plate(c, 40, 70, '寝台のまわりに、灰', '#f8c8c8');
      return { z: 1.04 + 0.06 * sg(t, at(S, 'L16', 3), at(S, 'L16', 4) + 2), fx: 170, fy: 130 };
    }
    if (b === 'L17') {
      R(c, 0, 0, W, H, '#0c080c'); glow(c, 160, 90, 90, 70, '#5c2c2c', 0.3);
      spikeCage(c, 160, 88, t);
      plate(c, 40, 46, '内側にとげの生えた檻', '#f8c8c8');
      return { z: 1.06 + 0.06 * Math.sin(t * 0.5), fx: 160, fy: 90 };
    }
    R(c, 0, 0, W, H, '#0c0a10');
    const rows = [['L18', 1, 80, '裁判'], ['L18', 3, 300, '王の手紙'], ['L18', 5, 650, '本人の記録']];
    rows.forEach(([id, k, n, lab], i) => { if (!after(S, t, id, k)) return; const y = 50 + i * 30; plate(c, 40, y, lab, '#c8c8d8'); counter(c, t, at(S, id, k), 140, y, n, '人', i === 2 ? '#f8b0b0' : '#f8e8b0'); }); const nc = after(S, t, 'L18', 5) ? 11 : after(S, t, 'L18', 3) ? 7 : after(S, t, 'L18', 1) ? 3 : 0; for (let i = 0; i < nc; i++) candle(c, 50 + i * 22, 148, t, i, 1);
    return { z: 1.02, fx: 160, fy: 90 };
  }
};

// BI: the verdict and the walling in. moves: the seal, the far pyre, the masons' trowels, the plaster rising
const BI = {
  name: '幽閉', ch: '幽閉', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.5 : 1.2); },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21']);
    if (b === 'L19') {
      bgF(c, '#1c1418'); scroll(c, 70, 30, 180, 64, ['判決', '1611年1月'], { seal: true });
      if (after(S, t, 'L19', 1)) { plate(c, 40, 102, '共犯の従僕は、斬首', '#f8c8c8'); }
      if (after(S, t, 'L19', 2)) { pyreGlow(c, 262, 140, t); plate(c, 40, 126, '女中2人は、火刑', '#f8c8c8'); }
      return { z: 1.03, fx: 160, fy: 90 };
    }
    if (b === 'L20') {
      hallBg(c, t, { wall: '#3c3430', floor: '#241c18' });
      const t0 = at(S, 'L20', 2); const k = sg(t, t0, t0 + 4);
      actor(c, ERZ, lerp(60, 140, k), 150, t, k > 0 && k < 1 ? 'walk' : 'idle', { t0, k: 'e', expr: 'angry' });
      actor(c, SOL2, lerp(30, 110, k), 150, t, k > 0 && k < 1 ? 'walk' : 'idle', { t0, k: 'g', noMark: true });
      if (after(S, t, 'L20', 1)) plate(c, 40, 46, '高貴な生まれ、死刑にはならず', '#f8e8b0');
      if (after(S, t, 'L20', 2)) plate(c, 40, 70, '自分の寝室に、一生', '#f8c8c8');
      return { z: 1.03, fx: 140, fy: 110 };
    }
    if (!after(S, t, 'L21', 4)) {
      hatchWall(c, t, { open: 0 });
      const k = sg(t, at(S, 'L21', 0), at(S, 'L21', 2) + 1); R(c, 110, 150 - 120 * (1 - k), 100, 120 * (1 - k), '#2c2420'); // not yet plastered (shrinking)
      actor(c, MASON, 92, 152, t, 'idle', { k: 'ma', arm: 'trowel' }); actor(c, Object.assign({}, MASON, { id: 'ms2' }), 236, 152, t, 'idle', { k: 'mb', arm: 'trowel', flip: true, seed: 2 });
      for (let i = 0; i < 4; i++) { const dy = ((t * 30 + i * 9) % 30); R(c, 104 + (i % 2) * 112, 120 + dy, 2, 2, '#c8c0b0'); }
      plate(c, 40, 46, '扉と窓を、漆喰で塗りふさぐ', '#f8e8b0');
      if (after(S, t, 'L21', 2)) plate(c, 40, 70, '残されたのは、小窓だけ', '#f8e8b0');
      return { z: 1.04, fx: 160, fy: 100 };
    }
    nightSky(c, t, 150); castle(c, t, { night: true, gallows: true, walled: true });
    plate(c, 40, 46, '屋上に、絞首台', '#f8c8c8');
    return { z: 1.02 + 0.06 * sg(t, at(S, 'L21', 4), at(S, 'L21', 6) + 2), fx: 200, fy: 80 };
  }
};

// BJ: the other view (turning point). moves: the scales sway and tip, arrows across the map, stamps
const BJ = {
  name: 'もう一つの見方', ch: 'もう一つの見方', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24', 'L25', 'L26', 'L27', 'L28']);
    if (b === 'L22') { R(c, 0, 0, W, H, '#0c0c14'); glow(c, 160, 80, 90, 60, '#c8a85c', 0.15); scales(c, 160, 60, t); if (after(S, t, 'L22', 1)) plate(c, 40, 46, 'もう一つの見方', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L22', 0), at(S, 'L22', 1) + 2), fx: 160, fy: 90 }; }
    if (b === 'L23') {
      bgF(c, '#1c1418'); actor(c, ERZ, 64, 150, t, 'angry', { k: 'd' });
      stamp(c, t, at(S, 'L23', 1) - 0.2, 74, 60, '否認', 70);
      if (after(S, t, 'L23', 2)) { scroll(c, 160, 44, 120, 70, ['罪を認めます'], { size: 12 }); L(c, 170, 80, 270, 100, '#a81c1c', 2); plate(c, 100, 124, '拷問で引き出された証言', '#f8c8c8'); }
      return { z: 1.03, fx: 160, fy: 100 };
    }
    if (b === 'L24') {
      hallBg(c, t, { wall: '#4c3c34', floor: '#2c241c', arch: false });
      yearFlash(c, t, at(S, 'L24', 0), '1609年');
      actor(c, ERZ, 140, 150, t, 'idle', { k: 'r' }); still(c, Object.assign({}, OFF, { id: 'suit' }), 176, 150, { blink: blinkOf(t, 4) }, { flip: true });
      if (after(S, t, 'L24', 1)) plate(c, 40, 46, '再婚の望み', '#f8e8b0');
      if (after(S, t, 'L24', 2)) { for (let k = 0; k < 3; k++) actor(c, Object.assign({}, OFF, { id: 'rl' + k, gown: ['#2c2c2c', '#3c2c2c', '#2c2c3c'][k] }), 230 + k * 24, 150, t, 'angry', { k: 'rl', flip: true, seed: k }); for (let k = 0; k < 5; k++) E(c, 246 + k * 6, 86 - (k % 2) * 3, 3, 3, '#e8c858'); plate(c, 40, 70, '遺産を心配した親戚', '#f8c8c8'); }
      return { z: 1.03, fx: 180, fy: 104 };
    }
    if (b === 'L25') {
      bgF(c, '#2c2420'); mapCard(c, t, { dot: [206, 108, 'ガーボル'], dot2: [70, 60, 'ウィーン'] });
      const k = sg(t, at(S, 'L25', 2), at(S, 'L25', 3)); L(c, 80, 64, lerp(80, 196, k), lerp(64, 104, k), '#a81c1c', 2); L(c, 196, 108, lerp(196, 84, k), lerp(108, 70, k), '#2c2c5c', 2);
      eagle(c, 60, 116, 0.6);
      if (after(S, t, 'L25', 0)) plate(c, 40, 46, 'トランシルヴァニア公 ガーボル', '#f8e8b0');
      if (after(S, t, 'L25', 4)) plate(c, 40, 124, 'その矢先の逮捕', '#f8c8c8');
      return { z: 1.03, fx: 160, fy: 92 };
    }
    if (b === 'L26') {
      bgF(c, '#1c1418'); scroll(c, 70, 40, 180, 80, ['借用書', '王 → フェレンツ'], { seal: true });
      stamp(c, t, at(S, 'L26', 4), 200, 100, '帳消し', 80);
      plate(c, 40, 126, '一族や子孫の主張', '#f8e8b0');
      return { z: 1.03, fx: 160, fy: 90 };
    }
    if (b === 'L27') { bgF(c, '#2c2420'); mapCard(c, t, { dot: [84, 116, '西部の大貴族'] }); stamp(c, t, at(S, 'L27', 2), 200, 100, '没収', 70); plate(c, 40, 46, '偽りの罪で、領地を没収', '#f8e8b0'); return { z: 1.03, fx: 120, fy: 92 }; }
    // L28
    hallBg(c, t, { wall: '#3c3c4c', floor: '#2c2830', arch: false });
    for (let k = 0; k < 3; k++) actor(c, Object.assign({}, OFF, { id: 'bf' + k }), 70 + k * 34, 150, t, 'idle', { k: 'bf', seed: k, noMark: true }); 
    scales(c, 230, 56, t, after(S, t, 'L28', 2) ? -0.2 : 0);
    plate(c, 40, 46, '取り調べには、バートリ一族も', '#f8e8b0');
    if (after(S, t, 'L28', 3)) plate(c, 40, 70, '作り話とは、考えにくい', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

// BK: the vampire legend, told as old pictures (sepia). moves: bats, steam, the drop of blood, the book's pages
const BK = {
  name: '吸血鬼伝説', ch: '吸血鬼伝説', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32', 'L33']);
    if (b === 'L29') { nightSky(c, t, 150); moon(c, 160, 40, 14, t); castle(c, t, { night: true, x: 160 }); for (let i = 0; i < 7; i++) bat(c, (60 + i * 40 + t * 30) % 340 - 10, 40 + (i % 3) * 16 + Math.sin(t * 3 + i) * 6, t, i); plate(c, 40, 46, 'もっと恐ろしい話', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 70 }; }
    R(c, 0, 0, W, H, '#140c08');
    if (b === 'L30') {
      sepiaFrame(c, 60, 34, 200, 106, () => { R(c, 60, 34, 200, 106, '#d8c49c'); const hx = 150, hy = 100; E(c, hx, hy, 26, 14, '#c8a884'); for (let k = 0; k < 4; k++) { R(c, hx + 18 + k * 2, hy - 10 + k * 6, 22 - k * 2, 5, '#c8a884'); E(c, hx + 40 - k * 2, hy - 8 + k * 6, 2.5, 2.5, '#d8b894'); } PF(c, [hx - 6, hy - 10, hx + 6, hy - 24, hx + 12, hy - 20, hx + 4, hy - 8], '#c8a884'); R(c, hx - 60, hy - 8, 36, 18, '#8c6c54'); R(c, hx - 60, hy - 8, 36, 2, '#a88c6c'); if (after(S, t, 'L30', 1) && !after(S, t, 'L30', 3)) E(c, hx + 4, hy - 2, 4, 3, '#7c1c14'); if (after(S, t, 'L30', 2)) { const wx = hx - 4 + Math.sin(t * 5) * 12; R(c, wx - 10, hy - 14, 20, 12, '#efe8d8'); R(c, wx - 10, hy - 14, 20, 1, '#c8c0b0'); } if (after(S, t, 'L30', 3)) for (let k = 0; k < 5; k++) { const a = sg(t, at(S, 'L30', 3), at(S, 'L30', 3) + 1.5); R(c, 130 + k * 14, 80 - a * 10 - (k % 2) * 4, 2, 2, DA('#fff8e0', a)); } });
      plate(c, 40, 46, '伝説によれば', '#f8e8b0');
      return { z: 1.02 + 0.08 * sg(t, at(S, 'L30', 0), at(S, 'L31', 0)), fx: 170, fy: 96 };
    }
    if (b === 'L31') {
      sepiaFrame(c, 60, 34, 200, 106, () => { if (!after(S, t, 'L31', 3)) { R(c, 60, 34, 200, 106, '#c8b08c'); E(c, 160, 120, 60, 16, '#6c5434'); E(c, 160, 116, 54, 10, '#5c2418'); for (let k = 0; k < 5; k++) { const y = 100 - ((t * 10 + k * 7) % 30); E(c, 120 + k * 20, y, 5, 3, DA('#e8dcc8', 0.5)); } } else { R(c, 60, 34, 200, 106, '#c8b08c'); ironMaiden(c, 214, 136, t, { sepia: true }); } });
      if (after(S, t, 'L31', 3)) plate(c, 40, 46, '鉄の処女', '#f8e8b0'); else plate(c, 40, 46, '若い娘の生き血を求めた', '#f8c8c8');
      if (after(S, t, 'L31', 4)) plate(c, 40, 70, '…と言われています', '#c8c8d8');
      return { z: 1.02 + 0.06 * sg(t, at(S, 'L31', 0), at(S, 'L32', 0)), fx: 190, fy: 96 };
    }
    if (b === 'L32') {
      sepiaFrame(c, 70, 34, 180, 106, () => { R(c, 70, 34, 180, 106, '#d0b890'); R(c, 70, 120, 180, 20, '#a8906c'); ironMaiden(c, 200, 130, t, { sepia: true }); R(c, 100, 90, 30, 40, '#a8906c'); });
      plate(c, 40, 46, '19世紀の絵', '#f8e8b0');
      if (after(S, t, 'L32', 2)) { for (let i = 0; i < 5; i++) bat(c, 40 + ((i * 60 + t * 40) % 280), 130 + Math.sin(t * 2 + i) * 8, t, i); plate(c, 40, 70, '吸血鬼のイメージ', '#f8c8c8'); }
      return { z: 1.02 + 0.06 * sg(t, at(S, 'L32', 0), at(S, 'L33', 0)), fx: 200, fy: 96 };
    }
    R(c, 110, 36, 100, 110, '#3c1c24'); R(c, 114, 40, 92, 102, '#5c2430'); TX(c, 'CARMILLA', 124, 56, '#e8d8b8', 16, null); TX(c, '1872', 140, 112, '#e8d8b8', 12, null); bat(c, 160, 88, t, 0);
    if (after(S, t, 'L33', 3)) stamp(c, t, at(S, 'L33', 3), 220, 110, '定かではない', 110, '#5c5c7c');
    plate(c, 40, 46, '吸血鬼小説『カーミラ』', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 90 };
  }
};

// BL: the horror close-up, then the walled room and the end. moves: the tally grows, the light through the hatch, the soldier
const BL = {
  name: '最期', ch: '最期', bgm: 'requiem',
  init(S) { S.th = 0.2; S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (t < at(S, 'L34', 0) - 0.3) { horrorCloseup(c, t - S.th, erzFace({ cold: true }), [[18.5, 21.5], [27.5, 21.5]]); return { z: 1, fx: 160, fy: 120 }; }
    const b = beat(S, t, ['L34', 'L35']);
    if (b === 'L34') {
      const m = Math.floor(42 * sg(t, at(S, 'L34', 0), at(S, 'L34', 2) + 2));
      walledRoom(c, t, { light: 0.6 + 0.2 * Math.sin(t * 0.7), marks: m });
      actor(c, ERZ_OLD, 150, 152, t, 'sad', { pose: 'sit', k: 'o' });
      if (after(S, t, 'L34', 2)) plate(c, 40, 46, '3年半', '#f8e8b0');
      return { z: 1.05, fx: 160, fy: 110 };
    }
    const t0 = at(S, 'L35', 1);
    hatchWall(c, t, { open: sg(t, t0, t0 + 0.8) });
    actor(c, HEISHI, 126, 150, t, after(S, t, 'L35', 1) ? 'surprise' : 'idle', { t0, k: 'h' });
    yearFlash(c, t, at(S, 'L35', 0), '1614年', 216, 10, '8月21日', 9);
    if (after(S, t, 'L35', 2)) plate(c, 40, 46, '54歳', '#f8e8b0');
    if (after(S, t, 'L35', 3)) plate(c, 40, 70, '領地は、子どもたちへ', '#f8e8b0');
    return { z: 1.04, fx: 150, fy: 100 };
  }
};

// BM: the ending. moves: the three numbers, the candles, dawn over the ruin
const BM = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37']);
    if (b === 'L36') {
      R(c, 0, 0, W, H, '#0c0a10');
      [['L36', 0, '80人'], ['L36', 1, '300人'], ['L36', 2, '650人']].forEach(([id, k, s], i) => { if (after(S, t, id, k)) plate(c, 60 + i * 80, 50, s, '#f8e8b0'); });
      if (after(S, t, 'L36', 3)) for (let i = 0; i < 11; i++) candle(c, 50 + i * 22, 130, t, i, 1);
      return { z: 1.02, fx: 160, fy: 96 };
    }
    VG(c, 0, 0, W, 150, ['#3c3c5c', '#8c6c7c', '#e8a87c']); castle(c, t, { ruin: true });
    const k = sg(t, at(S, 'L37', 0), S.tEnd); c.save(); c.globalAlpha = 0.25 * k; E(c, 160, 150, 160, 40, '#f8e0a0'); c.restore();
    if (after(S, t, 'L37', 0) && !after(S, t, 'L37', 3) && t < S.tEnd) plate(c, 40, 124, '血の伯爵夫人', '#f8c8c8');
    if (after(S, t, 'L37', 3) && t < S.tEnd) plate(c, 40, 124, '小窓だけが、知っていた', '#f8e8b0');
    return { z: 1.02 + 0.03 * k, fx: 160, fy: 110 };
  }
};

/* ---- short / TikTok ---- */
const SS1 = { name: '小窓', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { hatchWall(c, t, { open: 0 }); actor(c, HEISHI, 126, 150, t, 'idle', { k: 's1' }); blit(c, erzFace({ blink: blinkOf(t, 5) }), 268, 60, 24, 24, { s: 0.9 }); return { z: 1.06, fx: 160, fy: 100 }; } };
const SST = { name: '犠牲者', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { R(c, 0, 0, W, H, '#0c0a10'); counter(c, t, at(S, 'T2', 1), 70, 60, 80, '人'); counter(c, t, at(S, 'T2', 2), 170, 60, 650, '人', '#f8b0b0'); for (let i = 0; i < 11; i++) candle(c, 50 + i * 22, 130, t, i, 1); return { z: 1.03, fx: 160, fy: 96 }; } };
const SS2 = { name: 'ある日', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { hatchWall(c, t, { open: sg(t, at(S, 'S2', 2), at(S, 'S2', 3) + 0.6) }); actor(c, HEISHI, 126, 150, t, 'idle', { k: 's2' }); return { z: 1.04 + 0.08 * sg(t, 0, 6), fx: 160, fy: 96 }; } };
