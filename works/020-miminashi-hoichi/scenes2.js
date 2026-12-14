/* ================= 文庫 #020 耳なし芳一: scenes =================
   Every shot keeps something moving: rain, waves, wisps, the lamp, the plectrum. The ears are never shown torn: the hand reaches, the screen goes black, the morning shows only a dark smear on the boards. */
const FACE = (fn, bg, spk, extra) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), { bg, spk });
const HC = FACE(hoichiFace, ['#141420', '#3c3c58'], 'hoichi');
const HCW = FACE(hoichiFaceW, ['#141420', '#3c3c58'], 'hoichi');
const HCG = (c, t) => closeUp(c, t, hoichiFace({}), { bg: ['#040814', '#14284c'], spk: 'hoichi', glow: '#78a8f8' }); // lit by the wisps
const JC = FACE(jushokuFace, ['#1c1810', '#4c4430'], 'jushoku');
const GC = FACE(genanFace, ['#1c140c', '#4c3c24'], 'genan');
const RC = FACE(rojoFace, ['#1c0c1c', '#4c2c4c'], 'rojo');
const BC = (c, t) => closeUp(c, t, bushiFace({}), { bg: ['#04060c', '#1c2438'], spk: 'bushi', glow: '#5c7cc8' });
const BCG = (c, t) => closeUp(c, t, bushiFace({ ghost: true }), { bg: ['#020408', '#0c1c3c'], spk: 'bushi', glow: '#78a8f8', lines: '#78a8f8' });
// a sutra-covered Hoichi on the veranda, scaled (x,y = the floor point under him)
const sutraAt = (c, t, x, y, s, o = {}) => { c.save(); c.translate(x, y); c.scale(s, s); sutraBody(c, 0, -16, t, o); c.restore(); };

/* ---- GZ: cold open — a rainy graveyard; a blind young man playing the biwa before a stone; the wisps all around (moves: rain, the plectrum, the wisps rising) ---- */
const GZ = {
  name: '雨の墓地', ch: '雨の墓地', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const w = aft(S, t, 'C1', 0) ? sg(t, at(S, 'C1', 0) - 0.3, at(S, 'C1', 2)) : 0;
    if (aft(S, t, 'C2', 1)) { HCG(c, t); return { z: 1.02 + 0.05 * sg(t, at(S, 'C2', 1), S.dur), fx: 160, fy: 100 }; }
    graveyard(c, t, { wisps: w }); hoichiPlay(c, 160, 150, t, { play: true, fast: true }); rain(c, t, 0.6, 30);
    if (!aft(S, t, 'C1', 0)) plate(c, 40, 48, after1(S, t) ? '目の見えない若者' : '雨の夜', '#f8e8b0'); else if (w > 0.7) plate(c, 40, 48, '青白い鬼火', '#c8dcf8');
    return { z: 1.05 + 0.1 * sg(t, 0, at(S, 'C2', 1)), fx: 160, fy: 130 };
  }
};
const after1 = (S, t) => aft(S, t, 'C0', 2);

/* ---- GA: Dan-no-ura — the last sea battle; the Heike sink with the child emperor (only the empty sea and the red banners floating) ---- */
const GA = {
  name: '壇ノ浦', ch: '壇ノ浦の戦い', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1') { sea(c, t, { battle: true, rough: true }); if (aft(S, t, 'L1', 3)) { plate(c, 40, 48, '源氏と平家、最後の戦い', '#f8e8b0'); } else plate(c, 40, 48, '下関の海、壇ノ浦', '#f8e8b0'); return { z: 1.03 + 0.05 * pk(S, t, 'L1'), fx: 160, fy: 110 }; }
    if (!aft(S, t, 'L2', 3)) { sea(c, t, { battle: true, rough: true }); robe(c, NII, 150, 118, { pose: 'stand', s: 0.7 }); robe(c, MIKADO, 162, 118, { s: 0.5 }); boat(c, 156, 118, t, { col: '#3c2c1c' }); if (aft(S, t, 'L2', 2)) plate(c, 40, 48, '幼い帝とともに', '#f8c8c8'); return { z: 1.12, fx: 156, fy: 100 }; }
    sea(c, t, { rough: true }); for (let i = 0; i < 6; i++) { const x = 30 + i * 50 + Math.sin(t * 0.7 + i) * 6, y = 128 + (i % 3) * 14 + Math.sin(t * 1.3 + i) * 2; R(c, x, y, 14, 4, i % 2 ? '#c81c1c' : '#a81414'); } // red banners on the water
    if (aft(S, t, 'L2', 6)) plate(c, 40, 48, '安徳天皇', '#f8e8b0'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L2', 3), S.dur), fx: 160, fy: 120 };
  }
};

/* ---- GB: the haunted sea — the Heike crab; thousands of wisps; cries on the wind; ghosts that sink boats ---- */
const GB = {
  name: '平家の怨霊', ch: '平家の怨霊', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4']);
    if (b === 'L3') {
      if (aft(S, t, 'L3', 3) && !aft(S, t, 'L3', 5)) { R(c, 0, 0, W, H, '#c8b898'); for (let i = 0; i < 40; i++) R(c, (i * 47) % W, 60 + (i * 31) % 130, 3, 2, '#a89878'); waveBand(c, 40, 2, 0.05, 1.4, t, '#5c8cac', '#c8e0ec', 0, W, 60); heikegani(c, 160, 128, t, 4); plate(c, 40, 48, '平家蟹', '#f8e8b0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L3', 3), at(S, 'L3', 5)), fx: 160, fy: 120 }; }
      sea(c, t, { night: true, wisps: aft(S, t, 'L3', 5) ? sg(t, at(S, 'L3', 5) - 0.3, at(S, 'L3', 6)) : 0, rough: aft(S, t, 'L3', 7) });
      if (aft(S, t, 'L3', 7)) { for (let i = 0; i < 4; i++) { const u = fr(t * 0.3 + i / 4); c.save(); c.globalAlpha = 0.35 * Math.sin(u * Math.PI); TX(c, ['おお…', 'あぁ…', '…', 'おお…'][i], 40 + i * 70, 70 - u * 20, '#c8dcf8', 12, null); c.restore(); } }
      if (!aft(S, t, 'L3', 3)) plate(c, 40, 48, 'それから七百年', '#f8e8b0'); else if (aft(S, t, 'L3', 6) && !aft(S, t, 'L3', 7)) plate(c, 40, 48, '幾千もの鬼火', '#c8dcf8');
      return { z: 1.03 + 0.04 * pk(S, t, 'L3'), fx: 160, fy: 110 };
    }
    sea(c, t, { night: true, rough: true, wisps: 0.6 }); boat(c, 160, 126, t, { col: '#3c2c1c' }); robe(c, GENAN2, 150, 126, { s: 0.6, arm: 'up', expr: 'shock' });
    const k = sg(t, at(S, 'L4', 2), at(S, 'L4', 3) + 1); for (let i = 0; i < 4; i++) ghostFig(c, [KUGE, NYOBO, BUSHI, KUGE2][i], [96, 120, 200, 226][i], 150 + Math.sin(t * 2 + i) * 3, 0.55 * k, { s: 0.7, arm: 'reach', flip: i > 1 });
    if (aft(S, t, 'L4', 4)) { dim(c, 0.3 * sg(t, at(S, 'L4', 4), at(S, 'L4', 5))); for (let i = 0; i < 6; i++) { const x = 60 + i * 40, y = 160 + Math.sin(t * 3 + i) * 4; L(c, x, y + 20, x + Math.sin(t * 2 + i) * 4, y, '#78a8f8', 2); } }
    return { z: 1.04 + 0.05 * pk(S, t, 'L4'), fx: 160, fy: 120, ...shake(t, aft(S, t, 'L4', 3) ? 0.6 : 0) };
  }
};

/* ---- GC: the Amidaji temple at Akamagaseki; the monuments by the shore; the ghosts grow quiet ---- */
const GC_ = {
  name: '阿弥陀寺', ch: '阿弥陀寺', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (!aft(S, t, 'L5', 3)) { temple(c, t, {}); for (let i = 0; i < 3; i++) robe(c, JUSHOKU, 120 + i * 40, 150, { pose: 'kneel', s: 0.8 }); if (aft(S, t, 'L5', 2)) plate(c, 40, 48, '赤間ヶ関の阿弥陀寺', '#f8e8b0'); else plate(c, 40, 48, '死者をなぐさめるため', '#f8e8b0'); return { z: 1.03 + 0.04 * pk(S, t, 'L5'), fx: 160, fy: 100 }; }
    if (!aft(S, t, 'L5', 7)) { graveyard(c, t, { rain: false, wisps: 0.15 }); for (let i = 0; i < 3; i++) { const x = 120 + i * 40; L(c, x, 176, x, 168, '#3c3c3c'); const u = fr(t * 0.3 + i / 3); c.save(); c.globalAlpha = 0.4 * (1 - u); E(c, x + Math.sin(u * 5) * 2, 166 - u * 18, 2, 2, '#e8e8e0'); c.restore(); } if (aft(S, t, 'L5', 4)) plate(c, 40, 48, '帝と家臣たちの石碑', '#f8e8b0'); return { z: 1.05 + 0.04 * pk(S, t, 'L5'), fx: 160, fy: 130 }; }
    sea(c, t, { night: true, wisps: 0.25 * (1 - sg(t, at(S, 'L5', 7), S.dur)) }); return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- GD: Hoichi — the blind biwa player; the master of the Dan-no-ura chapter; the priest who took him in ---- */
const GD = withCuts({
  name: '琵琶法師、芳一', ch: '芳一', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8']);
    if (b === 'L6') { temple(c, t, {}); hoichiPlay(c, 150, 110, t, { play: aft(S, t, 'L6', 4) }); if (aft(S, t, 'L6', 4)) plate(c, 40, 48, '琵琶法師', '#f8e8b0'); else if (aft(S, t, 'L6', 2)) plate(c, 40, 48, '目の見えない若者、芳一', '#f8e8b0'); return { z: 1.06 + 0.08 * pk(S, t, 'L6'), fx: 150, fy: 96 }; }
    if (b === 'L7') {
      if (!aft(S, t, 'L7', 3)) { room(c, t, { day: true }); robe(c, JUSHOKU, 210, 140, { pose: 'sit', flip: true }); hoichiPlay(c, 120, 140, t, { play: true }); plate(c, 40, 48, '師匠たちをしのぐほど', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
      sea(c, t, { battle: true }); c.save(); c.globalAlpha = 0.85; R(c, 0, 0, W, H, '#140c08'); c.restore(); hoichiPlay(c, 160, 150, t, { play: true, fast: true }); for (let i = 0; i < 3; i++) robeSil(c, [KUGE, NYOBO, KUGE2][i], 60 + i * 100, 156, { pose: 'kneel', rim: '#f8a040' }); if (aft(S, t, 'L7', 5)) plate(c, 40, 48, '鬼神さえ、涙する', '#f8c8c8'); return { z: 1.04 + 0.04 * pk(S, t, 'L7'), fx: 160, fy: 120 };
    }
    room(c, t, { lamp: true }); robe(c, JUSHOKU, 200, 140, { pose: 'sit', flip: true, expr: aft(S, t, 'L8', 6) ? 'smile' : 'normal' }); hoichiPlay(c, 120, 140, t, { play: aft(S, t, 'L8', 5) });
    plate(c, 40, 48, aft(S, t, 'L8', 4) ? '用のない晩に、琵琶を' : '阿弥陀寺の住職', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L8'), fx: 160, fy: 120 };
  }
}, [['L7', (c, t, S) => (aft(S, t, 'L7', 0) && !aft(S, t, 'L7', 1) && t > at(S, 'L7', 0) + 0.4) ? (HC(c, t), { z: 1.02, fx: 160, fy: 100 }) : null]]);

/* ---- GE: a summer night — the priest goes out; Hoichi alone on the back veranda; footsteps; "Hōichi!"; the samurai's summons ---- */
const GE = withCuts({
  name: '夏の夜', ch: '夏の夜の呼び声', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'SA1', 'L11']);
    if (b === 'L9' && !aft(S, t, 'L9', 4)) { temple(c, t, { dusk: true }); const k = sg(t, at(S, 'L9', 2), at(S, 'L9', 4)); robe(c, JUSHOKU, lerp(150, 330, k), 150, { f: walk(t) }); robe(c, GENAN, lerp(120, 300, k), 154, { f: walk(t + 0.3) }); plate(c, 40, 48, 'ある夏の夜', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    engawa(c, t, {}); hoichiPlay(c, 150, 150, t, { play: b === 'L9' });
    if (b === 'L9') { plate(c, 40, 48, '寺の裏の縁側', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L9'), fx: 150, fy: 130 }; }
    if (b === 'L10') { const k = sg(t, at(S, 'L10', 1), at(S, 'L10', 4)); c.save(); c.globalAlpha = 0.9 * k; robeSil(c, BUSHI, lerp(40, 230, k), lerp(100, 150, k), { s: lerp(0.7, 1.2, k), rim: '#5c7cc8', flip: true }); c.restore(); if (aft(S, t, 'L10', 5)) plate(c, 40, 48, '住職では、ない', '#c8dcf8'); else plate(c, 40, 48, '夜半すぎ', '#f8e8b0'); return { z: 1.04 + 0.06 * pk(S, t, 'L10'), fx: 170, fy: 130 }; }
    robeSil(c, BUSHI, 230, 150, { s: 1.2, rim: '#5c7cc8', flip: true }); return { z: 1.08, fx: 190, fy: 120, ...shake(t, b === 'SA1' ? 0.5 : 0) };
  }
}, [['SA1', BC], ['SA2', BC], ['HO1', HCW], ['SA3', BC]]);

/* ---- GF: to the mansion — led by an iron hand, armor clinking; the great gate; "Open the gate!"; the hall full of rustling silk ---- */
const GF = withCuts({
  name: '屋敷へ', ch: '見知らぬ屋敷', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'SA4', 'L14']);
    if (b === 'L12') {
      if (aft(S, t, 'L12', 4)) { R(c, 0, 0, W, H, '#0c0c14'); glow(c, 160, 110, 90, 60, '#5c7cc8', 0.18); E(c, 120, 120, 16, 12, '#e8c8a4'); ironHand(c, 136, 116, 1); plate(c, 40, 48, aft(S, t, 'L12', 6) ? 'カタカタと鳴る甲冑' : '鉄のように固い手', '#c8dcf8'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L12', 4), S.dur), fx: 140, fy: 116, ...shake(t, aft(S, t, 'L12', 7) ? 0.6 : 0) }; }
      nightSky(c, t, 130); R(c, 0, 126, W, 64, '#14141a'); const x0 = 60 + (t - at(S, 'L12', 2)) * 9; robeSil(c, BUSHI, x0 + 40, 146, { rim: '#5c7cc8', f: walk(t) }); robe(c, HOICHI, x0, 148, { f: walk(t + 0.2), blink: 2 }); biwa(c, x0 - 4, 122, 0.7, { ang: -0.3 });
      plate(c, 40, 48, '逆らえない', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 130 };
    }
    if (b === 'L13' || b === 'SA4') { bigGate(c, t, { open: b === 'SA4' ? sg(t, at(S, 'SA4', 0), at(S, 'SA4', 0) + 1.6) : 0 }); robeSil(c, BUSHI, 140, 148, { rim: '#5c7cc8' }); robe(c, HOICHI, 168, 150, { blink: 2 }); if (b === 'L13' && aft(S, t, 'L13', 2)) plate(c, 40, 48, 'こんな門が、あっただろうか', '#f8e8b0'); return { z: 1.03 + 0.05 * sg(t, at(S, 'L13', 0), S.dur), fx: 160, fy: 110, ...shake(t, b === 'SA4' ? 0.6 : 0) }; }
    if (!aft(S, t, 'L14', 5)) { bigGate(c, t, { open: 1 }); const k = sg(t, at(S, 'L14', 0), at(S, 'L14', 5)); c.save(); c.globalAlpha = k; for (let i = 0; i < 4; i++) { const u = fr(t * 0.4 + i / 4); c.globalAlpha = Math.min(1, 1.3 * Math.sin(u * Math.PI)) * k; TX(c, ['さらさら', 'ひそひそ', 'すっ', 'ざわ…'][i], 50 + i * 60, 130 - u * 20, '#fff4d8', 12, '#000000'); } c.restore(); plate(c, 40, 48, '足音、ふすまの音、女たちの声', '#f8e8b0'); return { z: 1.05 + 0.2 * k, fx: 160, fy: 100 }; }
    mansion(c, t, {}); robe(c, HOICHI, 160, 150, { pose: 'sit', blink: 2 }); biwa(c, 168, 130, 0.8);
    plate(c, 40, 48, aft(S, t, 'L14', 10) ? '宮中の言葉' : '大広間の真ん中', '#f8e8b0'); return { z: 1.03 + 0.05 * sg(t, at(S, 'L14', 5), S.dur), fx: 160, fy: 130 };
  }
}, [['SA4', (c, t, S) => t < at(S, 'SA4', 0) + 1.0 ? (BC(c, t), { z: 1.04, fx: 160, fy: 100 }) : null]]);

/* ---- GG: the recital — the old lady's request; the sea battle in sound; whispers of praise; the drowning of the emperor and the whole hall in tears ---- */
const GG = withCuts({
  name: '壇ノ浦の語り', ch: '語り', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['RO1', 'L15', 'L16', 'L17']);
    if (b === 'L15') { const k = sg(t, at(S, 'L15', 3), at(S, 'L15', 4)); mansion(c, t, {}); c.save(); c.globalAlpha = 0.75 * k; sea(c, t, { battle: true, rough: true }); c.restore(); hoichiPlay(c, 160, 150, t, { play: true, fast: true }); const lbl = aft(S, t, 'L15', 7) ? '海に落ちる人の音' : aft(S, t, 'L15', 6) ? '兜に当たる刃' : aft(S, t, 'L15', 5) ? '飛び交う矢' : aft(S, t, 'L15', 4) ? '櫓をこぐ音' : '声を張りあげ'; plate(c, 40, 48, lbl, '#f8e8b0'); return { z: 1.04 + 0.06 * pk(S, t, 'L15'), fx: 160, fy: 120, ...shake(t, aft(S, t, 'L15', 5) ? 0.4 : 0) }; }
    mansion(c, t, { people: b !== 'L17' }); hoichiPlay(c, 160, 150, t, { play: b !== 'RO1' });
    if (b === 'L16') { for (let i = 0; i < 3; i++) { const u = fr(t * 0.5 + i / 3); c.save(); c.globalAlpha = Math.min(1, 1.3 * Math.sin(u * Math.PI)); TX(c, ['見事な…', 'これほどの…', '…まことに'][i], 60 + i * 80, 110 - u * 16, '#fff4d8', 12, '#000000'); c.restore(); } plate(c, 40, 48, '国じゅうに、並ぶ者なし', '#f8e8b0'); }
    if (b === 'L17') { const row = [[KUGE, 58, 140], [NYOBO, 96, 146], [KUGE2, 222, 146], [NYOBO, 262, 140], [ROJO, 120, 132]]; const wk = aft(S, t, 'L17', 4); row.forEach(([st, x, y], i) => robe(c, st, x, y, { pose: wk ? 'bow' : 'kneel', flip: x > 160, expr: wk ? 'cry' : 'sad' })); if (!aft(S, t, 'L17', 3)) { c.save(); c.globalAlpha = 0.5; sea(c, t, { rough: true }); robeSil(c, NII, 160, 120, { rim: '#c8dcf8', s: 0.8 }); c.restore(); plate(c, 40, 48, '二位の尼と、幼い帝', '#f8c8c8'); } else if (wk) plate(c, 40, 48, '長い、長い泣き声', '#c8dcf8'); }
    return { z: 1.03 + 0.04 * Math.sin(t * 0.3), fx: 160, fy: 130 };
  }
}, [['RO1', RC], ['HO2', HC], ['RO2', RC]]);

/* ---- GH: six nights — the lady's charge (tell no one); back before dawn; the samurai comes again ---- */
const GH = withCuts({
  name: '六日の約束', ch: '六晩の約束', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (!aft(S, t, 'L18', 5)) { temple(c, t, { dusk: false, night: true }); VG(c, 0, 0, W, 40, ['#2c3450', '#3c4460']); const k = sg(t, at(S, 'L18', 0), at(S, 'L18', 2)); robe(c, HOICHI, lerp(300, 180, k), 150, { f: walk(t), blink: 2 }); biwa(c, lerp(300, 180, k) - 4, 124, 0.7, { ang: -0.3 }); plate(c, 40, 48, '夜明け前', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 110 }; }
    engawa(c, t, {}); hoichiPlay(c, 130, 150, t, {}); robeSil(c, BUSHI, 230, 150, { s: 1.2, rim: '#5c7cc8', flip: true }); plate(c, 40, 48, '次の夜も', '#c8dcf8'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L18', 5), S.dur), fx: 180, fy: 130 };
  }
}, [['RO3', RC], ['RO4', (c, t) => closeUp(c, t, rojoFace({ blink: blinkOf(t, 5) }), { bg: ['#0c040c', '#3c1c3c'], spk: 'rojo', glow: '#a85cc8' })]]);

/* ---- GI: discovered — the second night away; the priest's question; "a small matter"; the temple men sent to follow ---- */
const GI = withCuts({
  name: '住職の心配', ch: '住職の問い', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20']);
    room(c, t, { day: true }); robe(c, JUSHOKU, 200, 140, { pose: 'sit', flip: true, expr: b === 'L20' ? 'normal' : 'normal' }); robe(c, HOICHI, 120, 140, { pose: 'kneel', blink: 2 });
    if (b === 'L19') { plate(c, 40, 48, aft(S, t, 'L19', 4) ? '翌朝' : '二晩目', '#f8e8b0'); return { z: 1.03 + 0.04 * pk(S, t, 'L19'), fx: 160, fy: 120 }; }
    if (aft(S, t, 'L20', 4)) { robe(c, GENAN, 250, 146, { pose: 'kneel', flip: true }); robe(c, GENAN2, 284, 146, { pose: 'kneel', flip: true }); plate(c, 40, 48, 'あとを、つけよ', '#f8e8b0'); } else plate(c, 40, 48, '取りつかれたか', '#f8c8c8');
    return { z: 1.03 + 0.04 * pk(S, t, 'L20'), fx: 170, fy: 120 };
  }
}, [['JU1', JC], ['HO3', HCW]]);

/* ---- GJ (midpoint): the rainy night — Hoichi vanishes; the biwa from the graveyard; in the lantern light he plays before the emperor's tomb, wisps on every stone; the hall he believed in was the graveyard ---- */
const GJ = withCuts({
  name: '雨の墓地', ch: '雨の夜の墓地', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L21') { nightSky(c, t, 130); R(c, 0, 126, W, 64, '#14141a'); const k = sg(t, at(S, 'L21', 2), at(S, 'L21', 6)); chochin(c, lerp(-10, 120, k), 96, t, 0); chochin(c, lerp(-40, 90, k), 100, t, 1); robe(c, GENAN, lerp(-10, 120, k) - 4, 148, { f: walk(t) }); robe(c, GENAN2, lerp(-40, 90, k) - 4, 150, { f: walk(t + 0.3) }); const g = 1 - sg(t, at(S, 'L21', 6), at(S, 'L21', 8)); if (g > 0) { c.save(); c.globalAlpha = g; robe(c, HOICHI, 230, 148, { f: walk(t), blink: 2 }); c.restore(); } rain(c, t, 1, 90); plate(c, 40, 48, aft(S, t, 'L21', 7) ? 'あっという間に、消えた' : '雨の、ひどく暗い晩', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L22') { sea(c, t, { night: true, rough: true }); chochin(c, 140, 118, t, 0); chochin(c, 176, 122, t, 1); rain(c, t, 1, 90); if (aft(S, t, 'L22', 3)) { for (let i = 0; i < 3; i++) { const u = fr(t * 0.9 + i / 3); c.save(); c.globalAlpha = 0.8 * (1 - u); TX(c, '♪', 260 - u * 60, 80 + i * 14 - u * 10, '#e8dcb8', 16, null); c.restore(); } plate(c, 40, 48, '墓地から、琵琶の音', '#f8e8b0'); } else plate(c, 40, 48, 'だれも見ていない', '#f8e8b0'); return { z: 1.03 + 0.04 * pk(S, t, 'L22'), fx: 180, fy: 110 }; }
    // L23: the reveal — the hall dissolves into the graveyard
    const rv = sg(t, at(S, 'L23', 0) - 0.3, at(S, 'L23', 1) + 0.3);
    if (rv < 1) { mansion(c, t, { reveal: rv }); hoichiPlay(c, 160, 150, t, { play: true, fast: true }); return { z: 1.06, fx: 160, fy: 130 }; }
    graveyard(c, t, { wisps: aft(S, t, 'L23', 6) ? 1 : 0.5 }); hoichiPlay(c, 160, 150, t, { play: true, fast: true }); chochin(c, 40, 104, t, 0); chochin(c, 282, 108, t, 1);
    if (aft(S, t, 'L23', 8)) plate(c, 40, 48, '墓という墓に、鬼火', '#c8dcf8'); else if (aft(S, t, 'L23', 3)) plate(c, 40, 48, '安徳天皇の墓の前', '#f8e8b0');
    return { z: 1.04 + 0.06 * sg(t, at(S, 'L23', 1), S.dur), fx: 160, fy: 120 };
  }
}, [['GE1', GC], ['HO4', HCG]]);

/* ---- GK: the truth — brought home; the whole story; (a pause) "that was no mansion: the graves of the Heike"; "they will tear you apart" ---- */
const GK = withCuts({
  name: '真相', ch: '屋敷の正体', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'JU2', 'JU3']);
    if (b === 'L24') { if (!aft(S, t, 'L24', 3)) { graveyard(c, t, { wisps: 0.3 }); robe(c, GENAN, 130, 148, { arm: 'reach' }); robe(c, HOICHI, 160, 150, { blink: 2 }); robe(c, GENAN2, 192, 148, { arm: 'reach', flip: true }); return { z: 1.06, fx: 160, fy: 140 }; } room(c, t, {}); robe(c, JUSHOKU, 200, 140, { pose: 'sit', flip: true }); robe(c, HOICHI, 120, 140, { pose: 'bow', blink: 2 }); plate(c, 40, 48, 'すべて、打ち明けた', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L24'), fx: 160, fy: 120 }; }
    if (b === 'JU2' && aft(S, t, 'JU2', 5)) { const k = sg(t, at(S, 'JU2', 5), at(S, 'JU2', 7)); mansion(c, t, { reveal: k }); if (aft(S, t, 'JU2', 8)) plate(c, 40, 48, '平家の墓の間', '#c8dcf8'); else plate(c, 40, 48, '屋敷などでは、ない', '#c8dcf8'); return { z: 1.04 + 0.05 * k, fx: 160, fy: 120 }; }
    if (b === 'JU3' && aft(S, t, 'JU3', 4)) { graveyard(c, t, { wisps: 1 }); dim(c, 0.4); for (let i = 0; i < 5; i++) ghostFig(c, [BUSHI, KUGE, NYOBO, KUGE2, BUSHI][i], 40 + i * 60, 150, 0.6, { arm: 'reach', flip: i > 2 }); plate(c, 40, 48, '八つ裂きに', '#f8a8a8'); return { z: 1.04 + 0.06 * sg(t, at(S, 'JU3', 4), S.dur), fx: 160, fy: 130 }; }
    JC(c, t); return { z: 1.03, fx: 160, fy: 100 };
  }
}, []);

/* ---- GL: the sutra — the priest must go out again; before sunset the whole body is written with the Heart Sutra (the brush goes down from the head); "do not answer, do not move" ---- */
const GL = withCuts({
  name: '般若心経', ch: '体に経文', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['JU4', 'L25', 'JU5']);
    if (b === 'L25') {
      if (!aft(S, t, 'L25', 3)) { room(c, t, { dusk: true, lamp: false }); robe(c, JUSHOKU, 200, 140, { pose: 'kneel', flip: true }); robe(c, GENAN, 236, 140, { pose: 'kneel', flip: true }); robe(c, HOICHI_N, 130, 140, { pose: 'sit', blink: 2 }); plate(c, 40, 48, '日が沈む前', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
      room(c, t, { dusk: true, lamp: false }); const k = sg(t, at(S, 'L25', 3), at(S, 'L25', 11) + 1.5); sutraAt(c, t, 150, 164, 0.95, { half: k }); brush(c, 150 + 26, 164 - k * 110 * 0.95, t); robe(c, JUSHOKU, 236, 150, { pose: 'kneel', flip: true, arm: 'reach' });
      const lbl = aft(S, t, 'L25', 10) ? '足の裏まで' : aft(S, t, 'L25', 9) ? '手足' : aft(S, t, 'L25', 8) ? '首' : aft(S, t, 'L25', 7) ? '顔' : aft(S, t, 'L25', 6) ? '頭' : aft(S, t, 'L25', 5) ? '背中' : aft(S, t, 'L25', 4) ? '胸' : '筆で';
      plate(c, 40, 48, lbl, '#f8e8b0'); if (aft(S, t, 'L25', 11)) plate(c, 40, 72, '般若心経', '#f8c8a8');
      return { z: 1.04 + 0.03 * k, fx: 150, fy: 100 };
    }
    if (b === 'JU5') { if (aft(S, t, 'JU5', 1) && !aft(S, t, 'JU5', 3)) { R(c, 0, 0, W, H, '#140c08'); sutraAt(c, t, 160, 196, 1.2, {}); plate(c, 40, 48, '返事をするな、動くな', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; } JC(c, t); return { z: 1.03, fx: 160, fy: 100 }; }
    JC(c, t); return { z: 1.03, fx: 160, fy: 100 };
  }
}, []);

/* ---- GM: the voice that calls — Hoichi alone, written all over, not breathing; footsteps; "Hōichi!" three times; the steps come up onto the veranda and stop beside him ---- */
const GM = withCuts({
  name: '呼ぶ声', ch: '答えてはならぬ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'SA5', 'L28', 'SA6', 'L29', 'SA7', 'L30']);
    engawa(c, t, { dark: b === 'L26' ? 0.2 : 0.45 });
    const near = b === 'L30' ? sg(t, at(S, 'L30', 0), at(S, 'L30', 4)) : 0;
    if (b === 'L28' || (b === 'L29' && aft(S, t, 'L29', 3))) { R(c, 0, 0, W, H, '#0c0a08'); glow(c, 160, 110, 100, 80, '#f8d888', 0.08); sutraAt(c, t, 160, 210, 1.5, {}); plate(c, 40, 48, b === 'L28' ? '息を、こらす' : '石のように', '#f8e8b0'); const s = 0.4 + 0.2 * Math.sin(t * 9); return { z: 1.06 + 0.06 * pk(S, t, b), fx: 160, fy: 100, ...shake(t, s) }; }
    sutraAt(c, t, 150, 152, 0.7, {}); biwa(c, 190, 140, 0.8, { ang: -1.2 });
    if (b === 'L26') { plate(c, 40, 48, aft(S, t, 'L26', 5) ? '息の音さえ立てずに' : '縁側に、ひとり', '#f8e8b0'); return { z: 1.04 + 0.05 * pk(S, t, 'L26'), fx: 150, fy: 130 }; }
    if (b === 'L27') { const k = sg(t, at(S, 'L27', 1), at(S, 'L27', 5)); c.save(); c.globalAlpha = k; ghostFig(c, BUSHI, lerp(20, 230, k), lerp(100, 150, k), 1, { s: lerp(0.6, 1.2, k), f: walk(t), flip: true }); c.restore(); plate(c, 40, 48, aft(S, t, 'L27', 6) ? 'すぐ、正面' : '足音', '#c8dcf8'); return { z: 1.04 + 0.06 * pk(S, t, 'L27'), fx: 180, fy: 130 }; }
    ghostFig(c, BUSHI, lerp(230, 196, near), 150, 1, { s: 1.2, flip: true });
    if (b === 'L30') { if (aft(S, t, 'L30', 5)) { const s = 0.5 + 0.3 * Math.sin(t * 10); plate(c, 40, 48, '長い、長い静けさ', '#c8dcf8'); return { z: 1.06 + 0.04 * sg(t, at(S, 'L30', 5), S.dur), fx: 170, fy: 120, ...shake(t, s) }; } plate(c, 40, 48, 'すぐ横で、止まる', '#c8dcf8'); }
    return { z: 1.06 + 0.04 * near, fx: 170, fy: 130 };
  }
}, [['SA5', BCG], ['SA6', BCG], ['SA7', BCG]]);

/* ---- GN: the ears — what the ghost sees: only a biwa and two ears floating in the dark; "proof for my lord"; the iron fingers reach — black. The steps go away. (no wound is ever shown) ---- */
const GN = withCuts({
  name: '二つの耳', ch: '二つの耳', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['SA8', 'SA9', 'L31', 'L32']);
    if (b === 'SA8') { // the ghost's eyes: the body written with the sutra cannot be seen
      R(c, 0, 0, W, H, '#020408'); glow(c, 160, 100, 120, 80, '#5c7cc8', 0.12); biwa(c, 210, 150, 1.4, { ang: -1.2 });
      if (aft(S, t, 'SA8', 3)) { const a = sg(t, at(S, 'SA8', 3), at(S, 'SA8', 4) + 0.6); c.save(); c.globalAlpha = a; for (const s of [-1, 1]) { E(c, 150 + s * 22, 98, 6, 9, '#e8c8a4'); E(c, 150 + s * 22, 98, 3, 5, '#c8a484'); glow(c, 150 + s * 22, 98, 20, 20, '#f8e070', 0.25); } c.restore(); }
      if (aft(S, t, 'SA8', 4)) plate(c, 40, 48, '耳が、ふたつあるばかり', '#c8dcf8');
      return { z: 1.04 + 0.06 * pk(S, t, 'SA8'), fx: 160, fy: 110 };
    }
    if (b === 'SA9') { if (aft(S, t, 'SA9', 2)) { R(c, 0, 0, W, H, '#020408'); for (const s of [-1, 1]) { E(c, 150 + s * 22, 98, 6, 9, '#e8c8a4'); E(c, 150 + s * 22, 98, 3, 5, '#c8a484'); } const k = sg(t, at(S, 'SA9', 2), at(S, 'SA9', 4) + 0.8); ironHand(c, lerp(300, 196, k), 92, k); return { z: 1.06 + 0.08 * k, fx: 160, fy: 100 }; } BCG(c, t); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L31') { if (aft(S, t, 'L31', 3)) { R(c, 0, 0, W, H, '#000000'); return { z: 1, fx: 160, fy: 100 }; } R(c, 0, 0, W, H, '#020408'); const k = sg(t, at(S, 'L31', 1), at(S, 'L31', 3)); sutraAt(c, t, 160, 230, 1.6, {}); ironHand(c, lerp(260, 196, k), 52, 1); dim(c, 0.3 * k); return { z: 1.08 + 0.1 * k, fx: 170, fy: 80 }; }
    // L32: black, then the empty veranda and the steps going away
    if (!aft(S, t, 'L32', 5)) { R(c, 0, 0, W, H, '#000000'); if (aft(S, t, 'L32', 2)) plate(c, 40, 48, '声を、あげなかった', '#f8e8b0'); return { z: 1, fx: 160, fy: 100 }; }
    engawa(c, t, { dark: 0.6 }); c.save(); c.globalAlpha = 0.7; sutraAt(c, t, 150, 152, 0.7, {}); c.restore(); const k = sg(t, at(S, 'L32', 5), at(S, 'L32', 8)); ghostFig(c, BUSHI, lerp(200, 20, k), lerp(150, 100, k), 1 - k, { s: lerp(1.2, 0.6, k), f: walk(t) });
    return { z: 1.04, fx: 160, fy: 130 };
  }
}, []);

/* ---- GO: dawn — the priest returns; something slippery on the boards: blood (a dark smear, no wound); Hoichi still sitting; tears; "my fault — the ears were left"; "the danger is over" ---- */
const GO = withCuts({
  name: '夜明け', ch: '夜明け', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34', 'JU6', 'L35', 'JU7', 'JU8']);
    if (b === 'L33') { if (aft(S, t, 'L33', 5)) { bloodFloor(c, t, sg(t, at(S, 'L33', 6), at(S, 'L33', 7) + 0.3)); chochin(c, 150, 30, t, 0); if (aft(S, t, 'L33', 7)) plate(c, 40, 48, '血', '#f8a8a8'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L33', 5), S.dur), fx: 160, fy: 120 }; } temple(c, t, { night: true }); VG(c, 0, 0, W, 30, ['#3c4460', '#5c5c7c']); const k = sg(t, at(S, 'L33', 1), at(S, 'L33', 3)); robe(c, JUSHOKU, lerp(300, 170, k), 150, { f: walk(t) }); chochin(c, lerp(300, 170, k) + 10, 104, t, 0); plate(c, 40, 48, '日の出前', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 110 }; }
    if (b === 'L34') { engawa(c, t, { dark: 0.3 }); glow(c, 150, 150, 80, 50, '#f8c060', 0.2); robe(c, HOICHI_N, 150, 148, { pose: 'sit', blink: 2 }); E(c, 172, 152, 12, 3, '#2a120c'); robe(c, JUSHOKU, 230, 150, { arm: 'reach', flip: true, expr: 'shock' }); chochin(c, 244, 94, t, 0); plate(c, 40, 48, '座禅の姿のまま', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 140 }; }
    if (b === 'L35') { room(c, t, { lamp: true }); robe(c, HOICHI_N, 130, 140, { pose: 'sit', blink: 2, expr: 'cry' }); robe(c, JUSHOKU, 190, 140, { pose: 'kneel', flip: true, expr: 'sad' }); plate(c, 40, 48, '涙ながらに', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L35'), fx: 160, fy: 120 }; }
    if (b === 'JU7' && aft(S, t, 'JU7', 2) && !aft(S, t, 'JU7', 7)) { R(c, 0, 0, W, H, '#140c08'); sutraAt(c, t, 160, 196, 1.2, { ears: 'bare' }); plate(c, 40, 48, aft(S, t, 'JU7', 5) ? '耳は、寺男に任せた' : '耳だけが、残っていた', '#f8e8b0'); return { z: 1.05 + 0.04 * sg(t, at(S, 'JU7', 2), at(S, 'JU7', 7)), fx: 160, fy: 100 }; }
    JC(c, t); return { z: 1.03, fx: 160, fy: 100 };
  }
}, []);

/* ---- GP: afterwards — healed; the story spreads; nobles come with gifts; "Mimi-nashi Hōichi"; the player of Dan-no-ura; next: Yuki-onna ---- */
const GP = {
  name: '耳なし芳一', ch: 'その後', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38']);
    if (b === 'L36') { room(c, t, { day: true }); robe(c, HOICHI, 130, 140, { pose: 'sit', blink: 2 }); robe(c, GENAN2, 190, 140, { pose: 'kneel', flip: true, arm: 'reach' }); plate(c, 40, 48, aft(S, t, 'L36', 3) ? '不思議な話は、方々に' : '傷は、まもなく治った', '#f8e8b0'); return { z: 1.03 + 0.04 * pk(S, t, 'L36'), fx: 160, fy: 120 }; }
    if (b === 'L37') {
      temple(c, t, {}); hoichiPlay(c, 150, 110, t, { play: true }); for (let i = 0; i < 6; i++) { const st = [KUGE, NYOBO, KUGE2, KUGE, NYOBO, KUGE2][i]; robe(c, st, 50 + i * 44, 146 + (i % 2) * 6, { pose: 'kneel', s: 0.9 }); } for (let i = 0; i < 3; i++) { R(c, 110 + i * 50, 120, 16, 10, '#a83c24'); R(c, 112 + i * 50, 118, 12, 3, '#e8c048'); }
      if (aft(S, t, 'L37', 9)) { stamp(c, t, at(S, 'L37', 9) - 0.1, 160, 60, '耳なし芳一', 130, '#1c1418'); } else plate(c, 40, 48, aft(S, t, 'L37', 3) ? 'たくさんの贈り物' : '赤間ヶ関まで、大勢が', '#f8e8b0');
      return { z: 1.03 + 0.04 * pk(S, t, 'L37'), fx: 160, fy: 110 };
    }
    sea(c, t, { night: true, wisps: 0.4 }); c.save(); c.globalAlpha = 0.9; hoichiPlay(c, 160, 146, t, { play: true }); c.restore();
    if (aft(S, t, 'L38', 6)) { plate(c, 40, 48, '次回　雪女（小泉八雲）', '#f8e8b0'); snowfall(c, t, 30, 3, 6, 14); }
    return { z: 1.03 + 0.03 * pk(S, t, 'L38'), fx: 160, fy: 120 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '雨の墓地', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const rv = sg(t, at(S, 'S1', 2), at(S, 'S1', 4)); mansion(c, t, { reveal: rv }); hoichiPlay(c, 160, 150, t, { play: true, fast: true }); if (rv > 0.6) rain(c, t, 1, 60); return { z: 1.2 + 0.1 * sg(t, 0, S.dur), fx: 160, fy: 130 }; } };
const SST = { name: '迎えの侍', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { BCG(c, t); return { z: 1.03 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SS2 = { name: '手', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { R(c, 0, 0, W, H, '#020408'); const k = sg(t, at(S, 'S2', 2), at(S, 'S2', 4) + 0.8); sutraAt(c, t, 160, 230, 1.6, {}); ironHand(c, lerp(300, 200, k), 52, 1); const s = shake(t, 0.4); return { z: 1.1 + 0.1 * k, fx: 170 + s.x, fy: 90 + s.y }; } };

/* slow camera drift so that no shot stands still */
[GZ, GA, GB, GC_, GD, GE, GF, GG, GH, GI, GJ, GK, GL, GM, GN, GO, GP].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + (r.x || 0) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + (r.y || 0) + Math.sin(t * 0.17) * 3 }); }; });
