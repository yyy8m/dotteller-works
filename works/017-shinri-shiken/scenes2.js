/* ================= 文庫 #017 心理試験: scenes ================= */
const FACE = (fn, bg, spk, extra) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), { bg, spk });
const FC = FACE(fukiyaFace, ['#0c0c14', '#2c2c44'], 'fukiya');
const FCG = (c, t) => closeUp(c, t, fukiyaFace({ grin: true, blink: 0 }), { bg: ['#1c0404', '#5c1414'], spk: 'fukiya', lines: '#a83c3c' });
const FCF = (c, t) => { const r = closeUp(c, t, fukiyaFace({ fear: true }), { bg: ['#04080c', '#1c2c3c'], spk: 'fukiya', talk: false }); sweat(c, 196, 66, t); sweat(c, 120, 70, t + 0.4); return r; };
const SC = FACE(saitoFace, ['#141c24', '#3c4c5c'], 'saito');
const HC = FACE(hanjiFace, ['#1c140c', '#4c3c28'], 'hanji');
const AC = FACE(akechiFace, ['#0c1418', '#2c4c4c'], 'akechi');
const ACX = (c, t) => closeUp(c, t, akechiFace({ sharp: true, blink: blinkOf(t, 5) }), { bg: ['#04040c', '#1c1c3c'], spk: 'akechi', lines: '#5c6ca8' });

/* ---- QZ: cold open — Taisho Tokyo at night, gas lamps; the student walks; gloves, the wallet at the police desk; the gold screen with Komachi's torn face (moves: gaslight flicker, walking, the push-in on the screen) ---- */
const QZ = {
  name: '完全な殺人', ch: 'プロローグ', bgm: 'eerie',
  init(S) { S.t1 = at(S, 'C1', 0, 1e9); S.t2 = at(S, 'C2', 0, 1e9); S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (t < S.t1 - 0.3) { streetMachi(c, t, { time: 'night', gas: 90 }); person(c, FUKIYA_M, lerp(-10, 200, sg(t, 0, S.t1)), 156, { f: walk(t) }); plate(c, 40, 48, '大正の東京', '#c8d8f0'); return { z: 1.06, fx: lerp(80, 200, sg(t, 0, S.t1)), fy: 110 }; }
    if (t < S.t2 - 0.3) { policeDesk(c, t, { behind: () => person(c, JUNSA, 200, 134, { flip: true, blink: blinkOf(t, 3) }) }); person(c, FUKIYA, 110, 160, { arm: 'reach' }); R(c, 130, 108, 14, 9, '#6c3c24'); R(c, 132, 110, 10, 2, '#8c5c3c'); for (let i = 0; i < 3; i++) if (t > S.t1 + 0.8 + i * 1.2) plate(c, 40, 44 + i * 24, ['変装しない', '指紋も残さない', 'お金は警察へ'][i], '#f8e8b0'); return { z: 1.05, fx: 150, fy: 110 }; }
    R(c, 0, 0, W, H, '#0c0806'); byobu(c, 96, 50, 128, 120, { tear: sg(t, S.t2 + 1.5, S.t2 + 2), big: 2.2 }); glow(c, 160, 100, 120, 80, '#f8d888', 0.12); dim(c, 0.35);
    return { z: 1.1 + 0.6 * sg(t, S.t2, S.dur), fx: 208, fy: 95 };
  }
};

/* ---- QA: the scholar student — his lodging at night, books; the friend Saito; the old moneylender counting coins; "under the plant pot" (moves: lamp flicker, page turns, coins) ---- */
const QA = {
  name: '苦学生', ch: '秀才の計画', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'SA1', 'L4']);
    if (b === 'L1') { geshuku(c, t, {}); person(c, FUKIYA, 160, 152, { arm: t % 4 < 2 ? 'reach' : null, blink: blinkOf(t, 2) }); R(c, 150, 136, 14, 4, '#f0ece0'); if (t > at(S, 'L1', 2) - 0.3) plate(c, 40, 48, 'まれに見る秀才', '#f8e8b0'); if (t > at(S, 'L1', 4) - 0.3) plate(c, 40, 72, '学費のための内職', '#c8d8f0'); return { z: 1.08, fx: 160, fy: 110 }; }
    if (b === 'L2') { streetMachi(c, t, { time: 'day' }); const k = sg(t, at(S, 'L2', 0), at(S, 'L2', 0) + 6); person(c, FUKIYA, lerp(40, 150, k), 156, { f: k < 1 ? walk(t) : -1, blink: blinkOf(t, 2) }); person(c, SAITO, lerp(64, 174, k), 156, { f: k < 1 ? walk(t + 0.2) : -1, blink: blinkOf(t, 4) }); plate(c, 40, 48, '同級生・斎藤勇', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L3') { zashiki(c, t, { maple: true }); sit(c, OBAA, 160, 160, { blink: blinkOf(t, 1) }); for (let i = 0; i < 4; i++) { const u = fr(t * 0.5 + i / 4); E(c, 186 + i * 4, 156 - (u < 0.5 ? u * 8 : (1 - u) * 8), 3, 1.5, '#d8b048'); } plate(c, 40, 48, '小金を貸す老婆', '#f8e8b0'); if (t > at(S, 'L3', 3) - 0.3) plate(c, 40, 72, '家のどこかに、大金', '#f8c8c8'); return { z: 1.06, fx: 150, fy: 110 }; }
    if (b === 'SA1') return SC(c, t);
    geshuku(c, t, { night: true }); person(c, FUKIYA, 160, 152, { blink: blinkOf(t, 2) }); dim(c, 0.35); glow(c, 160, 110, 50, 40, '#f8d888', 0.2); plate(c, 40, 48, '考えが、形になっていく', '#f8e8b0');
    return { z: 1.1 + 0.1 * sg(t, at(S, 'L4', 0), S.dur), fx: 160, fy: 108 };
  }
};

/* ---- QB: half a year of thinking — the theory (a young future vs. an old hoard); the calendar pages; the visit two days before: her eyes go to the pot (moves: pages flying, the glance lines) ---- */
const QB = {
  name: '半年の考え', ch: '', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7']);
    if (b === 'L5') { const r = closeUp(c, t, fukiyaFace({ blink: blinkOf(t, 4) }), { bg: ['#0c0c14', '#2c2c44'], talk: false }); for (let i = 0; i < 8; i++) { const u = fr(t * 0.3 + i / 8); E(c, 40 + i * 32, 200 - u * 160, 4, 2, DA('#d8b048', 0.6 * (1 - u))); } plate(c, 40, 48, '未来ある青年の学費に', '#f8e8b0'); return r; }
    if (b === 'L6') { geshuku(c, t, { night: true }); person(c, FUKIYA, 160, 152, { arm: 'reach', blink: blinkOf(t, 2) }); const n = Math.floor(sg(t, at(S, 'L6', 0), at(S, 'L6', 3)) * 6); for (let i = 0; i < 6; i++) { if (i < n && t < at(S, 'L6', 4) - 0.3) { const u = fr(t * 0.8 + i / 6); c.save(); c.globalAlpha = 0.8 * (1 - u); calendarPage(c, 30 + i * 8 + u * 40, 60 - u * 30, String(i + 1) + '月'); c.restore(); } } if (t > at(S, 'L6', 4) - 0.3) { dim(c, 0.5, '#1c0404'); plate(c, 40, 48, '老婆を殺すほかはない', '#f86868'); } return { z: 1.06 + 0.06 * sg(t, at(S, 'L6', 4), S.dur), fx: 160, fy: 108 }; }
    zashiki(c, t, {}); sit(c, OBAA, 150, 160, { blink: 0, flip: true }); person(c, FUKIYA, 230, 160, { flip: true, blink: blinkOf(t, 2) });
    const g = (t - at(S, 'L7', 3)) % 2.4; if (t > at(S, 'L7', 3) - 0.3 && g < 1.2) { for (let i = 0; i < 3; i++) L(c, 142, 118, 80 - i * 4, 120 + i * 4, DA('#f8f0b0', 0.8)); glow(c, 63, 120, 24, 24, '#f8f0b0', 0.3); }
    plate(c, 40, 48, '事件の二日前', '#f8e8b0'); if (t > at(S, 'L7', 4) - 0.3) plate(c, 40, 72, '目が、植木鉢へ', '#f8c8c8');
    return { z: 1.06, fx: 140, fy: 112 };
  }
};

/* ---- QC: the day — the student in uniform and cape walks the empty street at noon; the lattice door; behind the shoji (shadows only); the fingertip tears Komachi's face; half the notes from the pot (moves: walking, the shadows on the paper, the tear) ---- */
const QC = {
  name: 'その日', ch: 'その日', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10']);
    if (b === 'L8') { streetMachi(c, t, { time: 'day' }); const k = sg(t, at(S, 'L8', 2), at(S, 'L8', 6)); person(c, FUKIYA_M, lerp(30, 236, k), 156, { f: k < 1 ? walk(t) : -1, blink: blinkOf(t, 2) }); plate(c, 40, 48, '制服・制帽・手袋', '#f8e8b0'); if (t > at(S, 'L8', 6) - 0.3) plate(c, 40, 72, '変装はしない', '#c8d8f0'); return { z: 1.05, fx: lerp(80, 220, k), fy: 110 }; }
    if (b === 'L9') {
      const t3 = at(S, 'L9', 2), t5 = at(S, 'L9', 4);
      if (t < t5 - 0.3) { zashiki(c, t, { screen: true }); for (let i = 0; i < 2; i++) VG(c, 198 + i * 62, 42, 56, 104, [DA('#1c0c08', 0), DA('#1c0c08', 0)]); const k = sg(t, t3, t3 + 0.5); c.save(); c.globalAlpha = 0.85; wallShadow(c, robeFig(OBAA, { k: 'sh' }), 250 - k * 6, 148, 1.1, 'ob'); wallShadow(c, modFig(FUKIYA, { k: 'sh', arm: k > 0 ? 'reach' : null }), 268 - k * 10, 148, 1.15, 'fk'); c.restore(); dim(c, 0.3 * k, '#1c0404'); plate(c, 40, 48, 'お茶をくみに立った時', '#f8e8b0'); return { z: 1.05 + 0.05 * k, fx: 240, fy: 100 }; }
      R(c, 0, 0, W, H, '#140c08'); byobu(c, 60, 40, 200, 150, { big: 3, tear: sg(t, t5 + 0.6, t5 + 1.6) }); const hx = lerp(330, 236, eOut(sg(t, t5 - 0.2, t5 + 0.8))); E(c, hx, 82, 9, 4, '#e0c8b0'); for (let i = 0; i < 4; i++) R(c, hx - 14 - i, 78 + i * 2, 8, 2, '#e0c8b0'); dim(c, 0.25);
      if (t > t5 + 1.2) plate(c, 40, 54, '小野小町の顔が、破れた', '#f8c8c8');
      return { z: 1.15 + 0.15 * sg(t, t5, at(S, 'L9', 6) + 2), fx: 210, fy: 80 };
    }
    zashiki(c, t, { screen: true, tear: 1, lift: Math.min(14, 20 * sg(t, at(S, 'L10', 0), at(S, 'L10', 1))), pack: t > at(S, 'L10', 1) ? 2 : 0 }); person(c, FUKIYA, 104, 160, { arm: 'reach', blink: blinkOf(t, 2) });
    if (t > at(S, 'L10', 1)) { const k = sg(t, at(S, 'L10', 1), at(S, 'L10', 2)); for (let i = 0; i < 6; i++) { const lx = i < 3 ? lerp(60, 92, k) : 60; R(c, lx - 6 + (i % 3) * 3, 120 - (i % 3) * 3, 10, 5, i < 3 ? '#a8c8a0' : '#98b890'); } }
    plate(c, 106, 48, 'お金を、半分だけ', '#f8e8b0'); if (t > at(S, 'L10', 4) - 0.3) plate(c, 106, 72, '半分なら、誰も気づかない', '#c8d8f0');
    return { z: 1.08, fx: 110, fy: 110 };
  }
};

/* ---- QD: the wallet — gloves and knife into the shrine's stone wall at dusk; the park, children on the swing; the police desk: "I just picked this up"; his grin (moves: the swing, the slow drop into the gap, the grin) ---- */
const QD = {
  name: '拾った財布', ch: '拾った財布', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'FK1', 'L12', 'FK2']);
    if (b === 'L11') {
      if (t < at(S, 'L11', 2) - 0.3) { stoneWall(c, t); person(c, FUKIYA_M, 140, 156, { arm: 'reach', blink: blinkOf(t, 2) }); const u = sg(t, at(S, 'L11', 0) + 1, at(S, 'L11', 1)); if (u < 1) R(c, 154, 100 + u * 8, 6, 4, '#3c3c44'); plate(c, 40, 48, '石垣の隙間へ', '#f8e8b0'); return { z: 1.12, fx: 150, fy: 100 }; }
      if (t < at(S, 'L11', 4) - 0.3) { park(c, t); person(c, FUKIYA, 90, 142, { blink: blinkOf(t, 2) }); plate(c, 40, 48, 'のんびりと、公園で', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
      streetMachi(c, t, { time: 'dusk', house: false, gas: 260 }); person(c, FUKIYA, lerp(40, 220, sg(t, at(S, 'L11', 4), S.dur)), 156, { f: walk(t), blink: blinkOf(t, 2) }); plate(c, 40, 48, '帰り道、警察署へ', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 };
    }
    if (b === 'FK1' || b === 'L12') { policeDesk(c, t, { behind: () => person(c, JUNSA, 200, 134, { flip: true, blink: blinkOf(t, 3), arm: b === 'L12' ? 'reach' : null }) }); person(c, FUKIYA, 110, 160, { arm: b === 'FK1' ? 'reach' : null, blink: blinkOf(t, 2) }); R(c, b === 'FK1' ? 130 : 160, 108, 14, 9, '#6c3c24'); R(c, b === 'FK1' ? 132 : 162, 110, 10, 2, '#8c5c3c');
      if (b === 'L12') { plate(c, 40, 48, '落とし主は、現れない', '#f8e8b0'); if (t > at(S, 'L12', 3) - 0.3) plate(c, 40, 72, '一年後には、自分のもの', '#f8c858'); }
      return { z: 1.05, fx: 150, fy: 110 }; }
    return FCG(c, t);
  }
};

/* ---- QE: the morning paper — the friend is arrested; Saito found the body, saw the pot, pocketed the rest (moves: the paper spins in, the money into the waistband) ---- */
const QE = {
  name: '朝の新聞', ch: '', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14']);
    if (b === 'L13') { geshuku(c, t, { night: false }); person(c, FUKIYA, 120, 156, { arm: 'reach', expr: t > at(S, 'L13', 1) ? 'shock' : 'normal', blink: blinkOf(t, 2) }); spinPaper(c, paperSpr('q17', '老婆殺し 学生を拘引', '同居の斎藤勇', '東京'), 206, 96, sg(t, at(S, 'L13', 0), at(S, 'L13', 0) + 1)); return { z: 1.05, fx: 170, fy: 100 }; }
    zashiki(c, t, { screen: true, tear: 1, dusk: true }); const k = sg(t, at(S, 'L14', 2), at(S, 'L14', 4)); person(c, SAITO, 110, 160, { arm: k > 0 && k < 1 ? 'reach' : null, expr: 'shock', blink: blinkOf(t, 4) }); if (k > 0 && k < 1) R(c, lerp(76, 104, k), lerp(120, 136, k), 8, 4, '#a8c8a0');
    plate(c, 140, 48, '出来心で、腹巻に', '#f8c8c8'); return { z: 1.06, fx: 120, fy: 110 };
  }
};

/* ---- QF: the examining judge — Kasamori, the amateur psychologist; Saito trembling, contradicting himself; a month; the report of the found wallet; "if only one sure clue"; the psychological test (moves: the trembling, the papers, the stamp) ---- */
const QF = {
  name: '予審判事', ch: '笠森判事', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17', 'HJ1', 'L18']);
    if (b === 'HJ1') return HC(c, t);
    court(c, t); person(c, HANJI, 210, 104, { blink: blinkOf(t, 3), arm: b === 'L17' ? 'reach' : null }); deskFront(c, 150, 96, { papers: true });
    if (b === 'L15') { plate(c, 40, 48, '予審判事・笠森', '#f8e8b0'); if (t > at(S, 'L15', 3) - 0.3) plate(c, 40, 72, '心理学にくわしい', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 100 }; }
    person(c, SAITO, 120 + Math.round(Math.sin(t * 30) * 0.7), 166, { expr: 'shock', blink: 0, flip: false });
    if (b === 'L16') { sweat(c, 126, 112, t); plate(c, 40, 48, '言うことが、二転三転', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 110 }; }
    if (b === 'L17') { calendarPage(c, 40, 76, '一か月'); if (t > at(S, 'L17', 2) - 0.3) { R(c, 100, 118, 22, 14, '#6c3c24'); R(c, 103, 121, 16, 3, '#8c5c3c'); TX(c, '五千円', 96, 134, '#f8e8b0', 12, '#000'); } if (t > at(S, 'L17', 4) - 0.3) plate(c, 40, 48, '届けたのは、蕗屋', '#f8c858'); return { z: 1.05, fx: 170, fy: 104 }; }
    plate(c, 40, 48, '疑わしいのは、二人だけ', '#f8e8b0'); stamp(c, t, at(S, 'L18', 3), 220, 80, '心理試験', 100);
    return { z: 1.05 + 0.05 * sg(t, at(S, 'L18', 3), S.dur), fx: 170, fy: 100 };
  }
};

/* ---- QG: the test and the rehearsal — pulse needles; the word cards (shoji → window, plant pot → ?); a week shut in with the dictionary; "pine"; humming (moves: the needles, the cards flipping, the stopwatch, the notes) ---- */
const QG = {
  name: '心理試験', ch: '心理試験', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'T2', 'L21', 'L22', 'L23']);
    if (b === 'L19') { R(c, 0, 0, W, H, '#1c1c24'); pulseChart(c, 40, 60, 240, 40, t, 0.2 + 0.8 * sg(t, at(S, 'L19', 2), at(S, 'L19', 3))); pulseChart(c, 40, 108, 240, 30, t + 0.4, 0.3, '#7c2c2c'); plate(c, 40, 30 + 18, '隠した心は、体に表れる', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L20' || b === 'T2') { R(c, 0, 0, W, H, '#2c2c34'); const ws = [['障子', '窓'], ['机', '本'], ['ペン', 'インキ'], ['植木鉢', '？'], ['お金', '？']]; const n = Math.min(5, 1 + Math.floor(sg(t, at(S, b, 0), at(S, b, 0) + (b === 'T2' ? 2.5 : 7)) * 5)); for (let i = 0; i < n; i++) wordCard(c, 86, 46 + i * 20, ws[i][0], ws[i][1], null, { hot: i >= 3, mark: i >= 3 }); const sw = (t * 0.9) % 1; E(c, 270, 120, 16, 16, '#c8c4bc'); E(c, 270, 120, 13, 13, '#f0ece0'); L(c, 270, 120, 270 + Math.sin(sw * TAU) * 11, 120 - Math.cos(sw * TAU) * 11, '#c81818'); R(c, 268, 101, 4, 4, '#8c8478'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L21') { geshuku(c, t, { night: true, dict: true }); person(c, FUKIYA, 160, 152, { arm: 'reach', blink: blinkOf(t, 2) }); for (let i = 0; i < 5; i++) { const u = fr(t * 0.5 + i / 5); { c.save(); c.globalAlpha = Math.max(0, 1 - u); TX(c, ['ナイフ', '血', '財布', '油紙', '屏風'][i], 60 + i * 40, 120 - u * 70, '#f8e8b0', 12, null); c.restore(); } } plate(c, 40, 48, '一週間の練習', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 108 }; }
    if (b === 'L22') { R(c, 0, 0, W, H, '#1c1c2c'); wordCard(c, 86, 70, '植木鉢', t > at(S, 'L22', 3) - 0.3 ? '松' : '', t > at(S, 'L22', 3) ? '0.6秒' : '', { mark: true }); wordCard(c, 86, 92, '油紙', t > at(S, 'L22', 4) - 0.3 ? '隠す' : '', '', { mark: true }); plate(c, 40, 48, '隠さないのが、いちばん安全', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    geshuku(c, t, { night: true }); person(c, FUKIYA, 160, 152, { blink: blinkOf(t, 2), expr: 'smile' }); noteFlo(c, 172, 100, t); person(c, SAITO, 70, 152, { k: 'ghost', expr: 'shock', blink: 0 }); dim(c, 0.15); plate(c, 40, 48, '鼻歌でも歌いたい', '#f8e8b0');
    return { z: 1.06, fx: 140, fy: 108 };
  }
};

/* ---- QH: the record — the next day, Akechi Kogoro calls at the judge's study; the record (Saito 6 seconds, Fukiya calm); "you could read it that way"; "Fukiya is the murderer" (moves: the record sheet, the bar of seconds, Akechi's hair) ---- */
const QH = {
  name: '判事の書斎', ch: '明智小五郎', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'HJ2', 'L25', 'AK1', 'L26', 'HJ3', 'AK2']);
    if (b === 'HJ2' || b === 'HJ3') return HC(c, t);
    if (b === 'AK1') return AC(c, t);
    if (b === 'AK2') return ACX(c, t);
    if (b === 'L25') { R(c, 0, 0, W, H, '#e8e0d0'); TX(c, '斎藤', 58, 120, '#1c1c24', 12, null); TX(c, '蕗屋', 138, 120, '#1c1c24', 12, null); const k = sg(t, at(S, 'L25', 0), at(S, 'L25', 0) + 2); R(c, 50, 116 - 56 * k, 36, 56 * k, '#c84c4c'); R(c, 130, 116 - 6 * k, 36, 6 * k, '#4c6c9c'); TX(c, '6秒', 56, 112 - 56 * k - 14, '#c81818', 12, null); TX(c, '0.6秒', 130, 96, '#2c3c6c', 12, null); R(c, 36, 116, 124, 2, '#1c1c24'); if (t > at(S, 'L25', 2) - 0.3) { wordCard(c, 166, 56, '植木鉢', '松', '', { mark: true }); } return { z: 1.03, fx: 160, fy: 100 }; }
    study(c, t, { time: 'day' }); deskFront(c, 100, 128, { papers: true }); seated(c, HANJI, 130, 158, { blink: blinkOf(t, 3) });
    const k = sg(t, at(S, 'L24', 2), at(S, 'L24', 4)); person(c, AKECHI, b === 'L24' ? lerp(300, 220, k) : 220, 158, { flip: true, f: b === 'L24' && k < 1 ? walk(t) : -1, blink: blinkOf(t, 4), arm: b === 'L26' ? 'reach' : null });
    if (b === 'L24') { plate(c, 40, 48, '心理試験の翌日', '#f8e8b0'); if (t > at(S, 'L24', 3) - 0.3) plate(c, 40, 72, '明智小五郎', '#f8c858'); }
    else plate(c, 40, 48, '罪のない者を、罪に陥れる', '#f8c8c8');
    return { z: 1.05, fx: 175, fy: 108 };
  }
};

/* ---- QI: the trap — the summons at dusk; tea in the study; "a lawyer" with shaggy hair; the gold screen question; "no scratch when I saw it", "Komachi too" (moves: walking at dusk, steam from the cups, the scratched screen remembered) ---- */
const QI = {
  name: '罠', ch: '罠', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'AK3', 'L30', 'FK3', 'FK4']);
    if (b === 'L27') { streetMachi(c, t, { time: 'dusk', house: false, gas: 250 }); person(c, FUKIYA, lerp(40, 230, sg(t, at(S, 'L27', 3), S.dur > 0 ? at(S, 'L27', 3) + 6 : 1)), 156, { f: walk(t * 1.2), blink: blinkOf(t, 2), expr: 'smile' }); plate(c, 40, 48, '斎藤の有罪が、決まった', '#f8e8b0'); if (t > at(S, 'L27', 5) - 0.3) plate(c, 40, 72, '恐ろしい罠とも知らずに', '#f86868'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'AK3') return AC(c, t);
    if (b === 'FK3' || b === 'FK4') { const r = FC(c, t); if (b === 'FK4') { c.save(); c.globalAlpha = 0.55; byobu(c, 20, 40, 80, 70, { tear: 1 }); c.restore(); } return r; }
    if (b === 'L30') { const r = closeUp(c, t, fukiyaFace({ blink: 0 }), { bg: ['#04080c', '#1c2c3c'], talk: false }); sweat(c, 196, 66, t); c.save(); c.globalAlpha = 0.35 + 0.2 * Math.sin(t * 6); byobu(c, 20, 40, 80, 70, { tear: 1 }); c.restore(); plate(c, 40, 44, '屏風、ということば', '#f8c8c8'); return r; }
    study(c, t, { time: 'dusk' }); deskFront(c, 100, 128, { tea: [20, 54, 90] }); seated(c, HANJI, 130, 158, { blink: blinkOf(t, 3) }); seated(c, AKECHI, 210, 158, { flip: true, blink: blinkOf(t, 4) }); seated(c, FUKIYA, 170, 166, { blink: blinkOf(t, 2), expr: b === 'L28' ? 'smile' : 'normal' });
    for (let i = 0; i < 3; i++) { const u = fr(t * 0.6 + i / 3); P(c, 124 + i * 34 + Math.sin(u * 6), 118 - u * 10, DA('#f0f0f0', 0.6 * (1 - u))); }
    if (b === 'L28') plate(c, 40, 48, '弁護士だと紹介された男', '#f8e8b0'); else plate(c, 40, 48, '金屏風の、傷', '#f8c8c8');
    return { z: 1.06, fx: 170, fy: 112 };
  }
};

/* ---- QJ: too quick — the eight dangerous words, each a little faster than the harmless ones; 0.6 s; the eyes he cannot look away from; he cannot laugh or cry (moves: the bars shrinking, the stare, the freezing face) ---- */
const QJ = {
  name: '早すぎた答え', ch: '早すぎた答え', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'AK4', 'L32', 'L33']);
    if (b === 'L31') { study(c, t, { time: 'dusk' }); deskFront(c, 100, 128, { tea: [20, 54, 90], papers: true }); seated(c, HANJI, 130, 158, { blink: blinkOf(t, 3) }); seated(c, AKECHI, 210, 158, { flip: true, arm: 'reach', blink: blinkOf(t, 4) }); seated(c, FUKIYA, 170, 166, { blink: blinkOf(t, 2) }); plate(c, 40, 48, '昨日の記録', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 112 }; }
    if (b === 'AK4') { R(c, 0, 0, W, H, '#e8e0d0'); const ws = [['頭', '0.9'], ['緑', '0.7'], ['植木鉢', '0.6'], ['油紙', '0.6'], ['犯罪', '0.6']]; for (let i = 0; i < 5; i++) { const hot = i >= 2, v = parseFloat(ws[i][1]), k = sg(t, at(S, 'AK4', 0) + i * 0.5, at(S, 'AK4', 0) + i * 0.5 + 0.6); TX(c, ws[i][0], 50, 50 + i * 20, hot ? '#c81818' : '#1c1c24', 12, null); R(c, 110, 52 + i * 20, 150 * v * k, 10, hot ? '#c84c4c' : '#7c8c9c'); TX(c, ws[i][1] + '秒', 116 + 150 * v * k, 50 + i * 20, '#3c3c44', 12, null); } return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L32') { const r = closeUp(c, t, akechiFace({ sharp: true, blink: 0 }), { bg: ['#04040c', '#1c1c3c'], talk: false }); plate(c, 40, 48, '早すぎた', '#f86868'); return r; }
    return FCF(c, t);
  }
};
QJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L33', 0), S.dur + 2]; };

/* ---- QK: the truth — "when was the screen brought in?" "the day before: the 4th"; two calendar pages: the 3rd (no screen in the room), the 4th (the screen arrives); he saw it only on the day of the murder; "a fatal wound" (moves: the pages, the empty alcove, the red X) ---- */
const QK = {
  name: '屏風の日付', ch: '屏風の日付', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['AK5', 'HJ4', 'L34', 'L35', 'AK6', 'L36']);
    if (b === 'AK5') return AC(c, t);
    if (b === 'HJ4') { const r = HC(c, t); calendarPage(c, 230, 50, '4日', { red: true }); return r; }
    if (b === 'L34') { zashiki(c, t, {}); const k = eOut(sg(t, at(S, 'L34', 1), at(S, 'L34', 3))); byobu(c, lerp(330, 124, k), 70, 64, 80, {}); robe(c, JOCHU, lerp(380, 196, k), 160, { f: k < 1 ? walk(t) : -1, flip: true }); calendarPage(c, 240, 40, '4日', { red: true }); plate(c, 40, 48, '事件の前の日に、届いた', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 100 }; }
    if (b === 'L35') { zashiki(c, t, {}); calendarPage(c, 240, 40, '3日'); if (t > at(S, 'L35', 1) - 0.3) { R(c, 140, 80, 44, 60, DA('#ffffff', 0.15)); TX(c, '？', 154, 98, '#c81818', 16, null); } if (t > at(S, 'L35', 3) - 0.3) { dim(c, 0.6, '#1c0404'); byobu(c, 124, 70, 64, 80, { tear: 1 }); plate(c, 40, 48, '見たのは、あの日だけ', '#f86868'); } else plate(c, 40, 48, '二日前、屏風はなかった', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 }; }
    if (b === 'AK6') return ACX(c, t);
    study(c, t, { time: 'night' }); deskFront(c, 100, 128, { tea: [20, 54, 90] }); seated(c, HANJI, 130, 158, { blink: blinkOf(t, 3) }); seated(c, AKECHI, 210, 158, { flip: true, blink: blinkOf(t, 4) }); seated(c, FUKIYA, 170, 166, { expr: 'shock', blink: 0 });
    plate(c, 40, 48, '裏の、裏を行く', '#f8e8b0'); return { z: 1.08, fx: 170, fy: 112 };
  }
};

/* ---- QL: the confession — the white face, the sweat, the revolving lantern of memories; "do you hear it? the pen in the next room"; the signature and the thumb print; Akechi's last word; the street at night (moves: the lantern turning, the fusuma sliding, the slow fade) ---- */
const QL = {
  name: '署名', ch: '署名', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L37', 'AK7', 'L38', 'L39', 'L40']);
    if (b === 'L37') { if (t > at(S, 'L37', 2) - 0.3 && t < at(S, 'L37', 5) - 0.3) { R(c, 0, 0, W, H, '#0c0808'); const a = t * 0.6; for (let i = 0; i < 6; i++) { const x = 160 + Math.sin(a + i * TAU / 6) * 90, s = Math.cos(a + i * TAU / 6); if (s < 0) continue; c.save(); c.globalAlpha = 0.3 + 0.5 * s; R(c, x - 20, 70, 40, 50, ['#3c2c1c', '#2c3c4c', '#4c2c2c', '#2c4c2c', '#3c3c2c', '#2c2c4c'][i]); person(c, i % 2 ? FUKIYA : Object.assign({}, KIDS[0], { id: 'fy' }), x, 118, { s: 1, k: 'm' + i }); c.restore(); } glow(c, 160, 96, 80, 50, '#f8c868', 0.12); plate(c, 40, 48, '走馬灯', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; } return FCF(c, t); }
    if (b === 'AK7') { const r = AC(c, t); for (let i = 0; i < 4; i++) { const u = fr(t * 0.8 + i / 4); { c.save(); c.globalAlpha = Math.max(0, 0.7 * (1 - u)); TX(c, 'サラサラ', 210 + i * 6, 150 - u * 90, '#c8d8f0', 12, null); c.restore(); } } return r; }
    study(c, t, { time: 'night' }); deskFront(c, 100, 128, { papers: true }); seated(c, HANJI, 130, 158, { blink: blinkOf(t, 3) });
    if (b === 'L38') { person(c, SHOSEI, 270, 158, { flip: true, blink: blinkOf(t, 1) }); seated(c, FUKIYA, 170, 166, { arm: 'reach', expr: 'sad', blink: 0 }); seated(c, AKECHI, 210, 158, { flip: true, blink: blinkOf(t, 4) }); if (t > at(S, 'L38', 2) - 0.3) { E(c, 160, 124, 3, 2, '#c81818'); } plate(c, 40, 48, '署名し、拇印を押した', '#f8e8b0'); return { z: 1.08, fx: 170, fy: 112 }; }
    if (b === 'L39') { seated(c, AKECHI, 210, 158, { flip: true, blink: blinkOf(t, 4) }); seated(c, FUKIYA, 170, 166, { expr: 'sad', blink: 2 }); plate(c, 40, 48, 'ふだんの会話の中で', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 110 }; }
    streetMachi(c, t, { time: 'night', gas: 160, house: false }); person(c, AKECHI, lerp(150, 300, sg(t, at(S, 'L40', 2), S.dur)), 156, { f: walk(t), blink: blinkOf(t, 4) }); dim(c, sg(t, lastSe(S), S.dur) * 0.8);
    if (t > at(S, 'L40', 2) - 0.3 && t < lastSe(S)) plate(c, 40, 48, 'ただ一つの、思い出話', '#f8e8b0');
    return { z: 1.06 - 0.04 * sg(t, at(S, 'L40', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- short-only scenes ---- */
const SS1 = { name: '完全な殺人', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { policeDesk(c, t, { behind: () => person(c, JUNSA, 200, 134, { flip: true }) }); person(c, FUKIYA, 110, 160, { arm: 'reach', blink: blinkOf(t, 2) }); R(c, 130, 108, 14, 9, '#6c3c24'); return { z: 1.08 + 0.06 * sg(t, 0, S.dur), fx: 166, fy: 104 }; } };
const SS2 = { name: '屏風', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { R(c, 0, 0, W, H, '#0c0806'); byobu(c, 60, 40, 200, 150, { big: 3, tear: 1 }); dim(c, 0.3); return { z: 1.1 + 0.2 * sg(t, 0, S.dur), fx: 210, fy: 80 }; } };

/* slow camera drift so that no shot stands still */
[QZ, QA, QB, QC, QD, QE, QF, QG, QH, QI, QJ, QK, QL].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
