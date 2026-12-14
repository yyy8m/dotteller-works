/* ================= 文庫 #021 雪女: scenes =================
   Every shot keeps something moving: snow, the river, the lamp, breath, the needle. The death in the hut is only ice on a face and stillness. */
const FACE = (fn, bg, spk, extra) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), { bg, spk });
const MC = FACE(minoFace, ['#141c24', '#3c4c5c'], 'minokichi');
const MCW = FACE(minoFaceW, ['#0c1018', '#2c3c4c'], 'minokichi');
const MCO = (c, t) => closeUp(c, t, minoFaceOld({ blink: blinkOf(t, 5) }), { bg: ['#1c140c', '#5c442c'], spk: 'minokichi', glow: '#f8d888' }); // by the lamp, ten years on
const YC = (c, t) => { closeUp(c, t, yukiFace({ blink: blinkOf(t, 7) }), { bg: ['#0c1428', '#5c7ca8'], spk: 'yukionna', glow: '#e8f0ff' }); snowfall(c, t, 50, 5, 30, 26, '#f4f8ff'); return { z: 1.02, fx: 160, fy: 100 }; };
const OC = FACE(oyukiFace, ['#1c140c', '#5c442c'], 'oyuki');
const OCR = (c, t) => closeUp(c, t, oyukiFace({ blink: blinkOf(t, 5) }), { bg: ['#1c140c', '#5c442c'], spk: 'oyuki', glow: '#f8d888' });
// the reveal: the wife's face turns into the snow woman's (k 0..1)
function turnFace(c, t, k, spk) { closeUp(c, t, oyukiFace({ blink: 0 }), { bg: ['#1c140c', '#5c442c'], spk }); if (k > 0) { c.save(); c.globalAlpha = k; closeUp(c, t, yukiFace({ blink: 0 }), { bg: ['#0c1428', '#5c7ca8'], spk, glow: '#e8f0ff', lines: '#e8f0ff' }); snowfall(c, t, Math.round(60 * k), 5, 40, 30, '#f4f8ff'); c.restore(); } }

/* ---- YZ: cold open — a winter night, a lamp; the wife sewing, who never grows old; the husband begins the story he was told never to tell (moves: the lamp, the needle, snow beyond the paper window) ---- */
const YZ = {
  name: '冬の晩', ch: '冬の晩', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (aft(S, t, 'C2', 0)) { const k = sg(t, at(S, 'C2', 0), at(S, 'C2', 1) + 1); turnFace(c, t, 0.45 * k, 'oyuki'); return { z: 1.02 + 0.04 * k, fx: 160, fy: 100 }; }
    farmhouse(c, t, { night: true, lamp: 196, kids: true }); kneel(c, OYUKI, 220, 140, { arm: 'clasp' }); const nd = Math.sin(t * 3) * 3; L(c, 226, 118 + nd, 232, 114 + nd, '#e8e8f0'); sit(c, MINO, 150, 140, {});
    if (aft(S, t, 'C1', 0)) { dim(c, 0.3 * sg(t, at(S, 'C1', 0), at(S, 'C1', 2))); plate(c, 40, 48, 'だれにも、話してはならぬ', '#c8dcf8'); }
    else plate(c, 40, 48, aft(S, t, 'C0', 1) ? '少しも、年をとらない妻' : 'ある冬の晩', '#f8e8b0');
    return { z: 1.04 + 0.06 * sg(t, 0, at(S, 'C2', 0)), fx: 190, fy: 110 };
  }
};

/* ---- YA: two woodcutters — old Mosaku, young Minokichi (18); the forest two ri away; the river and its ferry; the bridges washed away ---- */
const YA = {
  name: '二人の木こり', ch: '茂作と巳之吉', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L1') { winter(c, t, { forest: true, snow: 0.2 }); robe(c, MOSAKU, 130, 146, { arm: aft(S, t, 'L1', 4) ? 'staff' : null }); robe(c, MINO, 190, 146, { arm: 'up', f: Math.floor(t * 2) % 2 }); const sw = fr(t * 0.9); if (sw < 0.15) for (let i = 0; i < 4; i++) R(c, 208 + i * 3, 104 + i * 2, 2, 2, '#c8a878'); plate(c, 40, 48, aft(S, t, 'L1', 5) ? '巳之吉　十八歳' : aft(S, t, 'L1', 4) ? '年寄りの茂作' : '武蔵の国', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L1'), fx: 160, fy: 110 }; }
    if (b === 'L2') { river(c, t, {}); boat(c, 140, 104, t); robe(c, WATA, 120, 100, { arm: 'staff', s: 0.8 }); robe(c, MOSAKU, 150, 100, { s: 0.8 }); robe(c, MINO, 168, 100, { s: 0.8 }); plate(c, 40, 48, aft(S, t, 'L2', 5) ? '大きな河と、渡し船' : '毎日かよう、遠い森', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L2'), fx: 150, fy: 100 }; }
    river(c, t, { flood: aft(S, t, 'L3', 3) }); const k = aft(S, t, 'L3', 3) ? sg(t, at(S, 'L3', 3), at(S, 'L3', 5)) : 0; c.save(); c.translate(k * 160, k * 10); c.rotate(k * 0.2); R(c, 40, 88, 220, 4, '#6c4c2c'); for (let i = 0; i < 7; i++) R(c, 50 + i * 32, 92, 3, 14, '#5c3c24'); c.restore();
    plate(c, 40, 48, k > 0 ? '洪水で、流される' : '何度も、橋を架けた', '#f8e8b0'); return { z: 1.03 + 0.03 * pk(S, t, 'L3'), fx: 160, fy: 100 };
  }
};

/* ---- YB: the blizzard — the ferryman gone, the boat on the far bank; into the hut: no fire, no window, two mats; straw coats, lying down ---- */
const YB = {
  name: '吹雪', ch: '吹雪の渡し場', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    if (b === 'L4') { river(c, t, { dusk: true, boatFar: aft(S, t, 'L4', 5), hut: 60, snow: aft(S, t, 'L4', 2) ? 1 : 0.4 }); robe(c, MOSAKU, 150, 150, { f: walk(t) }); robe(c, MINO, 180, 150, { f: walk(t + 0.3), arm: aft(S, t, 'L4', 6) ? 'point' : null }); plate(c, 40, 48, aft(S, t, 'L4', 5) ? '船は、向こう岸に' : 'ひどい吹雪', '#f8e8b0'); const s = shake(t, 0.3); return { z: 1.03 + 0.04 * pk(S, t, 'L4'), fx: 160 + s.x, fy: 110 + s.y }; }
    if (!aft(S, t, 'L5', 2)) { river(c, t, { dusk: true, boatFar: true, hut: 160, snow: 1 }); const k = sg(t, at(S, 'L5', 0), at(S, 'L5', 1) + 0.5); c.save(); c.globalAlpha = 1 - k; robe(c, MINO, lerp(240, 162, k), 150, { f: walk(t) }); c.restore(); return { z: 1.04 + 0.08 * k, fx: 160, fy: 120 }; }
    hut(c, t, { snow: 0 }); if (aft(S, t, 'L5', 8)) { lying(c, 100, 128, MOSAKU); lying(c, 220, 128, MINO); } else { robe(c, MOSAKU, 110, 132, {}); robe(c, MINO_M, 210, 132, {}); }
    plate(c, 40, 48, aft(S, t, 'L5', 9) ? 'すぐに、やむだろう' : aft(S, t, 'L5', 6) ? '蓑を着て、横に' : '火も、窓もない二畳', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L5'), fx: 160, fy: 120 };
  }
};

/* ---- YC: the night in the hut — Mosaku asleep; Minokichi awake, the wind, the river roaring, the hut rocking like a boat; colder every hour; he falls asleep shivering ---- */
const YC_ = {
  name: '小屋の夜', ch: '小屋の夜', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const p = pk(S, t, 'L6'); hut(c, t, {}); lying(c, 100, 128, MOSAKU); lying(c, 220, 128, MINO);
    if (aft(S, t, 'L6', 2) && !aft(S, t, 'L6', 14)) { E(c, 194, 126, 1.5, 1, '#f4f0ec'); }
    if (aft(S, t, 'L6', 4)) { c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const u = fr(t * 0.6 + i / 3); TX(c, ['ゴウ…', 'ヒュウ', 'ミシ…'][i], 60 + i * 80, 50 - u * 10, '#c8dcf8', 12, null); } c.restore(); }
    if (aft(S, t, 'L6', 10)) { c.save(); c.globalAlpha = 0.25 * sg(t, at(S, 'L6', 10), at(S, 'L6', 12)); R(c, 0, 0, W, H, '#8cb4e8'); c.restore(); for (let i = 0; i < 4; i++) { const yy = 46 + i * 10 + Math.sin(t * 2 + i) * 2; L(c, 50, yy, 70, yy + 2, '#c8dcf8'); } }
    if (aft(S, t, 'L6', 14)) dim(c, 0.6 * sg(t, at(S, 'L6', 14), S.dur));
    plate(c, 40, 48, aft(S, t, 'L6', 10) ? '寒さは、一刻ごとに' : aft(S, t, 'L6', 6) ? '海の上の船のように' : aft(S, t, 'L6', 2) ? '眠れない巳之吉' : '茂作は、すぐに眠った', '#f8e8b0');
    const s = shake(t, aft(S, t, 'L6', 7) ? 0.6 : 0.2); return { z: 1.05 + 0.05 * p, fx: 190 + s.x, fy: 130 + s.y };
  }
};

/* ---- YD: the white woman — snow on his face; the door forced open; a woman all in white in the snow-light; she breathes on Mosaku, the breath like bright white smoke; she turns, bends low over Minokichi, smiles ---- */
const YD = withCuts({
  name: '白い女', ch: '白い着物の女', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9']);
    if (b === 'L7') { const op = sg(t, at(S, 'L7', 3), at(S, 'L7', 4) + 0.6), w = sg(t, at(S, 'L7', 6), at(S, 'L7', 7) + 0.4); hut(c, t, { open: op, snow: op }); lying(c, 100, 128, MOSAKU); lying(c, 220, 128, MINO); if (w > 0) { c.save(); c.globalAlpha = w; robe(c, YUKI, 222, 124, {}); glow(c, 222, 96, 40, 50, '#e8f0ff', 0.3); c.restore(); } if (aft(S, t, 'L7', 8)) plate(c, 40, 48, '全身、白い着物の女', '#e8f0ff'); return { z: 1.04 + 0.1 * w, fx: 200, fy: 110 }; }
    if (b === 'L8') { hut(c, t, { open: 1, snow: 0.6 }); lying(c, 100, 128, MOSAKU, { ice: aft(S, t, 'L8', 4) }); lying(c, 220, 128, MINO); robe(c, YUKI, 128, 132, { pose: 'bow', flip: true }); if (aft(S, t, 'L8', 2)) { breathStream(c, 116, 110, 80, 126, t, 1); glow(c, 90, 124, 30, 16, '#e8f0ff', 0.3); } if (aft(S, t, 'L8', 4)) plate(c, 40, 48, '白い煙のような息', '#e8f0ff'); return { z: 1.08 + 0.06 * pk(S, t, 'L8'), fx: 120, fy: 120 }; }
    // L9: she turns to him; the face comes down, close
    if (!aft(S, t, 'L9', 5)) { hut(c, t, { open: 1, snow: 0.6 }); lying(c, 100, 128, MOSAKU, { ice: true }); lying(c, 220, 128, MINO); robe(c, YUKI, 236, 132, { pose: 'bow' }); if (aft(S, t, 'L9', 3)) plate(c, 40, 48, '声が、出ない', '#e8f0ff'); return { z: 1.08 + 0.05 * pk(S, t, 'L9'), fx: 220, fy: 120 }; }
    const k = sg(t, at(S, 'L9', 5), at(S, 'L9', 8)); closeUp(c, t, yukiFace({ blink: blinkOf(t, 7) }), { bg: ['#0c1428', '#5c7ca8'], glow: '#e8f0ff', s: 2.6 + 1.4 * k, talk: false }); snowfall(c, t, 40, 5, 30, 26, '#f4f8ff');
    if (aft(S, t, 'L9', 11)) plate(c, 40, 48, '美しい', '#e8f0ff'); else if (aft(S, t, 'L9', 8)) plate(c, 40, 48, '目は、恐ろしい', '#e8f0ff');
    return { z: 1.02, fx: 160, fy: 100 };
  }
}, [['YK1', YC], ['YK2', (c, t, S) => { YC(c, t); if (aft(S, t, 'YK2', 12)) { dim(c, 0.2); plate(c, 40, 48, '話したら、殺します', '#f8c8d8'); } return { z: 1.02 + 0.04 * pk(S, t, 'YK2'), fx: 160, fy: 100 }; }]]);

/* ---- YE: gone — she leaves by the door; nothing outside but snow; the door propped shut; a dream? "Mosaku-san"; no answer; his face is ice ---- */
const YE = withCuts({
  name: '氷', ch: '消えた女', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12']);
    if (b === 'L10') { if (!aft(S, t, 'L10', 6)) { hut(c, t, { open: 1, snow: 1 }); lying(c, 100, 128, MOSAKU, { ice: true }); lying(c, 220, 128, MINO); const k = sg(t, at(S, 'L10', 1), at(S, 'L10', 2) + 0.8); c.save(); c.globalAlpha = 1 - k; robe(c, YUKI, lerp(150, 224, k), 132, { f: walk(t) }); c.restore(); return { z: 1.04, fx: 170, fy: 120 }; } winter(c, t, { night: true, snow: 1 }); R(c, 0, 0, 40, H, '#1c1814'); R(c, 280, 0, 40, H, '#1c1814'); plate(c, 40, 48, '姿は、どこにもない', '#e8f0ff'); return { z: 1.04 + 0.05 * pk(S, t, 'L10'), fx: 160, fy: 110 }; }
    if (b === 'L11') { hut(c, t, { open: 0 }); for (let i = 0; i < 3; i++) L(c, 186 + i * 6, 130, 206 + i * 12, 46, '#6c4c2c', 3); lying(c, 100, 128, MOSAKU, { ice: true }); robe(c, MINO, 176, 132, { arm: 'reach' }); plate(c, 40, 48, aft(S, t, 'L11', 5) ? '夢だったのか' : '戸を、押さえる', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L11'), fx: 160, fy: 120 }; }
    hut(c, t, {}); dim(c, 0.3); lying(c, 100, 128, MOSAKU, { ice: aft(S, t, 'L12', 5) }); kneel(c, MINO, 136, 132, { arm: 'reach' });
    if (aft(S, t, 'L12', 5)) { glow(c, 74, 126, 26, 16, '#c8dcf8', 0.4); plate(c, 40, 48, '茂作の顔は、氷', '#c8dcf8'); }
    return { z: 1.06 + 0.1 * pk(S, t, 'L12'), fx: 100, fy: 130 };
  }
}, [['MI1', MCW]]);

/* ---- YF: dawn — the storm over; the ferryman finds them; long in bed; he never speaks of the woman; back to the forest, his mother sells the wood ---- */
const YF = {
  name: '明け方', ch: '明け方', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14']);
    if (b === 'L13') { if (!aft(S, t, 'L13', 6)) { river(c, t, { hut: 150 }); VG(c, 0, 0, W, 30, ['#d8a890', '#e8c8b0']); robe(c, WATA, 196, 150, { arm: 'reach', flip: true, expr: 'shock' }); plate(c, 40, 48, aft(S, t, 'L13', 3) ? '戻ってきた渡し守' : '吹雪は、やんだ', '#f8e8b0'); return { z: 1.03 + 0.04 * pk(S, t, 'L13'), fx: 160, fy: 110 }; } farmhouse(c, t, {}); R(c, 60, 118, 70, 14, '#c8c0b0'); E(c, 62, 118, 6, 5, MINO.skin); robe(c, HAHA, 150, 132, { pose: 'kneel', expr: 'sad' }); plate(c, 40, 48, '長いあいだ、寝こんだ', '#f8e8b0'); return { z: 1.04, fx: 120, fy: 120 }; }
    if (!aft(S, t, 'L14', 6)) { farmhouse(c, t, {}); sit(c, MINO, 120, 132, { expr: 'sad' }); robe(c, HAHA, 190, 132, { pose: 'kneel', flip: true }); plate(c, 40, 48, aft(S, t, 'L14', 3) ? 'だれにも、言わなかった' : '茂作の死', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L14'), fx: 150, fy: 120 }; }
    winter(c, t, { forest: true, village: true, snow: 0.1 }); const k = sg(t, at(S, 'L14', 8), at(S, 'L14', 11) + 1); robe(c, MINO, lerp(300, 140, k), 146, { f: walk(t) }); R(c, lerp(300, 140, k) - 12, 100, 14, 22, '#7c5c34'); for (let i = 0; i < 4; i++) L(c, lerp(300, 140, k) - 12, 102 + i * 5, lerp(300, 140, k) + 2, 102 + i * 5, '#5c3c1c'); if (aft(S, t, 'L14', 12)) robe(c, HAHA, 90, 146, { arm: 'point' });
    plate(c, 40, 48, aft(S, t, 'L14', 12) ? '母が、売った' : '毎朝、ひとりで森へ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- YG (midpoint): the next winter — on the road home he overtakes a girl: tall, slender, lovely, a voice like a songbird; "My name is Yuki"; walking in silence; by the village they like each other ---- */
const YG = withCuts({
  name: '出会い', ch: 'お雪', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17']);
    if (b === 'L15') { winter(c, t, { dusk: true, forest: true }); const k = sg(t, at(S, 'L15', 2), at(S, 'L15', 5) + 0.6); robe(c, OYUKI, 190, 146, { f: walk(t) }); robe(c, MINO, lerp(40, 160, k), 146, { f: walk(t + 0.3) }); if (aft(S, t, 'L15', 6)) glow(c, 190, 110, 30, 40, '#e8f0ff', 0.15); plate(c, 40, 48, aft(S, t, 'L15', 9) ? '歌う鳥のような声' : aft(S, t, 'L15', 5) ? 'ひとりの若い娘' : '次の年の冬', '#f8e8b0'); return { z: 1.04 + 0.06 * pk(S, t, 'L15'), fx: 170, fy: 110 }; }
    winter(c, t, { dusk: true, village: b === 'L17' }); const x0 = 120 + (t % 40) * 0; robe(c, MINO, 140, 146, { f: walk(t), flip: true }); robe(c, OYUKI, 176, 146, { f: walk(t + 0.3), flip: true, expr: b === 'L16' && aft(S, t, 'L16', 7) ? 'smile' : 'normal' });
    for (let i = 0; i < 6; i++) { const u = fr(t * 0.2 + i / 6); R(c, 320 - u * 340, 150 + (i % 2) * 6, 4, 1, '#c8d4e0'); } // the road moves past
    if (b === 'L16') plate(c, 40, 48, aft(S, t, 'L16', 7) ? 'だれもいない' : '見れば見るほど、美しい', '#f8e8b0');
    else plate(c, 40, 48, aft(S, t, 'L17', 3) ? '目も口ほどに、ものを言う' : '言葉もなく、歩く', '#f8e8b0');
    return { z: 1.04 + 0.03 * Math.sin(t * 0.3), fx: 160, fy: 110 };
  }
}, [['OY1', OC], ['MI2', MC]]);

/* ---- YH: the bride — his mother welcomes her; Edo is put off, then forgotten; she stays as his wife; the mother dies praising her; ten children, all very white ---- */
const YH = {
  name: '嫁', ch: '巳之吉の嫁', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    if (b === 'L18') { farmhouse(c, t, {}); robe(c, HAHA, 220, 132, { arm: 'reach', flip: true, expr: 'smile' }); robe(c, OYUKI, 160, 132, { pose: aft(S, t, 'L18', 4) ? 'bow' : 'stand' }); robe(c, MINO, 110, 132, {}); if (aft(S, t, 'L18', 7)) { R(c, 186, 120, 20, 6, '#8c2c1c'); for (let i = 0; i < 3; i++) { const u = fr(t * 0.5 + i / 3); c.save(); c.globalAlpha = 0.4 * (1 - u); E(c, 196, 114 - u * 14, 2, 2, '#f4f4f0'); c.restore(); } } plate(c, 40, 48, aft(S, t, 'L18', 6) ? '温かい食事' : 'しばらく、休んでいけ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L19') { farmhouse(c, t, {}); kneel(c, HAHA, 210, 132, { flip: true, expr: 'smile' }); kneel(c, OYUKI, 160, 132, {}); kneel(c, MINO, 112, 132, {}); if (aft(S, t, 'L19', 9)) stamp(c, t, at(S, 'L19', 9), 160, 70, '巳之吉の嫁', 110, '#c84c5c'); else plate(c, 40, 48, aft(S, t, 'L19', 6) ? '江戸へは、行かなかった' : '立ち居振る舞い', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L19'), fx: 160, fy: 120 }; }
    if (!aft(S, t, 'L20', 7)) { farmhouse(c, t, { night: true, lamp: 260 }); R(c, 90, 118, 80, 14, '#c8c0b0'); E(c, 92, 118, 6, 5, HAHA.skin); R(c, 88, 112, 8, 4, HAHA.hair); kneel(c, OYUKI, 196, 132, { expr: 'sad', flip: true }); kneel(c, MINO, 230, 132, { expr: 'sad', flip: true }); plate(c, 40, 48, aft(S, t, 'L20', 2) ? '五年ほどたって' : '良い嫁', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    farmhouse(c, t, {}); const n = Math.min(10, 1 + Math.floor(sg(t, at(S, 'L20', 8), at(S, 'L20', 10) + 0.5) * 10)); for (let i = 0; i < n; i++) robe(c, KID(i), 50 + i * 24, 140 + (i % 2) * 4, { s: 0.65, f: Math.floor(t * 3 + i) % 4 }); kneel(c, OYUKI, 160, 120, { s: 0.9 });
    plate(c, 40, 48, aft(S, t, 'L20', 12) ? '色の、とても白い子どもたち' : '十人の子ども', '#f8e8b0'); return { z: 1.03 + 0.03 * pk(S, t, 'L20'), fx: 160, fy: 120 };
  }
};

/* ---- YI: never aging — the village women grow old fast; O-Yuki, mother of ten, looks as she did the day she came ---- */
const YI = {
  name: '年をとらない', ch: '年をとらない妻', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    winter(c, t, { village: true, snow: 0.15 }); const k = sg(t, at(S, 'L21', 4), at(S, 'L21', 6));
    for (let i = 0; i < 3; i++) robe(c, i === 1 ? HAHA : { ...HAHA, id: 'vw' + i, robe: ['#5c5c44', '#6c4c4c', '#4c5c5c'][i], hair: k > 0.5 ? '#b8b8b0' : '#2c2c2c', old: k > 0.5 }, 70 + i * 34, 146, { arm: i === 0 ? 'point' : null, flip: false });
    robe(c, OYUKI, 230, 146, {}); if (aft(S, t, 'L21', 6)) { glow(c, 230, 106, 34, 46, '#e8f0ff', 0.25 + 0.05 * Math.sin(t * 3)); for (let i = 0; i < 6; i++) { const u = fr(t * 0.4 + i / 6); c.save(); c.globalAlpha = 0.6 * (1 - u); R(c, 220 + hash(i) * 20, 120 - u * 40, 1, 1, '#f4f8ff'); c.restore(); } }
    plate(c, 40, 48, aft(S, t, 'L21', 8) ? '来た日と、同じ顔' : aft(S, t, 'L21', 4) ? '農家の女は、早く年をとる' : '不思議な人', '#f8e8b0');
    return { z: 1.04 + 0.05 * pk(S, t, 'L21'), fx: 170, fy: 110 };
  }
};

/* ---- YJ: the lamp — the children asleep; O-Yuki sewing by the andon; "you look like a woman I saw when I was eighteen"; "tell me"; the hut, the white woman, Mosaku; "a dream, or a Yuki-onna?" ---- */
const YJ = withCuts({
  name: '行燈', ch: '行燈の下で', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23']);
    if (b === 'L23' && aft(S, t, 'L23', 3)) { // the remembered night, faded like an old picture
      hut(c, t, { open: 1, snow: 0.8 }); lying(c, 100, 128, MOSAKU, { ice: aft(S, t, 'L23', 9) }); lying(c, 220, 128, MINO); robe(c, YUKI, 236, 132, { pose: 'bow' }); c.save(); c.globalAlpha = 0.35; R(c, 0, 0, W, H, '#8c7c5c'); c.restore();
      plate(c, 40, 48, aft(S, t, 'L23', 9) ? 'ものも言わずに死んだ茂作' : aft(S, t, 'L23', 6) ? 'かがみこんだ、白い女' : '渡し守の小屋の夜', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L23'), fx: 180, fy: 120 };
    }
    farmhouse(c, t, { night: true, lamp: 196, kids: true }); kneel(c, OYUKI, 220, 132, {}); const nd = Math.sin(t * 3) * 3; L(c, 226, 118 + nd, 232, 114 + nd, '#e8e8f0'); sit(c, MINO, 150, 132, {});
    plate(c, 40, 48, b === 'L23' ? '目を、上げずに' : '子どもたちが寝たあと', '#f8e8b0'); return { z: 1.04 + 0.04 * Math.sin(t * 0.3), fx: 190, fy: 120 };
  }
}, [['MI3', MCO], ['OY2', (c, t, S) => { closeUp(c, t, oyukiFace({ blink: 2 }), { bg: ['#1c140c', '#5c442c'], spk: 'oyuki', glow: '#f8d888' }); return { z: 1.03, fx: 160, fy: 100 }; }], ['MI4', (c, t, S) => { MCO(c, t); if (aft(S, t, 'MI4', 15)) plate(c, 40, 48, '雪女だったのか', '#e8f0ff'); return { z: 1.03 + 0.04 * pk(S, t, 'MI4'), fx: 160, fy: 100 }; }]]);

/* ---- YK: the truth — she throws down her sewing, stands, bends over him and screams: "It was I — Yuki"; only the sleeping children spare him; "take care of them" ---- */
const YK = withCuts({
  name: '正体', ch: 'それは、私', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const k = sg(t, at(S, 'L24', 1), at(S, 'L24', 4)); farmhouse(c, t, { night: true, lamp: 196, kids: true });
    sit(c, MINO, 150, 132, { expr: aft(S, t, 'L24', 4) ? 'shock' : 'normal' }); { const ox = lerp(220, 172, k), lean = aft(S, t, 'L24', 4) ? -0.28 * sg(t, at(S, 'L24', 4), at(S, 'L24', 4) + 0.6) : 0; c.save(); c.translate(ox, 132); c.rotate(lean); c.translate(-ox, -132); robe(c, OYUKI, ox, 132, { pose: aft(S, t, 'L24', 4) ? 'bow' : k > 0.3 ? 'stand' : 'kneel', flip: true }); c.restore(); } if (k > 0) { L(c, 236, 132 - 6 * (1 - k), 246, 134, '#c8c0b0'); }
    if (aft(S, t, 'L24', 5)) { dim(c, 0.3 * sg(t, at(S, 'L24', 5), S.dur)); glow(c, 176, 110, 40, 50, '#e8f0ff', 0.3); }
    return { z: 1.05 + 0.1 * k, fx: 170, fy: 120, ...shake(t, aft(S, t, 'L24', 6) ? 0.5 : 0) };
  }
}, [['OY3', (c, t, S) => { turnFace(c, t, sg(t, at(S, 'OY3', 1), at(S, 'OY3', 4)), 'yukionna'); if (aft(S, t, 'OY3', 4)) plate(c, 40, 30, 'それは、私でした', '#e8f0ff'); const s = shake(t, aft(S, t, 'OY3', 8) ? 0.6 : 0.2); return { z: 1.03 + 0.04 * pk(S, t, 'OY3'), fx: 160 + s.x, fy: 100 + s.y }; }],
    ['OY4', (c, t, S) => { YC(c, t); if (aft(S, t, 'OY4', 1)) plate(c, 40, 30, '子どもたちを、大事に', '#e8f0ff'); return { z: 1.03, fx: 160, fy: 100 }; }]]);

/* ---- YL: the mist — her voice thins like the wind; a shining white mist rises to the ridge beam and shivers out through the smoke-hole; never seen again ---- */
const YL = {
  name: '白い霞', ch: '白い霞', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26']);
    farmhouse(c, t, { night: true, lamp: 196, kids: true, smoke: true }); sit(c, MINO, 150, 132, { expr: b === 'L26' ? 'sad' : 'shock' });
    if (b === 'L25') { const a = 1 - sg(t, at(S, 'L25', 1), at(S, 'L25', 4)); if (a > 0) { c.save(); c.globalAlpha = a; robe(c, YUKI, 190, 132, {}); c.restore(); } const m = sg(t, at(S, 'L25', 4), at(S, 'L25', 8)); if (m > 0) { const y = lerp(100, 4, m), x = lerp(190, 160, m); mist(c, x, y, t, Math.min(1, m * 3) * (1 - sg(t, at(S, 'L25', 8), S.dur)), 26 - m * 12); } plate(c, 40, 48, aft(S, t, 'L25', 7) ? '煙出しの穴から' : aft(S, t, 'L25', 4) ? '輝く白い霞' : '風の叫びのように', '#e8f0ff'); return { z: 1.04 + 0.06 * m, fx: 170, fy: lerp(120, 70, m) }; }
    snowfall(c, t, 20, 9, 10, 10, '#f4f8ff'); plate(c, 40, 48, 'もう、もどらない', '#e8f0ff'); return { z: 1.06 + 0.04 * pk(S, t, 'L26'), fx: 150, fy: 110 };
  }
};

/* ---- YM: the end — she spared the husband who broke his word; what she left was "take care of the children"; a snowy morning, the father and ten children; next: "The Nose" ---- */
const YM = {
  name: '雪女', ch: 'おわりに', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    winter(c, t, { village: true, snow: 0.35 }); robe(c, MINO, 150, 146, {}); for (let i = 0; i < 10; i++) robe(c, KID(i), 70 + i * 20 + (i > 3 ? 30 : 0), 150 + (i % 2) * 3, { s: 0.6, f: Math.floor(t * 2 + i) % 4 });
    if (aft(S, t, 'L27', 8)) plate(c, 40, 48, '次回　鼻（芥川龍之介）', '#f8e8b0'); else if (aft(S, t, 'L27', 3)) plate(c, 40, 48, '残していった、ひとこと', '#e8f0ff');
    return { z: 1.03 + 0.03 * pk(S, t, 'L27'), fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '白い息', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { hut(c, t, { open: 1, snow: 0.8 }); lying(c, 100, 128, MOSAKU, { ice: aft(S, t, 'S1', 3) }); lying(c, 220, 128, MINO); robe(c, YUKI, 128, 132, { pose: 'bow', flip: true }); if (aft(S, t, 'S1', 2)) breathStream(c, 116, 110, 80, 126, t, 1); return { z: 1.2 + 0.1 * sg(t, 0, S.dur), fx: 120, fy: 120 }; } };
const SST = { name: '約束', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { YC(c, t); return { z: 1.03 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SS2 = { name: '冬の晩', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (aft(S, t, 'S2', 4)) { hut(c, t, { open: 1, snow: 1 }); lying(c, 100, 128, MOSAKU); lying(c, 220, 128, MINO); return { z: 1.15, fx: 160, fy: 120 }; } farmhouse(c, t, { night: true, lamp: 196, kids: true }); kneel(c, OYUKI, 220, 132, {}); sit(c, MINO, 150, 132, {}); return { z: 1.2 + 0.1 * sg(t, 0, S.dur), fx: 190, fy: 120 }; } };

/* slow camera drift so that no shot stands still */
[YZ, YA, YB, YC_, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + (r.x || 0) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + (r.y || 0) + Math.sin(t * 0.17) * 3 }); }; });
