/* ================= 記録 #037 グリゴリー・ラスプーチン: scenes ================= */
const RAC = (c, t) => closeUp(c, t, rasFace({ blink: blinkOf(t, 3) }), { bg: ['#0c0606', '#2c1410'], spk: 'ras' });
const RAG = (c, t) => closeUp(c, t, rasFace({ glare: 1 }), { bg: ['#06040c', '#1c1430'], spk: 'ras', talk: false });
const GNC = (c, t, g) => closeUp(c, t, giinFace({ grey: g, blink: blinkOf(t, g ? 7 : 5) }), { bg: ['#1c1810', '#4c3c24'], spk: g ? 'giin2' : 'giin' });
const YUC = (c, t) => closeUp(c, t, yusuFace({ blink: blinkOf(t, 9) }), { bg: ['#0c0c14', '#24243c'], spk: 'yusu' });

/* ---- RZ: cold open — the Moika palace in the snow at 1 a.m.; the cellar table with the cakes and tea; Rasputin's face (moves: snow, lamp, the cakes vanishing) ---- */
const RZ = {
  name: 'モイカ宮殿', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0); S.t2 = at(S, 'C2', 0); S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    if (t < S.t1 - 0.3) { courtyard(c, t); car(c, lerp(-80, 90, sg(t, 0.5, 5)), 150, 1, { lights: true }); plate(c, 40, 48, '1916年12月17日 午前1時', '#f8e8b0'); plate(c, 40, 72, 'ペトログラード', '#c8d8f0'); return { z: 1.04 + 0.04 * sg(t, 0, S.t1), fx: 160, fy: 104 }; }
    if (t < S.t2 - 0.3) { const k = sg(t, at(S, 'C1', 3), at(S, 'C1', 3) + 2.5); cellar(c, t, { cakes: 5 - Math.floor(5 * k) }); ras(c, 116, 150, { s: 0.9, sil: '#0c0606', k: 'z' }); if (t > at(S, 'C1', 1) - 0.3) plate(c, 40, 48, '青酸カリを盛った菓子', '#f86868'); if (k >= 1) plate(c, 40, 72, '様子ひとつ、変わらない', '#f8e8b0'); return { z: 1.1, fx: 150, fy: 112 }; }
    RAG(c, t); plate(c, 40, 48, 'グリゴリー・ラスプーチン', '#f8e8b0'); return { z: 1, fx: 160, fy: 104 };
  }
};

/* ---- RA: Siberia — the village of Pokrovskoye; the boy who cannot read; 1892, the pilgrim leaves; the monastery, no drink, no meat; "just a peasant" (moves: snow, the walk) ---- */
const RA = {
  name: 'ポクロフスコエ村', ch: 'シベリアの農民', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5']);
    if (b === 'L1') { village(c, t); crowd(c, t, 60, 150, 4, { dx: 50, s: 0.7 }); plate(c, 40, 48, '1860年代　シベリア', '#f8e8b0'); if (t > at(S, 'L1', 3) - 0.3) plate(c, 40, 72, '生まれた年は、不明', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L2') { village(c, t); ras(c, 150, 150, { young: 1, s: 0.8 }); R(c, 180, 112, 40, 28, '#e8e0c8'); for (let i = 0; i < 4; i++) R(c, 184, 117 + i * 6, 32, 1, '#5c4c3c'); bigQ(c, 194, 70, t); plate(c, 40, 48, '学校には通わず', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 108 }; }
    if (b === 'L3') { village(c, t, { time: 'dusk' }); const x = lerp(170, 330, sg(t, at(S, 'L3', 0) + 0.5, at(S, 'L3', 0) + 6)); ras(c, x, 150, { young: 1, s: 0.8, f: walk(t) }); R(c, x + 10, 104, 2, 46, '#6c4c2c'); fig(c, PEA(1), 90, 150, { s: 0.8, flip: false }); plate(c, 40, 48, '1892年　巡礼の旅へ', '#f8e8b0'); if (t > at(S, 'L3b', 0) - 0.3) plate(c, 40, 72, '酒を断ち、肉を控える', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L4') { sky(c, 'eve'); R(c, 0, 130, W, H - 130, '#d0d4dc'); R(c, 120, 70, 80, 62, '#e8e4dc'); E(c, 160, 62, 18, 16, '#3c6c5c'); R(c, 159, 36, 2, 14, '#c8a848'); R(c, 155, 40, 10, 2, '#c8a848'); for (const x of [100, 220]) { R(c, x, 86, 22, 46, '#e0dcd4'); E(c, x + 11, 82, 9, 9, '#c8a848'); } R(c, 150, 100, 20, 32, '#5c3c24'); ras(c, lerp(40, 130, sg(t, at(S, 'L4', 0), at(S, 'L4', 0) + 4)), 160, { s: 0.75, f: walk(t) }); snowfall(c, t, 30, 4, 5, 12); plate(c, 40, 48, '修行の人', '#f8e8b0'); if (t > at(S, 'L4', 2) - 0.3) plate(c, 40, 72, '帝都サンクトペテルブルクへ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#1c1410'); VG(c, 0, 0, W, 150, ['#1c1410', '#3c2c20', '#1c1410']); ras(c, 160, 160, { s: 1.4 }); plate(c, 40, 48, '正式な僧侶ではない', '#f8e8b0'); if (t > at(S, 'L5', 2) - 0.3) plate(c, 40, 72, '「一介の農民」', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- RB: the man of God — healing the sick; 1905-11-01, the audience with Nicholas II and Alexandra; the heir's haemophilia; 1907, the prayer at the bedside; the doctors' doubt; "our friend" (moves: the glow, the candle) ---- */
const RB = {
  name: '皇帝の宮殿', ch: '神の人', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8', 'L9', 'L10']);
    if (b === 'L6') { const k = t > at(S, 'L6', 2) - 0.3; if (!k) { village(c, t, { time: 'grey' }); ras(c, 160, 150, { s: 0.85, arm: 'up' }); crowd(c, t, 40, 156, 4, { dx: 22, s: 0.6 }); crowd(c, t, 220, 156, 4, { dx: 22, s: 0.6, flip: true, seed: 2 }); plate(c, 40, 48, '「神の人」', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; } palace(c, t); tsar(c, 190, 150, { s: 0.9, flip: true }); fig(c, TSARINA, 222, 150, { s: 0.9, flip: true }); ras(c, 120, 150, { s: 0.9 }); plate(c, 40, 48, '1905年11月1日', '#f8e8b0'); plate(c, 40, 72, '皇帝ニコライ2世と皇后', '#c8d8f0'); return { z: 1.04, fx: 170, fy: 104 }; }
    if (b === 'L7') { sickroom(c, t); heir(c); fig(c, TSARINA, 250, 150, { s: 0.9, flip: true, expr: 'sad' }); plate(c, 40, 48, '皇太子アレクセイ', '#f8e8b0'); if (t > at(S, 'L7', 2) - 0.3) plate(c, 40, 72, '血友病', '#f86868'); return { z: 1.06, fx: 170, fy: 108 }; }
    if (b === 'L8') { sickroom(c, t); heir(c); ras(c, 100, 150, { s: 0.9, arm: 'up' }); const k = sg(t, at(S, 'L8', 1), at(S, 'L8', 1) + 2); if (k > 0) glow(c, 136, 108, 30 * k, 18 * k, '#f8e8a0', 0.35); plate(c, 40, 48, '1907年4月', '#f8e8b0'); if (t > at(S, 'L8', 2) - 0.3) plate(c, 40, 72, '翌日、発作がおさまる', '#c8d8f0'); return { z: 1.06, fx: 150, fy: 108 }; }
    if (b === 'L9') { palace(c, t, { window: false }); for (let i = 0; i < 3; i++) fig(c, DOC, 190 + i * 30, 150, { s: 0.85, flip: true, arm: i === 1 ? 'point' : null }); ras(c, 100, 150, { s: 0.85 }); bigQ(c, 230, 64, t); if (t > at(S, 'L9', 2) - 0.3) { plate(c, 40, 48, 'アスピリン？', '#f8e8b0'); plate(c, 40, 72, '歴史家の推測', '#c8d8f0'); } return { z: 1.04, fx: 160, fy: 104 }; }
    palace(c, t); tsar(c, 196, 150, { s: 0.9, flip: true }); fig(c, TSARINA, 226, 150, { s: 0.9, flip: true }); ras(c, 130, 150, { s: 0.9 }); glow(c, 130, 110, 40, 50, '#f8e8a0', 0.18); plate(c, 40, 48, '「我らの友」', '#f8e8b0'); if (t > at(S, 'L10', 2) - 0.3) plate(c, 40, 72, '「聖なる男」', '#f8e8b0'); return { z: 1.05, fx: 170, fy: 104 };
  }
};

/* ---- RC: 1912, Spała — the heir worsens; the letter "the little one will not die"; the ladies of the court; envy, "a charlatan"; the church calls him a heretic; the most hated man (moves: the letter writing itself, the whispers, the stamps) ---- */
const RC = {
  name: '手紙', ch: '我らの友', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'RA1', 'L12', 'L13', 'L14']);
    if (b === 'L11') { sky(c, 'grey'); R(c, 0, 120, W, H - 120, '#c8ccd0'); for (let i = 0; i < 12; i++) { const x = i * 28 + 6; R(c, x, 50, 5, 76, '#3c2c24'); E(c, x + 2, 50, 14, 20, '#2c3c2c'); } fig(c, TSARINA, 160, 150, { s: 0.9, expr: 'sad' }); if (t > at(S, 'L11', 2) - 0.3) letter(c, 210, 70, sg(t, at(S, 'L11', 2), at(S, 'L11', 2) + 3)); plate(c, 40, 48, '1912年　狩りの先で', '#f8e8b0'); plate(c, 40, 72, '皇太子の病状が悪化', '#f86868'); return { z: 1.04, fx: 170, fy: 104 }; }
    if (b === 'RA1') { RAC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L12') { palace(c, t); ras(c, 160, 150, { s: 0.9 }); for (let i = 0; i < 4; i++) fig(c, Object.assign({}, LADY, { id: 'l' + i, coat: ['#8c5c7c', '#5c6c9c', '#9c7c5c', '#7c8c6c'][i] }), [70, 100, 220, 250][i], 152, { s: 0.75, flip: i >= 2 }); plate(c, 40, 48, '皇太子は、命をとりとめる', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L13') { palace(c, t); dim(c, 0.35); ras(c, 160, 150, { s: 0.9 }); for (let i = 0; i < 6; i++) fig(c, DEP(i), [30, 60, 90, 230, 260, 290][i], 156, { s: 0.7, flip: i >= 3, sil: '#1c1418', k: 'e' + i }); plate(c, 40, 48, '「ペテン師だ」', '#f86868'); if (t > at(S, 'L13', 2) - 0.3) plate(c, 40, 72, '貴族たちの嫉妬', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#2c2c34'); newspaper(c, 30, 40, '醜聞'); newspaper(c, 170, 60, 'ラスプーチン', { fs: 12 }); stamp(c, t, at(S, 'L14', 0) + 0.4, 96, 112, '不道徳', 80); stamp(c, t, at(S, 'L14', 1), 236, 126, '異端', 64); if (t > at(S, 'L14', 3) - 0.3) plate(c, 40, 48, 'ロシアで最も嫌われる一人', '#f86868'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RD: 1914-06-29, 3 p.m. — the village in summer; the woman in a black kerchief, the dagger (a flash, no wound); the stick; the doctors; seven weeks (moves: the lunge, the flash, the calendar) ---- */
const RD = {
  name: '夏の村', ch: '暗殺未遂', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17']);
    if (b === 'L15') { village(c, t, { summer: true }); const t0 = at(S, 'L15', 2), k = sg(t, t0, t0 + 0.8); ras(c, 170, 150, { s: 0.9 }); fig(c, WOMAN, lerp(60, 150, k), 150, { s: 0.85, f: k > 0 && k < 1 ? walk(t) : -1, arm: k >= 1 ? 'point' : null }); R(c, lerp(60, 150, k) - 5, 106, 10, 5, '#0c0c0c'); if (k >= 1 && t < t0 + 1.1) flashScreen(c, 0.5); plate(c, 40, 48, '1914年6月29日 午後3時', '#f8e8b0'); if (t > at(S, 'L15', 3) - 0.3) plate(c, 40, 72, '短剣で、腹を刺される', '#f86868'); return { z: 1.06, fx: 160, fy: 108 }; }
    if (b === 'L16') { const t1 = at(S, 'L16', 2); if (t < t1 - 0.3) { village(c, t, { summer: true }); ras(c, 180, 150, { s: 0.9, arm: 'up' }); R(c, 192, 90, 3, 40, '#6c4c2c'); fig(c, WOMAN, 110, 150, { s: 0.85, flip: false }); plate(c, 40, 48, '棒で、反撃', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 108 }; } R(c, 0, 0, W, H, '#d8dce0'); R(c, 0, 130, W, H - 130, '#a8acb4'); R(c, 120, 112, 110, 22, '#f0f0f0'); R(c, 116, 104, 8, 34, '#8c8c94'); R(c, 124, 104, 30, 10, '#d8b494'); R(c, 124, 100, 18, 5, '#24180c'); for (let i = 0; i < 3; i++) fig(c, DOC, 170 + i * 26, 150, { s: 0.85, flip: true }); plate(c, 40, 48, '皇帝が送った医師団', '#f8e8b0'); if (t > at(S, 'L16', 4) - 0.3) plate(c, 40, 72, '7週間後に退院', '#c8d8f0'); return { z: 1.04, fx: 170, fy: 108 }; }
    village(c, t, { summer: true, time: 'dusk' }); dim(c, 0.3); fig(c, WOMAN, 120, 150, { s: 0.85, sil: '#140c0c', k: 'w' }); fig(c, DEP(1), 200, 150, { s: 0.9, flip: true, sil: '#140c0c', k: 'w' }); plate(c, 40, 48, '女は、トルファノフの信者', '#f8e8b0'); if (t > at(S, 'L17', 1) - 0.3) plate(c, 40, 72, '公然と批判する勢力は、消えた', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RE: the turning point — a month later, war; Rasputin against it, the telegrams from Tyumen; "the monarchy will collapse"; 1914-07-31 mobilization (moves: the telegram typing, the marching column) ---- */
const RE = {
  name: '開戦前夜', ch: '戦争に反対', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'RA2', 'L20']);
    if (b === 'L18') { R(c, 0, 0, W, H, '#3c3428'); R(c, 30, 30, 260, 110, '#c8b88c'); PF(c, [60, 60, 150, 50, 170, 90, 120, 120, 70, 110], '#8c9c6c'); PF(c, [170, 50, 270, 46, 280, 110, 200, 124, 170, 90], '#a8946c'); L(c, 170, 50, 170, 124, '#5c2c24'); TX(c, 'ドイツ', 80, 80, '#2c2418', 12, null); TX(c, 'ロシア', 210, 80, '#2c2418', 12, null); const k = sg(t, at(S, 'L18', 1), at(S, 'L18', 1) + 2); for (let i = 0; i < 5; i++) PF(c, [176 - k * 20, 64 + i * 12, 186 - k * 20, 60 + i * 12, 186 - k * 20, 68 + i * 12], '#c81818'); plate(c, 40, 48, 'ここから、事態が変わる', '#f8e8b0'); if (t > at(S, 'L18', 2) - 0.3) plate(c, 40, 72, 'ドイツとの戦争へ', '#f86868'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L19') { R(c, 0, 0, W, H, '#2c241c'); R(c, 0, 130, W, H - 130, '#1c140c'); R(c, 40, 100, 120, 8, '#6c4c2c'); ras(c, 90, 150, { s: 0.9 }); telegram(c, 150, 66, '戦争を、避けて', sg(t, at(S, 'L19', 2), at(S, 'L19', 2) + 2)); telegram(c, 156, 112, '戦争に、反対', sg(t, at(S, 'L19', 3), at(S, 'L19', 3) + 2)); plate(c, 40, 48, '戦争に強く反対', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'RA2') { RAC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    sky(c, 'grey'); R(c, 0, 120, W, H - 120, '#8c8474'); for (let i = 0; i < 12; i++) fig(c, SOLD, fr(t * 0.08 + i / 12) * 360 - 20, 150 + (i % 2) * 6, { s: 0.65, f: walk(t + i * 0.2) }); plate(c, 40, 48, '1914年7月31日', '#f8e8b0'); plate(c, 40, 72, '総動員令　第一次世界大戦', '#f86868'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RF: the war drags on — the trenches, 1.5 million dead; bread lines; the empress blamed; 1915-08-23 the Tsar leaves for the front, Alexandra and Rasputin at home; ministers changing; the spy rumour vs the pacifist (moves: shells, the chairs) ---- */
const RF = {
  name: '戦争の長期化', ch: '皇后と相談役', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23', 'L24', 'L25']);
    if (b === 'L21') { trench(c, t); for (let i = 0; i < 5; i++) fig(c, SOLD, 40 + i * 60, 112, { s: 0.55, sil: '#2c2820', k: 'tr' }); plate(c, 40, 48, '「クリスマスまでには終わる」', '#f8e8b0'); bigNum(c, t, at(S, 'L21', 2), 40, 72, 150, 0, '万人を超える戦死', '#f86868'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L22') { sky(c, 'grey'); R(c, 0, 120, W, H - 120, '#c8ccd4'); R(c, 220, 70, 90, 60, '#6c5c4c'); R(c, 230, 90, 30, 40, '#2c241c'); R(c, 266, 80, 34, 20, '#e8dcb8'); TX(c, 'パン', 272, 84, '#2c2018', 12, null); for (let i = 0; i < 9; i++) fig(c, PEA(i), 30 + i * 22, 156, { s: 0.6 }); plate(c, 40, 48, '食べ物が足りない', '#f8e8b0'); if (t > at(S, 'L22', 2) - 0.3) plate(c, 40, 72, 'ドイツ出身の皇后への非難', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L23') { palace(c, t); const k = sg(t, at(S, 'L23', 0), at(S, 'L23', 0) + 3); tsar(c, lerp(200, 340, k), 150, { s: 0.85, f: k > 0 && k < 1 ? walk(t) : -1 }); fig(c, TSARINA, 150, 150, { s: 0.9 }); if (t > at(S, 'L23', 2) - 0.3) ras(c, 110, 150, { s: 0.9 }); plate(c, 40, 48, '1915年8月23日　皇帝は戦地へ', '#f8e8b0'); if (t > at(S, 'L23', 3) - 0.3) plate(c, 40, 72, '相談役　ラスプーチン', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L24') { palace(c, t, { window: false }); chairRow(c, t, 50, 110, 8, true); plate(c, 40, 48, '2年間で　首相3人', '#f8e8b0'); if (t > at(S, 'L24', 2) - 0.3) plate(c, 40, 72, '内務大臣5人　農業大臣4人', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    const t1 = at(S, 'L25', 2); if (t < t1 - 0.3) { R(c, 0, 0, W, H, '#1c1c24'); fig(c, TSARINA, 140, 150, { s: 0.9, sil: '#0c0c10', k: 's' }); ras(c, 180, 150, { s: 0.9, sil: '#0c0c10', k: 's' }); plate(c, 40, 48, '「ドイツのスパイだ」', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; }
    village(c, t, { time: 'grey' }); ras(c, 160, 150, { s: 1 }); stamp(c, t, t1, 236, 132, '平和主義者', 110, '#3c6cc8'); plate(c, 40, 48, '全ての戦争に反対', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RG: 1916-11, the Duma — Milyukov "folly or treason?"; the hall shouting; Purishkevich "while Rasputin lives"; Yusupov and Grand Duke Dmitri plot (moves: the arms rising, the candle) ---- */
const RG = {
  name: '国会', ch: '愚考か、裏切りか', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'MI1', 'L27', 'PU1', 'L28']);
    if (b === 'L26') { duma(c, t); fig(c, DEP(0), 160, 112, { s: 0.75, arm: 'point' }); crowd(c, t, 20, 160, 8, { dep: 1, s: 0.6, dx: 38, flip: true }); plate(c, 40, 48, '1916年11月　国会', '#f8e8b0'); plate(c, 40, 72, 'ミリュコーフ議員', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'MI1') { GNC(c, t, 0); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L27') { duma(c, t); crowd(c, t, 20, 160, 8, { dep: 1, s: 0.6, dx: 38, flip: true, arm: Math.floor(t * 3) % 2 ? 'up' : 'point' }); const ws = ['愚考だ！', '裏切りだ！', '両方だ！']; for (let i = 0; i < 3; i++) if (t > at(S, 'L27', 0) + i * 0.6) plate(c, 40 + i * 70, 48 + (i % 2) * 24, ws[i], '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'PU1') { GNC(c, t, 1); return { z: 1, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#140c0c'); const fl = 0.8 + 0.2 * Math.sin(t * 9); E(c, 160, 96, 3, 5 * fl, '#f8d880'); R(c, 158, 100, 4, 12, '#e8e0c8'); E(c, 160, 104, 70, 46, '#241410'); E(c, 160, 96, 3, 5 * fl, '#f8d880'); R(c, 158, 100, 4, 12, '#e8e0c8'); fig(c, YUSU, 110, 150, { s: 0.9 }); fig(c, DMIT, 210, 150, { s: 0.9, flip: true }); fig(c, PURI, 250, 150, { s: 0.85, flip: true }); plate(c, 40, 48, 'フェリックス・ユスポフ', '#f8e8b0'); if (t > at(S, 'L28', 3) - 0.3) plate(c, 40, 72, '暗殺の計画', '#f86868'); return { z: 1.06, fx: 160, fy: 104 };
  }
};

/* ---- RH: the last days — "I will die before the year is out"; the savings to the daughter; 12-16, the minister's warning; Yusupov comes for him (moves: the clock, the car's lights) ---- */
const RH = {
  name: '最後の夜', ch: '暗殺前夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31']);
    const room = () => { R(c, 0, 0, W, H, '#2c2420'); R(c, 0, 132, W, H - 132, '#1c1410'); R(c, 220, 40, 50, 70, '#0c1020'); for (let i = 0; i < 20; i++) P(c, 222 + (i * 13) % 46, 44 + (i * 7) % 64, '#e8ecf0'); R(c, 244, 40, 2, 70, '#5c4434'); R(c, 220, 74, 50, 2, '#5c4434'); icon(c, 60, 50, 1); E(c, 67, 78, 2, 3, '#f8c858'); };
    if (b === 'L29') { room(); ras(c, 150, 150, { s: 0.95, expr: 'sad' }); if (t > at(S, 'L29', 0) - 0.3) plate(c, 40, 48, '「年内に、自分は死ぬ」', '#f86868'); if (t > at(S, 'L29', 3) - 0.3) plate(c, 40, 72, '預金を娘の口座へ', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 104 }; }
    if (b === 'L30') { room(); ras(c, 120, 150, { s: 0.95 }); fig(c, DEP(2), 190, 150, { s: 0.95, flip: true, arm: 'point' }); plate(c, 40, 48, '12月16日の夜', '#f8e8b0'); if (t > at(S, 'L30', 3) - 0.3) plate(c, 40, 72, '「今夜は、外出を控えるように」', '#f86868'); return { z: 1.06, fx: 160, fy: 104 }; }
    courtyard(c, t); car(c, 150, 154, 1, { lights: true }); fig(c, YUSU, 230, 150, { s: 0.9, flip: true }); plate(c, 40, 48, 'ユスポフが、迎えに来る', '#f8e8b0'); if (t > at(S, 'L31', 2) - 0.3) plate(c, 40, 72, '「妻に引き合わせる」', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RI: the night of 12-17 — the sound-proofed cellar, the friends upstairs; the cakes and tea; the wine, hours; the revolver, two shots from behind (shadow & flash); he rises; the courtyard, Purishkevich's four shots; the forehead (a flash, black); the carpet, the car, the hole in the ice. No wounds are drawn ---- */
const RI = {
  name: '地下の部屋', ch: '暗殺', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34', 'L35', 'L36', 'L37']);
    if (b === 'L32') { cellar(c, t); plate(c, 40, 48, '午前1時　地下の部屋', '#f8e8b0'); if (t > at(S, 'L32', 2) - 0.3) plate(c, 40, 72, '音が、外にもれない', '#c8d8f0'); return { z: 1.06 + 0.03 * sg(t, at(S, 'L32', 0), at(S, 'L32', 0) + 8), fx: 160, fy: 110 }; }
    if (b === 'L33') { const k = sg(t, at(S, 'L33', 2), at(S, 'L33', 2) + 3); cellar(c, t, { cakes: 5 - Math.floor(5 * k) }); ras(c, 110, 150, { s: 0.9 }); fig(c, YUSU, 236, 150, { s: 0.9, flip: true }); plate(c, 40, 48, 'ユスポフの回顧録', '#f8e8b0'); if (t > at(S, 'L33', 1) - 0.3) plate(c, 40, 72, '青酸カリの菓子と紅茶', '#f86868'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L34') { const ts = at(S, 'L34', 3); if (t < ts - 0.3) { cellar(c, t, { cakes: 0 }); ras(c, 110, 150, { s: 0.9 }); const k = sg(t, at(S, 'L34', 2) - 0.6, at(S, 'L34', 2)); fig(c, YUSU, lerp(236, 170, k), 150, { s: 0.9, flip: true, f: k > 0 && k < 1 ? walk(t) : -1 }); if (k >= 1) revolver(c, 158, 118, 1, true); plate(c, 40, 48, '甘いワイン、何時間も', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; } cellar(c, t, { cakes: 0 }); dim(c, 0.55); const fall = sg(t, ts + 0.5, ts + 1.4); if (fall < 1) ras(c, 110, 150, { s: 0.9, sil: '#0c0606', k: 'i' }); else R(c, 76, 146, 60, 6, '#0c0606'); fig(c, YUSU, 170, 150, { s: 0.9, flip: true, sil: '#0c0606', k: 'i', arm: 'point' }); for (let i = 0; i < 2; i++) { const tf = ts + i * 0.35; if (t > tf && t < tf + 0.12) { muzzleFlash(c, 150, 116, -1, 1); flashScreen(c, 0.35); } } if (t > ts + 1.6) plate(c, 40, 48, '背後から、2発', '#f86868'); return { z: 1.08, fx: 140, fy: 116 }; }
    if (b === 'L35') { const t1 = at(S, 'L35', 1); if (t < at(S, 'L35', 3) - 0.3) { cellar(c, t, { cakes: 0 }); dim(c, 0.45); const k = sg(t, at(S, 'L35', 0), at(S, 'L35', 0) + 1.2); if (k < 1) R(c, 76, 146, 60, 6, '#0c0606'); else ras(c, 110, 150, { s: 0.9 }); if (t > t1 - 0.3) { RAG(c, t); } if (t > at(S, 'L35', 0)) plate(c, 40, 48, '死んだはずの男が', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; } courtyard(c, t); fig(c, YUSU, lerp(160, 320, sg(t, at(S, 'L35', 3), at(S, 'L35', 3) + 2)), 150, { s: 0.9, f: walk(t) }); plate(c, 40, 48, 'ユスポフは、中庭へ逃げた', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L36') { courtyard(c, t); dim(c, 0.3); const ts = at(S, 'L36', 0) + 0.8, down = sg(t, at(S, 'L36', 2), at(S, 'L36', 2) + 0.8), up = sg(t, at(S, 'L36', 3), at(S, 'L36', 3) + 1); if (down < 1 || up > 0.5) ras(c, 110, 150, { s: 0.9, sil: '#0c0a10', k: 'c' }); else R(c, 76, 146, 60, 6, '#0c0a10'); fig(c, PURI, 230, 150, { s: 0.9, flip: true, arm: 'point', sil: '#0c0a10', k: 'c' }); for (let i = 0; i < 4; i++) { const tf = ts + i * 0.4; if (t > tf && t < tf + 0.12) { muzzleFlash(c, 212, 116, -1, 1); flashScreen(c, 0.3); } } const tl = at(S, 'L36', 4); if (t > tl && t < tl + 0.15) flashScreen(c, 0.7); if (t > tl + 0.15) dim(c, Math.min(0.8, (t - tl) * 0.8)); plate(c, 40, 48, '4発のうち、1発', '#f86868'); if (t > at(S, 'L36', 3) - 0.3) plate(c, 40, 72, 'それでも、起き上がる', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 108 }; }
    const t1 = at(S, 'L37', 1); if (t < t1 - 0.3) { courtyard(c, t); carpetRoll(c, 120, 150, 1); car(c, 190, 156, 1); plate(c, 40, 48, 'じゅうたんで巻かれ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 108 }; } neva(c, t, { hole: [160, 140] }); const k = sg(t, at(S, 'L37', 2) - 0.2, at(S, 'L37', 2) + 0.9); if (k < 1) carpetRoll(c, 160, lerp(56, 136, k * k), 0.6); for (let i = 0; i < 3; i++) fig(c, DEP(i), 120 + i * 30, 62, { s: 0.5, sil: '#0c0c14', k: 'b' }); plate(c, 40, 48, '凍りついたネヴァ川', '#c8d8f0'); if (k >= 1) plate(c, 40, 72, '氷に開けた穴へ', '#f86868'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RJ: the morning — police find blood in the snow; "it was a dog's blood"; the blood was human; the galosh under the bridge; 12-19, the body found 140 m away (shown only as a covered shape far off); the autopsy; the legend vs the record (moves: footprints, the stamps) ---- */
const RJ = {
  name: '雪の上の跡', ch: '遺体の発見', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'YU1', 'L39', 'L40', 'L41', 'L42']);
    if (b === 'L38') { courtyard(c, t); bloodSpots(c, 160, 150, 6); fig(c, POL, 120, 150, { s: 0.9, arm: 'point' }); fig(c, POL, 210, 150, { s: 0.9, flip: true }); plate(c, 40, 48, '雪の上の血の跡', '#f86868'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'YU1') { YUC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L39') { const t1 = at(S, 'L39', 1); if (t < t1 - 0.3) { R(c, 0, 0, W, H, '#e8e8f0'); E(c, 160, 110, 50, 30, '#f8f8f8'); E(c, 160, 110, 6, 6, '#8c1c1c'); for (let i = 0; i < 4; i++) R(c, 90 + i * 40, 160, 20, 30, '#c8ccd8'); stamp(c, t, at(S, 'L39', 0) + 1.2, 160, 64, '人間の血', 96); return { z: 1.04, fx: 160, fy: 104 }; } neva(c, t, { time: 'grey', snow: 15 }); galosh(c, 150, 128, 1.4); fig(c, LADY, 220, 150, { s: 0.8, flip: true, expr: 'sad' }); fig(c, Object.assign({}, LADY, { id: 'l9', coat: '#3c3c4c' }), 244, 150, { s: 0.75, flip: true, expr: 'sad' }); plate(c, 40, 48, '橋の下に、雨靴', '#f8e8b0'); if (t > at(S, 'L39', 2) - 0.3) plate(c, 40, 72, '娘たちが、父の物と確認', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L40') { neva(c, t, { time: 'grey', snow: 15, bridge: true }); R(c, 0, 150, W, 20, '#d8dce4'); R(c, 250, 140, 30, 8, '#5c5c64'); for (let i = 0; i < 3; i++) fig(c, POL, 200 + i * 22, 156, { s: 0.6 }); plate(c, 40, 48, '12月19日の朝', '#f8e8b0'); plate(c, 40, 72, '橋から140メートルの岸辺', '#c8d8f0'); if (t > at(S, 'L40', 2) - 0.3) stamp(c, t, at(S, 'L40', 2), 120, 128, '頭部への銃撃', 120); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L41') { R(c, 0, 0, W, H, '#0c0c14'); neva(c, t, { snow: 30 }); dim(c, 0.4); const k = sg(t, at(S, 'L41', 0), at(S, 'L41', 0) + 4); ras(c, lerp(100, 180, k), 160, { s: 0.8, sil: '#1c2430', k: 'g', f: walk(t * 0.5) }); plate(c, 40, 48, '語られてきた話', '#c8d8f0'); if (t > at(S, 'L41', 4) - 0.3) plate(c, 40, 72, '検死の結果は、違った', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#2c2c34'); R(c, 60, 34, 200, 130, '#e8e4d8'); R(c, 60, 34, 200, 14, '#8c8c94'); TX(c, '検死', 70, 34, '#f0f0f0', 12, null); for (let i = 0; i < 9; i++) R(c, 72, 60 + i * 10, 176 - (i % 3) * 30, 2, '#8c8c8c'); stamp(c, t, at(S, 'L42', 0) + 0.6, 130, 70, '肺に水なし', 110); stamp(c, t, at(S, 'L42', 1) + 0.4, 196, 102, 'アルコールのみ', 120, '#3c3c8c'); stamp(c, t, at(S, 'L42', 2), 150, 136, '毒は検出されず', 130); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- RK: the doubts — the killers' memoirs; Yusupov changed his story; the back of the head that was not; the forehead nobody mentions; the British officer, Oxford friend; the exile without trial (moves: the books, the question marks) ---- */
const RK = {
  name: '食い違う証言', ch: '残された謎', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45', 'L46', 'L47']);
    if (b === 'L43') { R(c, 0, 0, W, H, '#2c2420'); R(c, 0, 130, W, H - 130, '#1c1410'); book(c, 80, 92, '回顧録', '#5c2c24'); book(c, 144, 96, '証言', '#2c3c5c'); book(c, 208, 90, '回顧録', '#3c4c2c'); plate(c, 40, 48, '暗殺した側の言葉だけ', '#f8e8b0'); if (t > at(S, 'L43', 2) - 0.3) plate(c, 40, 72, '何度も変わった証言', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L44') { R(c, 0, 0, W, H, '#1c1c24'); E(c, 160, 100, 26, 30, '#3c3c48'); R(c, 150, 126, 20, 30, '#3c3c48'); const k = t > at(S, 'L44', 3) - 0.3; if (!k) plate(c, 40, 48, '「後頭部を撃った」', '#f8e8b0'); else { plate(c, 40, 48, '検死：後頭部に跡なし', '#f86868'); stamp(c, t, at(S, 'L44', 3), 220, 120, '食い違い', 96); } return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L45') { R(c, 0, 0, W, H, '#1c1c24'); revolver(c, 130, 100, 3); bigQ(c, 220, 70, t); plate(c, 40, 48, '額の一発は、誰が？', '#f86868'); if (t > at(S, 'L45', 3) - 0.3) plate(c, 40, 72, '拳銃の口径も、不明', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L46') { courtyard(c, t); dim(c, 0.4); fig(c, Object.assign({}, YUSU, { id: 'br', coat: '#3c3428', hat: 'fedora', hatCol: '#2c241c' }), 200, 150, { s: 0.9, flip: true, sil: '#0c0a10', k: 'br' }); fig(c, YUSU, 130, 150, { s: 0.9 }); plate(c, 40, 48, 'イギリスの情報部員', '#f8e8b0'); if (t > at(S, 'L46', 3) - 0.3) plate(c, 40, 72, 'オックスフォード時代の友人', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    sky(c, 'grey'); R(c, 0, 120, W, H - 120, '#d0d4dc'); fig(c, YUSU, lerp(140, 20, sg(t, at(S, 'L47', 1), at(S, 'L47', 1) + 3)), 150, { s: 0.85, flip: true, f: walk(t) }); fig(c, DMIT, lerp(180, 310, sg(t, at(S, 'L47', 2), at(S, 'L47', 2) + 3)), 150, { s: 0.85, f: walk(t) }); plate(c, 40, 48, '領地へ　ペルシャの前線へ', '#f8e8b0'); if (t > at(S, 'L47', 3) - 0.3) plate(c, 40, 72, '起訴は、されない', '#f86868'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RL: two months later — 1917-02 revolution, the red flags; 03-02 abdication, the crown falls; the telegram's words come back; pardons; the coffin dug up and burned on the road (a fire far off) (moves: flags, the crown, the flames) ---- */
const RL = {
  name: '帝国の崩壊', ch: '帝政の崩壊', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + (SHORT ? 0.4 : 1.0); },
  draw(c, t, S) {
    const b = beat(S, t, ['L48', 'L49', 'L50']);
    if (b === 'L48') { const t1 = at(S, 'L48', 3); if (t < t1 - 0.3) { revolution(c, t); crowd(c, t, 10, 156, 14, { s: 0.6, dx: 22, walk: 1, arm: 'up' }); plate(c, 40, 48, '1917年2月　革命', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; } palace(c, t); dim(c, 0.4); const k = sg(t, t1, t1 + 1.6); crown(c, 160, lerp(80, 140, k * k), 1.4, k * 1.2); plate(c, 40, 48, '3月2日　皇帝が退位', '#f8e8b0'); if (t > at(S, 'L48', 4) - 0.3) plate(c, 40, 72, 'ロマノフ朝、崩壊', '#f86868'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L49') { R(c, 0, 0, W, H, '#1c140c'); telegram(c, 85, 70, '君主制は崩壊する', 1); glow(c, 160, 92, 90, 40, '#f8e8a0', 0.15); plate(c, 40, 48, '電報の言葉', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L49', 0), at(S, 'L49', 0) + 6), fx: 160, fy: 92 }; }
    const t1 = at(S, 'L50', 2); if (t < t1 - 0.3) { R(c, 0, 0, W, H, '#3c3428'); R(c, 50, 70, 220, 70, '#e8e4d8'); TX(c, '恩赦', 140, 90, '#c81818', 16, null); stamp(c, t, at(S, 'L50', 1), 200, 120, '捜査中止', 96); plate(c, 40, 48, '新しい政府', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; } sky(c, 'night'); R(c, 0, 128, W, H - 128, '#3c3c44'); R(c, 0, 140, W, 10, '#5c5c64'); truck(c, 60, 150, 1.2); fire(c, t, 200, 148, 1.4); glow(c, 200, 130, 40, 30, '#f8a040', 0.25); snowfall(c, t, 30, 11, 4, 10); plate(c, 40, 48, '運ぶ途中、路上で焼かれた', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 };
  }
};

/* ---- RM: ending — today, revered by some, rejected by the Patriarch; the peasant who prayed for the heir and opposed the war; the frozen Neva at dawn (moves: snow, the light) ---- */
const RM = {
  name: '凍った川', ch: 'エピローグ', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L51', 'L52']);
    if (b === 'L51') { R(c, 0, 0, W, H, '#2c2420'); icon(c, 222, 40, 2); for (let i = 0; i < 5; i++) { const x = 110 + i * 25; R(c, x, 130, 3, 12, '#ece4d0'); E(c, x + 1, 126, 1.5, 3 + Math.sin(t * 8 + i), '#f8d880'); } plate(c, 40, 48, '正しい人と敬う人々', '#f8e8b0'); if (t > at(S, 'L51', 1) - 0.3) plate(c, 40, 72, '聖人にする動きは、否定', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    neva(c, t, { time: 'dusk', snow: 50 }); ras(c, 160, 62, { s: 0.5, sil: '#1c1c2c', k: 'end' }); return { z: 1.04 + 0.04 * sg(t, at(S, 'L52', 0), S.dur), fx: 160, fy: 90 };
  }
};

/* ---- short scenes ---- */
const SS1 = {
  name: 'ショート冒頭', ch: '', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) { cellar(c, t, { cakes: 5 - Math.floor(5 * sg(t, 0.8, 3)) }); ras(c, 116, 150, { s: 0.9, sil: '#0c0606', k: 'z' }); return { z: 1.1, fx: 150, fy: 112 }; }
};
const SS2 = {
  name: 'ショート最後', ch: '', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.2; },
  draw(c, t, S) { courtyard(c, t); car(c, lerp(-80, 120, sg(t, 0.3, 4)), 150, 1, { lights: true }); return { z: 1.04 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 104 }; }
};
// short mid-hook: two shots in the dark cellar, then the eyes open
const SST = {
  name: 'ショート中盤', ch: '', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) { const t1 = at(S, 'T2', 1); if (t < t1 - 0.2) { cellar(c, t, { cakes: 0 }); dim(c, 0.55); ras(c, 110, 150, { s: 0.9, sil: '#0c0606', k: 'i' }); fig(c, YUSU, 170, 150, { s: 0.9, flip: true, sil: '#0c0606', k: 'i', arm: 'point' }); for (let i = 0; i < 2; i++) { const tf = 0.5 + i * 0.35; if (t > tf && t < tf + 0.12) { muzzleFlash(c, 150, 116, -1, 1); flashScreen(c, 0.35); } } return { z: 1.08, fx: 140, fy: 116 }; } RAG(c, t); return { z: 1, fx: 160, fy: 104 }; }
};
