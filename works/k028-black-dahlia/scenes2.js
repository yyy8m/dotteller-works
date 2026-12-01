/* ================= 記録 #028 ブラック・ダリア事件: scenes ================= */
// which beat (line id) is current: the last id whose first segment has (nearly) started
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const EC = (c, t, o = {}) => closeUp(c, t, elizaFace({ blink: blinkOf(t, 5), flower: o.flower, sad: o.sad }), { bg: o.bg || ['#14101c', '#3c2c44'], talk: false });
const BC = (c, t) => closeUp(c, t, bettyFace({ blink: blinkOf(t, 3) }), { bg: ['#5c6c7c', '#a8b4bc'], spk: 'betty' });
const HC = (c, t) => closeUp(c, t, hanninFace({ blink: blinkOf(t, 7) }), { bg: ['#06060a', '#1c1c2c'], lines: '#5c5c7c', spk: 'hannin' });
const DC = (c, t) => closeUp(c, t, hodelFace({ blink: blinkOf(t, 4) }), { bg: ['#0c0c10', '#2c2c34'], spk: 'hodel' });

/* ---- BDZ: cold open — January 15, 1947, morning: the vacant lot; a mother and her small daughter walk by; a pale shape far off in the weeds; then her face; then the counters: 150+ suspects, 500+ confessions, no arrest (moves: the walkers, the wind in the weeds, the counters roll) ---- */
const BDZ = {
  name: '空き地の朝', ch: '事件', bgm: 'eerie',
  init(S) { S.tFace = at(S, 'C1', 0) - 0.3; S.tCnt = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tCnt) { bgF(c, '#0c0c14', t); counter(c, t, S.tCnt + 0.2, 70, 64, 150, '人以上', '#f8e8b0'); TX(c, '疑われた男', 70, 44, '#a8a8c0', 16, null); if (t > at(S, 'C2', 2) - 0.3) { counter(c, t, at(S, 'C2', 2) - 0.2, 70, 118, 500, '人以上', '#f8c8c8'); TX(c, '名乗り出た「犯人」', 70, 98, '#a8a8c0', 16, null); } if (t > at(S, 'C2', 4) - 0.3) stamp(c, t, at(S, 'C2', 4) - 0.2, 240, 60, '逮捕 0', 84); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.tFace) { EC(c, t); if (t > at(S, 'C1', 1) - 0.3) plate(c, 40, 48, 'エリザベス・ショート（22）', '#f8e8b0'); return { z: 1, fx: 160, fy: 110 }; }
    lot(c, t, { morning: true, shape: Math.min(0.9, sg(t, 1.5, 3.5)) });
    const wx = lerp(20, 110, sg(t, 0.2, S.tFace)); person(c, BETTY, wx, 178, { f: Math.floor(t * 6) % 4 }); person(c, TOT, wx - 14, 178, { f: Math.floor(t * 6 + 2) % 4 });
    yearFlash(c, t, 0.4, '1947', 216, 10, '1月15日の朝');
    return { z: 1.04 + 0.06 * sg(t, 0, S.tFace), fx: 200, fy: 130 };
  }
};

/* ---- BDA: childhood — Boston 1924, five sisters; Medford; the 1929 crash (a falling line); 1930 the father's car left on the Charlestown Bridge; the mother's bookkeeping; asthma, winters in Florida (moves: snow on Medford, the falling graph, the river under the bridge, the ledger pen, palms in the wind) ---- */
const BDA = {
  name: 'メドフォード', ch: '少女時代', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L3', 'L4', 'L5', 'L6']);
    if (b === 'L6') { VG(c, 0, 0, W, 110, ['#5cacd8', '#9cd0e8', '#e8f0e0']); R(c, 0, 110, W, 30, '#3c8cb8'); for (let i = 0; i < 5; i++) R(c, (i * 70 + t * 12) % W, 116 + i * 4, 20, 1, '#c8e8f8'); R(c, 0, 140, W, 50, '#e8d8a8'); for (let i = 0; i < 3; i++) { const x = 40 + i * 110, sw = Math.sin(t * 1.5 + i) * 3; L(c, x, 140, x + 6, 70, '#7c5c34', 3); for (let k = 0; k < 5; k++) { const a = -2.6 + k * 0.55; L(c, x + 6, 70, x + 6 + Math.cos(a) * 26 + sw, 70 + Math.sin(a) * 14 + 10, '#3c8c3c', 2); } } person(c, Object.assign({}, GIRL, { id: 'gl2', kid: false }), 200, 170, { f: -1 }); plate(c, 40, 48, '冬はフロリダで', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 190, fy: 120 }; }
    if (b === 'L5') { medford(c, t, { night: true }); R(c, 90, 60, 140, 100, '#3c3428'); R(c, 96, 66, 128, 64, '#5c4c38'); glow(c, 160, 90, 80, 50, '#f8e0a0', 0.25); R(c, 120, 110, 80, 6, '#6c5438'); R(c, 140, 100, 40, 10, '#f0ece0'); for (let i = 0; i < 4; i++) R(c, 144, 102 + i * 2, 30 - i * 6, 1, '#5c5c5c'); const px = 150 + Math.sin(t * 8) * 8; L(c, px, 96, px + 4, 104, '#1c1c1c', 2); person(c, MOTHER, 130, 160, { f: -1 }); for (let i = 0; i < 5; i++) person(c, SISTERS[i], 168 + i * 12, 160, { s: i > 1 ? 0.8 : 0.9 }); plate(c, 40, 48, '簿記の仕事', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L4') { bridge(c, t); yearFlash(c, t, at(S, 'L4', 0) - 0.1, '1930', 216, 10, ''); plate(c, 40, 48, 'チャールズタウン橋', '#f8e8b0'); return { z: 1.04 + 0.05 * sg(t, at(S, 'L4', 0), at(S, 'L5', 0)), fx: 160, fy: 100 }; }
    if (b === 'L3') { bgF(c, '#14141c', t); R(c, 40, 40, 240, 110, '#e8e4d8'); for (let i = 0; i < 5; i++) R(c, 40, 50 + i * 22, 240, 1, '#c8c4b8'); const k = sg(t, at(S, 'L3', 0), at(S, 'L3', 1) + 0.5); c.strokeStyle = '#c81818'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; if (u > k) break; const y = u < 0.5 ? 60 + Math.sin(u * 20) * 4 : 60 + (u - 0.5) * 160; c.lineTo(50 + u * 220, y); } c.stroke(); yearFlash(c, t, at(S, 'L3', 0) - 0.1, '1929', 216, 10, '大暴落'); if (t > at(S, 'L3', 3) - 0.3) stamp(c, t, at(S, 'L3', 3) - 0.2, 160, 100, '破産', 70); return { z: 1.04, fx: 160, fy: 100 }; }
    medford(c, t, { snow: true }); for (let i = 0; i < 5; i++) person(c, SISTERS[i], 100 + i * 26, 168, { s: [1, 0.95, 0.8, 0.75, 0.7][i], f: -1 }); glow(c, 152, 132, 16, 20, '#f8e8b0', 0.3 + 0.1 * Math.sin(t * 3)); plate(c, 40, 48, t > at(S, 'L1', 2) - 0.3 ? 'メドフォード' : 'ボストン', '#f8e8b0'); yearFlash(c, t, 0.6, '1924', 216, 10, '7月29日');
    return { z: 1.04 + 0.04 * sg(t, 0, at(S, 'L3', 0)), fx: 160, fy: 120 };
  }
};

/* ---- BDB: the letter from a dead man — 1942, a letter in the mailbox; the father alive in California; the train west (a map); the quarrel; the base canteen; Santa Barbara 1943, arrested, fingerprinted (moves: the letter slides out, the dot crosses the map, the fingerprint ink rolls) ---- */
const BDB = {
  name: '父からの手紙', ch: '父からの手紙', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9', 'L10', 'L11', 'L11b']);
    if (b === 'L11b') { bgF(c, '#1c1c24', t); printCard(c, 100, 34, 'SANTA BARBARA'); const k = sg(t, at(S, 'L11b', 0), at(S, 'L11b', 1)); R(c, 100 + 120 * k, 30, 2, 88, '#f8e070'); plate(c, 110, 120, '1943年の指紋', '#f8e8b0'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L11b', 0), S.dur), fx: 160, fy: 80 }; }
    if (b === 'L11') { boulevard(c, t); R(c, 60, 70, 110, 80, '#3c2418'); R(c, 66, 76, 98, 40, '#f8c880'); glow(c, 115, 96, 60, 30, '#f8c880', 0.3); TX(c, 'BAR', 100, 54, '#f8e8b0', 16, null); person(c, ELIZA, 120, 170, { f: -1, flip: true }); person(c, COP47, 160, 170, { f: -1, flip: true }); yearFlash(c, t, at(S, 'L11', 1) - 0.1, '1943', 216, 10, '9月'); return { z: 1.06, fx: 140, fy: 120 }; }
    if (b === 'L10') { roomBg(c, { wall: '#5c5444', wall2: '#4c4438', floor: '#3c3024' }); R(c, 220, 40, 50, 70, '#8cacc8'); R(c, 244, 40, 2, 70, '#5c4c3c'); person(c, FATHER, 110, 168, { f: -1, arm: Math.sin(t * 5) > 0 ? 'up' : null }); person(c, ELIZA, 190, 168, { f: -1, flip: true }); if (Math.sin(t * 5) > 0.3) { TX(c, '！', 120, 92, '#f8c8c8', 16, null); } return { z: 1.06, fx: 150, fy: 120, sx: Math.sin(t * 30) > 0.95 ? 1 : 0 }; }
    if (b === 'L9') { R(c, 0, 0, W, H, '#1c2c44'); PF(c, [30, 60, 120, 40, 230, 44, 290, 60, 296, 110, 250, 150, 140, 150, 60, 130, 26, 100], '#8c9c6c'); for (let i = 0; i < 8; i++) L(c, 40 + i * 32, 50, 44 + i * 32, 140, '#7c8c5c'); const k = eOut(sg(t, at(S, 'L9', 0), at(S, 'L9', 2))); const x = lerp(280, 46, k), y = lerp(62, 86, k); for (let i = 0; i < 30; i++) { const u = i / 30; if (u > k) break; P(c, lerp(280, 46, u), lerp(62, 86, u) - Math.sin(u * Math.PI) * 14, '#f8e8b0'); } E(c, x, y - Math.sin(k * Math.PI) * 14, 4, 4, '#f84040'); TX(c, 'ボストン', 236, 70, '#f8f8f0', 16, null); if (k > 0.9) TX(c, 'カリフォルニア', 50, 96, '#f8f8f0', 16, null); yearFlash(c, t, at(S, 'L9', 0) - 0.1, '1942', 216, 10, '12月・18歳'); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L8') { VG(c, 0, 0, W, 120, ['#f8c87c', '#f8e0a8', '#e8e0c8']); R(c, 0, 120, W, 70, '#c8a868'); for (let i = 0; i < 6; i++) { const x = 20 + i * 54; R(c, x + 10, 70, 4, 50, '#6c4c2c'); E(c, x + 12, 66, 16, 10, '#5c8c3c'); } person(c, FATHER, 170, 168, { f: Math.floor(t * 4) % 4 }); plate(c, 40, 48, 'カリフォルニア', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 170, fy: 120 }; }
    medford(c, t, {}); R(c, 140, 110, 30, 28, '#3c3c44'); R(c, 152, 138, 6, 30, '#2c2c2c'); const k = sg(t, at(S, 'L7', 1) - 0.2, at(S, 'L7', 1) + 0.6); R(c, 146, 116 - k * 30, 18, 12, '#f0ece0'); R(c, 148, 118 - k * 30, 14, 1, '#5c5c5c'); person(c, MOTHER, 200, 168, { f: -1, flip: true }); yearFlash(c, t, 0.5, '1942', 216, 10, '年の終わり'); if (t > at(S, 'L7', 2) - 0.3) plate(c, 40, 48, '死んだはずの夫から', '#f8c8c8');
    return { z: 1.06, fx: 160, fy: 120 };
  }
};

/* ---- BDC: the fiancé — Florida; Major Gordon in uniform; a letter from India; the proposal accepted; August 10, 1945, the second crash (moves: the plane, the palms, the plane falls, smoke) ---- */
const BDC = {
  name: '婚約者', ch: '婚約者', bgm: 'requiem',
  init(S) { S.tFall = at(S, 'L14', 2) - 0.3; S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14']);
    if (b === 'L14') { if (t > S.tFall) { VG(c, 0, 0, W, 150, ['#3c2c2c', '#7c5c4c', '#c89c7c']); R(c, 0, 150, W, 40, '#3c3428'); const k = sg(t, S.tFall, S.tFall + 2); const x = lerp(60, 230, k), y = lerp(40, 148, k * k); c.save(); c.translate(x, y); c.rotate(0.3 + k * 0.4); E(c, 0, 0, 20, 4, '#5c5c64'); PF(c, [-4, 0, 4, -22, 10, -22, 6, 0], '#4c4c54'); PF(c, [-4, 0, 4, 22, 10, 22, 6, 0], '#4c4c54'); PF(c, [-18, 0, -22, -9, -16, -9, -12, 0], '#4c4c54'); E(c, 14, -1, 4, 2, '#8cacc8'); c.restore(); for (let i = 0; i < 10; i++) { const u = k - i * 0.04; if (u < 0) break; E(c, lerp(60, 230, u) - 6, lerp(40, 148, u * u), 4 + i, 3 + i * 0.6, DA('#3c3c3c', 0.5 - i * 0.04)); } yearFlash(c, t, S.tFall - 0.2, '1945', 216, 10, '8月10日'); return { z: 1.04, fx: 160, fy: 100, sx: k > 0.98 && k < 1 ? 2 : 0 }; }
      bgF(c, '#2c241c', t); person(c, GORDON, 130, 168, { f: -1 }); person(c, ELIZA, 172, 168, { f: -1, flip: true }); E(c, 151, 100, 4, 4, '#f8c8c8'); glow(c, 151, 120, 50, 50, '#f8e8b0', 0.2); return { z: 1.06, fx: 150, fy: 120 }; }
    if (b === 'L13') { bgF(c, '#1c1c24', t); R(c, 70, 40, 180, 110, '#f0ece0'); for (let i = 0; i < 8; i++) R(c, 84, 60 + i * 10, 150 - (i % 3) * 20, 2, '#3c3c5c'); TX(c, 'INDIA', 90, 42, '#5c1c1c', 16, null); R(c, 210, 44, 30, 20, '#c83c3c'); R(c, 214, 48, 22, 12, '#f0ece0'); E(c, 160, 140, 8, 6, '#c81818'); return { z: 1.06 + 0.04 * sg(t, at(S, 'L13', 0), at(S, 'L14', 0)), fx: 160, fy: 90 }; }
    VG(c, 0, 0, W, 120, ['#5cacd8', '#9cd0e8', '#e8f0e0']); R(c, 0, 120, W, 70, '#a8b088'); R(c, 0, 132, W, 16, '#8c8c84'); const px = (t * 40) % (W + 80) - 40; c.save(); c.translate(px, 46); E(c, 0, 0, 20, 4, '#7c7c84'); PF(c, [-4, 0, 4, -20, 10, -20, 6, 0], '#6c6c74'); PF(c, [-4, 0, 4, 20, 10, 20, 6, 0], '#6c6c74'); PF(c, [-18, 0, -22, -9, -16, -9, -12, 0], '#6c6c74'); c.restore(); person(c, GORDON, 140, 170, { f: -1 }); person(c, ELIZA, 180, 170, { f: -1, flip: true }); plate(c, 40, 72, 'ゴードン少佐', '#1c1c24', '#f8f0d8');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- BDD: Los Angeles — July 1946; Hollywood Boulevard at night; the nightclub's back room; the dream of the screen (moves: neon flicker, cars' lights, her walk) ---- */
const BDD = {
  name: 'ハリウッド大通り', ch: 'ロサンゼルス', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17']);
    if (b === 'L17') { bgF(c, '#0c0c14', t); filmFrame(c, 100, 36, 120, 72, (cc) => { R(cc, 100, 36, 120, 72, '#3c3c44'); blit(cc, elizaFace({ blink: blinkOf(t, 5) }), 160, 72, 24, 24, { s: 1.4 }); }); for (let i = 0; i < 8; i++) { const a = t * 0.6 + i * 0.8; glow(c, 160 + Math.cos(a) * 120, 80 + Math.sin(a) * 50, 8, 8, '#f8f0c0', 0.2); } if (t > at(S, 'L17', 1) - 0.3) plate(c, 60, 122, '女優の仕事は？　わかっていない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L16') { roomBg(c, { wall: '#3c2c34', wall2: '#34242c', floor: '#2c1c1c' }); R(c, 200, 30, 60, 60, '#14101c'); for (let k = 0; k < 3; k++) R(c, 204, 34 + k * 18, 52, 2, '#3c2c44'); glow(c, 230, 60, 40, 30, '#f84c8c', 0.2 + 0.1 * Math.sin(t * 6)); R(c, 60, 120, 70, 8, '#c8c0b0'); R(c, 60, 128, 70, 20, '#5c4c44'); person(c, ELIZA, 160, 168, { f: -1, flip: true }); R(c, 154, 126, 14, 4, '#f0ece0'); plate(c, 40, 48, 'ナイトクラブの裏の部屋', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    boulevard(c, t); const x = lerp(40, 200, sg(t, 0.2, S.dur * 0.4)); person(c, ELIZA, x, 172, { f: Math.floor(t * 6) % 4 }); yearFlash(c, t, 0.5, '1946', 216, 10, '7月'); if (t > at(S, 'L15', 3) - 0.3) plate(c, 40, 48, '最後の6か月', '#f8c8c8');
    return { z: 1.04, fx: x, fy: 130 };
  }
};

/* ---- BDE: the last known hours — January 9, 1947; Red Manley's car on the coast road; the Biltmore Hotel; the lobby telephone; a cocktail lounge; then six days with nothing (moves: the car, the lobby chandelier, the receiver, the calendar pages tearing) ---- */
const BDE = {
  name: 'ビルトモア・ホテル', ch: '最後の足取り', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20', 'L21']);
    if (b === 'L21') { bgF(c, '#06060c', t); const d = Math.min(6, Math.floor(sg(t, at(S, 'L21', 0), at(S, 'L21', 2)) * 7)); R(c, 120, 50, 80, 90, '#f0ece0'); R(c, 120, 50, 80, 20, '#c81818'); TX(c, '1月', 144, 52, '#f0ece0', 16, null); TX(c, String(9 + d) + '日', 136, 90, '#1c1c1c', 16, null); for (let i = 0; i < d; i++) { const u = sg(t, at(S, 'L21', 0) + i * 0.5, at(S, 'L21', 0) + i * 0.5 + 1); if (u < 1) { c.save(); c.globalAlpha = 1 - u; R(c, 120 + u * 60, 70 + u * 80, 80, 70, '#f0ece0'); c.restore(); } } TX(c, '？', 220, 80, '#f8c8c8', 16, null); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L20') { lobby(c, t); R(c, 220, 70, 36, 60, '#5c3c24'); R(c, 224, 74, 28, 46, '#2c1c14'); R(c, 230, 84, 14, 20, '#141414'); R(c, 232, 86, 10, 4, '#3c3c3c'); E(c, 237, 96, 3, 3, '#c8c0b0'); person(c, ELIZA, 216, 172, { f: -1 }); L(c, 222, 120, 236, 98, '#1c1c1c', 2); for (let i = 0; i < 3; i++) shadow(c, CROWD[i], 60 + i * 40, 172, { col: '#2c2018' }); if (t > at(S, 'L20', 2) - 0.3) plate(c, 40, 48, 'カクテル・ラウンジ', '#f8e8b0'); return { z: 1.06, fx: 220, fy: 120 }; }
    if (b === 'L19') { VG(c, 0, 0, W, 130, ['#8cb0d0', '#b8cce0', '#e0e4d8']); R(c, 60, 20, 200, 120, '#c8b49c'); for (let r = 0; r < 6; r++) for (let k = 0; k < 9; k++) R(c, 70 + k * 21, 26 + r * 18, 12, 10, '#5c7c9c'); R(c, 60, 16, 200, 6, '#8c7c64'); R(c, 100, 40, 120, 22, '#3c2c24'); TX(c, 'BILTMORE', 124, 43, '#f8e8b0', 16, null); R(c, 0, 140, W, 50, '#7c7c74'); const k = sg(t, at(S, 'L19', 0), at(S, 'L19', 1)); oldCar(c, lerp(-80, 60, eOut(k)), 168, { col: '#3c4c5c' }); if (k >= 1) person(c, ELIZA, 170, 172, { f: Math.floor(t * 5) % 4 }); return { z: 1.04, fx: 160, fy: 110 }; }
    VG(c, 0, 0, W, 110, ['#5c9cd0', '#9cc8e0', '#e8e8d8']); R(c, 0, 100, W, 30, '#3c7cb0'); for (let i = 0; i < 6; i++) R(c, (i * 60 + t * 20) % W, 106 + (i % 3) * 6, 16, 1, '#c8e8f8'); R(c, 0, 130, W, 60, '#8c8474'); R(c, 0, 150, W, 2, '#f0e8c0'); oldCar(c, 120 + Math.sin(t * 0.8) * 4, 160, { col: '#3c4c5c' }); E(c, 158, 136, 4, 4, '#a8502c'); E(c, 174, 136, 4, 4, '#120e10'); yearFlash(c, t, 0.5, '1947', 216, 10, '1月9日'); if (t > at(S, 'L18', 2) - 0.3) plate(c, 40, 112, 'ロバート・マンリー（25）', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};

/* ---- BDF: the vacant lot — 10 a.m., January 15; Betty Bersinger and her daughter; the pale shape; she runs to call; [pause] the facts (a white sheet, police, camera flashes, the heel print in the tyre track, the cement bag) (moves: walking, the run, flashbulbs) ---- */
const BDF = withCuts({
  name: '空き地', ch: '空き地', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24', 'L25', 'L26']);
    if (b === 'L26') { const c2 = at(S, 'L26', 2) - 0.3; if (t > c2) { lot(c, t, {}); R(c, 60, 120, 200, 50, '#8c7c5c'); for (let k = 0; k < 2; k++) for (let i = 0; i < 16; i++) R(c, 60 + i * 12, 132 + k * 22, 8, 4, '#6c5c44'); c.save(); c.translate(150, 140); for (let k = 0; k < 2; k++) { E(c, k * 30, 0, 5, 3, '#3c3020'); E(c, k * 30 + 9, 0, 2, 2, '#3c3020'); } c.restore(); if (t > at(S, 'L26', 3) - 0.3) { R(c, 196, 96, 56, 40, '#c8c0a8'); R(c, 196, 96, 56, 4, '#a8a090'); TX(c, 'CEMENT', 200, 106, '#5c5c54', 16, null); E(c, 224, 138, 12, 3, '#5c2c2c'); } return { z: 1.12, fx: 180, fy: 140 }; }
      lot(c, t, {}); sheetBody(c, 210, 142, 44); for (let i = 0; i < 6; i++) person(c, i < 2 ? DETS[i] : CROWD[i - 2], 40 + i * 24, 176, { f: -1 }); person(c, COP47, 270, 176, { f: -1, flip: true }); const fl = (Math.floor(t * 3) % 4 === 0); if (fl) flashScreen(c, 0.35); return { z: 1.04, fx: 160, fy: 130 }; }
    if (b === 'L25') { lot(c, t, { dawn: true }); sheetBody(c, 210, 142, 44); dim(c, 0.3); plate(c, 40, 48, '1947年1月15日', '#f8e8b0'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L25', 0), at(S, 'L26', 0)), fx: 210, fy: 130 }; }
    if (b === 'L24') { lot(c, t, {}); const k = sg(t, at(S, 'L24', 0), at(S, 'L24', 2)); person(c, BETTY, lerp(150, 330, k), 178, { f: Math.floor(t * 10) % 4 }); person(c, TOT, lerp(136, 316, k), 178, { f: Math.floor(t * 10 + 2) % 4 }); R(c, 280, 90, 40, 50, '#d8ccb8'); R(c, 292, 110, 12, 30, '#6c5040'); return { z: 1.04, fx: 200, fy: 130 }; }
    if (b === 'L23') { lot(c, t, { shape: 1 }); person(c, BETTY, 140, 178, { f: -1 }); person(c, TOT, 126, 178, { f: -1 }); return { z: 1.06 + 0.1 * sg(t, at(S, 'L23', 0), at(S, 'L24', 0)), fx: 200, fy: 140 }; }
    lot(c, t, { shape: 0.6 }); const x = lerp(56, 140, sg(t, at(S, 'L22', 0), at(S, 'L22', 3))); person(c, BETTY, x, 178, { f: x < 139 ? Math.floor(t * 6) % 4 : -1 }); person(c, TOT, x - 14, 178, { f: x < 139 ? Math.floor(t * 6 + 2) % 4 : -1 }); yearFlash(c, t, at(S, 'L22', 0), '1947', 216, 10, '午前10時');
    return { z: 1.04, fx: 160, fy: 130 };
  }
}, [['B1', (c, t) => BC(c, t)]]);

/* ---- BDG: who she was — the fingerprints sent by Soundphoto to Washington; the 1943 card matches; reporters call the mother ("your daughter won a beauty contest"); the name "Black Dahlia" on the front pages; the cause of death (moves: the wire pulse across the map, the match, the phone, papers spinning in) ---- */
const BDG = {
  name: '指紋', ch: '身元', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30', 'L31', 'L32', 'L34']);
    if (b === 'L34') { bgF(c, '#14141c', t); R(c, 90, 30, 140, 130, '#f0ece0'); TX(c, '検死報告書', 110, 34, '#1c1c1c', 16, null); for (let i = 0; i < 8; i++) R(c, 100, 60 + i * 11, 120 - (i % 3) * 18, 2, '#5c5c5c'); R(c, 100, 140, 60, 2, '#c81818'); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L32') { bgF(c, '#1c1814', t); const u = sg(t, at(S, 'L32', 0), at(S, 'L32', 0) + 1); spinPaper(c, cached('bdPaper', () => { const [cv, x] = mk(150, 110); frontPage(x, 0, 0, 'BLACK DAHLIA', { sub: 'ブラック・ダリア' }); return cv; }), 160, 90, u); if (t > at(S, 'L32', 2) - 0.3) { R(c, 236, 70, 70, 50, '#2c3c5c'); TX(c, 'BLUE', 248, 74, '#8cb4f8', 16, null); TX(c, 'DAHLIA', 242, 94, '#8cb4f8', 16, null); } dahlia(c, 50, 110, t, { r: 14 }); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L31') { closeUp(c, t, SPR('moF', 48, 48, x => { PF(x, [4, 48, 9, 38, 39, 38, 44, 48], '#5c5c64'); R(x, 20, 31, 8, 8, '#c8a88c'); E(x, 24, 19, 14, 13, '#7c6c5c'); E(x, 24, 22, 11, 13, '#c8a88c'); E(x, 23.5, 21.5, 10.5, 12.5, '#e8c8ac'); PF(x, [13, 16, 16, 9, 26, 7, 35, 11, 35, 16, 28, 12, 18, 13], '#7c6c5c'); L(x, 15, 15, 21, 17, '#4c3c2c', 2); L(x, 27, 17, 33, 15, '#4c3c2c', 2); R(x, 16, 20, 5, 2, '#3c2c24'); R(x, 27, 20, 5, 2, '#3c2c24'); P(x, 18, 24, '#8cc8f8'); L(x, 24, 22, 23, 27, '#c8a88c'); R(x, 21, 31, 6, 1, '#7c4c3c'); }), { bg: ['#14141c', '#3c3c4c'], talk: false }); plate(c, 40, 48, '母フィービ', '#f8e8b0'); return { z: 1, fx: 160, fy: 110 }; }
    if (b === 'L30') { medford(c, t, { night: true }); R(c, 100, 70, 120, 90, '#3c3428'); glow(c, 160, 110, 60, 40, '#f8e0a0', 0.25); phone(c, 120, 140, t); person(c, MOTHER, 190, 168, { f: -1, flip: true }); if (t > at(S, 'L30', 2) - 0.3) plate(c, 40, 48, '「美人コンテストで優勝」', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'L29') { bgF(c, '#1c1c24', t); printCard(c, 30, 50, 'L.A. 1947'); printCard(c, 170, 50, 'S.B. 1943'); if (t > at(S, 'L29', 1) - 0.3) stamp(c, t, at(S, 'L29', 1) - 0.2, 160, 120, '一致', 70); return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#14202c'); PF(c, [30, 50, 120, 36, 230, 40, 290, 56, 296, 110, 250, 150, 140, 150, 60, 130, 26, 96], '#2c3c4c'); E(c, 50, 90, 4, 4, '#f8e070'); E(c, 270, 72, 4, 4, '#f8e070'); TX(c, 'ロサンゼルス', 30, 100, '#c8d8e8', 16, null); TX(c, 'ワシントン', 222, 80, '#c8d8e8', 16, null); const k = (t * 0.6) % 1; for (let i = 0; i < 6; i++) { const u = (k + i / 6) % 1; E(c, lerp(50, 270, u), lerp(90, 72, u) - Math.sin(u * Math.PI) * 20, 2, 2, '#f8f0c0'); } fingerprint(c, 160, 130, 16, '#8cb4d8');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- BDH: the call and the envelope — Jan 21, the editor's telephone; "expect some souvenirs"; Jan 24 the postal worker finds the envelope; the pasted letters; the contents; washed in gasoline; the faded prints; the purse and shoe on a trash can (moves: the ringing phone, letters pasting in one by one, the gas can, the print fading) ---- */
const BDH = withCuts({
  name: '一本の電話', ch: '犯人を名乗る男', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b0 = beat(S, t, ['L35', 'L37', 'L38', 'L39', 'H2', 'L40', 'T2', 'L41', 'L41b', 'L42']), b = b0 === 'T2' ? 'L41' : b0;
    if (b === 'L42') { VG(c, 0, 0, W, 100, ['#2c2c3c', '#5c5c6c', '#8c8c94']); R(c, 0, 0, 60, 160, '#5c4c44'); R(c, 260, 0, 60, 160, '#4c4440'); R(c, 0, 160, W, 30, '#3c3c3c'); R(c, 130, 110, 60, 50, '#5c5c5c'); R(c, 126, 106, 68, 6, '#6c6c6c'); R(c, 136, 92, 26, 16, '#1c1c1c'); R(c, 144, 88, 10, 4, '#1c1c1c'); PF(c, [168, 106, 172, 96, 186, 96, 190, 106], '#141414'); R(c, 186, 100, 6, 6, '#141414'); plate(c, 40, 48, '約3キロ先のゴミ箱', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 110 }; }
    if (b === 'L41b') { bgF(c, '#1c1c24', t); envelope(c, 160, 80, { gas: true }); const a = 1 - sg(t, at(S, 'L41b', 1), at(S, 'L41b', 2) + 0.5); fingerprint(c, 120, 80, 14, '#1c1c24', a); fingerprint(c, 200, 90, 12, '#1c1c24', a); plate(c, 140, 122, 'FBI', '#f8e8b0'); return { z: 1.08, fx: 160, fy: 90 }; }
    if (b === 'L41') { bgF(c, '#1c1c24', t); envelope(c, 160, 80, { gas: t > at(S, 'L41', 0) + 0.5 }); R(c, 250, 110, 30, 40, '#c82c1c'); R(c, 262, 104, 8, 6, '#c82c1c'); TX(c, 'GAS', 252, 122, '#f8e8b0', 16, null); for (let i = 0; i < 4; i++) { const u = (t * 0.8 + i * 0.25) % 1; E(c, 200 + i * 10, 120 - u * 40, 3, 3, DA('#c8c0a0', 0.4 * (1 - u))); } return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L40') { bgF(c, '#1c1814', t); const items = [['出生証明書', 40, 40], ['名刺', 190, 40], ['写真', 40, 100], ['住所録', 190, 100]]; items.forEach(([nm, x, y], i) => { if (t > at(S, 'L40', Math.min(i + 1, 4)) - 0.4) { R(c, x, y, 100, 50, i === 3 ? '#5c2c24' : '#f0ece0'); TX(c, nm, x + 6, y + 4, i === 3 ? '#f8e8b0' : '#1c1c1c', 16, null); if (i === 3) TX(c, 'MARK HANSEN', x + 4, y + 26, '#d8b060', 16, null); if (i === 2) blit(c, elizaFace({}), x + 70, y + 26, 24, 24, { s: 0.45 }); } }); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'H2' || b === 'L39') { bgF(c, '#1c1c24', t); envelope(c, 160, 68, {}); if (b === 'H2') { const n = Math.floor(sg(t, at(S, 'H2', 0), at(S, 'H2', 3) + 0.3) * 11); R(c, 50, 90, 220, 36, '#f4f0e4'); cutLetters(c, 76, 98, 'ダリアの所持品在中', n); } else cutLetters(c, 98, 74, 'イグザミナー', 6); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L38') { VG(c, 0, 0, W, 120, ['#8c9cb0', '#b8c0c8', '#d8d4cc']); R(c, 0, 120, W, 70, '#6c6c6c'); R(c, 40, 60, 240, 80, '#5c4c3c'); TX(c, 'U.S. MAIL', 110, 66, '#f8e8b0', 16, null); for (let i = 0; i < 6; i++) R(c, 60 + i * 34, 90, 26, 30, '#3c3024'); person(c, POSTMAN, 140, 170, { f: -1 }); R(c, 152, 132, 22, 14, '#c8a868'); yearFlash(c, t, at(S, 'L38', 0), '1947', 216, 10, '1月24日'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'L37') { newsroom(c, t, { night: true }); person(c, EDITOR, 150, 168, { f: -1 }); L(c, 158, 126, 164, 110, '#1c1c1c', 2); R(c, 160, 106, 8, 6, '#1c1c1c'); return { z: 1.1, fx: 155, fy: 120 }; }
    newsroom(c, t, {}); person(c, EDITOR, 110, 168, { f: -1 }); const ring = t > at(S, 'L35', 1) - 0.3 && t < at(S, 'L35', 3) ? t : 0; phone(c, 170, 116, ring); yearFlash(c, t, at(S, 'L35', 0), '1947', 216, 10, '1月21日'); if (t > at(S, 'L35', 3) - 0.3) plate(c, 40, 48, '「犯人だ」と名乗る男', '#f8c8c8');
    return { z: 1.04 + 0.06 * sg(t, at(S, 'L35', 0), at(S, 'L37', 0)), fx: 160, fy: 110 };
  }
}, [['H1', (c, t) => HC(c, t)]]);

/* ---- BDI: the hunt — Mark Hansen, the nightclub owner (cleared); Manley and the polygraph (cleared); 750 officers search drains and empty buildings; 150+ men questioned (moves: the polygraph needle, flashlights in the drain, the line-up grows) ---- */
const BDI = {
  name: '捜査', ch: '捜査', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L46']);
    if (b === 'L46') { if (t > at(S, 'L46', 3) - 0.3) { roomBg(c, { wall: '#4c4c44', wall2: '#44443c', floor: '#2c2c28' }); for (let k = 0; k < 6; k++) R(c, 0, 40 + k * 18, W, 1, '#6c6c64'); const n = Math.min(6, Math.floor(sg(t, at(S, 'L46', 3), at(S, 'L46', 4)) * 7)); for (let i = 0; i < n; i++) person(c, CROWD[i], 40 + i * 46, 160, { f: -1 }); counter(c, t, at(S, 'L46', 3), 180, 48, 150, '人以上', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
      VG(c, 0, 0, W, 110, ['#04040c', '#0c0c1c', '#1c1c2c']); for (let i = 0; i < 5; i++) R(c, i * 66, 50 + (i % 2) * 10, 60, 70, '#1c1c24'); R(c, 0, 118, W, 72, '#24242c'); for (let i = 0; i < 4; i++) { R(c, 30 + i * 80, 124, 24, 6, '#3c3c44'); for (let k = 0; k < 4; k++) R(c, 32 + i * 80 + k * 6, 125, 2, 4, '#0c0c10'); } for (let i = 0; i < 6; i++) { const x = 34 + i * 50, a = Math.sin(t * 1.3 + i * 2) * 0.4; beam(c, x + 6, 112, Math.PI * 0.45 + a, 60, 0.14, 0.28); person(c, COP47, x, 140, { f: Math.floor(t * 4 + i) % 4 }); } counter(c, t, at(S, 'L46', 0), 40, 48, 750, '人の捜査官', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L44') { roomBg(c, { wall: '#3c4044', wall2: '#34383c', floor: '#2c2824' }); R(c, 170, 100, 110, 50, '#5c4c3c'); R(c, 180, 92, 90, 10, '#c8c4b8'); c.strokeStyle = '#1c1c1c'; c.lineWidth = 1; c.beginPath(); for (let x = 0; x < 80; x++) c.lineTo(184 + x, 97 + Math.sin(x * 0.6 + t * 8) * 2); c.stroke(); person(c, MANLEY, 120, 168, { f: -1 }); person(c, DETS[1], 230, 168, { f: -1, flip: true }); if (t > at(S, 'L44', 1) - 0.3) stamp(c, t, at(S, 'L44', 1) - 0.2, 100, 60, '疑い晴れる', 96); return { z: 1.06, fx: 170, fy: 110 }; }
    boulevard(c, t); person(c, HANSEN, 160, 172, { f: -1 }); plate(c, 40, 48, 'マーク・ハンセン', '#f8e8b0'); if (t > at(S, 'L43', 2) - 0.3) plate(c, 40, 72, 'ナイトクラブの持ち主', '#c8c8d8');
    return { z: 1.06, fx: 160, fy: 120 };
  }
};

/* ---- BDJ: the Avenger — Jan 26 the handwritten letter; Jan 29, 10 a.m., the police wait on a corner: no one; 1 p.m. another cut-out letter; the press frenzy (presses spinning); the lonely building; the medical school list; spring: unsolved (moves: the clock hands, the presses, blossoms) ---- */
const BDJ = {
  name: '復讐者の手紙', ch: '復讐者', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const clock = (txt) => { R(c, 230, 34, 70, 26, '#0c0c0c'); TX(c, txt, 238, 39, '#f84040', 16, null); };
    const b = beat(S, t, ['L48', 'H3', 'L49', 'L50', 'H4', 'L51', 'L52', 'L53']);
    if (b === 'L53') { const sp = at(S, 'L53', 3) - 0.3; if (t > sp) { VG(c, 0, 0, W, 140, ['#c8d8e8', '#e8ecf0', '#f0e8e8']); R(c, 0, 140, W, 50, '#8c9c6c'); for (let i = 0; i < 4; i++) { const x = 30 + i * 80; R(c, x + 10, 80, 4, 60, '#5c3c2c'); E(c, x + 12, 76, 22, 16, '#f0c8d0'); } for (let i = 0; i < 12; i++) { const x = (hash(i) * W + t * 10) % W, y = (hash(i * 3) * 140 + t * 20) % 140; E(c, x, y, 1.5, 1, '#f8d8e0'); } stamp(c, t, sp + 0.3, 160, 100, '迷宮入り', 96); return { z: 1.04, fx: 160, fy: 100 }; }
      VG(c, 0, 0, W, 130, ['#8cb0d0', '#b8cce0', '#e0e4d8']); R(c, 60, 30, 200, 110, '#c8b49c'); for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) R(c, 72 + k * 23, 40 + r * 24, 14, 14, '#5c7c9c'); TX(c, '医学部', 132, 118, '#1c1c1c', 16, null); R(c, 0, 140, W, 50, '#7c7c74'); R(c, 240, 120, 50, 60, '#f0ece0'); for (let i = 0; i < 6; i++) R(c, 246, 128 + i * 8, 38, 2, '#5c5c5c'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L52') { VG(c, 0, 0, W, 130, ['#04040c', '#0c0c1c', '#1c1c2c']); R(c, 0, 130, W, 60, '#14140c'); R(c, 130, 70, 80, 60, '#1c1c24'); PF(c, [124, 70, 170, 44, 216, 70], '#14141c'); R(c, 160, 96, 14, 14, '#3c3414'); glow(c, 167, 103, 18, 14, '#f8d070', 0.2 + 0.1 * Math.sin(t * 9)); for (let i = 0; i < 4; i++) { const x = 30 + i * 80; L(c, x, 130, x + 2, 90, '#0c0c0c', 2); } plate(c, 40, 48, '街外れの、人目のない建物', '#f8e8b0'); return { z: 1.06 + 0.04 * sg(t, at(S, 'L52', 0), at(S, 'L53', 0)), fx: 167, fy: 100 }; }
    if (b === 'L51') { R(c, 0, 0, W, H, '#1c1814'); for (let i = 0; i < 3; i++) { const a = t * 6 + i; E(c, 60 + i * 100, 120, 30, 30, '#3c3428'); L(c, 60 + i * 100, 120, 60 + i * 100 + Math.cos(a) * 26, 120 + Math.sin(a) * 26, '#8c8470', 3); } const k = (t * 1.4) % 1; R(c, lerp(-150, 340, k), 50, 150, 40, '#f0ece0'); TX(c, 'DAHLIA', lerp(-140, 350, k), 56, '#141414', 16, null); R(c, lerp(-150, 340, (k + 0.5) % 1), 64, 150, 20, '#e8e4d8'); if (t > at(S, 'L51', 3) - 0.3) stamp(c, t, at(S, 'L51', 3) - 0.2, 240, 112, '誤り', 64); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'H4' || b === 'L50') { newsroom(c, t, {}); clock('13:00'); envelope(c, 150, 72, {}); if (b === 'H4') { const n = Math.floor(sg(t, at(S, 'H4', 0), at(S, 'H4', 4)) * 12); R(c, 54, 92, 212, 36, '#f4f0e4'); cutLetters(c, 62, 100, '考えを変えた正当だった', n); } return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L49') { VG(c, 0, 0, W, 120, ['#a8c0d8', '#c8d4dc', '#e0e0d8']); R(c, 0, 120, W, 70, '#7c7c74'); for (let i = 0; i < 4; i++) R(c, i * 84, 50, 76, 70, ['#c8b49c', '#b8a48c', '#c8bca8', '#a89c84'][i]); R(c, 150, 70, 3, 50, '#1c1c1c'); E(c, 151, 66, 8, 8, '#f0ece0'); const ang = sg(t, at(S, 'L49', 0), at(S, 'L49', 2)) * Math.PI; L(c, 151, 66, 151 + Math.sin(ang) * 6, 66 - Math.cos(ang) * 6, '#1c1c1c'); for (let i = 0; i < 3; i++) person(c, DETS[i], 60 + i * 30, 172, { f: -1 }); clock('10:00'); if (t > at(S, 'L49', 2) - 0.3) plate(c, 190, 112, '現れない', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'H3') { bgF(c, '#1c1c24', t); R(c, 50, 30, 220, 130, '#f0ece0'); const n = Math.floor(sg(t, at(S, 'H3', 0), at(S, 'H3', 6)) * 4); const ls = ['1月29日 水曜', '午前10時に自首', '警察は楽しかった', 'ダリアの復讐者']; for (let i = 0; i < n; i++) TX(c, ls[i], 64, 40 + i * 28, i === 3 ? '#8c1c1c' : '#1c1c3c', 16, null); return { z: 1.04, fx: 160, fy: 90 }; }
    newsroom(c, t, {}); R(c, 130, 70, 60, 40, '#f0ece0'); for (let i = 0; i < 4; i++) L(c, 136, 78 + i * 8, 182, 78 + i * 8 + Math.sin(i) * 2, '#1c1c3c'); yearFlash(c, t, at(S, 'L48', 0), '1947', 216, 10, '1月26日'); plate(c, 40, 48, '手書きの手紙', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 96 };
  }
};

/* ---- BDK: the man with the sedan — 2003, an old detective remembers; dawn, Jan 15: a sedan, rear door open, a man standing in the lot; a neighbour's car with grass clippings; the man walks over and stares in through the window; he drives off; traced, cleared (moves: the dawn light, the man's walk, the tail lights) ---- */
const BDK = {
  name: 'セダンの男', ch: 'セダンの男', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L55', 'L56', 'L57', 'L58']);
    if (b === 'L58') { bgF(c, '#1c1c24', t); R(c, 90, 40, 140, 100, '#f0ece0'); TX(c, '料理店で働く男', 104, 50, '#1c1c1c', 16, null); for (let i = 0; i < 5; i++) R(c, 104, 76 + i * 10, 110 - i * 12, 2, '#5c5c5c'); if (t > at(S, 'L58', 1) - 0.3) stamp(c, t, at(S, 'L58', 1) - 0.2, 160, 120, '容疑外', 80); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L57') { lot(c, t, { dawn: true }); oldCar(c, 30, 150, { col: '#4c5c4c', grass: true }); const k = sg(t, at(S, 'L57', 0), at(S, 'L57', 2)); const back = t > at(S, 'L57', 3) - 0.3; const x = back ? lerp(110, 230, sg(t, at(S, 'L57', 3), at(S, 'L57', 4))) : lerp(220, 110, k); shadow(c, SEDANMAN, x, 150, { f: Math.floor(t * 4) % 4, flip: !back, col: '#14141c' }); const gone = sg(t, at(S, 'L57', 4) + 0.6, at(S, 'L57', 4) + 2); oldCar(c, 220 + gone * 160, 146, { col: '#2c2c34', door: !back }); if (gone > 0) { R(c, 220 + gone * 160, 134, 3, 3, '#f83030'); glow(c, 222 + gone * 160, 135, 12, 6, '#f83030', 0.4); } return { z: 1.06, fx: 160, fy: 140 }; }
    if (b === 'L56') { lot(c, t, { dawn: true }); oldCar(c, 220, 146, { col: '#2c2c34', door: true }); shadow(c, SEDANMAN, 196, 140, { col: '#14141c' }); const k = sg(t, at(S, 'L56', 1), at(S, 'L56', 2)); oldCar(c, lerp(-90, 30, eOut(k)), 150, { col: '#4c5c4c', grass: true, head: true }); yearFlash(c, t, at(S, 'L56', 0), '1947', 216, 10, '早朝'); if (t > at(S, 'L56', 3) - 0.3) plate(c, 40, 92, '右後ろのドアが、開いたまま', '#f8e8b0'); return { z: 1.04 + 0.18 * sg(t, at(S, 'L56', 3), at(S, 'L57', 0)), fx: 250, fy: 132 }; }
    bgF(c, '#1c1c24', t); R(c, 0, 120, W, 70, '#2c2c34'); person(c, Object.assign({}, DETS[0], { id: 'old', hair: '#c8c8c0' }), 160, 168, { f: -1 }); yearFlash(c, t, 0.4, '2003', 216, 10, ''); plate(c, 40, 48, '元刑事の証言', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 120 };
  }
};
// horror cut: the shadow face at the window (no features)
const BDH0 = { name: '窓の外の顔', bgm: null, grade: false, init(S) { S.dur = 3.6; }, draw(c, t, S) { horrorCloseup(c, t, hanninFace({ blink: 0 }), [[18, 20], [29, 20]], S.dur); return { z: 1, fx: 160, fy: 120, sx: t < 0.5 ? Math.round(Math.sin(t * 90) * 2) : 0 }; } };

/* ---- BDL: George Hodel — the name that keeps coming back; trained as a surgeon; never charged; the secretary; the 1949 wiretap (a reel recorder); "Suppose I did kill the Black Dahlia"; forty years in the Philippines; the son, an LAPD homicide detective (moves: the reels turn, the needle, the palms, the badge glint) ---- */
const BDL = withCuts({
  name: '盗聴', ch: 'ホーデル', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L59', 'L60', 'L61', 'L63', 'L62']);
    if (b === 'L62') { bgF(c, '#14141c', t); R(c, 120, 60, 80, 60, '#3c3c44'); E(c, 160, 90, 22, 26, '#c8a848'); E(c, 160, 90, 16, 20, '#e8c860'); TX(c, 'LAPD', 140, 82, '#5c4c1c', 16, null); glow(c, 150 + Math.sin(t * 2) * 10, 80, 10, 10, '#ffffff', 0.4); plate(c, 40, 114, '息子スティーヴ・ホーデル（刑事）', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L63') { VG(c, 0, 0, W, 120, ['#f8a85c', '#f8c88c', '#f8e8c0']); R(c, 0, 120, W, 30, '#3c8cb8'); R(c, 0, 150, W, 40, '#e8d8a8'); for (let i = 0; i < 3; i++) { const x = 40 + i * 120, sw = Math.sin(t * 1.4 + i) * 3; L(c, x, 150, x + 8, 60, '#5c4024', 3); for (let k = 0; k < 5; k++) { const a = -2.6 + k * 0.55; L(c, x + 8, 60, x + 8 + Math.cos(a) * 26 + sw, 70 + Math.sin(a) * 14, '#2c6c2c', 2); } } shadow(c, HODEL, 200, 176, { col: '#3c2c24' }); yearFlash(c, t, at(S, 'L63', 0), '1950', 216, 10, '〜1990年'); plate(c, 40, 48, 'フィリピン', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L61') { roomBg(c, { wall: '#2c2c34', wall2: '#24242c', floor: '#1c1814' }); R(c, 80, 90, 160, 50, '#3c3428'); for (const x of [120, 200]) { E(c, x, 80, 22, 22, '#5c5c64'); E(c, x, 80, 6, 6, '#2c2c2c'); const a = t * 3; L(c, x, 80, x + Math.cos(a) * 18, 80 + Math.sin(a) * 18, '#8c8c94', 2); } R(c, 100, 110, 120, 20, '#2c2c2c'); for (let i = 0; i < 8; i++) R(c, 108 + i * 13, 114, 8, 12, i % 2 ? '#3c3c3c' : '#5c5c5c'); R(c, 140, 102 + Math.sin(t * 20) * 2, 40, 2, '#f84040'); yearFlash(c, t, at(S, 'L61', 0), '2003', 216, 10, '1949年記録'); plate(c, 40, 112, '盗聴', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'L60') { bgF(c, '#1c1c24', t); R(c, 100, 40, 120, 100, '#f0ece0'); TX(c, '秘書', 140, 50, '#1c1c1c', 16, null); for (let i = 0; i < 5; i++) R(c, 112, 76 + i * 10, 96 - i * 10, 2, '#5c5c5c'); if (t > at(S, 'L60', 1) - 0.3) stamp(c, t, at(S, 'L60', 1) - 0.2, 160, 130, '告発なし', 90); return { z: 1.04, fx: 160, fy: 90 }; }
    VG(c, 0, 0, W, 130, ['#04040c', '#0c0c1c', '#1c1c2c']); R(c, 60, 50, 200, 90, '#3c3c44'); PF(c, [50, 50, 160, 20, 270, 50], '#2c2c34'); for (let i = 0; i < 4; i++) R(c, 76 + i * 46, 70, 26, 30, i === 1 ? '#f8e0a0' : '#14141c'); glow(c, 135, 85, 24, 20, '#f8e0a0', 0.25); R(c, 0, 140, W, 50, '#14140c'); person(c, HODEL, 160, 176, { f: -1 }); plate(c, 40, 48, 'ジョージ・ホーデル', '#f8e8b0'); if (t > at(S, 'L59', 2) - 0.3) plate(c, 40, 72, '外科医の訓練を受けた男', '#c8c8d8');
    return { z: 1.04 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 120 };
  }
}, [['D1', (c, t) => DC(c, t)]]);

/* ---- BDM: ending — 500+ have confessed (a crowd of shadows); 150+ suspects, 0 arrests; the newspapers that named her fade; dusk on the empty lot, a single dark dahlia; her name (moves: the crowd grows, papers blow away, the flower in the wind, the sky darkens) ---- */
const BDM = {
  name: '名前', ch: '結び', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L64', 'L65', 'L66', 'L67']);
    if (b === 'L67') { lot(c, t, { dusk: true }); dim(c, sg(t, at(S, 'L67', 0), S.dur) * 0.5); dahlia(c, 210, 140, t, { r: 12 }); if (t > at(S, 'L67', 1) - 0.3) { plate(c, 70, 48, 'Elizabeth Short', '#f8e8b0'); plate(c, 70, 72, '1924 - 1947', '#c8c8d8'); } return { z: 1.04 + 0.08 * sg(t, at(S, 'L67', 0), S.dur), fx: 200, fy: 120 }; }
    if (b === 'L66') { bgF(c, '#14141c', t); for (let i = 0; i < 4; i++) { const u = sg(t, at(S, 'L66', 2) + i * 0.4, lastSe(S) + 0.5 + i * 0.3); c.save(); c.globalAlpha = 1 - u; frontPage(c, 30 + i * 40 + u * 40, 44 + i * 6 - u * 20, 'BLACK DAHLIA', { sub: 'ブラック・ダリア' }); c.restore(); } return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L65') { bgF(c, '#0c0c14', t); counter(c, t, at(S, 'L65', 0), 70, 64, 150, '人以上', '#f8e8b0'); TX(c, '疑われた男', 70, 44, '#a8a8c0', 16, null); if (t > at(S, 'L65', 1) - 0.3) stamp(c, t, at(S, 'L65', 1) - 0.2, 220, 120, '逮捕 0', 84); return { z: 1.04, fx: 160, fy: 96 }; }
    VG(c, 0, 0, W, 140, ['#0c0c14', '#1c1c2c', '#2c2c3c']); R(c, 0, 140, W, 50, '#14141c'); const n = Math.floor(sg(t, at(S, 'L64', 0), at(S, 'L64', 2)) * 24); for (let i = 0; i < n; i++) shadow(c, CROWD[i % 6], 14 + (i % 12) * 26, 150 + Math.floor(i / 12) * 26, { col: i % 2 ? '#1c1c24' : '#24242c', s: 0.8 }); counter(c, t, at(S, 'L64', 0), 40, 48, 500, '人以上が「犯人だ」と', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 120 };
  }
};

/* ---- shorts: SS1 hook (the telephone in the newsroom + the faceless caller); SS2 loop (the caller's silhouette fades) ---- */
const SS1 = {
  name: '電話', ch: '', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) { newsroom(c, t, { night: true }); phone(c, 150, 120, t); blit(c, hanninFace({ blink: blinkOf(t, 7) }), 250, 100, 24, 24, { s: 1.6 }); return { z: 1.04, fx: 180, fy: 100 }; }
};
const SS2 = {
  name: '名乗る男', ch: '', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) { bgF(c, '#06060c', t); c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2); blit(c, hanninFace({ blink: 0 }), 160, 90, 24, 24, { s: 2.4 }); c.restore(); plate(c, 90, 124, '80年近く、正体不明', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
};
