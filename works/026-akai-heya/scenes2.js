/* ================= 文庫 #026 赤い部屋: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const TCU = CU(tFace, ['#1c0204', '#6c1014'], 'tshi', {}, { glow: '#f8a040' });
const TGR = CU(tFace, ['#1c0204', '#6c1014'], 'tshi', { grin: true }, { glow: '#f8a040', lines: '#c83c2c' });
const TLA = CU(tFace, ['#2c1410', '#a86c4c'], 'tshi', { laugh: true }, { lines: '#f8d888' });
const HNC = CU(hanaFace, ['#2c0c10', '#7c3c3c'], 'hana', { smile: true }, { glow: '#f8c0a0' });
const UNC = CU(untenFace, ['#04040c', '#2c2c3c'], 'untenshu', { fear: true });
const AMC = CU(ammaFace, ['#3c3c44', '#8c8c94'], 'amma', { smile: true });
const EKC = CU(ekichoFace, ['#0c0c14', '#3c3c4c'], 'ekichou', { fear: true }, { glow: '#f8e0a0' });
const lieP = (c, st, x, y, o = {}) => { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); person(c, st, 0, 0, o); c.restore(); };
const tStand = (c, t, x, y, o = {}) => person(c, TSHI, x, y, Object.assign({ f: -1 }, o));

/* ---- AZ: cold open — the windowless red room; "ninety-nine"; and the hundredth? ---- */
const AZ = {
  name: '赤い部屋', ch: 'プロローグ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2', 'C3']);
    if (b === 'C0') { const k = sg(t, 0, at(S, 'C1', 0)); redRoom(c, t); heartbeat(c, t, 0.6); plate(c, 40, 46, aft(S, t, 'C0', 2) ? '三本のろうそく' : '窓も、ドアもない部屋', '#f8c8c8'); return { z: 1.12 - 0.08 * k, fx: 160, fy: 110 }; }
    if (b === 'C1') { TCU(c, t); stamp(c, t, at(S, 'C1', 2), 238, 66, '九十九人', 108); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'C2') { redRoom(c, t); tStand(c, t, 160, 128, { s: 1.1 }); plate(c, 40, 46, aft(S, t, 'C2', 3) ? '法律にも、ふれていない' : '少しも悔いていない', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 100 }; }
    drapes(c, t); heartbeat(c, t); candelabra(c, 160, 150, t); c.save(); c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 3); TX(c, '100', 128, 56, '#f8e8b0', 32, null); c.restore(); stamp(c, t, at(S, 'C3', 1), 160, 104, '百人目は？', 130);
    return { z: 1.04 + 0.05 * pk(S, t, 'C3'), fx: 160, fy: 96 };
  }
};

/* ---- AA: the story in "Shinseinen", 1925 ---- */
const AA = {
  name: '新青年', ch: '大正十四年の短編', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    R(c, 0, 0, W, H, '#1c1410'); glow(c, 160, 96, 130, 90, '#f8d888', 0.16); const k = eOut(sg(t, at(S, 'L1', 0), at(S, 'L1', 0) + 0.8));
    c.save(); c.translate(64, 16 + (1 - k) * 30); R(c, 110, 24, 100, 126, '#c83c2c'); R(c, 114, 28, 92, 118, '#e8d8b8'); R(c, 114, 28, 92, 24, '#c83c2c'); TX(c, '新青年', 134, 32, '#f8f0e0', 16, null);
    R(c, 128, 60, 64, 64, '#5c0c10'); for (let x = 128; x < 192; x += 4) R(c, x, 60, 2, 64, '#7c1418'); candle(c, 160, 116, t, 12); c.restore();
    plate(c, 40, 46, aft(S, t, 'L1', 6) ? '奇妙な身の上話' : '一九二五年', '#f8e8b0');
    return { z: 1.03 + 0.04 * pk(S, t, 'L1'), fx: 160, fy: 90 };
  }
};

/* ---- AB: seven bored men; the drapes; the shadows crawl like insects; inside a giant heart; T begins ---- */
const AB = {
  name: '七人の男', ch: '退屈しきった七人', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3', 'L4', 'L5']);
    if (b === 'L2') { R(c, 0, 0, W, H, '#0c0c14'); for (let i = 0; i < 3; i++) { lampGlow(c, 60 + i * 100, 120, t, 50); } R(c, 0, 0, W, 70, '#3c060a'); for (let x = 0; x < W; x += 4) R(c, x, 0, 2, 70, '#5c0c10'); R(c, 0, 70, W, 4, '#1c0204'); 
      for (let i = 0; i < 5; i++) person(c, [SHOSEI, TOMO, UNTEN, SHOSEI, TOMO][i], 40 + i * 60, 160, { f: walk(t + i), s: 0.9, flip: i % 2 === 1 }); plate(c, 40, 92, aft(S, t, 'L2', 3) ? '異常な刺激を求めて' : 'レストランの二階', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L3') { drapes(c, t); shadowsOn(c, t, 7, 0.55); candelabra(c, 160, 160, t); plate(c, 40, 46, '影が、虫のように', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L4') { redRoom(c, t); heartbeat(c, t, 1.4); const hb = Math.max(0, Math.sin(t * 5.5)) ** 8; c.save(); c.globalAlpha = 0.5 * hb; c.strokeStyle = '#f84848'; c.lineWidth = 2; c.strokeRect(10 + 6 * hb, 10 + 6 * hb, W - 20 - 12 * hb, 150 - 12 * hb); c.restore(); plate(c, 40, 46, '大きな心臓の中', '#f8c8c8'); return { z: 1.04 + 0.01 * hb, fx: 160, fy: 100 }; }
    redRoom(c, t); tStand(c, t, 160, 128, { s: 1.1 }); plate(c, 40, 46, '新入会員　T氏', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 };
  }
};

/* ---- AC: "this world bores me"; every pleasure crossed out in his head; "murder" ---- */
const AC = withCuts({
  name: '退屈', ch: '退屈で、しかたがない', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'T2', 'L7']);
    if (b === 'L6') { R(c, 0, 0, W, H, '#1c0c0c'); const items = ['芝居', '酒', '旅', '賭け事', '活動写真']; for (let i = 0; i < items.length; i++) { const x = 30 + (i % 3) * 96, y = 72 + Math.floor(i / 3) * 36; R(c, x, y, 84, 30, '#e8d8b8'); TX(c, items[i], x + 8, y + 7, '#3c2c1c', 16, null); if (t > at(S, 'L6', 1) + i * 0.4) { L(c, x + 2, y + 2, x + 82, y + 28, '#c81818', 3); L(c, x + 82, y + 2, x + 2, y + 28, '#c81818', 3); } } if (aft(S, t, 'L6', 3)) plate(c, 40, 46, 'なあに、大したことはない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'T2') { TGR(c, t); if (aft(S, t, 'T2', 3)) stamp(c, t, at(S, 'T2', 3), 262, 118, '人殺し', 96); return { z: 1.04, fx: 160, fy: 100 }; }
    redRoom(c, t, { seat: [[60, 108, 1.0], [104, 100, 0.9], [216, 100, 0.9], [260, 108, 1.0]] }); tStand(c, t, 160, 128, { s: 1.1 }); plate(c, 40, 46, '七人は、動かない', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 };
  }
}, [['T1', TCU]]);

/* ---- AD: 1 a.m., the corner; the driver; the old man in the road; "to the left, the red lamp" ---- */
const AD = withCuts({
  name: '赤い軒燈', ch: '三年前の夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'T3']);
    nightCorner(c, t);
    if (b === 'L8') { const k = sg(t, at(S, 'L8', 2), at(S, 'L8', 4)); tStand(c, t, lerp(40, 130, k), 160, { f: walk(t) }); person(c, UNTEN, lerp(300, 170, sg(t, at(S, 'L8', 3), at(S, 'L8', 4))), 160, { f: walk(t + 1), flip: true }); if (aft(S, t, 'L8', 4)) stamp(c, t, at(S, 'L8', 4), 150, 96, 'ドン', 60); plate(c, 40, 46, '夜中の一時', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 110 }; }
    car1920(c, 262, 138, 1, { lamp: true, flip: true }); lieDown(c, ROJIN, 214, 144, { blink: 2 }); if (b === 'L9') { person(c, UNTEN, 150, 160, { flip: true }); tStand(c, t, 110, 160); plate(c, 40, 46, '自動車の運転手', '#f8e8b0'); return { z: 1.04, fx: 190, fy: 120 }; }
    tStand(c, t, 110, 160, { arm: 'point', flip: true }); person(c, UNTEN, 150, 160, { flip: true }); signLamp(c, 22, 92, t, '#e83020'); L(c, 90, 112, 40, 112, '#f8c8c8', 2); PF(c, [40, 108, 32, 112, 40, 116], '#f8c8c8'); plate(c, 40, 46, '左へ、赤い軒燈の家', '#f8c8c8'); return { z: 1.04, fx: 120, fy: 110 };
  }
}, [['UN1', UNC]]);

/* ---- AE: next morning — M (far, a quack) vs K (near, a surgeon); the old man died at M ---- */
const AE = withCuts({
  name: 'M医院とK病院', ch: '左か、右か', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11']);
    if (b === 'L10') { if (!aft(S, t, 'L10', 2)) { R(c, 0, 0, W, H, '#1c140c'); R(c, 60, 120, 200, 30, '#e8e0cc'); R(c, 60, 116, 60, 10, '#f0ece0'); E(c, 92, 112, 10, 8, '#e4d4c4'); E(c, 92, 107, 10, 4, '#0c0c10'); R(c, 0, 0, W, 60, '#c8b898'); for (let x = 0; x < W; x += 30) R(c, x, 0, 2, 60, '#a89878'); glow(c, 260, 30, 60, 40, '#f8f0d0', 0.3); plate(c, 40, 72, '次の朝', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
      townMap(c, t, { left: sg(t, at(S, 'L10', 2), at(S, 'L10', 3)) }); stamp(c, t, at(S, 'L10', 4), 248, 64, 'はっ', 64); return { z: 1.02, fx: 160, fy: 100 }; }
    townMap(c, t, { left: 1, right: sg(t, at(S, 'L11', 1), at(S, 'L11', 2)) }); if (aft(S, t, 'L11', 0)) TX(c, 'やぶ医者', 54, 100, '#c81818', 12, null); if (aft(S, t, 'L11', 3)) { dim(c, 0.55); signLamp(c, 22, 114, t, '#5c1c1c'); plate(c, 40, 46, '老人は、M医院で亡くなった', '#d8d8e0'); } return { z: 1.03, fx: 160, fy: 100 };
  }
}, [['T4', TCU]]);

/* ---- AF: who killed him? three cards; "it is entirely a matter of the heart" ---- */
const AF = {
  name: '心の中の問題', ch: 'だれが殺したのか', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['T5', 'L12', 'T6']);
    R(c, 0, 0, W, H, '#140408'); glow(c, 160, 90, 140, 80, '#c83c2c', 0.15);
    const card = (x, face, name, note, on) => { R(c, x - 40, 68, 80, 60, '#e8d8b8'); R(c, x - 36, 71, 72, 28, '#3c2c2c'); blit(c, face, x, 86, 24, 24, { s: 0.62 }); TX(c, name, x - 30, 101, '#2c1c1c', 12, null); if (on) TX(c, note, x - 30, 113, '#c81818', 12, null); };
    card(70, untenFace({}), '運転手', 'けがをさせた', aft(S, t, 'T5', 2)); card(160, taishoFace('mdF', { sk: '#e8c8a8', sk2: '#c8a888', cloth: '#f0ece4', collar: 'tie', tie: '#3c3c44', hair: 'part', brow: 'worry', eye: 'small', glasses: true }), 'M医師', '腕が悪かった', aft(S, t, 'T5', 3)); card(250, tFace({ grin: aft(S, t, 'T5', 4) }), '私', '道を教えた', aft(S, t, 'T5', 4));
    if (aft(S, t, 'T5', 5)) { c.save(); c.strokeStyle = '#f83030'; c.lineWidth = 3; c.strokeRect(206, 64, 88, 68); c.restore(); }
    if (b === 'L12') { stamp(c, t, at(S, 'L12', 2), 160, 50, '法律は、疑えない', 170, '#3c3c8c'); }
    if (b === 'T6') { plate(c, 100, 44, '心の中の問題', '#f8c8c8'); }
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- AG: the discovery; "look out, grandma!" — a kind word that kills; the vow of a hundred ---- */
const AG = withCuts({
  name: '危ないッ', ch: '親切なひとこと', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15']);
    if (b === 'L13') { TGR(c, t); plate(c, 40, 46, aft(S, t, 'L13', 2) ? '名探偵にも見破れない' : '法律にふれない人殺し', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L14') { R(c, 0, 0, W, 110, '#b8c0c4'); for (let i = 0; i < 5; i++) R(c, i * 70, 50, 60, 60, '#8c8478'); R(c, 0, 110, W, H - 110, '#9c948c'); for (const y of [140, 152]) R(c, 0, y, W, 3, '#5c5c64'); for (let x = 0; x < W; x += 14) R(c, x, 138, 6, 18, '#6c5c4c');
      const tk = sg(t, at(S, 'L14', 0), lastSe(S)); R(c, lerp(340, 220, tk), 112, 90, 40, '#c8a048'); R(c, lerp(340, 220, tk) + 6, 118, 70, 12, '#5c6c7c'); glow(c, lerp(340, 220, tk), 132, 30, 16, '#f8e8a0', 0.4);
      robe(c, OBAA, 150, 152, { f: aft(S, t, 'L14', 1) ? -1 : walk(t), arm: aft(S, t, 'L14', 1) ? 'up' : null }); if (aft(S, t, 'L14', 1)) { L(c, 140, 116, 146, 108, '#3c3c44', 2); L(c, 162, 116, 156, 108, '#3c3c44', 2); }
      tStand(c, t, 50, 152); if (aft(S, t, 'L14', 0)) stamp(c, t, at(S, 'L14', 0), 74, 60, '危ないッ', 96); if (aft(S, t, 'L14', 3)) plate(c, 150, 46, '親切が、凶器になる', '#f8c8c8'); return { z: 1.03, fx: 150, fy: 110 }; }
    drapes(c, t); shadowsOn(c, t, 7, 0.35); tStand(c, t, 290, 166, { s: 0.9 }); for (let i = 0; i < 100; i++) { const on = i === 0, wv = Math.max(0, Math.sin(t * 2.4 - i * 0.12)); R(c, 40 + (i % 20) * 12, 64 + Math.floor(i / 20) * 14, 8, 10, on ? '#f8e8b0' : DA('#f8e8b0', 0.1 + 0.25 * wv * wv)); } plate(c, 40, 46, '百人まで、やめない', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 };
  }
}, [['T7', (c, t, S) => { R(c, 0, 0, W, H, '#1c0c0c'); TX(c, '危ないッ', 92, 70, '#f8e8b0', 32, null); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L(c, 160 + Math.cos(a) * 80, 84 + Math.sin(a) * 50, 160 + Math.cos(a) * 140, 84 + Math.sin(a) * 90, '#c83c2c', 2); } return { z: 1.04, fx: 160, fy: 90 }; }]]);

/* ---- AH: the stubborn masseur; "to the left!" — he steps right, into the pit ---- */
const AH = withCuts({
  name: '左へ寄った', ch: '強情なあんま', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'T8', 'L18', 'T9']);
    if (b === 'L16') { R(c, 0, 0, W, H, '#2c241c'); for (let i = 0; i < 3; i++) { const x = 60 + i * 100; R(c, x - 30, 70, 60, 30, '#f0e8d0'); TX(c, ['右へ', 'ちがう', '左だ'][i], x - 22, 77, '#3c2c1c', 16, null); } robe(c, AMMA, 160, 156, { f: walk(t), arm: aft(S, t, 'L16', 2) ? 'up' : null }); plate(c, 40, 46, 'わざと、反対のことを', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    streetPit(c, t); const fall = b === 'L18' ? sg(t, at(S, 'L18', 0), at(S, 'L18', 1)) : 0;
    const ax = b === 'L17' ? lerp(40, 170, sg(t, at(S, 'L17', 1), at(S, 'L17', 3))) : 170 + 40 * fall;
    if (fall < 0.6) { robe(c, AMMA, ax, 150 + fall * 60, { f: b === 'L17' ? walk(t) : -1 }); L(c, ax + 6, 120 + fall * 60, ax + 22, 104 + fall * 60, '#8c6c3c', 2); }
    if (b === 'L17') { for (let i = 0; i < 3; i++) TX(c, '♪', ax + 14 + i * 8, 100 - ((t * 20 + i * 8) % 20), '#f8f0d8', 12, null); plate(c, 40, 46, '下水工事の、深い穴', '#f8e8b0'); }
    if (b === 'T8') { tStand(c, t, 60, 150, { arm: 'point' }); L(c, 150, 92, 110, 92, '#f8e8b0', 2); PF(c, [110, 88, 102, 92, 110, 96], '#f8e8b0'); TX(c, '左', 114, 68, '#f8e8b0', 16, null); }
    if (b === 'L18') { if (fall >= 0.6) { dim(c, sg(t, at(S, 'L18', 1), at(S, 'L18', 2)) * 0.7); } L(c, 190, 92, 230, 92, '#c83c2c', 2); PF(c, [230, 88, 238, 92, 230, 96], '#c83c2c'); TX(c, '右', 200, 68, '#c83c2c', 16, null); if (aft(S, t, 'L18', 2)) plate(c, 40, 46, '一週間ののち', '#d8d8e0'); }
    if (b === 'T9') { dim(c, 0.6); tStand(c, t, 120, 150, { s: 1.1 }); plate(c, 40, 46, 'だれが、疑うだろう', '#f8c8c8'); }
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['AN1', AMC]]);

/* ---- AI: the best friend; the cliff; "one, two, three"; the rock under the water; condolences ---- */
const AI = withCuts({
  name: '飛び込み', ch: '房州の海', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21', 'L22', 'L23']);
    if (b === 'L19') { seaCliff(c, t); for (let i = 0; i < 3; i++) R(c, 120 + i * 50, 92, 36, 20, '#6c5c48'); person(c, TSHI, 160, 112, { f: walk(t), s: 0.7 }); person(c, TOMO, 184, 112, { f: walk(t + 1), s: 0.7 }); plate(c, 40, 46, '房州の、さびしい漁師町', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    const lo = (b === 'L20' || b === 'L21') ? 26 : 0; seaCliff(c, t, { cut: b === 'L22' }); if (lo) { c.save(); c.translate(0, lo); seaCliff(c, t, { cut: b === 'L22' }); }
    if (b === 'L20') { person(c, TSHI, 60, 60, { s: 0.8, arm: 'up' }); person(c, TOMO, 30, 60, { s: 0.8 }); if (lo) c.restore(); plate(c, 120, 46, 'がけの上', '#f8e8b0'); return { z: 0.98, fx: 120, fy: 20 }; }
    if (b === 'L21') { const k = sg(t, at(S, 'L21', 0), at(S, 'L21', 1)); if (k < 1) { const x = lerp(70, 170, k), y = 50 + 70 * k * k - 40 * Math.sin(k * Math.PI); c.save(); c.translate(x, y); c.rotate(k * 2.6); R(c, -2, -10, 4, 20, '#e8c8a8'); c.restore(); } else { E(c, 230, 112, 6, 5, '#e8c8a8'); E(c, 230, 108, 5, 3, '#141418'); } person(c, TOMO, 30, 60, { s: 0.8 }); if (lo) c.restore(); return { z: 0.98, fx: 140, fy: 20 }; }
    if (b === 'L22') { const k = sg(t, at(S, 'L22', 0), at(S, 'L22', 1)); if (k < 1) { const x = lerp(70, 196, k), y = 50 + 120 * k; c.save(); c.translate(x, Math.min(y, 140)); c.rotate(k * 2.4); R(c, -2, -10, 4, 20, '#e8c8a8'); c.restore(); } for (let i = 0; i < 6; i++) { const u = fr(t * 0.7 + i / 6); c.save(); c.globalAlpha = 1 - u; E(c, 190 + (i % 3) * 6, 140 - u * 28, 2, 2, '#c8e0f0'); c.restore(); } E(c, 280, 112, 6, 5, '#e8c8a8'); if (lo) c.restore(); plate(c, 40, 46, aft(S, t, 'L22', 3) ? 'T氏だけが、知っていた' : '浮かんでこない', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 110 }; }
    R(c, 0, 0, W, H, '#2c2c34'); person(c, JUNSA, 200, 150, { flip: true }); tStand(c, t, 120, 150, { expr: 'sad' }); plate(c, 40, 46, 'お気の毒です', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 };
  }
}, [['T10', TGR], ['T11', (c, t, S) => { seaCliff(c, t); c.save(); c.translate(0, 26); seaCliff(c, t); person(c, TSHI, 60, 60, { s: 0.8, arm: 'up' }); c.restore(); const n = Math.min(3, 1 + Math.floor((t - at(S, 'T11', 0)) / 0.5)); TX(c, ['いち', 'にの', 'さん'].slice(0, n).join('、'), 104, 48, '#f8f0d8', 32, null); return { z: 0.98, fx: 120, fy: 20 }; }], ['T12', (c, t, S) => { seaCliff(c, t); c.save(); c.translate(0, 26); seaCliff(c, t); E(c, 230, 112, 6, 5, '#e8c8a8'); E(c, 230, 108, 5, 3, '#141418'); R(c, 236, 100, 2, 10, '#e8c8a8'); person(c, TOMO, 60, 60, { s: 0.8, arm: 'up' }); c.restore(); plate(c, 120, 46, 'おーい、飛び込んでみろ', '#f8e8b0'); return { z: 0.98, fx: 150, fy: 20 }; }]]);

/* ---- AJ: one stone on the Chuo line — the spa guest, the cliff, the rail, the run to the station, seventeen ---- */
const AJ = withCuts({
  name: '一つの石', ch: '石ころ一つ', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26', 'L27', 'T13', 'L28']);
    if (b === 'L24') { mountainRail(c, t); for (let i = 0; i < 5; i++) R(c, lerp(-200, 200, sg(t, at(S, 'L24', 0), lastSe(S))) + i * 34, 120, 30, 14, i ? '#3c3c44' : '#1c1c24'); plate(c, 40, 46, '中央線', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L25') { R(c, 0, 0, W, H, '#2c2420'); for (let i = 0; i < 8; i++) { const u = fr(t * 0.3 + i / 8); c.save(); c.globalAlpha = 0.3 * Math.sin(u * Math.PI); E(c, 80 + i * 22, 120 - u * 80, 10, 6, '#f0f0f0'); c.restore(); } E(c, 160, 140, 100, 20, '#5c7c8c'); E(c, 160, 138, 96, 17, '#7c9cac'); E(c, 160, 128, 10, 9, '#e4d4c4'); E(c, 160, 122, 10, 4, '#0c0c10'); plate(c, 40, 46, '湯治客のふり', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L26' || b === 'L27') { const k = b === 'L27' ? 1 : sg(t, at(S, 'L26', 2), at(S, 'L26', 3) + 0.8); mountainRail(c, t, { stone: Math.max(0.001, k) }); c.save(); c.translate(0, 24); mountainRail(c, t, { stone: Math.max(0.001, k) }); tStand(c, t, 70, 70, { s: 0.7, f: b === 'L27' ? walk(t) : -1, flip: b === 'L27' }); c.restore(); if (true) { if (b === 'L26' && aft(S, t, 'L26', 2)) plate(c, 150, 46, 'つまずいたふり', '#f8c8c8'); if (b === 'L27') plate(c, 150, 46, 'レールの上に', '#f8c8c8'); return { z: 0.98, fx: 160, fy: 40 }; } if (b === 'L26' && aft(S, t, 'L26', 2)) plate(c, 150, 46, 'つまずいたふり', '#f8c8c8'); if (b === 'L27') plate(c, 150, 46, 'レールの上に', '#f8c8c8'); return { z: 1.04, fx: 150, fy: 100 }; }
    if (b === 'T13') { R(c, 0, 0, W, H, '#2c2c24'); R(c, 0, 0, W, 34, '#1c1c14'); R(c, 200, 50, 90, 60, '#3c3c34'); E(c, 245, 70, 14, 14, '#f0ece0'); L(c, 245, 70, 245, 60, '#1c1c1c'); L(c, 245, 70, 252, 74, '#1c1c1c'); R(c, 40, 120, 240, 8, '#5c4430'); person(c, EKICHO, 230, 150, { flip: true }); tStand(c, t, 120, 150, { arm: 'up' }); plate(c, 40, 46, '駅長室', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    mountainRail(c, t, { night: true }); const hl = sg(t, at(S, 'L28', 0), at(S, 'L28', 1)); glow(c, lerp(130, 250, hl), 130, 30, 14, '#f8e8a0', 0.5); E(c, lerp(130, 250, hl), 132, 3, 3, '#f8f0d0'); if (aft(S, t, 'L28', 2)) { dim(c, 0.35); for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 8 + i); E(c, 120 + i * 20, 80, 3, 3, '#f83030'); c.restore(); } } plate(c, 40, 46, aft(S, t, 'L28', 2) ? '列車が、谷へ' : 'それが、ねらい', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 120 };
  }
}, [['EK1', EKC], ['T14', (c, t, S) => { TGR(c, t); counter(c, 222, 108, 17, '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }]]);

/* ---- AK: ninety-nine; bored even of that; "am I mad?"; no one answers ---- */
const AK = withCuts({
  name: '九十九人', ch: '私は、狂人なのでしょうか', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30']);
    if (b === 'L29') { drapes(c, t); for (let i = 0; i < 100; i++) R(c, 40 + (i % 20) * 12, 84 + Math.floor(i / 20) * 14, 8, 10, i < 99 ? '#f8e8b0' : DA('#f8e8b0', 0.2 + 0.3 * Math.abs(Math.sin(t * 3)))); counter(c, 116, 48, 99); return { z: 1.02 + 0.03 * pk(S, t, 'L29'), fx: 160, fy: 96 }; }
    redRoom(c, t, { seat: [[60, 104, 1.1], [110, 96, 1.0], [210, 96, 1.0], [260, 104, 1.1]] }); for (let i = 0; i < 3; i++) member(c, 110 + i * 50, 72, 0.9, null, t, { blink: false }); plate(c, 40, 46, 'だれも、答えない', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 90 };
  }
}, [['T15', CU(tFace, ['#1c0204', '#6c1014'], 'tshi', { pale: true }, { glow: '#f8a040', lines: '#8c1c1c' })]]);

/* ---- AL: the silver tray rises like a moon out of the drapes; Hana; "here I shoot"; a toy; Hana takes aim ---- */
const AL = withCuts({
  name: '銀の盆', ch: '満月のような銀の盆', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33', 'L34']);
    if (b === 'L31') { drapes(c, t); shadowsOn(c, t, 7, 0.3); silverTray(c, 160, 70, sg(t, at(S, 'L31', 1), at(S, 'L31', 3) + 1), t); plate(c, 40, 46, '満月のように', '#e8ecf0'); return { z: 1.04 + 0.04 * pk(S, t, 'L31'), fx: 160, fy: 80 }; }
    redRoom(c, t); robe(c, HANA, 220, 140, { arm: 'up' }); E(c, 226, 92, 16, 5, '#d8dce4'); for (let i = 0; i < 3; i++) R(c, 216 + i * 8, 84, 5, 8, '#f8f0d8');
    if (b === 'L32') { plate(c, 40, 46, '給仕の女、花ちゃん', '#f8e8b0'); return { z: 1.05, fx: 190, fy: 100 }; }
    tStand(c, t, 110, 140, { arm: 'point' }); pistol(c, 128, 96, 1.2);
    if (b === 'L33') { bang(c, 150, 96, t, at(S, 'L33', 3)); return { z: 1.05, fx: 160, fy: 100 }; }
    for (let i = 0; i < 6; i++) { const u = sg(t, at(S, 'L34', 0), at(S, 'L34', 0) + 0.8); P(c, 224 + Math.cos(i) * 20 * u, 84 + Math.sin(i * 2) * 10 * u + 30 * u * u, '#f8f0d8'); } stamp(c, t, at(S, 'L34', 0), 262, 108, 'キャッ', 70); plate(c, 40, 46, '割れたのは、コップだけ', '#f8e8b0'); return { z: 1.05, fx: 170, fy: 100 };
  }
}, [['T16', (c, t, S) => { TGR(c, t); pistol(c, 210, 140, 2.2); return { z: 1.04, fx: 160, fy: 100 }; }], ['T17', TLA], ['HA1', (c, t, S) => { HNC(c, t); if (aft(S, t, 'HA1', 2)) pistol(c, 210, 140, 2.2, true); return { z: 1.04, fx: 160, fy: 100 }; }], ['T18', TGR]]);

/* ---- AM: the second shot; T falls; red on the white shirt; "the hundredth was himself"; the sobbing ---- */
const AM = {
  name: '二発目', ch: '百人目', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L38', 'L39']);
    if (b === 'L35') { redRoom(c, t); const f = sg(t, at(S, 'L35', 2), at(S, 'L35', 3)); robe(c, HANA, 220, 140, { arm: 'point' }); pistol(c, 202, 100, 1.2, true); if (f < 1) { c.save(); c.translate(110, 140); c.rotate(-f * Math.PI / 2); person(c, TSHI, 0, 0, { f: -1 }); c.restore(); } else { lieP(c, TSHI, 140, 150, { blink: 2 }); if (aft(S, t, 'L35', 4)) { const k = sg(t, at(S, 'L35', 4), at(S, 'L35', 4) + 2); E(c, 112, 144, 4 + 6 * k, 2 + 2 * k, '#a81818'); } } bang(c, 190, 100, t, at(S, 'L35', 0)); return { z: 1.05, fx: 150, fy: 110 }; }
    if (b === 'L36') { R(c, 0, 0, W, H, '#0c0204'); glow(c, 160, 90, 100, 70, '#c81818', 0.25); pistol(c, 120, 90, 3.0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; E(c, 150 + Math.cos(a) * 10, 92 + Math.sin(a) * 10, 3, 3, i === 1 ? '#c8a048' : '#3c3c44'); } plate(c, 40, 46, '二発目は、本物', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L37' || b === 'L38') { R(c, 0, 0, W, H, '#140408'); for (let i = 0; i < 99; i++) R(c, 30 + (i % 20) * 9, 40 + Math.floor(i / 20) * 9, 6, 6, '#8c8478'); if (b === 'L37') TX(c, '他人', 60, 90, '#d8d8e0', 16, null); const k = sg(t, at(S, b, 1), at(S, b, 1) + 0.6); c.save(); c.globalAlpha = k; R(c, 230, 40, 40, 40, '#c81818'); blit(c, tFace({ pale: true }), 250, 60, 24, 24, { s: 0.8 }); TX(c, '百人目', 222, 90, '#f8c8c8', 16, null); c.restore();
      if (b === 'L38') { robe(c, HANA, 64, 156, { s: 0.75 }); TX(c, '罪にならない', 26, 98, '#f8e8b0', 12, null); for (let i = 0; i < 6; i++) member(c, 150 + i * 26, 136, 0.6, null, t, {}); TX(c, '証人 六人', 170, 104, '#f8e8b0', 12, null); } return { z: 1.02, fx: 160, fy: 96 }; }
    redRoom(c, t, { seat: [[60, 108, 1.0], [260, 108, 1.0]] }); lieP(c, TSHI, 140, 150, { blink: 2 }); E(c, 112, 144, 10, 4, '#a81818'); robe(c, HANA, 210, 150, { pose: 'kneel' }); for (let i = 0; i < 2; i++) R(c, 206 + i * 8, 112 + ((t * 10 + i * 4) % 10), 1, 2, '#a8c8e8'); plate(c, 40, 46, 'すすり泣き', '#d8d8e0'); return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- AN: "kukuku" — the dead man stands; Hana laughs; the bladder bullet of red ink; "all of it was made up" ---- */
const AN = withCuts({
  name: '種明かし', ch: '作りごと', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42']);
    redRoom(c, t, { seat: [[60, 108, 1.0], [260, 108, 1.0]] });
    if (b === 'L40') { lieP(c, TSHI, 140, 150, { blink: 2 }); E(c, 112, 144, 10, 4, '#a81818'); return { z: 1.08, fx: 120, fy: 130 }; }
    if (b === 'L41') { const k = sg(t, at(S, 'L41', 1), at(S, 'L41', 2) + 0.5); if (k < 1) { c.save(); c.translate(110, 150); c.rotate(-Math.PI / 2 * (1 - k)); person(c, TSHI, 0, 0, { f: -1 }); c.restore(); } else tStand(c, t, 120, 150); return { z: 1.05, fx: 130, fy: 110 }; }
    tStand(c, t, 120, 150); robe(c, HANA, 220, 150, { pose: 'bow' }); for (let i = 0; i < 4; i++) TX(c, i % 2 ? 'ハハ' : 'ホホ', 196 + i * 12, 70 - ((t * 16 + i * 9) % 30), '#f8e8b0', 12, null); plate(c, 40, 46, '笑いころげる', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 100 };
  }
}, [['T19', (c, t, S) => { R(c, 0, 0, W, H, '#2c0a0e'); glow(c, 160, 84, 140, 60, '#c83c2c', 0.3); for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha = 0.4 + i * 0.12; TX(c, 'ク', 90 + i * 30, 70 + Math.sin(t * 9 + i) * 4, '#f8e8b0', 32, null); c.restore(); } return { z: 1.03, fx: 160, fy: 90 }; }], ['T20', TLA],
  ['T21', (c, t, S) => { if (!aft(S, t, 'T21', 6)) { R(c, 0, 0, W, H, '#1c0c0c'); glow(c, 160, 90, 90, 60, '#f8d8c8', 0.3); E(c, 160, 90, 26, 12, '#e8d8c0'); E(c, 160, 90, 20, 8, '#f0e4d0'); E(c, 150, 90, 8, 5, '#c81818'); TX(c, '赤インキ', 132, 116, '#f8c8c8', 16, null); return { z: 1.05, fx: 160, fy: 90 }; } TLA(c, t); stamp(c, t, at(S, 'T21', 10), 240, 60, '作りごと', 110); return { z: 1.04, fx: 160, fy: 100 }; }], ['T22', TLA]]);

/* ---- AO: the electric light — the velvet, the carpet, the silver candlestick, all shabby; nothing left of the dream ---- */
const AO = {
  name: '電灯', ch: '夢も、まぼろしも', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const on = aft(S, t, 'L43', 0); redRoom(c, t, { lit: on });
    if (on) { const k = sg(t, at(S, 'L43', 0), at(S, 'L43', 0) + 0.3); c.save(); c.globalAlpha = 1 - k; R(c, 0, 0, W, H, '#ffffff'); c.restore(); E(c, 160, 14, 8, 6, '#f8f8e8'); R(c, 159, 0, 2, 10, '#3c3c3c'); glow(c, 160, 16, 80, 40, '#ffffff', 0.3); }
    if (aft(S, t, 'L43', 2)) { tStand(c, t, 120, 150); robe(c, HANA, 210, 150); }
    plate(c, 40, 46, aft(S, t, 'L44', 0) ? '夢も、まぼろしも' : 'みすぼらしい部屋', '#f8e8b0');
    return { z: 1.02 + 0.03 * pk(S, t, 'L44'), fx: 160, fy: 100 };
  }
};

/* ---- AP: about the story ---- */
const AP = {
  name: 'この物語について', ch: 'この物語について', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 2.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L45', 'L46']);
    if (b === 'L45') { R(c, 0, 0, W, H, '#1c1410'); glow(c, 160, 96, 130, 90, '#f8d888', 0.14); c.save(); c.translate(76, 14); R(c, 110, 30, 100, 120, '#c83c2c'); R(c, 114, 34, 92, 112, '#e8d8b8'); R(c, 114, 34, 92, 22, '#c83c2c'); TX(c, '新青年', 134, 38, '#f8f0e0', 16, null); TX(c, '赤い部屋', 128, 74, '#3c1c1c', 16, null); TX(c, '江戸川乱歩', 122, 100, '#3c2c1c', 16, null); c.restore(); plate(c, 40, 46, aft(S, t, 'L45', 2) ? '一九二五年の作品' : '一八九四年生まれ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    drapes(c, t); candelabra(c, 160, 150, t); plate(c, 40, 46, aft(S, t, 'L46', 2) ? '親切そうなひとこと' : 'すべて、作りごと', '#f8e8b0'); return { z: 1.03 + 0.03 * pk(S, t, 'L46'), fx: 160, fy: 96 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '赤い部屋', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { redRoom(c, t); heartbeat(c, t); tStand(c, t, 160, 128, { s: 1.1 }); return { z: 1.1, fx: 160, fy: 100 }; } };
const SST = { name: '法律', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { R(c, 0, 0, W, H, '#140408'); stamp(c, t, 0.3, 160, 80, '罪にならない', 130); return { z: 1.04, fx: 160, fy: 90 }; } };
const SS2 = { name: '百人目', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { redRoom(c, t); robe(c, HANA, 220, 140, { arm: 'point' }); pistol(c, 202, 100, 1.2, true); tStand(c, t, 110, 140); counter(c, 116, 48, 100, '#f8c8c8'); return { z: 1.06 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
