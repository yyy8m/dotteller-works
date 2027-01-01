/* ================= 記録 #053 ヒンデンブルク号爆発事故: scenes ================= */
// No victim is drawn. The fire is shown on the airship from a distance; the dead are told in words over an empty, smoking field.
const DATE = (c, t, t0, y, sub = '', dur = 5) => yearFlash(c, t, t0, y, 216, 10, sub, dur);
const BNC = (o = {}) => (c, t) => closeFace(c, t, bainFace(Object.assign({ blink: blinkOf(t, 3.1) }, o)), { spk: 'bain' });
const burn = (S, t, id, k0 = 0, k1 = 2) => sg(t, at(S, id, k0), at(S, id, k1));

/* ---- GZ: cold open — 6 May 1937, Lakehurst; the airship bursts into flame from the tail; down in 32 seconds; all on film and radio ---- */
const GZ = {
  name: 'レイクハースト', ch: '1937年', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { field(c, t, { dusk: true, hangar: false, mast: false }); micStand(c, 110, 160); person(c, RADIO, 136, 160, { flip: true }); newsCam(c, 220, 160); person(c, CAM, 246, 160, { flip: true }); plate(c, 40, 44, '写真と映像', '#f8e8b0'); if (after(S, t, 'C3', 2)) plate(c, 40, 68, 'ラジオの中継', '#f8c8a0'); return { z: 1.03 + 0.03 * sg(t, S.t3, S.dur), fx: 170, fy: 120 }; }
    if (t > S.t2) { const k = sg(t, S.t2, S.t3); field(c, t, { dusk: true }); airship(c, t, 190, lerp(92, 130, k * k), 0.9, { fire: 0.4 + k * 0.7, tilt: 0.12 + k * 0.2 }); smoke(c, t, 170, 96, 8, 0.5); counterBig(c, t, at(S, 'C2', 2), 40, 44, 32, '秒', '#f8e060', 1.4); return { z: 1.03, fx: 170, fy: 110 }; }
    if (t > S.t1) { field(c, t, { dusk: true }); airship(c, t, 190, 92, 0.9, { fire: 0.25 * sg(t, at(S, 'C1', 2), S.t2) + 0.02, tilt: 0.05 }); if (after(S, t, 'C1', 1)) plate(c, 40, 44, '巨大な飛行船が', '#f8e8b0'); if (after(S, t, 'C1', 3)) plate(c, 40, 68, '突然、炎に', '#f8c8a0'); return { z: 1.04, fx: 170, fy: 100 }; }
    field(c, t, { dusk: true }); airship(c, t, lerp(120, 190, sg(t, 0, S.t1)), 92, 0.9, { lit: true }); DATE(c, t, 0.3, '1937', '5月6日', 4); if (after(S, t, 'C0', 2)) plate(c, 40, 116, 'レイクハースト海軍飛行場', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, 0, S.t1), fx: 170, fy: 110 };
  }
};

/* ---- GA: the age of the rigid airship — LZ1 (1900), the Zeppelin company (1909), how the frame works ---- */
const GA = {
  name: '硬式飛行船', ch: '飛行船の時代', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4']);
    if (b === 'L4') { skyOnly(c, t, {}); airship(c, t, 160 + Math.sin(t * 0.5) * 6, 96, 1.2, {}); plate(c, 40, 44, '速く飛べる、滑走もいらない', '#f8e8b0'); if (after(S, t, 'L4', 3)) plate(c, 40, 68, '大きく造るほど、たくさん積める', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L3') { bgF(c, '#0c1828', t); airship(c, t, 160, 104, 1.3, { frame: true }); for (let i = 0; i < 9; i++) E(c, 44 + i * 26, 104, 10, 16, 'rgba(200,220,240,0.35)'); plate(c, 40, 44, 'アルミニウム合金の骨組み', '#f8e8b0'); if (after(S, t, 'L3', 3)) plate(c, 40, 68, '中に、水素ガスの袋', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L2') { skyOnly(c, t, {}); airship(c, t, lerp(120, 180, sg(t, at(S, 'L2', 0), lastSe(S))), 100, 0.55, {}); DATE(c, t, at(S, 'L2', 0), '1900', ''); plate(c, 40, 92, '硬式飛行船の第1号', '#f8e8b0'); if (after(S, t, 'L2', 2)) plate(c, 40, 116, 'ツェッペリン飛行船会社', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    skyOnly(c, t, { dusk: true }); airship(c, t, 180, 100, 0.8, {}); plate(c, 40, 44, '飛行船の時代', '#f8e8b0');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L1', 0), lastSe(S)), fx: 170, fy: 100 };
  }
};

/* ---- GB: the First World War (119 built); the Graf Zeppelin round the world (1928), at Kasumigaura ---- */
const GB = {
  name: '世界一周', ch: 'グラーフ・ツェッペリン', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L6', 0)) { field(c, t, { mast: false }); airship(c, t, 190, 80, 1.0, {}); crowd(c, t, 160, 5, 40, 52, { flip: false }); DATE(c, t, at(S, 'L6', 0), '1928', ''); if (after(S, t, 'L6', 1)) plate(c, 40, 92, '世界一周に、成功', '#f8e8b0'); if (after(S, t, 'L6', 3)) plate(c, 40, 116, '茨城県の、霞ヶ浦にも', '#f8c8a0'); return { z: 1.03, fx: 170, fy: 110 }; }
    skyOnly(c, t, { night: true }); airship(c, t, 180, 90, 0.9, { night: true }); for (let i = 0; i < 3; i++) { const a = -1.2 + i * 0.5 + Math.sin(t * 0.6 + i) * 0.2; c.save(); c.globalAlpha = 0.15; PF(c, [60 + i * 100, 240, 60 + i * 100 + Math.cos(a) * 300 - 10, 240 + Math.sin(a) * 300, 60 + i * 100 + Math.cos(a) * 300 + 10, 240 + Math.sin(a) * 300], '#f8f4d8'); c.restore(); } if (after(S, t, 'L5', 3)) { plane(c, lerp(300, 240, sg(t, at(S, 'L5', 3), lastSe(S))), 60, 1.2); }
    counterBig(c, t, at(S, 'L5', 0), 40, 44, 119, '隻', '#f8e060', 1.0); if (after(S, t, 'L5', 3)) plate(c, 40, 92, '戦闘機が現れると', '#f8c8a0');
    return { z: 1.03, fx: 170, fy: 100 };
  }
};

/* ---- GC: LZ129 Hindenburg — Rio (March 1937), the Atlantic weekly; 2.5 days vs 5–7 by ship; 10 round trips; only Germany flew passengers by airship ---- */
const GC = {
  name: 'ヒンデンブルク号', ch: '大西洋路線', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9', 'L10', 'L11']);
    if (b === 'L11') { skyOnly(c, t, {}); plane(c, 120 + Math.sin(t) * 4, 80, 2.2, '#8c8c94'); plane(c, 220, 110 + Math.sin(t * 1.3) * 3, 1.6, '#6c7c8c'); plate(c, 40, 44, '飛行船の旅客は、ドイツだけ', '#f8e8b0'); if (after(S, t, 'L11', 2)) plate(c, 40, 68, 'ほかの国は、飛行機や飛行艇', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L10') { field(c, t, {}); airship(c, t, 200, 84, 1.0, {}); counterBig(c, t, at(S, 'L10', 0), 40, 44, 10, '往復', '#f8e060', 0.8); return { z: 1.03, fx: 170, fy: 100 }; }
    if (b === 'L9') { if (after(S, t, 'L9', 4)) { sea(c, t, {}); ship(c, 90, 166, 0.8); airship(c, t, 220, 70, 0.8, {}); plate(c, 40, 44, '客船なら、5日から7日', '#f8e8b0'); if (after(S, t, 'L9', 6)) plate(c, 40, 68, 'アメリカン航空の飛行機へ', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; } atlas(c, t, { k: sg(t, at(S, 'L9', 0), at(S, 'L9', 3)) }); plate(c, 40, 44, '大西洋を、2日半', '#f8e060'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L8') { skyOnly(c, t, {}); airship(c, t, 170, 96, 1.2, {}); DATE(c, t, at(S, 'L8', 0), '1937', '3月'); if (after(S, t, 'L8', 1)) plate(c, 40, 92, 'リオデジャネイロ線', '#f8e8b0'); if (after(S, t, 'L8', 3)) plate(c, 40, 116, '大西洋路線、週1便', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    field(c, t, { hangar: false, mast: false }); hangar(c, 40, 140, 240, {}); airship(c, t, 160, 116, 1.1, {}); plate(c, 40, 44, 'LZ129', '#f8e060'); if (after(S, t, 'L7', 1)) plate(c, 40, 68, 'ヒンデンブルク号', '#f8e8b0');
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L7', 0), lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- GD: the last flight — leaves Frankfurt 3 May 1937 20:20; headwinds (8 h late); thunderstorms; 6 May 19:25, 12 h late, approaching Lakehurst; 97 aboard ---- */
const GD = {
  name: '最後の航海', ch: '5月6日', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15', 'L16']);
    if (b === 'L16') { field(c, t, { dusk: true }); airship(c, t, 200, 90, 1.0, { lit: true }); counterBig(c, t, at(S, 'L16', 1), 40, 44, 97, '人', '#f8e060', 1.0); return { z: 1.05, fx: 200, fy: 100 }; }
    if (b === 'L15') { field(c, t, { dusk: true }); airship(c, t, lerp(110, 200, sg(t, at(S, 'L15', 0), lastSe(S))), 90, 1.0, { lit: true }); crowd(c, t, 160, 4, 222, 26, { flip: false }); DATE(c, t, at(S, 'L15', 0), '19:25', '5月6日'); if (after(S, t, 'L15', 2)) plate(c, 40, 92, '予定より、12時間遅れ', '#f8e8b0'); if (after(S, t, 'L15', 3)) plate(c, 40, 116, 'レイクハーストに、着陸へ', '#f8c8a0'); return { z: 1.03, fx: 170, fy: 110 }; }
    if (b === 'L14') { field(c, t, { storm: true }); if (Math.sin(t * 3) > 0.96) dim(c, 0.5, '#f8f8ff'); plate(c, 40, 44, '雷雨', '#f8e8b0'); if (after(S, t, 'L14', 1)) plate(c, 40, 68, '着陸は、さらに遅れる', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L13') { sea(c, t, { dusk: true }); airship(c, t, 180 + Math.sin(t * 2) * 3, 80, 0.9, {}); for (let i = 0; i < 8; i++) { const x = (320 - (t * 120 + i * 50) % 360); L(c, x, 40 + i * 14, x + 20, 40 + i * 14, '#e8eef4'); } plate(c, 40, 44, '向かい風', '#f8e8b0'); if (after(S, t, 'L13', 1)) plate(c, 40, 68, '予定より、8時間遅れ', '#f8c8a0'); return { z: 1.03, fx: 170, fy: 100 }; }
    field(c, t, { night: true, mast: false }); airship(c, t, lerp(160, 220, sg(t, at(S, 'L12', 1), lastSe(S))), lerp(110, 80, sg(t, at(S, 'L12', 1), lastSe(S))), 1.0, { night: true, lit: true }); DATE(c, t, at(S, 'L12', 0), '20:20', '1937年5月3日'); if (after(S, t, 'L12', 2)) plate(c, 40, 116, 'フランクフルトを出発', '#f8e8b0');
    return { z: 1.03, fx: 180, fy: 110 };
  }
};

/* ---- GE: the disaster — a silence; fire from the tail; down in 32 s; 36 dead (told in words only); on film and radio; colourised later ---- */
const GE = {
  name: '32秒', ch: '炎上', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19', 'L20', 'L21', 'L22']);
    if (b === 'L22') { field(c, t, { dusk: true }); airship(c, t, 190, 96, 0.9, {}); c.save(); c.beginPath(); c.rect(0, 0, 160, H); c.clip(); c.filter = 'grayscale(1)'; field(c, t, { dusk: true }); airship(c, t, 190, 96, 0.9, {}); c.restore(); L(c, 160, 0, 160, 170, '#f8f0d0', 2); plate(c, 40, 44, '白黒の映像に、色を', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L21') { bgF(c, '#1c1c20', t); micStand(c, 90, 160); radioSet(c, 160, 150, 1.4); newsCam(c, 250, 160); plate(c, 40, 44, '写真、映像、ラジオ', '#f8e8b0'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, '今も、知ることができる', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L20') { field(c, t, { dusk: true }); smoke(c, t, 180, 150, 10, 0.55); dim(c, 0.35); plate(c, 40, 44, '36人が、亡くなった', '#f8c8c8'); if (after(S, t, 'L20', 4)) plate(c, 40, 68, '多くの乗客が、重いけが', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 120 }; }
    if (b === 'L19') { const k = burn(S, t, 'L19', 0, 2); field(c, t, { dusk: true }); airship(c, t, 190, lerp(92, 150, k * k), 0.95, { fire: 0.3 + k * 0.75, tilt: 0.1 + k * 0.25 }); smoke(c, t, 170, 96, 10, 0.5); counterBig(c, t, at(S, 'L19', 1), 40, 44, 32, '秒', '#f8e060', 1.6); if (after(S, t, 'L19', 3)) plate(c, 40, 92, '34秒、37秒とも', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 110 }; }
    if (b === 'L18') { field(c, t, { dusk: true }); airship(c, t, 190, 92, 0.95, { fire: 0.05 + 0.25 * burn(S, t, 'L18', 0, 2), tilt: 0.05 }); plate(c, 40, 44, '尾翼の近くから', '#f8e8b0'); if (after(S, t, 'L18', 1)) plate(c, 40, 68, '突然の、爆発', '#f8c8c8'); return { z: 1.06, fx: 150, fy: 100 }; }
    field(c, t, { dusk: true }); airship(c, t, 190, 92, 0.95, { lit: true }); crowd(c, t, 162, 4, 150, 30, { flip: false });
    return { z: 1.04 + 0.03 * sg(t, at(S, 'L17', 0), lastSe(S)), fx: 190, fy: 110 };
  }
};

/* ---- GF: the midpoint turn — why did it burn? Hydrogen; a leak at the stern; the company said nothing, but its own test blamed the skin; politics; the improved ship scrapped ---- */
const GF = {
  name: 'なぜ燃えたのか', ch: '原因', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24', 'L25', 'L26', 'L27', 'L28']);
    if (b === 'L28') { field(c, t, { hangar: false, mast: false }); hangar(c, 40, 140, 240, {}); const k = sg(t, at(S, 'L28', 2), at(S, 'L28', 4)); airship(c, t, 160, 116, 1.1, { frame: k > 0.5 }); plate(c, 40, 44, '保険金か、ナチスの圧力か', '#f8e8b0'); if (after(S, t, 'L28', 3)) plate(c, 40, 68, '新しい飛行船は、解体', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L27') { lab(c, t, {}); paintChip(c, 230, 116, 1.6); if (after(S, t, 'L27', 2)) sparks(c, t, 226, 110, 8); L(c, 200, 132, 180, 150, '#c8a050', 2); L(c, 262, 132, 282, 150, '#c8a050', 2); plate(c, 40, 92, '濡らした外皮に、電流', '#f8e8b0'); if (after(S, t, 'L27', 4)) plate(c, 40, 116, '原因は、外皮', '#f8c8a0'); return { z: 1.04, fx: 200, fy: 110 }; }
    if (b === 'L26') { bgF(c, '#1c1c20', t); R(c, 110, 40, 100, 120, '#3c2c20'); R(c, 118, 48, 84, 104, '#4c3828'); E(c, 196, 104, 3, 3, '#c8a050'); plate(c, 40, 44, 'ツェッペリン社は', '#f8e8b0'); if (after(S, t, 'L26', 2)) plate(c, 40, 68, '何も、公表しなかった', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L25') { skyOnly(c, t, { dusk: true }); airship(c, t, 170, 100, 1.2, { tilt: 0.12 }); for (let i = 0; i < 6; i++) { const p = (t * 0.6 + i / 6) % 1; c.save(); c.globalAlpha = 1 - p; E(c, 60 + p * 10, 110 - p * 30, 3 + p * 4, 3 + p * 4, '#c8e0f0'); c.restore(); } plate(c, 40, 44, '船尾が、下がっていた', '#f8e8b0'); if (after(S, t, 'L25', 3)) plate(c, 40, 68, '水素が、漏れていた？', '#f8c8a0'); return { z: 1.03, fx: 150, fy: 110 }; }
    if (b === 'L24') { bgF(c, '#10141c', t); balloon(c, 160, 100, '#e8a0a0', 'H2'); plate(c, 40, 44, '水素が、危険だった', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    field(c, t, { dusk: true }); smoke(c, t, 180, 150, 8, 0.5); dim(c, 0.4); plate(c, 40, 44, 'なぜ、燃えたのか', '#f8e8b0');
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L23', 0), lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- GG: 60 years later — Addison Bain (1997): the skin's iron-oxide/aluminium paint, the same stuff as thermite; static; the landing ropes; a discharge near the right tail fin; helium would not have saved the skin ---- */
const GG = {
  name: '外皮の塗料', ch: '1997年の説', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32', 'L33', 'L34', 'L35', 'L36']);
    if (b === 'L36') { bgF(c, '#1c1c24', t); R(c, 100, 50, 120, 90, '#2c2c34'); R(c, 106, 56, 108, 72, '#4c6c8c'); airship(c, t, 160, 92, 0.4, {}); R(c, 150, 140, 20, 10, '#2c2c34'); plate(c, 40, 44, '有力に、なりつつある', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 160 - 44, '1999年 イギリスの番組', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L35') { bgF(c, '#10141c', t); balloon(c, 110, 100, '#e8a0a0', 'H2'); balloon(c, 210, 100, '#a0c8e8', 'He'); plate(c, 40, 44, 'ヘリウムでも、外皮は燃える', '#f8e8b0'); if (after(S, t, 'L35', 3)) plate(c, 40, 68, 'ただ、爆発はしない', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L34') { field(c, t, { dusk: true, hangar: false }); airship(c, t, 170, 92, 1.1, {}); if (after(S, t, 'L34', 3)) sparks(c, t, 88, 96, 8); plate(c, 40, 44, '電気が、逃げきれず', '#f8e8b0'); if (after(S, t, 'L34', 3)) plate(c, 40, 68, '右の尾翼の付け根で、放電', '#f8c8a0'); return { z: 1.05, fx: 120, fy: 100 }; }
    if (b === 'L33') { field(c, t, { dusk: true, hangar: false }); airship(c, t, 170, 80, 1.1, {}); if (after(S, t, 'L33', 2)) { const k = sg(t, at(S, 'L33', 2), at(S, 'L33', 3)); L(c, 180, 100, 180, lerp(100, 160, k), '#c8b48c', 1); L(c, 150, 100, 150, lerp(100, 160, k), '#c8b48c', 1); } for (let i = 0; i < 5; i++) P(c, 80 + hash(i + Math.floor(t * 6)) * 180, 66 + hash(i + 3) * 28, '#c8e8ff'); plate(c, 40, 44, '静電気が、たまる', '#f8e8b0'); if (after(S, t, 'L33', 2)) plate(c, 40, 68, 'ロープが、下ろされた', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L32') { lab(c, t, {}); paintChip(c, 230, 116, 1.8); plate(c, 40, 92, '酸化鉄と、アルミニウム', '#f8e8b0'); if (after(S, t, 'L32', 2)) plate(c, 40, 116, 'テルミットと同じ成分', '#f8c8a0'); return { z: 1.04, fx: 200, fy: 110 }; }
    if (b === 'L31') { lab(c, t, {}); person(c, BAIN, 130, 160, { arm: 'hold' }); paintChip(c, 240, 118, 1.2); plate(c, 40, 44, '証言、映像、本物の外皮', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 120 }; }
    if (b === 'L30') { lab(c, t, {}); person(c, BAIN, 200, 160, {}); plate(c, 40, 92, 'NASA', '#f8e060'); if (after(S, t, 'L30', 2)) plate(c, 40, 116, 'アディソン・ベイン', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 120 }; }
    bgF(c, '#0c0c14', t); DATE(c, t, at(S, 'L29', 1), '1997', ''); plate(c, 40, 92, 'それから、60年', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- GH: conspiracy theories with no evidence ---- */
const GH = {
  name: '陰謀の説', ch: 'ほかの説', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    bgF(c, '#0c0c10', t); airship(c, t, 180, 100, 1.0, { night: true }); dim(c, 0.4);
    if (after(S, t, 'L38', 0)) { plate(c, 40, 44, '証拠は、まったくない', '#f8c8a0'); if (after(S, t, 'L38', 3)) plate(c, 40, 68, '社長による破壊工作の説も', '#f8e8b0'); }
    else { plate(c, 40, 44, '自爆テロだった？', '#f8e8b0'); if (after(S, t, 'L37', 1)) plate(c, 40, 68, '陰謀の説', '#f8c8a0'); }
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- GI: the end of the airship — trust lost; Graf Zeppelin to a museum; retired in 1939; scrapped on Göring's order (March 1940); US Navy helium ships lost in storms ---- */
const GI = {
  name: '飛行船の終わり', ch: '事故のあと', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L39', 'L40', 'L41', 'L42', 'L43', 'L44', 'L45']);
    if (b === 'L45') { field(c, t, { dusk: true, mast: true }); plate(c, 40, 44, '飛行船の時代は', '#f8e8b0'); if (after(S, t, 'L45', 1)) plate(c, 40, 68, '幕を、閉じた', '#f8c8a0'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L45', 0), S.dur), fx: 200, fy: 110 }; }
    if (b === 'L44') { skyOnly(c, t, { night: true }); for (let i = 0; i < 30; i++) { const x = (hash(i) * W + t * 60) % W, y = (hash(i + 7) * H + t * 240) % H; L(c, x, y, x - 3, y + 8, '#6c7488'); } airship(c, t, 170, 100 + Math.sin(t * 2) * 4, 1.0, { night: true, tilt: Math.sin(t) * 0.05 }); plate(c, 40, 44, 'アメリカ海軍は、ヘリウム', '#f8e8b0'); if (after(S, t, 'L44', 2)) plate(c, 40, 68, '荒天で、難破', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L43') { field(c, t, { hangar: false, mast: false }); hangar(c, 40, 140, 240, {}); airship(c, t, 160, 116, 1.1, { frame: true }); DATE(c, t, at(S, 'L43', 0), '1940', '3月'); if (after(S, t, 'L43', 1)) plate(c, 40, 116, after(S, t, 'L43', 3) ? '部品は、兵器に' : 'すべての飛行船を、壊す', after(S, t, 'L43', 3) ? '#f8c8a0' : '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L42') { field(c, t, { hangar: false, mast: false, dusk: true }); hangar(c, 40, 140, 240, { night: true }); DATE(c, t, at(S, 'L42', 0), '1939', '9月'); if (after(S, t, 'L42', 1)) plate(c, 40, 92, '第二次世界大戦', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 40, 116, '次々に、引退', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L41') { museum(c, t, {}); airship(c, t, 160, 90, 0.9, {}); crowd(c, t, 162, 3, 90, 70, { flip: false }); plate(c, 40, 44, 'グラーフ・ツェッペリン号', '#f8e8b0'); if (after(S, t, 'L41', 2)) plate(c, 40, 68, '博物館へ', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L40') { field(c, t, { mast: true }); plate(c, 40, 44, '水素の飛行船で、人を運ぶ', '#f8e8b0'); if (after(S, t, 'L40', 2)) plate(c, 40, 68, '認められなくなる', '#f8c8a0'); return { z: 1.03, fx: 200, fy: 110 }; }
    field(c, t, { dusk: true }); smoke(c, t, 180, 150, 6, 0.3); plate(c, 40, 44, '飛行船への、信頼', '#f8e8b0'); if (after(S, t, 'L39', 1)) plate(c, 40, 68, '失われた', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- GJ: a 1975 film; a record sleeve (1969); one of three great disasters of the 20th century (Titanic 1912, Challenger 1986) ---- */
const GJ = {
  name: '3つの大事故', ch: '語り継がれる', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L47', 0)) { bgF(c, '#0c1020', t); ship(c, 70, 100, 0.5); airship(c, t, 160, 88, 0.35, {}); c.save(); c.translate(252, 92); R(c, -3, -24, 6, 30, '#e8e8e8'); PF(c, [-3, -24, 0, -30, 3, -24], '#e8e8e8'); R(c, -8, -6, 4, 14, '#e8a040'); R(c, 4, -6, 4, 14, '#e8a040'); c.restore(); TX(c, '1912', 50, 112, '#f8e8b0', 16, null); TX(c, '1937', 142, 112, '#f8e8b0', 16, null); TX(c, '1986', 234, 112, '#f8e8b0', 16, null); plate(c, 40, 44, '20世紀の、3つの大事故', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 110 }; }
    theater(c, t, {}); c.save(); c.beginPath(); c.rect(50, 24, 220, 110); c.clip(); skyOnly(c, t, { dusk: true }); airship(c, t, 170, 80, 0.8, {}); c.restore(); if (after(S, t, 'L46', 3)) { R(c, 120, 60, 80, 80, '#2c2c34'); R(c, 124, 64, 72, 72, '#c8b48c'); airship(c, t, 160, 96, 0.3, { fire: 0.5 }); E(c, 160, 100, 6, 6, '#1c1c1c'); }
    DATE(c, t, at(S, 'L46', 0), '1975', ''); if (after(S, t, 'L46', 2)) plate(c, 40, 116, after(S, t, 'L46', 3) ? '1969年 レコードのジャケット' : '映画にも', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- GK: the closing — an ocean liner of the sky, gone 32 seconds short of landing ---- */
const GK = {
  name: '空の客船', ch: '結び', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L50', 0)) { field(c, t, { dusk: true }); dim(c, 0.3 * sg(t, at(S, 'L50', 0), S.dur)); return { z: 1.02 + 0.03 * sg(t, at(S, 'L50', 0), S.dur), fx: 200, fy: 110 }; }
    if (after(S, t, 'L49', 0)) { field(c, t, { dusk: true }); const k = sg(t, at(S, 'L49', 1), at(S, 'L49', 3)); c.save(); c.globalAlpha = 1 - k; airship(c, t, 200, 90, 1.0, { lit: true }); c.restore(); plate(c, 40, 44, '着陸まで、あと少し', '#f8e8b0'); if (after(S, t, 'L49', 2)) plate(c, 40, 68, '32秒の炎に、消えた', '#f8c8a0'); return { z: 1.03, fx: 180, fy: 110 }; }
    sea(c, t, { dusk: true }); airship(c, t, lerp(120, 200, sg(t, at(S, 'L48', 0), lastSe(S))), 80, 1.0, { lit: true }); plate(c, 40, 44, '大西洋を、2日半で', '#f8e8b0'); if (after(S, t, 'L48', 1)) plate(c, 40, 68, '空の客船', '#f8c8a0');
    return { z: 1.03, fx: 170, fy: 100 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '炎に包まれた飛行船', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { field(c, t, { dusk: true }); const k = sg(t, at(S, 'S1', 2), S.dur); airship(c, t, 190, 92, 0.95, { fire: after(S, t, 'S1', 3) ? 0.05 + 0.3 * k : 0, lit: true }); DATE(c, t, 0.2, '1937', ''); plate(c, 40, 92, '巨大な飛行船が', '#f8e8b0'); if (after(S, t, 'S1', 3)) plate(c, 40, 116, '突然、炎に', '#f8c8c8'); return { z: 1.03, fx: 170, fy: 110 }; } };
const SST = { name: '空の客船', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (ln(S, 'T3')) { bgF(c, '#10141c', t); balloon(c, 160, 100, '#e8a0a0', 'H2'); plate(c, 40, 44, '原因は、水素か', '#f8e8b0'); if (after(S, t, 'T3', 1)) plate(c, 40, 68, 'それとも', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
  atlas(c, t, { k: sg(t, 0, S.dur) }); plate(c, 40, 44, '大西洋を、2日半', '#f8e060'); return { z: 1.02, fx: 160, fy: 100 }; } };
const SS2 = { name: '新しい説', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { lab(c, t, {}); person(c, BAIN, 200, 160, {}); DATE(c, t, 0.2, '1997', ''); plate(c, 40, 92, '60年後', '#f8e8b0'); if (after(S, t, 'S2', 2)) plate(c, 40, 116, '原因は、', '#f8c8a0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
GK.ending = true;
withCuts(GG, [['L30', BNC({})]]);
[GZ, GA, GB, GC, GD, GE, GF, GG, GH, GI, GJ, GK, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
