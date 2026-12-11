/* ================= 文庫 #019 屋根裏の散歩者: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
const FACE = (fn, bg, spk, extra) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), { bg, spk });
const SBC = FACE(saburoFace, ['#0c0c14', '#2c2c44'], 'saburo');
const SBG = (c, t) => closeUp(c, t, saburoFace({ grin: true, blink: 0 }), { bg: ['#1c0404', '#5c1414'], spk: 'saburo', lines: '#a83c3c' });
const SBF = (c, t) => { const r = closeUp(c, t, saburoFace({ fear: true }), { bg: ['#04080c', '#1c2c3c'], spk: 'saburo', talk: false }); sweat(c, 196, 66, t); sweat(c, 120, 70, t + 0.4); return r; };
const SBD = (c, t) => closeUp(c, t, saburoFace({ dull: true, blink: blinkOf(t, 9) }), { bg: ['#0c0c0c', '#2c2c2c'], spk: 'saburo' });
const AC = FACE(akechiFace, ['#0c1418', '#2c4c4c'], 'akechi');
const ACS = (c, t) => closeUp(c, t, akechiFace({ smile: true, blink: blinkOf(t, 4) }), { bg: ['#0c1418', '#2c4c4c'], spk: 'akechi' });
const ACX = (c, t) => closeUp(c, t, akechiFace({ sharp: true, blink: blinkOf(t, 5) }), { bg: ['#04040c', '#1c1c3c'], spk: 'akechi', lines: '#5c6ca8' });
const ENC = FACE(endoFace, ['#1c1418', '#4c3c44'], 'endo');
const KMC = FACE(kitamuraFace, ['#141c24', '#3c4c5c'], 'kitamura');
const crawl = (c, t, x, y, o = {}) => person(c, SABURO, x, y, Object.assign({ f: o.still ? -1 : walk(t), blink: blinkOf(t, 3), s: o.s || 0.9 }, o));

/* ---- YZ: cold open — the attic at night, a lamp moving along the beam; the knothole and the sleeping mouth; the bottle tips (moves: the walk, the torch, the snore, the drip) ---- */
const YZ = {
  name: '天井裏の男', ch: 'プロローグ', bgm: 'eerie',
  init(S) { S.t1 = at(S, 'C1', 0); S.t2 = at(S, 'C2', 0); S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (t < S.t1 - 0.3) { attic(c, t, { night: 1 }); const x = lerp(-20, 200, sg(t, 0, S.t1)); torch(c, x + 8, 128, 0.15, 160, t); crawl(c, t, x, 152); plate(c, 40, 44, '大正の東京', '#c8d8f0'); return { z: 1.06, fx: lerp(80, 190, sg(t, 0, S.t1)), fy: 110 }; }
    if (t < S.t2 - 0.3) { roomTop(c, t, { hole: 1, snore: 1, r: lerp(40, 70, sg(t, S.t1, S.t1 + 2)) }); return { z: 1.05 + 0.05 * sg(t, S.t1, S.t2), fx: 158, fy: 104 }; }
    roomTop(c, t, { hole: 1, snore: 1, r: 70 }); const k = sg(t, S.t2 + 0.5, S.t2 + 2); c.save(); c.translate(158, 30); c.rotate(lerp(0, 2.6, k)); bottle(c, 0, 0, 2.4, { open: true }); c.restore(); if (k > 0.9) { const u = fr((t - S.t2) * 0.8); E(c, 158, lerp(40, 100, u), 1.5, 2.5, '#d8e8f8'); }
    dim(c, 0.15); return { z: 1.1 + 0.1 * sg(t, S.t2, S.dur), fx: 158, fy: 90 };
  }
};

/* ---- YA: the bored man — the lodging room, piles of games, the job list crossed out, moving trunks (moves: cards flicked, pages, the cart) ---- */
const YA = {
  name: '退屈な男', ch: '退屈な男', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'SA1', 'L5']);
    if (b === 'L1') { geshuku(c, t, { night: false }); sit(c, SABURO_K, 160, 158, { blink: blinkOf(t, 2) }); plate(c, 40, 48, '郷田三郎　25歳', '#f8e8b0'); if (t > at(S, 'L1', 1) - 0.3) plate(c, 40, 72, 'この世が面白くない', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L2') { R(c, 0, 0, W, H, '#2c2420'); motes(c, t); const items = ['仕事', 'かるた', 'テニス', '山登り', '碁・将棋']; items.forEach((s, i) => { if (t > at(S, 'L2', 0) + i * 1.1 - 0.3) { plate(c, 60 + (i % 2) * 110, 48 + i * 20, s, '#f8e8b0'); const k = sg(t, at(S, 'L2', 0) + i * 1.1 + 0.5, at(S, 'L2', 0) + i * 1.1 + 0.8); if (k > 0) L(c, 56 + (i % 2) * 110, 58 + i * 20, 56 + (i % 2) * 110 + 80 * k, 58 + i * 20, '#c81818', 2); } }); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L3') { geshuku(c, t, { night: true }); sit(c, SABURO_K, 150, 158, { blink: blinkOf(t, 2), expr: 'sad' }); R(c, 226, 140, 20, 12, '#f0ece0'); TX(c, '仕送り', 220, 124, '#f8e8b0', 12, null); plate(c, 40, 48, '酒は一滴も飲めない', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L4') { streetMachi(c, t, { time: 'day' }); const k = fr((t - at(S, 'L4', 0)) * 0.18); R(c, lerp(-40, 330, k) + 50, 136, 40, 20, '#8c6c3c'); R(c, lerp(-40, 330, k) + 54, 124, 30, 12, '#a8885c'); robe(c, SABURO_K, lerp(-60, 310, k), 156, { f: walk(t) }); plate(c, 40, 48, '半月か1か月で、次の下宿へ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'SA1') return SBD(c, t);
    geshuku(c, t, { night: true }); sit(c, SABURO_K, 160, 158, { blink: 2, expr: 'sad' }); dim(c, 0.3); plate(c, 40, 48, '死にきれずに、生きている', '#a8b0c0'); return { z: 1.1, fx: 160, fy: 120 };
  }
};

/* ---- YB: Akechi and the games of crime — the cafe; the books; Asakusa at night, chalk arrows; the cipher in the bench; the disguise (moves: lamp glow, the chalk, the cloak) ---- */
const YB = {
  name: '明智小五郎', ch: '犯罪の真似事', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'SA2', 'L8', 'L9', 'L10']);
    if (b === 'L6') { cafe(c, t); seated(c, SABURO_K, 120, 166, { blink: blinkOf(t, 2) }); seated(c, AKECHI, 200, 158, { flip: true, blink: blinkOf(t, 4) }); plate(c, 40, 48, '素人探偵・明智小五郎', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L7') { geshuku(c, t, { night: true }); books(c, 120, 150, 14, 3); books(c, 180, 150, 10, 7); books(c, 200, 140, 8, 4); sit(c, SABURO_K, 110, 158, { arm: t % 3 < 1.5 ? 'reach' : null, blink: blinkOf(t, 2) }); plate(c, 40, 48, '犯罪の本、探偵小説', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 112 }; }
    if (b === 'SA2') return SBG(c, t);
    if (b === 'L8') { R(c, 0, 0, W, H, '#1c1418'); for (let i = 0; i < 6; i++) L(c, 110 + i * 20, 50, 110 + i * 20, 150, '#5c5c64', 3); R(c, 100, 46, 130, 4, '#5c5c64'); R(c, 100, 148, 130, 4, '#5c5c64'); dim(c, 0.2); motes(c, t); plate(c, 40, 48, '捕まるのは、いやだ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L9') { const t1 = at(S, 'L9', 4), t2 = at(S, 'L9', 6); if (t < t1 - 0.3) { asakusa(c, t, { arrows: sg(t, at(S, 'L9', 2), at(S, 'L9', 3) + 1) }); robe(c, SABURO_K, 230, 156, { arm: 'reach', flip: true, blink: blinkOf(t, 2) }); plate(c, 40, 44, '犯罪の真似事', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 }; }
      if (t < t2 - 0.3) { park(c, t); R(c, 120, 132, 80, 6, '#6c4c30'); R(c, 126, 138, 4, 12, '#4c3420'); R(c, 190, 138, 4, 12, '#4c3420'); R(c, 150, 129, 14, 4, '#f0ece0'); TX(c, '暗号', 148, 110, '#c81818', 12, null); return { z: 1.06, fx: 160, fy: 100 }; }
      streetMachi(c, t, { time: 'night', gas: 90 }); robe(c, SABURO_W, lerp(60, 200, sg(t, t2, t2 + 5)), 156, { f: walk(t), blink: blinkOf(t, 2) }); plate(c, 40, 44, '変装', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 110 }; }
    asakusa(c, t, { arrows: 1 }); dim(c, 0.45); plate(c, 40, 48, '3か月で、飽きてしまう', '#a8b0c0'); return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- YC: the closet bunk — the new lodging Toeikan; the futons in the closet; the loose board; the stone drops (moves: the board lifting, the stone falling, the light) ---- */
const YC = {
  name: '押入れの寝台', ch: '押入れの天井', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13', 'L14', 'SA3', 'L15', 'L16']);
    if (b === 'L11') { toeikan(c, t, {}); person(c, SHOSEI, lerp(40, 150, sg(t, at(S, 'L11', 0), at(S, 'L11', 0) + 4)), 160, { f: walk(t) }); plate(c, 40, 48, '新築の下宿屋　東栄館', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L12') { oshiire(c, t, {}); lieDown(c, SABURO_K, 210, 72, { blink: blinkOf(t, 2), k: 'l' }); plate(c, 40, 132, '押入れの上の段で、寝る', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 100 }; }
    if (b === 'L13') { oshiire(c, t, { lift: Math.abs(Math.sin(t * 3)) * 3 * sg(t, at(S, 'L13', 2), at(S, 'L13', 2) + 0.4) }); lieDown(c, SABURO_K, 210, 72, { blink: blinkOf(t, 2), k: 'l' }); const ux = 176 + Math.sin(t * 4) * 6; L(c, 182, 66, ux, 40, '#3c4c5c', 3); E(c, ux, 38, 2, 2, '#ecd0b0'); plate(c, 40, 48, '3日目', '#f8e8b0'); if (t > at(S, 'L13', 2) - 0.3) plate(c, 40, 132, '板が1枚、動く', '#c8d8f0'); return { z: 1.1, fx: 164, fy: 70 }; }
    if (b === 'L14') { const t0 = at(S, 'L14', 2), u = sg(t, t0, t0 + 0.8); oshiire(c, t, { lift: u > 0 ? 14 : 4, stone: u > 0 ? u : null, lit: u }); if (u <= 0) { lieDown(c, SABURO_K, 210, 72, { blink: 0, k: 'l' }); L(c, 182, 66, 176, 36, '#3c4c5c', 3); } else robe(c, SABURO_K, 90, 88, { blink: 2, s: 0.8, expr: 'sad' }); return { z: 1.1, fx: 164, fy: 80 }; }
    if (b === 'SA3') return SBC(c, t);
    if (b === 'L15') { oshiire(c, t, { lift: 14, lit: 1 }); rock(c, 200, 150, 1.6); plate(c, 40, 48, '電気工事の通り道', '#f8e8b0'); if (t > at(S, 'L15', 2) - 0.3) plate(c, 40, 72, 'ネズミよけの重し', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 90 }; }
    oshiire(c, t, { lift: 14, lit: 1 + 0.3 * Math.sin(t * 2) }); robe(c, SABURO_K, 164, 80, { blink: 0, arm: 'up' }); R(c, 28, 0, 112, 30, '#3c2c1c'); R(c, 188, 0, 104, 30, '#3c2c1c'); R(c, 140, 0, 48, 16, '#140c08'); R(c, 140, 16, 48, 14, '#1c140c'); const k = sg(t, at(S, 'L16', 1), at(S, 'L16', 1) + 2); glow(c, 164, 30, 60, 30, '#f8e8b0', 0.2 * k); return { z: 1.1 + 0.5 * k, fx: 164, fy: 34 };
  }
};

/* ---- YD: the attic walk — shafts of light, the ridge beam like a serpent; the plan of the loop; the outfit; peeking down at the lodgers (moves: dust in the light, the walk, the loop marker) ---- */
const YD = {
  name: '屋根裏の散歩', ch: '屋根裏の散歩', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'SA4', 'L18', 'L19', 'L20', 'L21', 'L22', 'L23']);
    if (b === 'L17') { attic(c, t, {}); return { z: 1.02 + 0.06 * sg(t, at(S, 'L17', 0), at(S, 'L17', 0) + 8), fx: 160, fy: 80 }; }
    if (b === 'SA4') return SBG(c, t);
    if (b === 'L18') { attic(c, t, {}); crawl(c, t, lerp(40, 260, sg(t, at(S, 'L18', 0), at(S, 'L18', 0) + 5)), 152); plate(c, 40, 48, '屋根裏の散歩', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L19') { planMap(c, t, 1); plate(c, 40, 44, '行き止まりのない屋根裏', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L20') { R(c, 0, 0, W, H, '#1c140c'); attic(c, t, { beam: false }); R(c, 0, 120, W, 50, '#8c7c5c'); for (let i = 0; i < 4; i++) { R(c, i * 80, 120, 4, 50, '#3c2c1c'); R(c, i * 80 + 40, 140, 10, 6, '#c8a048'); } crawl(c, t, lerp(20, 300, sg(t, at(S, 'L20', 0), at(S, 'L20', 0) + 6)), 118, { s: 0.7 }); plate(c, 40, 44, '下は鍵つきの部屋', '#c8d8f0'); if (t > at(S, 'L20', 1) - 0.3) plate(c, 40, 68, '上は、どこへでも', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L21') { attic(c, t, { night: 1 }); torch(c, 168, 120, 0.3, 140, t); crawl(c, t, 160, 152, { still: true, arm: 'hold' }); motes(c, t, '#f8e8b0'); const items = ['こげ茶のシャツ', '足袋・手袋', '懐中電灯']; items.forEach((s, i) => { if (t > at(S, 'L21', Math.min(i, 2)) + i * 0.6 - 0.3) plate(c, 40, 44 + i * 24, s, i === 2 ? '#f8e8b0' : '#c8d8f0'); }); return { z: 1.06, fx: 160, fy: 112 }; }
    if (b === 'L22') { ceilingBoards(c, t, { hole: 1, hx: 160, hy: 100 }); for (let i = 0; i < 4; i++) R(c, 40 + i * 70, 0, 2, H, DA('#f8e8b0', 0.4)); plate(c, 40, 44, '誰も見ていないと思うと', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    const t2 = at(S, 'L23', 2); R(c, 0, 0, W, H, '#b0a474'); for (const [x, y, w, h] of [[0, 0, 160, 80], [160, 0, 160, 80], [0, 80, 160, 160], [160, 80, 160, 160]]) { R(c, x, y, w, 2, '#4c3c24'); R(c, x, y, 2, h, '#4c3c24'); }
    if (t < t2 - 0.3) { E(c, 160, 122, 26, 10, '#3c3c44'); E(c, 160, 110, 14, 16, '#141418'); R(c, 130, 124, 60, 18, '#3c3c44'); const u = Math.sin(t * 3) > 0; R(c, 150, u ? 80 : 120, 30, 18, '#f4f0e8'); TX(c, '辞令', 156, u ? 82 : 122, '#c81818', 12, null); plate(c, 40, 44, '昇給の辞令', '#f8e8b0'); }
    else { E(c, 160, 100, 24, 9, '#2c2c3c'); E(c, 160, 92, 12, 14, '#141418'); R(c, 120, 120, 80, 20, '#6c4c30'); const u = Math.sin(t * 2.4) > 0; R(c, u ? 150 : 210, 118, 14, 10, '#f8e0e0'); plate(c, 40, 44, '置こうか、やめようか', '#f8e8b0'); }
    c.save(); c.beginPath(); c.rect(0, 0, W, H); c.rect(60, 30, 200, 130); c.fillStyle = '#0a0806'; c.fill('evenodd'); c.restore(); for (let i = 0; i < 6; i++) R(c, 60 + i * 40, 30, 2, 130, '#2c2014');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- YE: the knothole — the glimmer in the far corner; the knot pried out; Endo below asleep, the clock, his open mouth; the string lines up (moves: the glimmer, the knot lifting, the snore, the string) ---- */
const YE = {
  name: '節穴', ch: '節穴', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26', 'L27', 'L28', 'L29']);
    if (b === 'L24') { attic(c, t, { night: 1 }); torch(c, 100, 122, 0.4, 120, t); crawl(c, t, 92, 152, { still: true, arm: 'hold' }); E(c, 240, 150, 3, 1, DA('#f8e8b0', 0.6 + 0.4 * Math.sin(t * 4))); glow(c, 240, 150, 16, 6, '#f8e8b0', 0.3); motes(c, t); plate(c, 40, 44, 'ある夜更け', '#c8d8f0'); return { z: 1.06, fx: 180, fy: 120 }; }
    if (b === 'L25') { const k = sg(t, at(S, 'L25', 1), at(S, 'L25', 1) + 1.5); ceilingBoards(c, t, { hole: k, hx: 160, hy: 110 }); if (k < 1) { E(c, 160 + 20 * k, 110 - 30 * k, 7, 5, '#6c4c30'); } else E(c, 190, 80, 7, 5, '#6c4c30'); plate(c, 40, 44, '抜けかけた、木の節', '#f8e8b0'); if (t > at(S, 'L25', 2) - 0.3) plate(c, 40, 68, '戻せば、気づかれない', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L26') { roomTop(c, t, { hole: 1, snore: 1, r: 72 }); plate(c, 40, 44, '遠藤　歯医者の助手', '#f8e8b0'); return { z: 1.04, fx: 158, fy: 100 }; }
    if (b === 'L27') { const t1 = at(S, 'L27', 1); if (t < t1 - 0.3 + 2) { roomTop(c, t, { hole: 1, r: 80, cx: 100, cy: 70 }); plate(c, 196, 44, '片づいた部屋', '#f8e8b0'); return { z: 1.1, fx: 100, fy: 70 }; } roomTop(c, t, { hole: 1, snore: 1, r: 60 }); plate(c, 40, 44, '雷のような、いびき', '#c8d8f0'); return { z: 1.12, fx: 158, fy: 104 }; }
    if (b === 'L28') { roomTop(c, t, { hole: 1, snore: 1, r: 46 }); return { z: 1.15, fx: 158, fy: 104 }; }
    const k = sg(t, at(S, 'L29', 0), at(S, 'L29', 0) + 1.5); roomTop(c, t, { hole: 1, snore: 1, r: 46 }); L(c, 158, -20, 158, lerp(-20, 100, k), '#f4f0e8', 1);
    if (t > at(S, 'L29', 3) - 0.3) { for (const yy of [104]) { c.save(); c.strokeStyle = '#c81818'; c.lineWidth = 2; c.beginPath(); c.arc(158, yy, 8, 0, TAU); c.stroke(); c.restore(); } plate(c, 40, 44, 'ひも・穴・口が、一直線', '#f8e8b0'); }
    return { z: 1.15, fx: 158, fy: 100 };
  }
};

/* ---- YF: the idea of murder — the flash of the thought; no grudge, only the interest; Endo's boast, the little brown bottle; the plan (moves: the flash, the boast, the bottle, the theft) ---- */
const YF = {
  name: '殺意', ch: '恐ろしい考え', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32', 'EN1', 'L33', 'SA5', 'L34', 'L35', 'L36']);
    if (b === 'L30') { const r = SBF(c, t); if (t > at(S, 'L30', 1) - 0.3) stamp(c, t, at(S, 'L30', 1), 250, 60, '殺す', 64); return r; }
    if (b === 'L31') { R(c, 0, 0, W, H, '#1c1418'); motes(c, t); plate(c, 40, 48, '恨みは、ない', '#c8d8f0'); if (t > at(S, 'L31', 1) - 0.3) plate(c, 40, 72, '知り合って、半月', '#c8d8f0'); if (t > at(S, 'L31', 2) - 0.3) plate(c, 40, 104, '殺すことへの、興味', '#f86868'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L32') { geshuku(c, t, { night: true }); sit(c, ENDO, 190, 158, { flip: true, arm: t % 2 < 1 ? 'wave' : null, blink: blinkOf(t, 2) }); sit(c, SABURO_K, 110, 158, { blink: blinkOf(t, 3) }); E(c, 196, 100, 6, 3, DA('#e87878', 0.4)); plate(c, 40, 48, 'ある晩の、自慢話', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'EN1') return ENC(c, t);
    if (b === 'L33') { R(c, 0, 0, W, H, '#1c140c'); glow(c, 160, 100, 80, 60, '#f8d888', 0.12); bottle(c, 160, 146, 4, { glint: 1 }); for (let i = 0; i < 6; i++) { const u = fr(t * 0.7 + i / 6); P(c, 152 + hash(i) * 16, 136 - u * 10, DA('#f8f8f8', 1 - u)); } motes(c, t); plate(c, 40, 44, '茶色の小瓶', '#f8e8b0'); if (t > at(S, 'L33', 2) - 0.3) plate(c, 40, 68, '二人が死ねるだけの毒', '#f86868'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'SA5') return SBG(c, t);
    if (b === 'L34') { R(c, 0, 0, W, H, '#2c2420'); R(c, 80, 50, 160, 100, '#5c4428'); R(c, 84, 54, 152, 92, '#c8b890'); R(c, 150, 90, 20, 6, '#8c8478'); R(c, 160, 84, 6, 18, '#8c8478'); motes(c, t); plate(c, 40, 44, '内側から、鍵', '#f8e8b0'); if (t > at(S, 'L34', 1) - 0.3) stamp(c, t, at(S, 'L34', 1), 230, 120, '自殺', 64, '#3c5c8c'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L35') { const t1 = at(S, 'L35', 1); geshuku(c, t, { night: true }); if (t < t1 - 0.3) { sit(c, ENDO, 190, 158, { flip: true, blink: blinkOf(t, 2) }); sit(c, SABURO_K, 120, 158, { blink: blinkOf(t, 3) }); plate(c, 40, 48, '数日後', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; } trunkClose(c, t, sg(t, t1, t1 + 4)); plate(c, 40, 44, '便所に立った、すきに', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    R(c, 0, 0, W, H, '#140c08'); deskLamp(c, 220, 140, t); R(c, 60, 140, 200, 6, '#5c3c24'); bottle(c, 150, 138, 3, { open: true }); const k = fr((t - at(S, 'L36', 0)) * 0.7); L(c, 150, 60, 150, 84, '#c8a070', 2); E(c, 150, lerp(86, 100, k), 1.5, 2, DA('#d8e8f8', 1 - k)); motes(c, t); plate(c, 40, 44, '一滴、また一滴', '#f8e8b0');
    if (t > at(S, 'L36', 2) - 0.3) { dim(c, 0.2); TX(c, 'ハァ……', 230, 70, '#8c8c9c', 12, null); } return { z: 1.08, fx: 150, fy: 110 };
  }
};

/* ---- YG: chance — his doubts, the laugh: the mouth won't be under the hole again; relief; the bottle always in his pocket (moves: the clock hand, the laugh, the walk) ---- */
const YG = {
  name: '偶然', ch: '偶然と必然', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L37', 'L38', 'SA6', 'L39', 'L40']);
    if (b === 'L37') { R(c, 0, 0, W, H, '#0c0808'); bottle(c, 160, 140, 3, { open: true }); glow(c, 160, 110, 60, 40, '#c83c3c', 0.1 + 0.05 * Math.sin(t * 2)); motes(c, t); plate(c, 40, 44, 'それが、正気のすることか', '#c8d8f0'); if (t > at(S, 'L37', 2) - 0.3) plate(c, 40, 68, 'やめられない', '#f86868'); return { z: 1.04 + 0.03 * Math.sin(t), fx: 160, fy: 110 }; }
    if (b === 'L38') { geshuku(c, t, { night: true }); sit(c, SABURO_K, 160, 158, { blink: 2, arm: Math.sin(t * 9) > 0 ? 'cover' : null }); if (t > at(S, 'L38', 1) - 0.3) TX(c, 'ウフフフ……', 196, 100, '#f8e8b0', 12, null); return { z: 1.08, fx: 160, fy: 110 }; }
    if (b === 'SA6') return SBC(c, t);
    if (b === 'L39') { roomTop(c, t, { hole: 1, r: 60, cx: 100, cy: 60 }); stamp(c, t, at(S, 'L39', 0) + 0.6, 230, 120, '偶然', 64); motes(c, t); plate(c, 40, 44, 'はじめから、偶然だのみ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    attic(c, t, { night: 1 }); const x = lerp(20, 280, fr((t - at(S, 'L40', 0)) * 0.08)); torch(c, x + 8, 128, 0.3, 120, t); crawl(c, t, x, 152); if (t > at(S, 'L40', 1) - 0.3) { R(c, 220, 48, 60, 60, '#2c2418'); bottle(c, 250, 100, 2.4); TX(c, 'ポケット', 228, 52, '#c8d8f0', 12, null); } return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- YH: the night — ten days on; the mouth is under the hole; the string; the drops; eyes shut; Endo swallows, wakes, sleeps; the snore stops; the bottle dropped; the cork in his pocket (moves: the string, the drops, the breathing, the stillness) ---- */
const YH = {
  name: 'その夜', ch: 'その夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43', 'L44', 'L45', 'L46', 'SA7', 'L47', 'L48']);
    if (b === 'L41') { attic(c, t, { night: 1 }); torch(c, 168, 126, 0.9, 50, t); crawl(c, t, 160, 152, { still: true, arm: 'reach' }); motes(c, t); plate(c, 40, 44, '十日ほど、たった夜', '#c8d8f0'); return { z: 1.08, fx: 165, fy: 120 }; }
    if (b === 'L42') { const k = sg(t, at(S, 'L42', 1), at(S, 'L42', 1) + 1.5); roomTop(c, t, { hole: 1, snore: 1, r: 50 }); L(c, 158, -20, 158, lerp(-20, 100, k), '#f4f0e8', 1); if (t > at(S, 'L42', 3) - 0.3) plate(c, 40, 44, 'また、一直線', '#f86868'); return { z: 1.12, fx: 158, fy: 100 }; }
    if (b === 'L43') { const t1 = at(S, 'L43', 1); if (t < t1 - 0.3) { R(c, 0, 0, W, H, '#08060a'); const sh = Math.sin(t * 40) * 1.5; c.save(); c.translate(160 + sh, 90); c.rotate(2.6); bottle(c, 0, 0, 4, { open: true }); c.restore(); cork(c, 220, 140, 3); return { z: 1.06, fx: 160, fy: 100 }; } roomTop(c, t, { hole: 1, snore: 1, r: 50, drop: t - t1 }); return { z: 1.12, fx: 158, fy: 100 }; }
    if (b === 'L44') { const t1 = at(S, 'L44', 1); if (t < t1 - 0.3) { R(c, 0, 0, W, H, '#040306'); dim(c, 1); TX(c, '……', 150, 90, '#8c8c9c', 16, null); return { z: 1, fx: 160, fy: 100 }; } roomTop(c, t, { hole: 1, snore: 1, r: 60 }); return { z: 1.12, fx: 158, fy: 100 }; }
    if (b === 'L45') { if (t < at(S, 'L45', 3) - 0.3) { R(c, 0, 0, W, H, '#1c1810'); R(c, 0, 150, W, H - 150, '#4c4430'); R(c, 100, 140, 150, 14, '#c8c0b0'); R(c, 170, 136, 80, 12, '#6c3c30'); sit(c, ENDO, 150, 154, { flip: Math.sin(t * 1.4) > 0, blink: blinkOf(t, 2) }); alarmClock(c, 270, 150, 1.2, t); dim(c, 0.3); TX(c, '？', 172, 92, '#f8e8b0', 16, null); return { z: 1.08, fx: 160, fy: 120 }; } roomTop(c, t, { hole: 1, r: 70, snore: t > at(S, 'L45', 3) - 0.3 }); return { z: 1.08, fx: 158, fy: 100 }; }
    if (b === 'L46') { const k = sg(t, at(S, 'L46', 0), at(S, 'L46', 1) + 1); attic(c, t, { night: 1 }); crawl(c, t, 160, 152, { still: true, arm: 'reach', blink: 0 }); if (k < 0.5) torch(c, 168, 126, 0.9, 50, t); dim(c, 0.15 + 0.3 * k); return { z: 1.06 + 0.08 * k, fx: 160, fy: 120 }; }
    if (b === 'SA7') return SBD(c, t);
    if (b === 'L47') { const k = sg(t, at(S, 'L47', 0) + 0.3, at(S, 'L47', 0) + 2.2); ceilingBoards(c, t, { hole: 1, hx: 160, hy: 120 }); if (k < 1) { const sc = lerp(3, 0.6, k); bottle(c, 160, lerp(70, 124, k), sc, { open: true }); } L(c, 160, 0, 160, 30, '#f0ece0', 1); dim(c, 0.2); if (t > at(S, 'L47', 2) - 0.3) plate(c, 40, 44, '穴をふさいで、部屋へ', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 110 }; }
    const t1 = at(S, 'L48', 1); if (t < t1 - 0.3 + 1.6) { R(c, 0, 0, W, H, '#1c140c'); R(c, 100, 40, 120, 110, '#4c3424'); R(c, 140, 70, 40, 40, '#3c2818'); cork(c, 160, 100, 5); plate(c, 40, 44, 'ポケットに、栓', '#f86868'); return { z: 1.06, fx: 160, fy: 96 }; }
    attic(c, t, { night: 1 }); const x = lerp(260, 120, sg(t, t1 + 1.3, t1 + 5)); torch(c, x - 8, 128, 2.9, 100, t); crawl(c, t, x, 152, { flip: true }); plate(c, 40, 44, 'もう一度、屋根裏へ', '#c8d8f0'); return { z: 1.06, fx: 180, fy: 112 };
  }
};
YH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L44', 0) - 0.4, at(S, 'L44', 1)]; };

/* ---- YI: the perfect crime — suicide, the locked room; Saburo's swagger; Akechi at the door; leading the detective to the scene (moves: the police leave, the grin, the walk) ---- */
const YI = {
  name: '完全犯罪', ch: '完全犯罪', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L49', 'SA8', 'L50', 'AK1', 'L51']);
    if (b === 'L49') { toeikan(c, t, {}); person(c, JUNSA, lerp(150, 330, sg(t, at(S, 'L49', 0) + 1, at(S, 'L49', 0) + 6)), 160, { f: walk(t), flip: false }); stamp(c, t, at(S, 'L49', 0) + 0.8, 80, 120, '自殺', 64, '#3c5c8c'); if (t > at(S, 'L49', 3) - 0.3) plate(c, 40, 44, '天井を疑う者は、いない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'SA8') return SBG(c, t);
    if (b === 'L50') { geshuku(c, t, { night: true }); sit(c, SABURO_K, 120, 158, { blink: blinkOf(t, 2) }); const k = sg(t, at(S, 'L50', 1), at(S, 'L50', 1) + 3); person(c, AKECHI, lerp(330, 220, k), 156, { f: k < 1 ? walk(t) : -1, flip: true, blink: blinkOf(t, 4) }); plate(c, 40, 48, '遠藤の死から3日目', '#f8e8b0'); return { z: 1.05, fx: 170, fy: 110 }; }
    if (b === 'AK1') return AC(c, t);
    R(c, 0, 0, W, 150, '#8c7458'); for (let i = 0; i < 6; i++) { R(c, 20 + i * 54, 40, 40, 80, '#6c5440'); R(c, 22 + i * 54, 42, 36, 76, '#c8b890'); } R(c, 0, 150, W, H - 150, '#6c5034'); const k = sg(t, at(S, 'L51', 0), at(S, 'L51', 0) + 6); robe(c, SABURO_K, lerp(60, 220, k), 158, { f: walk(t) }); person(c, AKECHI, lerp(20, 180, k), 156, { f: walk(t + 0.2), blink: blinkOf(t, 4) });
    if (t > at(S, 'L51', 1) - 0.3) plate(c, 40, 44, '犯人が、探偵を現場へ', '#f8e8b0'); return { z: 1.04, fx: lerp(80, 220, k), fy: 110 };
  }
};

/* ---- YJ: the alarm clock — Endo's room; Kitamura; the clock rings at six; "who winds the clock on the night he means to die?"; the ceiling knocked; the cigarette (moves: the bell, the knocking, the smoke) ---- */
const YJ = {
  name: '目覚まし時計', ch: '目覚まし時計', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L52', 'KI1', 'AK2', 'L53', 'L54', 'AK3', 'L55', 'AK4']);
    if (b === 'L52') { R(c, 0, 0, W, H, '#6c5438'); R(c, 0, 0, W, 24, '#3c2c1c'); R(c, 0, 150, W, H - 150, '#a89c6c'); R(c, 40, 128, 90, 6, '#5c3c24'); alarmClock(c, 70, 128, 1.6, t); cigBox(c, 96, 118, 1); person(c, AKECHI, 150, 156, { arm: 'point', blink: blinkOf(t, 4) }); person(c, KITAMURA, 250, 156, { flip: true, blink: blinkOf(t, 3) }); robe(c, SABURO_K, 210, 160, { flip: true, blink: blinkOf(t, 2) }); motes(c, t); plate(c, 40, 48, '遠藤の部屋', '#f8e8b0'); return { z: 1.08, fx: 140, fy: 112 }; }
    if (b === 'KI1') { if (t > at(S, 'KI1', 1) - 0.3 && t < at(S, 'KI1', 3) - 0.3) { R(c, 0, 0, W, H, '#2c2c34'); alarmClock(c, 160, 140, 4, t, { ring: true }); plate(c, 40, 44, '朝6時', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; } return KMC(c, t); }
    if (b === 'AK2') return ACX(c, t);
    if (b === 'L53') { if (t < at(S, 'L53', 1) - 0.3) { const r = SBF(c, t); return r; } R(c, 0, 0, W, H, '#6c5438'); R(c, 0, 0, W, 40, '#f4f0e8'); for (let x = 0; x < W; x += 40) R(c, x, 0, 1, 40, '#c8c4b8'); const k = Math.floor(t * 2) % 8; person(c, AKECHI, 40 + k * 32, 160, { arm: 'up', blink: blinkOf(t, 4) }); if (Math.sin(t * 12) > 0.3) TX(c, 'コン', 36 + k * 32, 44, '#3c2c1c', 12, null); plate(c, 40, 52, 'はがれた板は、ない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L54') { geshuku(c, t, { night: true }); sit(c, SABURO_K, 120, 158, { blink: blinkOf(t, 2) }); sit(c, AKECHI, 200, 158, { flip: true, blink: blinkOf(t, 4) }); for (let i = 0; i < 5; i++) { const u = fr(t * 0.4 + i / 5); E(c, 188 + Math.sin(u * 6 + i) * 4, 120 - u * 50, 2 + u * 4, 2 + u * 3, DA('#d8d8e0', 0.4 * (1 - u))); } return { z: 1.08, fx: 160, fy: 112 }; }
    if (b === 'AK3') return AC(c, t);
    if (b === 'L55') { R(c, 0, 0, W, H, '#1c1814'); cigBox(c, 120, 96 + Math.sin(t * 1.2) * 3, 4, { n: 0 }); for (let i = 0; i < 4; i++) { const u = fr(t * 0.3 + i / 4); E(c, 150 + Math.sin(u * 5 + i) * 10, 90 - u * 40, 3 + u * 5, 2 + u * 3, DA('#8c8c94', 0.25 * (1 - u))); } motes(c, t); plate(c, 40, 44, 'この三日、一本も', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    const r = ACX(c, t); return r;
  }
};
YJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'AK4', 0) - 0.3, at(S, 'AK4', 0) + 2.5]; };

/* ---- YK: the head in the closet — half a month quiet; the games are fun again; he opens the closet: a head hanging upside down, it smiles; Akechi comes down (moves: the door, the hanging head, the drop) ---- */
const YK = {
  name: '押入れの首', ch: '押入れの首', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L56', 'L57', 'L58', 'L59', 'AK5', 'L60', 'AK6']);
    if (b === 'L56') { asakusa(c, t, {}); robe(c, SABURO_K, lerp(40, 280, fr(t * 0.08)), 156, { f: walk(t), blink: blinkOf(t, 2) }); plate(c, 40, 44, 'それから、半月', '#f8e8b0'); if (t > at(S, 'L56', 2) - 0.3) plate(c, 40, 68, '遊びが、面白い', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L57') { geshuku(c, t, { night: true }); R(c, 20, 40, 90, 110, '#e8e0cc'); R(c, 64, 40, 2, 110, '#8c7c64'); const k = sg(t, at(S, 'L57', 1), at(S, 'L57', 1) + 1.5); R(c, 20, 40, 44 * (1 - k * 0.8), 110, '#d8d0bc'); robe(c, SABURO_K, 120, 158, { arm: 'reach', flip: true, blink: blinkOf(t, 2) }); return { z: 1.08, fx: 90, fy: 104 }; }
    if (b === 'L58') { oshiire(c, t, { head: sg(t, at(S, 'L58', 0), at(S, 'L58', 0) + 1.5) }); dim(c, 0.35); return { z: 1.15 + 0.1 * sg(t, at(S, 'L58', 0), at(S, 'L58', 0) + 4), fx: 164, fy: 60 }; }
    if (b === 'L59') { oshiire(c, t, { head: 1, smile: t > at(S, 'L59', 0) + 0.5 }); dim(c, 0.3); return { z: 1.35, fx: 164, fy: 60 }; }
    if (b === 'AK5') { geshuku(c, t, { night: true }); robe(c, SABURO_K, 260, 158, { blink: 0, expr: 'sad', f: walk(t) }); TX(c, '郷田君', 60, 80, '#f8e8b0', 16, null); return { z: 1.04, fx: 200, fy: 110 }; }
    if (b === 'L60') { const k = sg(t, at(S, 'L60', 0), at(S, 'L60', 0) + 1); oshiire(c, t, { lift: 14, lit: 0.6 }); person(c, AKECHI, 164, lerp(80, 162, k), { blink: blinkOf(t, 4) }); return { z: 1.08, fx: 164, fy: 104 }; }
    return ACS(c, t);
  }
};

/* ---- YL: the truth — the button; "it was you who killed Endo"; two hours; the trick; Akechi in the attic above him; the bottle in the cigarette box; the memory under the mind (moves: the button, the stamp, the attic, the spill) ---- */
const YL = {
  name: '真実', ch: 'シャツのボタン', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['AK7', 'L61', 'AK8', 'L62', 'AK9', 'L63', 'L64', 'L65']);
    if (b === 'AK7') { if (t > at(S, 'AK7', 1) - 0.3) { R(c, 0, 0, W, H, '#1c1814'); glow(c, 160, 104, 60, 40, '#f8e8b0', 0.12); button(c, 160, 104 + Math.sin(t * 1.5) * 4, 6); glow(c, 160, 104, 30, 30, '#f8f8f8', 0.1 + 0.08 * Math.sin(t * 3)); motes(c, t); plate(c, 40, 44, '天井裏で拾った', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; } return AC(c, t); }
    if (b === 'L61') { R(c, 0, 0, W, H, '#2c2418'); R(c, 100, 30, 120, 140, '#4c3424'); R(c, 156, 30, 8, 140, '#3c2818'); for (let i = 0; i < 4; i++) { if (i === 1) { c.save(); c.strokeStyle = '#c81818'; c.lineWidth = 2; c.beginPath(); c.arc(160, 56 + i * 28, 9, 0, TAU); c.stroke(); c.restore(); continue; } button(c, 160, 56 + i * 28, 1.6); } plate(c, 40, 130, '2番目のボタンが、ない', '#f86868'); motes(c, t); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'AK8') return ACX(c, t);
    if (b === 'L62') { if (t < at(S, 'L62', 1) - 0.3) return SBF(c, t); geshuku(c, t, { night: true }); sit(c, SABURO_K, 130, 158, { blink: 2, expr: 'sad' }); sit(c, AKECHI, 200, 158, { flip: true, blink: blinkOf(t, 6) }); const k = sg(t, at(S, 'L62', 1), at(S, 'L62', 2)); plate(c, 40, 44, '2時間', '#f8e8b0'); R(c, 240, 50, 40, 40, '#f4f0e0'); E(c, 260, 70, 18, 18, '#e8e4d4'); L(c, 260, 70, 260 + Math.cos(-1.57 + k * 12.6) * 14, 70 + Math.sin(-1.57 + k * 12.6) * 14, '#141414', 1); L(c, 260, 70, 260 + Math.cos(-1.57 + k * 1.05) * 9, 70 + Math.sin(-1.57 + k * 1.05) * 9, '#141414', 2); return { z: 1.06, fx: 165, fy: 110 }; }
    if (b === 'AK9') { const t3 = at(S, 'AK9', 3); if (t > t3 - 0.3) { R(c, 0, 0, W, H, '#1c1814'); button(c, 120, 104, 5); motes(c, t); stamp(c, t, t3, 220, 100, 'トリック', 80); return { z: 1.04, fx: 160, fy: 104 }; } return AC(c, t); }
    if (b === 'L63') { attic(c, t, { night: 1 }); person(c, AKECHI, 230, 152, { blink: blinkOf(t, 4), s: 0.9 }); R(c, 200, 160, 60, 2, DA('#f8e8b0', 0.5)); glow(c, 230, 160, 30, 6, '#f8e8b0', 0.2); motes(c, t); plate(c, 40, 44, '屋根裏から、のぞいていた', '#f8e8b0'); return { z: 1.08, fx: 220, fy: 120 }; }
    if (b === 'L64') { R(c, 0, 0, W, H, '#b0a474'); R(c, 60, 76, 120, 60, '#6c4830'); cigBox(c, 90, 92, 3, {}); c.save(); c.translate(150, 112); c.rotate(1.4); bottle(c, 0, 0, 2.4, { open: true }); c.restore(); for (let i = 0; i < 8; i++) P(c, 120 + hash(i) * 20, 108 + hash(i + 5) * 10, DA('#f8f8f8', 0.5 + 0.5 * Math.sin(t * 4 + i))); motes(c, t); plate(c, 40, 44, 'たばこの箱に、こぼれた毒', '#f8e8b0'); return { z: 1.1, fx: 130, fy: 96 }; }
    const t1 = at(S, 'L65', 1); if (t < t1 - 0.3) { roomTop(c, t, { hole: 1, r: 70, still: 1 }); const k = sg(t, at(S, 'L65', 0), at(S, 'L65', 0) + 1.2); bottle(c, lerp(150, 70, k), lerp(0, 76, k), 1.4, { open: true }); return { z: 1.06, fx: 120, fy: 90 }; }
    R(c, 0, 0, W, H, '#06040a'); glow(c, 160, 110, 80, 60, '#5c3c8c', 0.2); cigBox(c, 124, 100, 4); dim(c, 0.3); motes(c, t); plate(c, 40, 44, '見なかった、つもり', '#a8b0c0'); if (t > at(S, 'L65', 2) - 0.3) plate(c, 40, 68, 'たばこ嫌いの、理由', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 };
  }
};

/* ---- YM: ending — "you have already decided to give yourself up"; Akechi leaves; Saburo alone, dazed; the roof seen from outside, another shadow above (moves: the door, the lamp, the pull-back) ---- */
const YM = {
  name: '散歩者', ch: '結末', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['AK10', 'L66', 'L67']);
    if (b === 'AK10') return ACS(c, t);
    if (b === 'L66') { if (t < at(S, 'L66', 1) - 0.3) { R(c, 0, 0, W, H, '#1c1610'); R(c, 0, 150, W, H - 150, '#3c3020'); R(c, 120, 40, 60, 110, '#6c5438'); R(c, 124, 44, 52, 106, '#0c0a08'); const k = sg(t, at(S, 'L66', 0), at(S, 'L66', 0) + 3); person(c, AKECHI, lerp(150, 150, k), lerp(150, 150, k), { s: lerp(1, 0.5, k), blink: blinkOf(t, 4) }); return { z: 1.04, fx: 150, fy: 100 }; } const r = SBD(c, t); dim(c, 0.15 * sg(t, at(S, 'L66', 1), at(S, 'L66', 1) + 4)); return r; }
    toeikan(c, t, { night: true }); const k = sg(t, at(S, 'L67', 0), at(S, 'L67', 1) + 2); if (k < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, H); c.rect(lerp(100, 20, k), lerp(54, 40, k), lerp(120, 280, k), lerp(50, 110, k)); c.fillStyle = DA('#04040a', 0.6 * (1 - k)); c.fill('evenodd'); c.restore(); }
    if (t > at(S, 'L67', 1) - 0.3) { E(c, 200, 34, 8, 3, DA('#141418', 0.9)); E(c, 120, 34, 8, 3, DA('#141418', 0.9)); } return { z: 1.12 - 0.1 * k, fx: 160, fy: 80 };
  }
};

/* ---- short-only scenes ---- */
const SS1 = { name: '天井裏の男', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.1; }, draw(c, t, S) { if (t < 2.6) { attic(c, t, { night: 1 }); const x = lerp(60, 200, sg(t, 0, 2.6)); torch(c, x + 8, 128, 0.15, 160, t); crawl(c, t, x, 152); return { z: 1.2, fx: x, fy: 120 }; } roomTop(c, t, { hole: 1, snore: 1, r: 60 }); return { z: 1.15 + 0.1 * sg(t, 2.6, S.dur), fx: 158, fy: 104 }; } };
const SST = { name: '小瓶', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.1; }, draw(c, t, S) { R(c, 0, 0, W, H, '#140c08'); glow(c, 160, 100, 80, 60, '#f8d888', 0.12); bottle(c, 160, 130, 5, { glint: 1 }); return { z: 1.1 + 0.1 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SS2 = { name: '屋根の上', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { attic(c, t, { night: 1 }); crawl(c, t, 160, 152, { still: true, arm: 'reach' }); torch(c, 168, 126, 0.9, 50, t); E(c, 160, 4, 30, 8, DA('#141418', 0.8)); dim(c, 0.2); return { z: 1.1 + 0.15 * sg(t, 0, S.dur), fx: 160, fy: 60 }; } };

/* slow camera drift so that no shot stands still */
[YZ, YA, YB, YC, YD, YE, YF, YG, YH, YI, YJ, YK, YL, YM].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
