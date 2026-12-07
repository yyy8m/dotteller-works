/* ================= 文庫 #016 桜の森の満開の下: scenes ================= */
const BC = (c, t) => closeUp(c, t, banditFace({ blink: blinkOf(t, 5) }), { bg: ['#1c140c', '#4c3c24'], spk: 'bandit' });
const BCC = (c, t) => closeUp(c, t, banditFace({ cry: true }), { bg: ['#2c1c24', '#6c4c5c'], spk: 'bandit' });
const WC = (c, t) => closeUp(c, t, onnaFace({ blink: blinkOf(t, 7) }), { bg: ['#2c0c1c', '#7c3c5c'], spk: 'onna' });
const WCS = (c, t) => closeUp(c, t, onnaFace({ smile: true }), { bg: ['#1c040c', '#5c1c2c'], spk: 'onna', lines: '#f8a8c0' }); // the cold smile
const WCC = (c, t) => closeUp(c, t, onnaFace({ cry: true }), { bg: ['#1c1428', '#4c3c6c'], spk: 'onna' });

/* ---- SZ: cold open — the forest in full bloom, the wind that is not there; a bandit carries a beautiful woman into it; on his back she smiles (moves: petals, the walk, a cold tint) ---- */
const SZ = {
  name: '桜の森', ch: '満開の下', bgm: 'eerie',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { const r = closeUp(c, t, onnaFace({ smile: true }), { bg: ['#1c0c14', '#5c2c3c'], talk: false }); for (let i = 0; i < 30; i++) { const x = ((i * 47 + t * 12) % 340) - 10, y = ((i * 29 + t * 20) % 200) - 10; R(c, x, y, 2, 1, '#f8d8e4'); } dim(c, 0.25 * sg(t, at(S, 'C2', 1), S.dur), '#1c2c5c'); return r; }
    sakura(c, t, { wind: 0.4, cold: t > S.t1 ? 0.3 * sg(t, S.t1, S.t2) : 0 });
    if (t > S.t1) carry(c, lerp(-20, 170, sg(t, S.t1, S.t2 + 0.5)), 160, t, { walk: true });
    else { const k = sg(t, at(S, 'C0', 3), at(S, 'C0', 4) + 1); c.save(); c.globalAlpha = 0.25 * k; for (let i = 0; i < 6; i++) L(c, 0, 60 + i * 18, W, 60 + i * 18 + Math.sin(t * 3 + i) * 4, '#ffffff'); c.restore(); }
    return { z: 1.04 + 0.06 * sg(t, 0, S.t2), fx: 160, fy: 100 };
  }
};

/* ---- SA: the forest that drives men mad — merrymakers today; long ago, the Suzuka pass; travellers run; two friends: one left behind; the path abandoned (moves: running feet, the forest emptying) ---- */
const SA = {
  name: '鈴鹿峠', ch: '昔の桜', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4']);
    if (b === 'L1') { if (t < at(S, 'L1', 4) - 0.3) { sakura(c, t, { petals: 20 }); for (let i = 0; i < 5; i++) sit(c, TOWN(i), 40 + i * 60, 160, { expr: 'smile', arm: i % 2 ? 'up' : null, k: 'p' + i }); for (let i = 0; i < 3; i++) R(c, 64 + i * 120, 150, 8, 10, '#e8e0d0'); plate(c, 40, 48, '花見の宴', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
      sakura(c, t, { cold: 0.4 * sg(t, at(S, 'L1', 6), at(S, 'L1', 8)), petals: 60 }); if (t > at(S, 'L1', 5) - 0.3) plate(c, 40, 48, 'これは、うそです', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L2') { sakura(c, t, { cold: t > at(S, 'L2', 5) - 0.3 ? 0.35 : 0 }); const k = sg(t, at(S, 'L2', 3), at(S, 'L2', 6) + 1); robe(c, TRAV(0), lerp(60, 340, k), 160, { f: walk(t * (k > 0 ? 2 : 1)), arm: k > 0 ? 'up' : null, expr: k > 0 ? 'shock' : 'normal' }); plate(c, 40, 48, '鈴鹿峠', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 100 }; }
    if (b === 'L3') { sakura(c, t, { cold: 0.35 }); const k = sg(t, at(S, 'L3', 4), at(S, 'L3', 5) + 1.5); robe(c, TRAV(0), lerp(160, 360, k), 160, { f: walk(t * 2), arm: 'up', expr: 'shock' }); robe(c, TRAV(1), lerp(110, 150, k), 160, { f: walk(t * 2), arm: t > at(S, 'L3', 3) - 0.3 ? 'reach' : null, expr: 'cry' }); if (t > at(S, 'L3', 3) - 0.3) plate(c, 40, 48, '待ってくれ', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 100 }; }
    sakura(c, t, { petals: 30 }); for (let i = 0; i < 30; i++) { const x = (i * 23) % W, y = 150 + (i * 7) % 34; L(c, x, y, x + Math.sin(t + i), y - 6, '#5c7c4c'); } plate(c, 40, 48, '人の子一人通らない', '#f8e8b0');
    return { z: 1.04 + 0.08 * sg(t, at(S, 'L4', 0), S.dur), fx: 160, fy: 100 };
  }
};

/* ---- SB: the bandit — the mountains, the road, cruelty; even he fears the blossoms; "next year I'll think about it"; ten-odd years go by (moves: the seasons turning) ---- */
const SB = {
  name: '山賊', ch: '山の男', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7']);
    if (b === 'L5') { mountains(c, t, { time: 'day' }); R(c, 0, 124, W, 66, '#6c5c3c'); robe(c, BANDIT, 140, 160, { arm: t > at(S, 'L5', 3) - 0.3 ? 'up' : null, expr: 'angry' }); if (t > at(S, 'L5', 3) - 0.3) katana(c, 156, 116, -0.9 + Math.sin(t * 4) * 0.1); plate(c, 40, 48, 'むごたらしい山賊', '#f8e8b0'); return { z: 1.06 + 0.04 * sg(t, at(S, 'L5', 0), S.dur), fx: 150, fy: 110 }; }
    if (b === 'L6') { sakura(c, t, { cold: 0.4, wind: 0.5 }); robe(c, BANDIT, 160 + Math.sin(t * 9) * 1.2, 160, { expr: 'shock' }); for (let i = 0; i < 10; i++) { const k = fr(t * 0.4 + i / 10); c.save(); c.globalAlpha = 0.6 * (1 - k); R(c, 160 + Math.sin(i * 2 + t) * 20 * k, 110 - k * 60, 2, 2, '#e8ecf8'); c.restore(); } if (t > at(S, 'L6', 3) - 0.3) plate(c, 40, 48, '魂が、散る', '#c8d8f0'); return { z: 1.1, fx: 160, fy: 104 }; }
    const yrs = Math.floor(sg(t, at(S, 'L7', 5), at(S, 'L7', 8) + 1) * 12); const pink = yrs % 2 === 0;
    mountains(c, t, { time: 'day', pink }); hut(c, t, { time: 'day', skins: true }); robe(c, BANDIT, 100, 160, { expr: 'normal', arm: 'clasp' }); if (t > at(S, 'L7', 2) - 0.3 && t < at(S, 'L7', 5)) plate(c, 40, 48, 'ひとつ、来年、考えてやろう', '#f8e8b0'); if (yrs > 0) plate(c, 40, 48, '春が来て、また過ぎて…' + (yrs > 8 ? ' 十何年' : ''), '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- SC: the woman — a couple on the road; the woman too beautiful; the husband cut down (a flash, no body); "you're my wife now"; she says "carry me"; up the steep path; "everything you see is mine" (moves: sword flash, the climb) ---- */
const SC = withCuts({
  name: '街道', ch: '美しい女', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10']);
    if (b === 'L8') { mountains(c, t, { time: 'day' }); R(c, 0, 124, W, 66, '#8c7c5c'); const cut = at(S, 'L8', 9) - 0.3; robe(c, ONNA, 220, 160, { flip: true, expr: t > cut ? 'shock' : 'normal' }); if (t < cut) robe(c, HUSBAND, 190, 160, { flip: true, expr: t > at(S, 'L8', 2) ? 'shock' : 'normal' }); robe(c, BANDIT, t > at(S, 'L8', 2) - 0.3 ? 140 : 60, 160, { arm: t > at(S, 'L8', 9) - 0.3 ? 'up' : 'point', expr: 'angry', f: t > at(S, 'L8', 2) - 0.3 && t < at(S, 'L8', 3) ? walk(t) : -1 }); if (t > at(S, 'L8', 6) - 0.3 && t < cut) { glow(c, 220, 118, 30, 30, '#f8e8f0', 0.3); plate(c, 40, 48, '女が、美しすぎた', '#f8c8d8'); } if (t > cut) { const f = t - cut; if (f < 0.25) { c.save(); c.globalAlpha = 0.8; R(c, 0, 0, W, H, '#f8f8f8'); c.restore(); } L(c, 150, 70, 210, 150, DA('#ffffff', Math.max(0, 1 - f)), 2); katana(c, 150, 110, 0.6); dim(c, 0.35, '#3c0408'); } return { z: 1.06, fx: 170, fy: 104 }; }
    if (b === 'L9') { mountains(c, t, { time: 'day' }); R(c, 0, 124, W, 66, '#8c7c5c'); robe(c, ONNA, 200, 160, { flip: true, expr: t > at(S, 'L9', 2) - 0.3 ? 'smile' : 'normal', arm: t > at(S, 'L9', 3) - 0.3 ? 'reach' : null }); robe(c, BANDIT, 150, 160, {}); plate(c, 40, 48, '女は、うなずいた', '#f8e8b0'); return { z: 1.1, fx: 175, fy: 104 }; }
    slope(c, t, { time: 'day' }); const k = sg(t, at(S, 'L10', 0), S.dur); const x = lerp(40, 230, k); carry(c, x, 150 - (x * 0.17) + 8, t, { walk: true, mexpr: t > at(S, 'L10', 2) - 0.3 ? 'sad' : 'normal' }); if (t > at(S, 'L10', 4) - 0.3) plate(c, 40, 48, 'しがみついて、離れない', '#f8e8b0');
    return { z: 1.06, fx: x, fy: 110 };
  }
}, [['B1', BC], ['W1', WC], ['B2', (c, t, S) => { slope(c, t, { time: 'day' }); carry(c, 160, 128, t, { arm: 'up', mexpr: 'smile' }); return { z: 1.04 + 0.03 * Math.sin(t), fx: 160, fy: 96 }; }], ['W2', WC]]);

/* ---- SD: the seven wives — the hut; seven dirty, tired women; "kill that one"; he hesitates; "you killed my husband"; the cuts are only shadows and a flash; one woman left (moves: the pointing hand, the flash, the shadows falling away) ---- */
const SD = withCuts({
  name: '山の家', ch: '七人の女房', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13']);
    hut(c, t, { time: 'dusk' });
    if (b === 'L11') { for (let i = 0; i < 7; i++) robe(c, WIFE(i), 120 + i * 26, 160, { k: 'wv' + i, flip: true, expr: 'sad' }); carry(c, lerp(-20, 70, sg(t, at(S, 'L11', 0), at(S, 'L11', 1))), 160, t, { walk: t < at(S, 'L11', 1), wexpr: t > at(S, 'L11', 5) - 0.3 ? 'normal' : 'smile' }); plate(c, 40, 48, '七人の女房', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L12') { const n = Math.floor(sg(t, at(S, 'L12', 2), at(S, 'L12', 6) + 0.8) * 6); for (let i = n; i < 7; i++) { if (i === 3) continue; robe(c, WIFE(i), 120 + i * 26, 160, { k: 'wv' + i, flip: true, expr: 'shock' }); } robe(c, MAID, 198, 160, { flip: true, expr: 'shock' }); robe(c, ONNA, 60, 160, { arm: 'point', expr: 'smile' }); robe(c, BANDIT, 92, 160, { arm: 'up', expr: 'angry' }); const ph = fr(t * 0.8); if (n > 0 && ph < 0.12) { c.save(); c.globalAlpha = 0.5; R(c, 0, 0, W, H, '#8c0c14'); c.restore(); } dim(c, 0.3, '#2c0408'); return { z: 1.04, fx: 150, fy: 104 }; }
    dim(c, 0.2); robe(c, MAID, 198, 160, { flip: true, expr: 'sad' }); robe(c, ONNA, 60, 160, { arm: 'clasp', expr: 'smile' }); robe(c, BANDIT, 92, 160, { expr: 'sad' }); plate(c, 40, 48, '残された、一人', '#f8e8b0');
    return { z: 1.06, fx: 140, fy: 104 };
  }
}, [['W3', WCS], ['B3', BC], ['W4', WCS], ['W5', WCS]]);

/* ---- SE: the silence — he drops the bloody sword and sits; she stands in the quiet; "it is like something": the forest in bloom flickers over the scene (moves: the memory flash) ---- */
const SE = {
  name: '静けさ', ch: '似ている', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15']);
    hut(c, t, { time: 'dusk' }); dim(c, 0.2);
    sit(c, BANDIT, 120, 160, { expr: b === 'L15' ? 'shock' : 'sad' }); katana(c, 140, 158, 0.1, true); robe(c, ONNA, 200, 160, { flip: true, expr: 'normal', arm: 'clasp' });
    if (b === 'L14' && t > at(S, 'L14', 7) - 0.3) plate(c, 40, 48, 'やるせない風情', '#f8e8b0');
    if (b === 'L15' && t > at(S, 'L15', 7) - 0.3) { const k = sg(t, at(S, 'L15', 7), at(S, 'L15', 8)); c.save(); c.globalAlpha = 0.6 * k; sakura(c, t, { cold: 0.5, petals: 60 }); c.restore(); robe(c, ONNA, 200, 160, { flip: true, arm: 'clasp', k: 'ov' }); plate(c, 40, 48, '桜の森の、満開の下', '#f8c8d8'); }
    return { z: 1.06 + 0.04 * sg(t, at(S, b, 0), S.dur), fx: 160, fy: 104 };
  }
};

/* ---- SF: life in the mountains — he hunts deer and boar, she complains; he makes a chair and an armrest; combs, hairpins, rouge, layered robes become one beauty — magic (moves: the items coming together) ---- */
const SF = withCuts({
  name: '山の暮らし', ch: '魔術', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L19']);
    hut(c, t, { time: 'day', skins: true });
    if (b === 'L16') { robe(c, BANDIT, 110, 160, { arm: 'reach', expr: 'smile' }); E(c, 140, 150, 14, 6, '#8c5c3c'); E(c, 152, 146, 4, 3, '#8c5c3c'); robe(c, ONNA, 200, 160, { flip: true, expr: 'angry' }); plate(c, 40, 48, '必ず、不服を言う', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 104 }; }
    if (b === 'L17') { const k = sg(t, at(S, 'L17', 5), at(S, 'L17', 7)); robe(c, BANDIT, 110, 160, { arm: Math.floor(t * 4) % 2 ? 'up' : 'point', expr: 'normal' }); R(c, 140, 136, 40 * Math.min(1, k * 1.5), 6, '#8c6c44'); if (k > 0.6) { R(c, 142, 142, 4, 18, '#7c5c3c'); R(c, 174, 142, 4, 18, '#7c5c3c'); } plate(c, 40, 48, '女のための、腰かけ', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 106 }; }
    R(c, 0, 0, W, H, DA('#1c0c14', 0.55)); const k = sg(t, at(S, b, 0), at(S, b, 0) + 6);
    const items = [['#c89c48', 'くし'], ['#e8d878', 'こうがい'], ['#f8e8a0', 'かんざし'], ['#c81c3c', '紅'], ['#c84c6c', '着物'], ['#e8c858', 'ひも']];
    robe(c, b === 'L19' ? ONNA_M : ONNA, 160, 160, { expr: 'smile', arm: 'clasp', s: 1.3 });
    for (let i = 0; i < items.length; i++) { const a = i / items.length * TAU + t * 0.4, r = lerp(90, b === 'L19' ? 26 : 70, b === 'L19' ? k : 0); const x = 160 + Math.cos(a) * r, y = 100 + Math.sin(a) * r * 0.6; R(c, x - 5, y - 2, 10, 4, items[i][0]); P(c, x - 3, y - 1, '#ffffff'); }
    if (b === 'L19' && t > at(S, 'L19', 7) - 0.3) { glow(c, 160, 100, 60, 50, '#f8e8f0', 0.25); plate(c, 40, 48, '不思議な、魔術', '#f8e8b0'); } else if (b === 'L18') plate(c, 40, 48, 'くし、こうがい、かんざし、紅', '#f8e8b0'); else plate(c, 40, 48, '意味のない、かけら', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['W6', WC], ['W7', WC], ['B4', BC]]);

/* ---- SG: the promise to the blossoms — he measures the buds: three days; "the cherry blossoms will bloom"; her bitter smile cuts his head; the third day: the forest, the wind from every side, he runs weeping (moves: the buds, the wind, the cold blue) ---- */
const SG = withCuts({
  name: '花との約束', ch: '苦笑', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23']);
    if (b === 'L20') { sakura(c, t, { petals: 0 }); for (let i = 0; i < 26; i++) E(c, (i * 37) % 340 - 10, 18 + (i * 23) % 46, 26 + (i % 3) * 6, 14 + (i % 2) * 6, '#5c6c4c'); for (let i = 0; i < 30; i++) E(c, (i * 31) % W, 20 + (i * 17) % 50, 2, 2, '#e8a8bc'); robe(c, BANDIT, 150, 160, { arm: 'up' }); if (t > at(S, 'L20', 4) - 0.3) plate(c, 40, 48, 'あと三日で、満開', '#f8c8d8'); return { z: 1.08, fx: 160, fy: 96 }; }
    if (b === 'L21') { const r = closeUp(c, t, onnaFace({ smile: true }), { bg: ['#0c0408', '#3c0c1c'], talk: false }); if (t > at(S, 'L21', 6) - 0.3) { for (let i = 0; i < 3; i++) L(c, 40 + i * 100, 20, 120 + i * 100, 180, DA('#f8f8ff', 0.5), 1); plate(c, 40, 38, '刀で斬っても、斬れない', '#f8c8d8'); } return r; }
    const k = b === 'L23' ? sg(t, at(S, 'L23', 2), at(S, 'L23', 4)) : 0;
    sakura(c, t, { cold: 0.2 + 0.5 * k, wind: k, petals: 60 + 60 * k });
    if (b === 'L22') { robe(c, BANDIT, lerp(30, 150, sg(t, at(S, 'L22', 1), at(S, 'L22', 3))), 160, { f: walk(t) }); plate(c, 40, 48, '三日目', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    const run = t > at(S, 'L23', 5) - 0.3; robe(c, BANDIT, run ? lerp(150, 360, sg(t, at(S, 'L23', 8), S.dur)) : 150 + Math.sin(t * 12) * 1.5, 160, { f: run ? walk(t * 2) : -1, arm: run ? 'up' : 'clasp', expr: run ? 'cry' : 'shock' });
    if (t > at(S, 'L23', 1) - 0.3 && t < at(S, 'L23', 2)) { c.save(); c.globalAlpha = 0.5; const s = onnaFace({ smile: true }); blit(c, s, 240, 70, 24, 24, { s: 1.5 }); c.restore(); }
    return { z: 1.06 + 0.05 * k, fx: 160, fy: 104 };
  }
}, [['B5', BC], ['W8', WC], ['B6', BC], ['W9', WC], ['B7', BC]]);

/* ---- SH: the capital and the heads — the night city; he slips into mansions; what she wants most: the heads (shown only as shadows behind paper screens, never the heads themselves); the head play as shadow puppets; her clear laughter (moves: shadow puppets, the lamp) ---- */
const SH = withCuts({
  name: '都', ch: '首', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'T2', 'L25', 'L26', 'L27', 'L28']);
    if (b === 'L24') { capital(c, t, {}); robe(c, MAID, 120, 170, { f: walk(t), k: 'm' }); robe(c, ONNA_M, 150, 170, { f: walk(t), expr: 'smile' }); robe(c, BANDIT, 180, 170, { f: walk(t) }); plate(c, 40, 48, '都', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L25' && t < at(S, 'L25', 5) - 0.3) { capital(c, t, { night: true }); const k = sg(t, at(S, 'L25', 1), at(S, 'L25', 2) + 1); robe(c, BANDIT, lerp(40, 200, k), 170, { f: walk(t * 1.5), s: 0.9 }); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L25' || b === 'T2') { screenRoom(c, t, { k: 0.2, lamp: true }); dim(c, 0.3); const t0 = b === 'T2' ? at(S, 'T2', 4) : at(S, 'L25', 8); if (t > t0 - 0.3) stamp(c, t, t0 - 0.3, 160, 100, '首', 60); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L26') { screenRoom(c, t, { k: sg(t, at(S, 'L26', 0), at(S, 'L26', 3)) }); robe(c, ONNA_M, 240, 176, { flip: true, arm: 'point', expr: 'smile' }); robe(c, BANDIT, 80, 176, { expr: 'shock' }); plate(c, 40, 48, 'ついたての向こう', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L27') { screenRoom(c, t, { k: 1, play: true }); robe(c, ONNA_M, 160, 176, { arm: Math.floor(t * 2) % 2 ? 'up' : 'reach', expr: 'smile' }); plate(c, 40, 48, '首遊び', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 100 }; }
    screenRoom(c, t, { k: 1, play: true }); const r = 0; robe(c, ONNA_M, 160 + Math.sin(t * 10) * 1, 176, { arm: 'up', expr: 'smile' }); for (let i = 0; i < 3; i++) { const u = fr(t * 0.8 + i / 3); c.save(); c.globalAlpha = 0.5 * (1 - u); c.strokeStyle = '#f8c8d8'; c.lineWidth = 2; c.beginPath(); c.ellipse(160, 120, 10 + u * 50, 6 + u * 30, 0, 0, TAU); c.stroke(); c.restore(); }
    return { z: 1.08 + r, fx: 160, fy: 110 };
  }
}, [['L28', (c, t, S) => { if (t < at(S, 'L28', 3) - 0.3) return null; const r = closeUp(c, t, onnaFace({ smile: true }), { bg: ['#1c040c', '#5c1c2c'], talk: false, lines: '#f8a8c0' }); plate(c, 40, 92, 'きれいな、澄んだ笑い声', '#f8c8d8'); return r; }]]);

/* ---- SI: boredom — the market mocks him; "the capital is a boring place"; he kills out of boredom; on the hill above the capital a bird flies straight forever; day and night chase each other (moves: the bird, the cycling sky) ---- */
const SI = withCuts({
  name: '退屈', ch: 'まっすぐ飛ぶ鳥', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32']);
    if (b === 'L29' || b === 'L30') { capital(c, t, { night: b === 'L30' }); for (let i = 0; i < 4; i++) robe(c, TOWN(i), 50 + i * 30, 176, { arm: b === 'L29' ? (Math.floor(t * 3 + i) % 2 ? 'point' : null) : null, expr: 'smile', k: 'tm' + i }); robe(c, BANDIT, 240, 176, { flip: true, expr: 'sad' }); if (b === 'L29' && t > at(S, 'L29', 6) - 0.3) plate(c, 40, 48, '退屈', '#c8d8f0'); if (b === 'L30') { dim(c, 0.3); plate(c, 40, 48, '殺すことにさえ、退屈', '#c8d8f0'); } return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L31') { mountains(c, t, { time: 'day' }); PF(c, [0, 190, 0, 140, 120, 128, 200, 150, 200, 190], '#3c5c34'); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = 200 + i * 22 + r * 10, y = 150 + r * 12; R(c, x, y, 16, 8, '#8c7458'); PF(c, [x - 2, y + 1, x + 8, y - 5, x + 18, y + 1], '#3c3c44'); } bird(c, lerp(-10, 340, fr(t * 0.08)), 40, t); sit(c, BANDIT, 80, 140, {}); if (t > at(S, 'L31', 5) - 0.3) plate(c, 40, 48, '女の欲望は、あの鳥のようだ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    cycleSky(c, t, 1 + 3 * sg(t, at(S, 'L32', 0), at(S, 'L32', 3))); PF(c, [0, 190, 0, 160, 160, 150, 320, 160, 320, 190], '#24341c'); robe(c, BANDIT, 160, 160, { arm: 'up', expr: 'shock' }); if (t > at(S, 'L32', 2) - 0.3) plate(c, 40, 48, '果てのない、くりかえし', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['B8', BC]]);

/* ---- SJ: "I won't" — she asks for a shirabyoshi dancer's head; he refuses; "you're just a coward"; "there's no end"; on the night mountain the sky falls: killing her; he wanders for days (moves: falling stars, the walk) ---- */
const SJ = withCuts({
  name: '空が落ちる', ch: 'きりがない', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34']);
    mountains(c, t, { time: 'night' }); const k = sg(t, at(S, 'L33', 3), at(S, 'L33', 5));
    for (let i = 0; i < 24; i++) { const y = ((i * 37) % 80) + k * ((t * 60 + i * 20) % 150); R(c, (i * 71 + 13) % W, y, 1, 2 + k * 4, '#c8c8f8'); }
    if (b === 'L33') { robe(c, BANDIT, 160, 150, { expr: t > at(S, 'L33', 5) - 0.3 ? 'shock' : 'sad', arm: 'clasp' }); if (t > at(S, 'L33', 3) - 0.3) plate(c, 40, 48, '空が、落ちてくる', '#c8d8f0'); if (t > at(S, 'L33', 6) - 0.3) plate(c, 40, 72, 'それは、女を殺すこと', '#f8c8c8'); return { z: 1.06 + 0.06 * k, fx: 160, fy: 100 }; }
    robe(c, BANDIT, lerp(60, 260, sg(t, at(S, 'L34', 5), S.dur)), 150, { f: t > at(S, 'L34', 5) - 0.3 ? walk(t) : -1, expr: 'sad' }); if (t > at(S, 'L34', 3) - 0.3 && t < at(S, 'L34', 5)) plate(c, 40, 48, '俺を、殺してしまうのか', '#c8d8f0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['W10', WCS], ['B9', BC], ['W11', WCS], ['B10', BC]]);

/* ---- SK: one cherry tree — he wakes under a single tree in bloom, not afraid; "back to the mountains"; home: she is gentle; he says he is going; her first tears; "I'll come too"; the whisper to the maid: "I'll be back soon" (moves: falling petals, tears) ---- */
const SK = withCuts({
  name: '一本の桜', ch: '山へ帰ろう', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L38', 'L39']);
    if (b === 'L35') { oneTree(c, t); robe(c, BANDIT, 170, 140, { pose: t > at(S, 'L35', 5) - 0.3 ? 'sit' : 'kneel', expr: 'normal' }); if (t > at(S, 'L35', 5) - 0.3) plate(c, 40, 48, 'たった一本', '#f8e8b0'); return { z: 1.06 + 0.04 * sg(t, at(S, 'L35', 0), S.dur), fx: 160, fy: 100 }; }
    capital(c, t, {});
    if (b === 'L36' || b === 'L37') { robe(c, ONNA_M, 190, 176, { flip: true, expr: b === 'L37' ? 'cry' : 'smile', arm: b === 'L36' ? 'reach' : 'clasp' }); robe(c, BANDIT, 130, 176, { expr: 'sad' }); if (b === 'L37') plate(c, 40, 48, '初めての、涙', '#c8d8f0'); return { z: 1.1, fx: 160, fy: 120 }; }
    if (b === 'L38') { robe(c, BANDIT, 80, 176, { expr: 'smile' }); robe(c, ONNA_M, 180, 176, { flip: true, expr: 'smile' }); robe(c, MAID, 222, 176, { flip: true }); if (t > at(S, 'L38', 4) - 0.3) plate(c, 40, 48, 'すぐに、帰ってくるから', '#f8c8d8'); return { z: 1.06, fx: 180, fy: 120 }; }
    robe(c, BANDIT, 130, 176, { expr: 'smile' }); robe(c, ONNA_M, 160, 176, { expr: 'smile', arm: 'clasp' }); dim(c, 0.25); plate(c, 40, 48, '首を運んでくる者', '#f8c8c8');
    return { z: 1.06, fx: 150, fy: 120 };
  }
}, [['B11', BC], ['B12', BC], ['W12', WCC]]);

/* ---- SL: the old road — the mountains he knows; she asks to be carried; "the first day too"; he is happy and not afraid; the forest appears; under the blossoms it grows cold; her hands are cold (moves: the walk, the forest closing in, the chill) ---- */
const SL = withCuts({
  name: '旧道', ch: '背負っておくれ', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42', 'L43', 'L44']);
    if (b === 'L40') { mountains(c, t, { time: 'day' }); R(c, 0, 124, W, 66, '#5c6c3c'); robe(c, BANDIT, lerp(110, 190, sg(t, at(S, 'L40', 1), S.dur)), 146, { f: walk(t) }); robe(c, ONNA, lerp(86, 166, sg(t, at(S, 'L40', 1), S.dur)), 146, { f: walk(t + 0.3) }); plate(c, 40, 48, '誰も通らない旧道', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L41' || b === 'L42') { slope(c, t, { time: 'day' }); const x = lerp(60, 200, sg(t, at(S, 'L41', 0), at(S, 'L42', 4, S.dur) + 2)); carry(c, x, 150 - x * 0.17 + 8, t, { walk: true, mexpr: 'smile' }); if (b === 'L42') plate(c, 40, 48, '男は、怖れていなかった', '#f8e8b0'); return { z: 1.06, fx: x, fy: 110 }; }
    if (b === 'L43') { const k = sg(t, at(S, 'L43', 0), at(S, 'L43', 2)); sakura(c, t, { petals: 80 }); carry(c, lerp(10, 80, k), 160, t, { walk: true, mexpr: 'smile' }); plate(c, 40, 48, '一面の、満開', '#f8d8e4'); return { z: lerp(1.0, 1.08, k), fx: 160, fy: 100 }; }
    const k = sg(t, at(S, 'L44', 3), at(S, 'L44', 6)); sakura(c, t, { cold: 0.2 + 0.4 * k, petals: 60 }); carry(c, lerp(90, 160, sg(t, at(S, 'L44', 0), at(S, 'L44', 3))), 160, t, { walk: t < at(S, 'L44', 3), mexpr: t > at(S, 'L44', 6) - 0.3 ? 'shock' : 'normal' }); if (t > at(S, 'L44', 6) - 0.3) plate(c, 40, 48, '女の手が、冷たい', '#c8d8f0');
    return { z: 1.06 + 0.06 * k, fx: 160, fy: 104 };
  }
}, [['W13', WC], ['W14', WC], ['B13', BC]]);

/* ---- SM: the demon — the truth in a flash; the purple hag with green hair (the demon close-up, mid-story); the struggle under the blossoms (silhouette); he was strangling the woman (moves: the cold wind, the flash) ---- */
const SM = {
  name: '鬼', ch: '女の正体', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L45', 'L46', 'L47', 'L48']);
    if (b === 'L46') { horrorCloseup(c, t - at(S, 'L46', 0) + 0.3, oniFace(), [[16, 23], [32, 23]], 99); return { z: 1, fx: 160, fy: 120 }; }
    sakura(c, t, { cold: 0.6, wind: 1, petals: 120 });
    if (b === 'L45') { carry(c, 160, 160, t, { mexpr: 'shock', wexpr: 'normal' }); if (t > at(S, 'L45', 2) - 0.3) { if (t < at(S, 'L45', 2) + 0.15) { c.save(); c.globalAlpha = 0.7; R(c, 0, 0, W, H, '#ffffff'); c.restore(); } plate(c, 40, 48, '女が、鬼', '#f8c8c8'); } return { z: 1.1, fx: 160, fy: 104 }; }
    dim(c, 0.4, '#06040a');
    if (b === 'L47') { const sh = Math.sin(t * 14) * 3; c.save(); c.globalAlpha = 0.95; robe(c, { id: 'sil1', robe: '#141018', robe2: '#141018', trim: '#141018', skin: '#141018', skin2: '#141018', hair: '#141018' }, 150 + sh, 160, { arm: 'reach', k: 's' }); robe(c, { id: 'sil2', robe: '#2c1434', robe2: '#2c1434', trim: '#2c1434', skin: '#4c2c5c', skin2: '#4c2c5c', hair: '#2c5c2c', female: true, long: true }, 176 - sh, 160, { flip: true, arm: 'reach', k: 's' }); c.restore(); return { z: 1.12, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L48', 2), at(S, 'L48', 3)); robe(c, BANDIT, 150, 160, { arm: 'reach', expr: 'shock' }); c.save(); c.globalAlpha = k; robe(c, ONNA, 176, 160, { flip: true, expr: 'cry', blink: 2 }); c.restore(); if (t > at(S, 'L48', 3) - 0.3) plate(c, 40, 48, '女、だった', '#f8c8d8');
    return { z: 1.12, fx: 160, fy: 110 };
  }
};
SM.grade = { k: 0.5 };

/* ---- SN: under the blossoms — she lies still, petals falling on her; he weeps for the first time; the very middle of the forest: no fear, no wind; he sits; the secret: loneliness; his hand reaches — only petals; he too is gone (moves: petals, the fade) ---- */
const SN = {
  name: '満開の下', ch: '孤独', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L49', 'L50', 'L51', 'L52', 'L53']);
    sakura(c, t, { petals: 70, cold: b === 'L49' ? 0.3 : 0.15 });
    const lying = (a) => { c.save(); c.globalAlpha = a; c.translate(200, 142); c.rotate(-Math.PI / 2); blit(c, robeFig(ONNA, { blink: 2, k: 'ly' }), 0, 0, FIG_AX2, FIG_AY2, {}); c.restore(); for (let i = 0; i < 18; i++) R(c, 150 + (i * 13) % 58, 134 + (i * 7) % 10, 3, 2, i % 2 ? '#f8d8e4' : '#fcecf0'); };
    if (b === 'L49') { lying(1); sit(c, BANDIT, 130, 146, { expr: t > at(S, 'L49', 6) - 0.3 ? 'cry' : 'shock', arm: t > at(S, 'L49', 2) - 0.3 && t < at(S, 'L49', 5) ? 'reach' : null }); if (t > at(S, 'L49', 6) - 0.3) plate(c, 40, 48, '初めて、泣いた', '#c8d8f0'); return { z: 1.1, fx: 170, fy: 120 }; }
    if (b === 'L50') { lying(1); sit(c, BANDIT, 130, 146, { expr: 'sad' }); for (let i = 0; i < 14; i++) R(c, 118 + (i * 7) % 26, 102 + (i * 5) % 12, 2, 1, '#fcecf0'); if (t > at(S, 'L50', 11) - 0.3) plate(c, 40, 48, '桜の森の満開の下に、座る', '#f8e8b0'); return { z: 1.04 + 0.08 * sg(t, at(S, 'L50', 0), at(S, 'L50', 12)), fx: 160, fy: 110 }; }
    if (b === 'L51') { lying(1); sit(c, BANDIT, 130, 146, { expr: 'sad' }); if (t > at(S, 'L51', 4) - 0.3) plate(c, 40, 48, '孤独', '#f8e8b0'); return { z: 1.12, fx: 160, fy: 110 }; }
    if (b === 'L52') { const k = sg(t, at(S, 'L52', 3), at(S, 'L52', 5)); lying(1 - k); sit(c, BANDIT, 140, 146, { arm: 'reach', expr: 'sad' }); if (k > 0) for (let i = 0; i < 40; i++) R(c, 150 + (i * 13) % 60, 132 + (i * 7) % 14, 3, 2, i % 2 ? '#f8d8e4' : '#fcecf0'); return { z: 1.16, fx: 170, fy: 120 }; }
    for (let i = 0; i < 40; i++) R(c, 150 + (i * 13) % 60, 132 + (i * 7) % 14, 3, 2, i % 2 ? '#f8d8e4' : '#fcecf0'); const k = sg(t, at(S, 'L53', 1), at(S, 'L53', 5)); c.save(); c.globalAlpha = 1 - k; sit(c, BANDIT, 140, 146, { arm: 'reach', expr: 'sad' }); c.restore();
    if (k > 0 && k < 1) for (let i = 0; i < 16; i++) { const u = fr(t * 0.5 + i / 16); R(c, 140 + Math.sin(i * 3) * 10 + u * 30, 126 - u * 60, 2, 1, '#f8d8e4'); }
    dim(c, sg(t, lastSe(S), S.dur) * 0.7);
    return { z: 1.16 - 0.12 * sg(t, at(S, 'L53', 5), S.dur), fx: 170, fy: 116 };
  }
};
SN.ending = true;

/* ---- shorts ---- */
const SS1 = { name: '女', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { hut(c, t, { time: 'dusk' }); dim(c, 0.2, '#2c0408'); for (let i = 0; i < 4; i++) robe(c, WIFE(i), 170 + i * 28, 160, { flip: true, expr: 'shock', k: 'ss' + i }); robe(c, ONNA, 90, 160, { arm: 'point', expr: 'smile', s: 1.3 }); return { z: 1.2 + 0.05 * sg(t, 0, S.dur), fx: 130, fy: 100 }; } };
const SS2 = { name: '背中の女', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { sakura(c, t, { cold: 0.3, petals: 80 }); carry(c, 160, 160, t, { walk: true, wexpr: 'smile' }); return { z: 1.5 + 0.1 * sg(t, 0, S.dur), fx: 156, fy: 104 }; } };

/* slow camera drift so that no shot stands still */
[SZ, SA, SB, SC, SD, SE, SF, SG, SH, SI, SJ, SK, SL, SN].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
