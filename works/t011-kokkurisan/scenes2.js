/* ================= 都市伝説 #011 こっくりさん: scenes ================= */
const SC = (c, t, o = {}) => closeUp(c, t, sakiFace({ blink: blinkOf(t, 5), fear: o.fear }), { bg: o.bg || ['#2c3450', '#5c6c8c'], spk: 'saki' });
const MC = (c, t) => closeUp(c, t, mikaFace({ blink: blinkOf(t, 4) }), { bg: ['#3c2c34', '#7c5c6c'], spk: 'mika' });
const SX = 40, SY = 38, SS = 1; // where the sheet is drawn in the close shots (sheet coords → screen: SX + x, SY + y)
const handsShot = (c, t, k = 0) => { bgF(c, '#2c2418', t); PF(c, [40, 140, 100, 64, 260, 64, 300, 140], '#7c5c3c'); PF(c, [76, 128, 118, 74, 236, 74, 262, 128], '#f4f0e4'); L(c, 170, 80, 170, 96, '#c81818', 2); L(c, 158, 82, 182, 82, '#c81818', 2); const cx = 172 + Math.sin(t * 1.3 + k) * 26, cy = 104 + Math.cos(t * 0.9 + k) * 8; E(c, cx, cy, 9, 5, '#a85c2c'); E(c, cx, cy - 1, 7, 4, '#d08c4c'); for (const [sx, sy, col] of [[20, 150, '#e8e8f0'], [320, 150, '#e8e8f0'], [170, 160, '#2c3450']]) { const dx = cx - sx, dy = cy - sy, n = Math.hypot(dx, dy), ex = cx - dx / n * 6, ey = cy - dy / n * 4; L(c, sx, sy, (sx + ex) / 2, (sy + ey) / 2, col, 12); L(c, (sx + ex) / 2, (sy + ey) / 2, ex, ey, '#ecd0b8', 6); E(c, ex, ey, 4, 3, '#ecd0b8'); } };
const sheetAt = (c, t, coin, o = {}) => { bgF(c, '#5c4c34', t); R(c, 20, 30, 280, 160, '#8c6c44'); sheet(c, SX, SY, Object.assign({ coin, fingers: o.fingers == null ? 3 : o.fingers }, o)); };

/* ---- KRZ: cold open — an empty classroom after school, a sheet and a coin; three fingers on the coin; it slides; then darker (moves: the coin glides from the torii, the window light fades) ---- */
const KRZ = {
  name: '放課後の机', ch: '噂', bgm: 'eerie',
  init(S) { S.tMove = at(S, 'C1', 2) - 0.3; S.tDark = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tDark) { classroom(c, t, { dark: true, torii: 0.6 }); R(c, 110, 108, 100, 10, '#3c3428'); E(c, 160, 106, 6, 3, '#b8743c'); return { z: 1.06 + 0.06 * sg(t, S.tDark, S.dur), fx: 160, fy: 100 }; }
    if (t > at(S, 'C1', 0) - 0.3) { const k = sg(t, S.tMove, S.tMove + 3); sheetAt(c, t, coinPath([SPOT.torii, [120, 50], SPOT.hai], k), {}); return { z: 1.06, fx: SX + 120, fy: SY + 56 }; }
    classroom(c, t, { dusk: true }); R(c, 110, 108, 100, 10, '#c8a878'); R(c, 120, 102, 60, 6, '#f4f0e4'); E(c, 160, 104, 4, 2, '#b8743c');
    return { z: 1.04 + 0.06 * sg(t, 0, S.tDark), fx: 160, fy: 100 };
  }
};

/* ---- KRA: what it is — divination with paper and a coin; popular in the Showa era; banned in some schools (moves: chalk on the board, the notice slides) ---- */
const KRA = {
  name: '占いの遊び', ch: 'こっくりさんとは', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x']);
    if (b === 'L1x') { classroom(c, t, { dusk: true }); R(c, 190, 34, 110, 50, '#f0ece0'); TX(c, 'こっくりさん', 200, 40, '#1c1c1c', 16, null); TX(c, '禁止', 226, 60, '#c81818', 16, null); return { z: 1.06, fx: 240, fy: 60 }; }
    sheetAt(c, t, SPOT.torii, { fingers: 0 });
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- KRB: the rules — torii, yes, no, the kana chart; the coin on the torii, fingers on it, the call; the rules (don't let go; ask it to go home; tear the sheet; spend the coin within three days) (moves: the chart draws itself, the rule cards stack) ---- */
const KRB = {
  name: '決まり', ch: '決まり', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L2x', 'L3', 'L3x']);
    if (b === 'L3' || b === 'L3x') { bgF(c, '#1c1c24', t); const rules = ['途中で指を離さない', 'お帰りいただく', '紙は細かく破る', '十円玉は三日で使う']; const n = b === 'L3' ? 2 : 4; for (let i = 0; i < n; i++) { const k = sg(t, at(S, b, Math.min(i % 2, 1)) - 0.3, at(S, b, Math.min(i % 2, 1)) + 0.2); R(c, 40, 44 + i * 22, 240 * k, 18, '#f0ece0'); if (k >= 1) TX(c, (i + 1) + '　' + rules[i], 48, 45 + i * 22, '#1c1c1c', 16, null); } return { z: 1.02, fx: 160, fy: 86 }; }
    if (b === 'L2x') { sheetAt(c, t, SPOT.torii, { fingers: Math.min(3, Math.floor(sg(t, at(S, 'L2x', 0), at(S, 'L2x', 2)) * 4)) }); return { z: 1.06, fx: SX + 120, fy: SY + 56 }; }
    sheetAt(c, t, null, { fingers: 0 });
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- KRC: autumn, after school — Saki, Mika and a friend stay behind; Saki remembers being scolded as a child; Mika draws the sheet; "let's try"; the far shouts of the sports clubs; the call (moves: the pen, the sunset through the windows) ---- */
const KRC = withCuts({
  name: '秋の放課後', ch: '放課後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L4y', 'L4x', 'L5']);
    const girls = () => { R(c, 110, 116, 100, 8, '#c8a878'); R(c, 114, 124, 4, 20, '#5c5c5c'); R(c, 202, 124, 4, 20, '#5c5c5c'); person(c, SAKI, 100, 150, { f: -1 }); person(c, MIKA, 160, 150, { s: 0.9, f: -1, arm: b === 'L4x' ? 'fwd' : null }); person(c, TOMO, 220, 150, { f: -1, flip: true }); };
    if (b === 'L4y') { R(c, 0, 0, W, H, '#c8b890'); dim(c, 0.2, '#8c6c44'); classroom(c, t, {}); c.save(); c.globalAlpha = 0.6; R(c, 0, 0, W, H, '#e8d8a8'); c.restore(); person(c, Object.assign({}, SAKI, { id: 'skk', kid: true }), 140, 150, { f: -1 }); person(c, { id: 'tc', top: 'jacket', coat: '#5c5c64', shirt: '#e8e4d8', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#3c3c3c', hairStyle: 'short' }, 190, 150, { f: -1, flip: true, arm: 'point' }); plate(c, 40, 48, '小学生のころ', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 160, fy: 100 }; }
    classroom(c, t, { dusk: true }); girls(); if (b === 'L4') plate(c, 40, 48, '高校二年生の秋', '#1c1c24', '#f8f0d8'); if (b === 'L5') { for (let i = 0; i < 2; i++) TX(c, 'ファイト', 20 + i * 60, 44 + i * 6, '#c8c0a8', 12, null); }
    return { z: 1.04 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 110 };
  }
}, [['M1', (c, t) => MC(c, t)], ['K1', (c, t) => { sheetAt(c, t, SPOT.torii, {}); return { z: 1.08, fx: SX + 120, fy: SY + 56 }; }]]);

/* ---- KRD: it moves — nothing, then a slide to "yes"; small questions (letters, scores) and laughter; faster, damp fingertips; "are you really here?" — yes; "where are you now?" — U, SHI, RO (moves: the coin's path over the kana, the red highlight) ---- */
const KRD = withCuts({
  name: '十円玉', ch: '動き出す', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L6x', 'L7', 'L8', 'L8x', 'L9', 'L10', 'L11', 'L11x', 'L12']);
    if (b === 'L12') { bgF(c, '#0c0c10', t); TX(c, 'う し ろ', 120, 70, '#c81818', 16, null); return { z: 1.06 + 0.1 * sg(t, at(S, 'L12', 0), S.dur), fx: 160, fy: 76 }; }
    if (b === 'L11' || b === 'L11x') { const pts = [SPOT.torii, kanaPos('う'), kanaPos('し'), kanaPos('ろ')]; const k = b === 'L11' ? 0.33 * sg(t, at(S, 'L11', 0), at(S, 'L11', 1)) : 0.33 + 0.67 * sg(t, at(S, 'L11x', 0), at(S, 'L11x', 2)); const hl = k < 0.4 ? 'う' : k < 0.75 ? 'し' : 'ろ'; sheetAt(c, t, coinPath(pts, k), { hl }); dim(c, 0.2); return { z: 1.08, fx: SX + 110, fy: SY + 80 }; }
    if (b === 'L10' || b === 'L6x' || b === 'L7') { const k = b === 'L6x' ? sg(t, at(S, 'L6x', 0), at(S, 'L6x', 1)) : 1; sheetAt(c, t, coinPath([SPOT.torii, SPOT.hai], k), {}); return { z: 1.06, fx: SX + 80, fy: SY + 56 }; }
    if (b === 'L8' && t > at(S, 'L8', 1) - 0.1) { handsShot(c, t); return { z: 1.04 + 0.04 * sg(t, at(S, 'L8', 1), at(S, 'L8x', 0)), fx: 170, fy: 100 }; }
    if (b === 'L8' || b === 'L8x') { const sp = b === 'L8x' ? 1.6 : 0.8; const pts = [SPOT.torii, kanaPos('さ'), kanaPos('き'), kanaPos('な'), kanaPos('ろ'), SPOT.torii]; sheetAt(c, t, coinPath(pts, (t * sp * 0.15) % 1), {}); return { z: 1.04, fx: SX + 120, fy: SY + 60 }; }
    if (b === 'L9') { classroom(c, t, { dusk: true }); dim(c, 0.15); person(c, MIKA, 160, 150, { s: 0.9, f: -1 }); return { z: 1.1, fx: 160, fy: 100 }; }
    sheetAt(c, t, SPOT.torii, {});
    return { z: 1.04, fx: SX + 120, fy: SY + 56 };
  }
}, [['M2', (c, t) => MC(c, t)], ['M3', (c, t) => MC(c, t)]]);

/* ---- KRE: behind them — the back of the classroom, nobody; the chalk torii in the corner of the board; the friend lets go; the coin circles; "please go home" — no; dark outside; it spells MI-KA; again and again; at last back to the torii (moves: the circling coin, the window darkening, the board) ---- */
const KRE = withCuts({
  name: '教室の後ろ', ch: 'うしろ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L13x', 'L14', 'L15', 'L16', 'L16x', 'L17', 'L18', 'L19', 'L20']);
    if (b === 'L20') { const k = sg(t, at(S, 'L20', 1), at(S, 'L20', 3)); sheetAt(c, t, coinPath([kanaPos('か'), [120, 50], SPOT.torii], k), { fingers: 2 }); dim(c, 0.3); return { z: 1.06, fx: SX + 120, fy: SY + 56 }; }
    if (b === 'L18' || b === 'L19') { const k = b === 'L18' ? sg(t, at(S, 'L18', 2), at(S, 'L18', 3) + 0.5) : 1; const hl = k < 0.5 ? 'み' : 'か'; sheetAt(c, t, coinPath([SPOT.iie, kanaPos('み'), kanaPos('か')], k), { fingers: 2, hl }); dim(c, 0.35); return { z: 1.08, fx: SX + 140, fy: SY + 80 }; }
    if (b === 'L17') { classroom(c, t, { dark: true, torii: 0.8 }); person(c, SAKI, 120, 150, { f: -1 }); person(c, MIKA, 160, 150, { f: -1 }); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L16' || b === 'L16x') { sheetAt(c, t, SPOT.iie, { fingers: 2 }); dim(c, 0.3); return { z: 1.06, fx: SX + 200, fy: SY + 56 }; }
    if (b === 'L15') { const a = t * 3; sheetAt(c, t, [120 + Math.cos(a) * 50, 70 + Math.sin(a) * 30], { fingers: 2 }); dim(c, 0.25); return { z: 1.04, fx: SX + 120, fy: SY + 60, sx: Math.sin(t * 30) > 0.9 ? 1 : 0 }; }
    if (b === 'L14') { classroom(c, t, { dusk: true, torii: 0.8 }); dim(c, 0.2); person(c, SAKI, 110, 150, { f: -1 }); person(c, MIKA, 150, 150, { f: -1 }); person(c, TOMO, lerp(200, 260, sg(t, at(S, 'L14', 0), at(S, 'L14', 0) + 0.8)), 150, { f: -1, flip: true, arm: 'up' }); return { z: 1.04, fx: 160, fy: 100 }; }
    classroom(c, t, { dusk: true, torii: b === 'L13x' ? 1 : 0.5 }); dim(c, 0.25);
    return { z: b === 'L13x' ? 1.3 : 1.08, fx: b === 'L13x' ? 290 : 246, fy: b === 'L13x' ? 74 : 60 };
  }
}, [['K2', (c, t) => SC(c, t, { fear: true })], ['K3', (c, t) => SC(c, t, { fear: true, bg: ['#1c1c2c', '#3c3c5c'] })]]);
// horror cut: the chalk torii, closer, glowing faintly
const KRH0 = { name: '黒板の鳥居', bgm: null, grade: false, init(S) { S.dur = 3.2; }, draw(c, t, S) { R(c, 0, 0, W, H, '#0c1c14'); c.save(); c.globalAlpha = 0.85 + 0.15 * Math.sin(t * 20); L(c, 130, 70, 130, 150, '#f0f0e8', 4); L(c, 190, 70, 190, 150, '#f0f0e8', 4); L(c, 110, 62, 210, 62, '#f0f0e8', 6); L(c, 120, 80, 200, 80, '#f0f0e8', 3); c.restore(); glow(c, 160, 100, 80, 60, '#c8f0d8', 0.15); return { z: 1 + 0.1 * sg(t, 0, S.dur), fx: 160, fy: 100, sx: t < 0.4 ? Math.round(Math.sin(t * 90) * 2) : 0 }; } };

/* ---- KRF: three days — the torn sheet in the bin; Mika pockets the coin; day 1: she turns to the back of the room, the friend avoids them; day 2: the purse won't open, a coin clinks in the bag; day 3: the purse is empty (moves: day cards, the turning head, the empty purse) ---- */
const KRF = {
  name: '三日のうちに', ch: '三日', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L22x', 'L23', 'L24']);
    const day = (n) => plate(c, 40, 48, n, '#1c1c24', '#f8f0d8');
    if (b === 'L24') { bgF(c, '#1c1418', t); E(c, 160, 96, 70, 36, '#c85c6c'); E(c, 160, 92, 60, 26, '#2c1c1c'); R(c, 140, 60, 40, 8, '#d8c060'); E(c, 150, 60, 5, 5, '#e8d070'); E(c, 170, 60, 5, 5, '#e8d070'); plate(c, 116, 124, '十円玉が、ない', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L23') { classroom(c, t, { dusk: true }); person(c, SAKI, 130, 150, { f: -1 }); person(c, MIKA, 180, 150, { f: -1, flip: true, arm: 'fwd' }); day('三日目の夕方'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L22x') { classroom(c, t, {}); R(c, 140, 130, 40, 28, '#3c3c44'); if (Math.floor(t * 2) % 3 === 0) TX(c, 'ちゃりん', 130, 104, '#f8e8b0', 12, null); person(c, MIKA, 220, 150, { f: -1, flip: true }); day('二日目'); return { z: 1.06, fx: 180, fy: 110 }; }
    if (b === 'L22') { classroom(c, t, {}); for (let i = 0; i < 4; i++) person(c, [SAKI, MIKA, TOMO, SAKI][i], 50 + i * 60, 150, { f: -1, flip: i === 1 && Math.sin(t * 1.3) > 0.3 }); day('次の日'); return { z: 1.04, fx: 140, fy: 110 }; }
    classroom(c, t, { dark: true }); R(c, 60, 130, 30, 30, '#5c5c64'); for (let i = 0; i < 8; i++) R(c, 64 + (i % 4) * 6, 126 - Math.floor(i / 4) * 4, 5, 4, '#f4f0e4'); person(c, MIKA, 180, 150, { f: -1 }); E(c, 190, 122, 3, 3, '#b8743c');
    return { z: 1.04, fx: 140, fy: 110 };
  }
};

/* ---- KRG: that night — a guard's torch in the dark corridor; on the desk, the coin; under it, the sheet made whole, the coin on MI; the chalk torii drawn again (moves: the torch beam, dust in the light) ---- */
const KRG = {
  name: '夜の教室', ch: 'その夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L25x', 'L25y', 'L26']);
    if (b === 'L25x') { sheetAt(c, t, kanaPos('み'), { fingers: 0, hl: 'み', torn: true }); dim(c, 0.35); beam(c, 20, 0, 0.8, 260, 0.2, 0.25); return { z: 1.08, fx: SX + 90, fy: SY + 70 }; }
    if (b === 'L25y') { classroom(c, t, { dark: true, torii: 1 }); beam(c, 60, 40, -0.1, 260, 0.12, 0.3); return { z: 1.3, fx: 290, fy: 74 }; }
    if (b === 'L26') { classroom(c, t, { dark: true, torii: 0.4 }); dim(c, 0.4); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L25' && t > at(S, 'L25', 3) + 0.4) { R(c, 0, 0, W, H, '#0c0c10'); R(c, 0, 70, W, 90, '#4c3828'); R(c, 0, 70, W, 3, '#6c5038'); c.save(); c.globalAlpha = 0.28; E(c, 160, 96, 90, 32, '#f8f0c8'); c.globalAlpha = 0.22; E(c, 160, 96, 54, 20, '#f8f0c8'); c.restore(); E(c, 160, 100, 22, 6, 'rgba(0,0,0,0.4)'); E(c, 160, 94, 22, 10, '#a85c2c'); E(c, 160, 93, 18, 8, '#d08c4c'); TX(c, '10', 152, 86, '#8c4c1c', 16, null); return { z: 1.04 + 0.05 * sg(t, at(S, 'L25', 3), S.dur), fx: 160, fy: 94 }; }
    classroom(c, t, { dark: true }); const sw = Math.sin(t * 1.2) * 0.3; beam(c, 30, 120, -0.2 + sw, 220, 0.14, 0.3); shadow(c, GUARD, 30, 150, { col: '#1c1c24' }); R(c, 140, 118, 50, 6, '#3c3428'); E(c, 165, 116, 4, 2, '#b8743c');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- KRJ: the rumour itself — from Western table-turning in the Meiji era, it is said; fox, dog, raccoon-dog: 狐狗狸; the unconscious push of fingertips; why it lasts; easy to call, hard to send home (moves: the table tilts, the three animals, arrows on the fingers) ---- */
const KRJ = {
  name: '噂のかたち', ch: 'なぜ怖いのか', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L27x', 'L28', 'L28y', 'L28x', 'L29', 'L29x']);
    if (b === 'L29' || b === 'L29x') { classroom(c, t, { dark: true, torii: 0.6 }); if (b === 'L29') { plate(c, 40, 48, '呼ぶのは、ひと言', '#f8e8b0'); plate(c, 40, 72, '帰ってもらうのは…', '#f8c8c8'); } return { z: 1.06, fx: 200, fy: 80 }; }
    if (b === 'L28' || b === 'L28y' || b === 'L28x') { sheetAt(c, t, [120 + Math.sin(t) * 20, 60], {}); for (let i = 0; i < 3; i++) { const x = 120 + (i - 1) * 50; L(c, x, 150, x + 10, 140, '#f8e070', 2); PF(c, [x + 10, 140, x + 4, 142, x + 8, 146], '#f8e070'); } return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L27x') { bgF(c, '#1c1c24', t); const nm = ['狐', '狗', '狸']; for (let i = 0; i < 3; i++) { const x = 70 + i * 90; R(c, x - 26, 50, 52, 52, '#f0ece0'); TX(c, nm[i], x - 8, 66, '#8c1c1c', 16, null); } return { z: 1.04, fx: 160, fy: 80 }; }
    R(c, 0, 0, W, H, '#4c3c2c'); R(c, 0, 0, W, 120, '#7c6448'); c.save(); c.globalAlpha = 0.3; E(c, 160, 70, 120, 60, '#f8e0a0'); c.restore(); R(c, 156, 16, 8, 14, '#f8e8b0'); const tilt = Math.sin(t * 2) * 0.08; c.save(); c.translate(160, 110); c.rotate(tilt); R(c, -4, 0, 8, 40, '#5c3c24'); E(c, 0, 0, 70, 14, '#a8804c'); for (const hx of [-50, -18, 18, 50]) { E(c, hx, -2, 7, 4, '#d8b898'); R(c, hx - 4, -4, 8, 2, '#e8ccb0'); } c.restore(); for (let i = 0; i < 4; i++) shadow(c, { id: 'vic' + i, top: i % 2 ? 'dress' : 'jacket', coat: '#3c3428', shirt: '#e8e4d8', pants: '#2c2418', shoes: '#141414', skin: '#3c3428', hair: '#141414', hairStyle: i % 2 ? 'curly' : 'side' }, 70 + i * 60, 160, { col: '#2c2018', s: 0.9 }); plate(c, 40, 48, '明治のころ、西洋から', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- KRM: ending — dusk in an empty classroom; a sheet on a desk; the chalk torii; dark (moves: the light fading, the torii lingering) ---- */
const KRM = {
  name: '放課後の誘い', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    classroom(c, t, { dusk: true, torii: 0.5 + 0.5 * sg(t, at(S, 'L31', 0), S.dur) }); R(c, 110, 108, 100, 10, '#c8a878'); R(c, 120, 102, 60, 6, '#f4f0e4'); dim(c, sg(t, at(S, 'L31', 0), S.dur) * 0.8);
    return { z: 1.04 + 0.06 * sg(t, 0, S.dur), fx: 200, fy: 90 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '動く十円玉', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { sheetAt(c, t, coinPath([SPOT.torii, [120, 50], SPOT.hai], sg(t, 0.6, S.dur)), {}); return { z: 1.06, fx: SX + 100, fy: SY + 56 }; } };
const SS2 = { name: '呼びかけ', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { sheetAt(c, t, SPOT.torii, {}); dim(c, 0.2); return { z: 1.08, fx: SX + 120, fy: SY + 56 }; } };
