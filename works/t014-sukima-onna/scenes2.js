/* ================= 都市伝説 #014 隙間女: scenes ================= */
const SOC = (c, t) => closeUp(c, t, sotaFace({ blink: blinkOf(t, 3), fear: true }), { bg: ['#0c0c14', '#1c2030'], spk: 'sota' });
const MIC = (c, t, fear) => closeUp(c, t, minaFace({ blink: blinkOf(t, 5), fear }), { bg: ['#1c1420', '#3c2c3c'], spk: 'mina' });
const SKC = (c, t) => closeUp(c, t, sukimaFace({}), { bg: ['#020204', '#0c0c14'], spk: 'sukima' });
const D = SHORT ? 0.4 : 1.0;

/* ---- KZ: cold open — a room at night, someone at the desk; the eye in the gap; the name (moves: the lamp, the eye opening) ---- */
const KZ = {
  name: '視線', ch: '噂', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0') { room(c, t, { night: true }); actor(c, SOTA, 236, 150, t, after(S, t, 'C0', 1) ? 'look' : 'idle', { t0: at(S, 'C0', 1), flip: true }); if (after(S, t, 'C0', 1)) cap(c, '誰もいない部屋', 46); return { z: 1.03 + 0.04 * sg(t, 0, at(S, 'C1', 0)), fx: 180, fy: 96 }; }
    if (b === 'C1') { gapClose(c, t, { eye: sg(t, at(S, 'C1', 2), at(S, 'C1', 2) + 1.4), dust: true }); if (after(S, t, 'C1', 1)) cap(c, 'ほんの数ミリの隙間', 46); return { z: 1.04 + 0.06 * sg(t, at(S, 'C1', 0), at(S, 'C2', 0)), fx: 155, fy: 80 }; }
    gapClose(c, t, { eye: 1 }); dim(c, 0.2); if (after(S, t, 'C2', 1)) stamp(c, t, at(S, 'C2', 2) - 0.1, 70, 116, '隙間女', 96); return { z: 1.06, fx: 160, fy: 90 };
  }
};

/* ---- KA: the legend — a man stops coming to school; his friend visits the apartment; "she won't let me out" (moves: the walk up, the door) ---- */
const KA = {
  name: '来なくなった男', ch: '隙間女の噂', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x']);
    if (b === 'L1') { if (!after(S, t, 'L1', 2)) { R(c, 0, 0, W, H, '#c8c0b0'); R(c, 0, 140, W, H - 140, '#8c7c64'); for (let i = 0; i < 4; i++) { R(c, 30 + i * 70, 96, 40, 4, '#6c4c34'); R(c, 34 + i * 70, 100, 3, 44, '#4c3424'); } R(c, 160, 96, 40, 4, '#6c4c34'); E(c, 180, 92, 6, 3, '#e8e4d8'); cap(c, '空いたままの席', 46); return { z: 1.04, fx: 160, fy: 100 }; } apart(c, t); actor(c, FRIEND, lerp(10, 150, sg(t, at(S, 'L1', 2), at(S, 'L1', 2) + 4)), 150, t, 'walk', { k: 'w' }); cap(c, '友だちが、アパートへ', 46); return { z: 1.04, fx: 160, fy: 100 }; }
    room(c, t, { desk: false }); actor(c, MAN, 180, 150, t, 'idle', { flip: true }); actor(c, FRIEND, 240, 150, t, 'think', { flip: true, k: 'f' }); if (after(S, t, 'L1x', 3)) cap(c, '「彼女が、外に出してくれない」', 46, '#f8c8c8'); return { z: 1.04, fx: 170, fy: 100 };
  }
};

/* ---- KB: "where is she?" — the man points at the corner; the gap, a woman looking out ---- */
const KB = {
  name: '部屋のすみ', ch: '部屋のすみ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L2x']);
    if (b === 'L2') { room(c, t, { desk: false }); actor(c, MAN, 150, 150, t, after(S, t, 'L2', 3) ? 'point' : 'idle', { flip: true }); actor(c, FRIEND, 220, 150, t, 'look', { t0: at(S, 'L2', 1), flip: true, k: 'f' }); cap(c, '部屋には、誰もいない', 46); return { z: 1.04, fx: 150, fy: 100 }; }
    gapClose(c, t, { eye: sg(t, at(S, 'L2x', 2), at(S, 'L2x', 2) + 1.2) }); cap(c, 'たんすと壁のあいだ', 46); if (after(S, t, 'L2x', 3)) stamp(c, t, at(S, 'L2x', 3), 80, 130, '女', 48); return { z: 1.06 + 0.04 * sg(t, at(S, 'L2x', 0), at(S, 'L2x', 3)), fx: 155, fy: 80 };
  }
};

/* ---- KC: every gap — shelf, door, fridge, under the bed; she does nothing, only looks; "tonight, a new story" ---- */
const KC = {
  name: 'どんな隙間にも', ch: 'どんな隙間にも', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L3x', 'L4']);
    if (b === 'L3') { const k = Math.min(3, Math.floor((t - at(S, 'L3', 1)) / 2.4)); const names = ['本棚と壁のあいだ', '少しだけ開いたドア', '冷蔵庫の横', 'ベッドの下']; const i = Math.max(0, k + (after(S, t, 'L3', 1) ? 0 : -1)); if (!after(S, t, 'L3', 1)) { room(c, t, { night: true }); cap(c, 'どんな細い隙間にも', 46); return { z: 1.04, fx: 160, fy: 100 }; } if (i === 0) gapClose(c, t, { eye: 1 }); else if (i === 1) doorGap(c, t, 1); else if (i === 2) { R(c, 0, 0, W, H, '#c8ccc8'); R(c, 160, 10, 100, 150, '#e8ecf0'); R(c, 162, 60, 96, 2, '#c8ccd0'); R(c, 150, 10, 10, 150, '#040406'); c.save(); c.globalAlpha = 0.9; R(c, 151, 50, 8, 40, '#dce0e8'); R(c, 151, 68, 8, 3, '#140c10'); c.restore(); } else { R(c, 0, 0, W, H, '#1c1c24'); R(c, 20, 80, 280, 30, '#e8e4ec'); R(c, 20, 110, 280, 12, '#5c4c3c'); R(c, 20, 122, 280, 26, '#040406'); c.save(); c.globalAlpha = 0.9; E(c, 160, 132, 16, 6, '#dce0e8'); E(c, 156, 132, 2, 2, '#140c10'); E(c, 166, 132, 2, 2, '#140c10'); c.restore(); } cap(c, names[i], 46); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'L3x') { gapClose(c, t, { eye: 1 }); dim(c, 0.1); cap(c, '見ているだけ', 46, '#f8c8c8'); return { z: 1.08 + 0.04 * sg(t, at(S, 'L3x', 0), at(S, 'L3x', 2)), fx: 155, fy: 76 }; }
    R(c, 0, 0, W, H, '#0c0a0c'); const fl = 0.8 + 0.2 * Math.sin(t * 9); R(c, 157, 100, 6, 20, '#e8e0c8'); E(c, 160, 94, 3, 6 * fl, '#f8d880'); cap(c, '新しい話を', 46); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- KD: spring, the old apartment; the big shelf the last tenant left; the thin gap; the quiet street ---- */
const KD = {
  name: '古いアパート', ch: '引っ越し', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L5x', 'L5y']);
    if (b === 'L5') { if (!after(S, t, 'L5', 2)) { apart(c, t); actor(c, SOTA, lerp(20, 140, sg(t, at(S, 'L5', 0), at(S, 'L5', 0) + 4)), 150, t, 'walk', { k: 'w' }); R(c, lerp(20, 140, sg(t, at(S, 'L5', 0), at(S, 'L5', 0) + 4)) + 8, 128, 16, 14, '#c8a87c'); cap(c, '大学1年の春', 46); return { z: 1.04, fx: 160, fy: 100 }; } room(c, t, { desk: false }); actor(c, SOTA, 200, 150, t, 'look', { t0: at(S, 'L5', 2) }); cap(c, '前の住人の本棚', 46); return { z: 1.04, fx: 150, fy: 100 }; }
    if (b === 'L5x') { gapClose(c, t, { dust: true }); cap(c, '指一本も入らない隙間', 46); return { z: 1.04 + 0.04 * sg(t, at(S, 'L5x', 0), at(S, 'L5x', 2)), fx: 155, fy: 90 }; }
    apart(c, t, { night: true }); cap(c, '静かな住宅街', 46); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- KE: the third night — the stare at his back; always from the shelf; the scratching (moves: the turn, the lamp) ---- */
const KE = {
  name: '3日目の夜', ch: '視線', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L6x', 'L6y']);
    if (b === 'L6') { room(c, t, { night: true }); actor(c, SOTA, 236, 150, t, after(S, t, 'L6', 2) ? 'look' : 'idle', { t0: at(S, 'L6', 2), flip: true }); cap(c, '3日目の夜', 46); if (after(S, t, 'L6', 1)) plate(c, 40, 70, '背中に、視線', '#f8c8c8'); return { z: 1.04, fx: 180, fy: 100 }; }
    if (b === 'L6x') { room(c, t, { night: true, gapEye: after(S, t, 'L6x', 3) ? 0.35 : 0 }); actor(c, SOTA, 236, 150, t, after(S, t, 'L6x', 3) ? 'fear' : 'idle', { flip: true }); if (after(S, t, 'L6x', 3)) cap(c, '本棚のほうから', 46, '#f8c8c8'); return { z: 1.06, fx: 120, fy: 100 }; }
    gapClose(c, t, { wall: '#4c4c54' }); dim(c, 0.3); const k = Math.floor(t * 3) % 2; if (k) { for (let i = 0; i < 3; i++) L(c, 170 + i * 8, 90 + i * 4, 176 + i * 8, 98 + i * 4, '#e8e4d0'); } cap(c, 'かり、かり', 46); return { z: 1.06, fx: 160, fy: 96 };
  }
};

/* ---- KF: Mina comes to dinner; "isn't the shelf off the wall?"; "something moved"; the flashlight and the dust; at the door: "I'd throw it out" ---- */
const KF = {
  name: 'ミナ', ch: '隙間の中', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'M1', 'L7x', 'M2', 'L8', 'L8x', 'M3']);
    if (b === 'L7') { room(c, t, { night: true }); R(c, 150, 130, 70, 6, '#8c6c44'); E(c, 172, 128, 8, 3, '#e8e4dc'); E(c, 198, 128, 8, 3, '#e8e4dc'); actor(c, SOTA, 140, 150, t, 'nod'); actor(c, MINA, 232, 150, t, 'idle', { flip: true, k: 'm' }); cap(c, '週末、ミナが来た', 46); return { z: 1.04, fx: 180, fy: 100 }; }
    if (b === 'M1') { MIC(c, t, false); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L7x') { room(c, t, { night: true }); actor(c, MINA, 110, 150, t, after(S, t, 'L7x', 2) ? 'flinch' : 'look', { t0: at(S, 'L7x', 2), flip: true, k: 'm' }); actor(c, SOTA, 220, 150, t, 'idle', { flip: true }); return { z: 1.06, fx: 100, fy: 100 }; }
    if (b === 'M2') { MIC(c, t, true); return { z: 1, fx: 160, fy: 104 }; }
    if (b === 'L8') { gapClose(c, t, { dust: true }); c.save(); c.globalAlpha = 0.25; PF(c, [W, 40, 150, 60, 150, 120, W, 150], '#f8f0c8'); c.restore(); cap(c, '暗いだけ', 46); return { z: 1.06, fx: 160, fy: 90 }; }
    if (b === 'L8x') { room(c, t, { night: true }); actor(c, SOTA, 220, 150, t, 'idle'); actor(c, MINA, 270, 150, t, 'look', { t0: at(S, 'L8x', 0), k: 'm' }); return { z: 1.04, fx: 220, fy: 100 }; }
    MIC(c, t, false); return { z: 1, fx: 160, fy: 104 };
  }
};

/* ---- KG: the room changes — the closet a finger open, the curtain apart; the breath by the bed; the black hair at the mirror; the tape; "now nothing can look"; sleep ---- */
const KG = {
  name: '少しずつ', ch: 'ガムテープ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L9x', 'L9y', 'L10', 'S1a', 'L11']);
    if (b === 'L9') { room(c, t, { night: true, closetAjar: after(S, t, 'L9', 1), curtainGap: after(S, t, 'L9', 3) }); if (after(S, t, 'L9', 1)) cap(c, '閉めたはずのクローゼット', 46); if (after(S, t, 'L9', 3)) plate(c, 40, 70, 'カーテンの隙間', '#c8d8f0'); return { z: 1.04, fx: 170, fy: 100 }; }
    if (b === 'L9x') { R(c, 0, 0, W, H, '#1c1c28'); R(c, 0, 0, 40, H, '#141420'); R(c, 40, 0, 4, H, '#040406'); R(c, 44, 96, 240, 30, '#d8d8e4'); R(c, 44, 92, 60, 10, '#f0f0f8'); R(c, 60, 92, 14, 8, '#f0d0b0'); R(c, 60, 89, 14, 4, '#1c1814'); const k = fr(t * 0.6); c.save(); c.globalAlpha = 0.4 * (1 - k); E(c, 30 + k * 10, 100, 6 + k * 6, 3 + k * 2, '#e8ecf0'); c.restore(); cap(c, 'かすかな息の音', 46, '#f8c8c8'); return { z: 1.06, fx: 120, fy: 100 }; }
    if (b === 'L9y') { mirror(c, t); cap(c, '長い黒髪が、一本', 46); return { z: 1.04 + 0.04 * sg(t, at(S, 'L9y', 0), at(S, 'L9y', 2)), fx: 205, fy: 80 }; }
    if (b === 'L10') { room(c, t, { tape: sg(t, at(S, 'L10', 0), at(S, 'L10', 4)) }); actor(c, SOTA, lerp(60, 250, fr(t * 0.12)), 150, t, 'walk', { k: 'w' }); cap(c, '隙間という隙間に', 46); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'S1a') { SOC(c, t); return { z: 1, fx: 160, fy: 104 }; }
    room(c, t, { night: true, tape: 1, desk: false }); R(c, 196, 116, 90, 24, '#d8d8e4'); R(c, 200, 112, 26, 8, '#f0d0b0'); R(c, 200, 109, 26, 4, '#1c1814'); for (let i = 0; i < 3; i++) { const u = fr(t * 0.4 + i / 3); TX(c, 'z', 230 + i * 8 + u * 6, 96 - u * 20 - i * 4, '#c8d8f0', 12, null); } cap(c, '何も起きない夜', 46); return { z: 1.04, fx: 200, fy: 100 };
  }
};

/* ---- KH: the turning point — the landlord: the last tenant stopped coming, vanished; he'd said someone was in the room; he too had taped every gap ---- */
const KH = {
  name: '大家さん', ch: '前の住人', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L12x', 'L12y', 'L13']);
    if (b === 'L12') { apart(c, t); actor(c, LANDLORD, 140, 150, t, 'nod', { k: 'l' }); actor(c, SOTA, 190, 150, t, 'idle', { flip: true }); cap(c, '引っ越して2週間', 46); plate(c, 40, 70, '大家さんの話', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L12x') { room(c, t, { desk: true }); R(c, 150, 128, 30, 18, '#a8845c'); R(c, 186, 132, 24, 14, '#8c6c4c'); cap(c, '前の住人', 46); if (after(S, t, 'L12x', 2)) plate(c, 40, 70, '連絡が、取れなくなった', '#f8c8c8'); if (after(S, t, 'L12x', 4)) plate(c, 40, 94, '姿だけが、なかった', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L12y') { apart(c, t); actor(c, LANDLORD, 140, 150, t, 'sad', { k: 'l' }); actor(c, SOTA, 190, 150, t, 'fear', { flip: true }); cap(c, '「部屋に、誰かいる」', 46, '#f8c8c8'); return { z: 1.06, fx: 160, fy: 100 }; }
    room(c, t, { tape: 1 }); dim(c, 0.35); stamp(c, t, at(S, 'L13', 2), 200, 100, '同じテープ', 110); return { z: 1.04 + 0.05 * sg(t, at(S, 'L13', 0), S.dur), fx: 160, fy: 100 };
  }
};

/* ---- KI: the climax — the tape lifted from inside; finger marks; he drags the shelf out: nothing; the door behind him opens a finger's width; the half face; she speaks ---- */
const KI = {
  name: 'ドアの隙間', ch: '振り返る', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L14x', 'L15', 'L15x', 'L16', 'L16x', 'L17', 'W1']);
    if (b === 'L14') { room(c, t, { night: true, tape: 1, tapeLift: after(S, t, 'L14', 2) }); actor(c, SOTA, 150, 150, t, after(S, t, 'L14', 1) ? 'surprise' : 'idle', { t0: at(S, 'L14', 1), flip: true }); cap(c, 'はがれかけたテープ', 46); return { z: 1.06, fx: 100, fy: 100 }; }
    if (b === 'L14x') { gapClose(c, t, { wall: '#4c4c54' }); R(c, 160, 90, 60, 14, '#b8bcc4'); PF(c, [190, 90, 216, 78, 220, 90, 200, 104], '#c8ccd4'); for (let i = 0; i < 4; i++) R(c, 196 + i * 5, 92, 2, 7, '#8c8c94'); cap(c, '細い指のあと', 46, '#f8c8c8'); return { z: 1.1, fx: 180, fy: 90 }; }
    if (b === 'L15') { const k = sg(t, at(S, 'L15', 1), at(S, 'L15', 3) + 1); room(c, t, { night: true, tape: 1, shelfX: SHELF.x + 26 * k }); actor(c, SOTA, 130 + 26 * k, 150, t, 'fear', { flip: true }); cap(c, k < 0.5 ? '1センチ' : '2センチ', 46); return { z: 1.06, fx: 100, fy: 100 }; }
    if (b === 'L15x') { gapClose(c, t, { w: 60, dust: true }); cap(c, '何も、ない', 46); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L16') { room(c, t, { night: true, tape: 1, shelfX: SHELF.x + 26, doorAjar: after(S, t, 'L16', 1) ? 3 : 0 }); actor(c, SOTA, 156, 150, t, after(S, t, 'L16', 1) ? 'flinch' : 'idle', { t0: at(S, 'L16', 1), flip: true }); return { z: 1.06, fx: 220, fy: 100 }; }
    if (b === 'L16x') { if (!after(S, t, 'L16x', 2)) { room(c, t, { night: true, tape: 1, shelfX: SHELF.x + 26, doorAjar: 3 }); actor(c, SOTA, 156, 150, t, 'fear', {}); return { z: 1.1, fx: 270, fy: 96 }; } doorGap(c, t, sg(t, at(S, 'L16x', 2), at(S, 'L16x', 2) + 1.6)); return { z: 1.06 + 0.04 * sg(t, at(S, 'L16x', 2), at(S, 'L16x', 4)), fx: 114, fy: 76 }; }
    if (b === 'L17') { doorGap(c, t, 1); dim(c, 0.3); return { z: 1.12, fx: 114, fy: 76 }; }
    SKC(c, t); return { z: 1, fx: 160, fy: 104 };
  }
};

/* ---- KJ: the next morning — one line: "I can't go out anymore"; the locked empty room, the tape torn off from inside; the police; the gap: two eyes, one hers, one Sota's ---- */
const KJ = {
  name: '空っぽの部屋', ch: '翌朝', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'S2a', 'L19', 'L19x', 'L19y', 'L20', 'L20x']);
    if (b === 'L18') { phoneMsg(c, t, 'もう、外には、出られない', { k: 0 }); cap(c, '翌朝、ミナに', 46); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'S2a') { phoneMsg(c, t, 'もう、外には、出られない', { k: sg(t, at(S, 'S2a', 0), at(S, 'S2a', 0) + 1.8) }); return { z: 1.06, fx: 160, fy: 84 }; }
    if (b === 'L19') { room(c, t, { tape: 0, desk: true }); R(c, 218, 106, 10, 6, '#5c3c2c'); actor(c, MINA, 250, 150, t, 'look', { t0: at(S, 'L19', 0), k: 'm' }); actor(c, LANDLORD, 280, 150, t, 'idle', { flip: true, k: 'l' }); cap(c, '鍵は、かかったまま', 46); if (after(S, t, 'L19', 2)) plate(c, 40, 70, '誰もいない', '#f8c8c8'); return { z: 1.04, fx: 200, fy: 100 }; }
    if (b === 'L19x') { room(c, t, {}); for (let i = 0; i < 14; i++) { const x = 50 + (i * 47) % 220, y = 146 + (i * 13) % 14; PF(c, [x, y, x + 12, y - 2, x + 14, y + 3, x + 2, y + 4], '#b8bcc4'); } cap(c, '内側から、はがされていた', 46, '#f8c8c8'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L19y') { apart(c, t, { night: true, lit: -1 }); cap(c, '行方は、今も分からない', 46); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L20') { gapClose(c, t, { eye: after(S, t, 'L20', 3) ? sg(t, at(S, 'L20', 3), at(S, 'L20', 3) + 1) : 0 }); if (after(S, t, 'L20', 3)) cap(c, '目が、二つ', 46, '#f8c8c8'); return { z: 1.06, fx: 155, fy: 90 }; }
    gapClose(c, t, { eye: 1, two: sg(t, at(S, 'L20x', 1), at(S, 'L20x', 1) + 1.4) }); dim(c, 0.1); return { z: 1.08 + 0.04 * sg(t, at(S, 'L20x', 0), S.dur), fx: 155, fy: 96 };
  }
};

/* ---- KK: after the story — nobody knows where the legend began; the fear of the unseen dark; the places we never look ---- */
const KK = {
  name: '噂のはじまり', ch: '噂のこと', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L22x', 'L22y']);
    if (b === 'L21') { R(c, 0, 0, W, H, '#0c0a0c'); const fl = 0.8 + 0.2 * Math.sin(t * 9); R(c, 157, 100, 6, 20, '#e8e0c8'); E(c, 160, 94, 3, 6 * fl, '#f8d880'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L22') { apart(c, t, { night: true }); for (let i = 0; i < 6; i++) { R(c, 10 + i * 52, 150, 30, 20, '#2c2c34'); } cap(c, '始まりは、分からない', 46); plate(c, 40, 70, '少しずつ違う形で', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L22x') { R(c, 0, 0, W, H, '#0c0c10'); for (let i = 0; i < 5; i++) { const x = 30 + i * 60; R(c, x, 40, 2, 100, '#040406'); R(c, x - 20, 40, 20, 100, '#2c2c34'); R(c, x + 2, 40, 20, 100, '#3c3434'); } cap(c, '見えないところ', 46); return { z: 1.04, fx: 160, fy: 100 }; }
    room(c, t, { night: true, closetAjar: true, curtainGap: true, doorAjar: 2 }); cap(c, 'ふだん目を向けない場所', 46); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- KM: ending — look around your room before you sleep; the gap; "tonight's rumor ends here" ---- */
const KM = {
  name: '眠る前に', ch: 'おわりに', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    room(c, t, { night: true, gapEye: after(S, t, 'L23', 6) ? sg(t, at(S, 'L23', 6), at(S, 'L23', 6) + 2) * 0.6 : 0, doorAjar: after(S, t, 'L23', 3) ? 2 : 0 });
    if (after(S, t, 'L23', 1)) cap(c, '家具と壁のあいだ', 46); if (after(S, t, 'L23', 2)) plate(c, 40, 70, '少しだけ開いたドア', '#c8d8f0');
    return { z: 1.03 + 0.05 * sg(t, at(S, 'L23', 0), S.dur), fx: 120, fy: 96 };
  }
};

/* ---- short scenes ---- */
const SS1 = { name: '隙間', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { gapClose(c, t, { eye: sg(t, at(S, 'S1', 2), at(S, 'S1', 2) + 0.8), dust: true }); return { z: 1.06 + 0.04 * sg(t, 0, S.dur), fx: 155, fy: 80 }; } };
const SST = { name: 'テープ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { room(c, t, { night: true, tape: 1 }); dim(c, 0.3); if (after(S, t, 'T2', 2)) stamp(c, t, at(S, 'T2', 2), 200, 100, '前の住人も', 110); return { z: 1.04 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SS2 = { name: '振り返る', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { if (!after(S, t, 'S2', 1)) { room(c, t, { night: true, tape: 1, doorAjar: 3 }); actor(c, SOTA, 156, 150, t, 'flinch', { t0: 0.2 }); return { z: 1.06, fx: 240, fy: 96 }; } doorGap(c, t, 0); return { z: 1.06, fx: 114, fy: 76 }; } };
