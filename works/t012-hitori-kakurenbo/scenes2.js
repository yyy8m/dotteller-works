/* ================= 都市伝説 #012 ひとりかくれんぼ: scenes ================= */
const AC = (c, t, o = {}) => closeUp(c, t, ayaFace({ blink: blinkOf(t, 5), fear: o.fear }), { bg: o.bg || ['#2c2838', '#5c5470'], spk: 'aya' });
const RC = (c, t) => closeUp(c, t, rinaFace({ blink: blinkOf(t, 4) }), { bg: ['#3c2c1c', '#8c6c44'], spk: 'rina' });
const VC = (c, t) => closeUp(c, t, koeFace({}), { bg: ['#040306', '#1c1418'], spk: 'koe', talk: false, glow: '#3c2c1c' });
function cap(c, txt, y, col = '#f8e8b0') { plate(c, 40, y, txt, col); }

/* ---- HZ: cold open — 3 a.m., a dark room lit only by TV static; the doll in the tub; a young woman in the closet with a cup of salt water; "the seeker is the doll" (moves: the static, the water, the cup trembling) ---- */
const HZ = {
  name: '午前3時', ch: '噂', bgm: 'eerie',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t1b = at(S, 'C1', 3) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { const half = t < at(S, 'C2', 2) - 0.3; if (half) { bath(c, t, { doll: true }); cap(c, '鬼は、ぬいぐるみ', 48); } else { closetIn(c, t, { cupShake: true }); cap(c, '隠れるのは、自分', 48); } if (t > at(S, 'C2', 5) - 0.3) { dim(c, 0.4); stamp(c, t, at(S, 'C2', 5) - 0.2, 160, 80, 'ひとりかくれんぼ', 160, '#c81818'); } return { z: 1.04 + 0.04 * sg(t, S.t2, S.dur), fx: 160, fy: 92 }; }
    if (t > S.t1b) { closetIn(c, t, { cupShake: true }); if (t > at(S, 'C1', 5) - 0.3) cap(c, 'コップの塩水', 48); return { z: 1.05 + 0.04 * sg(t, S.t1b, S.t2), fx: 160, fy: 104 }; }
    if (t > S.t1) { bath(c, t, { doll: true }); if (t > at(S, 'C1', 1) - 0.3) cap(c, '赤い糸', 48, '#f8c8c8'); return { z: 1.06 + 0.06 * sg(t, S.t1, S.t1b), fx: 160, fy: 120 }; }
    room(c, t, { dark: true, tv: 'on', h: 3, m: 0 }); if (t > at(S, 'C0', 0) - 0.3) cap(c, '午前3時', 48);
    return { z: 1.02 + 0.06 * sg(t, 0, S.t1), fx: 250, fy: 104 };
  }
};

/* ---- HA: what it is — a doll as the seeker; 2007, a big message board (moves: the doll turning, the posts scrolling) ---- */
const HA = {
  name: 'ひとりかくれんぼとは', ch: '噂の中身', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x']);
    if (b === 'L1') { bgF(c, '#2c2434', t); glow(c, 160, 100, 90, 60, '#7c5c8c', 0.3); bear(c, 220, 132, 1.6, {}); if (t > at(S, 'L1', 1) - 0.3) cap(c, 'ぬいぐるみが、鬼', 48); if (t > at(S, 'L1', 3) - 0.3) cap(c, '降霊術の一つ？', 72, '#c8c8d8'); return { z: 1.04, fx: 160, fy: 96 }; }
    bbs(c, t); yearFlash(c, t, at(S, 'L1x', 0), '2007年', 216, 10); if (t > at(S, 'L1x', 3) - 0.3) cap(c, '体験談とともに', 124);
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L1x', 0), S.dur), fx: 160, fy: 86 };
  }
};

/* ---- HB: the rules — the doll filled with rice and a nail clipping, red thread; a name; the salt water; 3 a.m.; the tub; lights off, static; count to ten; scissors; "you're it next"; hide; to end: salt water, "I win" x3; never leave, two hours, burn the doll (moves: a new picture per rule) ---- */
const HB = {
  name: '決まり', ch: 'やり方', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L2x', 'L3', 'L3x', 'L4', 'L4x']);
    if (b === 'L2') { bgF(c, '#3c3028', t); R(c, 40, 120, 240, 40, '#6c5440'); bear(c, 190, 132, 1.5, { sew: t > at(S, 'L2', 5) - 0.3 }); if (t > at(S, 'L2', 3) - 0.3) { for (let i = 0; i < 9; i++) E(c, 250 + (i % 3) * 6, 122 + Math.floor(i / 3) * 3, 2.5, 1.5, '#f4f0e4'); cap(c, '米', 48); } if (t > at(S, 'L2', 4) - 0.3) cap(c, '自分の爪', 72); if (t > at(S, 'L2', 5) - 0.3) { cap(c, '赤い糸', 100, '#f8c8c8'); L(c, 196, 116, 230, 100, '#c81818', 1); } return { z: 1.05, fx: 150, fy: 104 }; }
    if (b === 'L2x') { bgF(c, '#2c2834', t); bear(c, 170, 132, 1.4, { sew: true }); if (t > at(S, 'L2x', 0) - 0.3) cap(c, '名前をつける', 48); if (t > at(S, 'L2x', 2) - 0.3) { saltCup(c, 250, 132, 2); cap(c, 'コップ一杯の塩水', 72); } return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L3') { if (t < at(S, 'L3', 2) - 0.3) { bigClock(c, t, 3, 0, '午前3時'); return { z: 1.04, fx: 160, fy: 92 }; } bath(c, t, { doll: t > at(S, 'L3', 5) - 0.1, ripple: at(S, 'L3', 5) }); if (t > at(S, 'L3', 3) - 0.3) cap(c, '最初の鬼は、自分', 48); if (t > at(S, 'L3', 4) - 0.3) cap(c, '3回', 72); return { z: 1.06, fx: 160, fy: 116 }; }
    if (b === 'L3x') { if (t < at(S, 'L3x', 5) - 0.3) { room(c, t, { dark: true, tv: 'on' }); if (t > at(S, 'L3x', 3) - 0.3) cap(c, '目を閉じて、10', 48); else cap(c, '明かりを消し、砂嵐', 48); return { z: 1.05, fx: 250, fy: 104 }; } bath(c, t, { doll: true }); scissors(c, lerp(40, 130, sg(t, at(S, 'L3x', 5), at(S, 'L3x', 6))), 70, 0.5, 1.6); if (t > at(S, 'L3x', 6) - 0.3) cap(c, '見つけた', 48, '#f8c8c8'); return { z: 1.06, fx: 160, fy: 104 }; }
    if (b === 'L4') { if (t < at(S, 'L4', 4) - 0.3) { closetIn(c, t, { slit: 0.6 }); cap(c, '次はお前が鬼', 48, '#f8c8c8'); if (t > at(S, 'L4', 2) - 0.3) cap(c, '3回', 72); return { z: 1.04, fx: 160, fy: 104 }; } bgF(c, '#1c2028', t); bear(c, 180, 140, 1.5, { wet: true, t }); const k = sg(t, at(S, 'L4', 6), at(S, 'L4', 7)); for (let i = 0; i < 12; i++) { const a = i * 0.5; E(c, lerp(250, 190, k) + Math.cos(a) * 10 * k, lerp(90, 110, k) + Math.sin(a) * 8 * k, 1.5, 1.5, '#a8c8e8'); } saltCup(c, 262, 110, 2); if (t > at(S, 'L4', 5) - 0.3) cap(c, '塩水を口に含む', 48); if (t > at(S, 'L4', 7) - 0.3) cap(c, '私の勝ち ×3', 72, '#f8c8c8'); return { z: 1.05, fx: 160, fy: 110 }; }
    bgF(c, '#1c1820', t); const rules = ['隠れ場所を出ない', '2時間以内に終わらせる', 'ぬいぐるみは燃やす']; const ts = [at(S, 'L4x', 1), at(S, 'L4x', 3), at(S, 'L4x', 5)]; R(c, 44, 34, 232, 100, '#ece4d0'); R(c, 44, 34, 232, 14, '#8c2c2c'); TX(c, '決まり', 54, 33, '#ffffff', 12, null); rules.forEach((r, i) => { if (t > ts[i] - 0.3) { TX(c, (i + 1) + '. ' + r, 54, 54 + i * 24, '#2c2420', 16, null); } }); if (t > at(S, 'L4x', 5) - 0.3) { candleFlame(c, 258, 128, t); }
    return { z: 1.03, fx: 160, fy: 84 };
  }
};
function candleFlame(c, x, y, t) { const f = Math.sin(t * 9) * 1; E(c, x, y - 6 + f, 4, 7, '#f8a838'); E(c, x, y - 4 + f, 2, 4, '#f8e8a8'); glow(c, x, y - 6, 24, 20, '#f8a838', 0.25); }

/* ---- HC: tonight's story — Aya, a first-year student, alone in a flat; her phone; Momo the bear; the old TV; her friend Rina laughs it off (moves: the phone glow, the TV, the chat) ---- */
const HC = {
  name: 'アヤ', ch: 'アヤ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L6x', 'A1']);
    if (b === 'L5') { room(c, t, { dark: true, tv: 'on', clock: false }); dim(c, 0.5); cap(c, '新しい話', 48); return { z: 1.03, fx: 160, fy: 92 }; }
    if (b === 'L6') { const nt = t > at(S, 'L6', 3) - 0.3; room(c, t, { day: !nt, dark: nt, h: 1, m: 40 }); person(c, AYA, 70, 136, { k: 'a', blink: blinkOf(t, 4) }); if (nt) { R(c, 84, 104, 6, 9, '#1c1c24'); R(c, 85, 105, 4, 7, '#d8e8ff'); glow(c, 86, 108, 30, 24, '#a8c0f0', 0.35); } if (t > at(S, 'L6', 0) - 0.3) cap(c, 'アヤ・大学1年生', 48); if (t > at(S, 'L6', 2) - 0.3 && !nt) cap(c, '一人暮らし', 72); if (t > at(S, 'L6', 5) - 0.3) cap(c, 'ひとりかくれんぼのやり方', 72, '#f8c8c8'); return { z: 1.04, fx: 120, fy: 100 }; }
    if (b === 'L6x') { if (t < at(S, 'L6x', 8) - 0.3) { room(c, t, { day: true, tv: t > at(S, 'L6x', 5) - 0.3 ? 'on' : null, h: 6, m: 0 }); bear(c, 106, 108, 1, {}); if (t > at(S, 'L6x', 3) - 0.3) cap(c, 'くまのぬいぐるみ・モモ', 38); if (t > at(S, 'L6x', 5) - 0.3) cap(c, '祖母の家の古いテレビ', 60); return { z: 1.06, fx: t > at(S, 'L6x', 5) - 0.3 ? 240 : 110, fy: 104 }; }
      phoneScr(c, t, { msgs: [['me', 'ひとりかくれんぼ'], ['me', 'って知ってる？'], ['you', 'やめときなよ笑']], n: t > at(S, 'L6x', 9) - 0.3 ? 3 : 2 }); return { z: 1.04, fx: 160, fy: 92 }; }
    return AC(c, t, {});
  }
};

/* ---- HD: getting ready — unpicking Momo, rice and nails, red thread; the cup in the closet; 2:59; "the first seeker is Aya" x3; into the tub; lights off; static (moves: the needle, the second hand, the sinking) ---- */
const HD = {
  name: '午前2時59分', ch: '準備', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L7x', 'A2', 'L8']);
    if (b === 'L7') { bgF(c, '#2c2420', t); R(c, 30, 116, 260, 44, '#6c5440'); glow(c, 160, 90, 120, 60, '#f8d8a8', 0.2); bear(c, 140, 150, 1.45, { back: true, sew: t > at(S, 'L7', 5) - 0.3 ? true : false }); if (t > at(S, 'L7', 2) - 0.3 && t < at(S, 'L7', 5)) for (let i = 0; i < 5; i++) E(c, 200 + i * 8, 130 - (i % 2) * 3, 5, 3, '#f4f0ec'); if (t > at(S, 'L7', 5) - 0.3) { const k = (t * 1.5) % 1; L(c, 140, 110 + k * 20, 170, 96, '#c81818', 1); R(c, 168, 94, 6, 1, '#c8c8d0'); } if (t > at(S, 'L7', 3) - 0.3) cap(c, '米と、切った爪', 38); if (t > at(S, 'L7', 6) - 0.3) { cap(c, '押し入れに、塩水', 60); saltCup(c, 250, 136, 2); } return { z: 1.06, fx: 150, fy: 110 }; }
    if (b === 'L7x') { bigClock(c, t, 2, 59, '午前2時59分'); return { z: 1.04 + 0.03 * sg(t, at(S, 'L7x', 0), S.dur), fx: 160, fy: 86 }; }
    if (b === 'A2') { bath(c, t, {}); bear(c, 236, 96, 1.4, { sew: true }); cap(c, '最初の鬼は、アヤ', 48, '#f8c8c8'); return { z: 1.06, fx: 160, fy: 80 }; }
    if (t < at(S, 'L8', 2) - 0.3) { const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 1) + 0.6); bath(c, t, { doll: k > 0.9, ripple: at(S, 'L8', 1) }); if (k < 0.9) bear(c, 160, lerp(82, 140, k), 1.4, { sew: true, blue: k > 0.6 }); return { z: 1.06, fx: 160, fy: 110 }; }
    room(c, t, { dark: true, tv: t > at(S, 'L8', 3) - 0.3 ? 'on' : null, h: 3, m: 0 }); if (t > at(S, 'L8', 4) - 0.3 && t < at(S, 'L8', 6)) { const n = Math.min(10, 1 + Math.floor(sg(t, at(S, 'L8', 4), at(S, 'L8', 6)) * 10)); cap(c, String(n), 48); } if (t > at(S, 'L8', 6) - 0.3) cap(c, 'ざらざら……', 48, '#c8c8d8');
    return { z: 1.04 + 0.04 * sg(t, at(S, 'L8', 2), S.dur), fx: 250, fy: 104 };
  }
};

/* ---- HE: "found you" — the scissors, Momo's black eyes in the water; the water shivers; "Momo is it next" x3; into the closet; the light through the gap; the futon smell; the cup trembling (moves: scissors, the water, the door shutting) ---- */
const HE = {
  name: '見つけた', ch: '見つけた', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'A3', 'L10', 'A4', 'L11', 'L11x']);
    if (b === 'L9') { if (t < at(S, 'L9', 2) - 0.3) { room(c, t, { dark: true, tv: 'on' }); const k = sg(t, at(S, 'L9', 0), at(S, 'L9', 1) + 1); person(c, AYA, lerp(90, 20, k), 156, { k: 'w', f: k > 0 && k < 1 ? Math.floor(t * 5) & 3 : -1, flip: true }); scissors(c, lerp(102, 32, k), 128, 1.3, 0.8); cap(c, '台所のはさみ', 48); return { z: 1.04, fx: 100, fy: 110 }; }
      bath(c, t, { doll: true }); if (t > at(S, 'L9', 3) - 0.3) { glow(c, 160, 128, 30, 14, '#c8e0f0', 0.3); } if (t > at(S, 'L9', 4) - 0.3) cap(c, '黒い目が、天井を', 48); return { z: 1.12 + 0.06 * sg(t, at(S, 'L9', 2), S.dur), fx: 160, fy: 124 }; }
    if (b === 'A3') return AC(c, t, { fear: true, bg: ['#141c28', '#3c4c64'] });
    if (b === 'L10') { bath(c, t, { doll: true, ripple: at(S, 'L10', 2) - 0.2 }); const k = sg(t, at(S, 'L10', 0), at(S, 'L10', 1)); scissors(c, 160 - 20 * (1 - k), 70 + 46 * k, 1.5, 1.6); if (t > at(S, 'L10', 2) - 0.3) cap(c, '水が、小さく揺れた', 48, '#c8c8d8'); return { z: 1.1, fx: 160, fy: 112 }; }
    if (b === 'A4') { bath(c, t, { doll: true }); dim(c, 0.3); cap(c, '次は、モモが鬼', 48, '#f8c8c8'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'L11') { if (t < at(S, 'L11', 2) - 0.3) { const k = sg(t, at(S, 'L11', 0), at(S, 'L11', 1) + 0.6); room(c, t, { dark: true, tv: 'on', gap: 1 - k }); if (k < 0.5) person(c, AYA, lerp(120, 180, k * 2), 150, { k: 'r', f: Math.floor(t * 6) & 3 }); return { z: 1.06, fx: 168, fy: 92 }; }
      closetIn(c, t, {}); cap(c, '戸の隙間から', 48); return { z: 1.04, fx: 200, fy: 96 }; }
    closetIn(c, t, { cupShake: t > at(S, 'L11x', 3) - 0.3 }); if (t > at(S, 'L11x', 1) - 0.3) cap(c, '布団の匂い', 48, '#c8c8d8'); if (t > at(S, 'L11x', 3) - 0.3) cap(c, '塩水が、かすかに', 72);
    return { z: 1.06 + 0.04 * sg(t, at(S, 'L11x', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- HF: the turning point — 5 min, 10 min, nothing; the static cuts out, only the light stays; a splash in the empty bathroom; wet steps coming in; the rule repeats (moves: the timer, the light change, the splash, the steps) ---- */
const HF = {
  name: '砂嵐が消えた', ch: '異変', bgm: 'dread',
  init(S) { S.tCut = at(S, 'L13', 1); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15', 'L15x']);
    if (b === 'L12') { closetIn(c, t, {}); const m = t > at(S, 'L12', 1) - 0.3 ? '10分' : t > at(S, 'L12', 0) - 0.3 ? '5分' : ''; if (m) cap(c, m, 48); if (t > at(S, 'L12', 5) - 0.3) cap(c, 'ただの作り話', 72, '#c8c8d8'); return { z: 1.04, fx: 170, fy: 104 }; }
    if (b === 'L13') { room(c, t, { dark: true, tv: t < S.tCut ? 'on' : 'silent' }); if (t > S.tCut - 0.3) cap(c, '音が、消えた', 48, '#f8c8c8'); return { z: 1.06 + 0.04 * sg(t, S.tCut, S.dur), fx: 260, fy: 104 }; }
    if (b === 'L14') { bath(c, t, { empty: true, ripple: at(S, 'L14', 1) - 0.1 }); if (t > at(S, 'L14', 1) - 0.3) cap(c, 'ちゃぷん', 48, '#c8e0f0'); if (t > at(S, 'L14', 3) - 0.3) cap(c, '誰もいないはずの', 72, '#c8c8d8'); return { z: 1.08, fx: 160, fy: 108 }; }
    if (b === 'L15') { R(c, 0, 0, W, H, '#0c0c14'); R(c, 0, 120, W, 70, '#18141c'); for (let i = 0; i < 6; i++) R(c, 0, 120 + i * 8, W, 1, '#100c14'); glow(c, 260, 110, 80, 40, '#a8c0e8', 0.2); const steps = [at(S, 'L15', 0), at(S, 'L15', 1), at(S, 'L15', 2), at(S, 'L15', 4), at(S, 'L15', 5), at(S, 'L15', 6)]; steps.forEach((ts, i) => { if (t > ts - 0.1) wetPrint(c, 40 + i * 44, 140 - (i % 2) * 6, 0.9, i % 2); }); if (t > at(S, 'L15', 0) - 0.3) cap(c, 'ひた。ひた。ひた。', 48, '#c8e0f0'); return { z: 1.05, fx: 160, fy: 120 }; }
    closetIn(c, t, { cupShake: true }); cap(c, '隠れ場所を出てはいけない', 48, '#f8c8c8');
    return { z: 1.08 + 0.04 * sg(t, at(S, 'L15x', 0), S.dur), fx: 160, fy: 112 };
  }
};
HF.bgmTrack = (S, tr) => { if (S.tCut < 1e8) tr.mute = [S.tCut - 0.2, S.tCut + 2.6]; };

/* ---- HG: something searches — the steps circle the room: under the bed, behind the desk, the curtain; then they stop at the closet; a shadow crosses the gap (moves: the prints circling, the light cut) ---- */
const HG = {
  name: '押し入れの前', ch: '足音', bgm: 'dread',
  init(S) { S.tStop = at(S, 'L16x', 3); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L16x', 'L16y']);
    if (b === 'L16') { room(c, t, { dark: true, tv: 'silent' }); const n = Math.floor(sg(t, at(S, 'L16', 0), at(S, 'L16', 7) + 1) * 14); for (let i = 0; i < n; i++) { const a = i / 14 * TAU; wetPrint(c, 160 + Math.cos(a) * 120, 148 + Math.sin(a) * 4, 0.8, i % 2); } const spots = [['ベッドの下', 5], ['机の陰', 6], ['カーテンの裏', 7]]; let sp = null; spots.forEach(([s, k]) => { if (t > at(S, 'L16', k) - 0.3) sp = s; }); if (sp) cap(c, sp, 48, '#c8c8d8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L16x') { if (t < at(S, 'L16x', 4) - 0.3) { room(c, t, { dark: true, tv: 'silent' }); for (let i = 0; i < 4; i++) { const ts = at(S, 'L16x', 1) + i * 0.4; if (t > ts) wetPrint(c, 96 + i * 16, 149 - i, 0.9, i % 2); } if (t > S.tStop - 0.3) cap(c, 'ぴたり', 48, '#f8c8c8'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L16x', 1), at(S, 'L16x', 4)), fx: 168, fy: 110 }; }
      closetIn(c, t, { block: sg(t, at(S, 'L16x', 5), at(S, 'L16x', 6) + 0.3), cupShake: true }); return { z: 1.1, fx: 200, fy: 100 }; }
    closetIn(c, t, { slit: 0.7 }); dim(c, 0.35);
    return { z: 1.04, fx: 160, fy: 104 };
  }
};
HG.bgmTrack = (S, tr) => { if (S.tStop < 1e8) tr.mute = [S.tStop - 0.4, S.tStop + 4.0]; };

/* ---- HH: the phone lights up — a message from Rina; 4:50; almost two hours; "I have to end it"; the door slides open (moves: the phone glow, the clock, the door) ---- */
const HH = {
  name: '午前4時50分', ch: '2時間', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'R1', 'L18', 'L18x']);
    if (b === 'L17') { closetIn(c, t, { phone: t > at(S, 'L17', 1) - 0.3 }); if (t > at(S, 'L17', 2) - 0.3) cap(c, 'リナから', 48); return { z: 1.08, fx: 170, fy: 108 }; }
    if (b === 'R1') { phoneScr(c, t, { time: '4:50', msgs: [['you', 'まだ起きてる？'], ['you', 'ひとりかくれんぼ、'], ['you', '2時間以内に終わらせてね']], n: 1 + Math.floor(sg(t, at(S, 'R1', 0), at(S, 'R1', 2) + 0.2) * 2.99) }); return { z: 1.04, fx: 160, fy: 92 }; }
    if (b === 'L18') { bigClock(c, t, 4, 50, '午前4時50分'); if (t > at(S, 'L18', 2) - 0.3) cap(c, 'もうすぐ2時間', 48, '#f8c8c8'); return { z: 1.04, fx: 160, fy: 86 }; }
    if (t < at(S, 'L18x', 3) - 0.3) { closetIn(c, t, { phone: true }); cap(c, '（終わらせなきゃ）', 48, '#c8c8d8'); return { z: 1.08, fx: 160, fy: 104 }; }
    const k = sg(t, at(S, 'L18x', 4), at(S, 'L18x', 5) + 0.8); room(c, t, { dark: true, tv: 'silent', gap: k * 0.6, h: 4, m: 51 }); cap(c, '塩水を口に含み', 48);
    return { z: 1.06, fx: 168, fy: 92 };
  }
};

/* ---- HI: no one there — wet marks from the bathroom to the closet, tiny steps; the tub is empty (moves: the trail drawn, the tub reveal) ---- */
const HI = {
  name: '濡れた跡', ch: '濡れた跡', bgm: 'dread',
  init(S) { S.tE = at(S, 'L20', 3); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L19x', 'L20']);
    if (b === 'L19' || b === 'L19x') { room(c, t, { dark: true, tv: 'silent', gap: 0.6, h: 4, m: 52 }); const n = Math.floor(sg(t, at(S, 'L19', 2), at(S, 'L19', 6) + 0.6) * 16); for (let i = 0; i < n; i++) wetPrint(c, 300 - i * 9, 150 - (i % 2) * 2, 0.9, i % 2); if (b === 'L19x') { c.save(); c.globalAlpha = 0.6; R(c, 0, 0, W, H, '#000'); c.restore(); for (let i = 0; i < 6; i++) wetPrint(c, 80 + i * 30, 120, 1, i % 2); for (let i = 0; i < 5; i++) { const x = 80 + i * 30 + 15; L(c, x - 13, 128, x + 13, 128, '#f8e8b0', 1); } cap(c, 'ひどく短い間隔', 48); if (t > at(S, 'L19x', 3) - 0.3) cap(c, '小さな、小さな足', 72, '#f8c8c8'); return { z: 1.1, fx: 160, fy: 112 }; } if (t > at(S, 'L19', 1) - 0.3) cap(c, '誰もいない', 48); if (t > at(S, 'L19', 5) - 0.3) cap(c, '風呂場から、押し入れの前まで', 72); return { z: 1.04, fx: 200, fy: 120 }; }
    bath(c, t, { empty: true }); if (t > S.tE - 0.3) cap(c, '空っぽ', 48, '#f8c8c8'); if (t > at(S, 'L20', 5) - 0.3) cap(c, 'モモが、いない', 72, '#f8c8c8');
    return { z: 1.04 + 0.08 * sg(t, at(S, 'L20', 1), S.dur), fx: 160, fy: 116 };
  }
};
HI.bgmTrack = (S, tr) => { if (S.tE < 1e8) tr.mute = [S.tE - 1.4, S.tE + 1.8]; };

/* ---- HJ: the turn — something sitting in front of the TV: the wet bear, its back to her; the salt water; "I win" x3; a newspaper bike, dawn (moves: the slow push-in on the back, the spray, the dawn light) ---- */
const HJ = {
  name: 'テレビの前', ch: '私の勝ち', bgm: 'dread',
  init(S) { S.tR = at(S, 'L21', 2); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'A5', 'L23']);
    if (b === 'L21') { room(c, t, { dark: true, tv: 'silent', gap: 0.6, h: 4, m: 55 }); if (t > S.tR - 0.3) bear(c, 266, 150, 1.2, { back: true, wet: true, t }); if (t > at(S, 'L21', 4) - 0.3) cap(c, '濡れた、くまのぬいぐるみ', 48, '#f8c8c8'); return { z: 1.04 + 0.1 * sg(t, S.tR, at(S, 'L21', 7) + 1.5), fx: 220, fy: 128 }; }
    if (b === 'L22') { room(c, t, { dark: true, tv: 'silent', gap: 0.6 }); bear(c, 266, 150, 1.2, { back: true, wet: true, t }); const k = sg(t, at(S, 'L22', 1), at(S, 'L22', 2) + 0.6); for (let i = 0; i < 14; i++) E(c, lerp(150, 262, k) + hash(i) * 14, lerp(110, 130, k) + hash(i * 3) * 14, 1.5, 1.5, '#c8e0f0'); person(c, AYA, 150, 156, { k: 'sp', arm: 'fwd' }); return { z: 1.12, fx: 220, fy: 120 }; }
    if (b === 'A5') { room(c, t, { dark: true, tv: 'silent', gap: 0.6 }); bear(c, 266, 150, 1.2, { back: true, wet: true, t }); person(c, AYA, 150, 156, { k: 'sp' }); cap(c, '私の勝ち', 48, '#f8e8b0'); return { z: 1.1, fx: 200, fy: 120 }; }
    room(c, t, { dark: true, dawn: true, tv: null, gap: 0.6, h: 5, m: 10 }); bear(c, 266, 150, 1.2, { back: true, wet: true, t }); const k = sg(t, at(S, 'L23', 1), at(S, 'L23', 2) + 1.4); R(c, lerp(-20, 80, k), 72, 10, 5, '#2c2c34'); glow(c, 40, 60, 70, 50, '#f8c8a0', 0.3 * sg(t, at(S, 'L23', 3), S.dur)); if (t > at(S, 'L23', 3) - 0.3) cap(c, '夜明け', 48);
    return { z: 1.04, fx: 120, fy: 92 };
  }
};
HJ.bgmTrack = (S, tr) => { if (S.tR < 1e8) tr.mute = [S.tR - 1.6, S.tR + 1.4]; };

/* ---- HK: the rule she broke — she cannot burn Momo; dried, boxed, put at the back of the closet; a month later, 3 a.m., static again; the box rustles; a tiny voice (moves: the box closing, the static, the box shaking) ---- */
const HK = {
  name: 'ひと月後', ch: 'ひと月後', bgm: 'eerie',
  init(S) { S.tV = at(S, 'V1', 0); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L24x', 'L25', 'L26', 'V1']);
    if (b === 'L24') { bgF(c, '#2c2420', t); bear(c, 160, 150, 1.45, { sew: true }); if (t > at(S, 'L24', 0) - 0.3 && t < at(S, 'L24', 4)) { cap(c, '最後に燃やすこと', 48); candleFlame(c, 240, 130, t); } if (t > at(S, 'L24', 5) - 0.3) cap(c, '子どものころから一緒', 48, '#c8c8d8'); return { z: 1.05, fx: 160, fy: 100 }; }
    if (b === 'L24x') { room(c, t, { day: true, gap: 1, h: 10, m: 0 }); const k = sg(t, at(S, 'L24x', 2), at(S, 'L24x', 3) + 0.6); box(c, lerp(110, 168, k), 138, t); if (k < 0.3) bear(c, 140, 110, 0.9, {}); return { z: 1.05, fx: 170, fy: 100 }; }
    if (b === 'L25') { const tv = t > at(S, 'L25', 3) - 0.3 ? 'on' : null; room(c, t, { dark: true, tv, h: 3, m: 0 }); if (t > at(S, 'L25', 1) - 0.3) cap(c, 'ひと月後', 48); if (t > at(S, 'L25', 7) - 0.3) cap(c, '午前3時', 72, '#f8c8c8'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L25', 4), S.dur), fx: 250, fy: 104 }; }
    if (b === 'L26') { closetIn(c, t, { slit: 0.3 }); c.save(); c.globalAlpha = 0.9; R(c, 0, 0, W, H, '#06050a'); c.restore(); box(c, 130, 136, t, { shake: t > at(S, 'L26', 1) - 0.3 && t < at(S, 'L26', 2) }); glow(c, 160, 116, 60, 30, '#a8c0e8', 0.12); if (t > at(S, 'L26', 1) - 0.3) cap(c, 'かさ……', 48, '#c8c8d8'); return { z: 1.1, fx: 160, fy: 114 }; }
    return VC(c, t);
  }
};
HK.bgmTrack = (S, tr) => { if (S.tV < 1e8) tr.mute = [S.tV - 1.6, S.tV + 2.4]; };

/* ---- HM: the end — no one saw Aya again; where the story may have come from; a curse on oneself; a summoning in the shape of a game; please don't try it; if your TV turns to static at night... (moves: the empty room, the dawn, the static at the end) ---- */
const HM = {
  name: '噂の終わり', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L28x', 'L29', 'L30', 'L31']);
    if (b === 'L27') { room(c, t, { day: true, clock: false, gap: 1 }); if (t > at(S, 'L27', 2) - 0.3) cap(c, 'その後のアヤを、見かけた人はいない', 48, '#c8c8d8'); return { z: 1.03, fx: 160, fy: 92 }; }
    if (b === 'L28') { bbs(c, t); if (t > at(S, 'L28', 0) - 0.3) cap(c, 'わざと流した話？', 100); if (t > at(S, 'L28', 4) - 0.3) cap(c, '関西・四国の遊び？', 122); return { z: 1.03, fx: 160, fy: 86 }; }
    if (b === 'L28x') { bgF(c, '#1c1820', t); bear(c, 236, 140, 1.6, { sew: true }); glow(c, 236, 110, 70, 50, '#5c2c3c', 0.35); if (t > at(S, 'L28x', 0) - 0.3) cap(c, 'こっくりさんより危ない？', 48); if (t > at(S, 'L28x', 2) - 0.3) cap(c, '自分自身を呪う遊び', 72, '#f8c8c8'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L29') { bgF(c, '#1c1820', t); bear(c, 190, 140, 1.5, { sew: true }); const items = [['名前', 0], ['体の一部', 1], ['刺す', 2]]; items.forEach(([s, k], i) => { if (t > at(S, 'L29', k) - 0.3) cap(c, s, 48 + i * 24, i === 2 ? '#f8c8c8' : '#f8e8b0'); }); if (t > at(S, 'L29', 5) - 0.3) stamp(c, t, at(S, 'L29', 5), 262, 64, '儀式', 70); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L30') { bgF(c, '#141418', t); R(c, 50, 40, 220, 90, '#ece4d0'); R(c, 50, 40, 220, 14, '#c81818'); TX(c, 'ご注意', 60, 39, '#ffffff', 12, null); TX(c, 'まねをしないでください', 62, 62, '#2c2420', 16, null); if (t > at(S, 'L30', 3) - 0.3) TX(c, '暗い中で刃物を持たない', 62, 86, '#2c2420', 16, null); if (t > at(S, 'L30', 4) - 0.3) TX(c, '夜中に火を使わない', 62, 108, '#2c2420', 16, null); return { z: 1.02, fx: 160, fy: 84 }; }
    room(c, t, { dark: true, tv: 'on', h: 3, m: 0 }); if (t > at(S, 'L31', 3) - 0.3 && t < at(S, 'L31', 6)) cap(c, 'あなたを探している合図？', 48, '#f8c8c8'); dim(c, sg(t, S.tEnd, S.dur) * 0.7);
    return { z: 1.02 + 0.08 * sg(t, at(S, 'L31', 0), S.dur), fx: 260, fy: 104 };
  }
};

/* ---- Short / TikTok only ---- */
const SS1 = { name: '押し入れ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (t < at(S, 'S1', 2) - 0.3) { bath(c, t, { doll: true }); cap(c, '次は、お前が鬼', 48, '#f8c8c8'); return { z: 1.08 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 120 }; } closetIn(c, t, { cupShake: true }); return { z: 1.06, fx: 170, fy: 104 }; } };
const SS2 = { name: '足音', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (t < at(S, 'S2', 2) - 0.3) { R(c, 0, 0, W, H, '#0c0c14'); R(c, 0, 120, W, 70, '#18141c'); for (let i = 0; i < 5; i++) if (t > i * 0.35) wetPrint(c, 60 + i * 40, 140 - (i % 2) * 6, 0.9, i % 2); return { z: 1.05, fx: 160, fy: 120 }; } closetIn(c, t, { block: sg(t, at(S, 'S2', 2), at(S, 'S2', 3)), cupShake: true }); return { z: 1.1, fx: 200, fy: 100 }; } };
const SST = { name: '消えた', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { bath(c, t, { empty: true }); if (t > at(S, 'T2', 1) - 0.3) cap(c, '消えている', 48, '#f8c8c8'); return { z: 1.06 + 0.06 * sg(t, 0, S.dur), fx: 160, fy: 116 }; } };
