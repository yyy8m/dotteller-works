/* ================= 文庫 #025 よだかの星: scenes ================= */
// close faces
const YCU = (o = {}) => (c, t) => { bcu(c, t, 'yodaka', Object.assign({ bg: ['#141018', '#3c3040'] }, o)); return { z: 1.02, fx: 160, fy: 100 }; };
const TCU = (o = {}) => (c, t) => { bcu(c, t, 'taka', Object.assign({ bg: ['#1c0c08', '#7c2c14'], lines: '#f8a858', seed: 7 }, o)); return { z: 1.03, fx: 160, fy: 100 }; };
const KCU = (o = {}) => (c, t) => { bcu(c, t, 'kawasemi', Object.assign({ bg: ['#081020', '#1c3c5c'], glow: '#f86830', seed: 9 }, o)); return { z: 1.02, fx: 160, fy: 100 }; };

/* ---- YZ (cold open): what moves = the blue star flickers, then a mottled bird flies across the dark ---- */
const YZ = {
  name: '青い星', ch: '青く燃える星', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (aft(S, t, 'C2', 0)) { starSky(c, t, { milky: true }); blueStar(c, 210, 70, t, 1.2); bird(c, 'yodaka', 110, 110, t, { fly: true, s: 1.4, rate: 5 }); speed(c, 80, 110, 30, 0.3); plate(c, 40, 48, 'なぜ、星になったのか', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'C2'), fx: 160, fy: 100 }; }
    if (aft(S, t, 'C1', 0)) { const k = sg(t, at(S, 'C1', 0), at(S, 'C1', 2)); forest(c, t, { dusk: true }); bird(c, 'yodaka', 160, 112, t, { s: 2.4, shut: blinkOf(t, 3) });
      murmur(c, t, ['ヘン', 'みにくい', 'くすくす'], [40, 220, 250], 96, k); plate(c, 40, 48, aft(S, t, 'C1', 2) ? 'みんなにきらわれた鳥' : 'むかしは、一羽の鳥', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    starSky(c, t, { milky: true }); blueStar(c, 160, 84, t, 1.6 + 0.3 * pk(S, t, 'C0'));
    if (aft(S, t, 'C0', 1)) plate(c, 40, 48, '青く燃えている星', '#c8e8ff');
    return { z: 1.06 - 0.04 * pk(S, t, 'C0'), fx: 160, fy: 90 };
  }
};

/* ---- YA: yodaka, ugly — the mottled face, the beak split to the ear, the feeble feet. what moves = wind in the grass, yodaka wobbles ---- */
const YA = withCuts({
  name: 'みにくい鳥', ch: 'みにくい鳥', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    forest(c, t, { dusk: true });
    L(c, 60, 124, 250, 118, '#2c2014', 4); L(c, 200, 120, 236, 100, '#2c2014', 2); // the dead branch
    const wob = aft(S, t, 'L1', 4) ? Math.sin(t * 7) * 0.12 : 0; bird(c, 'yodaka', 150, 104, t, { s: 2.2, rot: wob, shut: blinkOf(t, 3) });
    if (aft(S, t, 'L1', 4)) { plate(c, 40, 48, 'よぼよぼの足', '#f8e8b0'); }
    return { z: 1.04 + 0.03 * pk(S, t, 'L1'), fx: 150, fy: 110 };
  }
}, [['L1', (c, t, S) => { if (aft(S, t, 'L1', 4)) return null; YCU({ after: (c2) => { plate(c2, 40, 48, aft(S, t, 'L1', 2) ? '耳までさけたくちばし' : '味噌をつけたようなまだら', '#f8e8b0'); } })(c, t); return { z: 1.03 + 0.03 * pk(S, t, 'L1'), fx: 160, fy: 100 }; }]]);

/* ---- YB: the other birds turn away and gossip. what moves = the small birds hop and chatter; the lark shuts its eyes and turns its head ---- */
const YB = withCuts({
  name: '悪口', ch: '鳥たちの悪口', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    forest(c, t, { dusk: true }); L(c, 0, 92, 320, 88, '#2c2014', 3);
    bird(c, 'yodaka', 250, 112, t, { s: 1.6, flip: true, shut: blinkOf(t, 3) });
    const turn = aft(S, t, 'L2', 1); bird(c, 'hibari', 70, 104, t, { s: 1.5, flip: turn, shut: turn });
    for (let i = 0; i < 3; i++) { const hop = Math.abs(Math.sin(t * 5 + i)) * 3; bird(c, i === 1 ? 'mejiro' : 'suzume', 120 + i * 30, 80 - hop, t, { s: 1.1, spk: 'tori' }); }
    if (aft(S, t, 'L2', 3)) murmur(c, t, ['ヘン', 'ぷっ', 'つらよごし'], [100, 150, 190], 64);
    if (!aft(S, t, 'L2', 3)) plate(c, 40, 48, turn ? 'ひばりは、目をつぶった' : 'ほかの鳥は、いやがった', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['TO1', (c, t, S) => { forest(c, t, { dusk: true }); L(c, 0, 116, 320, 112, '#2c2014', 4); for (let i = 0; i < 3; i++) bird(c, i === 1 ? 'mejiro' : 'suzume', 90 + i * 60, 96 - Math.abs(Math.sin(t * 6 + i)) * 3, t, { s: 2.2, spk: 'tori', flip: i === 2 }); plate(c, 40, 48, '鳥の仲間のつらよごし', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 100 }; }],
    ['TO2', (c, t, S) => { forest(c, t, { dusk: true }); L(c, 0, 116, 320, 112, '#2c2014', 4); for (let i = 0; i < 2; i++) bird(c, i ? 'mejiro' : 'suzume', 110 + i * 100, 96 - Math.abs(Math.sin(t * 6 + i)) * 3, t, { s: 2.4, spk: 'tori', flip: !!i }); E(c, 160, 70, 12, 8, '#4c7c3c'); E(c, 156, 66, 3, 3, '#f8f8e0'); E(c, 164, 66, 3, 3, '#f8f8e0'); plate(c, 40, 48, 'かえるの親類', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 100 }; }]]);

/* ---- YC: the family — kawasemi with a fish, the hummingbird at the flowers; yodaka eats gnats; then the hawk-like silhouette. what moves = the hummingbird's wings blur; the kingfisher dives ---- */
const YC = {
  name: 'きょうだい', ch: 'よだかのきょうだい', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5']);
    if (b === 'L3') { forest(c, t, { dusk: true }); bird(c, 'yodaka', 110, 108, t, { s: 2.0, shut: blinkOf(t, 3) }); c.save(); c.globalAlpha = 0.5; bird(c, 'taka', 230, 96, t, { s: 2.0, flip: true }); c.restore(); L(c, 170, 70, 200, 130, '#c81818', 3); L(c, 200, 70, 170, 130, '#c81818', 3); plate(c, 40, 48, '鷹の仲間ではない', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L4') {
      VG(c, 0, 0, W, 130, ['#4c6c9c', '#8cb0d0', '#e8e0c8']); R(c, 0, 110, W, 80, '#4c7c3c');
      // three panels: kawasemi / yodaka / hummingbird
      const k = sg(t, at(S, 'L4', 0), at(S, 'L4', 2));
      R(c, 0, 118, 106, 72, '#2c5c8c'); for (let i = 0; i < 6; i++) L(c, (i * 30 + t * 12) % 110, 126 + i * 6, (i * 30 + t * 12) % 110 + 12, 126 + i * 6, '#5c8cbc');
      bird(c, 'kawasemi', 54, 98, t, { s: 1.8 }); const fx = 66 + 6; R(c, fx + 10, 98, 10, 4, '#c8d0d8'); PF(c, [fx + 20, 100, fx + 24, 97, fx + 24, 103], '#c8d0d8');
      for (let i = 0; i < 5; i++) { const x = 238 + i * 16, y = 100 + (i % 2) * 10; L(c, x, 130, x, y, '#3c6c2c'); for (let p = 0; p < 5; p++) E(c, x + Math.cos(p * 1.26) * 4, y + Math.sin(p * 1.26) * 4, 3, 3, i % 2 ? '#f86c8c' : '#f8c83c'); E(c, x, y, 2, 2, '#f8f0a8'); }
      bird(c, 'hachi', 250 + Math.sin(t * 3) * 6, 86 + Math.sin(t * 7) * 2, t, { s: 2.0, fly: true, rate: 40, flip: true });
      bird(c, 'yodaka', 160, 74, t, { s: 1.8, fly: true, rate: 6, open: 1 }); gnats(c, t, 196, 76, 14, 20);
      R(c, 106, 44, 2, 110, '#14141c'); R(c, 212, 44, 2, 110, '#14141c');
      if (aft(S, t, 'L4', 3)) { tag(c, 54, 128, 'お魚', '#f4ecd8'); tag(c, 160, 128, '羽虫', '#f4ecd8'); tag(c, 264, 128, '花の蜜', '#f4ecd8'); }
      else { tag(c, 54, 128, 'かわせみ', '#c8e0ff', '#1c2c4c'); tag(c, 160, 128, 'よだか', '#f4ecd8'); tag(c, 264, 128, '蜂すずめ', '#c8f0c8', '#1c3c2c'); }
      if (aft(S, t, 'L4', 7)) plate(c, 40, 48, 'するどい爪も、くちばしもない', '#f8e8b0'); else plate(c, 40, 48, 'きょうだい', '#f8e8b0');
      return { z: 1.02, fx: 160, fy: 100 };
    }
    // L5: the strong wings & the sharp cry — he looks like a hawk in flight
    VG(c, 0, 0, W, H, ['#2c2c48', '#7c5c6c', '#d88c5c']); for (let i = 0; i < 6; i++) E(c, (i * 70 + t * 30) % 400 - 40, 60 + i * 12, 40, 6, DA('#e8c8b0', 0.25));
    const x = 60 + (t - at(S, 'L5', 0)) * 30 % 260; bird(c, 'yodaka', x, 96, t, { s: 2.2, glide: true }); speed(c, x - 30, 96, 60, 0.5);
    if (aft(S, t, 'L5', 3)) { c.save(); c.globalAlpha = 0.35 + 0.2 * Math.sin(t * 12); TX(c, 'キシキシッ', clamp(x + 30, 30, 200), 72, '#f8f0d8', 16, null); c.restore(); plate(c, 40, 48, '鳴き声も、どこか鷹に', '#f8e8b0'); }
    else plate(c, 40, 48, '風を切る、強いはね', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- YD: the hawk comes to yodaka's home at dusk. what moves = the hawk lands with spread wings; its shadow falls over yodaka ---- */
const YD = withCuts({
  name: '鷹', ch: '鷹がやってきた', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    forest(c, t, { dusk: true }); nest(c, 100, 120, t);
    const land = eOut(sg(t, at(S, 'L6', 3) - 0.2, at(S, 'L6', 3) + 1.2)); bird(c, 'yodaka', 100, 112, t, { s: 1.6, shut: blinkOf(t, 3) });
    if (land > 0) { c.save(); c.globalAlpha = 0.35 * land; E(c, 120, 128, 50, 8, '#000000'); c.restore(); bird(c, 'taka', 330 - 120 * land, 40 + 50 * land, t, { s: 2.6, flip: true, flap: land < 1 ? 0.5 + 0.5 * Math.sin(t * 8) : null }); }
    plate(c, 40, 48, aft(S, t, 'L6', 3) ? 'ある夕方、鷹がきた' : '本物の鷹は、いやがった', '#f8e8b0');
    return { z: 1.03 + 0.04 * land, fx: 160, fy: 104 };
  }
}, [['TA1', TCU({ after: (c) => plate(c, 40, 48, 'まだ名前をかえないのか', '#f8c8a8') })], ['YO1', YCU({ seed: 3, after: (c) => plate(c, 40, 48, '神さまから下さった名前', '#c8e8ff') })], ['TA2', TCU({ fierce: true, after: (c) => plate(c, 40, 48, 'さあ返せ', '#f8c8a8') })]]);

/* ---- YE: the new name 市蔵 — a placard on yodaka's neck, bowing house to house; the threat. what moves = yodaka bows again and again ---- */
const YE = withCuts({
  name: '市蔵', ch: '市蔵という名', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    forest(c, t, { dusk: true });
    for (let i = 0; i < 4; i++) { const x = 40 + i * 80; R(c, x - 18, 112, 36, 18, '#5c4430'); PF(c, [x - 22, 112, x, 98, x + 22, 112], '#3c2c1c'); R(c, x - 5, 118, 10, 12, '#1c140c'); bird(c, ['suzume', 'mejiro', 'hibari', 'suzume'][i], x + 14, 104, t, { s: 0.9, flip: true }); }
    const bow = Math.max(0, Math.sin(t * 2.2)) * 0.5, x = 80 + ((t - at(S, 'L7', 0)) * 14 % 180);
    bird(c, 'yodaka', x, 104, t, { s: 1.6, rot: bow, shut: true }); R(c, x + 4, 114, 22, 22, '#e8dcc0'); R(c, x + 4, 114, 22, 2, '#8c6c44'); TX(c, '市', x + 7, 118, '#2c2018', 16, null); L(c, x + 8, 114, x + 14, 100, '#8c6c44'); L(c, x + 24, 114, x + 18, 100, '#8c6c44');
    plate(c, 40, 48, '首に「市蔵」のふだ', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['TA3', TCU({ fierce: true, lines: '#f84828', after: (c) => plate(c, 40, 48, 'あさっての朝までに', '#f8c8a8') })], ['YO2', YCU({ seed: 3, tear: true, after: (c) => plate(c, 40, 48, '今すぐ殺して下さい', '#c8e8ff') })]]);

/* ---- YF: the hawk flies off; yodaka with eyes shut — the memory of the baby mejiro. what moves = the hawk shrinks into the sky; the memory fades in sepia ---- */
const YF = withCuts({
  name: 'めじろの子', ch: 'なんにも悪いことはしていない', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    forest(c, t, { dusk: true }); nest(c, 160, 124, t); bird(c, 'yodaka', 160, 114, t, { s: 2.0, shut: aft(S, t, 'L8', 3) });
    const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 2) + 1); bird(c, 'taka', 200 + 120 * k, 90 - 60 * k, t, { s: 2.2 * (1 - 0.7 * k), fly: true, rate: 7 });
    plate(c, 40, 48, aft(S, t, 'L8', 3) ? 'じっと目をつぶって' : '鷹は帰っていった', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['YO3', (c, t, S) => { // the memory, in sepia: yodaka carries the fallen chick home, the parent snatches it away
  VG(c, 0, 0, W, H, ['#3c2c1c', '#8c6c4c', '#c8a878']); R(c, 0, 128, W, 62, '#6c5434'); L(c, 180, 104, 320, 96, '#3c2c1c', 4); nest(c, 250, 96, t);
  const k = sg(t, at(S, 'YO3', 1), at(S, 'YO3', 2)); const steal = aft(S, t, 'YO3', 3);
  bird(c, 'yodaka', 120 + 80 * k, 120 - 30 * k, t, { s: 1.6, fly: k > 0 && k < 1, flip: steal });
  if (!steal) { E(c, 140 + 80 * k, 126 - 30 * k, 4, 3, '#a8c870'); P(c, 142 + 80 * k, 125 - 30 * k, '#f8f8f0'); }
  else { bird(c, 'mejiro', 262, 84, t, { s: 1.6, flip: true }); E(c, 252, 94, 4, 3, '#a8c870'); murmur(c, t, ['ぷっ', 'くすくす'], [210, 280], 64); }
  dim(c, 0.12, '#3c2810'); plate(c, 40, 48, steal ? 'ぬす人からとりかえすように' : '赤ん坊のめじろを助けた', '#f8e8b0');
  return { z: 1.03, fx: 160, fy: 100 }; }]]);

/* ---- YG: dusk flight — low cloud, the mountain fire, the gnats swept into the open beak. what moves = yodaka dives & climbs like an arrow ---- */
const YG = {
  name: '山焼けの火', ch: '山焼けの火', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    VG(c, 0, 0, W, 130, ['#1c1c2c', '#3c2c3c', '#5c3c3c']); for (let i = 0; i < 5; i++) E(c, (i * 80 + t * 8) % 420 - 50, 40 + (i % 2) * 10, 60, 10, '#2c2434'); mountainFire(c, t, 1); R(c, 0, 120, W, 70, '#141410');
    const b = beat(S, t, ['L9', 'L10']);
    if (b === 'L9') { bird(c, 'yodaka', 100 + (t * 30) % 140, 104, t, { glide: true, s: 1.4 }); plate(c, 40, 48, aft(S, t, 'L9', 3) ? '向こうの山は、まっ赤' : 'うす暗くなっていた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    const u = (t - at(S, 'L10', 0)) * 0.6 % 1, x = 30 + u * 280, y = 100 + Math.sin(u * Math.PI * 2) * 18;
    bird(c, 'yodaka', x, y, t, { glide: true, open: 1, s: 1.8 }); speed(c, x - 30, y, 70, 0.6, '#f8c8a8'); gnats(c, t, x + 40, y, 22, 18, '#f8e8c8');
    plate(c, 40, 48, '矢のように、空をよこぎる', '#f8e8b0');
    return { z: 1.04, fx: x, fy: 100 };
  }
};

/* ---- YH: the beetles; the chill down the back; the cry; circling and circling. (the turn) what moves = the beetle struggles in the throat; yodaka spins ---- */
const YH = withCuts({
  name: '甲虫', ch: '毎晩、僕に殺される', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12']);
    if (b === 'L11') { VG(c, 0, 0, W, H, ['#0c0c14', '#2c1c24', '#5c2c24']); mountainFire(c, t, 0.9); const k = sg(t, at(S, 'L11', 0), at(S, 'L11', 1)); bird(c, 'yodaka', 140, 90, t, { glide: true, open: k < 1 ? 1 : 0, s: 2.4 }); if (k < 1) beetle(c, 230 - 70 * k, 92, t, 2); if (aft(S, t, 'L11', 3)) { dim(c, 0.25 * Math.abs(Math.sin(t * 8))); plate(c, 40, 48, '背中が、ぞっとした', '#c8d8f8'); } else plate(c, 40, 48, '一ぴきの甲虫', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 96 }; }
    // L12: circling, crying
    VG(c, 0, 0, W, H, ['#0c0c14', '#2c1c24', '#7c2c24']); mountainFire(c, t, 1);
    const cry = aft(S, t, 'L12', 4); const a = t * (cry ? 2.6 : 0.8); const x = 160 + Math.cos(a) * 80, y = 84 + Math.sin(a) * 26;
    bird(c, 'yodaka', x, y, t, { fly: true, rate: 8, flip: Math.sin(a) > 0, open: cry ? 1 : 0, s: 1.8 });
    if (cry) { for (let i = 0; i < 3; i++) { const u = fr(t * 0.8 + i / 3); c.save(); c.globalAlpha = 1 - u; for (let k = 0; k < 28; k++) { const a = k / 28 * TAU; R(c, x + 10 + Math.cos(a) * (14 + u * 30), y + Math.sin(a) * (8 + u * 18), 2, 1, '#f8c8a8'); } c.restore(); } plate(c, 40, 48, '大声をあげて、泣き出した', '#f8c8c8'); }
    else plate(c, 40, 48, 'また一ぴき', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
}, [['YO4', YCU({ seed: 3, tear: true, bg: ['#1c0c0c', '#5c2c24'], glow: '#f86830', after: (c, t) => { for (let i = 0; i < 6; i++) beetle(c, 40 + i * 48, 150 + Math.sin(t * 2 + i) * 3, t, 1.2); plate(c, 40, 48, 'ただ一つの僕が、殺される', '#f8c8c8'); } })],
    ['YO5', (c, t, S) => { starSky(c, t, {}); mountainFire(c, t, 0.7); bird(c, 'yodaka', 160, 100, t, { s: 2.0, fly: true, rate: 6 }); plate(c, 40, 48, '遠くの遠くの、空の向うへ', '#c8e8ff'); return { z: 1.03 + 0.05 * pk(S, t, 'YO5'), fx: 160, fy: 80 }; }]]);

/* ---- YI: to the brother kingfisher at the river; farewell. what moves = the river runs, the far fire reflects in it ---- */
const YI = withCuts({
  name: 'かわせみ', ch: '弟のかわせみ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    river(c, t); bird(c, 'kawasemi', 262, 86, t, { s: 1.6, flip: true, spk: 'kawasemi', shut: blinkOf(t, 9) });
    const k = eOut(sg(t, at(S, 'L13', 0), at(S, 'L13', 2))); bird(c, 'yodaka', 40 + 180 * k, 40 + 50 * k, t, k < 1 ? { fly: true, rate: 7, s: 1.6 } : { s: 1.6, spk: 'yodaka', shut: blinkOf(t, 3) });
    plate(c, 40, 48, aft(S, t, 'L13', 3) ? '遠くの山火事を見ていた' : '弟のかわせみの所へ', '#f8e8b0');
    return { z: 1.03, fx: 200, fy: 96 };
  }
}, [['KA1', KCU({ after: (c) => plate(c, 40, 48, '兄さん、今晩は', '#c8e0ff') })], ['YO6', (c, t, S) => { river(c, t); bird(c, 'kawasemi', 262, 86, t, { s: 2.0, flip: true }); bird(c, 'yodaka', 212, 90, t, { s: 2.0, spk: 'yodaka', shut: blinkOf(t, 3) }); plate(c, 40, 48, '遠い所へ行くからね', '#f8e8b0'); return { z: 1.06, fx: 236, fy: 96 }; }],
    ['KA2', KCU({ tear: true, after: (c) => plate(c, 40, 48, '行っちゃいけませんよ', '#c8e0ff') })],
    ['YO7', YCU({ seed: 3, bg: ['#081020', '#1c3c5c'], glow: '#f86830', after: (c) => plate(c, 40, 48, 'いたずらにお魚を取らないで', '#f8e8b0') })],
    ['YO8', (c, t, S) => { river(c, t); const k = sg(t, at(S, 'YO8', 3), at(S, 'YO8', 5) + 1); bird(c, 'kawasemi', 262, 86, t, { s: 2.0, flip: true, shut: blinkOf(t, 9) }); bird(c, 'yodaka', 212 - 180 * k, 90 - 50 * k, t, k > 0 ? { fly: true, rate: 7, s: 2.0, flip: true } : { s: 2.0, spk: 'yodaka' }); plate(c, 40, 48, 'もうあわないよ。さよなら', '#f8e8b0'); return { z: 1.05, fx: 200, fy: 96 }; }]]);

/* ---- YJ: dawn — ferns in the fog; he tidies the nest, preens, and goes. what moves = fog drifts, the fern fronds sway ---- */
const YJ = {
  name: '夜明け', ch: '夏の夜明け', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    forest(c, t, { dawn: true, fog: true }); nest(c, 160, 124, t, { tidy: aft(S, t, 'L14', 6) });
    const go = sg(t, at(S, 'L14', 8), at(S, 'L14', 8) + 2), cry = aft(S, t, 'L14', 3) && !aft(S, t, 'L14', 5);
    if (go <= 0) bird(c, 'yodaka', 160, 112, t, { s: 2.0, open: cry ? 0.6 + 0.4 * Math.sin(t * 20) : 0, rot: aft(S, t, 'L14', 6) ? Math.sin(t * 6) * 0.08 : 0, shut: !cry && blinkOf(t, 3) });
    else bird(c, 'yodaka', 160 + 140 * go, 112 - 80 * go, t, { s: 2.0, fly: true, rate: 7 });
    if (cry) TX(c, 'きしきしきし', 190, 84, '#f8f0d8', 16, null);
    plate(c, 40, 48, aft(S, t, 'L14', 6) ? 'はねや毛を、きれいにそろえて' : aft(S, t, 'L14', 3) ? '高く鳴いた' : '夜は、明けかかっていた', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- YK: to the sun — the dazzle; the sun answers, shrinking away; the fall into the meadow. what moves = the sun's rays pulse; yodaka flies into the glare ---- */
const YK = withCuts({
  name: 'お日さま', ch: 'お日さま', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17']);
    VG(c, 0, 0, W, H, ['#78a8d8', '#c8d8e8', '#f8e8c0']);
    if (b === 'L15') { sun(c, t, 250, 70, 0); R(c, 0, 150, W, 40, '#6c8c3c'); const k = sg(t, at(S, 'L15', 2), at(S, 'L15', 4) + 1); bird(c, 'yodaka', 60 + 120 * k, 120 - 40 * k, t, { fly: true, rate: 8, s: 1.6 }); dim(c, -1); c.save(); c.globalAlpha = 0.2 + 0.2 * k; R(c, 0, 0, W, H, '#fff8e0'); c.restore(); plate(c, 40, 48, aft(S, t, 'L15', 2) ? 'ぐらぐらするほど、まぶしい' : 'お日さまがのぼった', '#2c2018', '#f8f0d8'); return { z: 1.03, fx: 200, fy: 90 }; }
    if (b === 'L16') { const k = sg(t, at(S, 'L16', 0), at(S, 'L16', 3) + 1); sun(c, t, 220, 70, k); bird(c, 'yodaka', 120, 110, t, { fly: true, rate: 9, s: 1.6 }); plate(c, 40, 48, '行っても、行っても', '#2c2018', '#f8f0d8'); return { z: 1.02, fx: 160, fy: 90 }; }
    // L17: the fall
    const k = eIn(sg(t, at(S, 'L17', 1), at(S, 'L17', 3))); sun(c, t, 220, 50, 1); meadow(c, t, { day: true }); bird(c, 'yodaka', 140 + 20 * k, 70 + 50 * k, t, { s: 1.6, rot: k * 0.7, shut: k > 0.5 }); plate(c, 40, 48, '野原の草の上に、落ちた', '#2c2018', '#f8f0d8');
    return { z: 1.02, fx: 160, fy: 100 };
  }
}, [['YO9', (c, t, S) => { VG(c, 0, 0, W, H, ['#f8e8b0', '#f8d888', '#f8c860']); sun(c, t, 160, 70, 0.1); bird(c, 'yodaka', 160, 140, t, { s: 1.6, fly: true, rate: 9, spk: 'yodaka' }); c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#ffffff'); c.restore(); plate(c, 40, 48, '灼けて死んでもかまいません', '#5c2c14', '#f8f0d8'); return { z: 1.04 + 0.04 * pk(S, t, 'YO9'), fx: 160, fy: 100 }; }],
    ['HI1', (c, t, S) => { VG(c, 0, 0, W, H, ['#a8c8e8', '#e8ecd8', '#f8e8c0']); const k = pk(S, t, 'HI1'); sun(c, t, 160, 84, 0.2 + 0.5 * k); sunFace(c, 160, 84, 34 - 22 * (0.2 + 0.5 * k), t, talking('ohisama')); plate(c, 40, 48, aft(S, t, 'HI1', 2) ? '星に、たのんでごらん' : 'ずいぶんつらかろう', '#5c2c14', '#f8f0d8'); return { z: 1.03, fx: 160, fy: 90 }; }]]);

/* ---- YL: night — the dew from the susuki leaf wakes him; west to Orion (Rigel). what moves = the dew drop falls; the stars twinkle; Orion's faint figure sings ---- */
const YL = withCuts({
  name: 'オリオン', ch: '星へ', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19']);
    if (b === 'L18') { meadow(c, t, { fire: true }); const drop = sg(t, at(S, 'L18', 0), at(S, 'L18', 1)); L(c, 180, 190, 172, 120, '#3c4c2c', 2); L(c, 172, 120, 150, 112, '#3c4c2c', 2); E(c, 150, 113 + drop * 20, 1.5, 2, '#c8e8ff'); bird(c, 'yodaka', 150, 140, t, { s: 1.8, shut: !aft(S, t, 'L18', 1) }); if (aft(S, t, 'L18', 6)) { const k = sg(t, at(S, 'L18', 6), at(S, 'L18', 6) + 1.5); bird(c, 'yodaka', 150 + 40 * k, 140 - 100 * k, t, { fly: true, s: 1.8 }); } plate(c, 40, 48, aft(S, t, 'L18', 3) ? '一面の星' : 'すすきの葉の露', '#c8e8ff'); return { z: 1.03, fx: 160, fy: 110 }; }
    starSky(c, t, {}); constellation(c, t, 'orion', 30, 0, 1.1, { figure: FIG.orion }); bird(c, 'yodaka', 272, 86, t, { fly: true, flip: true, s: 1.5 }); tag(c, 190, 128, 'オリオン　リゲル', '#c8d8ff');
    plate(c, 40, 48, '西の、青じろい星へ', '#c8e8ff'); return { z: 1.02, fx: 160, fy: 90 };
  }
}, [['YO10', (c, t, S) => { starSky(c, t, {}); constellation(c, t, 'orion', 0, 10, 1.25, { figure: FIG.orion }); bird(c, 'yodaka', 260 - 40 * pk(S, t, 'YO10'), 140 - 30 * pk(S, t, 'YO10'), t, { fly: true, flip: true, s: 1.6, spk: 'yodaka' }); plate(c, 40, 48, '連れてって下さい', '#c8e8ff'); return { z: 1.03, fx: 160, fy: 90 }; }],
    ['L20', (c, t, S) => { starSky(c, t, {}); if (!aft(S, t, 'L20', 3)) { constellation(c, t, 'orion', 0, 10, 1.25, { figure: FIG.orion, a: 0.9 + 0.1 * Math.sin(t * 6) }); for (let i = 0; i < 4; i++) { const u = fr(t * 0.5 + i / 4); c.save(); c.globalAlpha = 1 - u; TX(c, '♪', 200 + i * 10, 70 - u * 20, '#c8d8ff', 16, null); c.restore(); } const f = sg(t, at(S, 'L20', 1), at(S, 'L20', 2) + 1); bird(c, 'yodaka', 240, 110 + 40 * Math.sin(f * Math.PI), t, { fly: true, flip: true, s: 1.4 }); plate(c, 40, 48, 'てんで相手にしない', '#c8e8ff'); return { z: 1.02, fx: 160, fy: 90 }; }
      constellation(c, t, 'ooinu', 0, 0, 1.2, { figure: FIG.ooinu }); bird(c, 'yodaka', 50 + 40 * pk(S, t, 'L20'), 90, t, { fly: true, s: 1.4 }); tag(c, 160, 128, 'おおいぬ座　シリウス', '#a8d0ff'); plate(c, 40, 48, '南の、大犬座へ', '#c8e8ff'); return { z: 1.02, fx: 160, fy: 90 }; }]]);

/* ---- YM: the Great Dog sneers; the Great Bear says cool your head. what moves = Sirius flickers blue-violet-yellow; the bear's stars turn slowly ---- */
const YM = {
  name: '大犬と大熊', ch: '大犬と大熊', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    starSky(c, t, {});
    const b = beat(S, t, ['OI1', 'L21', 'OK1']);
    if (b === 'OI1') { const ph = Math.floor(t * 4) % 3, col = ['#88b8ff', '#c8a8ff', '#f8e888'][ph]; CONST.ooinu.col = col; constellation(c, t, 'ooinu', 0, 0, 1.4, { figure: FIG.ooinu }); CONST.ooinu.col = '#a8d0ff'; bird(c, 'yodaka', 270, 150, t, { fly: true, flip: true, s: 1.0 }); plate(c, 40, 48, aft(S, t, 'OI1', 4) ? '億年兆年億兆年' : 'たかが鳥じゃないか', '#c8d0ff'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L21') { const f = sg(t, at(S, 'L21', 0), at(S, 'L21', 1) + 0.6); constellation(c, t, 'ooinu', -60, 0, 1.0, { a: 0.5 }); bird(c, 'yodaka', 180, 80 + 70 * Math.sin(f * Math.PI), t, { fly: f >= 1, s: 1.4, rot: f < 1 ? f * 2 : 0 }); plate(c, 40, 48, '北の大熊星へ', '#c8e8ff'); return { z: 1.02, fx: 160, fy: 90 }; }
    const rot = (t - at(S, 'OK1', 0)) * 0.03; c.save(); c.translate(160, 90); c.rotate(rot); c.translate(-160, -90); constellation(c, t, 'ookuma', 0, 0, 1.2, { figure: FIG.ookuma }); c.restore();
    bird(c, 'yodaka', 280, 150, t, { fly: true, flip: true, s: 1.0 });
    if (aft(S, t, 'OK1', 4)) { R(c, 228, 92, 30, 40, '#c8e0f0'); R(c, 230, 94, 26, 36, '#3c6c9c'); for (let i = 0; i < 3; i++) R(c, 234 + i * 7, 100 + i * 6, 6, 5, '#e8f8ff'); }
    plate(c, 40, 48, aft(S, t, 'OK1', 2) ? '頭をひやして来なさい' : '余計なことを考えるな', '#c8d0ff');
    return { z: 1.02, fx: 160, fy: 90 };
  }
};

/* ---- YN: the Eagle across the Milky Way; the refusal; he folds his wings and falls — one shaku above the ground. what moves = the eagle spreads its wings of stars; yodaka tumbles down ---- */
const YN = {
  name: '鷲の星', ch: '鷲の星', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'WA1', 'L23', 'L24']);
    if (b === 'L22' || b === 'WA1') { starSky(c, t, { milky: true }); constellation(c, t, 'washi', 30, 0, 1.4, { figure: FIG.washi }); bird(c, 'yodaka', 60, 92, t, { fly: true, s: 1.3, spk: 'yodaka' }); tag(c, 190, 128, 'わし座　アルタイル', '#f4f0f8');
      plate(c, 40, 48, b === 'WA1' ? (aft(S, t, 'WA1', 3) ? 'よほど金もいる' : 'それ相応の身分でなくちゃ') : '天の川の向こう岸', '#f4f0f8'); return { z: 1.02, fx: 160, fy: 90 }; }
    if (b === 'L23') { const f = eIn(sg(t, at(S, 'L23', 0), at(S, 'L23', 2) + 1)); starSky(c, t, {}); meadow(c, t, { fire: true }); bird(c, 'yodaka', 160, 50 + 60 * f, t, { s: 1.6, rot: 0.5 + 0.3 * f, shut: true }); plate(c, 40, 48, 'はねを閉じて、落ちていった', '#c8d0ff'); return { z: 1.02, fx: 160, fy: 100 }; }
    // L24: freeze, a hand-span above the grass
    meadow(c, t, { fire: true }); bird(c, 'yodaka', 160, 104, t, { s: 2.2, rot: 0.7, shut: true }); L(c, 206, 116, 206, 136, '#f8e8b0'); L(c, 202, 116, 210, 116, '#f8e8b0'); L(c, 202, 136, 210, 136, '#f8e8b0'); TX(c, '一尺', 216, 118, '#f8e8b0', 16, null); R(c, 0, 136, W, 3, '#3c4c2c');
    dim(c, 0.15 + 0.1 * Math.sin(t * 2)); plate(c, 40, 48, 'もう一尺で、地面', '#f8e8b0');
    return { z: 1.06 + 0.04 * pk(S, t, 'L24'), fx: 160, fy: 140 };
  }
};

/* ---- YO: like a signal rocket, up; he shakes, his feathers bristle, the hawk's cry; the birds below wake and tremble. what moves = yodaka shoots up trailing sparks ---- */
const YO = {
  name: 'のろし', ch: 'その声は、まるで鷹', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26']);
    if (b === 'L25') {
      starSky(c, t, {}); const up = eOut(sg(t, at(S, 'L25', 0), at(S, 'L25', 1) + 0.6)), y = 170 - 90 * up;
      for (let i = 0; i < 14; i++) { const u = fr(t * 2 + i / 14); c.save(); c.globalAlpha = 1 - u; R(c, 160 + (hash(i) - 0.5) * 10, y + 20 + u * 60, 2, 2, i % 2 ? '#f8c040' : '#f86830'); c.restore(); }
      const bristle = aft(S, t, 'L25', 2); bird(c, 'yodaka', 160, y, t, { s: 2.2 * (bristle ? 1.15 : 1), rot: -0.8 + (bristle ? Math.sin(t * 30) * 0.08 : 0), open: aft(S, t, 'L25', 4) ? 1 : 0, fly: !bristle });
      if (aft(S, t, 'L25', 4)) { for (let i = 0; i < 3; i++) { const u = fr(t * 1.2 + i / 3); c.save(); c.globalAlpha = 1 - u; for (let k = 0; k < 20; k++) { const a = k / 20 * TAU; R(c, 160 + Math.cos(a) * (24 + u * 70), y + Math.sin(a) * (14 + u * 40), 2, 1, '#f8e8c8'); } c.restore(); } TX(c, 'キシキシキシキシキシッ', 70, 132, '#f8f0d8', 16, null); }
      plate(c, 40, 48, aft(S, t, 'L25', 6) ? 'その声は、まるで鷹' : aft(S, t, 'L25', 2) ? '毛をさかだてて' : 'のろしのように', '#f8e8b0');
      return { z: 1.04 + 0.04 * pk(S, t, 'L25'), fx: 160, fy: y };
    }
    // L26: the birds below wake and tremble
    VG(c, 0, 0, W, 130, ['#040818', '#0c1430', '#1c2448']); for (let i = 0; i < 60; i++) P(c, hash(i * 7) * W, hash(i * 3) * 110, '#a8b8d8'); forest(c, t, { night: true }); for (let i = 0; i < 9; i++) { const x = 30 + i * 33, y = 116 - (i % 3) * 14 + Math.sin(t * 40 + i) * 0.8; L(c, x - 14, y + 10, x + 14, y + 10, '#2c2014', 2); bird(c, ['suzume', 'mejiro', 'hibari'][i % 3], x, y, t, { s: 0.9, flip: i % 2 === 1 }); }
    c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); P(c, 160, 30, '#ffffff'); c.restore(); plate(c, 40, 48, 'ぶるぶるふるえながら', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- YP: climbing, climbing — the fire as small as a cigarette end; the breath frozen white; frost like swords. what moves = the ground falls away; frost needles fly ---- */
const YP = {
  name: 'のぼる', ch: 'どこまでも、まっすぐに', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29']);
    starSky(c, t, { deep: b !== 'L27', milky: b === 'L29' });
    if (b === 'L27') { const k = sg(t, at(S, 'L27', 0), at(S, 'L27', 4) + 1); c.save(); c.translate(160, 170); c.scale(1 - 0.85 * k, 1 - 0.85 * k); c.translate(-160, -170); mountainFire(c, t, 1); c.restore(); bird(c, 'yodaka', 160, 90, t, { fly: true, rate: 7, s: 1.8, rot: -0.4 }); if (aft(S, t, 'L27', 3)) tag(c, 160, 128, 'たばこの吸い殻くらい', '#f8c8a8'); plate(c, 40, 48, 'どこまでも、まっすぐに', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L28') { bird(c, 'yodaka', 160, 104, t, { fly: true, rate: 16, s: 2.0, rot: -0.4 }); for (let i = 0; i < 3; i++) { const u = fr(t * 0.7 + i / 3); c.save(); c.globalAlpha = 0.6 * (1 - u); E(c, 182 + u * 20, 84 - u * 10, 3 + u * 8, 2 + u * 5, '#f8f8ff'); c.restore(); }
      if (aft(S, t, 'L28', 4)) for (let i = 0; i < 12; i++) { const u = fr(t * 1.4 + hash(i)), x = 320 - u * 360, y = 50 + hash(i * 3) * 110; L(c, x, y, x + 14, y - 3, '#d8f0ff'); }
      plate(c, 40, 48, aft(S, t, 'L28', 4) ? '霜が、剣のように' : '息は、白く凍った', '#d8f0ff'); return { z: 1.03, fx: 160, fy: 100 }; }
    bird(c, 'yodaka', 160, 120, t, { flap: 0.6 + 0.05 * Math.sin(t * 3), s: 2.0, rot: -0.4, open: 0 }); starPt(c, 160, 52, t, 2, '#c8d8ff'); plate(c, 40, 48, aft(S, t, 'L29', 4) ? 'もう一ぺん、空を見た' : '星の大きさは、変わらない', '#d8f0ff');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- YQ: the end of yodaka — upside down or upright, he no longer knows; at peace, the bloodied beak a little smiling. what moves = he turns slowly, weightless ---- */
const YQ = withCuts({
  name: 'さいご', ch: 'よだかの最後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    starSky(c, t, { deep: true, milky: true }); dim(c, 0.25 * pk(S, t, 'L30'));
    bird(c, 'yodaka', 160, 104, t, { glide: true, s: 2.0, rot: 0.35 * Math.sin((t - at(S, 'L30', 0)) * 0.6), shut: true, blood: true });
    plate(c, 40, 48, aft(S, t, 'L31', 0) && !aft(S, t, 'L31', 4) ? '落ちているのか、のぼっているのか' : 'これが、よだかの最後', '#d8e0f0');
    return { z: 1.03 + 0.04 * pk(S, t, 'L31'), fx: 160, fy: 104 };
  }
}, [['L31', (c, t, S) => { if (!aft(S, t, 'L31', 4)) return null; YCU({ shut: true, smile: true, noBlink: true, bg: ['#040818', '#1c2448'], glow: '#88d8ff', after: (c2) => { plate(c2, 40, 48, '少し、わらっていた', '#d8e0f0'); } })(c, t); return { z: 1.03 + 0.04 * pk(S, t, 'L31'), fx: 160, fy: 100 }; }]]);

/* ---- YR: the blue star beside Cassiopeia, the Milky Way behind; burning still. what moves = the blue flame flickers; the sky slowly turns ---- */
const YR = {
  name: 'よだかの星', ch: 'よだかの星', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34']);
    starSky(c, t, { milky: b !== 'L32', deep: true });
    if (b === 'L32') { const k = sg(t, at(S, 'L32', 3), at(S, 'L32', 5) + 1); if (k < 1) { c.save(); c.globalAlpha = 1 - k; bird(c, 'yodaka', 160, 96, t, { flap: 0.5, s: 2.0, shut: !aft(S, t, 'L32', 1) }); c.restore(); } blueStar(c, 160, 96, t, 0.6 + 1.0 * k, Math.max(0.2, k)); plate(c, 40, 48, aft(S, t, 'L32', 3) ? '青い美しい光になって' : 'はっきりと、まなこをひらいた', '#c8e8ff'); return { z: 1.04, fx: 160, fy: 96 }; }
    const rot = (t - at(S, 'L33', 0)) * 0.012; c.save(); c.translate(160, 100); c.rotate(rot); c.translate(-160, -100);
    constellation(c, t, 'cassio', -10, -6, 1.1, {}); blueStar(c, 236, 92, t, 1.0); c.restore();
    if (b === 'L33') { tag(c, 120, 128, 'カシオペア座', '#d8e0ff'); plate(c, 40, 48, 'すぐとなりは、カシオペア座', '#c8e8ff'); }
    else plate(c, 40, 48, aft(S, t, 'L34', 6) ? '今でも、まだ、燃えています' : 'いつまでも、燃えつづけた', '#c8e8ff');
    return { z: 1.03 + 0.06 * pk(S, t, b), fx: 236, fy: 92 };
  }
};

/* ---- YS: about this story — the manuscript; Rigel & Sirius; then the blue star and the next story. what moves = the pages turn; the star burns ---- */
const YS = {
  name: 'この物語について', ch: 'この物語について', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36']);
    if (b === 'L35') {
      if (!aft(S, t, 'L35', 6)) { R(c, 0, 0, W, H, '#2c2014'); glow(c, 160, 100, 140, 90, '#f8d888', 0.15); R(c, 92, 56, 136, 92, '#efe4c8'); R(c, 92, 56, 136, 3, '#8c6c44'); for (let i = 0; i < 10; i++) for (let k = 0; k < 7; k++) R(c, 210 - i * 12, 66 + k * 11, 6, 2, '#5c4c3c'); for (let k = 0; k < 7; k++) R(c, 222, 66 + k * 11, 2, 6, '#c83c2c');
        plate(c, 40, 34, aft(S, t, 'L35', 3) ? '亡くなった翌年、全集で' : '一九二一年ごろの童話', '#f8e8b0'); return { z: 1.04 + 0.03 * pk(S, t, 'L35'), fx: 160, fy: 100 }; }
      starSky(c, t, {}); constellation(c, t, 'orion', -70, 0, 0.9, {}); constellation(c, t, 'ooinu', 80, 0, 0.9, {}); tag(c, 90, 128, 'リゲル', '#c8d8ff'); tag(c, 240, 128, 'シリウス', '#a8d0ff'); plate(c, 40, 48, '西の星、南の星', '#c8e8ff'); return { z: 1.02, fx: 160, fy: 90 };
    }
    starSky(c, t, { milky: true }); constellation(c, t, 'cassio', -10, -6, 1.1, {}); blueStar(c, 236, 92, t, 1.1);
    plate(c, 40, 48, aft(S, t, 'L36', 9) ? '次回　赤い部屋（江戸川乱歩）' : aft(S, t, 'L36', 6) ? '青い星を、さがしてみて' : '自分のはねだけで', '#c8e8ff');
    return { z: 1.03 + 0.04 * pk(S, t, 'L36'), fx: 200, fy: 92 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: 'みにくい鳥', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { YCU({ seed: 3, bg: ['#141018', '#4c3040'], glow: '#88d8ff' })(c, t); return { z: 1.03, fx: 160, fy: 100 }; } };
const SST = { name: '星たち', ch: '', bgm: 'thread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { starSky(c, t, { milky: true }); constellation(c, t, 'orion', -70, 0, 0.9, {}); constellation(c, t, 'washi', 80, 0, 0.9, {}); bird(c, 'yodaka', 160, 120, t, { s: 1.6, rot: 0.6, shut: true }); return { z: 1.03, fx: 160, fy: 100 }; } };
const SS2 = { name: 'まっすぐに', ch: '', bgm: 'requiem', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { starSky(c, t, { deep: true }); const k = sg(t, 0, S.dur); bird(c, 'yodaka', 160, 130 - 40 * k, t, { fly: true, rate: 8, s: 2.0, rot: -0.5 }); return { z: 1.03, fx: 160, fy: 100 }; } };
