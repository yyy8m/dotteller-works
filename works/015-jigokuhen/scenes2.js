/* ================= 文庫 #015 地獄変: scenes ================= */
const FACE = (fn, bg, spk, extra) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), { bg, spk });
const YC = FACE(yoshiFace, ['#1c140c', '#4c3c24'], 'yoshi');
const YCR = (c, t) => closeUp(c, t, yoshiFace({ blink: blinkOf(t, 5) }), { bg: ['#2c0404', '#7c1c0c'], spk: 'yoshi', glow: '#f86830' }); // lit by fire
const MC = FACE(musumeFace, ['#2c0c14', '#6c2c3c'], 'musume');
const OC = FACE(otonoFace, ['#1c1428', '#4c3c6c'], 'otono');
const OCR = (c, t) => closeUp(c, t, otonoFace({ blink: blinkOf(t, 5) }), { bg: ['#1c0404', '#5c140c'], spk: 'otono', lines: '#f86830' });
const WC = FACE(wakaFace, ['#0c1c2c', '#3c5c7c'], 'waka');
const DC = FACE(deshiFace, ['#0c0c10', '#2c2c34'], 'deshi');
const ZC = FACE(sozuFace, ['#1c1810', '#4c4430'], 'sozu');

/* ---- JZ: cold open — the treasure of the house: a folding screen in the dark; the flames, the carriage falling through the sky; an old painter's back before the fire; "I cannot paint what I have not seen" (moves: the flames on the screen, embers, the slow push-in) ---- */
const JZ = withCuts({
  name: '地獄変の屏風', ch: '家の宝', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (t > S.t2) { R(c, 0, 0, W, H, '#060304'); glow(c, 160, 90, 160, 90, '#f86830', 0.25 + 0.05 * Math.sin(t * 5)); for (let i = 0; i < 10; i++) flame(c, 20 + i * 32, 150, 5 + (i % 3) * 2, t, i); embers(c, t, 30, 7, [0, 20, W, 140], ['#f8d848', '#f88830', '#c83c1c']); blit(c, robeFig(YOSHI, { k: 'sil' }), 160, 168, FIG_AX2, FIG_AY2, { s: 1.6 }); R(c, 0, 168, W, 22, '#060304'); return { z: 1.04 + 0.05 * sg(t, S.t2, S.dur), fx: 160, fy: 120 }; }
    if (t > S.t1) { R(c, 0, 0, W, H, '#0c0604'); hellScreen(c, 20, 16, 280, 166, t, { car: true }); embers(c, t, 20, 3, [20, 16, 280, 166], ['#f8d848', '#f88830']); const k = sg(t, S.t1, S.t2); return { z: 1.1 + 0.5 * k, fx: 160, fy: lerp(110, 76, k) }; }
    R(c, 0, 0, W, H, '#06040a'); const a = sg(t, 0.3, 2.2); c.save(); c.globalAlpha = a; hellScreen(c, 70, 50, 180, 104, t, { car: true }); c.restore(); R(c, 0, 158, W, 32, '#140c08'); glow(c, 160, 110, 120, 70, '#f8a040', 0.12 * a);
    if (t > at(S, 'C0', 1) - 0.3) plate(c, 40, 48, '堀川の大殿様の家宝', '#f8e8b0');
    return { z: 1.04 + 0.04 * sg(t, 0, S.t1), fx: 160, fy: 100 };
  }
}, [['Y0', YCR]]);
JZ.grade = { k: 0.5 };

/* ---- JA: the great lord of Horikawa — the mansion by day; the hundred demons walk past and he is unafraid; the minister's ghost vanishes at his rebuke; "even he was astonished" (moves: blinds sway, the demon parade drifting) ---- */
const JA = {
  name: '堀川の御邸', ch: '大殿様', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1' && t > at(S, 'L1', 5) - 0.3) { palace(c, t, { time: 'night' }); hyakki(c, t, sg(t, at(S, 'L1', 5), at(S, 'L1', 6))); sit(c, OTONO, 160, 126, { expr: 'smile' }); if (t > at(S, 'L1', 6) - 0.3) { const k = sg(t, at(S, 'L1', 7), at(S, 'L1', 8) + 1); c.save(); c.globalAlpha = 0.5 * (1 - k); robe(c, { id: 'gh', robe: '#c8d0e8', robe2: '#a8b0c8', trim: '#e8ecf8', skin: '#e8ecf8', skin2: '#c8d0e0', hair: '#8c94a8', hat: 'eboshi', hatCol: '#5c6478' }, 240, 150, { flip: true, k: 'g' }); c.restore(); } plate(c, 40, 48, '百鬼夜行にも平気', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    palace(c, t, { time: 'day' }); sit(c, OTONO, 160, 126, {}); kneel(c, NARR, 70, 160, {});
    if (b === 'L1') { plate(c, 40, 48, '大殿様に仕えて二十年', '#f8e8b0'); }
    else { if (t > at(S, 'L2', 3) - 0.3) { dim(c, 0.6 * sg(t, at(S, 'L2', 3), at(S, 'L2', 3) + 0.6)); c.save(); c.globalAlpha = sg(t, at(S, 'L2', 3), at(S, 'L2', 3) + 0.8); hellScreen(c, 90, 40, 140, 80, t, { car: true }); c.restore(); plate(c, 40, 48, '地獄変の屏風の由来', '#f8c8c8'); } }
    return { z: 1.04 + 0.03 * sg(t, at(S, b, 0), at(S, b, 0) + 6), fx: 160, fy: 100 };
  }
};

/* ---- JB: the painter Yoshihide — the studio; a small, bony old man with red lips; "Saruhide"; the Kisshoten painted from a puppeteer's face; the gate where the painting weeps; ladies who sickened; "the beauty of ugliness" (moves: the brush, the lamp, the weeping gate) ---- */
const JB = withCuts({
  name: '絵師 良秀', ch: '良秀', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5', 'L6', 'L6x']);
    if (b === 'L6x') { palace(c, t, { time: 'day' }); sit(c, OTONO, 200, 126, { expr: 'smile' }); kneel(c, YOSHI, 110, 160, { expr: t > at(S, 'L6x', 3) - 0.3 ? 'smile' : 'normal' }); if (t > at(S, 'L6x', 3) - 0.3) { glow(c, 110, 118, 10, 6, '#c81c2c', 0.4); plate(c, 40, 48, 'にやりと笑う', '#f8c8c8'); } return { z: 1.06 + 0.06 * sg(t, at(S, 'L6x', 3), at(S, 'L6x', 4)), fx: 120, fy: 110 }; }
    if (b === 'L6') { if (t < at(S, 'L6', 4) - 0.3) { gate(c, t); glow(c, 160, 90, 60, 40, '#a8c8f8', 0.08 + 0.06 * Math.sin(t * 3)); for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 2 + i); R(c, 119 + i * 34, 82, 1, 4 + ((t * 6 + i * 3) % 10), '#a8c8f8'); c.restore(); } plate(c, 40, 48, '夜ふけ、すすり泣く声', '#a8c0f0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L6', 0), at(S, 'L6', 4)), fx: 160, fy: 90 }; }
      hall(c, t, { lamp: [60, 96] }); for (let i = 0; i < 3; i++) { const k = sg(t, at(S, 'L6', 5) + i * 0.6, at(S, 'L6', 6) + i * 0.6); robe(c, NYOBO, 140 + i * 50, 150, { pose: k > 0.5 ? 'bow' : 'stand', expr: 'sad', k: 'n' + i }); } plate(c, 40, 48, '三年とたたずに', '#f8c8c8'); return { z: 1.04, fx: 180, fy: 100 }; }
    studio(c, t, { screen: null });
    const paint = b === 'L5', brush = Math.sin(t * 6) * 3;
    kneel(c, YOSHI, 160, 160, { pose: 'sit', arm: Math.floor(t * 2.5) % 2 ? 'reach' : 'point', expr: b === 'L4' ? 'smile' : 'normal' });
    if (paint) { R(c, 190, 130, 60, 40, '#e8dcc0'); R(c, 192, 132, 56, 36, '#f0e8d4'); const k = sg(t, at(S, 'L5', 0), at(S, 'L5', 2)); c.save(); c.beginPath(); c.rect(192, 132, 56 * k, 36); c.clip(); E(c, 220, 146, 8, 9, '#f0d0b0'); R(c, 212, 154, 16, 12, '#c8a848'); E(c, 220, 138, 6, 3, '#141414'); c.restore(); L(c, 176, 142, 186 + brush, 150, '#5c3c24', 2); if (t > at(S, 'L5', 2) - 0.3) plate(c, 40, 48, '吉祥天の顔に、卑しい傀儡', '#f8e8b0'); if (t > at(S, 'L5', 3) - 0.3) plate(c, 40, 72, '不動明王に、無頼の放免', '#f8e8b0'); return { z: 1.08, fx: 190, fy: 120 }; }
    if (b === 'L4' && t < at(S, 'L4', 5) - 0.3) { const r = closeUp(c, t, yoshiFace({ blink: blinkOf(t, 5) }), { bg: ['#1c140c', '#4c3c24'], talk: false }); if (t > at(S, 'L4', 1) - 0.3) { c.save(); c.globalAlpha = 0.25 + 0.15 * Math.sin(t * 4); E(c, 160, 116, 26, 12, '#f83c3c'); c.restore(); plate(c, 40, 118, '唇だけが、赤い', '#f8c8c8'); } return r; }
    if (b === 'L4') { const k = sg(t, at(S, 'L4', 0), at(S, 'L4', 2)); if (t > at(S, 'L4', 5) - 0.3) { monkey(c, 220, 160, t, { pose: 'sit' }); plate(c, 40, 48, 'あだ名は、猿秀', '#f8e8b0'); } else plate(c, 40, 48, '唇だけが、赤い', '#f8c8c8'); return { z: 1.1 + 0.5 * k * (t < at(S, 'L4', 5) - 0.3 ? 1 : 0), fx: 160, fy: 112 }; }
    R(c, 182, 134, 40, 22, '#f0e8d4'); L(c, 172, 136, 182 + Math.sin(t * 5) * 4, 152 + Math.cos(t * 3) * 2, '#5c3c24', 2); for (let i = 0; i < 4; i++) L(c, 188, 138 + i * 4, 188 + ((t * 8 + i * 7) % 28), 138 + i * 4, '#2c2c34'); plate(c, 40, 48, '絵師 良秀', '#f8e8b0'); if (t > at(S, 'L3', 2) - 0.3) plate(c, 40, 72, '五十に手が届くころ', '#f8e8b0');
    return { z: 1.04 + 0.04 * sg(t, at(S, 'L3', 0), at(S, 'L3', 3)), fx: 160, fy: 110 };
  }
}, [['Y1', YC], ['Y2', YC]]);

/* ---- JC: the daughter and the monkey — plum branch in hand; the young lord chases the monkey ("Thief of oranges!"); she lifts it; "it is only a beast"; the bell on the crimson cord (moves: the chase, the whip, the bell) ---- */
const JC = withCuts({
  name: '娘と猿', ch: '良秀の娘', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9', 'L10', 'L11', 'L12']);
    palace(c, t, { time: 'day', ume: b === 'L9' || b === 'L10' || b === 'L11' });
    if (b === 'L7') { robe(c, MUSUME, 160, 118, { arm: 'clasp' }); plate(c, 40, 48, '十五の一人娘', '#f8e8b0'); if (t > at(S, 'L7', 2) - 0.3) plate(c, 40, 72, '小女房', '#f8e8b0'); return { z: 1.06 + 0.04 * sg(t, at(S, 'L7', 0), at(S, 'L7', 3)), fx: 160, fy: 96 }; }
    if (b === 'L8') { const k = sg(t, at(S, 'L8', 4), at(S, 'L8', 6)); robe(c, WAKA, 120, 118, { arm: 'point', expr: 'smile' }); for (let i = 0; i < 3; i++) robe(c, NARR, 230 + i * 26, 118, { flip: true, expr: 'smile', k: 'l' + i }); monkey(c, 170 + Math.sin(t * 7) * 6 * k, 118, t, { pose: k > 0 ? 'run' : 'sit' }); plate(c, 40, 48, t > at(S, 'L8', 4) - 0.3 ? '猿の名は、良秀' : '丹波の国から、猿が一匹', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 96 }; }
    if (b === 'L9') { const k = sg(t, at(S, 'L9', 2), at(S, 'L9', 4)); robe(c, MUSUME, 120, 118, { arm: 'reach' }); L(c, 128, 96, 136, 84, '#3c2418', 2); for (let i = 0; i < 4; i++) E(c, 132 + (i % 2) * 4, 84 + i * 3, 1.5, 1.5, '#e85c6c'); monkey(c, lerp(300, 150, k), 118, t, { pose: 'run', flip: true }); if (t > at(S, 'L9', 4) - 0.3) robe(c, WAKA, lerp(330, 250, sg(t, at(S, 'L9', 4), at(S, 'L9', 6))), 118, { f: walk(t * 2), arm: 'up', expr: 'angry', flip: true }); return { z: 1.04, fx: 180, fy: 96 }; }
    if (b === 'L10' || b === 'L11') { robe(c, MUSUME, 150, 118, { arm: b === 'L10' && t < at(S, 'L10', 3) ? 'reach' : 'clasp', expr: 'sad' }); monkey(c, b === 'L10' && t < at(S, 'L10', 3) - 0.3 ? 162 : 150, b === 'L10' && t < at(S, 'L10', 3) - 0.3 ? 118 : 100, t, { pose: 'sit', flip: true }); robe(c, WAKA, 230, 118, { arm: 'up', expr: 'angry', flip: true }); return { z: 1.08, fx: 180, fy: 92 }; }
    robe(c, MUSUME, 150, 118, { arm: 'clasp', expr: 'smile' }); monkey(c, 176, 118, t, { pose: 'sit', ring: true });
    if (t < at(S, 'L12', 2) - 0.3) { robe(c, WAKA, lerp(230, 340, sg(t, at(S, 'L12', 0), at(S, 'L12', 1) + 1)), 118, { f: walk(t), flip: false }); L(c, 200, 116, 210, 110, '#5c3c24', 2); }
    if (t > at(S, 'L12', 3) - 0.3) { plate(c, 40, 48, '黄金の鈴に、真紅のひも', '#f8e8b0'); return { z: 1.06 + 0.3 * sg(t, at(S, 'L12', 3), at(S, 'L12', 4) + 1), fx: 176, fy: 100 }; }
    return { z: 1.06, fx: 170, fy: 96 };
  }
}, [['W1', WC], ['M1', MC], ['M2', MC]]);

/* ---- JD: the wish refused — Yoshihide lavishes his daughter; the reward: "release my daughter"; "That will not do." four, five times; she bites her sleeve (moves: the lord's cold stare, her tears) ---- */
const JD = withCuts({
  name: '願い', ch: '娘を返して', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15']);
    if (b === 'L13') { studio(c, t, {}); robe(c, MUSUME, 200 + Math.sin(t * 1.5) * 6, 160, { arm: Math.floor(t * 1.5) % 2 ? 'reach' : 'clasp', expr: 'smile', flip: Math.floor(t * 0.75) % 2 === 1 }); kneel(c, YOSHI, 150, 160, { expr: 'smile' }); for (let i = 0; i < 3; i++) { R(c, 228 + i * 12, 150, 10, 10, ['#c83c4c', '#e8a8b8', '#7c5c9c'][i]); } E(c, 250, 140, 4, 2, '#f8d848'); for (let i = 0; i < 4; i++) { const k = fr(t * 0.6 + i / 4); c.save(); c.globalAlpha = 1 - k; R(c, 230 + i * 9, 140 - k * 20, 2, 2, '#f8e8a0'); c.restore(); } plate(c, 40, 48, '娘には、金を惜しまない', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 110 }; }
    hall(c, t, { dais: true }); sit(c, OTONO, 250, 116, { expr: b === 'L15' ? 'angry' : 'normal', flip: true }); kneel(c, YOSHI, 120, 160, { pose: b === 'L14' ? 'bow' : 'kneel' });
    if (b === 'L14') { plate(c, 40, 48, '褒美に、望みの物を', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 110 }; }
    for (let i = 0; i < 5; i++) if (t > at(S, 'L15', 0) + i * 0.5) { const k = sg(t, at(S, 'L15', 0) + i * 0.5, at(S, 'L15', 0) + i * 0.5 + 0.2); c.save(); c.globalAlpha = k; TX(c, '否', 30 + i * 18, 80 + (i % 2) * 6, '#c81818', 16, null); c.restore(); }
    if (t > at(S, 'L15', 3) - 0.3) { dim(c, 0.4); robe(c, MUSUME, 70 + Math.sin(t * 6) * 0.8, 160, { arm: 'clasp', expr: 'cry' }); for (let i = 0; i < 2; i++) { const k = fr(t * 0.8 + i / 2); R(c, 66 + i * 6, 112 + k * 14, 1, 2, '#a8c8f8'); } plate(c, 40, 48, '袖を噛んで泣く娘', '#f8c8c8'); }
    return { z: 1.04 + 0.05 * sg(t, at(S, 'L15', 0), at(S, 'L15', 3)), fx: 170, fy: 110 };
  }
}, [['Y3', YC], ['O1', OC]]);

/* ---- JE: the hell screen — autumn: the order; the ten kings small in a corner, the rest a whirl of crimson fire; sinners of every rank; the carriage falling from mid-air, the lady writhing (shown as painted flames, no body) (moves: the camera travels across the panels) ---- */
const JE = {
  name: '地獄変', ch: '屏風の絵', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L19', 'L20']);
    if (b === 'L16') { hall(c, t, { dais: true }); sit(c, OTONO, 250, 116, { flip: true, arm: 'point' }); kneel(c, YOSHI, 120, 160, { pose: 'bow' }); for (let i = 0; i < 6; i++) E(c, ((i * 61 + t * 20) % 340) - 10, 20 + ((t * 18 + i * 37) % 110), 3, 2, i % 2 ? '#c85c1c' : '#e8a838'); plate(c, 40, 48, '秋の初め', '#f8e8b0'); if (t > at(S, 'L16', 1) - 0.3) plate(c, 40, 72, '地獄変の屏風を描け', '#f8c8c8'); return { z: 1.04, fx: 180, fy: 110 }; }
    R(c, 0, 0, W, H, '#0c0604'); hellScreen(c, -40, 10, 400, 180, t, { car: b === 'L19' || b === 'L20' }); embers(c, t, 24, 5, [0, 10, W, 180], ['#f8d848', '#f88830']);
    if (b === 'L17') { const k = sg(t, at(S, 'L17', 0), at(S, 'L17', 4)); if (t < at(S, 'L17', 3)) plate(c, 40, 118, '片隅に、十王', '#f8e8b0'); else plate(c, 40, 118, '紅蓮の猛火', '#f8c8c8'); return { z: lerp(1.9, 1.1, k), fx: lerp(50, 160, k), fy: lerp(50, 100, k) }; }
    if (b === 'L18') { const k = sg(t, at(S, 'L18', 0), at(S, 'L18', 4)); plate(c, 40, 118, '殿上人から乞食まで', '#f8e8b0'); return { z: 1.6, fx: lerp(90, 230, k), fy: 120 }; }
    if (b === 'L19') { const k = sg(t, at(S, 'L19', 0), at(S, 'L19', 2)); if (t > at(S, 'L19', 2) - 0.3) plate(c, 40, 118, '中空から落ちる、一輛の牛車', '#f8c8c8'); return { z: lerp(1.2, 2.0, k), fx: 160, fy: 80 }; }
    dim(c, 0.4 * sg(t, at(S, 'L20', 0), at(S, 'L20', 2))); if (t > at(S, 'L20', 2) - 0.3) plate(c, 40, 118, '良秀が、自分で落ちていく地獄', '#f8c8c8');
    return { z: 2.0 - 0.3 * sg(t, at(S, 'L20', 0), S.dur), fx: 160, fy: 80 };
  }
};
JE.grade = { k: 0.45 };

/* ---- JF: the nightmare — half a year behind shut doors; the pupil at the pillow; "the carriage... come to hell"; the brush water in his face (moves: red pulses, the voice in the dark) ---- */
const JF = withCuts({
  name: '閉めきった部屋', ch: '奈落の夢', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L21') { studio(c, t, { screen: sg(t, at(S, 'L21', 0), at(S, 'L21', 3)) * 0.5 }); kneel(c, YOSHI, 150, 160, {}); L(c, 160, 140, 170 + Math.sin(t * 6) * 3, 132, '#5c3c24', 2); plate(c, 40, 48, '昼も戸を閉めきって', '#f8e8b0'); if (t > at(S, 'L21', 2) - 0.3) plate(c, 40, 72, '半年近く', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 110 }; }
    const k = b === 'L23' ? 0 : 0.3 + 0.2 * Math.sin(t * 4);
    studio(c, t, { screen: 0.5, red: k }); R(c, 60, 160, 90, 12, '#8c8c9c'); R(c, 60, 160, 90, 3, '#a8a8b8'); c.save(); c.translate(150, 166); c.rotate(-Math.PI / 2); blit(c, robeFig(YOSHI, { expr: b === 'L23' ? 'shock' : 'angry', blink: b === 'L23' ? 0 : 2, k: 'lie' }), 0, 0, FIG_AX2, FIG_AY2, {}); c.restore(); kneel(c, DESHI, 190, 160, { expr: b === 'L23' ? 'shock' : 'sad', flip: true });
    if (b === 'L23') { const s = sg(t, at(S, 'L23', 0), at(S, 'L23', 0) + 0.4); if (s > 0 && s < 1) for (let i = 0; i < 12; i++) R(c, lerp(180, 100, s) + (i % 4) * 4, 140 + (i * 3) % 12 - s * 6, 2, 2, '#a8c8f8'); plate(c, 40, 48, '筆洗の水', '#a8c0f0'); }
    else plate(c, 40, 48, 'うなされる良秀', '#f8c8c8');
    return { z: 1.06 + 0.04 * Math.sin(t * 0.5), fx: 150, fy: 120 };
  }
}, [['Y4', YCR], ['Y5', YCR], ['Y6', YCR]]);
JF.grade = { k: 0.6 };

/* ---- JG: the pupils as models — chained on the floor and sketched; the black snake from behind the jar; "you spoiled a precious stroke"; the horned owl set on a young pupil (moves: the snake, the owl's wings) ---- */
const JG = withCuts({
  name: '弟子たち', ch: '鎖と蛇と鳥', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26']);
    if (b === 'L26') { studio(c, t, {}); const fy = 120 + Math.sin(t * 3) * 14; owl(c, 200 + Math.sin(t * 2) * 30, fy - 30, t, { fly: true }); robe(c, KOZO, 210 + Math.sin(t * 5) * 20, 160, { f: walk(t * 2), arm: 'up', expr: 'shock' }); kneel(c, YOSHI, 90, 160, {}); R(c, 104, 150, 22, 14, '#f0e8d4'); plate(c, 40, 48, '耳木兎を、けしかける', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 110 }; }
    studio(c, t, {}); chained(c, 170 + Math.sin(t * 9) * (b === 'L24' ? 1.5 : 0), 160); L(c, 120, 150, 128 + Math.sin(t * 5) * 3, 156, '#5c3c24', 2); kneel(c, YOSHI, 100, 160, { pose: 'sit', arm: b === 'L24' ? (Math.floor(t * 2.5) % 2 ? 'reach' : 'point') : 'up', expr: b === 'L25' ? 'angry' : 'normal' }); R(c, 112, 148, 22, 14, '#f0e8d4');
    if (b === 'L24') { plate(c, 40, 48, '鉄の鎖で、ぐるぐる巻き', '#f8e8b0'); if (t > at(S, 'L24', 4) - 0.3) { E(c, 280, 150, 12, 16, '#5c4c3c'); snake(c, lerp(280, 210, sg(t, at(S, 'L24', 4), at(S, 'L24', 5) + 1)), 158, t, 40); } return { z: 1.04, fx: 170, fy: 110 }; }
    if (t < at(S, 'L25', 2) - 0.3) snake(c, 200, 158, t, 40);
    else { const sx = 130, sy = 120; for (let i = 0; i < 30; i += 3) R(c, sx + Math.sin(t * 6 + i * 0.3) * 3, sy + i, 4, 4, '#1c1c1c'); }
    return { z: 1.06, fx: 150, fy: 110 };
  }
}, [['D1', DC], ['Y7', YC]]);

/* ---- JH: winter, and the night in the corridor — the screen stuck at eight-tenths; the old man weeps alone; the daughter grows sad; the monkey tugs; the door; she runs out, disheveled; footsteps going away; "who?" — she shakes her head; the monkey bows, ringing its bell (moves: the snow, the bell, footsteps) ---- */
const JH = {
  name: '冬の夜の廊下', ch: '誰です', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L30', 'L31', 'L32']);
    const snow = () => { for (let i = 0; i < 40; i++) { const x = (i * 37 + t * 6 + Math.sin(t + i) * 3) % W, y = (i * 53 + t * 16) % 190; R(c, x, y, 1, 1, '#e8ecf4'); } };
    if (b === 'L27') { studio(c, t, { screen: 0.8, gap: true }); kneel(c, YOSHI, 130, 160, { expr: t > at(S, 'L27', 2) - 0.3 ? 'cry' : 'sad' }); plate(c, 40, 48, '冬の末', '#c8d8f0'); if (t > at(S, 'L27', 1) - 0.3) plate(c, 40, 72, '八分通りで、止まる', '#f8e8b0'); return { z: 1.04 + 0.1 * sg(t, at(S, 'L27', 2), S.dur), fx: 140, fy: 110 }; }
    if (b === 'L28') { palace(c, t, { time: 'dusk' }); snow(); robe(c, MUSUME, 160, 118, { arm: 'clasp', expr: 'sad' }); return { z: 1.08, fx: 160, fy: 96 }; }
    palace(c, t, { time: 'night', moonless: true }); snow(); dim(c, 0.1); glow(c, 160, 100, 120, 60, '#c8d0e8', 0.12);
    if (b === 'L29') { robe(c, NARR, lerp(40, 120, sg(t, at(S, 'L29', 0), at(S, 'L29', 2))), 118, { f: t < at(S, 'L29', 2) ? walk(t) : -1 }); if (t > at(S, 'L29', 2) - 0.3) monkey(c, 140 + Math.sin(t * 8) * 2, 118, t, { pose: 'pull', flip: true, ring: true }); plate(c, 40, 48, 'ある夜ふけ', '#c8d8f0'); return { z: 1.06, fx: 130, fy: 96 }; }
    if (b === 'L30') { const op = sg(t, at(S, 'L30', 1), at(S, 'L30', 1) + 0.4); R(c, 200, 70, 50 * op, 50, '#2c1c14'); robe(c, NARR, 150, 118, { expr: 'shock' }); if (t > at(S, 'L30', 3) - 0.3) robe(c, MUSUME, lerp(220, 186, sg(t, at(S, 'L30', 3), at(S, 'L30', 3) + 0.5)), 118, { arm: 'reach', expr: 'cry', k: 'dis' }); if (t > at(S, 'L30', 7) - 0.3) { const k = sg(t, at(S, 'L30', 7), S.dur); c.save(); c.globalAlpha = 0.6 * (1 - k); R(c, 260 + k * 60, 72, 10, 44, '#06040a'); c.restore(); plate(c, 40, 48, '遠ざかる、もう一人の足音', '#a8a8c0'); } return { z: 1.06, fx: 180, fy: 96 }; }
    if (b === 'L31') { robe(c, NARR, 150, 118, {}); robe(c, MUSUME, 186, 118, { expr: 'cry', flip: true }); plate(c, 40, 48, '誰です', '#f8e8b0'); return { z: 1.1 + 0.15 * sg(t, at(S, 'L31', 0), at(S, 'L31', 3)), fx: 176, fy: 92 }; }
    robe(c, NARR, 150, 118, { flip: t > at(S, 'L32', 2) - 0.3 }); const bw = Math.floor(t * 1.5) % 2 === 0; monkey(c, 116, 118, t, { pose: t > at(S, 'L32', 2) - 0.3 && bw ? 'bow' : 'sit', ring: true });
    if (t > at(S, 'L32', 3) - 0.3) plate(c, 40, 48, '何度も、頭を下げる猿', '#f8e8b0');
    return { z: 1.1 + 0.2 * sg(t, at(S, 'L32', 2), S.dur), fx: 124, fy: 104 };
  }
};

/* ---- JI: the request (turning point) — before the lord: "one part I cannot paint"; "I cannot paint what I have not seen"; a palm-leaf carriage burned before my eyes; the lord's shrill laughter, the foam; "a lady inside it"; Yoshihide pales and bows (moves: the lord's laughter shakes the hall, red rings) ---- */
const JI = withCuts({
  name: '御前', ch: '描けぬ所', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34', 'L35']);
    hall(c, t, { dais: true, lamp: [170, 92] });
    if (b === 'L33') { sit(c, OTONO, 250, 116, { flip: true }); kneel(c, YOSHI, lerp(40, 120, sg(t, at(S, 'L33', 0), at(S, 'L33', 1) + 0.5)), 160, {}); plate(c, 40, 48, '半月ほどたって', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 110 }; }
    if (b === 'L34') { const sh = t > at(S, 'L34', 2) - 0.3 ? Math.sin(t * 30) * 2 : 0; sit(c, OTONO, 250 + sh, 116, { flip: true, expr: t > at(S, 'L34', 2) - 0.3 ? 'smile' : 'angry' }); kneel(c, YOSHI, 120, 160, {}); if (t > at(S, 'L34', 2) - 0.3) { for (let i = 0; i < 3; i++) { const r = ((t * 60 + i * 30) % 90); c.save(); c.globalAlpha = 0.3 * (1 - r / 90); E(c, 250, 96, r, r * 0.6, '#c83c1c'); E(c, 250, 96, r - 2, r * 0.6 - 2, '#2c2018'); c.restore(); } plate(c, 40, 48, 'けたたましい笑い', '#f8c8c8'); } return { z: 1.06, fx: 220, fy: 100 }; }
    sit(c, OTONO, 250, 116, { flip: true, expr: 'smile' }); kneel(c, YOSHI, 120, 160, { pose: t > at(S, 'L35', 2) - 0.3 ? 'bow' : 'kneel', expr: 'shock' });
    if (t < at(S, 'L35', 2) - 0.3) { dim(c, 0.3); plate(c, 40, 48, '色を失う良秀', '#f8c8c8'); }
    return { z: 1.08, fx: 140, fy: 120 };
  }
}, [['T2', (c, t, S) => { hall(c, t, { dais: true, lamp: [170, 92] }); const sh = Math.sin(t * 30) * 2; sit(c, OTONO, 250 + sh, 116, { flip: true, expr: 'smile' }); kneel(c, YOSHI, 120, 160, { expr: 'shock' }); for (let i = 0; i < 3; i++) { const r = ((t * 60 + i * 30) % 90); c.save(); c.globalAlpha = 0.3 * (1 - r / 90); E(c, 250, 96, r, r * 0.6, '#c83c1c'); E(c, 250, 96, r - 2, r * 0.6 - 2, '#2c2018'); c.restore(); } return { z: 1.1, fx: 220, fy: 100 }; }], ['Y8', YC], ['O2', OC], ['Y9', YC], ['O3', OC], ['Y10', YC], ['Y11', YC], ['O4', OCR]]);

/* ---- JJ: the moonless night at the Snow-melt Palace — the carriage without an ox, the blue blind; torches; the lord on the veranda; Yoshihide kneeling small; "a sinful lady, bound"; the blind raised... (pause) ...his daughter; "Set it alight." (moves: torch flicker, the blind rising, silence) ---- */
const insideLady = (c, x, y) => { R(c, x - 22, y - 32, 44, 32, '#1c1418'); blit(c, robeFig(MUSUME_C, { pose: 'sit', expr: 'sad', k: 'car' }), x, y + 2, FIG_AX2, FIG_AY2, {}); for (let i = 0; i < 5; i++) { R(c, x - 14 + i * 7, y - 22, 2, 20, '#8c8c94'); } R(c, x - 20, y - 14, 40, 2, '#8c8c94'); };
const JJ = withCuts({
  name: '雪解の御所', ch: '月のない夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'O5', 'L38', 'L39', 'L40']);
    villa(c, t); const bl = b === 'L38' ? sg(t, at(S, 'L38', 1), at(S, 'L38', 1) + 1.2) : (b === 'L39' || b === 'L40') ? 1 : 0;
    gissha(c, 200, 160, t, { blind: SHORT ? Math.min(bl, 0.06) : bl, inside: insideLady }); // the short cuts before her face is seen
    for (let i = 0; i < 6; i++) { const u = fr(t * 0.2 + i / 6); c.save(); c.globalAlpha = 0.25 * (1 - u); E(c, ((i * 67 + t * 12) % 360) - 20, 130 - u * 20, 30, 5, '#8c8c9c'); c.restore(); }
    for (let i = 0; i < 4; i++) { robe(c, SHICHO, 120 + i * 58 + (i > 1 ? 60 : 0), 180, { k: 's' + i, s: 0.9 }); torch(c, 128 + i * 58 + (i > 1 ? 60 : 0), 150, t, i); }
    sit(c, OTONO, 40, 112, {}); kneel(c, YOSHI, b === 'L40' ? lerp(100, 150, sg(t, at(S, 'L40', 0), at(S, 'L40', 2))) : 100, 180, { expr: b === 'L39' || b === 'L40' ? 'shock' : 'normal', arm: b === 'L40' ? 'reach' : null, pose: b === 'L40' ? 'stand' : 'kneel' });
    if (b === 'L36') { plate(c, 40, 44, '洛外の山荘', '#c8d8f0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L36', 0), at(S, 'L36', 4)), fx: 160, fy: 120 }; }
    if (b === 'L37') { const k = sg(t, at(S, 'L37', 0), at(S, 'L37', 2)); return { z: lerp(1.4, 1.04, k), fx: lerp(210, 160, k), fy: 120 }; }
    if (b === 'L38') return { z: 1.04 + 0.4 * sg(t, at(S, 'L38', 0), at(S, 'L38', 1) + 1.2), fx: 214, fy: 120 };
    if (b === 'L39') { const k = sg(t, at(S, 'L39', 0), at(S, 'L39', 7)); if (t > at(S, 'L39', 8) - 0.3) plate(c, 40, 44, '良秀の、娘', '#f8c8c8'); return { z: lerp(1.44, 2.6, k), fx: 214, fy: 126 }; }
    if (b === 'L40') return { z: 1.1, fx: 160, fy: 120 };
    return { z: 1.06, fx: 120, fy: 116 };
  }
}, [['O5', OC], ['O6', OC], ['O7', OCR]]);
JJ.bgmTrack = (S, tr) => { const a = at(S, 'L38', 0); if (a < 1e8) tr.mute = [a - 0.3, at(S, 'L39', 0) + 3]; };

/* ---- JK: the fire — the flames wrap the carriage (fire and smoke only); Yoshihide stops; the monkey leaps from the roof into the fire; the black smoke; the old man rapt, arms folded, a halo; the night birds keep away; the lord pale, panting (moves: the fire, the leap, the halo) ---- */
const JK = {
  name: '炎', ch: '法悦', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43', 'L44', 'L45']);
    villa(c, t);
    const burn = (k) => { gissha(c, 200, 160, t, { blind: 0, burn: k }); c.save(); c.globalAlpha = 0.7 * k; for (let i = 0; i < 12; i++) { const u = fr(t * 0.25 + i / 12); E(c, 200 + Math.sin(i * 2 + t) * 20 + u * 30, 90 - u * 90, 8 + u * 20, 6 + u * 12, u < 0.5 ? '#e8e4e0' : '#3c3434'); } c.restore(); embers(c, t, 40, 11, [120, 0, 180, 160], ['#f8e848', '#f8a030', '#c83c1c']); };
    if (b === 'L41') { burn(sg(t, at(S, 'L41', 0), at(S, 'L41', 1) + 0.5)); kneel(c, YOSHI, 120, 166, { pose: 'stand', arm: 'reach', expr: 'shock' }); return { z: 1.04, fx: 180, fy: 110 }; }
    if (b === 'L42') { burn(1); const k = sg(t, at(S, 'L42', 1), at(S, 'L42', 3)); kneel(c, YOSHI, 130, 166, { pose: 'stand', expr: 'shock' }); return { z: lerp(1.1, 2.4, k), fx: 130, fy: 118 }; }
    if (b === 'L43') { burn(1); const k = sg(t, at(S, 'L43', 0), at(S, 'L43', 1) + 0.6); if (k < 1) monkey(c, lerp(40, 200, k), lerp(40, 110, k) - Math.sin(k * Math.PI) * 30, t, { pose: 'leap' }); robe(c, OTONO, 40, 112, { pose: 'sit', expr: 'shock' }); kneel(c, YOSHI, 130, 166, { pose: 'stand', expr: 'shock' }); if (t > at(S, 'L43', 4) - 0.3) { c.save(); c.globalAlpha = 0.6; for (let i = 0; i < 8; i++) E(c, 180 + i * 6, 60 + Math.sin(t + i) * 6, 20, 14, '#141010'); c.restore(); plate(c, 40, 20, 'あの猿', '#f8e8b0'); } return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L44' && t > at(S, 'L44', 2) - 0.3) { const r = closeUp(c, t, yoshiFace({ blink: 0 }), { bg: ['#1c0404', '#7c2c0c'], glow: '#f8e8a0', talk: false }); c.save(); c.globalAlpha = 0.55 + 0.15 * Math.sin(t * 3); for (let i = 0; i < 3; i++) { E(c, 160, 58, 70 - i * 3, 20 - i, '#f8e8a0'); E(c, 160, 58, 64 - i * 3, 15 - i, '#7c2c0c'); } c.restore(); embers(c, t, 30, 13, [0, 0, W, 190], ['#f8e848', '#f8a030']); plate(c, 40, 92, '恍惚とした、法悦の輝き', '#f8e8b0'); return r; }
    if (b === 'L45' && t > at(S, 'L45', 6) - 0.3) { const r = closeUp(c, t, otonoFace({ blink: blinkOf(t, 3) }), { bg: ['#040814', '#1c2c4c'], talk: false }); c.save(); c.globalAlpha = 0.3; c.fillStyle = '#8cacd8'; c.fillRect(0, 0, W, H); c.restore(); plate(c, 40, 92, '青ざめた大殿様', '#c8d8f0'); return r; }
    burn(1); const hk = sg(t, at(S, 'L44', 2), at(S, 'L44', 4));
    if (b === 'L45' && t > at(S, 'L45', 6) - 0.3) { sit(c, OTONO, 40, 112, { expr: 'shock' }); kneel(c, YOSHI, 130, 166, { pose: 'stand', arm: 'clasp', expr: 'smile' }); halo(c, 130, 102, t, 1); plate(c, 40, 20, '青ざめた大殿様', '#c8d8f0'); return { z: 1.5, fx: 70, fy: 110 }; }
    if (b === 'L45' && t > at(S, 'L45', 3) - 0.3) for (let i = 0; i < 6; i++) { const a = t * 1.2 + i * 1.05, x = 130 + Math.cos(a) * 150, y = 70 + Math.sin(a) * 26; PF(c, [x, y, x - 6, y - 3 - Math.sin(t * 12 + i) * 3, x - 2, y + 1], '#141018'); PF(c, [x, y, x + 6, y - 3 - Math.sin(t * 12 + i) * 3, x + 2, y + 1], '#141018'); }
    halo(c, 120, 74, t, 1); robe(c, YOSHI, 120, 160, { arm: 'clasp', expr: 'smile', s: 1.8 });
    if (b === 'L44' && t > at(S, 'L44', 2) - 0.3) plate(c, 40, 20, '恍惚とした、法悦の輝き', '#f8e8b0');
    return { z: 1.1, fx: 140, fy: 100 };
  }
};
JK.grade = { k: 0.5 };
JK.wideDY = 0;

/* ---- JL: the screen finished — a month later he brings it; the Abbot of Yokawa slaps his knee; no one speaks ill of him; the next night he was dead (an empty room, a lamp gone out); the mossy little stone (moves: the screen glows, the lamp dies, the grass) ---- */
const JL = withCuts({
  name: '屏風', ch: '苔むした石', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L46', 'L47', 'L48', 'L49', 'L50']);
    if (b === 'L50') { grave(c, t); for (let i = 0; i < 4; i++) { const k = fr(t * 0.1 + i / 4); E(c, lerp(-20, 340, k), 40 + i * 10, 30, 8, DA('#e8ecf0', 0.3)); } dim(c, sg(t, lastSe(S), S.dur) * 0.7); return { z: 1.04 + 0.08 * sg(t, at(S, 'L50', 0), S.dur), fx: 161, fy: 110 }; }
    if (b === 'L49') { studio(c, t, {}); const off = t > at(S, 'L49', 3) - 0.3; if (off) { R(c, 0, 0, W, H, DA('#04040c', 0.7)); R(c, 127, 90, 6, 4, '#3c3c40'); for (let i = 0; i < 4; i++) { const u = fr(t * 0.3 + i / 4); c.save(); c.globalAlpha = 0.4 * (1 - u); E(c, 130 + u * 6, 90 - u * 30, 2 + u * 4, 2 + u * 3, '#8c8c94'); c.restore(); } plate(c, 40, 48, '屏風ができあがった、次の夜', '#c8d8f0'); } else plate(c, 40, 48, 'もう、この世の人ではない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    hall(c, t, {}); hellScreen(c, 120, 40, 180, 100, t, { car: true }); glow(c, 210, 90, 100, 60, '#f86830', 0.12);
    if (b === 'L46') { kneel(c, YOSHI, 80, 160, { pose: 'bow' }); plate(c, 40, 44, 'ひと月ほどして', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 100 }; }
    robe(c, SOZU, 90, 160, { expr: b === 'L47' && t > at(S, 'L47', 4) - 0.3 ? 'shock' : 'normal', arm: 'clasp' });
    if (b === 'L48') { for (let i = 0; i < 3; i++) robe(c, NARR, 30 + i * 22, 160, { k: 'v' + i, pose: 'bow' }); plate(c, 40, 44, '不思議に厳かな心もち', '#f8e8b0'); }
    else if (t > at(S, 'L47', 1) - 0.3) plate(c, 40, 44, '横川の僧都', '#f8e8b0');
    return { z: 1.06, fx: 170, fy: 100 };
  }
}, [['Z1', ZC]]);
JL.ending = true;

/* ---- shorts ---- */
const SS1 = { name: '屏風', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { R(c, 0, 0, W, H, '#0c0604'); hellScreen(c, -20, 14, 360, 170, t, { car: true }); embers(c, t, 30, 3, [0, 0, W, 190], ['#f8d848', '#f88830']); return { z: 1.5 + 0.3 * sg(t, 0, S.dur), fx: 160, fy: 80 }; } };
const SS2 = { name: '簾', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { villa(c, t); gissha(c, 200, 160, t, { blind: 0.12 }); torch(c, 128, 150, t, 1); torch(c, 300, 150, t, 2); kneel(c, YOSHI, 110, 180, { expr: 'shock' }); return { z: 1.3 + 0.1 * sg(t, 0, S.dur), fx: 190, fy: 120 }; } };

/* slow camera drift so that no shot stands still (a held breath, never a frozen frame) */
[JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JK, JL].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
