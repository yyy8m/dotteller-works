/* ================= 文庫 #033 河童: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const KCU = (st, bg, extra, more) => (c, t) => closeUp(c, t, kappaFace(st, Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk: st.spk, mouthAt: [24, 34] }, more || {}));
const KJC = CU(kanjaFace, ['#1c2028', '#5c6470'], 'kanja', { far: true }, { glow: '#c8ccd8' });
const KJA = CU(kanjaFace, ['#200c0c', '#6c2c24'], 'kanja', { angry: true }, { glow: '#f8a888' });
const KJM = CU(kanjaFace, ['#0c1c24', '#3c6c7c'], 'kanja', { climb: true }, { glow: '#c8f0f0' });
const KJN = CU(kanjaFace, ['#0c1424', '#2c3c5c'], 'kanja', { far: true }, { glow: '#e8e8c8' });
const BGC = KCU(BAG, ['#14200c', '#3c5c34'], {}, { glow: '#d8f0c0' });
const TKC = KCU(TOK, ['#141c24', '#3c5c6c'], {}, { glow: '#c8e0f0' });
const TKS = KCU(TOK, ['#0c1024', '#2c3454'], { expr: 'sad' }, { glow: '#f8f0c8' });
const MGC = KCU(MAG, ['#1c140c', '#5c4428'], {}, { glow: '#f8d8a0' });
const GLC = KCU(GAEL, ['#1c0c08', '#5c2c1c'], { expr: 'smile' }, { glow: '#f8c890' });
const JSC = KCU(JUNSA, ['#0c0c14', '#2c2c44'], { expr: 'shock' }, { glow: '#e8e8f8', lines: '#f8f8f8' });
const ROC = KCU(ROU, ['#1c2414', '#6c8454'], {}, { glow: '#f8fce0' });
const ROS = KCU(ROU, ['#1c2414', '#6c8454'], { expr: 'smile' }, { glow: '#f8fce0' });
const TWC = KCU(TOKW, ['#0c1024', '#2c3454'], { expr: 'cry' }, { glow: '#c8d8f0' });

/* ---- AZ: cold open — the asylum; patient No. 23 tells everyone; the shout ---- */
const AZ = withCuts({
  name: '第二十三号', ch: 'プロローグ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2', 'C3', 'C4']);
    if (b === 'C0' && !aft(S, t, 'C0', 1)) { asylum(c, t, {}); plate(c, 40, 44, '東京の郊外、ある病院', '#e8ecf0'); return { z: 1.04 + 0.02 * pk(S, t, 'C0'), fx: 160, fy: 100 }; }
    ward(c, t, {}); kanja(c, t, 162, 150, { pose: 'sit', expr: 'sad' }); hakaseS(c, t, 92, 158, {}); boku(c, t, 60, 158, {});
    if (b === 'C4') { c.save(); c.globalAlpha = 0.35 + 0.1 * Math.sin(t * 2); kp(c, FOLK[0], 236, 92, { s: 0.7, grey: true }); c.restore(); plate(c, 40, 44, '河童の国で、何を見たのか', '#e8ecf0'); if (aft(S, t, 'C4', 1)) plate(c, 40, 68, 'なぜ、ここにいるのか', '#f8d8c8'); return { z: 1.08, fx: 190, fy: 110 }; }
    plate(c, 40, 44, b === 'C0' ? '第二十三号' : '話が終わると', '#e8ecf0'); return { z: 1.06, fx: 140, fy: 116 };
  }
}, [['C1', (c, t) => { const r = KJC(c, t); plate(c, 40, 44, '河童の国へ、行ってきた', '#e8ecf0'); return r; }], ['C3', (c, t) => { const r = KJA(c, t); plate(c, 40, 44, '出て行け', '#f8c8b8'); return r; }]]);

/* ---- AA: published in Kaizo, 1927; Akutagawa died that summer ---- */
const AA = {
  name: '河童', ch: '昭和二年の作品', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    R(c, 0, 0, W, H, '#e0d8c4'); for (let i = 0; i < 40; i++) P(c, hash(i) * W, hash(i + 9) * H, '#d0c8b0');
    R(c, 104, 50, 112, 130, '#8c2c24'); R(c, 110, 56, 100, 118, '#f0e8d4'); R(c, 120, 64, 80, 26, '#8c2c24'); kp(c, FOLK[2], 160, 160, { s: 1.2 });
    yearFlash(c, t, at(S, 'L1', 0), '1927', 216, 10, '昭和二年');
    plate(c, 40, 44, '雑誌「改造」に発表', '#f8e8c8'); if (aft(S, t, 'L1', 1)) plate(c, 40, 68, 'その夏に、亡くなる', '#f8e8c8');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- AB: Kamikochi; the fog; the face on the watch glass; the kappa on the rock; the chase; the hole ---- */
const AB = withCuts({
  name: '梓川の谷', ch: '霧の谷', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8']);
    if (b === 'L8') { const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 0) + 2.5); holeFall(c, t, { flash: aft(S, t, 'L8', 2) ? 0.3 * Math.max(0, Math.sin(t * 8)) : 0 }); climber(c, t, 160, lerp(70, 130, k), { rot: t * 2, arm: 'up', shock: true }); plate(c, 40, 44, '穴が、あいていた', '#e8ecf0'); if (aft(S, t, 'L8', 1)) plate(c, 40, 68, 'まっさかさまに', '#e8ecf0'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'L7') { sasa(c, t, {}); const x = (t * 40) % 360 - 20; kp(c, FOLK[0], 200 + Math.sin(t * 3) * 30, 158, { s: 1.1, f: walk(t * 2) }); climber(c, t, 110 + Math.sin(t * 3) * 20, 158, { f: walk(t * 2) }); plate(c, 40, 44, '熊笹の中へ', '#e8ecf0'); return { z: 1.06, fx: 160, fy: 120 }; }
    azusa(c, t, { mist: b === 'L2' ? 0.75 : b === 'L3' ? 0.85 : 0.25 });
    if (b === 'L2') { const wx = (t * 6) % 40; climber(c, t, 120 + wx, 150, { f: walk(t) }); R(c, 113 + wx, 112, 10, 16, '#8c6c3c'); plate(c, 40, 44, '上高地から、穂高山へ', '#3c4c54', '#e8ecec'); if (aft(S, t, 'L2', 2)) plate(c, 40, 68, '朝霧の梓川', '#3c4c54', '#e8ecec'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L3') { climber(c, t, 150, 150, { pose: 'sit' }); R(c, 170, 136, 10, 14, '#8c6c3c'); plate(c, 40, 44, '霧は、深くなるばかり', '#3c4c54', '#e8ecec'); return { z: 1.08, fx: 150, fy: 120 }; }
    if (b === 'L5') { E(c, 236, 120, 26, 12, '#8c8c88'); kp(c, FOLK[0], 236, 116, { s: 1.2, grey: true, arm: 'point' }); climber(c, t, 120, 150, { flip: true, shock: true }); plate(c, 40, 44, '絵にあるとおりの、河童', '#3c4c54', '#e8ecec'); return { z: 1.1, fx: 190, fy: 108 }; }
    if (b === 'L6') { const k = sg(t, at(S, 'L6', 1), at(S, 'L6', 1) + 1); E(c, 236, 120, 26, 12, '#8c8c88'); if (k < 0.5) kp(c, FOLK[0], 236, 116, { s: 1.2, grey: true }); else kp(c, FOLK[0], 270, 168, { s: 1.2, f: walk(t * 2) }); climber(c, t, 150 + 40 * k, 150, { arm: 'up', f: walk(t * 2) }); plate(c, 40, 44, aft(S, t, 'L6', 2) ? '灰色から、緑色に' : '男は、飛びかかった', '#3c4c54', '#e8ecec'); return { z: 1.06, fx: 200, fy: 116 }; }
    return { z: 1.04, fx: 160, fy: 110 };
  }
}, [['L4', (c, t, S) => { R(c, 0, 0, W, H, '#5c7c54'); watchFace(c, 160, 104, 2.4); const k = sg(t, at(S, 'L4', 1), at(S, 'L4', 1) + 0.6); if (k > 0) { c.save(); c.globalAlpha = 0.45 * k; blit(c, kappaFace(FOLK[0], {}), 168, 98, 24, 24, { s: 1.2 }); c.restore(); } plate(c, 40, 44, aft(S, t, 'L4', 1) ? '気味の悪い顔' : '腕時計の、ガラスに', '#e8ecf0'); return { z: 1.06, fx: 160, fy: 104 }; }]]);

/* ---- AC: he wakes among kappa; Dr Chack and his stethoscope; the stretcher through a street like the Ginza; the protected resident ---- */
const AC = {
  name: '河童の国', ch: '河童の国', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L10') { kappaTown(c, t, {}); for (let i = 0; i < 4; i++) folk(i)(c, t, 30 + i * 76, 128, { s: 0.75 }); const x = 120 + ((t * 10) % 40); R(c, x, 136, 76, 6, "#e8e0cc"); climber(c, t, x + 38, 136, { rot: Math.PI / 2, blink: 2 }); kp(c, FOLK[1], x - 4, 158, { f: walk(t) }); kp(c, FOLK[3], x + 80, 158, { f: walk(t + 0.5) }); plate(c, 40, 44, '銀座通りと、変わらない', '#f8e8c8'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L11') { kRoom(c, t, {}); climber(c, t, 150, 158, {}); chack(c, t, 196, 158, { flip: true, arm: 'point' }); plate(c, 40, 44, '特別保護住民', '#f8e8c8'); if (aft(S, t, 'L11', 1)) plate(c, 40, 68, 'チャックの隣に', '#f8e8c8'); return { z: 1.08, fx: 170, fy: 120 }; }
    sasa(c, t, {}); R(c, 0, 0, W, H, DA('#203020', 0.3)); climber(c, t, 250, 132, { rot: -Math.PI / 2, blink: aft(S, t, 'L9', 1) ? 0 : 2 }); for (let i = 0; i < 6; i++) folk(i)(c, t, 40 + i * 50 + (i > 2 ? 30 : 0), 150 - (i % 2) * 6, { s: 0.95 }); chack(c, t, 150, 158, { arm: 'hold' });
    plate(c, 40, 44, aft(S, t, 'L9', 2) ? '医者の、チャック' : '大勢の河童', '#f8e8c8'); return { z: 1.08, fx: 160, fy: 124 };
  }
};

/* ---- AD: what a kappa is; the topsy-turvy sense of the comic ---- */
const AD = {
  name: '河童とは', ch: 'さかさまの国', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14']);
    if (b === 'L12') { const half = aft(S, t, 'L12', 3); R(c, 0, 0, 160, H, '#5c8c4c'); for (let i = 0; i < 30; i++) PF(c, [hash(i) * 160, 200, hash(i) * 160 + 3, 150 + hash(i + 3) * 30, hash(i) * 160 + 6, 200], '#6c9c5c'); R(c, 160, 0, 160, H, '#8c8c88'); for (let i = 0; i < 12; i++) E(c, 170 + hash(i) * 140, 120 + hash(i + 1) * 70, 14, 8, '#a8a8a4'); kp(c, LAP, 90, 158, { s: 2 }); kp(c, LAP, 236, 158, { s: 2, grey: half }); plate(c, 40, 44, half ? 'まわりの色に、変わる' : '頭には、皿', '#f8e8c8'); return { z: 1.04, fx: 160, fy: 118 }; }
    kRoom(c, t, { piano: false }); climber(c, t, 110, 158, { arm: b === 'L14' ? 'point' : null }); const laugh = b === 'L14' || aft(S, t, 'L13', 2);
    chack(c, t, 176, 158, { flip: true, expr: laugh ? 'laugh' : '', arm: laugh ? 'belly' : null }); lap(c, t, 216, 158, { flip: true, expr: laugh ? 'laugh' : '', arm: laugh ? 'belly' : null }); bag(c, t, 254, 158, { flip: true, expr: laugh ? 'laugh' : '' });
    plate(c, 40, 44, b === 'L14' ? '正義の話に、大笑い' : aft(S, t, 'L13', 2) ? '人間の、まじめを笑う' : '不思議なこと', '#f8e8c8'); return { z: 1.08, fx: 180, fy: 118 };
  }
};

/* ---- AE: a birth at Bag's: the father asks the child whether it wants to be born ---- */
const AE = withCuts({
  name: 'バッグの家', ch: '生まれるかどうか', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17', 'L18']);
    hut(c, t, {}); kp(c, BAGW, 96, 132, { s: 1.0, blink: 2 }); E(c, 104, 128, 30, 6, '#e0d8c4');
    if (b === 'L18') { bag(c, t, 160, 158, { arm: 'head', expr: 'smile' }); chack(c, t, 230, 158, { flip: true }); plate(c, 40, 44, 'この国では、当たり前', '#f8e8c8'); return { z: 1.08, fx: 170, fy: 120 }; }
    bag(c, t, 146, 158, { arm: 'hold' }); chack(c, t, 230, 158, { flip: true });
    if (b === 'L17') { glow(c, 104, 124, 40, 30, '#c8f0c0', 0.3 + 0.15 * Math.sin(t * 4)); plate(c, 40, 44, '生まれたくは、ありません', '#f8e8c8'); return { z: 1.1, fx: 140, fy: 120 }; }
    plate(c, 40, 44, b === 'L16' ? '生まれてくるか、どうか' : '漁師の、バッグ', '#f8e8c8'); return { z: 1.08, fx: 150, fy: 120 };
  }
}, [['L16', (c, t, S) => { if (!aft(S, t, 'L16', 1)) return null; const r = BGC(c, t); plate(c, 40, 44, 'よく考えて、返事をしろ', '#f8e8c8'); return r; }]]);

/* ---- AF: friends: Lap, Mag, the poet Tok; Tok's room; the superman ---- */
const AF = withCuts({
  name: '詩人トック', ch: '詩人トック', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20']);
    if (b === 'L19') { kappaTown(c, t, { cars: false }); const n = aft(S, t, 'L19', 3) ? 3 : aft(S, t, 'L19', 2) ? 2 : aft(S, t, 'L19', 1) ? 1 : 0; climber(c, t, 70, 158, {}); if (n > 0) lap(c, t, 130, 158, { arm: 'wave', f: 0 }); if (n > 1) mag(c, t, 190, 158, {}); if (n > 2) tok(c, t, 250, 158, { flip: true }); plate(c, 40, 44, ['友だちが、できた', '学生のラップ', '哲学者のマッグ', '詩人の、トック'][n], '#f8e8c8'); return { z: 1.04, fx: 160, fy: 120 }; }
    tokRoom(c, t, {}); tok(c, t, 210, 158, { arm: 'hold' }); tokw(c, t, 80, 158, {}); for (let k = 0; k < 3; k++) { c.save(); c.globalAlpha = 0.5; E(c, 222 + Math.sin(t + k) * 4, 110 - k * 10 - (t * 6) % 10, 3 + k, 2 + k, '#e8e8e8'); c.restore(); }
    plate(c, 40, 44, '高山植物の鉢', '#3c3024', '#f0e8d4'); if (aft(S, t, 'L20', 1)) plate(c, 40, 68, '詩を書いて暮らす', '#3c3024', '#f0e8d4'); return { z: 1.08, fx: 160, fy: 118 };
  }
}, [['L21', (c, t) => { const r = TKC(c, t); plate(c, 40, 44, '善も悪も超えた、超人', '#e8f0f8'); return r; }]]);

/* ---- AG: a moonlit walk back; a lit window, a kappa family at supper; Tok sighs ---- */
const AG = withCuts({
  name: '月の夜', ch: '月の夜', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    nightStreet(c, t, {}); climber(c, t, 236, 158, { flip: true }); tok(c, t, 270, 158, { flip: true, expr: aft(S, t, 'L23', 1) ? 'sad' : '' });
    plate(c, 40, 44, aft(S, t, 'L23', 0) ? '三匹の子どもと、晩ごはん' : '小さな窓の前で', '#f8e8c8'); return { z: 1.06, fx: 180, fy: 120 };
  }
}, [['L24', (c, t) => { const r = TKS(c, t); plate(c, 40, 44, 'うらやましくなる', '#f8f0d8'); return r; }]]);

/* ---- AH: the concert: Craback at the piano; "Performance forbidden!"; the riot; Mag explains, and a bottle falls on his head ---- */
const AH = withCuts({
  name: '音楽会', ch: '演奏禁止', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L27', 'L29']); const riot = b !== 'L25';
    hall(c, t, { riot }); crab(c, t, 150, 116, { arm: riot ? 'up' : 'hold', s: 0.9 }); R(c, 160, 96, 30, 4, '#f0ece0');
    if (riot) for (let i = 0; i < 9; i++) { const ph = (t * 1.3 + i * 0.37) % 1, x = 30 + i * 32 + Math.sin(i) * 10, y = 200 - ph * 160; if (i % 3) bottle(c, x, y, t * 6 + i); else cucumber(c, x, y, t * 5 + i); }
    if (b === 'L29') { const k = sg(t, at(S, 'L29', 0), at(S, 'L29', 1)); mag(c, t, 260, 158, { flip: true, expr: aft(S, t, 'L29', 1) ? 'shock' : '', blink: aft(S, t, 'L29', 2) ? 2 : 0 }); bottle(c, 260, lerp(20, 112, k), t * 8); if (aft(S, t, 'L29', 1)) for (let i = 0; i < 4; i++) star4(c, 260 + Math.cos(t * 4 + i * 1.6) * 16, 110 + Math.sin(t * 4 + i * 1.6) * 6, 3, '#f8e860'); plate(c, 40, 44, 'マッグの頭に、空きびん', '#f8e8c8'); return { z: 1.08, fx: 230, fy: 120 }; }
    if (b === 'L27') { junsa(c, t, 290, 150, { flip: true, arm: 'point' }); plate(c, 40, 44, '会場は、大さわぎ', '#f8e8c8'); return { z: 1.04, fx: 170, fy: 116 }; }
    plate(c, 40, 44, '作曲家、クラバック', '#f8e8c8'); return { z: 1.06, fx: 160, fy: 110 };
  }
}, [['L26', (c, t) => { const r = JSC(c, t); plate(c, 40, 44, '演奏禁止', '#f8d8c8'); return r; }], ['L28', (c, t, S) => { const r = MGC(c, t); plate(c, 40, 44, '音楽だけは、禁止', '#f8e8c8'); return r; }]]);

/* ---- AI: Gael the capitalist; the machines; the missing word "strike"; the answer at dinner — the turn ---- */
const AI = withCuts({
  name: 'ゲエル', ch: 'ゲエルの晩餐', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32', 'L34', 'L36', 'L37']);
    if (b === 'L31') { factory(c, t, {}); if (aft(S, t, 'L31', 2)) for (let i = 0; i < 6; i++) folk(i)(c, t, ((t * 20 + i * 50) % 340) - 10, 158, { f: walk(t + i), expr: 'sad', flip: true }); plate(c, 40, 44, aft(S, t, 'L31', 2) ? '職を失う職工' : '機械が、何でも作る', '#e8ecf0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L36') { const k = sg(t, at(S, 'L36', 3), at(S, 'L36', 3) + 1.6); if (k <= 0) { dining(c, t, {}); gael(c, t, 210, 158, { flip: true, arm: 'point', expr: 'smile' }); climber(c, t, 110, 158, { expr: 'sad' }); } else { darkNight(c, t, {}); climber(c, t, lerp(120, 300, k), 158, { f: walk(t * 2), flip: true }); } plate(c, 40, 44, k > 0 ? '夜の闇へ、飛び出した' : '顔をそむけた', '#e8e0d8'); return { z: 1.06, fx: 160, fy: 120 }; }
    if (b === 'L37') { darkNight(c, t, {}); climber(c, t, 160, 158, { expr: 'sad' }); plate(c, 40, 44, 'もう、おかしいだけの', '#e8e0d8'); if (aft(S, t, 'L37', 1)) plate(c, 40, 68, '国では、なかった', '#e8e0d8'); return { z: 1.08, fx: 160, fy: 124 }; }
    const dark = b === 'L34' ? 0.35 : 0; dining(c, t, { dark: dark * 0 }); climber(c, t, 80, 158, {}); chack(c, t, 128, 158, { expr: b === 'L34' ? 'laugh' : '' }); pep(c, t, 250, 158, { flip: true, expr: b === 'L34' ? 'laugh' : '' }); gael(c, t, 196, 158, { flip: true });
    if (b === 'L30') { kidk(c, t, 228, 158, { flip: true }); plate(c, 40, 44, 'ガラス会社の社長、ゲエル', '#f8e8c8'); return { z: 1.06, fx: 170, fy: 118 }; }
    if (b === 'L34') { dim(c, 0.25, '#1c0408'); plate(c, 40, 44, '法律で、食べ物に', '#f8d8c8'); if (aft(S, t, 'L34', 2)) plate(c, 40, 68, 'チャックも、ペップも、笑う', '#f8d8c8'); return { z: 1.08, fx: 160, fy: 118 }; }
    plate(c, 40, 44, aft(S, t, 'L32', 1) ? 'そのわけを、たずねた' : 'ストライキが、ない', '#f8e8c8'); return { z: 1.06, fx: 160, fy: 118 };
  }
}, [['L33', (c, t) => { const r = GLC(c, t); plate(c, 40, 44, 'みんな、食ってしまう', '#f8d8c8'); return r; }], ['L35', (c, t) => { const r = GLC(c, t); plate(c, 40, 44, '一つとりませんか', '#f8d8c8'); return r; }]]);

/* ---- AJ: Tok's death (told, not shown): the empty room at night, the last poem, the weeping partner, the child; his only tears ---- */
const AJ = withCuts({
  name: 'トックの部屋', ch: 'トックの死', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L42', 'L43']);
    if (b === 'L40') { VG(c, 0, 0, W, H, ['#c8dce0', '#e0ece8', '#f0f4ec']); PF(c, [0, 150, 70, 60, 120, 110, 160, 50, 210, 110, 250, 70, 320, 150, 320, 200, 0, 200], '#8ca4a0'); PF(c, [120, 200, 150, 130, 170, 130, 200, 200], '#c8e4ec'); for (let i = 0; i < 24; i++) E(c, hash(i) * W, 160 + hash(i + 2) * 36, 2, 2, ['#f8f0a8', '#e8c8f0', '#f8f8f8'][i % 3]); c.save(); c.globalAlpha = 0.5; R(c, 0, 0, W, H, '#f4f8f4'); c.restore(); plate(c, 40, 44, '娑婆界を隔つる谷へ', '#3c4c54', '#eef4f2'); return { z: 1.04 + 0.03 * pk(S, t, 'L40'), fx: 160, fy: 110 }; }
    if (b === 'L39') { tokRoom(c, t, { night: true }); R(c, 0, 0, W, H, DA('#0c1024', 0.3)); poemPaper(c, 200, 114, 1.6); plate(c, 40, 44, '最後に書いた詩', '#e8ecf8'); return { z: 1.1, fx: 200, fy: 112 }; }
    if (b === 'L42' || b === 'L43') { tokRoom(c, t, { night: true, empty: true }); R(c, 60, 128, 90, 22, '#4c3c44'); tokw(c, t, 86, 150, { expr: 'cry' }); if (b === 'L42') kidk(c, t, 128, 150, { expr: 'smile' }); else { climber(c, t, 200, 158, { expr: aft(S, t, 'L43', 1) ? 'cry' : '' }); kidk(c, t, 212, 138, { expr: 'smile' }); } plate(c, 40, 44, b === 'L42' ? '何も知らずに、笑う' : 'このときだけ', '#e8ecf8'); return { z: 1.08, fx: b === 'L42' ? 110 : 190, fy: 122 }; }
    tokRoom(c, t, { night: true, empty: true }); R(c, 0, 0, W, H, DA('#0c1024', 0.35)); for (let i = 0; i < 4; i++) folk(i)(c, t, 210 + i * 26, 158, { s: 0.9, flip: true, expr: 'sad' });
    plate(c, 40, 44, '詩人のトックが', '#e8ecf8'); if (aft(S, t, 'L38', 2)) plate(c, 40, 68, '自ら、命を絶った', '#e8ecf8'); return { z: 1.04, fx: 160, fy: 110 };
  }
}, [['L41', (c, t) => { const r = MGC(c, t); plate(c, 40, 44, '詩人としても、疲れていた', '#f8e8c8'); return r; }], ['L42', (c, t, S) => { if (aft(S, t, 'L42', 1)) return null; const r = TWC(c, t); plate(c, 40, 44, '泣きくずれる', '#e8ecf8'); return r; }]]);

/* ---- AK: wanting to go home; the old kappa who is now a child; "the only way out is the way you came"; the skylight and the rope ladder ---- */
const AK = withCuts({
  name: '年をとった河童', ch: '帰り道', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L44', 'L45', 'L48', 'L50', 'L52']);
    if (b === 'L44') { kappaTown(c, t, { cars: false }); climber(c, t, 80 + (t * 12) % 160, 158, { f: walk(t), expr: 'sad' }); plate(c, 40, 44, '人間の国へ、帰りたい', '#f8e8c8'); if (aft(S, t, 'L44', 1)) plate(c, 40, 68, '穴は、見つからない', '#f8e8c8'); return { z: 1.04, fx: 160, fy: 118 }; }
    const op = b === 'L50' ? sg(t, at(S, 'L50', 0), at(S, 'L50', 0) + 1.2) : b === 'L52' ? 1 : 0;
    oldHouse(c, t, { open: op, ladder: b === 'L50' && aft(S, t, 'L50', 3) || b === 'L52' }); rou(c, t, 120, 158, { arm: b === 'L45' ? 'flute' : b === 'L50' ? 'point' : null }); climber(c, t, 230, 158, { flip: true });
    if (b === 'L50') { plate(c, 40, 44, '丸い天窓が、開いた', '#3c3024', '#f0e8d4'); if (aft(S, t, 'L50', 3)) plate(c, 40, 68, '綱は、縄ばしご', '#3c3024', '#f0e8d4'); return { z: 1.06, fx: 170, fy: 100 }; }
    plate(c, 40, 44, b === 'L45' ? (aft(S, t, 'L45', 2) ? '十二、三歳ほどの、子ども' : '町はずれの家') : '帰り道を、たずねた', '#3c3024', '#f0e8d4'); return { z: 1.08, fx: 160, fy: 118 };
  }
}, [['L46', (c, t) => { const r = ROC(c, t); plate(c, 40, 44, 'だんだん若くなって', '#f8f8e0'); return r; }], ['L47', (c, t) => { const r = ROS(c, t); plate(c, 40, 44, 'わたしの一生は、安らか', '#f8f8e0'); return r; }], ['L49', (c, t) => { const r = ROC(c, t); plate(c, 40, 44, 'ここへ来た道だ', '#f8f8e0'); return r; }], ['L51', (c, t) => { const r = ROC(c, t); plate(c, 40, 44, '後悔しないように', '#f8f8e0'); return r; }], ['L52', (c, t) => { const r = KJM(c, t); plate(c, 40, 44, '後悔など、しません', '#e8f8f8'); return r; }]]);

/* ---- AL: back among people: the smell of skin, the noses; "Qua"; the failure; "go back", not "go"; caught at the station ---- */
const AL = withCuts({
  name: '人間の国', ch: '人間の国', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L53', 'L54', 'L55', 'L57']);
    if (b === 'L57') { station(c, t, {}); const k = sg(t, at(S, 'L57', 1), at(S, 'L57', 1) + 1); kanja(c, t, 160, 158, { f: k > 0 ? -1 : walk(t), shock: k > 0 }); if (k > 0) junsaH(c, t, lerp(250, 186, k), 158, { flip: true, arm: 'fwd' }); plate(c, 40, 44, aft(S, t, 'L57', 2) ? 'この病院に' : '汽車に乗ろうとして', '#e8ecf0'); return { z: 1.06, fx: 170, fy: 120 }; }
    if (b === 'L55') { R(c, 0, 0, W, H, '#3c3c44'); R(c, 100, 120, 120, 6, '#5c4430'); for (let i = 0; i < 8; i++) { const ph = (t * 0.6 + i * 0.13) % 1; R(c, 40 + i * 32, ph * 220 - 20, 14, 18, '#e8e4d8'); } kanja(c, t, 160, 158, { expr: 'sad' }); plate(c, 40, 44, '仕事に、失敗', '#e8ecf0'); if (aft(S, t, 'L55', 1)) plate(c, 40, 68, 'また、帰りたい', '#e8ecf0'); return { z: 1.06, fx: 160, fy: 120 }; }
    humanCity(c, t, {}); for (let i = 0; i < 5; i++) mfig(c, CROWD[i], 30 + i * 64, 160, { f: walk(t + i), flip: i % 2, blink: blinkOf(t + i, 4) }); kanja(c, t, 164, 160, { shock: b === 'L53', expr: b === 'L54' ? 'smile' : '' });
    if (b === 'L54') { plate(c, 40, 44, 'あしたは、家にいるか', '#e8ecf0'); if (aft(S, t, 'L54', 1)) plate(c, 40, 68, 'クワ', '#c8f0c0'); return { z: 1.08, fx: 160, fy: 128 }; }
    plate(c, 40, 44, '人間の皮膚のにおい', '#e8ecf0'); if (aft(S, t, 'L53', 2)) plate(c, 40, 68, '鼻が、恐ろしく見える', '#e8ecf0'); return { z: 1.06, fx: 160, fy: 124 };
  }
}, [['L56', (c, t) => { const r = KJC(c, t); plate(c, 40, 44, '行きたい、ではない', '#e8ecf0'); plate(c, 40, 68, '帰りたい', '#c8f0c0'); return r; }]]);

/* ---- AM: the ward today: the visitors he says come; the black lilies on the desk; the listener turns — nothing there; the phone book ---- */
const AM = withCuts({
  name: '病室', ch: '黒百合の花束', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L58', 'L59', 'L60', 'L61', 'L62', 'L63']);
    if (b === 'L58') { ward(c, t, {}); kanja(c, t, 164, 150, { pose: 'sit', expr: 'smile' }); c.save(); c.globalAlpha = 0.35; R(c, 0, 0, W, H, '#6c9cc8'); c.restore(); R(c, 240, 60, 8, 100, '#8c949c'); R(c, 230, 150, 28, 8, '#8c949c'); kp(c, BAG, 244, 150, { s: 0.9, arm: 'wave' }); plate(c, 40, 44, '漁師のバッグ', '#e8f0f8'); if (aft(S, t, 'L58', 2)) plate(c, 40, 68, '水道の鉄管を、くぐって', '#e8f0f8'); return { z: 1.06, fx: 200, fy: 116 }; }
    if (b === 'L62') { ward(c, t, { night: true }); boku(c, t, 150, 160, { flip: true }); plate(c, 40, 44, '花束も、何も', '#f0f0f0'); return { z: 1.1, fx: 90, fy: 118 }; }
    if (b === 'L63') { ward(c, t, { night: true }); kanja(c, t, 160, 160, { arm: 'hold' }); phoneBook(c, 172, 118, 0.8); boku(c, t, 240, 160, { flip: true }); plate(c, 40, 44, '古い、電話帳', '#e8ecf8'); if (aft(S, t, 'L63', 1)) plate(c, 40, 68, 'トックの全集だと', '#e8ecf8'); return { z: 1.06, fx: 180, fy: 118 }; }
    ward(c, t, { night: true }); kanja(c, t, 164, 150, { pose: 'sit', arm: b === 'L60' ? 'point' : null, expr: 'smile' });
    if (b === 'L59') { c.save(); c.globalAlpha = 0.4; kp(c, GAEL, 230, 158, { s: 1.0, flip: true }); kp(c, MAG, 260, 158, { s: 1.0, flip: true }); kp(c, CRAB, 104, 158, { s: 1.0, arm: 'hold' }); c.restore(); plate(c, 40, 44, 'ゆうべも、月明かりの中で', '#e8ecf8'); return { z: 1.06, fx: 180, fy: 116 }; }
    if (b === 'L60') { lilies(c, 80, 112, 1.4, 0.3 + 0.12 * Math.sin(t * 3)); plate(c, 40, 44, '黒百合が、あるでしょう', '#e8ecf8'); return { z: 1.08, fx: 120, fy: 112 }; }
    boku(c, t, 230, 160, { flip: false }); plate(c, 40, 44, 'うしろを、ふり返った', '#e8ecf8'); return { z: 1.06, fx: 160, fy: 116 };
  }
}, []);

/* ---- AN: which country was upside down? ---- */
const AN = {
  name: 'さかさま', ch: 'さかさまの国', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L64', 'L65']);
    if (b === 'L64') { ward(c, t, { desk: false }); kanja(c, t, 200, 150, { pose: 'sit', expr: 'sad' }); plate(c, 40, 44, '人間のまじめを、笑われた男', '#e8ecf0'); if (aft(S, t, 'L64', 1)) plate(c, 40, 68, '人間たちは、病院に', '#e8ecf0'); return { z: 1.06, fx: 200, fy: 116 }; }
    // the two worlds, one above the other: the kappa street upside down over the human street
    c.save(); c.translate(0, 100); c.scale(1, -1); c.translate(0, -100); c.save(); c.beginPath(); c.rect(0, 100, W, 100); c.clip(); c.translate(0, 0); kappaTown(c, t, { cars: false }); for (let i = 0; i < 4; i++) folk(i)(c, t, 50 + i * 70, 158, {}); c.restore(); c.restore();
    c.save(); c.beginPath(); c.rect(0, 100, W, 100); c.clip(); humanCity(c, t, {}); for (let i = 0; i < 4; i++) mfig(c, CROWD[i], 50 + i * 70, 166, { blink: blinkOf(t + i, 4) }); c.restore(); R(c, 0, 99, W, 2, '#f8f8f0');
    plate(c, 40, 44, 'さかさまなのは', '#e8ecf0'); plate(c, 40, 68, 'どちらの国', '#e8ecf0'); return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- AW: ending ---- */
const AW = {
  name: '河童', ch: '結び', bgm: 'ending', ending: true,
  init(S) { S.dur = lastSe(S) + 2.4; S.tEnd = lastSe(S); },
  draw(c, t, S) { R(c, 0, 0, W, H, '#eef0e4'); kp(c, TOK, 140, 168, { s: 2 }); lilies(c, 200, 150, 1.6, 0.9); plate(c, 40, 44, '芥川龍之介「河童」', '#3c4c3c', '#eef0e4'); return { z: 1.02, fx: 160, fy: 120 }; }
};

/* ---- shorts ---- */
const SS1 = { name: '霧の谷の穴', bgm: 'climb', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (aft(S, t, 'S1', 2)) { kappaTown(c, t, {}); for (let i = 0; i < 4; i++) folk(i)(c, t, 40 + i * 80, 158, { f: walk(t + i) }); climber(c, t, 160, 160, { shock: true }); plate(c, 40, 44, '河童の国', '#f8e8c8'); return { z: 1.06, fx: 160, fy: 120 }; } holeFall(c, t, {}); climber(c, t, 160, 140 + (t * 30) % 40, { rot: t * 2, arm: 'up', shock: true }); plate(c, 40, 44, '穴に落ちた男', '#e8ecf0'); return { z: 1.06, fx: 160, fy: 120 }; } };
const SST = { name: 'さかさまの国', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { kRoom(c, t, { piano: false }); climber(c, t, 110, 158, {}); chack(c, t, 176, 158, { flip: true, expr: 'laugh', arm: 'belly' }); lap(c, t, 216, 158, { flip: true, expr: 'laugh', arm: 'belly' }); plate(c, 40, 44, '人間のまじめを、笑う国', '#f8e8c8'); return { z: 1.08, fx: 170, fy: 118 }; } };
const SS2 = { name: 'なぜ今', bgm: 'thread', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { ward(c, t, { night: true }); kanja(c, t, 164, 150, { pose: 'sit', expr: 'sad' }); c.save(); c.globalAlpha = 0.3; kp(c, BAG, 236, 92, { s: 0.7 }); c.restore(); plate(c, 40, 44, '男は、なぜ今', '#e8ecf8'); return { z: 1.08, fx: 170, fy: 116 }; } };

const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AW, SS1, SST, SS2];
ALL.forEach(sc => { const d0 = sc.draw; sc.draw = function (c, t, S) { const r = d0.call(this, c, t, S) || {}; return Object.assign({}, r, { z: Math.min(r.z || 1, 1.12) + 0.018 + 0.018 * Math.sin(t * 0.45), fx: (r.fx == null ? 160 : r.fx) + 5 * Math.sin(t * 0.31) }); }; });
