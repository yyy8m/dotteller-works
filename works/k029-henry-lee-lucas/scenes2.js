/* ================= 記録 #029 ヘンリー・リー・ルーカス: scenes ================= */
const LC = (c, t, o = {}) => closeUp(c, t, lucasFace({ blink: blinkOf(t, 5), old: o.old }), { bg: o.bg || ['#14141c', '#3c3c44'], spk: 'lucas' });
const RC = (c, t) => closeUp(c, t, rangerFace({ blink: blinkOf(t, 4) }), { bg: ['#3c2c1c', '#8c6c44'], spk: 'ranger' });

/* ---- HLZ: cold open — 1983, a Texas holding cell: a man at a table under a hanging lamp, talking; the count climbs 60 → 100 → 3000; 213 cases "solved"; then the stamp: lies (moves: the lamp swings, the counter rolls, the stamp) ---- */
const HLZ = {
  name: '留置場の告白', ch: '告白', bgm: 'eerie',
  init(S) { S.tCnt = at(S, 'C1', 0) - 0.3; S.tSolved = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tSolved) { usMap(c, t, Math.floor(sg(t, S.tSolved, S.tSolved + 3) * 60)); plate(c, 40, 48, '「解決」213件', '#f8e8b0'); if (t > at(S, 'C2', 3) - 0.3) stamp(c, t, at(S, 'C2', 3) - 0.2, 220, 110, 'うそ', 70); return { z: 1.04, fx: 160, fy: 96 }; }
    interview(c, t, {}); shadow(c, LUCAS, 160, 140, { col: '#0c0c10' }); if (t > S.tCnt) { const n = t > at(S, 'C1', 2) - 0.3 ? 3000 : t > at(S, 'C1', 1) - 0.3 ? 100 : 60; plate(c, 40, 48, n + '人？', n > 100 ? '#f8c8c8' : '#f8e8b0'); } yearFlash(c, t, 0.4, '1983', 216, 10, 'テキサス');
    return { z: 1.04 + 0.06 * sg(t, 0, S.tSolved), fx: 160, fy: 100 };
  }
};

/* ---- HLA: childhood — a log cabin in Virginia (1936); the lost left eye; the dresses and the teacher's complaint; the father lost in a blizzard (1949); the boy on the road; 1951, the first false confession (moves: chimney smoke, snow, the walking boy, the stamp) ---- */
const HLA = {
  name: '丸太小屋', ch: '生い立ち', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']);
    if (b === 'L6') { bgF(c, '#1c1c24', t); R(c, 90, 40, 140, 90, '#f0ece0'); TX(c, '告白', 140, 46, '#1c1c1c', 16, null); for (let i = 0; i < 5; i++) R(c, 104, 70 + i * 10, 110 - i * 14, 2, '#5c5c5c'); yearFlash(c, t, at(S, 'L6', 0), '1951', 216, 10, ''); if (t > at(S, 'L6', 2) - 0.3) stamp(c, t, at(S, 'L6', 2) - 0.2, 130, 110, '取り消し', 90); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L5') { highway(c, t, {}); const x = lerp(60, 200, sg(t, at(S, 'L5', 0), S.dur)); person(c, BOYL, x, 150, { f: Math.floor(t * 5) % 4 }); plate(c, 40, 48, 'ヴァージニア州', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: x, fy: 120 }; }
    if (b === 'L4') { cabin(c, t, { night: true, snow: true }); R(c, 228, 112, 6, 10, '#3c5c3c'); yearFlash(c, t, at(S, 'L4', 0), '1949', 216, 10, '12月'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L3') { VG(c, 0, 0, W, 120, ['#8ca8c0', '#b8c8d0', '#d8dcd0']); R(c, 0, 118, W, 72, '#7c7c54'); R(c, 80, 60, 160, 66, '#c84c3c'); PF(c, [70, 62, 160, 34, 250, 62], '#5c4c44'); R(c, 150, 96, 20, 30, '#3c2c24'); R(c, 152, 36, 16, 12, '#e8dcc0'); E(c, 160, 34, 4, 4, '#c8a848'); for (let i = 0; i < 3; i++) R(c, 96 + i * 30, 76, 18, 14, '#8cacc8'); R(c, 200, 70, 30, 40, '#f0ece0'); for (let i = 0; i < 4; i++) R(c, 204, 76 + i * 8, 22, 2, '#5c5c5c'); plate(c, 40, 48, '学校', '#1c1c24', '#f8f0d8'); if (t > at(S, 'L3', 2) - 0.3) stamp(c, t, at(S, 'L3', 2) - 0.2, 214, 112, '裁判所の命令', 104); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L2') { cabin(c, t, {}); person(c, BOYL, 140, 150, { f: -1 }); person(c, Object.assign({}, BOYL, { id: 'bl2', coat: '#5c6c7c' }), 180, 150, { f: -1, flip: true, arm: 'fwd' }); if (t > at(S, 'L2', 1) - 0.3) { glow(c, 140, 108, 10, 8, '#c81818', 0.4); plate(c, 40, 48, '左目の視力を失う', '#f8c8c8'); } return { z: 1.08, fx: 160, fy: 120 }; }
    cabin(c, t, {}); for (let i = 0; i < 4; i++) { const u = (t * 0.3 + i / 4) % 1; E(c, 194 + Math.sin(u * 6) * 4, 40 - u * 40, 3 + u * 6, 2 + u * 4, DA('#c8c8c8', 0.5 * (1 - u))); } yearFlash(c, t, 0.5, '1936', 216, 10, '8月23日'); plate(c, 40, 48, 'ヴァージニア州', '#1c1c24', '#f8f0d8');
    return { z: 1.04 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 96 };
  }
};

/* ---- HLB: the mother — robberies and prison (1954–59); Michigan, his half-sister, the pen-pal fiancée; Christmas: Viola arrives; the quarrel; January 11, 1960 (shadows only); "self-defence"; 20 to 40 years; released 1970 (moves: the prison gate, snow, two shadows on a wall, the gate opens) ---- */
const HLB = withCuts({
  name: '母と息子', ch: '母', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9', 'L10', 'L11', 'L12']);
    if (b === 'L12') { prison(c, t, { open: at(S, 'L12', 3) - 0.3 }); yearFlash(c, t, at(S, 'L12', 3) - 0.3, '1970', 216, 10, '6月'); if (t > at(S, 'L12', 3)) person(c, LUCAS, lerp(160, 60, sg(t, at(S, 'L12', 3) + 1, S.dur)), 150, { f: Math.floor(t * 4) % 4, flip: true }); plate(c, 40, 48, '懲役20〜40年', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 100 }; }
    if (b === 'L10' || b === 'L11') { R(c, 0, 0, W, H, '#2c2418'); R(c, 0, 0, W, 130, '#4c3c2c'); glow(c, 80, 40, 40, 30, '#f8d890', 0.3); const sh = b === 'L10' ? sg(t, at(S, 'L10', 1), at(S, 'L10', 2)) : 1; c.save(); c.translate(0, 0); wallShadow(c, modFig(VIOLA, { f: -1, arm: b === 'L11' ? 'up' : null, k: 'wv' }), 130, 132, 1.25, 'wv' + (b === 'L11' ? 'u' : '')); wallShadow(c, modFig(LUCAS, { f: -1, arm: 'stab', k: 'wl' }), 190 - sh * 10, 132, 1.25, 'wl'); c.restore(); if (b === 'L11') { R(c, 96, 40, 4, 60, '#6c4c2c'); PF(c, [90, 100, 106, 100, 110, 116, 86, 116], '#c8a860'); plate(c, 40, 48, 'ほうき', '#f8e8b0'); } else { yearFlash(c, t, at(S, 'L10', 0), '1960', 216, 10, '1月11日'); if (t > at(S, 'L10', 2) - 0.3) flashScreen(c, 0.25 * (1 - sg(t, at(S, 'L10', 2) - 0.3, at(S, 'L10', 2) + 0.4)), '#c81818'); } return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L9') { R(c, 0, 0, W, H, '#3c2c24'); R(c, 0, 0, W, 130, '#5c4434'); for (let x = 0; x < W; x += 24) R(c, x, 0, 2, 130, '#4c3c2c'); PF(c, [260, 50, 240, 110, 280, 110], '#2c5c2c'); for (let i = 0; i < 5; i++) E(c, 248 + i * 6, 70 + (i % 2) * 20, 2, 2, ['#f84040', '#f8e040', '#40a8f8'][i % 3]); person(c, VIOLA, 120, 150, { f: -1, arm: 'point' }); person(c, LUCAS, 170, 150, { f: -1, flip: true }); if (Math.sin(t * 5) > 0.4) TX(c, '！', 148, 80, '#f8c8c8', 16, null); plate(c, 40, 48, 'クリスマス', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 110 }; }
    if (b === 'L8') { cabin(c, t, { snow: true }); person(c, LUCAS, 130, 150, { f: -1 }); person(c, OPAL, 166, 150, { f: -1, flip: true }); R(c, 200, 96, 24, 16, '#f0ece0'); PF(c, [200, 96, 212, 104, 224, 96], '#c8c4b8'); plate(c, 40, 48, 'ミシガン州', '#1c1c24', '#f8f0d8'); return { z: 1.06, fx: 160, fy: 110 }; }
    prison(c, t, {}); yearFlash(c, t, at(S, 'L7', 0), '1954', 216, 10, '強盗'); if (t > at(S, 'L7', 2) - 0.3) yearFlash(c, t, at(S, 'L7', 2) - 0.3, '1957', 216, 10, '脱獄'); if (t > at(S, 'L7', 4) - 0.3) yearFlash(c, t, at(S, 'L7', 4) - 0.3, '1959', 216, 10, '釈放'); plate(c, 40, 48, '懲役4年', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
}, [['U1', (c, t) => LC(c, t)]]);

/* ---- HLC: drifting — prison again (1971–75); a short marriage; Ottis Toole; Jacksonville; Becky Powell; roofing, fixing a neighbour's car (moves: the road, the hammer on the roof, the wrench) ---- */
const HLC = {
  name: 'ジャクソンヴィル', ch: '放浪', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15', 'L16']);
    const house = () => { VG(c, 0, 0, W, 120, ['#5cacd8', '#9cd0e8', '#e8f0e0']); R(c, 0, 118, W, 72, '#8cac5c'); R(c, 70, 66, 140, 60, '#e8e0c8'); PF(c, [60, 68, 140, 36, 220, 68], '#7c5c44'); R(c, 130, 92, 20, 34, '#5c4434'); for (let i = 0; i < 2; i++) R(c, 86 + i * 80, 80, 24, 18, '#8cacc8'); for (let i = 0; i < 2; i++) { const x = 250 + i * 40, sw = Math.sin(t * 1.5 + i) * 3; L(c, x, 126, x + 4, 60, '#7c5c34', 3); for (let k = 0; k < 5; k++) { const a = -2.6 + k * 0.55; L(c, x + 4, 60, x + 4 + Math.cos(a) * 20 + sw, 64 + Math.sin(a) * 10, '#3c8c3c', 2); } } };
    if (b === 'L16') { house(); const hb = Math.sin(t * 8) > 0; for (let k = 0; k < 7; k++) R(c, 214, 74 + k * 8, 14, 2, '#8c6c44'); L(c, 214, 70, 214, 126, '#8c6c44', 2); L(c, 228, 70, 228, 126, '#8c6c44', 2); person(c, LUCAS, 236, 126, { f: -1, flip: true, arm: hb ? 'up' : 'fwd' }); oldCar(c, 200, 150, { col: '#8c5c3c' }); plate(c, 40, 92, '屋根職人', '#f8e8b0'); return { z: 1.04, fx: 150, fy: 90 }; }
    if (b === 'L15') { house(); person(c, LUCAS, 120, 150, { f: -1 }); person(c, TOOLE, 156, 150, { f: -1 }); person(c, BECKY, 196, 150, { f: -1, flip: true }); plate(c, 40, 48, 'ベッキー・パウエル', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L14') { house(); person(c, LUCAS, 130, 150, { f: -1 }); person(c, TOOLE, 170, 150, { f: -1, flip: true }); plate(c, 40, 48, 'オーティス・トゥール', '#f8e8b0'); plate(c, 40, 72, 'フロリダ州ジャクソンヴィル', '#c8c8d8'); return { z: 1.06, fx: 150, fy: 110 }; }
    prison(c, t, { open: at(S, 'L13', 2) - 0.3 }); yearFlash(c, t, at(S, 'L13', 0), '1971', 216, 10, ''); if (t > at(S, 'L13', 2) - 0.3) yearFlash(c, t, at(S, 'L13', 2) - 0.3, '1975', 216, 10, '釈放');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- HLD: on the road with Becky — 1982, out of the shelter; living in the car; caring for Kate Rich, 82; thrown out; hitchhiking; a small religious community in Texas; a truck stop at dusk where Becky walks away (moves: the car on the highway, thumbs out, the trucks, her walk) ---- */
const HLD = {
  name: '逃避行', ch: '逃避行', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19', 'L20']);
    if (b === 'L20') { highway(c, t, { dusk: true }); R(c, 30, 70, 120, 40, '#3c3c44'); TX(c, 'TRUCK STOP', 40, 76, '#f8d870', 16, null); R(c, 200, 84, 90, 26, '#8c3c2c'); R(c, 270, 90, 20, 20, '#5c2c1c'); const k = sg(t, at(S, 'L20', 1), S.dur); person(c, BECKY, lerp(170, 300, k), 150, { f: Math.floor(t * 4) % 4 }); person(c, LUCAS, 120, 150, { f: -1 }); plate(c, 40, 48, 'ヘンリーの話では', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 110 }; }
    if (b === 'L19') { highway(c, t, {}); R(c, 210, 70, 70, 40, '#e8e0d0'); PF(c, [204, 72, 245, 52, 286, 72], '#8c6c4c'); R(c, 242, 40, 4, 16, '#5c4c3c'); R(c, 236, 46, 16, 3, '#5c4c3c'); person(c, LUCAS, 120, 150, { f: -1, arm: 'point' }); person(c, BECKY, 146, 150, { f: -1 }); plate(c, 40, 48, 'テキサス州', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 180, fy: 110 }; }
    if (b === 'L18') { VG(c, 0, 0, W, 120, ['#8cb0d0', '#b8cce0', '#e0e4d8']); R(c, 0, 118, W, 72, '#8c9c6c'); R(c, 80, 66, 150, 60, '#d8ccb8'); PF(c, [70, 68, 155, 40, 240, 68], '#6c5c4c'); R(c, 140, 92, 20, 34, '#5c4434'); person(c, KATE, 110, 150, { f: -1 }); person(c, LUCAS, 190, 150, { f: -1, flip: true }); person(c, BECKY, 216, 150, { f: -1, flip: true }); if (t > at(S, 'L18', 2) - 0.3) { R(c, 40, 90, 50, 24, '#e8f0e0'); R(c, 44, 96, 40, 2, '#5c5c5c'); R(c, 44, 104, 24, 2, '#5c5c5c'); stamp(c, t, at(S, 'L18', 3) - 0.2, 250, 70, '追い出す', 80); } plate(c, 40, 48, 'ケイト・リッチ（82）', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    highway(c, t, {}); oldCar(c, 120 + Math.sin(t * 0.8) * 4, 150, { col: '#5c6c7c' }); E(c, 158, 126, 4, 4, '#3c3024'); E(c, 174, 126, 4, 4, '#5c3c24'); yearFlash(c, t, at(S, 'L17', 0), '1982', 216, 10, ''); plate(c, 40, 48, '保護施設から', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- HLE: the arrest — June 1983, Texas Ranger Phil Ryan; an illegal gun; he confesses to Becky and Kate Rich (moves: the patrol light, the cuffs, the tape recorder starts) ---- */
const HLE = {
  name: '逮捕', ch: '逮捕', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22']);
    if (b === 'L22') { interview(c, t, { reels: true }); person(c, LUCAS, 120, 150, { f: -1 }); person(c, RANGER, 210, 150, { f: -1, flip: true }); plate(c, 40, 48, 'ベッキーとケイト・リッチ', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 100 }; }
    highway(c, t, {}); const b2 = Math.floor(t * 4) & 1; R(c, 200, 132, 70, 14, '#e8e4dc'); R(c, 212, 122, 44, 12, '#e8e4dc'); R(c, 228, 118, 12, 4, b2 ? '#e81c1c' : '#1c4ce8'); glow(c, 234, 120, 20, 10, b2 ? '#e81c1c' : '#1c4ce8', 0.4); person(c, RANGER, 180, 150, { f: -1, flip: true }); person(c, LUCAS, 130, 150, { f: -1, arm: 'up' }); yearFlash(c, t, at(S, 'L21', 0), '1983', 216, 10, '6月'); plate(c, 40, 48, 'フィル・ライアン', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- HLF: the confessions — the turning point: one unsolved case after another; the task force; 213 "solved" (the map fills with pins); the perks: steak, milkshake, TV; no cuffs, the door code; the case files on the table; the tape (moves: pins multiply, the milkshake straw, the keypad, the reels) ---- */
const HLF = {
  name: '特別専門委員会', ch: '告白の山', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24', 'L25', 'L26', 'L27', 'L28']);
    if (b === 'L28') { interview(c, t, { files: 8, reels: true }); shadow(c, LUCAS, 120, 150, { col: '#141418' }); if (t > at(S, 'L28', 1) - 0.3) plate(c, 40, 48, '本当の告白は、どれか', '#f8c8c8'); return { z: 1.06, fx: 140, fy: 100 }; }
    if (b === 'L27') { interview(c, t, { files: Math.min(8, 1 + Math.floor(sg(t, at(S, 'L27', 0), at(S, 'L27', 2)) * 8)), reels: t > at(S, 'L27', 3) - 0.3 }); person(c, LUCAS, 120, 150, { f: -1 }); person(c, DETS[0], 230, 150, { f: -1, flip: true, arm: 'fwd' }); plate(c, 40, 48, '事件の資料', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L26') { const p = Math.floor(sg(t, at(S, 'L26', 0), at(S, 'L26', 6)) * 4); bgF(c, '#2c2418', t); if (p === 0) { E(c, 160, 100, 60, 16, '#e8e4dc'); E(c, 160, 96, 34, 12, '#7c3c24'); L(c, 190, 80, 200, 110, '#a8a8b0', 2); plate(c, 40, 48, 'ステーキの夕食', '#f8e8b0'); } else if (p === 1) { R(c, 140, 60, 40, 60, '#f0e8f0'); E(c, 160, 60, 20, 6, '#f8c8d8'); L(c, 170, 30, 166, 64, '#e84040', 2); plate(c, 40, 48, 'ミルクシェイク', '#f8e8b0'); } else if (p === 2) { R(c, 110, 50, 100, 80, '#3c3c44'); R(c, 118, 56, 84, 60, '#5c8cc8'); glow(c, 160, 86, 60, 40, '#8cb0f8', 0.2 + 0.1 * Math.sin(t * 9)); plate(c, 40, 48, 'テレビ', '#f8e8b0'); } else { R(c, 100, 40, 60, 90, '#5c5c64'); R(c, 180, 60, 40, 50, '#3c3c44'); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) R(c, 184 + k * 12, 64 + r * 14, 9, 10, (Math.floor(t * 3) + r + k) % 5 ? '#8c8c94' : '#f8e070'); person(c, LUCAS, 70, 150, { f: Math.floor(t * 4) % 4 }); plate(c, 40, 48, '防護扉の暗証番号', '#f8c8c8'); } return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L25') { usMap(c, t, Math.floor(sg(t, at(S, 'L25', 0), at(S, 'L25', 2)) * 120)); counter(c, t, at(S, 'L25', 1), 40, 112, 213, '件「解決」', '#f8e8b0', 2.2); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L24') { usMap(c, t, Math.floor(sg(t, at(S, 'L24', 0), S.dur) * 40)); for (let i = 0; i < 3; i++) person(c, DETS[i], 70 + i * 90, 160, { f: -1, s: 0.8 }); plate(c, 40, 48, '特別専門委員会', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    interview(c, t, { reels: true }); person(c, LUCAS, 140, 150, { f: -1 }); dim(c, 0.2);
    return { z: 1.06 + 0.06 * sg(t, at(S, 'L23', 0), S.dur), fx: 140, fy: 100 };
  }
};
// horror cut: his face, lit from below
const HLH0 = { name: '告白する顔', bgm: null, grade: false, init(S) { S.dur = 3.6; }, draw(c, t, S) { horrorCloseup(c, t, lucasFace({ dark: true }), [[18, 21], [29, 21]], S.dur); return { z: 1, fx: 160, fy: 120, sx: t < 0.5 ? Math.round(Math.sin(t * 90) * 2) : 0 }; } };

/* ---- HLG: the cracks — Minnesota I-90: contradictions, excluded; a field in New York: no proof (named by DNA in 2015); reporters' arithmetic: 11,000 miles a month; work records and prison records on the very dates; the attorney general; the verdict: a habitual false confessor (moves: the route line grows, the odometer, calendar pages flagged, the stamp) ---- */
const HLG = {
  name: '綻び', ch: '綻び', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32', 'L33', 'L34']);
    if (b === 'L34') { bgF(c, '#1c1c24', t); R(c, 50, 44, 220, 86, '#f0ece0'); for (let i = 0; i < 6; i++) R(c, 64, 56 + i * 11, 180 - (i % 3) * 20, 2, '#5c5c5c'); stamp(c, t, at(S, 'L34', 1) - 0.2, 160, 90, 'うその自白の常習犯', 160); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L33') { bgF(c, '#1c1814', t); R(c, 80, 44, 160, 96, '#f0ece0'); TX(c, '検事総長', 128, 48, '#1c1c1c', 16, null); for (let i = 0; i < 7; i++) R(c, 94, 64 + i * 10, 132 - (i % 3) * 18, 2, '#3c3c5c'); return { z: 1.06, fx: 160, fy: 86 }; }
    if (b === 'L32') { bgF(c, '#1c1c24', t); for (let i = 0; i < 6; i++) { const x = 30 + (i % 3) * 90, y = 40 + Math.floor(i / 3) * 50; R(c, x, y, 76, 40, '#f0ece0'); R(c, x, y, 76, 10, '#c81818'); if (t > at(S, 'L32', 0) + i * 0.5) { TX(c, i % 2 ? '州外' : '刑務所', x + 8, y + 16, '#1c1c1c', 16, null); } } return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L31') { usMap(c, t, 40, { lines: true }); counter(c, t, at(S, 'L31', 2), 40, 48, 17700, 'km／月', '#f8e8b0', 2.4); person(c, REPORTER, 280, 160, { f: -1, flip: true, s: 0.8 }); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L30') { VG(c, 0, 0, W, 120, ['#8ca8c0', '#b8c8d0', '#d8dcd0']); R(c, 0, 110, W, 80, '#8c9c5c'); for (let i = 0; i < 60; i++) L(c, hash(i) * W, 112 + hash(i * 3) * 60, hash(i) * W + 1, 106 + hash(i * 3) * 60, '#6c7c44'); candle(c, 200, 120, t, 0); plate(c, 40, 48, 'ニューヨーク州', '#1c1c24', '#f8f0d8'); if (t > at(S, 'L30', 3) - 0.3) yearFlash(c, t, at(S, 'L30', 3) - 0.3, '2015', 216, 10, 'DNA鑑定'); return { z: 1.06, fx: 200, fy: 110 }; }
    highway(c, t, {}); plate(c, 40, 48, 'ミネソタ州の高速道路', '#1c1c24', '#f8f0d8'); if (t > at(S, 'L29', 3) - 0.3) stamp(c, t, at(S, 'L29', 3) - 0.2, 220, 100, '矛盾', 64); if (t > at(S, 'L29', 4) - 0.3) stamp(c, t, at(S, 'L29', 4) - 0.2, 120, 110, '容疑者から除外', 120);
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- HLI: Orange Socks — Halloween 1979, an unnamed woman known only by her orange socks; his work record in Florida that very day; the stay of execution; 1998, commuted to life; 2019, her name: Debra Louise Jackson (moves: the socks, the time card punch, the document, a candle) ---- */
const HLI = {
  name: 'オレンジ・ソックス', ch: 'オレンジ・ソックス', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L38', 'L39']);
    if (b === 'L39') { bgF(c, '#14141c', t); candle(c, 230, 120, t, 0); glow(c, 230, 110, 50, 34, '#f8d890', 0.25); socks(c, 150, 128, 0.6); yearFlash(c, t, at(S, 'L39', 0), '2019', 216, 10, ''); if (t > at(S, 'L39', 1) - 0.3) plate(c, 40, 104, 'デボラ・ルイーズ・ジャクソン（23）', '#f8e8b0'); return { z: 1.04 + 0.06 * sg(t, at(S, 'L39', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L38') { bgF(c, '#1c1c24', t); R(c, 90, 40, 140, 90, '#f0ece0'); TX(c, '告白', 140, 46, '#1c1c1c', 16, null); for (let i = 0; i < 5; i++) R(c, 104, 70 + i * 10, 110 - i * 14, 2, '#5c5c5c'); stamp(c, t, at(S, 'L38', 2) - 0.2, 160, 100, '作り話', 80); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L37') { bgF(c, '#1c1814', t); R(c, 40, 44, 160, 96, '#f0ece0'); TX(c, 'TEXAS', 96, 48, '#1c1c1c', 16, null); for (let i = 0; i < 6; i++) R(c, 94, 60 + i * 10, 132 - (i % 3) * 18, 2, '#3c3c5c'); if (t > at(S, 'L37', 2) - 0.3) { yearFlash(c, t, at(S, 'L37', 2) - 0.3, '1998', 216, 10, ''); stamp(c, t, at(S, 'L37', 3) - 0.2, 120, 112, '死刑→終身刑', 120); } return { z: 1.04, fx: 160, fy: 86 }; }
    if (b === 'L36') { bgF(c, '#1c1c24', t); R(c, 90, 44, 140, 96, '#e8dcb8'); TX(c, '勤務記録', 128, 48, '#1c1c1c', 16, null); for (let i = 0; i < 6; i++) { R(c, 100, 60 + i * 11, 70, 2, '#5c5c5c'); R(c, 180, 58 + i * 11, 30, 6, i === 3 ? '#c81818' : '#8c8c84'); } plate(c, 40, 120, 'フロリダ州', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 170, fy: 90 }; }
    VG(c, 0, 0, W, 120, ['#2c1c3c', '#a85c4c', '#f0a860']); R(c, 0, 110, W, 80, '#5c4430'); for (let i = 0; i < 3; i++) { const x = 40 + i * 110; E(c, x, 104, 10, 8, '#e87c2c'); R(c, x - 2, 94, 4, 4, '#3c2c1c'); glow(c, x, 104, 14, 10, '#f8c060', 0.3); } socks(c, 140, 104, 0.8); yearFlash(c, t, 0.4, '1979', 216, 10, '10月31日');
    return { z: 1.04, fx: 200, fy: 96 };
  }
};

/* ---- HLM: ending — March 12, 2001, dead in his cell; a hidden grave among trees; the letter "I am not a serial killer"; a Ranger's story of a deer stand; DNA clears him of 20; the lesson of false confessions; 60, 100, 3000 — and a question mark (moves: the cell light, wind in the trees, the helix, numbers fading) ---- */
const HLM = withCuts({
  name: '答えのない数', ch: '結び', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42', 'L43', 'L44', 'L45']);
    if (b === 'L45') { bgF(c, '#0c0c14', t); const ns = ['60', '100', '3000']; for (let i = 0; i < 3; i++) if (t > at(S, 'L45', i) - 0.3) { c.save(); c.globalAlpha = 1 - sg(t, at(S, 'L45', 4), S.dur) * 0.8; TX(c, ns[i] + '人', 60 + i * 80, 60, '#f8e8b0', 16, null); c.restore(); } if (t > at(S, 'L45', 5) - 0.3) { TX(c, '？', 156, 100, '#f8c8c8', 16, null); } dim(c, sg(t, lastSe(S), S.dur) * 0.6); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L44') { interview(c, t, { reels: true }); dim(c, 0.35); plate(c, 40, 48, 'うその自白', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L43') { bgF(c, '#0c1420', t); for (let i = 0; i < 20; i++) { const yy = 50 + i * 4, a = t * 2 + i * 0.5, dx = Math.sin(a) * 18; E(c, 160 + dx, yy, 2, 2, '#8cc8f8'); E(c, 160 - dx, yy, 2, 2, '#f8a08c'); if (i % 2 === 0) L(c, 160 + dx, yy, 160 - dx, yy, '#5c6c8c'); } counter(c, t, at(S, 'L43', 0), 196, 72, 20, '人は無関係', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L42') { VG(c, 0, 0, W, 120, ['#5c7c5c', '#8cac7c', '#c8d8b0']); R(c, 0, 118, W, 72, '#4c5c34'); for (let i = 0; i < 6; i++) { const x = 20 + i * 56; R(c, x, 50, 6, 70, '#3c2c1c'); E(c, x + 3, 44, 22, 18, '#2c4c2c'); } R(c, 200, 60, 40, 8, '#6c4c2c'); for (const x of [204, 234]) L(c, x, 68, x - 4, 120, '#5c3c24', 2); R(c, 206, 48, 28, 12, '#7c5c3c'); person(c, RANGER, 120, 150, { f: -1 }); person(c, LUCAS, 160, 150, { f: -1, arm: 'point' }); plate(c, 40, 48, '鹿の見張り台', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 100 }; }
    if (b === 'L41') { bgF(c, '#1c1814', t); R(c, 80, 40, 160, 90, '#f0ece0'); for (let i = 0; i < 6; i++) L(c, 94, 56 + i * 11, 220 - (i % 3) * 16, 57 + i * 11, '#2c2c5c'); return { z: 1.04, fx: 160, fy: 86 }; }
    prison(c, t, { night: true }); if (t > at(S, 'L40', 3) - 0.3) { VG(c, 0, 0, W, 130, ['#3c4c3c', '#5c6c4c', '#7c8c5c']); R(c, 0, 120, W, 70, '#3c4c2c'); for (let i = 0; i < 7; i++) { const x = 10 + i * 48, sw = Math.sin(t + i) * 2; R(c, x, 50, 6, 74, '#2c1c14'); E(c, x + 3 + sw, 44, 24, 22, '#1c3c1c'); } R(c, 150, 104, 20, 14, '#8c8c84'); } yearFlash(c, t, at(S, 'L40', 0), '2001', 216, 10, '3月12日');
    return { z: 1.04, fx: 160, fy: 100 };
  }
}, [['U2', (c, t) => LC(c, t, { old: true, bg: ['#0c0c10', '#2c2c34'] })], ['R1', (c, t) => RC(c, t)]]);

/* ---- shorts ---- */
const SS1 = { name: 'ごほうび', ch: '', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { interview(c, t, { reels: true }); E(c, 110, 104, 26, 7, '#e8e4dc'); E(c, 110, 102, 14, 5, '#7c3c24'); R(c, 220, 82, 16, 26, '#f0e8f0'); L(c, 230, 70, 228, 86, '#e84040', 2); blit(c, lucasFace({ blink: blinkOf(t, 5) }), 160, 76, 24, 24, { s: 1.5 }); return { z: 1.04, fx: 160, fy: 96 }; } };
const SS2 = { name: '213件', ch: '', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { usMap(c, t, Math.floor(sg(t, 0, S.dur) * 80)); plate(c, 40, 112, '213件「解決」', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; } };
