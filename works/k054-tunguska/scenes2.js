/* ================= 記録 #054 ツングースカ大爆発: scenes ================= */
/* TUZ: the cold open — the forest at dawn, a fireball, the flash, the trees flattened, no crater */
const TUZ = {
  name: 'シベリアの朝', ch: 'シベリアの朝', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2', 'C3']);
    if (b === 'C3') { taiga(c, t, { fall: 1, bare: true }); plate(c, 40, 44, '隕石の穴も', '#f8e8b0'); if (after(S, t, 'C3', 2)) plate(c, 40, 68, 'かけらも、ない', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'C3', 0), lastSe(S)), fx: 160, fy: 130 }; }
    if (b === 'C2') { const k = sg(t, at(S, 'C2', 0), at(S, 'C2', 0) + 2.5); taiga(c, t, { fall: k, dawn: true }); plate(c, 40, 44, 'およそ2,150平方キロメートル', '#f8e8b0'); if (after(S, t, 'C2', 2)) plate(c, 40, 68, '東京都ほどの、森', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'C1') { const t1 = at(S, 'C1', 0), k = sg(t, t1 - 0.3, t1 + 1.2); taiga(c, t, { dawn: true }); if (k < 1) fireball(c, t, k); else { glow(c, 150, 60, 160, 90, '#f8e8c0', 0.6 * (1 - sg(t, t1 + 1.2, t1 + 4))); flash(c, 1 - sg(t, t1 + 1.2, t1 + 1.9)); } return { z: 1.03, fx: 160, fy: 80 }; }
    taiga(c, t, { dawn: true }); yearCardX(c, t, at(S, 'C0', 0), '1908年', '6月30日'); plate(c, 40, 44, '中央シベリアの、森', '#f8e8b0');
    return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 110 };
  }
};
/* TUA: where — the map, the taiga */
const TUA = {
  name: 'タイガ', ch: '場所', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (after(S, t, 'L2', 0)) { taiga(c, t, {}); plate(c, 40, 44, 'タイガ', '#f8e8b0'); plate(c, 40, 68, '針葉樹の森の奥', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L2', 0), lastSe(S)), fx: 160, fy: 110 }; }
    sibMap(c, t, { marks: ['ツングースカ', 'クラスノヤルスク'], labels: after(S, t, 'L1', 2) }); plate(c, 40, 116, 'ポドカメンナヤ・ツングースカ川', '#f8e8b0');
    return { z: 1.02, fx: 196, fy: 90 };
  }
};
/* TUB: the blast — fire 30-50 km, windows 1,000 km away, the mushroom cloud, a quake at Irkutsk */
const TUB = {
  name: '爆発', ch: '爆発の力', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4']);
    if (b === 'L4') { if (!after(S, t, 'L4', 2)) { sibMap(c, t, { marks: ['ツングースカ'], ring: 30 + 20 * sg(t, at(S, 'L4', 0), at(S, 'L4', 2)), labels: false }); plate(c, 40, 116, '1,000キロ先の窓ガラスも', '#f8e8b0'); return { z: 1.02, fx: 196, fy: 90 }; }
      if (!after(S, t, 'L4', 4)) { taiga(c, t, { fall: 1, bare: true, glow: true }); mushroom(c, t, 160, 120, sg(t, at(S, 'L4', 2), at(S, 'L4', 4))); plate(c, 40, 44, 'キノコ雲', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 80 }; }
      sibMap(c, t, { marks: ['ツングースカ', 'イルクーツク'] }); plate(c, 40, 116, 'イルクーツクで、地震を観測', '#f8e8b0'); return { z: 1.02 + 0.004 * Math.sin(t * 40), fx: 200, fy: 100 }; }
    taiga(c, t, { fall: 1, burn: sg(t, at(S, 'L3', 0), at(S, 'L3', 2)) }); plate(c, 40, 44, '半径30〜50キロの森が', '#f8e8b0'); if (after(S, t, 'L3', 3)) plate(c, 40, 68, '炎に包まれる', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
/* TUC: the bright nights; London at midnight */
const TUC = {
  name: '明るい夜', ch: '明るい夜', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7']);
    if (b === 'L7') { london(c, t); person(c, LONDON[0], 140, 160, {}); newspaper(c, 150, 128); person(c, LONDON[1], 200, 160, { flip: true }); plate(c, 40, 44, '真夜中のロンドン', '#f8e8b0'); if (after(S, t, 'L7', 2)) plate(c, 40, 68, '明かりなしで、新聞が', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L6') { sibMap(c, t, { marks: ['ツングースカ', 'モスクワ', 'ロンドン'], labels: false }); c.save(); c.globalAlpha = 0.25 + 0.1 * Math.sin(t * 2); E(c, 130, 80, 120, 40, '#f8f0c8'); c.restore(); plate(c, 40, 116, 'アジアからヨーロッパまで', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    taiga(c, t, { night: true, fall: 1, bare: true }); plate(c, 40, 44, 'ふしぎなことは', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
/* TUD: the victims (hearsay), and 13 years of silence */
const TUD = {
  name: '調べられなかった', ch: '空白の13年', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10']);
    if (b === 'L10') { bgF(c, '#1c140c', t); [['日露戦争', 0], ['第一次世界大戦', 1], ['ロシア革命', 2]].forEach(([s, i]) => { if (after(S, t, 'L10', i + 1)) plate(c, 60, 44 + i * 24, s, i ? '#f8c8a8' : '#f8e8b0'); }); return { z: 1.02, fx: 160, fy: 90 }; }
    if (b === 'L9') { taiga(c, t, { fall: 1, bare: true, glow: true }); plate(c, 40, 44, '長いあいだ', '#f8e8b0'); plate(c, 40, 68, '調べられなかった', '#f8c8a8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L9', 0), lastSe(S)), fx: 160, fy: 120 }; }
    taiga(c, t, {}); PF(c, [226, 150, 262, 136, 272, 150], '#8c6c4c'); L(c, 230, 148, 252, 130, '#5c4c34', 2); person(c, TUNG[1], 200, 160, {}); plate(c, 40, 44, '公式の死者は、確かめられず', '#f8e8b0'); if (after(S, t, 'L8', 3)) plate(c, 40, 68, '死傷者の言い伝え', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
/* TUE: Kulik 1921; the witnesses; Suslov 1927 */
const TUE = {
  name: 'クーリック', ch: 'クーリックの調査', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13']);
    if (b === 'L13') { taiga(c, t, { fall: 1, bare: true }); person(c, SUSLOV, 140, 160, {}); person(c, TUNG[0], 190, 160, { flip: true }); yearCardX(c, t, at(S, 'L13', 0), '1927年'); plate(c, 40, 44, 'スースロフ', '#f8e8b0'); if (after(S, t, 'L13', 2)) plate(c, 40, 68, '森で、山火事', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L12') { taiga(c, t, { fall: 1, bare: true }); person(c, KULIK, 120, 160, {}); person(c, TUNG[1], 170, 160, { flip: true }); person(c, TUNG[0], 200, 160, { flip: true }); if (after(S, t, 'L12', 1)) fireball(c, t, Math.min(1, sg(t, at(S, 'L12', 1), at(S, 'L12', 3))), { x: 250, y: 40 }); plate(c, 40, 44, '落ちてくる火の玉', '#f8e8b0'); if (after(S, t, 'L12', 3)) plate(c, 40, 68, '音は、20数回', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (!after(S, t, 'L11', 3)) { closeFace(c, t, kulikFace({ blink: blinkOf(t, 5) })); plate(c, 40, 44, after(S, t, 'L11', 2) ? 'レオニード・クーリック' : '1921年　13年後', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    camp(c, t, {}); person(c, KULIK, 120, 160, {}); person(c, HELPER, 150, 160, {}); plate(c, 40, 44, 'ソ連科学アカデミーの調査団', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
/* TUF: 1927 the centre; 1928 the magnetic survey; 1929 draining; 1939 the bog */
const TUF = {
  name: '4回の探検', ch: '4回の探検', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17']);
    if (b === 'L17') { bog(c, t, {}); person(c, KULIK, 240, 160, { flip: true }); yearCardX(c, t, at(S, 'L17', 0), '1939年'); plate(c, 40, 44, 'ユージノエ沼', '#f8e8b0'); if (after(S, t, 'L17', 2)) plate(c, 40, 68, '翌年の調査は、中止', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L16') { bog(c, t, { drain: sg(t, at(S, 'L16', 0), lastSe(S)) }); person(c, KULIK, 250, 160, { flip: true }); yearCardX(c, t, at(S, 'L16', 0), '1929年'); plate(c, 40, 44, '水を抜いても', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 40, 68, 'かけらは、ない', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L15') { bog(c, t, { mag: true }); person(c, KULIK, 124, 160, {}); yearCardX(c, t, at(S, 'L15', 0), '1928年'); plate(c, 40, 44, 'スースロフの漏斗', '#f8e8b0'); if (after(S, t, 'L15', 2)) plate(c, 40, 68, '証拠は、なし', '#f8c8a8'); return { z: 1.03, fx: 140, fy: 130 }; }
    taiga(c, t, { fall: 1, bare: true, cx: 160 }); E(c, 160, 146, 6, 3, '#f8c040'); person(c, KULIK, 90, 160, {}); person(c, HELPER, 60, 160, {}); plate(c, 40, 44, '倒れた木の、中心', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
/* TUG: no crater; the funnel was thermokarst; the question (midpoint) */
const TUG = {
  name: '穴がない', ch: '穴がない', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    if (b === 'L20') { taiga(c, t, { fall: 1, bare: true, night: true }); plate(c, 40, 44, '空で爆発したのは', '#f8e8b0'); if (after(S, t, 'L20', 2)) plate(c, 40, 68, '何だったのか', '#f8c8a8'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L20', 0), lastSe(S)), fx: 160, fy: 60 }; }
    if (b === 'L19') { bog(c, t, {}); plate(c, 40, 44, '漏斗の正体は', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 40, 68, 'サーモカルスト', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 140 }; }
    if (!after(S, t, 'L18', 2)) { closeFace(c, t, kulikFace({ blink: blinkOf(t, 5) })); plate(c, 40, 44, '落ちたのは、隕石だ', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    bog(c, t, { drain: 1 }); person(c, KULIK, 240, 160, { flip: true }); plate(c, 40, 44, 'クレーターも', '#f8e8b0'); if (after(S, t, 'L18', 4)) plate(c, 40, 68, 'かけらも、見つからない', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
/* TUH: 1946 the SF story; KSE; no radioactivity */
const TUH = {
  name: '宇宙船説', ch: '宇宙船の核爆弾？', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L23') { taiga(c, t, { fall: 1, bare: true }); person(c, SCI[0], 130, 160, { arm: 'reach' }); R(c, 150, 118, 14, 10, '#c8b84c'); R(c, 152, 120, 10, 4, '#2c3c2c'); plate(c, 40, 44, '放射能は、検出されず', '#f8e8b0'); if (after(S, t, 'L23', 1)) plate(c, 40, 68, '宇宙船説は、否定', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L22') { taiga(c, t, { fall: 1, bare: true }); [0, 1, 2].forEach(i => person(c, SCI[i], 100 + i * 40, 160, {})); plate(c, 40, 44, '総合自主探検隊　KSE', '#f8e8b0'); if (after(S, t, 'L22', 2)) plate(c, 40, 68, '残った放射能を、測る', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    bookShelf(c, t, [['爆発', '#c8a870']]); plate(c, 40, 44, '1946年　SF小説『爆発』', '#f8e8b0'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, '宇宙船の、核爆弾', '#f8c8a8');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};
/* TUI: the 1960s maps; the butterfly; the odd growth; iridium; the yield */
const TUI = {
  name: 'バタフライ', ch: '蝶の形', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26', 'L27', 'L28']);
    if (b === 'L28') { bgF(c, '#1c140c', t); counterBig(c, t, at(S, 'L28', 0), 70, 70, 30, 'メガトン', '#f8c8a8'); if (after(S, t, 'L28', 3)) plate(c, 60, 116, 'のちに、5メガトンほどと特定', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    if (b === 'L27') { labMin(c, t, {}); plate(c, 40, 44, 'イリジウム', '#f8e8b0'); plate(c, 40, 68, '地表には、ほとんどない元素', '#f8c8a8'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L26') { taiga(c, t, {}); for (let i = 0; i < 6; i++) { const x = 180 + i * 18, y = 100 + Math.sin(t * 3 + i) * 10; R(c, x, y, 3, 2, '#2c2c24'); } plate(c, 40, 44, '木や虫の育ち方に', '#f8e8b0'); if (after(S, t, 'L26', 2)) plate(c, 40, 68, '異常', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    butterfly(c, t, b === 'L24' ? sg(t, at(S, 'L24', 2), lastSe(S)) * 0.6 + 0.1 : 1); plate(c, 40, 44, b === 'L24' ? '倒れた木の向きを、地図に' : '蝶のような形', '#f8e8b0'); if (b === 'L25' && after(S, t, 'L25', 6)) plate(c, 40, 68, 'ツングースカ・バタフライ', '#f8c8a8');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};
/* TUJ: the theories */
const TUJ = {
  name: 'さまざまな説', ch: 'さまざまな説', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32', 'L33', 'L34']);
    if (b === 'L34') { computer(c, t); plate(c, 40, 44, '2007年　スパコン解析', '#f8e8b0'); if (after(S, t, 'L34', 3)) plate(c, 40, 68, '広い被害は、空中での爆発', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L33') { taiga(c, t, { cx: 360 }); E(c, 200, 150, 60, 10, '#3c5c7c'); yearCardX(c, t, at(S, 'L33', 0), '1999年'); plate(c, 40, 44, 'チェコ湖', '#f8e8b0'); if (after(S, t, 'L33', 4)) plate(c, 40, 68, 'ただし、異論も', '#f8c8a8'); return { z: 1.03, fx: 180, fy: 130 }; }
    if (b === 'L32') { taiga(c, t, {}); for (let i = 0; i < 5; i++) { const p = (t * 0.3 + i / 5) % 1; c.save(); c.globalAlpha = 0.4 * (1 - p); E(c, 160 + i * 6, 140 - p * 90, 14 + p * 20, 8 + p * 8, '#a8b0b8'); c.restore(); } yearCardX(c, t, at(S, 'L32', 0), '2008年'); plate(c, 40, 44, 'メタンを含むガスが', '#f8e8b0'); plate(c, 40, 68, '噴き出した？', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L31') { bog(c, t, { drain: 1 }); plate(c, 40, 44, 'かけらが、ない', '#f8e8b0'); plate(c, 40, 68, '隕石の可能性は、低い？', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L30') { sky(c, { night: true }); R(c, 0, 150, W, 90, '#141810'); const k = sg(t, at(S, 'L30', 0), at(S, 'L30', 4)); meteor(c, t, lerp(300, 236, k), lerp(40, 112, k), 2.2); plate(c, 40, 44, '小さな彗星か、小惑星', '#f8e8b0'); if (after(S, t, 'L30', 4)) plate(c, 40, 68, '上空6〜8キロで爆発', '#f8c8a8'); if (after(S, t, 'L30', 6)) flash(c, 0.6 * (1 - sg(t, at(S, 'L30', 6), at(S, 'L30', 6) + 0.8))); return { z: 1.03, fx: 180, fy: 80 }; }
    bgF(c, '#1c140c', t); plate(c, 60, 44, '原因は', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 90 };
  }
};
/* TUK: the truth — 105 years later, the minerals in the peat */
const TUK = {
  name: '泥炭の中', ch: '105年後の答え', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L38', 'L39', 'L40']);
    if (b === 'L40') { sky(c, {}); taiga(c, t, { fall: 1, bare: true }); const k = sg(t, at(S, 'L40', 0), at(S, 'L40', 3)); if (k < 1) meteor(c, t, lerp(300, 236, k), lerp(40, 114, k), 2.2); else flash(c, 0.5 * (1 - sg(t, at(S, 'L40', 3), at(S, 'L40', 3) + 0.8))); plate(c, 40, 44, '直径50〜60メートルの隕石', '#f8e8b0'); if (after(S, t, 'L40', 4)) plate(c, 40, 68, '原因は、隕石と特定', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L39') { labMin(c, t, {}); taiga(c, t, { fall: sg(t, at(S, 'L39', 1), at(S, 'L39', 3)), cx: 160 }); plate(c, 40, 44, '再現の実験', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L38') { labMin(c, t, { crystal: true }); plate(c, 40, 44, '地球には、ほとんどない鉱物', '#f8e8b0'); if (after(S, t, 'L38', 1)) plate(c, 40, 68, '隕石が落ちた、証拠', '#f8c8a8'); return { z: 1.04, fx: 260, fy: 120 }; }
    if (b === 'L37') { labMin(c, t, { crystal: true }); plate(c, 40, 44, 'ロンズデーライト', '#f8e8b0'); if (after(S, t, 'L37', 1)) plate(c, 40, 68, 'ダイヤモンド、石墨', '#f8c8a8'); if (after(S, t, 'L37', 3)) plate(c, 40, 92, 'トロイリ鉱、テーナイト', '#f8c8a8'); return { z: 1.04, fx: 260, fy: 120 }; }
    if (b === 'L36') { bog(c, t, {}); [0, 1, 2].forEach(i => person(c, SCI[i], 190 + i * 30, 160, { arm: i === 1 ? 'reach' : null })); plate(c, 40, 44, 'ウクライナ、ドイツ、アメリカ', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 68, '泥炭の地層から', '#f8c8a8'); return { z: 1.03, fx: 180, fy: 130 }; }
    bgF(c, '#1c140c', t); counterBig(c, t, at(S, 'L35', 0), 160, 70, 105, '年後', '#f8e8b0'); if (after(S, t, 'L35', 1)) plate(c, 120, 116, '2013年', '#f8c8a8');
    return { z: 1.02, fx: 160, fy: 90 };
  }
};
/* TUN: the stories */
const TUN = {
  name: '物語', ch: '生まれた物語', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43']);
    const books = [['金星', '#8c7cb8'], ['木星', '#c88c5c'], ['爆発', '#c8a870']];
    if (b === 'L43') { bookShelf(c, t, books); plate(c, 40, 44, 'さまざまな答えを', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L43', 0), lastSe(S)), fx: 200, fy: 100 }; }
    if (b === 'L42') { bookShelf(c, t, books.slice(0, 2)); plate(c, 40, 44, '1980年　小松左京', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 40, 68, '小さなブラックホール', '#f8c8a8'); return { z: 1.03, fx: 200, fy: 100 }; }
    bookShelf(c, t, books.slice(0, 1)); plate(c, 40, 44, '1951年　レム', '#f8e8b0'); if (after(S, t, 'L41', 3)) plate(c, 40, 68, '金星人の探査船', '#f8c8a8');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};
/* TUM: the ending */
const TUM = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L44', 'L45', 'L46']);
    if (b === 'L44') { taiga(c, t, { fall: 1, bare: true, glow: true }); plate(c, 40, 44, '穴ひとつ、残さなかった爆発', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    sky(c, { dawn: true }); taiga(c, t, { dawn: true }); meteor(c, t, 252, 100, 2.2); plate(c, 40, 44, '空で砕けた、ひとつの石', '#f8e8b0'); dim(c, 0.5 * sg(t, at(S, 'L46', 1), S.dur));
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L45', 0), S.dur), fx: 200, fy: 90 };
  }
};
TUM.ending = true;
/* Short scenes */
const SS1 = { name: 'シベリア', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const k = sg(t, 0.1, 1.4); taiga(c, t, { dawn: true, fall: sg(t, at(S, 'S1', 3), at(S, 'S1', 3) + 2) }); if (k < 1) fireball(c, t, k); else flash(c, 1 - sg(t, 1.4, 2.0)); plate(c, 40, 44, '1908年、シベリア', '#f8e8b0'); if (after(S, t, 'S1', 3)) plate(c, 40, 68, '東京都ほどの森が', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; } };
const SST = { name: 'ツングースカ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { bog(c, t, { drain: 1 }); plate(c, 40, 44, '穴も、かけらも', '#f8e8b0'); plate(c, 40, 68, '見つからない', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
  london(c, t); person(c, LONDON[0], 150, 160, {}); newspaper(c, 160, 128); plate(c, 40, 44, '真夜中に、新聞が読めた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; } };
const SS2 = { name: '泥炭', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { bog(c, t, {}); [0, 1].forEach(i => person(c, SCI[i], 210 + i * 30, 160, { arm: i ? 'reach' : null })); plate(c, 40, 44, '105年後', '#f8e8b0'); if (after(S, t, 'S2', 1)) plate(c, 40, 68, '泥の中から、見つけたのは', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 180, fy: 130 }; } };
[TUZ, TUA, TUB, TUC, TUD, TUE, TUF, TUG, TUH, TUI, TUJ, TUK, TUN, TUM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
