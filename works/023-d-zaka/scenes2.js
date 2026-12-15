/* ================= 文庫 #023 D坂の殺人事件: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
const home = v => { window.__akHome = v; };
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const AKC = CU(akechiY, ['#0c1418', '#2c4c4c'], 'akechi');
const AKH = CU(akechiY, ['#1c1810', '#4c4030'], 'akechi', { home: true });
const AKS = (c, t) => closeUp(c, t, akechiY({ home: true, grin: true, blink: 0 }), { bg: ['#2c2010', '#6c5020'], spk: 'akechi', lines: '#c8a048' });
const AKX = CU(akechiY, ['#04040c', '#1c1c3c'], 'akechi', { home: true, sharp: true }, { lines: '#5c6ca8' });
const WTC = CU(watashiFace, ['#141c24', '#3c4c5c'], 'watashi', { sharp: true }, { lines: '#8c3c3c' });
const KBC = CU(kobaFace, ['#0c0c10', '#2c2c34'], 'kobayashi');
const G1C = CU(gaku1Face, ['#04040c', '#1c1c2c'], 'gakusei1');
const G2C = CU(gaku2Face, ['#2c2c34', '#a8a8b0'], 'gakusei2');
const murmur = (c, t, words, xs, y) => { for (let i = 0; i < words.length; i++) { const u = fr(t * 0.45 + i / words.length); c.save(); c.globalAlpha = Math.min(1, 1.3 * Math.sin(u * Math.PI)); TX(c, words[i], xs[i], y - u * 14, '#fff4d8', 12, '#000000'); c.restore(); } };

/* ---- DZ: cold open — the bookshop across the night street, the lattice slams; the block with three ways crossed out; the dark room ---- */
const DZ = {
  name: '消えた犯人', ch: 'プロローグ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0') { const lat = 1 - sg(t, at(S, 'C0', 2), at(S, 'C0', 2) + 0.3); dzaka(c, t, { lat }); for (let i = 0; i < 2; i++) robe(c, TOWN[i], lerp(-20, 340, fr(t * 0.03 + i * 0.5)), 150, { f: walk(t + i), s: 0.95 }); plate(c, 40, 46, aft(S, t, 'C0', 2) ? '古本屋の奥で' : '大正の東京、D坂', '#f8e8b0'); return { z: 1.1 + 0.2 * pk(S, t, 'C0'), fx: lerp(160, 182, pk(S, t, 'C0')), fy: 96 }; }
    if (b === 'C1') { blockMap(c, t, { x: pk(S, t, 'C1') * 1.3 }); plate(c, 40, 40, '表も、裏も、二階も', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    backRoom(c, t, { lit: 0, slit: true }); const k = sg(t, at(S, 'C2', 0), at(S, 'C2', 0) + 1.5); c.save(); c.globalAlpha = 0.5 + 0.4 * Math.sin(t * 2); silh(c, 160, 140, 1, '#2c2c3c'); c.restore(); stamp(c, t, at(S, 'C2', 1), 160, 70, 'どこへ？', 96);
    return { z: 1.06 + 0.08 * k, fx: 160, fy: 96 };
  }
};

/* ---- DA: the idle young man in the Hakubaiken, the bookshop through the window ---- */
const DA_ = {
  name: '白梅軒', ch: '白梅軒の窓から', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1') { if (!aft(S, t, 'L1', 4)) { magazine(c, t); plate(c, 40, 34, '明智小五郎、はじめての事件', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L1'), fx: 160, fy: 84 }; }
      cafe(c, t); sit(c, WATASHI, 126, 150, { blink: blinkOf(t, 4), expr: 'normal' }); robe(c, { id: 'wa', robe: '#e8e4dc', robe2: '#d0ccc4', trim: '#f8f4ec', sash: '#c83c3c', skin: '#f0d8c4', skin2: '#d0b4a0', hair: '#141418', hat: 'bun', female: true }, 250, 150, { f: walk(t), s: 0.9 }); plate(c, 40, 48, '仕事もない、ひまな若者', '#f8e8b0'); return { z: 1.1, fx: 150, fy: 110 }; }
    dzaka(c, t, { win: true }); sit(c, WATASHI, 90, 160, { flip: true, blink: blinkOf(t, 5) }); plate(c, 40, 46, aft(S, t, 'L2', 3) ? 'みすぼらしい古本屋' : '冷たいコーヒー', '#f8e8b0');
    return { z: 1.06 + 0.1 * pk(S, t, 'L2'), fx: lerp(150, 170, pk(S, t, 'L2')), fy: 96 };
  }
};

/* ---- DB: the bookseller's wife (memory, warm), then the lattice slams shut ---- */
const DB = {
  name: '格子', ch: '閉まった格子', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L3', 'L4']);
    if (b === 'L3') { if (!aft(S, t, 'L3', 3)) { shopIn(c, t, { lat: 1 }); robe(c, WIFE, 208, 150, { pose: 'sit', blink: blinkOf(t, 4), expr: 'smile' }); glow(c, 208, 110, 60, 50, '#f8c8a8', 0.2); plate(c, 40, 34, '古本屋のおかみさん', '#f8e8b0'); return { z: 1.12, fx: 190, fy: 104 }; }
      cafe(c, t); sit(c, WATASHI, 110, 150, { blink: blinkOf(t, 4) }); akechi(c, 210, 150, { pose: 'sit', s: 1, blink: blinkOf(t + 1, 5) }); plate(c, 40, 34, aft(S, t, 'L3', 5) ? '明智小五郎' : 'おさななじみ', '#f8e8b0'); return { z: 1.1, fx: 160, fy: 108 }; }
    const t0 = at(S, 'L4', 1), lat = 1 - sg(t, t0, t0 + 0.2); dzaka(c, t, { lat, win: true }); if (t > t0 && t < t0 + 0.5) dim(c, 0.2, '#f8f0e0');
    plate(c, 40, 46, aft(S, t, 'L4', 2) ? 'わざわざ閉めるなんて' : 'ピシャリ', '#f8e8b0');
    return { z: lerp(1.2, 2.2, sg(t, at(S, 'L4', 0), t0)), fx: 180, fy: 86, ...(t > t0 && t < t0 + 0.4 ? shake(t, 1.5) : {}) };
  }
};

/* ---- DC: Akechi saunters in; four book thieves; the two cross the street ---- */
const DC = {
  name: '本泥坊', ch: '四人目の本泥坊', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L5', 'AK1', 'L6']);
    if (b === 'L5') { cafe(c, t); sit(c, WATASHI, 110, 150, { blink: blinkOf(t, 4) }); const k = sg(t, at(S, 'L5', 0), at(S, 'L5', 2)); akechi(c, lerp(330, 210, k), 150 + (k < 1 ? Math.abs(Math.sin(t * 8)) * 1.5 : 0), { f: k < 1 ? walk(t) : -1, flip: true, s: 1, pose: k >= 1 ? 'sit' : undefined }); plate(c, 40, 34, '肩をふる、妙な歩き方', '#f8e8b0'); return { z: 1.1, fx: 170, fy: 108 }; }
    if (b === 'AK1') { dzaka(c, t, { lat: 0, win: true }); const u = fr(t * 0.25); robe(c, TOWN[1], lerp(150, 60, u), 150, { f: walk(t), s: 0.9 }); R(c, lerp(150, 60, u) + 4, 120, 8, 10, '#7c2c2c'); murmur(c, t, ['こそこそ'], [120], 110); stamp(c, t, at(S, 'AK1', 2), 250, 60, '四人目', 80); return { z: 1.18, fx: 150, fy: 100 }; }
    dzaka(c, t, { lat: 0 }); const k = sg(t, at(S, 'L6', 3), at(S, 'L6', 3) + 3); robe(c, WATASHI, lerp(120, 150, k), lerp(166, 150, k), { f: walk(t), s: 1 }); akechi(c, lerp(150, 176, k), lerp(170, 152, k), { f: walk(t + 0.5), s: 1 });
    plate(c, 40, 46, aft(S, t, 'L6', 2) ? 'だれも出てこない' : '店番がいない', '#f8e8b0');
    return { z: 1.12, fx: 160, fy: 110 };
  }
};

/* ---- DD: no answer; the dark back room; the switch; the light; the woman lying there ---- */
const DD = {
  name: '奥の間', ch: '奥の間の死体', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L7', 'L8']);
    if (b === 'L7') { if (!aft(S, t, 'L7', 2)) { shopIn(c, t, { lat: 0, open: sg(t, at(S, 'L7', 1), at(S, 'L7', 1) + 0.8) * 0.5 }); robe(c, WATASHI, 150, 150, { arm: 'reach' }); akechi(c, 110, 150, {}); plate(c, 40, 34, '返事がない', '#f8e8b0'); return { z: 1.12, fx: 170, fy: 104 }; }
      backRoom(c, t, { lit: 0, slit: true, people: [cc => akechi(cc, 92, 150, { arm: 'reach', flip: true })] }); const g = sg(t, at(S, 'L7', 3), at(S, 'L7', 3) + 0.3); if (g > 0) { c.save(); c.globalAlpha = 0.8; E(c, 101, 80, 3, 3, '#f8f0c8'); c.restore(); } plate(c, 40, 34, 'スイッチ', '#f8e8b0'); return { z: 1.3, fx: 110, fy: 96 }; }
    const lit = sg(t, at(S, 'L8', 0) - 0.3, at(S, 'L8', 0)); backRoom(c, t, { lit, body: true, people: [cc => akechi(cc, 92, 150, { flip: true, expr: 'shock' }), cc => robe(cc, WATASHI, 250, 150, { expr: 'shock' })] });
    if (t < at(S, 'L8', 0) + 0.15 && t > at(S, 'L8', 0) - 0.3) dim(c, 0.5, '#fff8e0');
    plate(c, 40, 34, aft(S, t, 'L8', 2) ? '首をしめられて' : '部屋の隅に', '#f8e8b0');
    return { z: 1.06 + 0.06 * pk(S, t, 'L8'), fx: 150, fy: 100 };
  }
};

/* ---- DE: alone with the dead; the street noise beyond the shoji; the police and the doctor ---- */
const DE = {
  name: '障子一枚', ch: '障子一枚へだてて', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L9', 'L10']);
    if (b === 'L9') { if (!aft(S, t, 'L9', 2)) { dzaka(c, t, { lat: 0 }); akechi(c, lerp(170, 340, sg(t, at(S, 'L9', 0), at(S, 'L9', 1) + 1)), 150, { f: walk(t * 1.5) }); plate(c, 40, 46, '電話をかけに走る', '#f8e8b0'); return { z: 1.1, fx: 200, fy: 104 }; }
      R(c, 0, 0, W, 150, '#e8dcc0'); for (let gx = 0; gx < W; gx += 32) R(c, gx, 0, 2, 150, '#7c5c3c'); for (let gy = 0; gy < 150; gy += 30) R(c, 0, gy, W, 2, '#7c5c3c'); for (let i = 0; i < 3; i++) { const x = (fr(t * 0.06 + i / 3) * 400) - 40; c.save(); c.globalAlpha = 0.5; silh(c, x, 140, 1.1, '#5c4c3c'); c.restore(); } R(c, 0, 150, W, H - 150, '#a89c6c'); noteFlo(c, 220, 60, t); robe(c, WATASHI, 160, 160, { expr: 'sad', blink: blinkOf(t, 3) });
      plate(c, 40, 34, aft(S, t, 'L9', 5) ? '人が死んでいるのに' : 'のんきな下駄の音', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 100 }; }
    backRoom(c, t, { lit: 1, body: true, people: [cc => person(cc, JUNSA, 200, 150, {}), cc => person(cc, ISHA, 150, 150, { arm: 'point' })] });
    plate(c, 40, 34, aft(S, t, 'L10', 4) ? 'さけび声も、だれも' : aft(S, t, 'L10', 2) ? '右手で、首を' : '警察がやって来る', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 100 };
  }
};

/* ---- DF: Kobayashi bangs the shutters to; the powder on the switch ---- */
const DF = {
  name: '小林刑事', ch: '名探偵、小林刑事', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['KB1', 'L11']);
    if (b === 'KB1') { shopIn(c, t, { lat: 0 }); for (let i = 0; i < 3; i++) robe(c, TOWN[i], 30 + i * 40, 150, { expr: 'shock' }); person(c, KOBA, 200, 150, { arm: 'point', expr: 'angry' }); return { z: 1.1, fx: 160, fy: 104 }; }
    if (!aft(S, t, 'L11', 4)) { shopIn(c, t, { lat: 0 }); const k = sg(t, at(S, 'L11', 0), at(S, 'L11', 1)); R(c, 0, 0, W * (1 - k) * 0.3, 150, '#4c3c2c'); person(c, KOBA, 160, 150, { arm: 'point' }); plate(c, 40, 34, aft(S, t, 'L11', 2) ? '足跡も、落とし物もない' : '名探偵と評判の', '#f8e8b0'); return { z: 1.12, fx: 160, fy: 104 }; }
    backRoom(c, t, { lit: 1, powder: true, people: [cc => person(cc, KOBA, 130, 150, { arm: 'reach', flip: true })] }); plate(c, 40, 34, aft(S, t, 'L11', 7) ? '消したのは、犯人' : 'スイッチに、指紋', '#f8e8b0');
    return { z: 1.5 + 0.2 * sg(t, at(S, 'L11', 4), at(S, 'L11', 6)), fx: 104, fy: 84 };
  }
};

/* ---- DG: the alley and the ice-cream man; the sweet-seller's shakuhachi; three ways shut: gone like smoke ---- */
const DG = {
  name: '密室', ch: '煙のように消えた', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L12', 'L13', 'L14']);
    if (b === 'L12') { alley(c, t, {}); person(c, ICE, 268, 150, { blink: blinkOf(t, 4) }); if (aft(S, t, 'L12', 3)) { const u = fr(t * 0.3); E(c, lerp(150, 170, u), 146, 4, 3, '#3c3c3c'); E(c, lerp(150, 170, u) + 4, 143, 2, 2, '#3c3c3c'); } plate(c, 40, 34, aft(S, t, 'L12', 3) ? '猫の子一匹、通らない' : '行き止まりの路地', '#f8e8b0'); return { z: 1.1, fx: 190, fy: 104 }; }
    if (b === 'L13') { roofs(c, t); plate(c, 40, 34, '物干しで、尺八', '#f8e8b0'); return { z: 1.08 + 0.05 * pk(S, t, 'L13'), fx: 190, fy: 96 }; }
    blockMap(c, t, { x: 1 + sg(t, at(S, 'L14', 0), at(S, 'L14', 3)) * 0.0 + Math.min(1, sg(t, at(S, 'L14', 1), at(S, 'L14', 4))), ghost: aft(S, t, 'L14', 5) });
    if (aft(S, t, 'L14', 5)) { const u = sg(t, at(S, 'L14', 5), at(S, 'L14', 5) + 2); for (let i = 0; i < 8; i++) E(c, 138 + Math.sin(i * 2 + t) * 10 * u, 100 - u * 40 - i * 4, 6 + u * 6, 4 + u * 3, DA('#c8c8d0', 0.4 * (1 - u))); }
    stamp(c, t, at(S, 'L14', 6), 240, 128, '消えた', 80);
    return { z: 1.04 + 0.05 * pk(S, t, 'L14'), fx: 160, fy: 92 };
  }
};

/* ---- DH: the two students at the bookstall: black — white ---- */
const DH = {
  name: '黒と白', ch: '黒か、白か', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L15', 'G1', 'G2', 'L16']);
    if (b === 'L15') { shopIn(c, t, { lat: 1 - sg(t, at(S, 'L15', 3), at(S, 'L15', 3) + 0.3) }); person(c, GAKU1, 120, 150, { flip: true }); person(c, GAKU2, 150, 150, { flip: true }); if (aft(S, t, 'L15', 3)) { c.save(); c.globalAlpha = 0.5; silh(c, 208, 120, 0.6, '#1c1c24'); c.restore(); } plate(c, 40, 34, aft(S, t, 'L15', 3) ? '格子のすきまに、男' : '二人の学生', '#f8e8b0'); return { z: 1.1, fx: 170, fy: 100 }; }
    if (b === 'G1') { latticeCU(c, t, { cloth: 'black' }); plate(c, 40, 34, '黒', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 90 }; }
    if (b === 'G2') { latticeCU(c, t, { cloth: 'white' }); plate(c, 40, 34, '白', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 90 }; }
    R(c, 0, 0, W, H, '#1c1814'); R(c, 40, 30, 110, 100, '#1c1c28'); R(c, 170, 30, 110, 100, '#ece8dc'); R(c, 38, 28, 114, 2, '#8c6c48'); R(c, 168, 28, 114, 2, '#8c6c48'); TX(c, '黒', 88, 72, '#f8f0e0', 12, null); TX(c, '白', 218, 72, '#1c1c28', 12, null); stamp(c, t, at(S, 'L16', 1), 160, 80, 'どちらも本当？', 120);
    return { z: 1.04 + 0.04 * pk(S, t, 'L16'), fx: 160, fy: 84 };
  }
};
const DHc = withCuts(DH, [['G1', (c, t) => t % 6 < 2.5 ? null : G1C(c, t)], ['G2', (c, t) => t % 6 < 2.5 ? null : G2C(c, t)]]);

/* ---- DI: the husband weeps; the days go by ---- */
const DI = {
  name: '夫', ch: '古本屋の主人', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L17', 'L18']);
    if (b === 'L17') { backRoom(c, t, { lit: 1, people: [cc => robe(cc, HUSBAND, 150, 150, { pose: 'kneel', expr: 'sad', blink: blinkOf(t, 3) }), cc => person(cc, KOBA, 240, 150, { flip: true })] }); for (let i = 0; i < 2; i++) { const u = fr(t * 0.7 + i * 0.5); R(c, 147 + i * 6, 124 + u * 12, 1, 2, DA('#a8d8f8', 1 - u)); } plate(c, 40, 34, aft(S, t, 'L17', 6) ? '一晩じゅう、夜店に' : aft(S, t, 'L17', 3) ? '自分がつけたものだと' : '気の弱そうな、若い男', '#f8e8b0'); return { z: 1.12, fx: 170, fy: 104 }; }
    if (!aft(S, t, 'L18', 2)) { R(c, 0, 0, W, H, '#2c2418'); const n = Math.floor(sg(t, at(S, 'L18', 0), at(S, 'L18', 1) + 1) * 9); for (let i = 0; i < 3; i++) { R(c, 110 + i * 4, 40 - i * 4, 100, 90, '#e8e0cc'); } TX(c, (n + 2) + '日', 146, 64, '#8c1c1c', 16, null); plate(c, 40, 34, '調べは、進まない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 84 }; }
    printCU(c, t, { mag: true }); plate(c, 40, 34, '明智の指紋だけ', '#f8e8b0'); return { z: 1.06 + 0.06 * pk(S, t, 'L18'), fx: 170, fy: 76 };
  }
};

/* ---- DJ: (turn) ten days later — the tobacconist's upstairs room buried in books ---- */
const DJ = {
  name: '本の部屋', ch: '十日後、明智の下宿', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L19', 'L20', 'AK3']);
    if (b === 'L19') { streetMachi(c, t, { time: 'day', house: true, hx: 170 }); R(c, 200, 100, 24, 14, '#c83c3c'); TX(c, 'たばこ', 202, 102, '#f8f0e0', 8, null); robe(c, WATASHI, lerp(40, 150, sg(t, at(S, 'L19', 0), at(S, 'L19', 1) + 1)), 150, { f: walk(t), blink: blinkOf(t, 4) }); plate(c, 40, 34, aft(S, t, 'L19', 2) ? 'ある答えに、たどりついた' : '十日ほどたって', '#f8e8b0'); return { z: 1.08, fx: 150, fy: 104 }; }
    akechiRoom(c, t); akechi(c, 190, 156, { home: true, pose: 'sit', blink: blinkOf(t, 4) }); const sc = Math.sin(t * 6); E(c, 190 + sc * 3, 122, 2, 2, '#ecd0b0'); robe(c, WATASHI, 120, 158, { pose: 'sit', flip: true, expr: 'shock' });
    if (b === 'L20') plate(c, 40, 34, aft(S, t, 'L20', 3) ? 'もじゃもじゃの髪' : '天井まで、本の山', '#f8e8b0');
    return { z: 1.1, fx: 160, fy: 108 };
  }
};

/* ---- DK: "I" lays out the case: the stripes behind the lattice; the double print; the noodle-shop privy; "it points at you" ---- */
const DK = {
  name: '私の推理', ch: '私の推理', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L21', 'L22', 'L23', 'WA1']);
    if (b === 'L21') { if (!aft(S, t, 'L21', 3)) { latticeCU(c, t, { cloth: 'stripe', slats: false }); plate(c, 40, 34, '太い棒縞の浴衣', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 84 }; }
      const off = Math.round((1 - sg(t, at(S, 'L21', 4), at(S, 'L21', 6))) * 20); latticeCU(c, t, { cloth: 'stripe', off }); plate(c, 40, 34, off > 10 ? '一人には、白い地' : 'もう一人には、黒い縞', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L22') { printCU(c, t, { two: sg(t, at(S, 'L22', 1), at(S, 'L22', 2)) }); plate(c, 40, 34, aft(S, t, 'L22', 4) ? '消した人と、つけた人' : '前の指紋は、消えない', '#f8e8b0'); return { z: 1.06 + 0.04 * pk(S, t, 'L22'), fx: 160, fy: 80 }; }
    if (b === 'L23') { if (!aft(S, t, 'L23', 4)) { R(c, 0, 0, W, H, '#1c1814'); const items = ['棒縞', 'おさななじみ', '第一発見者']; for (let i = 0; i < 3; i++) { if (!aft(S, t, 'L23', i)) continue; R(c, 60, 34 + i * 34, 200, 26, '#f4f0e4'); TX(c, items[i], 70, 39 + i * 34, '#8c1c1c', 16, null); } akechi(c, 280, 150, { s: 0.8, flip: true }); return { z: 1.04, fx: 160, fy: 84 }; }
      sobaIn(c, t, { route: sg(t, at(S, 'L23', 4), at(S, 'L23', 6)) }); akechi(c, lerp(110, 240, sg(t, at(S, 'L23', 4), at(S, 'L23', 6))), 150, { f: walk(t) }); plate(c, 40, 34, '便所を借りるふり', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 100 }; }
    akechiRoom(c, t); akechi(c, 190, 156, { home: true, pose: 'sit', blink: blinkOf(t, 4) }); robe(c, WATASHI, 120, 158, { pose: 'sit', flip: true, arm: 'point', expr: 'angry' }); stamp(c, t, at(S, 'WA1', 2), 160, 60, '犯人は、明智？', 120);
    return { z: 1.12, fx: 160, fy: 104 };
  }
};
const DKc = withCuts(DK, [['WA1', (c, t) => t % 7 < 3 ? WTC(c, t) : null]]);

/* ---- DL: Akechi bursts out laughing ---- */
const DL = {
  name: '笑い出す', ch: '明智は笑い出した', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L24', 'AK4']);
    if (b === 'L24' && !aft(S, t, 'L24', 2)) { akechiRoom(c, t); akechi(c, 190, 156, { home: true, pose: 'sit', blink: blinkOf(t, 7) }); robe(c, WATASHI, 120, 158, { pose: 'sit', flip: true }); dim(c, 0.2); plate(c, 40, 34, 'しばらく、黙って', '#f8e8b0'); return { z: 1.2 + 0.1 * pk(S, t, 'L24'), fx: 180, fy: 110 }; }
    const r = AKS(c, t); murmur(c, t, ['ゲラゲラ', 'ハハハ'], [40, 230], 120); return r;
  }
};

/* ---- DM: Akechi answers point by point: the filament; the psychology book; the man at the privy who never was ---- */
const DM = {
  name: '明智の答え', ch: '明智の答え', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L25', 'L26', 'L27', 'AK5']);
    if (b === 'L25') { bulbCU(c, t, { join: sg(t, at(S, 'L25', 4), at(S, 'L25', 5)) * 1.2 }); plate(c, 40, 34, aft(S, t, 'L25', 6) ? '消した人など、いない' : aft(S, t, 'L25', 2) ? '電球の線が、切れていた' : 'スイッチの指紋', '#f8e8b0'); return { z: 1.06 + 0.06 * pk(S, t, 'L25'), fx: 160, fy: 80, ...(aft(S, t, 'L25', 4) && !aft(S, t, 'L25', 5) ? shake(t, 1) : {}) }; }
    if (b === 'L26') { if (!aft(S, t, 'L26', 2)) { akechiRoom(c, t); akechi(c, 190, 156, { home: true, pose: 'sit', arm: 'reach' }); R(c, 200, 106, 16, 12, '#7c2c2c'); R(c, 202, 108, 12, 8, '#a83c3c'); plate(c, 40, 34, '一冊の、心理学の本', '#f8e8b0'); return { z: 1.12, fx: 180, fy: 104 }; }
      expHall(c, t, { run: sg(t, at(S, 'L26', 2), at(S, 'L26', 4)), cards: sg(t, at(S, 'L26', 4), at(S, 'L26', 7)) }); plate(c, 40, 34, aft(S, t, 'L26', 7) ? '人の目は、たよりない' : '服の色は？', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L27') { sobaIn(c, t, {}); robe(c, SOBA, 120, 150, { blink: blinkOf(t, 4), expr: 'smile' }); robe(c, WATASHI, 40, 150, { arm: 'point' }); c.save(); c.globalAlpha = 0.35 + 0.2 * Math.sin(t * 3); silh(c, 250, 140, 0.8, '#1c1c24'); c.restore(); if (aft(S, t, 'L27', 1)) { L(c, 238, 92, 262, 136, '#c81818', 3); L(c, 262, 92, 238, 136, '#c81818', 3); } plate(c, 40, 34, aft(S, t, 'L27', 3) ? '話を合わせただけ' : '便所を借りた男は、いない', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 100 }; }
    return AKX(c, t);
  }
};

/* ---- DN: the bruises on both wives; Akechi's small talk with the noodle man; (pause) the answer ---- */
const DN = {
  name: '心の奥底', ch: '犯人', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L28', 'L29', 'L30']);
    if (b === 'L28') { R(c, 0, 0, W, H, '#1c1418'); glow(c, 100, 90, 70, 70, '#c8a0b0', 0.15); glow(c, 220, 90, 70, 70, '#c8a0b0', 0.15 * (aft(S, t, 'L28', 3) ? 1 : 0)); robe(c, WIFE, 100, 150, { flip: true, blink: 2 }); if (aft(S, t, 'L28', 3)) robe(c, SOBA_W, 220, 150, { blink: 2 }); plate(c, 40, 34, aft(S, t, 'L28', 5) ? '夫は、乱暴者に見えない' : aft(S, t, 'L28', 3) ? '旭屋のおかみさんにも' : 'たくさんの傷', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 104 }; }
    if (b === 'L29') { sobaIn(c, t, {}); robe(c, SOBA, 120, 150, { blink: blinkOf(t, 3), expr: 'smile' }); akechi(c, 50, 150, { home: true, expr: 'smile', blink: blinkOf(t, 5) }); if (aft(S, t, 'L29', 1)) { const u = fr(t * 0.5); c.save(); c.globalAlpha = Math.sin(u * Math.PI); TX(c, '…', 140, 70 - u * 10, '#f8f0e0', 12, null); c.restore(); } plate(c, 40, 34, aft(S, t, 'L29', 2) ? '心の動きを、じっと' : 'なにげない世間話', '#f8e8b0'); return { z: 1.12 + 0.05 * pk(S, t, 'L29'), fx: 110, fy: 104 }; }
    R(c, 0, 0, W, H, '#0c0808'); glow(c, 160, 100, 90, 70, '#c83c2c', 0.2); robe(c, SOBA, 160, 150, { blink: blinkOf(t, 6) }); dim(c, 0.35); stamp(c, t, at(S, 'L30', 1), 160, 56, '蕎麦屋の主人', 120);
    return { z: 1.2 + 0.15 * sg(t, at(S, 'L30', 0), S.dur), fx: 160, fy: 104 };
  }
};

/* ---- DO: the secret pair behind a lit shoji; the back gate on the same alley ---- */
const DO = {
  name: '秘密', ch: 'ひそかな二人', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L31', 'L32', 'AK6']);
    if (b === 'L31' || (b === 'L32' && !aft(S, t, 'L32', 4))) { R(c, 0, 0, W, 150, '#e8c890'); for (let gx = 0; gx < W; gx += 32) R(c, gx, 0, 2, 150, '#5c3c24'); for (let gy = 0; gy < 150; gy += 30) R(c, 0, gy, W, 2, '#5c3c24'); const sway = Math.sin(t * 0.8) * 4; silh(c, 130 + sway, 148, 1.1, '#3c2418'); silh(c, 196 - sway, 148, 1.0, '#3c2418'); R(c, 0, 150, W, H - 150, '#2c2018'); if (b === 'L32') dim(c, 0.2 + 0.5 * pk(S, t, 'L32')); plate(c, 40, 34, b === 'L32' ? (aft(S, t, 'L32', 2) ? 'だれも望まなかった結末' : '少しずつ、ひどく') : (aft(S, t, 'L31', 3) ? '危うい二人' : 'ひそかに会っていた'), '#f8e8b0'); return { z: 1.06 + 0.04 * pk(S, t, b), fx: 160, fy: 100 }; }
    if (b === 'L32') { blockMap(c, t, {}); const k = sg(t, at(S, 'L32', 4), at(S, 'L32', 6)); c.save(); c.setLineDash([4, 3]); c.strokeStyle = '#f8d848'; c.lineWidth = 2; c.beginPath(); c.moveTo(58, 80); c.lineTo(58, 66); c.lineTo(lerp(58, 138, k), 66); if (k >= 1) c.lineTo(138, 80); c.stroke(); c.restore(); plate(c, 40, 34, '旭屋の裏木戸から', '#f8e8b0'); return { z: 1.06, fx: 120, fy: 84 }; }
    return AKX(c, t);
  }
};

/* ---- DPX: the shiver; the evening paper; "he's given himself up" ---- */
const DPX = {
  name: '夕刊', ch: '夕刊', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    home(true);
    const b = beat(S, t, ['L33', 'L34', 'AK7', 'L35']);
    if (b === 'L33') { dzaka(c, t, { lat: 1 }); for (let i = 0; i < 3; i++) robe(c, TOWN[i], lerp(-20, 340, fr(t * 0.03 + i / 3)), 150, { f: walk(t + i), s: 0.95 }); robe(c, WATASHI, 160, 162, { expr: 'shock', blink: blinkOf(t, 3) }); plate(c, 40, 46, aft(S, t, 'L33', 3) ? 'すぐ裏に、こんな秘密' : 'なにげない町の暮らし', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 104, ...(t < at(S, 'L33', 1) ? shake(t, 0.6) : {}) }; }
    if (b === 'L34' || b === 'AK7') { akechiRoom(c, t); const k = sg(t, at(S, 'L34', 0), at(S, 'L34', 1)); robe(c, OKAMI, lerp(320, 250, k), 150, { f: k < 1 ? walk(t) : -1, flip: true }); akechi(c, 190, 156, { home: true, pose: 'sit', expr: b === 'AK7' ? 'sad' : 'normal', blink: blinkOf(t, 5) }); robe(c, WATASHI, 120, 158, { pose: 'sit', flip: true }); if (aft(S, t, 'L34', 2)) { R(c, 172, 132, 30, 14, '#e8e0cc'); for (let i = 0; i < 6; i++) R(c, 176 + i * 4, 134, 1, 10, '#5c5448'); } plate(c, 40, 34, '夕刊', '#f8e8b0'); return { z: 1.12, fx: 180, fy: 108 }; }
    paperCU(c, t, { hl: sg(t, at(S, 'L35', 0), at(S, 'L35', 1)) }); plate(c, 40, 34, '小さな見出し、十行ばかり', '#f8e8b0'); return { z: 1.04 + 0.12 * pk(S, t, 'L35'), fx: 198, fy: 90 };
  }
};
const DPXc = withCuts(DPX, [['AK7', (c, t) => t % 6 < 3 ? AKH(c, t) : null]]);

/* ---- DQ: about this story — Shinseinen 1925; the shaggy young Akechi; the question; next time ---- */
const DQ = {
  name: 'この物語について', ch: 'この物語について', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    home(false);
    const b = beat(S, t, ['L36', 'L37', 'L38']);
    if (b === 'L36') { magazine(c, t); plate(c, 40, 34, aft(S, t, 'L36', 3) ? '明智小五郎、最初の事件' : '大正十四年、新青年', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L36'), fx: 160, fy: 84 }; }
    if (b === 'L37') { if (!aft(S, t, 'L37', 3)) { cafe(c, t); akechi(c, 160, 150, { blink: blinkOf(t, 4), expr: 'smile' }); plate(c, 40, 34, 'もじゃもじゃ頭の書生', '#f8e8b0'); return { z: 1.2, fx: 160, fy: 108 }; }
      dzaka(c, t, { lat: 1 }); plate(c, 40, 46, aft(S, t, 'L37', 6) ? '長屋の町の、密室' : '木と紙の家', '#f8e8b0'); return { z: 1.04 + 0.08 * pk(S, t, 'L37'), fx: 160, fy: 96 }; }
    latticeCU(c, t, { cloth: 'stripe', off: Math.round(10 + 10 * Math.sin(t * 0.6)) }); plate(c, 40, 34, aft(S, t, 'L38', 5) ? '次回　死後の恋（夢野久作）' : aft(S, t, 'L38', 2) ? 'あなたが信じるものは' : '証拠は、見る人しだい', '#f8e8b0');
    return { z: 1.04 + 0.03 * pk(S, t, 'L38'), fx: 160, fy: 90 };
  }
};

/* ---- short-only scenes ---- */
const SS1 = { name: 'D坂', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { home(false); const lat = 1 - sg(t, 1.2, 1.5); dzaka(c, t, { lat }); if (t > 3) { c.save(); c.globalAlpha = 0.5; R(c, 172, 78, 16, 14, '#3c1010'); c.restore(); } return { z: 1.5 + 0.3 * sg(t, 0, S.dur), fx: 180, fy: 92 }; } };
const SST = { name: '消えた', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.1; }, draw(c, t, S) { home(false); blockMap(c, t, { x: 1, ghost: true }); const u = sg(t, 0.5, 3); for (let i = 0; i < 8; i++) E(c, 138 + Math.sin(i * 2 + t) * 10 * u, 100 - u * 40 - i * 4, 6 + u * 6, 4 + u * 3, DA('#c8c8d0', 0.4 * (1 - u))); return { z: 1.3, fx: 150, fy: 90 }; } };
const SS2 = { name: '明智は', ch: '', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { home(true); akechiRoom(c, t); akechi(c, 190, 156, { home: true, pose: 'sit', blink: 0 }); robe(c, WATASHI, 120, 158, { pose: 'sit', flip: true, arm: 'point', expr: 'angry' }); dim(c, 0.15); return { z: 1.15 + 0.15 * sg(t, 0, S.dur), fx: 160, fy: 112 }; } };

/* slow camera drift so that no shot stands still */
[DZ, DA_, DB, DC, DD, DE, DF, DG, DH, DI, DJ, DK, DL, DM, DN, DO, DPX, DQ].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + (r.x || 0) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + (r.y || 0) + Math.sin(t * 0.17) * 3 }); }; });
