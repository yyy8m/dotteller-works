/* ================= 文庫 #024 死後の恋: scenes ================= */
function ftx(c, str, x, y, col, a) { c.save(); c.globalAlpha = Math.max(0, Math.min(1, a)); TX(c, str, x, y, col, 16, null); c.restore(); }
const D = SHORT ? 0.4 : 1.0;
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const KOC = CU(korFace, ['#1c0c08', '#4c2c1c'], 'kor');
const KOS = CU(korFace, ['#04040c', '#2c1c3c'], 'kor', { stare: true }, { lines: '#5c3c6c' });
const KOT = CU(korFace, ['#0c0c18', '#2c2c4c'], 'kor', { tear: true });
const KOG = CU(korFace, ['#2c1c08', '#6c4c1c'], 'kor', { grin: true }, { lines: '#c8a048' });
const RYC = CU(ryaFace, ['#2c1c14', '#7c4c2c'], 'rya');
const RYT = CU(ryaFace, ['#1c1418', '#4c3440'], 'rya', { tear: true });
const off = (c, x, y, o = {}) => fig(c, OFFI, x, y, Object.assign({ blink: blinkOf(0, 9) }, o));

/* ---- DZ: cold open — the restaurant, the dirty jewels pushed across the table; "where from?" (主役の動き: ペーチカの火と、宝石のきらめき) ---- */
const DZ = withCuts({
  name: '黒い宝石', ch: 'プロローグ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2', 'C3']);
    if (b === 'C0') { restaurant(c, t); fig(c, KOR, 118, 150, { arm: 'reach', blink: blinkOf(t, 4) }); off(c, 214, 150, { flip: true }); const k = sg(t, at(S, 'C0', 2), at(S, 'C0', 3)); jewelBox(c, lerp(126, 160, k), 124, t, { s: 0.7, dirty: 0.75 }); plate(c, 40, 34, aft(S, t, 'C0', 1) ? 'ぼろぼろの礼服の男' : '大正七年　ウラジオストク'); return { z: 1.15 + 0.1 * pk(S, t, 'C0'), fx: 166, fy: 112 }; }
    if (b === 'C2') { R(c, 0, 0, W, H, '#100808'); glow(c, 160, 100, 140, 70, '#f8a858', 0.2); jewelBox(c, 160, 104, t, { s: 2.6, dirty: aft(S, t, 'C2', 2) ? 0.85 : 0.35 }); if (aft(S, t, 'C2', 3)) plate(c, 40, 34, '血と、火薬の煤', '#f8a8a8'); else plate(c, 40, 34, '三十粒あまり'); return { z: 1.05 + 0.08 * pk(S, t, 'C2'), fx: 160, fy: 104 }; }
    restaurant(c, t); fig(c, KOR, 118, 150, { blink: 0 }); off(c, 214, 150, { flip: true }); jewelBox(c, 160, 124, t, { s: 0.7, dirty: 0.85 }); dim(c, 0.3); stamp(c, t, at(S, 'C3', 0) + 0.4, 160, 70, 'だれのもの？', 120); if (aft(S, t, 'C3', 1)) stamp(c, t, at(S, 'C3', 1) + 0.3, 160, 104, 'なぜ手ばなす？', 136, '#8c2c8c');
    return { z: 1.1, fx: 160, fy: 104 };
  }
}, [['C1', KOS]]);

/* ---- LA: the work and the city — Shinseinen 1928, a monologue; then Svetlanskaya street with Japanese soldiers (主役の動き: 雪) ---- */
function magazine(c, t) { R(c, 0, 0, W, H, '#1c1410'); glow(c, 160, 90, 120, 80, '#f8d888', 0.15); R(c, 112, 24, 96, 124, '#2c3c5c'); R(c, 116, 28, 88, 116, '#e8d8b8'); R(c, 116, 28, 88, 24, '#2c3c5c'); TX(c, '新青年', 136, 32, '#f8f0e0', 16, null); E(c, 160, 96, 26, 30, '#3c1c1c'); for (let i = 0; i < 9; i++) jewel(c, 146 + (i % 3) * 14, 84 + Math.floor(i / 3) * 12, JCOL[i], t, i, 1); }
const LA = {
  name: 'ウラジオストク', ch: 'ひとり語りの男', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L1') { if (!aft(S, t, 'L1', 2)) { magazine(c, t); plate(c, 40, 150, '昭和三年　新青年'); return { z: 1.04 + 0.05 * pk(S, t, 'L1'), fx: 160, fy: 88 }; } voiceDiagram(c, t); plate(c, 40, 34, aft(S, t, 'L1', 4) ? '聞こえるのは男の声だけ' : 'ひとり語り'); return { z: 1.06, fx: 160, fy: 104 }; }
    street(c, t); for (let i = 0; i < 3; i++) fig(c, TOWN[i], lerp(-20, 340, fr(t * 0.03 + i * 0.33)), 160, { f: walk(t + i), s: 0.9 }); for (let i = 0; i < 2; i++) fig(c, SOLD(i), lerp(340, -20, fr(t * 0.025 + i * 0.12)), 162, { f: walk(t + i * 0.5), flip: true }); fig(c, OFFI, 200, 164, { flip: true, f: -1 });
    if (b === 'L3') { const k = sg(t, at(S, 'L3', 0), at(S, 'L3', 1)); fig(c, KOR, lerp(60, 170, k), 164, { f: k < 1 ? walk(t) : -1, arm: k >= 1 ? 'reach' : null }); }
    plate(c, 40, 34, b === 'L3' ? (aft(S, t, 'L3', 2) ? '小さなレストランへ' : '大通りの真ん中で') : (aft(S, t, 'L2', 1) ? '日本の軍隊がいた町' : 'ロシア革命のあと'));
    return { z: b === 'L3' ? 1.25 : 1.05 + 0.04 * pk(S, t, 'L2'), fx: b === 'L3' ? 190 : 160, fy: 118 };
  }
};

/* ---- LB: "decide my fate" — the town's famous madman; people laugh and spit (主役の動き: 通りすぎる人々と、男の手) ---- */
const LB = withCuts({
  name: '運命を決めて', ch: '運命を、決めて下さい', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    street(c, t); const tt = t - at(S, 'L4', 1);
    for (let i = 0; i < 3; i++) { const go = sg(tt, i * 1.2, i * 1.2 + 2.5); fig(c, TOWN[i], 150 + i * 36 + go * 220, 160, { f: go > 0 && go < 1 ? walk(t + i) : -1, expr: i === 1 ? 'angry' : 'smile', blink: blinkOf(t + i, 4) }); }
    fig(c, KOR, 110, 162, { arm: 'reach', blink: blinkOf(t, 3) }); if (aft(S, t, 'L4', 3)) for (let i = 0; i < 3; i++) { const u = fr(t * 0.7 + i / 3); ftx(c, 'ハハ', 170 + i * 40, 90 - u * 20, '#f8f0e0', 1 - u); }
    plate(c, 40, 34, aft(S, t, 'L4', 3) ? 'みな、笑って逃げていく' : '町の名物');
    return { z: 1.12 + 0.06 * pk(S, t, 'L4'), fx: 170, fy: 120 };
  }
}, [['K1', KOS]]);

/* ---- LC: twenty-four, looks forty — then the young man of three months ago; one night, 21:00 to 5:00 (主役の動き: 時計の針と、髪が白くなる) ---- */
const LC = withCuts({
  name: '一夜で老人に', ch: '一夜で、老人に', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6']);
    if (b === 'L5') { if (!aft(S, t, 'L5', 2)) { restaurant(c, t); fig(c, KOR, 150, 150, { blink: blinkOf(t, 4) }); plate(c, 40, 34, 'コルニコフ　二十四歳'); return { z: 1.35, fx: 150, fy: 112 }; }
      R(c, 0, 0, W, H, '#1c1810'); glow(c, 160, 100, 130, 80, '#f8d888', 0.2); blit(c, korYFace({ blink: blinkOf(t, 4), smile: true }), 120, 100, 24, 24, { s: 2.2 }); blit(c, korFace({ blink: blinkOf(t + 1, 5) }), 204, 100, 24, 24, { s: 2.2 }); TX(c, '→', 154, 92, '#f8e8b0', 16, null); plate(c, 40, 34, '三か月前の姿'); return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#0c0c18'); const k = sg(t, at(S, 'L6', 1), lastSe(S)); const h = 21 + 8 * k; clock(c, 112, 96, 32, Math.floor(h) % 24, Math.floor((h % 1) * 60)); TX(c, aft(S, t, 'L6', 3) ? '朝五時' : '夜九時', 84, 140, '#f8e8b0', 16, null);
    const f = k < 0.5 ? korYFace({ blink: 0 }) : korFace({ blink: 0, stare: true }); blit(c, f, 208, 96, 24, 24, { s: 2.2 }); if (k > 0.35 && k < 0.65) flashScreen(c, 0.4 * Math.sin((k - 0.35) / 0.3 * Math.PI), '#f0f0ff');
    plate(c, 40, 34, '八月二十八日');
    return { z: 1.04 + 0.04 * k, fx: 160, fy: 100 };
  }
}, [['K2', KOC]]);

/* ---- LD: the revolution, the White army, the map of the Ussuri line (主役の動き: 燃える家と、地図の線) ---- */
const LD = {
  name: '白軍へ', ch: '白軍の兵士', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8']);
    if (b === 'L7') { if (!aft(S, t, 'L7', 2)) { sky(c, 'dusk'); for (let i = 0; i < 4; i++) { R(c, 20 + i * 80, 60, 60, 90, '#4c3c3c'); for (let r = 0; r < 3; r++) R(c, 30 + i * 80, 70 + r * 24, 12, 14, '#f8a83c'); } leafFire(c, t, 180, 70, 2); for (let i = 0; i < 6; i++) { const x = (i * 60 + t * 40) % 360 - 20; R(c, x, 120, 2, 30, '#3c2c1c'); R(c, x + 2, 120, 14, 8, '#c82c2c'); } plate(c, 40, 34, '両親と家を失う'); return { z: 1.08, fx: 160, fy: 100, ...shake(t, 0.6) }; }
      village(c, t, { k: 'grey' }); for (let i = 0; i < 5; i++) fig(c, i === 2 ? KOR_Y : SOLD(i), 60 + i * 50, 160, { f: walk(t + i * 0.3), arm: 'rifle' }); plate(c, 40, 34, '革命の軍と戦う、白軍'); return { z: 1.1, fx: lerp(150, 180, pk(S, t, 'L7')), fy: 116 }; }
    if (!aft(S, t, 'L8', 2)) { mapBoard(c, t); plate(c, 40, 34, '八月　ウスリ村へ'); return { z: 1.05 + 0.05 * pk(S, t, 'L8'), fx: 150, fy: 92 }; }
    village(c, t); fig(c, KOR_Y, 120, 160, { blink: blinkOf(t, 4) }); const k = sg(t, at(S, 'L8', 2), at(S, 'L8', 3)); fig(c, RYA, lerp(320, 190, k), 160, { f: k < 1 ? walk(t) : -1, flip: true, blink: blinkOf(t, 5) }); plate(c, 40, 34, '少年兵　リヤトニコフ');
    return { z: 1.25, fx: 160, fy: 120 };
  }
};

/* ---- LE: Lyatnikov — seventeen or eighteen, sunburnt, fine; the two talk of art and the old court (主役の動き: ランプの下の二人と、本のページ) ---- */
const LE = {
  name: 'リヤトニコフ', ch: '少年兵リヤトニコフ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10']);
    if (b === 'L9') { R(c, 0, 0, W, H, '#2c1c14'); glow(c, 160, 100, 140, 80, '#f8c878', 0.25); blit(c, ryaFace({ blink: blinkOf(t, 4), smile: aft(S, t, 'L9', 3) }), 160, 104, 24, 24, { s: 3.0 }); plate(c, 40, 34, aft(S, t, 'L9', 2) ? '気品のある顔立ち' : '十七、八歳'); return { z: 1.03 + 0.04 * pk(S, t, 'L9'), fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#2c1c14'); for (let x = 0; x < W; x += 20) R(c, x, 0, 18, 150, '#3c281c'); R(c, 0, 150, W, H - 150, '#24160e'); R(c, 100, 120, 120, 8, '#5c3c24'); R(c, 156, 96, 8, 24, '#c8a048'); glow(c, 160, 100, 120, 60, '#f8d888', 0.3); E(c, 160, 92, 4, 6, '#fff0b0');
    fig(c, KOR_Y, 110, 150, { blink: blinkOf(t, 4), expr: 'smile', arm: aft(S, t, 'L10', 2) ? 'point' : null }); fig(c, RYA, 212, 150, { flip: true, blink: blinkOf(t + 1, 5), expr: 'smile' });
    const words = ['宗教', '政治', '芸術', '王朝の文化']; const n = Math.min(4, Math.floor(sg(t, at(S, 'L10', 1), at(S, 'L10', 3)) * 4.99)); for (let i = 0; i < n; i++) plate(c, 30 + i * 70 - (i === 3 ? 10 : 0), 40 + (i % 2) * 24, words[i], i === 3 ? '#f8d888' : '#f0e8d8');
    return { z: 1.2, fx: 160, fy: 118 };
  }
};

/* ---- LF: the stable at dusk, the leather case, the gold clasp — twenty or thirty stones (主役の動き: 留め金が開き、宝石がきらめく) ---- */
const LF = withCuts({
  name: '革の小箱', ch: '馬小屋の宝石', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13']);
    if (b === 'L11') { mapBoard(c, t, { red: 1 }); plate(c, 40, 34, aft(S, t, 'L11', 2) ? '弱虫は、行かずにすむはず' : 'ニコリスクの日本軍へ'); return { z: 1.06, fx: 140, fy: 92 }; }
    if (b === 'L12') { stable(c, t); fig(c, KOR_Y, 130, 156, { blink: blinkOf(t, 4) }); fig(c, RYA, 176, 156, { flip: true, arm: aft(S, t, 'L12', 2) ? 'reach' : null, blink: blinkOf(t, 5) }); if (aft(S, t, 'L12', 3)) jewelBox(c, 160, 126, t, { s: 0.5, open: sg(t, at(S, 'L12', 4), at(S, 'L12', 4) + 0.3) }); plate(c, 40, 34, aft(S, t, 'L12', 4) ? 'パチン' : '出発の前の日の夕方'); return { z: lerp(1.2, 1.8, pk(S, t, 'L12')), fx: 156, fy: 122 }; }
    R(c, 0, 0, W, H, '#140c08'); glow(c, 160, 104, 150, 80, '#f8c878', 0.2); jewelBox(c, 160, 104, t, { s: 3.2 }); const names = ['ダイヤ', 'ルビー', 'サファイヤ', 'トパーズ']; const n = Math.min(4, Math.floor(sg(t, at(S, 'L13', 1), at(S, 'L13', 4)) * 4.99)); for (let i = 0; i < n; i++) plate(c, 24 + i * 74 - (i > 1 ? 12 : 0) + (i === 3 ? 12 : 0), 40, names[i], ['#e8f4ff', '#f87c8c', '#8cacf8', '#f8d878'][i]);
    return { z: 1.04 + 0.06 * pk(S, t, 'L13'), fx: 160, fy: 104 };
  }
}, [['R1', RYC]]);

/* ---- LG: the Christmas night the parents sent the child away; the rumour; tears (主役の動き: 雪の窓と、ろうそく) ---- */
const LG = withCuts({
  name: 'クリスマスの晩', ch: '両親の形見', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16']);
    if (b === 'L14') { R(c, 0, 0, W, H, '#3c2420'); for (let i = 0; i < 6; i++) R(c, 10 + i * 54, 20, 40, 130, '#4c2c28'); R(c, 120, 30, 80, 60, '#1c2440'); snowFall(c, t, 0); for (let i = 0; i < 12; i++) { const u = fr(t * 0.1 + hash(i)); R(c, 124 + hash(i * 3) * 72, 32 + u * 54, 2, 2, '#f0f4f8'); } R(c, 158, 30, 4, 60, '#3c2420'); R(c, 0, 150, W, H - 150, '#5c1c1c'); E(c, 260, 70, 22, 40, '#1c4c2c'); for (let i = 0; i < 6; i++) E(c, 252 + hash(i) * 16, 50 + i * 10, 2, 2, ['#f8d848', '#e83c3c'][i % 2]); glow(c, 160, 110, 140, 70, '#f8c878', 0.2);
      fig(c, PAPA, 110, 156, { arm: 'reach', blink: blinkOf(t, 5), expr: 'sad' }); fig(c, MAMA, 140, 156, { blink: blinkOf(t + 1, 4), expr: 'sad' }); fig(c, Object.assign({}, RYA, { id: 'ry0', hat: null, coat: '#3c3c5c', skin: '#f0d8c4', hair: '#6c4424' }), 196, 156, { flip: true, blink: blinkOf(t + 2, 5) }); jewelBox(c, 168, 126, t, { s: 0.4 });
      plate(c, 40, 34, aft(S, t, 'L14', 3) ? '結婚の費用にしなさい' : '革命の三か月前'); return { z: 1.18, fx: 160, fy: 118 }; }
    if (b === 'L15') { village(c, t, { k: 'night' }); stars(c, t, 40, 60); for (let i = 0; i < 4; i++) sil(c, SOLD(i), 90 + i * 30, 160, { flip: i % 2 }, '#0c0c14'); for (let i = 0; i < 3; i++) { const u = fr(t * 0.5 + i / 3); ftx(c, 'ヒソ', 100 + i * 30, 104 - u * 16, '#c8c8d8', 1 - u); } sil(c, RYA, 250, 160, { flip: true }, '#1c1820'); plate(c, 40, 34, '家族が、銃殺された'); return { z: 1.15, fx: 170, fy: 120 }; }
    stable(c, t); dim(c, 0.3, '#04040c'); fig(c, KOR_Y, 130, 156, { expr: 'shock', blink: 0 }); fig(c, RYA, 176, 156, { flip: true, expr: 'sad', blink: 2 }); plate(c, 40, 34, aft(S, t, 'L16', 3) ? '司令部で聞いた、うわさ' : 'ひざが震える');
    return { z: 1.3, fx: 152, fy: 120, ...(aft(S, t, 'L16', 2) && !aft(S, t, 'L16', 3) ? shake(t, 0.6) : {}) };
  }
}, [['R2', RYT]]);

/* ---- LH: the Tsar shot; diagram of the children — only one son, so who is this boy? (主役の動き: 家系図が一人ずつ現れる) ---- */
const LH = {
  name: '皇帝の子どもたち', ch: '少年の正体', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19']);
    if (b === 'L17') { R(c, 0, 0, W, H, '#140c0c'); const paper = paperSpr('np024', '皇帝一家、銃殺', 'ロシア', '一九一八'); spinPaper(c, paper, 160, 100, sg(t, at(S, 'L17', 0), at(S, 'L17', 0) + 0.8)); plate(c, 40, 34, aft(S, t, 'L17', 2) ? '同じころに' : 'ニコライ二世'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L18') { familyCard(c, t - at(S, 'L18', 0), { son: at(S, 'L18', 1) - at(S, 'L18', 0) }); if (aft(S, t, 'L18', 4)) plate(c, 40, 160, '皇子のはずはない', '#f8a8a8'); return { z: 1.03, fx: 160, fy: 96 }; }
    stable(c, t); fig(c, KOR_Y, 130, 156, { blink: blinkOf(t, 4), expr: 'normal' }); fig(c, RYA, 176, 156, { flip: true, expr: 'sad', blink: blinkOf(t, 6) }); TX(c, '？', 120, 80 + Math.sin(t * 3) * 2, '#f8e8b0', 32, null); plate(c, 40, 34, aft(S, t, 'L19', 3) ? '気づかないふり' : 'なぜ、自分に？');
    return { z: 1.35, fx: 150, fy: 120 };
  }
};

/* ---- LI: "don't show it to anyone" — and the greed rising; he volunteers (主役の動き: 目に映る宝石、炎のような欲) ---- */
const LI = withCuts({
  name: '欲', ch: '燃えあがる欲', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21']);
    if (b === 'L20') { stable(c, t); fig(c, KOR_Y, 130, 156, { blink: blinkOf(t, 4) }); fig(c, RYA, 176, 156, { flip: true, expr: 'smile', blink: blinkOf(t, 4), arm: 'reach' }); plate(c, 40, 34, '小箱は、ポケットの奥へ'); return { z: 1.35, fx: 154, fy: 120 }; }
    if (!aft(S, t, 'L21', 3)) { R(c, 0, 0, W, H, '#0c0404'); for (let i = 0; i < 12; i++) { const u = fr(t * 0.8 + i / 12); E(c, 20 + i * 26, 170 - u * 140, 8 * (1 - u) + 2, 14 * (1 - u) + 2, DA(i % 2 ? '#c83c1c' : '#f8a83c', 0.5 * (1 - u))); } blit(c, korYFace({ blink: 0 }), 160, 104, 24, 24, { s: 3.0 }); for (const [x, y] of [[143, 90], [182, 90]]) jewel(c, x, y + 4, '#e82c3c', t, x, 1.2); plate(c, 40, 34, '死ぬかもしれない'); return { z: 1.04 + 0.08 * pk(S, t, 'L21'), fx: 160, fy: 100 }; }
    village(c, t, { k: 'day' }); for (let i = 0; i < 6; i++) fig(c, i === 4 ? KOR_Y : i === 2 ? RYA : SOLD(i), 340 - fr(t * 0.04) * 60 - i * 40, 160, { f: walk(t + i * 0.3), flip: true, arm: 'rifle' }); dim(c, 0.2 * sg(t, at(S, 'L21', 4), lastSe(S)), '#3c0404'); plate(c, 40, 34, aft(S, t, 'L21', 4) ? '地獄へ' : '自分から、斥候に');
    return { z: 1.1, fx: 180, fy: 118 };
  }
}, [['K3', KOC], ['K4', KOG]]);

/* ---- LJ: the detour, day fourteen; the round forest shining like a painting; Lyatnikov looks back and smiles (主役の動き: 進む隊列と、なびく草) ---- */
const LJ = {
  name: '丸い森', ch: '十四日目の草原', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23']);
    if (b === 'L22') { mapBoard(c, t, { red: 1, route: sg(t, at(S, 'L22', 0), at(S, 'L22', 2)) }); plate(c, 40, 34, aft(S, t, 'L22', 3) ? 'ニコリスクは目と鼻の先' : '東へ大きく回り道'); return { z: 1.06, fx: 170, fy: 92 }; }
    if (aft(S, t, 'L23', 4)) { steppe(c, t, { forest: false, spire: false }); blit(c, ryaFace({ smile: true, blink: blinkOf(t, 5) }), 160, 100, 24, 24, { s: 3.0 }); plate(c, 40, 34, '赤いほおと、白い歯'); return { z: 1.04, fx: 160, fy: 100 }; }
    steppe(c, t); for (let i = 0; i < 6; i++) fig(c, i === 1 ? RYA : i === 5 ? KOR_Y : SOLD(i), 60 + i * 22 + fr(t * 0.02) * 20, 156 + (i % 2) * 3, { f: walk(t + i * 0.3), s: 0.7, arm: 'rifle', flip: false });
    plate(c, 40, 34, '名画のように光る森');
    return { z: 1.05 + 0.05 * pk(S, t, 'L23'), fx: 180, fy: 110 };
  }
};

/* ---- LK: the machine gun from beyond the rails; he falls in the grass; everyone runs to the forest; Lyatnikov vanishes last (主役の動き: 草を吹き散らす弾と、走る兵) ---- */
const LK = {
  name: '機関銃', ch: '機関銃', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25']);
    if (b === 'L24') { const t0 = at(S, 'L24', 1); steppe(c, t); if (t > t0) { for (let i = 0; i < 10; i++) { const u = fr(t * 2 + i / 10); E(c, 30 + i * 30 + u * 6, 150 - u * 30, 2, 2, '#c8e88c'); } muzzleFlash(c, 30, 104, 1, Math.sin(t * 40) > 0 ? 1 : 0); } fig(c, KOR_Y, 160, 160, { s: 0.9, expr: t > at(S, 'L24', 2) ? 'shock' : 'normal', arm: 'rifle' }); if (t > at(S, 'L24', 2)) flashScreen(c, Math.max(0, 0.6 - (t - at(S, 'L24', 2)) * 2), '#f8f0f0'); plate(c, 40, 34, t > at(S, 'L24', 2) ? '左の太もも' : '線路の向こうから'); return { z: 1.12, fx: 150, fy: 116, ...(t > t0 ? shake(t, 1.2) : {}) }; }
    steppe(c, t, { fx: 236 }); const k = sg(t, at(S, 'L25', 0), at(S, 'L25', 3)); for (let i = 0; i < 6; i++) fig(c, i === 0 ? RYA : SOLD(i), lerp(100 + i * 12, 232, Math.min(1, k * (1.4 - i * 0.07))), 152, { f: walk(t * 1.6 + i), s: 0.6, arm: 'rifle' }); if (k > 0.8) { const g = sg(t, at(S, 'L25', 3), at(S, 'L25', 3) + 1.2); fig(c, RYA, lerp(200, 234, g), 150, { f: g < 1 ? walk(t) : -1, s: 0.6, flip: Math.sin(t * 3) > 0 }); }
    PF(c, [40, 178, 50, 170, 80, 172, 90, 180], '#5c5840'); E(c, 86, 172, 4, 4, '#c89c78'); for (let i = 0; i < 10; i++) L(c, 30 + i * 8, 182, 32 + i * 8, 166, '#5c7c34', 2);
    plate(c, 40, 34, aft(S, t, 'L25', 3) ? '最後に、リヤトニコフ' : 'だれも気づかない');
    return { z: 1.1, fx: 170, fy: 118 };
  }
};

/* ---- LL: inside the forest, a storm of shots — then silence; no one comes out, not even a bird (主役の動き: 森の中の閃光と、止まった草原) ---- */
const LL = {
  name: '森の銃声', ch: '静まりかえった森', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27']);
    if (b === 'L26') { const on = t > at(S, 'L26', 1) && t < at(S, 'L26', 3); steppe(c, t, { fx: 170, flash: on, spire: false }); if (on && Math.sin(t * 30) > 0.3) flashScreen(c, 0.08, '#fff4c8'); plate(c, 40, 34, aft(S, t, 'L26', 3) ? 'ぴたりと、やむ' : '十秒もたたないうちに'); return { z: lerp(1.4, 1.6, pk(S, t, 'L26')), fx: 170, fy: 92, ...(on ? shake(t, 0.8) : {}) }; }
    steppe(c, t, { fx: 170, spire: false, k: 'dusk' }); plate(c, 40, 34, aft(S, t, 'L27', 2) ? '鳥の影さえ、ない' : 'だれも出てこない');
    return { z: 1.2 + 0.1 * pk(S, t, 'L27'), fx: 170, fy: 96 };
  }
};

/* ---- LM: crawling towards the forest at dusk; two faint shots; called by something unseen (主役の動き: 這う男と、遠い二つの閃光) ---- */
const LM = {
  name: '這う', ch: '呼ばれるように', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29']);
    steppe(c, t, { k: 'dusk', fx: 250, spire: false }); const k = sg(t, at(S, 'L28', 0), lastSe(S));
    const cx = lerp(40, 190, k), cy = 168; PF(c, [cx - 16, cy, cx - 8, cy - 6, cx + 8, cy - 7, cx + 14, cy - 2], '#646044'); E(c, cx + 16, cy - 5, 4, 4, '#d8d8d4'); L(c, cx + 8, cy - 4, cx + 18 + Math.sin(t * 3) * 3, cy + 2, '#646044', 2); for (let i = 0; i < 12; i++) L(c, cx - 30 + i * 6, cy + 6, cx - 28 + i * 6, cy - 6, '#3c4c24', 2);
    for (const k2 of [3, 4]) { const t2 = at(S, 'L28', k2); if (t > t2 && t < t2 + 0.25) E(c, 250, 86, 4, 3, '#fff4b0'); }
    if (b === 'L29') { for (let i = 0; i < 8; i++) { const u = fr(t * 0.3 + i / 8); E(c, lerp(cx + 20, 250, u), 140 - Math.sin(u * Math.PI) * 40, 2, 2, DA('#c8d8f8', 0.6 * Math.sin(u * Math.PI))); } }
    plate(c, 40, 34, b === 'L29' ? '目に見えない力' : aft(S, t, 'L28', 3) ? '森から、二発' : '銃も帽子も捨てて');
    return { z: 1.15, fx: lerp(110, 200, k), fy: 120 };
  }
};

/* ---- LN: the starry forest is empty — he remembers the jewels; crawling on dead leaves; the petrol lighter clicks open (主役の動き: 星明かりと、這う手) ---- */
const LN = withCuts({
  name: '夜の森', ch: '星だらけの夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32']);
    forestNight(c, t);
    if (b === 'L31') { c.save(); c.globalAlpha = 0.7; for (let i = 0; i < 14; i++) jewel(c, 100 + (i % 7) * 20, 80 + Math.floor(i / 7) * 20, JCOL[i % 7], t, i, 1.6); c.restore(); plate(c, 40, 34, 'あの宝石は'); return { z: 1.1, fx: 160, fy: 96 }; }
    const cx = b === 'L32' ? lerp(80, 160, sg(t, at(S, 'L32', 0), at(S, 'L32', 1))) : 60; PF(c, [cx - 16, 168, cx - 8, 162, cx + 8, 161, cx + 14, 166], '#3c3c30'); E(c, cx + 16, 159, 4, 4, '#8c8c88');
    if (b === 'L32' && aft(S, t, 'L32', 3)) { const k = sg(t, at(S, 'L32', 3), at(S, 'L32', 3) + 0.2); if (k > 0) { glow(c, cx + 22, 150, 60 * k, 40 * k, '#f8c060', 0.5); E(c, cx + 22, 148, 2, 4, '#fff0b0'); } }
    plate(c, 40, 34, b === 'L32' ? (aft(S, t, 'L32', 3) ? 'パッ' : '森のまん中の、くぼ地') : '人の声も、鳥の羽音も');
    return { z: 1.1 + 0.05 * pk(S, t, b), fx: b === 'L32' ? 170 : 160, fy: 120 };
  }
}, [['K5', KOS]]);

/* ---- LO: by the burning leaves — shapes bound to every trunk (dark, far, no detail); he cannot move (主役の動き: 燃えひろがる枯れ葉の火) ---- */
const LO = {
  name: '火の輪', ch: '木々の影', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34']);
    const k = b === 'L33' ? 0.6 : 0.6 + 0.4 * pk(S, t, 'L34'); forestNight(c, t, { fire: k });
    for (const [x, s] of [[30, 1.0], [84, 0.9], [236, 0.9], [290, 1.0]]) boundTree(c, x, 120, s);
    leafFire(c, t, 160, 168, 0.8 + 0.6 * (k - 0.6) * 2.5); if (b === 'L34') { leafFire(c, t, 120, 172, 0.6); leafFire(c, t, 204, 170, 0.6); }
    fig(c, KOR_Y, 150, 180, { expr: 'shock', blink: 0, k: 'f' });
    dim(c, 0.15, '#1c0404');
    plate(c, 40, 34, b === 'L34' ? '震えることしか' : 'だれ一人、息はない');
    return { z: 1.15, fx: 160, fy: 104, ...(b === 'L34' ? shake(t, 0.4) : {}) };
  }
};

/* ---- LP: a sigh behind him — the biggest tree; Lyatnikov, eyes wide open, looking down; the cap falls: she was a woman (主役の動き: 揺れる火影と、ほどける髪) ---- */
const LP = {
  name: '大きな木', ch: '見下ろす目', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37']);
    if (b === 'L35') { forestNight(c, t, { fire: 0.8 }); R(c, 220, 0, 40, 154, '#5c3c24'); R(c, 220, 0, 3, 154, DA('#f8a848', 0.4)); leafFire(c, t, 120, 168, 1.0); const turn = aft(S, t, 'L35', 3); fig(c, KOR_Y, 150, 180, { flip: turn, expr: 'shock', blink: 0 }); if (!turn) for (let i = 0; i < 3; i++) { const u = fr(t * 0.6 + i / 3); E(c, 200 - u * 30, 130, 3 + u * 6, 2 + u * 3, DA('#c8c8d8', 0.3 * (1 - u))); } plate(c, 40, 34, turn ? 'ひときわ大きな木' : 'ため息'); return { z: 1.2, fx: turn ? 200 : 160, fy: 110 }; }
    if (b === 'L36') { forestNight(c, t, { fire: 0.7 }); R(c, 140, 0, 40, 154, '#4c3020'); leafFire(c, t, 160, 172, 1.2); const fl = 0.85 + 0.15 * Math.sin(t * 9); c.save(); c.globalAlpha = fl; blit(c, ryaFace({ stare: true, blink: 0 }), 160, 64, 24, 24, { s: 1.9 }); c.restore(); glow(c, 160, 64, 60, 50, '#f8a848', 0.2); plate(c, 40, 34, aft(S, t, 'L36', 2) ? '大きく、目を見開いて' : '木の高いところに'); return { z: 1.06 + 0.12 * pk(S, t, 'L36'), fx: 160, fy: 72 }; }
    const t0 = at(S, 'L37', 0) - 0.3, k = sg(t, t0 + 0.6, t0 + 1.6);
    R(c, 0, 0, W, H, '#0a0406'); glow(c, 160, 104, 140, 90, '#c86c3c', 0.25 + 0.05 * Math.sin(t * 9));
    blit(c, ryaFace({ stare: true, blink: 0 }), 160, 104, 24, 24, { s: 3.2 }); if (k > 0) { c.save(); c.globalAlpha = k; blit(c, ryaFace({ reveal: true, stare: true, blink: 0 }), 160, 104, 24, 24, { s: 3.2 }); c.restore(); }
    if (k > 0 && k < 1) { const cy = 104 - 40 - k * 120; c.save(); c.translate(160 + k * 40, cy); c.rotate(k * 2); R(c, -26, -6, 52, 12, '#6c6448'); c.restore(); }
    if (k >= 1) plate(c, 40, 34, '女性だった', '#f8c8d8');
    return { z: 1.03 + 0.03 * k, fx: 160, fy: 104 };
  }
};

/* ---- LQ: the disguise; caught, killed; the jewels — two shots on the plain were that sound (主役の動き: 散らばる宝石の光と、二つの閃光) ---- */
const LQ = withCuts({
  name: '二発の銃声', ch: '二発の銃声', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39']);
    if (b === 'L38') { R(c, 0, 0, W, H, '#100c14'); glow(c, 160, 100, 120, 80, '#8c6c9c', 0.18); blit(c, ryaFace({ blink: blinkOf(t, 6) }), 110, 100, 24, 24, { s: 2.2 }); blit(c, ryaFace({ reveal: true, blink: blinkOf(t + 1, 6), sad: true }), 214, 100, 24, 24, { s: 2.2 }); TX(c, '＝', 154, 92, '#f8e8b0', 16, null); plate(c, 40, 34, aft(S, t, 'L38', 1) ? '命を奪われた' : '身分を隠すための姿'); if (aft(S, t, 'L38', 1)) dim(c, 0.35 * sg(t, at(S, 'L38', 1), at(S, 'L38', 2)), '#04040c'); return { z: 1.04, fx: 160, fy: 100 }; }
    forestNight(c, t, { fire: 0.5 }); dim(c, 0.4, '#04040c'); for (let i = 0; i < 18; i++) jewel(c, 110 + hash(i * 3) * 100, 130 + hash(i * 5) * 26, JCOL[i % 7], t, i, 1, 0.7);
    for (const k of [3, 4]) { const t2 = at(S, 'L39', k); if (t > t2 && t < t2 + 0.3) { flashScreen(c, 0.5 - (t - t2), '#fff4c8'); } }
    plate(c, 40, 34, aft(S, t, 'L39', 3) ? '二発の銃声' : '猟銃で、撃ちこまれた');
    return { z: 1.15, fx: 160, fy: 130 };
  }
}, [['K6', KOT]]);

/* ---- LR: what the jewels meant — a dowry; she showed them to say it; still she called him to the forest (主役の動き: 夕暮れの記憶と、森へ導く光) ---- */
const LR = {
  name: '死後の恋', ch: '死後の恋', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41']);
    if (b === 'L40') { stable(c, t); dim(c, 0.15, '#3c1c2c'); fig(c, KOR_Y, 130, 156, { blink: blinkOf(t, 4) }); fig(c, Object.assign({}, RYA, { id: 'ryh' }), 176, 156, { flip: true, expr: 'smile', arm: 'reach', blink: blinkOf(t, 4) }); jewelBox(c, 160, 126, t, { s: 0.5 }); if (aft(S, t, 'L40', 2)) { for (let i = 0; i < 4; i++) { const u = fr(t * 0.4 + i / 4); ftx(c, '♡', 172 + Math.sin(u * 6) * 4, 100 - u * 26, '#f8a8c8', 1 - u); } } plate(c, 40, 34, aft(S, t, 'L40', 3) ? '欲に目がくらんで' : '結婚の費用に'); return { z: 1.35, fx: 156, fy: 118 }; }
    steppe(c, t, { k: 'dusk', fx: 220, spire: false }); dim(c, 0.4, '#04040c'); stars(c, t, 30, 60); for (let i = 0; i < 10; i++) { const u = fr(t * 0.2 + i / 10); E(c, lerp(40, 220, u), 140 - Math.sin(u * Math.PI) * 50, 2, 2, DA('#f8e8f8', 0.7 * Math.sin(u * Math.PI))); } c.save(); c.globalAlpha = 0.35 + 0.1 * Math.sin(t * 2); blit(c, ryaFace({ reveal: true, smile: true, blink: 0 }), 230, 64, 24, 24, { s: 1.6 }); c.restore();
    plate(c, 40, 34, aft(S, t, 'L41', 4) ? '死後の恋' : '森へ、呼び寄せた', aft(S, t, 'L41', 4) ? '#f8c8d8' : '#f8e8b0');
    return { z: 1.06, fx: 170, fy: 100 };
  }
};

/* ---- LS: back in the restaurant — the black jewels; the town laughed "pig's blood"; then joy: "you believe me" (主役の動き: 笑う人々の影と、男の差し出す手) ---- */
const LS = withCuts({
  name: '信じて下さる', ch: '信じて下さる', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L42', 'L42b', 'L43', 'L44']);
    if (b === 'L42') { if (!aft(S, t, 'L42', 4)) { R(c, 0, 0, W, H, '#0c0606'); glow(c, 160, 100, 140, 70, '#f8a858', 0.2); jewelBox(c, 160, 104, t, { s: 2.6, dirty: 0.85 }); plate(c, 40, 34, aft(S, t, 'L42', 1) ? '血と、火薬の煤' : 'その夜、持ち帰った'); return { z: 1.04 + 0.04 * pk(S, t, 'L42'), fx: 160, fy: 104 }; }
      street(c, t); for (let i = 0; i < 4; i++) fig(c, TOWN[i], 140 + i * 40, 160, { expr: 'smile', blink: blinkOf(t + i, 4), flip: true }); fig(c, KOR, 90, 162, { arm: 'reach' }); for (let i = 0; i < 3; i++) { const u = fr(t * 0.7 + i / 3); ftx(c, 'にせもの', 120 + i * 50, 74 - u * 14, '#f8f0e0', 1 - u); } plate(c, 40, 34, '豚か犬の血だろう'); return { z: 1.1, fx: 170, fy: 120 }; }
    restaurant(c, t); fig(c, KOR, 118, 150, { arm: b === 'L43' ? 'reach' : null, expr: b === 'L44' ? 'shock' : 'smile', blink: blinkOf(t, 4) }); off(c, 214, 150, { flip: true, arm: b === 'L44' ? 'cover' : null }); jewelBox(c, b === 'L43' ? lerp(140, 188, pk(S, t, 'L43')) : 150, 124, t, { s: 0.7, dirty: 0.85 });
    plate(c, 40, 34, b === 'L42b' ? 'うなずいたのか' : b === 'L43' ? 'すべて、ささげる' : '受け取らない');
    return { z: 1.2, fx: 166, fy: 112 };
  }
}, [['K7', KOG]]);

/* ---- LT: "you too?" — the officer stands and goes; the man alone with the black stones: "Anastasia" (主役の動き: 閉まる扉と、揺れるランプ) ---- */
const LT = withCuts({
  name: 'アナスタシヤ', ch: 'アナスタシヤ', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D + 0.6; },
  draw(c, t, S) {
    const k = sg(t, at(S, 'L45', 0), at(S, 'L45', 1)); restaurant(c, t); fig(c, KOR, 118, 150, { arm: 'reach', expr: 'sad', blink: blinkOf(t, 3) }); if (k < 1) off(c, lerp(214, 320, k), 150, { f: k > 0 ? walk(t) : -1, flip: k <= 0 }); jewelBox(c, 150, 124, t, { s: 0.7, dirty: 0.85 });
    if (aft(S, t, 'L45', 2)) dim(c, 0.35 * sg(t, at(S, 'L45', 2), at(S, 'L45', 2) + 2), '#04040c');
    plate(c, 40, 34, aft(S, t, 'L45', 2) ? 'ひとり残された男' : '軍人は、席を立つ');
    return { z: 1.15 + 0.1 * pk(S, t, 'L45'), fx: 150, fy: 112 };
  }
}, [['K8', KOS], ['K9', (c, t) => closeUp(c, t, korFace({ tear: true, blink: blinkOf(t, 6) }), { bg: ['#04040c', '#1c1c34'], spk: 'kor', after: (cc, tt) => { for (let i = 0; i < 7; i++) jewel(cc, 70 + i * 30, 196, JCOL[i], tt, i, 2, 0.6); } })]]);

/* ---- LU: about the work — Anastasia, 1918, the legend, Anna Anderson 1922, the story 1928 (図解: 年表) ---- */
const LU = {
  name: 'アナスタシア', ch: 'この物語について', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L46', 'L47', 'L48', 'L49']);
    if (b === 'L46') { familyCard(c, 9, { hi: 1 }); plate(c, 40, 160, '末の娘', '#f8d888'); return { z: 1.06, fx: 220, fy: 104 }; }
    const n = b === 'L47' ? 1 : b === 'L48' ? 2 : 3; timeline(c, t - at(S, 'L47', 0), { n, gap: 0.01 });
    if (b === 'L47') { plate(c, 40, 34, aft(S, t, 'L47', 3) ? '生き延びた、という伝説' : 'エカテリンブルク'); }
    if (b === 'L48') plate(c, 40, 34, 'アンナ　アンダーソン');
    if (b === 'L49') plate(c, 40, 34, 'その六年後');
    return { z: 1.04, fx: b === 'L47' ? 100 : b === 'L48' ? 150 : 200, fy: 96 };
  }
};

/* ---- LV: the device — the listener never speaks; the only clues are the man's words and the stones (図解: 声と沈黙) ---- */
const LV = {
  name: '仕掛け', ch: 'もう一つの仕掛け', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L50', 'L51']);
    voiceDiagram(c, t, { q: b === 'L51' });
    plate(c, 40, 34, b === 'L51' ? '答えは、書かれていない' : '手がかりは、ことばと宝石');
    return { z: 1.06, fx: 160, fy: 104 };
  }
};

/* ---- LW: 1991 / 2007, the remains found; still the man waits on the avenue. Would you take the jewels? (主役の動き: 雪と、通りの男) ---- */
const LW = {
  name: '宝石を、受け取りますか', ch: 'あなたなら', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L52', 'L53']);
    if (b === 'L52') { sky(c, 'grey'); for (let i = 0; i < 12; i++) bareTree(c, 10 + i * 28, 150, 70 + hash(i) * 30, i, '#2c2c34'); R(c, 0, 150, W, H - 150, '#4c4c44'); plate(c, 40, 34, aft(S, t, 'L52', 2) ? '生き残りは、いなかった' : '一九九一年と二〇〇七年'); return { z: 1.05, fx: 160, fy: 100 }; }
    if (aft(S, t, 'L53', 2)) { R(c, 0, 0, W, H, '#0c0606'); glow(c, 160, 100, 140, 70, '#f8a858', 0.2); jewelBox(c, 160, 104, t, { s: 2.6, dirty: 0.85 }); plate(c, 40, 34, 'あなたなら、受け取りますか'); return { z: 1.04 + 0.06 * pk(S, t, 'L53'), fx: 160, fy: 104 }; }
    street(c, t, { night: true }); fig(c, KOR, 160, 148, { arm: 'reach', blink: blinkOf(t, 4) }); jewelBox(c, 182, 120, t, { s: 0.45, dirty: 0.85 }); for (let i = 0; i < 2; i++) fig(c, TOWN[i], lerp(-20, 340, fr(t * 0.03 + i * 0.5)), 150, { f: walk(t + i) });
    plate(c, 40, 34, aft(S, t, 'L53', 2) ? 'あなたなら、受け取りますか' : '今日も、聞き手を探して');
    return { z: 1.1 + 0.15 * pk(S, t, 'L53'), fx: 170, fy: 120 };
  }
};

/* ---- short-only scenes ---- */
const SS1 = { name: '黒い宝石', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { restaurant(c, t); fig(c, KOR, 118, 150, { arm: 'reach', blink: blinkOf(t, 4) }); off(c, 214, 150, { flip: true }); jewelBox(c, 160, 124, t, { s: 0.7, dirty: 0.85 }); return { z: 1.15 + 0.1 * sg(t, 0, S.dur), fx: 160, fy: 112 }; } };
const SST = { name: '一夜', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.1; }, draw(c, t, S) { R(c, 0, 0, W, H, '#0c0c18'); const k = sg(t, 0.3, S.dur - 0.5); clock(c, 110, 96, 30, (21 + Math.floor(8 * k)) % 24, Math.floor((8 * k % 1) * 60)); blit(c, k < 0.5 ? korYFace({ blink: 0 }) : korFace({ blink: 0, stare: true }), 206, 96, 24, 24, { s: 2.2 }); return { z: 1.0, fx: 160, fy: 100 }; } };
const SS3 = { name: '丸い森', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.1; }, draw(c, t, S) { const on = t > 1.0 && t < 3.0; steppe(c, t, { fx: 170, flash: on, spire: false }); return { z: 1.5, fx: 170, fy: 92, ...(on ? shake(t, 0.8) : {}) }; } };
const SS2 = { name: '大きな木', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { forestNight(c, t, { fire: 0.8 }); R(c, 140, 0, 40, 154, '#4c3020'); leafFire(c, t, 160, 172, 1.2); fig(c, KOR_Y, 132, 176, { flip: true, expr: 'shock', blink: 0 }); c.save(); c.globalAlpha = 0.6 * sg(t, 1, 2.5); blit(c, ryaFace({ stare: true, blink: 0 }), 160, 58, 24, 24, { s: 1.9 }); c.restore(); return { z: 1.1 + 0.1 * sg(t, 0, S.dur), fx: 160, fy: 90 }; } };

/* slow camera drift so that no shot stands still */
[DZ, LA, LB, LC, LD, LE, LF, LG, LH, LI, LJ, LK, LL, LM, LN, LO, LP, LQ, LR, LS, LT, LU, LV, LW].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + (r.x || 0) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + (r.y || 0) + Math.sin(t * 0.17) * 3 }); }; });
