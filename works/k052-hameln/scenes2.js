/* ================= 記録 #052 ハーメルンの笛吹き男: scenes ================= */
// The children are never drawn as figures: small lights, open doors, the stained glass and its plain white panes stand in for them.
const DATE = (c, t, t0, y, sub = '', dur = 5) => yearFlash(c, t, t0, y, 216, 10, sub, dur);
const PPC = (o = {}) => (c, t) => closeFace(c, t, piperFace(Object.assign({ blink: blinkOf(t, 2.9) }, o)), { spk: 'piper' });

/* ---- HZ: cold open — 26 June 1284, 130 children gone; the piper; written down by many, the Grimms among them; a tale, or something that happened? ---- */
const HZ = {
  name: '消えた子どもたち', ch: '1284年', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { church(c, t, {}); plate(c, 40, 44, 'ただの、おとぎ話か', '#f8e8b0'); if (after(S, t, 'C3', 1)) plate(c, 40, 68, '本当に、起きたのか', '#f8c8a0'); return { z: 1.03 + 0.04 * sg(t, S.t3, S.dur), fx: 160, fy: 90 }; }
    if (t > S.t2) { study(c, t, {}); book(c, 236, 118, 1.2, {}); plate(c, 40, 44, 'グリム兄弟も、書き残した', '#f8e8b0'); if (after(S, t, 'C2', 2)) plate(c, 40, 68, '今も、世界じゅうで', '#f8c8a0'); return { z: 1.04, fx: 220, fy: 110 }; }
    if (t > S.t1) { hills(c, t, { night: true, cave: false }); actor(c, PIPER, 150, 158, t, 'walk', { arm: 'flute', spd: 0.5 }); notes(c, t, 164, 110, 5, { col: '#f8e8b0' }); lights(c, t, 8, 120, 150, -12, {}); plate(c, 40, 44, '色とりどりの服の、笛吹き男', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 120 }; }
    town(c, t, { night: true }); lights(c, t, 12, 60, 152, 18, { a: 1 - sg(t, 1.5, S.t1) * 0.7 }); DATE(c, t, 0.3, '1284', '6月26日', 3.4); if (after(S, t, 'C0', 2)) plate(c, 40, 92, 'ドイツの町、ハーメルン', '#f8e8b0'); if (after(S, t, 'C0', 3)) plate(c, 40, 116, '130人の子どもが、いなくなった', '#f8c8c8');
    return { z: 1.02 + 0.03 * sg(t, 0, S.t1), fx: 160, fy: 110 };
  }
};

/* ---- HA: 1284, rats everywhere; the mayor's offer of 100 gold coins ---- */
const HA = {
  name: 'ネズミの町', ch: '物語', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { town(c, t, { well: true }); actor(c, MAYOR, 150, 158, t, 'talk', { arm: 'up' }); folk(c, t, 160, 2, 220, 40, { flip: true }); coins(c, 100, 150, 100, t); plate(c, 40, 44, '退治した者には', '#f8e8b0'); if (after(S, t, 'L3', 1)) plate(c, 40, 68, '金貨100枚', '#f8e060'); return { z: 1.04, fx: 150, fy: 120 }; }
    if (b === 'L2') { town(c, t, {}); rats(c, t, 18, -20, 340, 150, { run: true }); folk(c, t, 160, 3, 60, 100, { expr: 'shock' }); DATE(c, t, at(S, 'L2', 0), '1284', ''); plate(c, 40, 92, 'ネズミが、大繁殖', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L2', 0), lastSe(S)), fx: 160, fy: 120 }; }
    scriptorium(c, t, {}); book(c, 160, 120, 1.3, {}); plate(c, 40, 44, 'まずは、物語から', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- HB: the piper comes; the rats gather to his tune; he leads them into the Weser ---- */
const HB = {
  name: '笛吹き男', ch: 'ネズミ退治', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6']);
    if (b === 'L6') { river(c, t, {}); const k = sg(t, at(S, 'L6', 0), at(S, 'L6', 3)); actor(c, PIPER, lerp(90, 60, k), 158, t, 'walk', { arm: 'flute', flip: true }); notes(c, t, 40, 118, 4, { dx: -20 }); for (let i = 0; i < 12; i++) { const x = 100 + i * 16 - k * 60; if (x > 96 && x < 300) rat(c, x, 160 - i * 0.8, t, i); } plate(c, 40, 44, 'ヴェーザー川へ', '#f8e8b0'); if (after(S, t, 'L6', 2)) plate(c, 40, 68, '一匹残らず', '#f8c8a0'); return { z: 1.04, fx: 140, fy: 140 }; }
    if (b === 'L5') { town(c, t, {}); actor(c, PIPER, 160, 158, t, 'idle', { arm: 'flute' }); notes(c, t, 172, 112, 6, {}); const k = sg(t, at(S, 'L5', 0), at(S, 'L5', 2) + 1); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = lerp(150, 34, k) + hash(i) * 10; rat(c, 160 + Math.cos(a) * r, 164 + Math.sin(a) * r * 0.12, t, i); } plate(c, 40, 44, '広場で、笛を吹くと', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 130 }; }
    town(c, t, {}); actor(c, PIPER, lerp(300, 200, sg(t, at(S, 'L4', 0), at(S, 'L4', 2))), 158, t, at(S, 'L4', 2) > t ? 'walk' : 'talk', { flip: true }); still(c, MAYOR, 120, 158, { expr: 'shock' }); plate(c, 40, 44, '派手な衣装の男', '#f8e8b0'); if (after(S, t, 'L4', 3)) plate(c, 40, 68, 'ネズミを、退治しよう', '#f8c8a0');
    return { z: 1.04, fx: 180, fy: 120 };
  }
};

/* ---- HC: the town breaks its promise; the piper leaves; the night of 26 June he returns ---- */
const HC = {
  name: '破られた約束', ch: '約束', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9']);
    if (b === 'L9') { town(c, t, { night: true }); actor(c, PIPER, 250, 158, t, 'idle', {}); DATE(c, t, at(S, 'L9', 0), '1284', '6月26日'); if (after(S, t, 'L9', 1)) plate(c, 40, 92, '深夜の広場', '#f8e8b0'); if (after(S, t, 'L9', 2)) plate(c, 40, 116, 'ふたたび、現れた', '#f8c8c8'); return { z: 1.05 + 0.03 * sg(t, at(S, 'L9', 0), lastSe(S)), fx: 160, fy: 120 }; }
    if (b === 'L8') { hills(c, t, { dusk: true, cave: false }); actor(c, PIPER, lerp(160, 330, sg(t, at(S, 'L8', 0), at(S, 'L8', 0) + 4)), 158, t, 'walk', { expr: 'angry' }); plate(c, 40, 44, 'いったん、姿を消す', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 120 }; }
    town(c, t, { well: true }); still(c, MAYOR, 120, 158, { arm: 'wave' }); actor(c, PIPER, 200, 158, t, 'talk', { expr: 'angry', flip: true }); coins(c, 120, 192, 100, t); plate(c, 40, 44, '約束を、破った', '#f8c8c8'); if (after(S, t, 'L7', 2)) plate(c, 40, 68, '報酬は、払わない', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HD: the tune; doors open; 130 follow him out of town into the cave on the hillside; the cave sealed; one or two left behind ---- */
const HD = {
  name: '洞穴へ', ch: '130人', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13']);
    if (b === 'L13') { hills(c, t, { night: true, sealed: true }); lights(c, t, 1, 120, 150, 0, {}); if (after(S, t, 'L13', 2)) lights(c, t, 1, 96, 154, 0, {}); plate(c, 40, 44, '残されたのは', '#f8e8b0'); if (after(S, t, 'L13', 3)) plate(c, 40, 68, 'ひとり、あるいは、ふたり', '#f8c8a0'); return { z: 1.04, fx: 150, fy: 130 }; }
    if (b === 'L12') { const k = sg(t, at(S, 'L12', 0), at(S, 'L12', 1)); hills(c, t, { night: true, sealed: k > 0.5 }); if (k < 0.5) lights(c, t, 6, 180, 150, 5, { a: 1 - k * 2 }); plate(c, 40, 44, '岩で、ふさがれ', '#f8e8b0'); if (after(S, t, 'L12', 2)) plate(c, 40, 68, '二度と、戻らなかった', '#f8c8c8'); return { z: 1.05, fx: 210, fy: 130 }; }
    if (b === 'L11') { hills(c, t, { night: true }); const k = sg(t, at(S, 'L11', 0), lastSe(S)); const px = lerp(60, 196, k); actor(c, PIPER, px, 158 - k * 14, t, 'walk', { arm: 'flute' }); notes(c, t, px + 12, 110, 4, {}); lights(c, t, 14, px - 14, 152 - k * 10, -9, {}); counterBig(c, t, at(S, 'L11', 0), 40, 44, 130, '人', '#f8e060', 1.0); return { z: 1.03, fx: 150, fy: 130 }; }
    town(c, t, { night: true, lit: true }); actor(c, PIPER, 160, 158, t, 'idle', { arm: 'flute' }); notes(c, t, 172, 112, 6, {}); lights(c, t, Math.min(12, Math.floor(sg(t, at(S, 'L10', 1), at(S, 'L10', 3)) * 12)), 40, 148, 20, {}); plate(c, 40, 44, '家々から、広場へ', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HE: where did the story come from? The window in the Marktkirche, about 1300 ---- */
const HE = {
  name: 'ステンドグラス', ch: '最古の記録', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17']);
    if (b === 'L17') { church(c, t, { gx: 240 }); cartouche(c, 40, 60, 120, ['説明の文が、', '添えられていた'], {}); return { z: 1.03, fx: 200, fy: 100 }; }
    if (b === 'L16') { church(c, t, {}); plate(c, 40, 44, '色あざやかな、笛吹き男', '#f8e8b0'); if (after(S, t, 'L16', 1)) plate(c, 40, 68, '白い服の、子どもたち', '#f8f4ec'); return { z: 1.18, fx: 150, fy: 120 }; }
    if (b === 'L15') { church(c, t, {}); DATE(c, t, at(S, 'L15', 0), '1300', 'ごろ'); if (after(S, t, 'L15', 2)) plate(c, 40, 92, 'マルクト教会', '#f8e8b0'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L15', 0), lastSe(S)), fx: 160, fy: 100 }; }
    scriptorium(c, t, {}); book(c, 160, 120, 1.3, {}); if (after(S, t, 'L14', 1)) plate(c, 40, 44, 'この話は、どこから', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- HF: the inscription on the window; Koppen, a hill nobody can name ---- */
const HF = {
  name: 'コッペンの丘', ch: '説明の文', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L19', 0)) { hills(c, t, { dusk: true, cave: false }); for (let i = 0; i < 3; i++) TX(c, '？', 80 + i * 90, 70 + (i % 2) * 14 + Math.sin(t * 2 + i) * 2, '#f8e060', 16, null); plate(c, 40, 92, 'コッペン', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 40, 116, 'どの丘かは、わからない', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    church(c, t, { gx: 250 }); const seg = ['1284年 6月26日', '色とりどりの衣装の', '笛吹き男に', '130人が誘い出され', 'コッペンの近くで', 'いなくなった'];
    const l = ln(S, 'L18'), n = l ? Math.min(6, 1 + Math.floor((t - l.t0) / ((l.se - l.t0) / 6))) : 6; cartouche(c, 40, 40, 164, seg.slice(Math.max(0, n - 4), n).map(s => s), {});
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- HG: the window destroyed in 1660 and rebuilt; the town's records begin with this event ---- */
const HG = {
  name: '町の記録', ch: '年代記', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L21', 0)) { scriptorium(c, t, {}); book(c, 160, 120, 1.4, { cap: true }); DATE(c, t, at(S, 'L21', 0), '1284', ''); plate(c, 40, 44, '市の記録は、ここから', '#f8e8b0'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, 'いちばん古い、年代記', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L20', 0), at(S, 'L20', 1)); church(c, t, { empty: after(S, t, 'L20', 1) && !after(S, t, 'L20', 2) }); DATE(c, t, at(S, 'L20', 0), '1660', '');
    if (after(S, t, 'L20', 0) && !after(S, t, 'L20', 2)) { for (let i = 0; i < 14; i++) { const x = 120 + hash(i) * 80, y = 40 + hash(i + 2) * 60 + k * 100 * hash(i + 4); PF(c, [x, y, x + 5, y + 2, x + 2, y + 6], ['#2c4c8c', '#7c2c4c', '#e8c040'][i % 3]); } plate(c, 40, 92, '壊された', '#f8c8c8'); }
    if (after(S, t, 'L20', 2)) plate(c, 40, 92, '文献をもとに、復元', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- HH: Decan Lude's choir book (lost); the Lüneburg manuscript; the Bungelosenstraße, where music stops ---- */
const HH = {
  name: '音楽の止まる通り', ch: '舞楽禁制通り', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24', 'L25']);
    if (b === 'L25') { lane(c, t, {}); const k = sg(t, at(S, 'L25', 0), lastSe(S)); const x0 = lerp(20, 250, k); const inLane = x0 > 90 && x0 < 210; [MUSIC[0], MUSIC[1], BRIDE, GROOM].forEach((st, i) => actor(c, st, x0 - i * 24, 160, t, 'walk', i < 2 ? { arm: 'flute' } : {})); if (!inLane) notes(c, t, x0, 110, 4, {}); plate(c, 40, 44, inLane ? '音楽を、止める' : '結婚式の行列も', inLane ? '#f8c8a0' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L24') { lane(c, t, {}); DATE(c, t, at(S, 'L24', 0), '1427', ''); plate(c, 40, 92, '歌や音楽が、禁じられた', '#f8e8b0'); if (after(S, t, 'L24', 1)) plate(c, 40, 116, 'ブンゲローゼ通り', '#f8c8a0'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L24', 0), at(S, 'L25', 0)), fx: 160, fy: 110 }; }
    if (b === 'L23') { scriptorium(c, t, {}); const k = sg(t, at(S, 'L23', 0), at(S, 'L23', 1)); c.save(); c.globalAlpha = 1 - k; book(c, 120, 120, 1.1, { cover: '#3c2c5c' }); c.restore(); if (after(S, t, 'L23', 2)) book(c, 200, 120, 1.1, {}); DATE(c, t, at(S, 'L23', 2), '1430', '〜1450年ごろ'); plate(c, 40, 116, after(S, t, 'L23', 2) ? 'リューネブルクの写本' : '合唱書は、行方不明', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    scriptorium(c, t, {}); actor(c, MONK, 100, 158, t, 'talk', { arm: 'book' }); if (after(S, t, 'L22', 2)) still(c, GRANNY, 200, 158, { arm: 'hold' }, { flip: true }); DATE(c, t, at(S, 'L22', 0), '1384', 'ごろ'); plate(c, 40, 92, 'デカン・リューデ', '#f8e8b0'); if (after(S, t, 'L22', 3)) plate(c, 40, 116, '詩を書いたのは、祖母', '#f8c8a0');
    return { z: 1.03, fx: 150, fy: 120 };
  }
};

/* ---- HI: the midpoint turn — the old records have no rats; they first appear about 1559 (the Zimmern Chronicle) ---- */
const HI = {
  name: 'ネズミのいない記録', ch: '転換', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28', 'L29']);
    if (b === 'L29') { church(c, t, {}); plate(c, 40, 44, '伝えていたのは、ただ', '#f8e8b0'); if (after(S, t, 'L29', 1)) plate(c, 40, 68, '130人が、いなくなった', '#f8f4ec'); return { z: 1.12, fx: 160, fy: 110 }; }
    if (b === 'L28') { study(c, t, {}); book(c, 230, 116, 1.2, { cover: '#2c4c3c' }); rats(c, t, 5, 190, 270, 150, {}); DATE(c, t, at(S, 'L28', 0), '1559', '〜1565年ごろ'); if (after(S, t, 'L28', 1)) plate(c, 40, 92, 'ツィンメルン年代記', '#f8e8b0'); if (after(S, t, 'L28', 3)) plate(c, 40, 116, '270年以上、あと', '#f8c8a0'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L27') { scriptorium(c, t, {}); book(c, 160, 118, 1.4, {}); const k = sg(t, at(S, 'L27', 0), at(S, 'L27', 1)); c.save(); c.globalAlpha = 1 - k; rat(c, 160, 150, t, 0, 2); c.restore(); plate(c, 40, 44, '古い記録に', '#f8e8b0'); if (after(S, t, 'L27', 1)) plate(c, 40, 68, 'ネズミは、出てこない', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 120 }; }
    bgF(c, '#0c0a10', t); still(c, PIPER, 160, 150, { arm: 'flute' }); dim(c, 0.5); plate(c, 40, 44, 'ひとつ、大事なこと', '#f8e8b0');
    return { z: 1.05 + 0.04 * sg(t, at(S, 'L26', 0), lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- HJ: centuries of study, no clear answer; Wolfgang Wann's 25 kinds of theory ---- */
const HJ = {
  name: '25の説', ch: '説', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L31', 0)) { bgF(c, '#10101c', t); counterBig(c, t, at(S, 'L31', 0), 40, 44, 25, '種類', '#f8e060', 0.8); const W8 = ['舞踏病', '移住', '十字軍', '巡礼', '作り話', '溺死', '山崩れ', '誘拐', '戦死', '疫病']; const l = ln(S, 'L31'); const n = l ? Math.max(0, Math.min(10, Math.floor((t - at(S, 'L31', 1)) / 0.55) + 1)) : 10; for (let i = 0; i < n; i++) { const x = 40 + (i % 5) * 52, y = 92 + Math.floor(i / 5) * 24; if (y < 130) TX(c, W8[i], x, y, i === 1 ? '#f8e060' : '#c8c8d8', 16, null); } return { z: 1.02, fx: 160, fy: 110 }; }
    scriptorium(c, t, {}); for (let i = 0; i < 4; i++) book(c, 80 + i * 56, 124 - (i % 2) * 6, 0.8, { cover: ['#5c2c1c', '#2c3c5c', '#3c4c2c', '#4c2c4c'][i] }); plate(c, 40, 44, '何世紀も、調べられた', '#f8e8b0'); if (after(S, t, 'L30', 2)) plate(c, 40, 68, '今も、はっきりしない', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- HK: the pause before the answer most people accept: the move east; the Lokator with big promises and bright clothes ---- */
const HK = {
  name: '東への移住', ch: '移住の説', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34', 'L35']);
    if (b === 'L35') { town(c, t, {}); actor(c, LOKA, 160, 158, t, 'talk', { arm: 'up' }); plate(c, 40, 44, '弁舌が、たくみ', '#f8e8b0'); if (after(S, t, 'L35', 1)) plate(c, 40, 68, 'あざやかな衣装の者も', '#f8c8a0'); return { z: 1.16, fx: 160, fy: 120 }; }
    if (b === 'L34') { town(c, t, {}); actor(c, LOKA, 130, 158, t, 'talk', { arm: 'point' }); folk(c, t, 160, 3, 190, 36, { flip: true }); plate(c, 40, 44, '植民請負人', '#f8e8b0'); if (after(S, t, 'L34', 1)) plate(c, 40, 68, after(S, t, 'L34', 3) ? '高い収入を、約束' : 'ロカトール', after(S, t, 'L34', 3) ? '#f8c8a0' : '#f8e060'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L33') { mapEast(c, t, { k: sg(t, at(S, 'L33', 0), at(S, 'L33', 3)), labels: false }); plate(c, 40, 44, '東ヨーロッパの植民地へ', '#f8e8b0'); if (after(S, t, 'L33', 3)) plate(c, 40, 68, '自分の意思で', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#0c0c14', t); church(c, t, { gx: 160 }); dim(c, 0.55); plate(c, 40, 44, 'もっとも広く、支持される説', '#f8e8b0');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L32', 0), lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- HL: Jürgen Udolph's surnames; the same names north of Berlin and in Poland; matching place names ---- */
const HL = {
  name: '同じ姓', ch: 'ウドルフ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38']);
    if (b === 'L38') { mapEast(c, t, { k: 1, labels: false }); plate(c, 40, 44, 'ベフェルンゲン', '#f8e8b0'); if (after(S, t, 'L38', 1)) plate(c, 40, 68, 'ベフェリンゲン', '#f8e060'); if (after(S, t, 'L38', 2)) plate(c, 40, 92, 'ベヴェリンゲン', '#f8e060'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L37') { mapEast(c, t, { k: sg(t, at(S, 'L37', 0), at(S, 'L37', 2)) }); if (after(S, t, 'L37', 3)) plate(c, 40, 44, '同じ姓が、たくさん', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    study(c, t, {}); person(c, PROF, 110, 160, { arm: 'hold' }); book(c, 236, 118, 1.1, {}); plate(c, 40, 44, '言語学者', '#f8e8b0'); if (after(S, t, 'L36', 1)) plate(c, 40, 68, 'ユルゲン・ウドルフ', '#f8e060'); if (after(S, t, 'L36', 2)) plate(c, 40, 92, 'ハーメルンの姓を、記録', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* ---- HM: the city's own website once called the move east the most convincing; "children" = the townspeople; two stories merged ---- */
const HM = {
  name: 'ハーメルンの子どもたち', ch: '町の説明', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L39', 'L40', 'L41']);
    if (b === 'L41') { scriptorium(c, t, {}); book(c, 110, 120, 0.9, {}); book(c, 210, 120, 0.9, { cover: '#2c4c3c' }); rats(c, t, 3, 190, 240, 150, {}); const k = sg(t, at(S, 'L41', 1), at(S, 'L41', 3)); if (k > 0) { c.save(); c.globalAlpha = k; book(c, 160, 96, 1.2, { cover: '#5c3c1c', mark: true }); c.restore(); } plate(c, 40, 44, 'ふたつの話が', '#f8e8b0'); if (after(S, t, 'L41', 2)) plate(c, 40, 68, 'ひとつに', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L40') { hills(c, t, { cave: false }); const k = sg(t, at(S, 'L40', 0), lastSe(S)); for (let i = 0; i < 5; i++) actor(c, TOWN[i], lerp(20, 240, k) + i * 20, 158, t, 'walk', {}); plate(c, 40, 44, '幼い子どもではなく', '#f8e8b0'); if (after(S, t, 'L40', 2)) plate(c, 40, 68, '移住を決めた、町の人々', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 120 }; }
    study(c, t, {}); monitor(c, t, 230, 110, {}); plate(c, 40, 44, 'ハーメルン市も', '#f8e8b0'); if (after(S, t, 'L39', 2)) plate(c, 40, 68, 'もっとも説得力がある', '#f8c8a0');
    return { z: 1.03, fx: 180, fy: 110 };
  }
};

/* ---- HN: other theories — the lost battle of 1260; the Latin inscription (a magician); the piper as Death ---- */
const HN = {
  name: 'ほかの説', ch: 'ほかの説', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L42', 'L43', 'L44', 'L45']);
    if (b === 'L45') { bgF(c, '#0c0a10', t); still(c, Object.assign({}, PIPER, { id: 'dth', cap: 'hood', capCol: '#1c1c24', skin: '#8c8c94', gown: '#5c2c3c', motley: '#8c7c3c' }), 160, 150, {}); dim(c, 0.35); plate(c, 40, 44, '死神の姿', '#f8e8b0'); if (after(S, t, 'L45', 2)) plate(c, 40, 68, 'まだら模様の服', '#f8c8a0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L44') { gate(c, t, {}); plate(c, 40, 92, 'ラテン語の碑文', '#f8e8b0'); if (after(S, t, 'L44', 2)) plate(c, 40, 116, '正体は、魔法使い', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L43') { banners(c, t, {}); DATE(c, t, at(S, 'L43', 0), '1734', ''); if (after(S, t, 'L43', 1)) plate(c, 40, 92, '1260年の戦い', '#f8e8b0'); if (after(S, t, 'L43', 3)) plate(c, 40, 116, '市民の軍の記憶', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    scriptorium(c, t, {}); for (let i = 0; i < 4; i++) book(c, 80 + i * 56, 124 - (i % 2) * 6, 0.8, { cover: ['#5c2c1c', '#2c3c5c', '#3c4c2c', '#4c2c4c'][i] }); plate(c, 40, 44, 'ほかにも、説は', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- HO: the story changes with the centuries — 1605 (English, 22 July 1376), the Grimms 1816, Goethe 1803, Browning 1842 ---- */
const HO = {
  name: '変わっていく話', ch: '伝わり方', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L46', 'L47', 'L48', 'L49']);
    if (b === 'L49') { study(c, t, {}); book(c, 110, 118, 1.0, { cover: '#2c3c5c' }); book(c, 220, 118, 1.0, { cover: '#5c2c2c' }); plate(c, 40, 44, '1803年 ゲーテ', '#f8e8b0'); if (after(S, t, 'L49', 1)) plate(c, 40, 68, '1842年 ブラウニング', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L48') { study(c, t, {}); actor(c, GRIMM1, 110, 158, t, 'talk', { arm: 'book' }); still(c, GRIMM2, 150, 158, {}, {}); DATE(c, t, at(S, 'L48', 0), '1816', ''); plate(c, 40, 44, 'ドイツ伝説集', '#f8e8b0'); if (after(S, t, 'L48', 3)) plate(c, 40, 68, '今のルーマニアで', '#f8c8a0'); return { z: 1.03, fx: 150, fy: 120 }; }
    if (b === 'L47') { study(c, t, {}); book(c, 230, 118, 1.2, { cover: '#3c3c5c' }); DATE(c, t, at(S, 'L47', 0), '1605', ''); if (after(S, t, 'L47', 1)) plate(c, 40, 92, '日付は、1376年7月22日', '#f8e8b0'); if (after(S, t, 'L47', 3)) plate(c, 40, 116, 'ふたつの出来事が、ひとつに', '#f8c8a0'); return { z: 1.03, fx: 200, fy: 110 }; }
    scriptorium(c, t, {}); candle(c, 160, 150, t); plate(c, 40, 44, '形を、変えていく', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HP: in Japan — picture books with changed endings; the lesson shifts from keeping promises to not lying ---- */
const HP = {
  name: '日本の絵本', ch: '日本', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L51', 0)) { bgF(c, '#1c1c2c', t); counterBig(c, t, at(S, 'L51', 0), 40, 44, 62, 'の話', '#f8e060', 0.8); if (after(S, t, 'L51', 2)) plate(c, 40, 96, '約束を、破ってはいけない', '#c8c8d8'); if (after(S, t, 'L51', 4)) plate(c, 40, 120, 'うそを、ついてはいけない', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    bgF(c, '#2c2420', t); R(c, 0, 160, W, 80, '#4c3c2c'); picBooks(c, t, 160, 158); plate(c, 40, 44, '日本でも、よく知られる', '#f8e8b0'); if (after(S, t, 'L50', 3)) plate(c, 40, 68, '結末を、変えた本も', '#f8c8a0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- HQ: the closing — 26 June 1284; no answer yet; in the lane the music still stops ---- */
const HQ = {
  name: '止まる音楽', ch: '結び', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L54', 0)) { town(c, t, { night: true, lit: true }); lights(c, t, 12, 60, 152, 18, { a: 0.5 }); dim(c, 0.3 * sg(t, at(S, 'L54', 0), S.dur)); return { z: 1.02 + 0.03 * sg(t, at(S, 'L54', 0), S.dur), fx: 160, fy: 120 }; }
    if (after(S, t, 'L53', 0)) { lane(c, t, { dusk: true }); const k = sg(t, at(S, 'L53', 2), at(S, 'L53', 4)); if (k < 1) notes(c, t, 120, 110, 5, { a: 1 - k }); plate(c, 40, 44, '答えは、今も', '#f8e8b0'); if (after(S, t, 'L53', 2)) plate(c, 40, 68, '音楽が、止まる', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    hills(c, t, { night: true, sealed: true }); lights(c, t, 12, 60, 150, 11, { a: 0.6 }); DATE(c, t, at(S, 'L52', 0), '1284', '6月26日'); if (after(S, t, 'L52', 1)) plate(c, 40, 92, 'どこへ、行ったのか', '#f8e8b0');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L52', 0), lastSe(S)), fx: 160, fy: 120 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '消えた130人', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'S1', 2)) { hills(c, t, { night: true, cave: false }); actor(c, PIPER, 150, 158, t, 'walk', { arm: 'flute', spd: 0.5 }); notes(c, t, 164, 110, 5, {}); lights(c, t, 8, 120, 150, -12, {}); plate(c, 40, 44, 'ひとりの、笛吹きの男', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 120 }; }
  town(c, t, { night: true }); lights(c, t, 12, 60, 152, 18, {}); DATE(c, t, 0.2, '1284', ''); plate(c, 40, 92, 'ドイツの町から', '#f8e8b0'); if (after(S, t, 'S1', 1)) plate(c, 40, 116, '130人の子どもが、消えた', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; } };
const SST = { name: '音楽の止まる通り', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (ln(S, 'T3')) { bgF(c, '#10101c', t); const W8 = ['移住', '戦死', '疫病', '巡礼', '溺死', '作り話']; for (let i = 0; i < 6; i++) if (t > at(S, 'T3', 0) + i * 0.3) TX(c, W8[i], 40 + (i % 3) * 84, 92 + Math.floor(i / 3) * 24, '#c8c8d8', 16, null); plate(c, 40, 44, after(S, t, 'T3', 1) ? '答えは、出ていない' : '何世紀も、調べられた', after(S, t, 'T3', 1) ? '#f8c8a0' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
  lane(c, t, {}); plate(c, 40, 44, '音楽を鳴らしては', '#f8e8b0'); plate(c, 40, 68, 'いけない通り', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 110 }; } };
const SS2 = { name: 'ネズミのいない記録', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { scriptorium(c, t, {}); book(c, 160, 118, 1.4, {}); plate(c, 40, 44, '古い記録に', '#f8e8b0'); plate(c, 40, 68, 'ネズミは、出てこない', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
HQ.ending = true;
withCuts(HZ, [['C1', PPC({})]]);
[HZ, HA, HB, HC, HD, HE, HF, HG, HH, HI, HJ, HK, HL, HM, HN, HO, HP, HQ, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
