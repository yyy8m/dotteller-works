/* ================= 文庫 #029 駈込み訴え: scenes ================= */
// the man telling it all, kneeling in the hall before the official (cut to whenever the frame needs it)
function hall(c, t, o = {}) { office(c, t, { inside: true }); kneel(c, OTOKO, 120, 140, { f: -1, arm: o.arm || null }); if (o.dim) dim(c, o.dim); }

/* ---- JZ: cold open — a man runs in at night; "he is cruel, kill him"; he knows where; the master; why sell him ---- */
const JZ = {
  name: '駈け込む男', ch: '訴え', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { bgF(c, '#06040a', t); bigFace(c, t, otokoFace({ grim: true }), 160, 100, 2.6); plate(c, 40, 44, 'なぜ、師を売るのか', '#f8c8a0'); return { z: 1.03 + 0.04 * sg(t, S.t3, S.dur), fx: 160, fy: 100 }; }
    if (t > S.t2) { hall(c, t, { arm: 'point' }); plate(c, 40, 44, '居所を、知っている', '#f8e8b0'); if (after(S, t, 'C2', 2)) plate(c, 40, 68, 'あの人は、男の師', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 150 }; }
    if (t > S.t1) { hall(c, t, { arm: 'up' }); plate(c, 40, 44, '「あの人は、酷い」', '#f8c8c8'); return { z: 1.04 + 0.03 * sg(t, S.t1, S.t2), fx: 140, fy: 150 }; }
    office(c, t, {}); const k = sg(t, at(S, 'C0', 1), lastSe(S)); robe(c, OTOKO, lerp(-10, 160, k), 140, { f: step(t), s: 1.3 }); if (after(S, t, 'C0', 0)) plate(c, 40, 44, '夜ふけの役所', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 120 };
  }
};

/* ---- JA: one night from the Bible, told only as one man's long plea ---- */
const JA = {
  name: '聖書の夜', ch: '物語', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) { bgF(c, '#140c08', t); scroll(c, t, 160, 104); glow(c, 160, 104, 120, 60, '#f8c060', 0.12); plate(c, 40, 44, '聖書に書かれた、ある夜', '#f8e8b0'); if (after(S, t, 'L1', 2)) plate(c, 40, 68, 'ひとりの男の、長い訴え', '#f8c8a0'); return { z: 1.02 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 104 }; }
};

/* ---- JB: "he is my master — the same age as I, thirty-four"; following behind, carrying everything ---- */
const JB = {
  name: '師と私', ch: '師', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L3', 0)) { road(c, t, {}); robe(c, ANO, 230, 150, { f: step(t), flip: true }); for (let i = 0; i < 3; i++) robe(c, DISC[i], 196 + i * 0 + 60 + i * 18, 154, { f: step(t + i), flip: true, s: 0.9 }); robe(c, OTOKO, 120, 154, { f: step(t + 0.3), flip: true }); bag(c, 104, 130); plate(c, 40, 44, 'こき使われて来た', '#f8c8a0'); return { z: 1.03, fx: 170, fy: 160 }; }
    bgF(c, '#0c0806', t); blit(c, anohitoFace({}), 220, 100, 24, 24, { s: 2 }); blit(c, otokoFace({}), 100, 100, 24, 24, { s: 2 }); plate(c, 40, 44, '私の師。私の主', '#f8e8b0'); if (after(S, t, 'L2', 2)) plate(c, 40, 68, '同じ年、三十四', '#f8c8a0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- JC: keeping the purse; five loaves and two fish; the other disciples; and yet — beautiful ---- */
const JC = {
  name: '財布', ch: '財布', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6', 'L7']);
    if (b === 'L7') { seaside(c, t); robe(c, ANO, 170, 154, { f: 0, s: 1.4 }); glow(c, 170, 150, 50, 60, '#f8f0c8', 0.18); plate(c, 40, 44, 'それでも、美しい人', '#f8e8b0'); return { z: 1.03 + 0.03 * pk(S, t, 'L7'), fx: 170, fy: 150 }; }
    if (b === 'L6') { seaside(c, t); for (let i = 0; i < 4; i++) robe(c, i === 0 ? PETER : DISC[i + 1], 80 + i * 50, 154, { f: 0 }); plate(c, 40, 44, 'ペテロ、ヤコブ、ヨハネ…', '#f8e8b0'); if (after(S, t, 'L6', 2)) plate(c, 40, 68, '天国を夢見る、あほう', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 160 }; }
    if (b === 'L5') { bgF(c, '#2c2014', t); loaves(c, 120, 110); plate(c, 40, 44, 'パン五つ、魚二つ', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 68, '「みなに食物を」', '#f8c8a0'); return { z: 1.05, fx: 160, fy: 116 }; }
    bgF(c, '#1c140c', t); bag(c, 160, 110); coins(c, 160, 136, 12, t, { spread: 60 }); robe(c, OTOKO, 90, 150, { f: 0, arm: 'reach', flip: true }); plate(c, 40, 44, 'お金の世話', '#f8e8b0'); if (after(S, t, 'L4', 2)) plate(c, 40, 68, '着物も、食べ物も', '#f8e8b0');
    return { z: 1.03, fx: 150, fy: 120 };
  }
};

/* ---- JD: spring by the sea; he says the man's name; "your loneliness — I know"; "only you need understand me" ---- */
const JD = {
  name: '海辺', ch: '海辺', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10']);
    if (b === 'L10') { seaside(c, t); dim(c, 0.25, '#2c1c14'); bigFace(c, t, otokoFace({ tear: true }), 160, 100, 2.4); plate(c, 40, 44, 'あなたお一人さえ', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    seaside(c, t); const k = b === 'L8' ? sg(t, at(S, 'L8', 0), lastSe(S)) : 1; robe(c, ANO, lerp(80, 150, k), 150, { f: b === 'L8' ? step(t) : 0, arm: b === 'L9' ? 'reach' : null, flip: b === 'L9' }); robe(c, OTOKO, lerp(40, 210, k), 150, { f: b === 'L8' ? step(t + 0.4) : 0, flip: b === 'L9' });
    if (b === 'L8') plate(c, 40, 44, 'ある春の日、海辺', '#f8e8b0'); else plate(c, 40, 44, '「寂しさは、誰にでも」', '#f8e8b0');
    return { z: 1.03, fx: 170, fy: 150 };
  }
};

/* ---- JE: the man's dream — leave them all, live quietly with him; the village, old parents, the peach orchard; "Peter has no orchard" ---- */
const JE = {
  name: '桃畑の夢', ch: '夢', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13', 'L14', 'L15']);
    if (b === 'L15') { bgF(c, '#0c0806', t); bigFace(c, t, otokoFace({ grim: true }), 160, 100, 2.4); plate(c, 40, 44, '天国も、神も信じない', '#f8c8a0'); if (after(S, t, 'L15', 2)) plate(c, 40, 68, 'あの人の美しさだけを', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L14') { seaside(c, t); robe(c, ANO, 160 + 80 * sg(t, at(S, 'L14', 1), lastSe(S)), 150, { f: step(t), flip: false }); robe(c, OTOKO, 90, 150, { f: 0 }); plate(c, 40, 44, 'ひとりごとのように', '#f8e8b0'); if (after(S, t, 'L14', 2)) plate(c, 40, 68, '二人の夢は、違う', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 150 }; }
    if (b === 'L13') { seaside(c, t); robe(c, ANO, 180, 150, { f: 0, flip: true }); robe(c, OTOKO, 120, 150, { f: 0 }); plate(c, 40, 44, '「おまえには、桃の畠」', '#f8e8b0'); return { z: 1.04, fx: 150, fy: 150 }; }
    village(c, t); robe(c, FATHER, 60, 150, { f: 0, flip: true }); robe(c, MOTHER, 84, 150, { f: 0, flip: true }); if (b === 'L12') { plate(c, 40, 44, '小さい家と、桃畑', '#f8e8b0'); if (after(S, t, 'L12', 2)) plate(c, 40, 68, '春には、桃の花', '#f8c8d8'); return { z: 1.03, fx: 160, fy: 130 }; }
    robe(c, OTOKO, 150, 154, { f: 0, flip: true }); robe(c, ANO, 180, 154, { f: 0, flip: true }); plate(c, 40, 44, '男の、ひそかな夢', '#f8e8b0'); if (after(S, t, 'L11', 2)) plate(c, 40, 68, '二人で、静かに暮らす', '#f8c8a0');
    return { z: 1.02 + 0.03 * pk(S, t, 'L11'), fx: 160, fy: 140 };
  }
};

/* ---- JF: six days before, Bethany — Mary's costly oil on his head, his feet dried with her hair; "300 denarii!"; "for my burial"; his cheek flushed; jealousy; the dark thought ---- */
const JF = {
  name: 'ベタニヤの香油', ch: '香油', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L19', 'L20', 'L21', 'L22']);
    if (b === 'L22') { bgF(c, '#06040a', t); bigFace(c, t, otokoFace({ grim: true }), 160, 100, 2.4); dim(c, 0.2 + 0.3 * pk(S, t, 'L22'), '#1c0408'); plate(c, 40, 44, '恐ろしい考え', '#f8c8c8'); return { z: 1.03 + 0.05 * pk(S, t, 'L22'), fx: 160, fy: 96 }; }
    if (b === 'L21') { bgF(c, '#140808', t); bigFace(c, t, otokoFace({ grim: true }), 160, 100, 2.4); plate(c, 40, 44, '口惜しい', '#f8c8c8'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, 'ジェラシィ', '#f8a080'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L20') { bgF(c, '#2c2014', t); blit(c, anohitoFace({}), 160, 100, 24, 24, { s: 2.4 }); E(c, 146, 112, 4, 2, 'rgba(232,120,120,0.5)'); E(c, 174, 112, 4, 2, 'rgba(232,120,120,0.5)'); plate(c, 40, 44, '頬は、少し赤らみ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    room(c, t, {}); sit(c, ANO, 140, 144, { f: 0, flip: true }); sit(c, DISC[1], 230, 144, { f: 0, flip: true }); sit(c, DISC[3], 260, 146, { f: 0, flip: true });
    if (b === 'L16') { robe(c, MARY, 90, 150, { f: 0, arm: 'reach' }); oilJar(c, 104, 106, {}); plate(c, 40, 44, 'ベタニヤの村', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 40, 68, '高価な香油の壺', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 150 }; }
    if (b === 'L17') { kneel(c, MARY, 112, 150, { f: 0 }); oilJar(c, 130, 96, { tilt: 1.4, pour: !after(S, t, 'L17', 2) }); plate(c, 40, 44, '頭に油を注ぎ', '#f8e8b0'); if (after(S, t, 'L17', 2)) plate(c, 40, 68, '髪で、足を拭う', '#f8e8b0'); return { z: 1.05, fx: 130, fy: 160 }; }
    kneel(c, MARY, 112, 150, { f: 0 }); robe(c, OTOKO, 200, 150, { f: 0, arm: b === 'L18' ? 'point' : null, flip: true });
    if (b === 'L18') { plate(c, 40, 44, '「三百デナリもする」', '#f8c8a0'); return { z: 1.04, fx: 170, fy: 150 }; }
    plate(c, 40, 44, '「葬いの備え」', '#f8e8b0'); return { z: 1.04, fx: 140, fy: 150 };
  }
};

/* ---- JG: into Jerusalem on an old donkey; garments and palm branches, Hosanna; "cut the flower before it wilts" ---- */
function donkey(c, x, y, t) { const b = Math.round(Math.sin(t * 8)); E(c, x, y - 18 + b, 16, 8, '#8c8478'); R(c, x + 10, y - 32 + b, 6, 14, '#8c8478'); E(c, x + 16, y - 32 + b, 7, 5, '#8c8478'); R(c, x + 12, y - 40 + b, 2, 6, '#7c746c'); R(c, x + 16, y - 40 + b, 2, 6, '#7c746c'); for (const lx of [-10, -4, 6, 12]) R(c, x + lx, y - 12, 2, 12 - (Math.floor(t * 6 + lx) % 2), '#6c645c'); }
const JG = {
  name: 'エルサレム入城', ch: '入城', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L25', 0)) { bgF(c, '#0c0608', t); bigFace(c, t, otokoFace({ grim: true }), 160, 100, 2.4); plate(c, 40, 44, '花は、しぼまぬうちに', '#f8c8c8'); if (after(S, t, 'L25', 2)) plate(c, 40, 68, '美しい間に、剪る', '#f8a080'); return { z: 1.04, fx: 160, fy: 100 }; }
    road(c, t, { cloth: after(S, t, 'L24', 0) }); const k = sg(t, at(S, 'L23', 1), lastSe(S)); donkey(c, lerp(40, 160, k), 154, t); robe(c, ANO, lerp(38, 158, k), 136, { pose: 'sit', f: 0, flip: false, s: 0.9 });
    if (after(S, t, 'L24', 0)) for (let i = 0; i < 6; i++) robe(c, DISC[i], 220 + (i % 3) * 30, 150 + Math.floor(i / 3) * 14, { f: 0, arm: Math.sin(t * 6 + i) > 0 ? 'up' : null, flip: true, s: 0.9 });
    if (!after(S, t, 'L24', 0)) { plate(c, 40, 44, 'エルサレムへ', '#f8e8b0'); if (after(S, t, 'L23', 2)) plate(c, 40, 68, '老いぼれた驢馬', '#f8e8b0'); } else { plate(c, 40, 44, '「ホサナ」', '#f8e8b0'); if (after(S, t, 'L24', 2)) plate(c, 40, 68, '棕櫚の枝と着物', '#f8e8b0'); }
    return { z: 1.03, fx: 160, fy: 150 };
  }
};

/* ---- JH: in the temple, tables overturned; the priests decide to kill him: thirty silver to whoever tells where; "he will die anyway — better by my hand" ---- */
const JH = {
  name: '銀三十', ch: '宮', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28']);
    if (b === 'L28') { hall(c, t, { arm: 'clasp', dim: 0.15 }); plate(c, 40, 44, 'どうせ死ぬのだ', '#f8c8c8'); if (after(S, t, 'L28', 2)) plate(c, 40, 68, '私が、それをしよう', '#f8a080'); return { z: 1.04, fx: 140, fy: 150 }; }
    if (b === 'L27') { temple(c, t); dim(c, 0.4, '#140c08'); for (let i = 0; i < 3; i++) robe(c, PRIEST, 200 + i * 30, 150, { f: 0, flip: true }); coins(c, 120, 120, 30, t, { spread: 50 }); plate(c, 40, 44, '祭司長たちの決め事', '#f8e8b0'); if (after(S, t, 'L27', 1)) plate(c, 40, 68, '居所を知らせたら、銀三十', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 150 }; }
    temple(c, t); const k = sg(t, at(S, 'L26', 1), at(S, 'L26', 1) + 0.6); table(c, 120, 144, { over: k * 1.6 }); table(c, 210, 148, { over: -k * 1.5 }); coins(c, 160, 150, 16, t, { spread: 120, fly: 1 - k }); robe(c, ANO, 160, 150, { f: 0, arm: 'up' });
    for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; R(c, 60 + i * 60 + u * 20, 120 - u * 80, 6, 3, '#f0f0f0'); }
    plate(c, 40, 44, '両替の台を、打ち倒す', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 150 };
  }
};

/* ---- JI (the turn): the feast night, the upper room; he washes their feet one by one; the man sobs and repents; his feet washed too — "heaven";
   Peter: "then my hands and head too"; he laughs, then closes his eyes: "if only all were clean" ---- */
function supper(c, t, o = {}) { room(c, t, { upper: true }); for (let i = 0; i < 6; i++) sit(c, i === 1 ? PETER : DISC[i], 50 + i * 44 + (i > 2 ? 30 : 0), 126, { f: 0, flip: i > 2 }); }
const JI = {
  name: '足を洗う', ch: '最後の夜', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32', 'L33', 'L34', 'L35', 'L36', 'L37', 'L38', 'L39']);
    if (b === 'L39') { bgF(c, '#06040a', t); bigFace(c, t, otokoFace({ grim: true }), 160, 100, 2.6); dim(c, 0.3 * pk(S, t, 'L39'), '#2c0408'); plate(c, 40, 44, '売ろう。売ろう', '#f8a080'); if (after(S, t, 'L39', 2)) plate(c, 40, 68, '私も、共に死ぬ', '#f8c8c8'); return { z: 1.04 + 0.04 * pk(S, t, 'L39'), fx: 160, fy: 100 }; }
    if (b === 'L38') { supper(c, t); sit(c, OTOKO, 284, 154, { f: 0, flip: true }); dim(c, 0.35); plate(c, 40, 44, '自分のことだ', '#f8c8c8'); if (after(S, t, 'L38', 2)) plate(c, 40, 68, '心は、変わっていたのに', '#f8e8b0'); return { z: 1.05, fx: 250, fy: 140 }; }
    if (b === 'L37') { bgF(c, '#140c08', t); blit(c, anohitoFace({ sad: true }), 160, 100, 24, 24, { s: 2.4 }); plate(c, 40, 44, '「みんなが潔ければ」', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L36') { bgF(c, '#140c08', t); blit(c, anohitoFace({ sad: after(S, t, 'L36', 2) }), 160, 100, 24, 24, { s: 2.4 }); plate(c, 40, 44, '悲しい眼つき', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L35') { supper(c, t); kneel(c, ANO, 110, 150, { f: 0, arm: 'reach' }); basin(c, 90, 150); robe(c, PETER, 66, 150, { f: 0, arm: after(S, t, 'L35', 2) ? 'up' : 'point', flip: true }); plate(c, 40, 44, 'ペテロは、拒む', '#f8e8b0'); if (after(S, t, 'L35', 2)) plate(c, 40, 68, '「手も頭も、洗って」', '#f8e8b0'); return { z: 1.04, fx: 100, fy: 160 }; }
    if (b === 'L34') { room(c, t, { upper: true }); glow(c, 160, 120, 140, 90, '#f8f0c8', 0.18 + 0.06 * Math.sin(t * 2)); kneel(c, ANO, 140, 150, { f: 0, arm: 'reach' }); basin(c, 162, 150); sit(c, OTOKO, 190, 144, { f: 0, flip: true }); plate(c, 40, 44, '天国を、見たのかも', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 150 }; }
    if (b === 'L33') { room(c, t, { upper: true }); kneel(c, ANO, 140, 150, { f: 0, arm: 'reach' }); basin(c, 162, 150); sit(c, OTOKO, 190, 144, { f: 0, flip: true }); plate(c, 40, 44, '男の足も、ていねいに', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 160 }; }
    if (b === 'L32') { bgF(c, '#0c0806', t); bigFace(c, t, otokoFace({ tear: true }), 160, 100, 2.4); plate(c, 40, 44, 'おゆるし下さい', '#f8e8b0'); if (after(S, t, 'L32', 2)) plate(c, 40, 68, 'もう今は、いやだ', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L31') { supper(c, t); sit(c, OTOKO, 284, 154, { f: 0, flip: true }); plate(c, 40, 44, '喉に、嗚咽が', '#f8c8a0'); return { z: 1.06, fx: 250, fy: 140 }; }
    supper(c, t); sit(c, OTOKO, 284, 154, { f: 0, flip: true });
    if (b === 'L30') { const k = sg(t, at(S, 'L30', 1), lastSe(S)); kneel(c, ANO, lerp(70, 180, k), 152, { f: 0, arm: 'reach' }); basin(c, lerp(92, 202, k), 152); plate(c, 40, 44, '上着を脱ぎ、盥に水', '#f8e8b0'); if (after(S, t, 'L30', 2)) plate(c, 40, 68, '弟子の足を、ひとりずつ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 160 }; }
    sit(c, ANO, 160, 126, { f: 0 }); plate(c, 40, 44, 'お祭りの夜', '#f8e8b0'); if (after(S, t, 'L29', 2)) plate(c, 40, 68, '薄暗い二階座敷', '#f8e8b0');
    return { z: 1.02 + 0.03 * pk(S, t, 'L29'), fx: 160, fy: 140 };
  }
};

/* ---- JJ: "one of you will betray me"; the bread pressed to the man's mouth; "do it quickly" — he ran ---- */
const JJ = {
  name: '一つまみのパン', ch: 'パン', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42']);
    if (b === 'L42') { nightSky(c, t, { moon: [260, 30] }); R(c, 0, 150, W, 90, '#141008'); robe(c, OTOKO, 40 + 260 * sg(t, at(S, 'L42', 2), lastSe(S)), 150, { f: step(t * 1.6), s: 1.2 }); plate(c, 40, 44, '「速かに為せ」', '#f8c8a0'); if (after(S, t, 'L42', 2)) plate(c, 40, 68, '男は、走った', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 150 }; }
    if (b === 'L41') { room(c, t, { upper: true }); sit(c, ANO, 140, 144, { f: 0, arm: 'reach' }); sit(c, OTOKO, 186, 144, { f: 0, flip: true }); R(c, 164, 108, 6, 4, '#c8904c'); plate(c, 40, 44, 'ひとつまみのパン', '#f8e8b0'); if (after(S, t, 'L41', 2)) plate(c, 40, 68, '男の口に、押し当てる', '#f8c8a0'); return { z: 1.07, fx: 165, fy: 150 }; }
    supper(c, t); sit(c, OTOKO, 284, 154, { f: 0, flip: true }); sit(c, ANO, 160, 126, { f: 0 }); dim(c, 0.2); plate(c, 40, 44, '「一人が、私を売る」', '#f8c8c8');
    return { z: 1.03 + 0.04 * pk(S, t, 'L40'), fx: 160, fy: 140 };
  }
};

/* ---- JK: Gethsemane across the Kidron — he is praying now; the night birds; the thirty silver — pushed away, then taken; "I never loved him" ---- */
const JK = {
  name: 'ゲッセマネ', ch: '園', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45', 'L46']);
    if (b === 'L46') { bgF(c, '#06040a', t); bigFace(c, t, otokoFace({ grim: true, tear: true }), 160, 100, 2.6); plate(c, 40, 44, 'ちっとも泣いてやしない', '#f8c8a0'); if (after(S, t, 'L46', 2)) plate(c, 40, 68, '愛していない', '#f8a080'); return { z: 1.04 + 0.03 * pk(S, t, 'L46'), fx: 160, fy: 100 }; }
    if (b === 'L45') { hall(c, t, { arm: after(S, t, 'L45', 2) ? 'reach' : 'up' }); coins(c, 180, 122, 30, t, { spread: 30 }); plate(c, 40, 44, '銀三十', '#f8e8b0'); if (after(S, t, 'L45', 2)) plate(c, 40, 68, '受け取る', '#f8c8a0'); return { z: 1.05, fx: 160, fy: 160 }; }
    if (b === 'L44') { garden(c, t, {}); for (let i = 0; i < 4; i++) { const u = (t * 0.2 + i / 4) % 1; const x = 40 + u * 260, y = 40 + Math.sin(u * 9 + i) * 10 + i * 10; L(c, x - 3, y, x, y - 2 * Math.sin(t * 12 + i), '#8c8ca8'); L(c, x, y - 2 * Math.sin(t * 12 + i), x + 3, y, '#8c8ca8'); } plate(c, 40, 44, '小鳥が啼いて、うるさい', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    garden(c, t, { brook: true }); kneel(c, ANO, 150, 150, { f: 0, arm: 'clasp', s: 0.8 }); glow(c, 150, 120, 30, 30, '#f8f0c8', 0.15); plate(c, 40, 44, 'ケデロンの小川の向こう', '#f8e8b0'); if (after(S, t, 'L43', 2)) plate(c, 40, 68, 'ゲッセマネの園で、祈る', '#f8e8b0');
    return { z: 1.02 + 0.03 * pk(S, t, 'L43'), fx: 160, fy: 120 };
  }
};

/* ---- JL: the pause — then the name ---- */
const JL = {
  name: '男の名', ch: '名', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    if (after(S, t, 'L48', 0)) { nameReveal(c, t, at(S, 'L48', 2) - 0.2); if (!after(S, t, 'L48', 2)) plate(c, 40, 44, '商人の', '#c8b8a0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L48', 0), S.dur), fx: 160, fy: 104 }; }
    hall(c, t, { dim: 0.5 }); plate(c, 40, 44, '最後に、名を名乗る', '#f8e8b0');
    return { z: 1.03 + 0.04 * pk(S, t, 'L47'), fx: 120, fy: 150 };
  }
};

/* ---- JM: Dazai, born 1909 in Aomori; published 1940; the closing question ---- */
function bookCover(c, x, y) { R(c, x - 34, y - 46, 68, 92, '#5c1c1c'); R(c, x - 30, y - 42, 60, 84, '#7c2c2c'); R(c, x - 34, y - 46, 6, 92, '#3c0c0c'); const s = textSpr('駈込み訴え', 16, '#f0e0c0'); c.save(); c.translate(x + 8, y - 36); for (let i = 0; i < 5; i++) TX(c, '駈込み訴え'[i], -8, i * 16, '#f0e0c0', 16, null); c.restore(); }
const JM = {
  name: '作者', ch: '作者', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L50', 0)) { bgF(c, '#06040a', t); blit(c, otokoFace({ blink: 0 }), 160, 100, 24, 24, { s: 2 }); dim(c, 0.3 * sg(t, at(S, 'L50', 2), S.dur)); plate(c, 40, 44, '愛している、殺してくれ', '#f8e8b0'); if (after(S, t, 'L50', 2)) plate(c, 40, 68, 'どれが、本当の声', '#f8c8a0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L50', 0), S.dur), fx: 160, fy: 100 }; }
    bgF(c, '#1c140c', t); bookCover(c, 120, 104); yearFlash(c, t, at(S, 'L49', 0), '1909', 216, 10, '青森県'); if (after(S, t, 'L49', 2)) yearFlash(c, t, at(S, 'L49', 2), '1940', 216, 10, '発表'); plate(c, 40, 44, '太宰治', '#f8e8b0');
    return { z: 1.02, fx: 140, fy: 104 };
  }
};
JM.ending = true;

/* ---- shorts ---- */
const SS1 = { name: '駈け込む男', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (after(S, t, 'S1', 2)) { hall(c, t, { arm: 'up' }); plate(c, 40, 44, '「殺してくれ」', '#f8c8c8'); return { z: 1.05, fx: 140, fy: 150 }; } office(c, t, {}); robe(c, OTOKO, lerp(-10, 160, sg(t, 0, at(S, 'S1', 2))), 150, { f: step(t), s: 1.3 }); plate(c, 40, 44, '夜の役所に、男', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; } };
const SST = { name: '愛', ch: '', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { room(c, t, { upper: true }); kneel(c, ANO, 140, 150, { f: 0, arm: 'reach' }); basin(c, 162, 150); sit(c, OTOKO, 190, 144, { f: 0, flip: true }); plate(c, 40, 44, '足を洗われた夜', '#f8e8b0'); if (after(S, t, 'T3', 2)) plate(c, 40, 68, '心は、一度は変わった', '#f8c8a0'); return { z: 1.05, fx: 160, fy: 160 }; }
  seaside(c, t); robe(c, ANO, 180, 150, { f: 0, flip: true }); robe(c, OTOKO, 120, 150, { f: 0 }); plate(c, 40, 44, '誰よりも、愛していた', '#f8c8d8'); return { z: 1.04, fx: 150, fy: 150 }; } };
const SS2 = { name: '名', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { bgF(c, '#06040a', t); coins(c, 160, 150, 30, t, { spread: 120 }); bigFace(c, t, otokoFace({ grim: true }), 160, 96, 2.2); plate(c, 40, 44, 'それでも、師を売った', '#f8c8c8'); if (after(S, t, 'S2', 2)) plate(c, 40, 68, '答えは、男の名に', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };

[JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JK, JL, JM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
