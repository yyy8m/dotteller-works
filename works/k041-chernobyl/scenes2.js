/* ================= 記録 #041 チェルノブイリ原子力発電所事故: scenes =================
   No injured or dead people are shown: the explosion is the building and a diagram; the sick are patients under sheets in a ward. */
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const CU = (c, t, k, o = {}) => closeUp(c, t, FACE[k]({ blink: blinkOf(t, 3 + k.length) }), Object.assign({ bg: k === 'akimov' ? BG_CTRL : BG_DARK, spk: k }, o));
const PWR = [[0, 60], [8, 60], [16, 30], [40, 30], [60, 30], [62, 4], [66, 3], [70, 8], [80, 14], [84, 18], [86, 30], [88, 60], [89, 95], [90, 99]];

/* ---- KZ: 1:23 am, the button; the seconds after ---- */
const KZ = {
  name: 'ボタン', ch: '事故', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + (TIKTOK ? 0.6 : 1.4); },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0' && !after(S, t, 'C0', 4)) { plant(c, t, { night: true }); yearFlash(c, t, 0.4, '1986', 216, 10, '4月26日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '午前1時23分', '#f8e8b0'); if (after(S, t, 'C0', 3)) plate(c, 40, 104, 'チェルノブイリ原子力発電所', '#c8d8f8'); return { z: 1.02 + 0.03 * sg(t, 0, at(S, 'C0', 4)), fx: 200, fy: 100 }; }
    if (b !== 'C2') { const pr = after(S, t, 'C1', 1); controlRoom(c, t, { pressed: pr }); person(c, OPER, 236, 158, { arm: pr ? 'fwd' : null, flip: true, s: 1.3 }); if (after(S, t, 'C1', 0)) plate(c, 40, 44, '緊急停止ボタン', '#f8c8c8'); return { z: 1.06 + 0.18 * sg(t, at(S, 'C0', 4), lastSe(S)), fx: 250, fy: 130 }; }
    if (!after(S, t, 'C2', 3)) { plant(c, t, { night: true, burst: after(S, t, 'C2', 2), fire: after(S, t, 'C2', 2), smoke: after(S, t, 'C2', 2) }); if (after(S, t, 'C2', 0)) plate(c, 40, 44, '数秒後', '#f8e8b0'); return { z: 1.04, fx: 250, fy: 100 }; }
    controlRoom(c, t, { alarm: true, pressed: true }); dim(c, 0.5); plate(c, 40, 44, '止めるためのボタンが', '#f8e8b0'); if (after(S, t, 'C2', 4)) plate(c, 40, 68, 'なぜ、爆発の引き金に？', '#f8c8c8');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};

/* ---- KA: the plant, the RBMK, the weak point, Leningrad 1975, secrecy ---- */
const KA = {
  name: 'RBMK', ch: 'ソ連の原子炉', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5']);
    if (b === 'L1') { plant(c, t, {}); if (after(S, t, 'L1', 2)) for (let u = 0; u < 4; u++) tag(c, 44 + u * 68, 70, (u + 1) + '号炉', '#f4ecd8', '#3c4c5c'); if (after(S, t, 'L1', 6)) plate(c, 40, 44, 'RBMK型', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L2') { coreDiag(c, t, { rods: 0.6 }); plate(c, 40, 44, '黒鉛と水の原子炉', '#f8e8b0'); if (after(S, t, 'L2', 2)) plate(c, 40, 68, '安く、止めずに動く', '#c8f0c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L3') { coreDiag(c, t, { rods: 0.6, boil: 0.3 + 0.2 * Math.sin(t * 3) }); plate(c, 40, 44, '低出力で不安定', '#f8c8c8'); if (after(S, t, 'L3', 3)) plate(c, 40, 68, '建屋の壁も薄い', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L4') { if (!after(S, t, 'L4', 4)) { plant(c, t, { dawn: true }); yearFlash(c, t, at(S, 'L4', 0), '1975', 216, 62, '11月'); plate(c, 40, 44, 'レニングラード原子力発電所', '#c8d8f8'); if (after(S, t, 'L4', 3)) stamp(c, t, at(S, 'L4', 3), 120, 100, '暴走寸前', 96, '#c81818'); return { z: 1.03, fx: 160, fy: 100 }; }
      coreDiag(c, t, { rods: 0.35, rodsIn: 7 }); plate(c, 40, 44, '先端の黒鉛', '#f8e8b0'); if (after(S, t, 'L4', 6)) plate(c, 40, 68, 'かえって反応が速まる', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#141410', t); report(c, 100, 40, '事故報告', { year: '1975' }); stamp(c, t, at(S, 'L5', 1), 160, 82, '秘密', 80, '#c81818'); if (after(S, t, 'L5', 2)) plate(c, 40, 116, 'ほかの発電所に伝わらず', '#c8c8c8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
KA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 2), 'tick'); ev(at(S, 'L2', 0), 'whoosh'); ev(at(S, 'L3', 2), 'drip'); ev(at(S, 'L4', 3) - 0.05, 'stamp'); ev(at(S, 'L4', 6), 'sting'); ev(at(S, 'L5', 1) - 0.05, 'stamp'); };

/* ---- KB: the test (power from the slowing turbine), the delay, the night shift ---- */
const KB = {
  name: '試験', ch: '試験', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8', 'L9', 'L10']);
    if (b === 'L6') { plant(c, t, {}); yearFlash(c, t, at(S, 'L6', 0), '1986', 216, 10, '4月25日'); if (after(S, t, 'L6', 2)) plate(c, 40, 44, '4号炉、点検へ', '#f8e8b0'); if (after(S, t, 'L6', 4)) plate(c, 40, 68, 'その機会に、試験', '#c8d8f8'); return { z: 1.04, fx: 240, fy: 110 }; }
    if (b === 'L7' || b === 'L8') { bgF(c, '#0c1418', t); const sp = after(S, t, 'L7', 4) ? Math.max(0.2, 1 - (t - at(S, 'L7', 4)) * 0.1) : 1; E(c, 80, 104, 24, 24, '#5c6470'); for (let i = 0; i < 6; i++) { const a = t * 6 * sp + i; L(c, 80, 104, 80 + Math.cos(a) * 20, 104 + Math.sin(a) * 20, '#c8ccd4', 2); } tag(c, 56, 132, 'タービン', '#f4ecd8', '#3c4450'); R(c, 200, 88, 60, 34, '#3c5c7c'); E(c, 230, 105, 10, 10, '#2c5c9c'); tag(c, 210, 132, 'ポンプ', '#f4ecd8', '#3c4450'); if (after(S, t, 'L7', 4)) { L(c, 106, 104, 196, 104, '#f8e060', 2); PF(c, [196, 100, 200, 104, 196, 108], '#f8e060'); } if (after(S, t, 'L7', 0) && !after(S, t, 'L7', 3)) plate(c, 40, 44, '外の電源が切れたら', '#f8c8c8'); if (after(S, t, 'L7', 2) && b === 'L7') plate(c, 40, 68, '非常用発電機：60〜75秒', '#f8e8b0');
      if (b === 'L8') { plate(c, 40, 44, 'これまで3回', '#f8e8b0'); for (let i = 0; i < 3; i++) if (after(S, t, 'L8', 1)) { const k = eOut(sg(t, at(S, 'L8', 1) + i * 0.4, at(S, 'L8', 1) + i * 0.4 + 0.3)); if (k > 0) TX(c, '✕', 150 + i * 30, 66, '#f8604c', 16, null); } if (after(S, t, 'L8', 3)) plate(c, 40, 92, 'うまくいかず', '#f8c8c8'); }
      return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L9') { const k = sg(t, at(S, 'L9', 0), at(S, 'L9', 2)); powerGraph(c, t, PWR, lerp(0.1, 0.3, k), { marks: [[8, '3:47'], ...(after(S, t, 'L9', 6) ? [[60, '23:10']] : [])] }); if (after(S, t, 'L9', 2)) plate(c, 40, 44, '出力を半分に', '#f8e8b0'); if (after(S, t, 'L9', 4)) plate(c, 40, 68, '電力がまだ必要', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    const k = sg(t, at(S, 'L10', 2), at(S, 'L10', 3) + 0.6); controlRoom(c, t, {}); person(c, OPER, lerp(150, 330, k), 158, { f: k > 0 && k < 1 ? Math.floor(t * 6) % 4 : -1, s: 1.2 }); person(c, OPER2, lerp(-30, 110, k), 158, { f: k > 0 && k < 1 ? Math.floor(t * 6) % 4 : -1, s: 1.2, flip: true }); tag(c, 214, 40, k < 0.5 ? '昼の班' : '夜の班', '#f4ecd8', k < 0.5 ? '#8c6c2c' : '#2c3c6c'); if (after(S, t, 'L10', 4)) plate(c, 40, 44, '十分な引き継ぎなし', '#f8c8c8');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};
KB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L6', 0), 'stamp'); ev(at(S, 'L7', 0), 'snap'); ev(at(S, 'L7', 4), 'whoosh'); for (let i = 0; i < 3; i++) ev(at(S, 'L8', 1) + i * 0.4, 'thud'); ev(at(S, 'L9', 0), 'tick'); ev(at(S, 'L9', 4), 'type'); ev(at(S, 'L10', 2), 'step', 3); ev(at(S, 'L10', 4), 'drip'); };

/* ---- KC: xenon, the power dip at 0:28, the rods pulled out ---- */
const KC = {
  name: '引き抜かれた制御棒', ch: '真夜中', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13']);
    if (b === 'L11') { coreDiag(c, t, { rods: 0.6, xenon: sg(t, at(S, 'L11', 0), lastSe(S)) }); if (after(S, t, 'L11', 2)) plate(c, 40, 44, 'キセノン：反応を弱める', '#e8c8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L12' && !after(S, t, 'L12', 3)) { powerGraph(c, t, PWR, lerp(0.38, 0.5, sg(t, at(S, 'L12', 0), at(S, 'L12', 2))), { marks: [[62, '0:28']] }); if (after(S, t, 'L12', 2)) plate(c, 40, 44, '出力が落ち込む', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    const k = b === 'L12' ? sg(t, at(S, 'L12', 5), lastSe(S)) : 1; const inN = Math.round(lerp(7, 1, k)); coreDiag(c, t, { rods: lerp(0.6, 0.02, k), rodsIn: inN, xenon: 1 });
    if (b === 'L12') plate(c, 40, 44, '制御棒を次々と引き抜く', '#f8e8b0');
    else { if (after(S, t, 'L13', 3)) { controlRoom(c, t, {}); person(c, OPER, 210, 158, { flip: true, s: 1.3 }); person(c, OPER2, 120, 158, { s: 1.3, arm: 'point' }); tag(c, 160, 70, '残りの制御棒は？', '#f4ecd8', '#5c1c14'); plate(c, 40, 44, '運転員は確かめられず', '#c8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; } plate(c, 40, 44, '決まりの数を下回る', '#f8c8c8'); }
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
KC.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L11', 2), 'drip'); ev(at(S, 'L12', 0), 'tick'); ev(at(S, 'L12', 2), 'thud'); for (let i = 0; i < 5; i++) ev(at(S, 'L12', 5) + i * 0.5, 'creak'); ev(at(S, 'L13', 2), 'heart'); };

/* ---- KD (midpoint): steam → power rises → AZ-5 → graphite tips → the bottom surges → the lid flies ---- */
const KD = {
  name: 'AZ-5', ch: '午前1時23分', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17', 'L18', 'L19']);
    if (b === 'L14') { coreDiag(c, t, { rods: 0.02, rodsIn: 1, boil: 0.3 + 0.5 * sg(t, at(S, 'L14', 1), lastSe(S)) }); plate(c, 40, 44, '試験開始', '#f8e8b0'); if (after(S, t, 'L14', 2)) plate(c, 40, 68, '水が、蒸気に', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L15') { if (!after(S, t, 'L15', 4)) { coreDiag(c, t, { rods: 0.02, rodsIn: 1, boil: 1 }); plate(c, 40, 44, '蒸気になると', '#c8d8f8'); if (after(S, t, 'L15', 2)) plate(c, 40, 68, '反応が強まる', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; } powerGraph(c, t, PWR, lerp(0.55, 0.72, sg(t, at(S, 'L15', 4), lastSe(S))), { col: '#f8a040' }); plate(c, 40, 44, '出力が上がり始める', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L16') { const pr = after(S, t, 'L16', 2); controlRoom(c, t, { pressed: pr }); person(c, OPER, 236, 158, { arm: pr ? 'fwd' : null, flip: true, s: 1.3 }); yearFlash(c, t, at(S, 'L16', 0), '1:23:40', 50, 10, '午前'); return { z: 1.1 + 0.3 * sg(t, at(S, 'L16', 1), at(S, 'L16', 2) + 0.4), fx: 256, fy: 136 }; }
    if (b === 'L17') { const k = sg(t, at(S, 'L17', 0), lastSe(S)); coreDiag(c, t, { rods: lerp(0.02, 0.16, k), rodsIn: 0, boil: 1, glowTips: after(S, t, 'L17', 2) }); plate(c, 40, 44, '制御棒、下りる', '#f8e8b0'); if (after(S, t, 'L17', 2)) { plate(c, 40, 68, '先端は、黒鉛', '#e8e8e0'); } return { z: 1.06, fx: 160, fy: 80 }; }
    if (b === 'L18') { const k = sg(t, at(S, 'L18', 0), at(S, 'L18', 2)); coreDiag(c, t, { rods: lerp(0.16, 0.24, k), rodsIn: 0, boil: 1, hotLow: sg(t, at(S, 'L18', 2), at(S, 'L18', 5)) }); if (after(S, t, 'L18', 1)) plate(c, 40, 44, '下の水を、押しのける', '#c8d8f8'); if (after(S, t, 'L18', 4)) plate(c, 40, 68, '下で、反応が急に強まる', '#f8c8c8'); if (after(S, t, 'L18', 6)) stamp(c, t, at(S, 'L18', 6), 200, 112, '止めるはずが', 112, '#c81818'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (!after(S, t, 'L19', 2)) { powerGraph(c, t, PWR, lerp(0.72, 1, sg(t, at(S, 'L19', 0), at(S, 'L19', 1) + 0.5)), { col: '#f86040' }); plate(c, 40, 44, '出力、急上昇', '#f8c8c8'); return { z: 1.03 + 0.02 * Math.sin(t * 30), fx: 160, fy: 100 }; }
    if (!after(S, t, 'L19', 6)) { coreDiag(c, t, { rods: 0.24, rodsIn: 0, boil: 1, hotLow: 1, boom: sg(t, at(S, 'L19', 4), at(S, 'L19', 5) + 0.5) }); if (after(S, t, 'L19', 2)) plate(c, 40, 44, '制御棒が動かない', '#f8c8c8'); return { z: 1.04 + 0.03 * Math.sin(t * 40) * sg(t, at(S, 'L19', 4), at(S, 'L19', 5)), fx: 160, fy: 90 }; }
    plant(c, t, { night: true, burst: true, fire: true, smoke: true }); plate(c, 40, 44, '爆発は2回、との証言', '#f8e8b0');
    return { z: 1.06, fx: 250, fy: 100 };
  }
};
KD.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L14', 1), 'drip'); ev(at(S, 'L14', 2), 'crackle', 3); ev(at(S, 'L15', 4), 'tick'); ev(at(S, 'L16', 0), 'heart'); ev(at(S, 'L16', 2), 'slam'); ev(at(S, 'L16', 2) + 0.2, 'siren'); ev(at(S, 'L17', 1), 'creak'); ev(at(S, 'L18', 2), 'sting'); ev(at(S, 'L18', 6) - 0.05, 'stamp'); ev(at(S, 'L19', 1), 'heart'); ev(at(S, 'L19', 4), 'thunder'); ev(at(S, 'L19', 5), 'thunder'); ev(at(S, 'L19', 6), 'crackle', 3); };
KD.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L16', 0) - 0.6, at(S, 'L16', 2) + 0.6]; };

/* ---- KE: the night after: fires, the missing man, the dosimeters, "the reactor is intact", the firemen, the experts ---- */
const KE = {
  name: '夜明けまで', ch: '夜明けまで', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23', 'BR1', 'L24', 'L25']);
    if (b === 'BR1') { CU(c, t, 'bryukhanov'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L20') { plant(c, t, { night: true, burst: true, fire: after(S, t, 'L20', 1), smoke: true }); if (after(S, t, 'L20', 2)) plate(c, 40, 44, '30か所以上で火事', '#f8c8a8'); return { z: 1.12, fx: 250, fy: 96 }; }
    if (b === 'L21') { bgF(c, '#0c0c10', t); plate(c, 40, 44, 'ヴァレリー・コデムチュク', '#f8e8b0'); shadow(c, OPER, 160, 150, { s: 1.4, col: '#3c4656' }); if (after(S, t, 'L21', 3)) plate(c, 40, 116, '今も、見つかっていない', '#c8c8d0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L22') { bgF(c, '#0c1410', t); R(c, 70, 60, 80, 90, '#3c4c3c'); R(c, 78, 70, 64, 40, '#c8d8b0'); L(c, 110, 106, 110 + Math.cos(-0.2 - (after(S, t, 'L22', 3) ? 2.7 : 1.4)) * 26, 106 + Math.sin(-0.2 - (after(S, t, 'L22', 3) ? 2.7 : 1.4)) * 26, '#1c1c1c', 2); TX(c, '線量計', 84, 118, '#e8e8e0', 12, null);
      if (after(S, t, 'L22', 3)) plate(c, 168, 72, '4レントゲン/時', '#c8f0c8'); if (after(S, t, 'L22', 5)) { plate(c, 168, 100, '実際は', '#f8e8b0'); counterBig(c, t, at(S, 'L22', 6), 168, 124, 20000, '', '#f86040', 1.4); } return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L23') { if (!after(S, t, 'L23', 3)) { plant(c, t, { night: true, burst: true, fire: true, smoke: true }); for (let i = 0; i < 14; i++) R(c, 180 + hash(i) * 120, 150 + hash(i * 3) * 22, 3, 3, i % 3 ? '#4c4c50' : '#8c8c90'); plate(c, 40, 44, '燃料と黒鉛が散らばる', '#f8c8a8'); return { z: 1.1, fx: 240, fy: 130 }; } if (after(S, t, 'L23', 6)) { CU(c, t, 'bryukhanov', { talk: false }); plate(c, 40, 44, '所長ブリュハーノフ', '#f8e8b0'); plate(c, 40, 68, 'モスクワへ電話', '#c8d8f8'); return { z: 1.0, fx: 160, fy: 104 }; } CU(c, t, 'akimov', { talk: false }); plate(c, 40, 44, '班長アキーモフ', '#f8e8b0'); if (after(S, t, 'L23', 5)) plate(c, 40, 68, '「原子炉は無事」', '#c8f0c8'); return { z: 1.0, fx: 160, fy: 104 }; }
    if (b === 'L24') { plant(c, t, { dawn: after(S, t, 'L24', 2), night: !after(S, t, 'L24', 2), burst: true, fire: !after(S, t, 'L24', 2), smoke: true }); for (let i = 0; i < 4; i++) person(c, FIRE, 40 + i * 40, 150, { s: 0.9, f: Math.floor(t * 6 + i) % 4 }); if (after(S, t, 'L24', 2)) plate(c, 40, 44, '朝6時ごろ、まわりの火は消える', '#f8e8b0'); if (after(S, t, 'L24', 3)) plate(c, 40, 68, '炉の中は、燃え続ける', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 120 }; }
    plant(c, t, { burst: true, smoke: true }); yearFlash(c, t, at(S, 'L25', 1), '26日', 216, 10, '午後'); if (after(S, t, 'L25', 2)) plate(c, 40, 44, 'モスクワから専門家', '#c8d8f8'); if (after(S, t, 'L25', 0)) stamp(c, t, at(S, 'L25', 2) + 0.6, 120, 110, '原子炉は壊れている', 150, '#c81818');
    return { z: 1.03, fx: 200, fy: 100 };
  }
};
KE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L20', 0), 'crackle', 4); ev(at(S, 'L21', 3), 'toll'); ev(at(S, 'L22', 3), 'tick'); ev(at(S, 'L22', 6), 'sting'); ev(at(S, 'BR1', 0) - 0.2, 'type'); ev(at(S, 'L24', 0), 'siren'); ev(at(S, 'L25', 2) + 0.55, 'stamp'); };

/* ---- KF: Pripyat: a normal Saturday, a wedding, the buses, empty ---- */
const KF = {
  name: 'プリピャチ', ch: 'プリピャチ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28']);
    if (b === 'L26') { town(c, t, {}); for (let i = 0; i < 5; i++) person(c, RES[i], ((i * 70 + t * 10) % 380) - 30, 146 + (i % 2) * 4, { f: Math.floor(t * 5 + i) % 4, s: 0.95 }); if (after(S, t, 'L26', 5)) { person(c, BRIDE, 140, 148, { s: 1.1 }); person(c, GROOM, 168, 148, { s: 1.1 }); for (let i = 0; i < 10; i++) P(c, 130 + hash(i) * 60, 80 + fr(t * 0.3 + hash(i * 3)) * 60, ['#f8c8d8', '#f8f0a0'][i % 2]); }
      plate(c, 40, 44, 'プリピャチ', '#f8e8b0'); if (after(S, t, 'L26', 3)) plate(c, 40, 68, '何も知らされないまま', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L27') { town(c, t, {}); yearFlash(c, t, at(S, 'L27', 1), '36時間後', 196, 10, '27日 午後'); for (let i = 0; i < 4; i++) person(c, RES[i], 44 + i * 40, 148, { s: 1, arm: 'fwd' }); for (let i = 0; i < 4; i++) R(c, 52 + i * 40, 122, 10, 8, '#8c6c4c'); if (after(S, t, 'L27', 4)) plate(c, 40, 44, '3日分の食料を', '#f8e8b0'); if (after(S, t, 'L27', 5)) plate(c, 40, 68, '3日で帰れると思った', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L28', 0), at(S, 'L28', 2)); town(c, t, { buses: after(S, t, 'L28', 2) ? 0 : 6, move: k * 300, empty: after(S, t, 'L28', 2), dusk: after(S, t, 'L28', 2) });
    counter(c, t, at(S, 'L28', 0), 40, 44, 1100, '台のバス', '#f8e8b0'); if (after(S, t, 'L28', 1)) plate(c, 40, 68, 'およそ4万9千人', '#c8d8f8'); if (after(S, t, 'L28', 2)) yearFlash(c, t, at(S, 'L28', 2), '16:20', 216, 10, '無人に');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
KF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 0), 'wind', 3); ev(at(S, 'L26', 5), 'sparkle'); ev(at(S, 'L27', 1), 'toll'); ev(at(S, 'L28', 0), 'step', 4); ev(at(S, 'L28', 2), 'wind', 4); };

/* ---- KG: helicopters, and the three men in the dark basement ---- */
const KG = {
  name: '地下の水', ch: '封じ込め', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31']);
    if (b === 'L29') { plant(c, t, { burst: true, smoke: true }); for (let i = 0; i < 3; i++) { const x = ((i * 120 + t * 30) % 420) - 60, y = 40 + i * 12; heli(c, x, y, t, { s: 0.8 }); if (Math.abs(x - 260) < 30) for (let k = 0; k < 4; k++) R(c, x - 2 + k, y + 14 + fr(t * 2 + k / 4) * 40, 2, 3, '#c8b080'); } if (after(S, t, 'L29', 2)) plate(c, 40, 44, '砂やホウ素を落とす', '#f8e8b0'); if (after(S, t, 'L29', 4)) counter(c, t, at(S, 'L29', 4), 40, 68, 2200, 'トン（5月10日まで）', '#c8d8f8'); return { z: 1.03, fx: 200, fy: 90 }; }
    if (b === 'L30') { coreDiag(c, t, { rods: 0.24, rodsIn: 0, hotLow: 1, label: false }); R(c, 190, 136, 116, 12, '#2c5c9c'); for (let i = 0; i < 4; i++) R(c, 196 + i * 26, 139 + (i % 2) * 4, 14, 1, '#6c9cd8'); tag(c, 80, 134, '冷却用の水', '#f4ecd8', '#2c5c9c'); if (after(S, t, 'L30', 3)) { for (let i = 0; i < 4; i++) R(c, 206 + i * 22, 138, 6, 4, '#f8a040'); plate(c, 40, 44, '溶けた燃料が届けば', '#f8c8a8'); } if (after(S, t, 'L30', 4)) plate(c, 40, 68, 'さらに大きな爆発', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L31', 2), at(S, 'L31', 3)); basement(c, t, { torch: [lerp(60, 200, k), 100], turn: after(S, t, 'L31', 3) ? (t - at(S, 'L31', 3)) * 2 : 0 }); for (let i = 0; i < 3; i++) person(c, ENG, lerp(20, 150, k) + i * 24, 150, { f: k < 1 ? Math.floor(t * 5 + i) % 4 : -1, s: 1, arm: i === 0 && after(S, t, 'L31', 3) ? 'reach' : null });
    plate(c, 40, 44, 'アナネンコと同僚2人', '#f8e8b0'); if (after(S, t, 'L31', 3)) plate(c, 40, 68, 'バルブを開き、水を抜く', '#c8d8f8'); if (after(S, t, 'L31', 5)) plate(c, 40, 92, '3人とも生還', '#c8f0c8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
KG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 1), 'wind', 4); ev(at(S, 'L29', 3), 'thud'); ev(at(S, 'L30', 3), 'crackle', 2); ev(at(S, 'L31', 2), 'drip'); ev(at(S, 'L31', 2) + 0.5, 'step', 3); ev(at(S, 'L31', 3), 'creak'); ev(at(S, 'L31', 4), 'splash'); ev(at(S, 'L31', 5), 'shine'); };

/* ---- KH: the outside world: Forsmark, the shoes, the wind, Japan ---- */
const KH = {
  name: 'スウェーデン', ch: '1100キロ先', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34']);
    if (b === 'L32') { europe(c, t, { marks: [[...EU.チェルノブイリ, 'チェルノブイリ', RED], ...(after(S, t, 'L32', 3) ? [[...EU.スウェーデン, 'スウェーデン', '#3c5c8c']] : [])] }); if (after(S, t, 'L32', 1)) stamp(c, t, at(S, 'L32', 1), 110, 100, '知らせず', 80, '#5c5c64'); if (after(S, t, 'L32', 3)) { L(c, 222, 112, 104, 54, '#f8e060', 1); plate(c, 40, 116, 'およそ1100キロ', '#f8e8b0'); } return { z: 1.03, fx: 180, fy: 90 }; }
    if (b === 'L33') { bgF(c, '#1c2430', t); R(c, 0, 140, W, 100, '#3c4450'); R(c, 120, 50, 80, 90, '#8c9cac'); R(c, 140, 64, 40, 76, '#2c3440'); const al = after(S, t, 'L33', 3); if (al) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 14); E(c, 160, 46, 8, 8, '#f84c2c'); c.restore(); } person(c, SWE, lerp(40, 150, sg(t, at(S, 'L33', 1), at(S, 'L33', 2) + 0.5)), 150, { f: !al ? Math.floor(t * 5) % 4 : -1, s: 1.2 }); yearFlash(c, t, at(S, 'L33', 0), '4月28日', 216, 62, '朝'); plate(c, 40, 44, 'フォルスマルク原発', '#c8d8f8'); if (al) plate(c, 40, 68, '靴から、放射性物質', '#f8c8c8'); return { z: 1.03 + 0.08 * sg(t, at(S, 'L33', 2), at(S, 'L33', 3) + 0.5), fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L34', 0), lastSe(S)); europe(c, t, { k, marks: [[...EU.チェルノブイリ, 'チェルノブイリ', RED], [...EU.スウェーデン, 'スウェーデン', '#3c5c8c'], ...[]] }); if (after(S, t, 'L34', 6)) tag(c, 250, 130, '日本へも →', '#f4ecd8', '#8c3c3c'); if (after(S, t, 'L34', 1)) { plate(c, 40, 44, '南東から来ている', '#f8e8b0'); } if (after(S, t, 'L34', 3)) plate(c, 40, 68, 'ソ連、事故を認める', '#f8c8c8'); if (after(S, t, 'L34', 7)) plate(c, 40, 116, '日本　5月3日　雨水から', '#c8d8f8');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};
KH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 1) - 0.05, 'stamp'); ev(at(S, 'L32', 3), 'whoosh'); ev(at(S, 'L33', 1), 'step', 3); ev(at(S, 'L33', 3), 'siren'); ev(at(S, 'L34', 0), 'wind', 4); ev(at(S, 'L34', 3), 'toll'); ev(at(S, 'L34', 6), 'rain', 2); };

/* ---- KI: the hospital; Akimov ---- */
const KI = {
  name: 'モスクワの病院', ch: '病院', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'AK1', 'L37']);
    if (b === 'AK1') { CU(c, t, 'akimov'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L35') { ward(c, t, { dim: after(S, t, 'L35', 3) ? 0.3 * sg(t, at(S, 'L35', 3), lastSe(S)) : 0 }); plate(c, 40, 44, 'モスクワの病院', '#f8e8b0'); if (after(S, t, 'L35', 2)) plate(c, 40, 68, '一度は落ち着いたように', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L36') { ward(c, t, { dim: 0.4 }); plate(c, 40, 44, 'アキーモフ', '#f8e8b0'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L36', 0), lastSe(S)), fx: 50, fy: 120 }; }
    bgF(c, '#101418', t); yearFlash(c, t, at(S, 'L37', 1), '5月10日', 216, 10, '事故から15日後'); plate(c, 40, 44, 'アキーモフ、死去', '#c8c8d0'); E(c, 160, 120, 10, 10, '#f8e8b0'); glow(c, 160, 120, 30, 30, '#f8e8b0', 0.3);
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
KI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L35', 0), 'door'); ev(at(S, 'L35', 3), 'heart'); ev(at(S, 'AK1', 0) - 0.3, 'drip'); ev(at(S, 'L37', 1), 'toll'); };

/* ---- KJ: the sarcophagus and the liquidators; the 1986 report; the trial ---- */
const KJ = {
  name: '石棺と裁判', ch: '1986年の報告書', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40']);
    if (b === 'L38') { plant(c, t, { sarc: after(S, t, 'L38', 3), burst: !after(S, t, 'L38', 3) }); if (!after(S, t, 'L38', 3)) for (let i = 0; i < 3; i++) R(c, 230 + i * 20, 140 - sg(t, at(S, 'L38', 1), at(S, 'L38', 3)) * 40, 14, 40, '#7c7c78'); plate(c, 40, 44, after(S, t, 'L38', 3) ? '11月、石棺が完成' : '6月、石棺の工事', '#f8e8b0'); if (after(S, t, 'L38', 5)) plate(c, 40, 68, 'リクビダートル 60万〜80万人', '#c8d8f8'); return { z: 1.03, fx: 240, fy: 110 }; }
    if (b === 'L39') { bgF(c, '#141410', t); yearFlash(c, t, at(S, 'L39', 0), '1986', 216, 10, '8月'); report(c, 50, 50, '国際機関への報告', { year: '1986', w: 132 }); if (after(S, t, 'L39', 6)) stamp(c, t, at(S, 'L39', 6), 220, 110, '運転員の規則違反', 140, '#c81818'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#1c1410', t); R(c, 0, 132, W, 108, '#3c2c1c'); R(c, 120, 60, 80, 40, '#5c3c24'); for (let i = 0; i < 3; i++) person(c, BOSS, 80 + i * 80, 150, { s: 1.1, k: 'b' + i }); ['ブリュハーノフ', 'フォーミン', 'ディアトロフ'].forEach((n, i) => { if (after(S, t, 'L40', i)) tag(c, 50 + i * 80, 80, n, '#f4ecd8', '#3c2c1c'); }); if (after(S, t, 'L40', 4)) stamp(c, t, at(S, 'L40', 4), 160, 60, '禁錮10年', 96, '#c81818');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};
KJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L38', 1), 'clang'); ev(at(S, 'L38', 3), 'thud'); ev(at(S, 'L39', 3), 'type'); ev(at(S, 'L39', 6) - 0.05, 'stamp'); ev(at(S, 'L40', 3), 'gavel'); ev(at(S, 'L40', 4) - 0.05, 'stamp'); };

/* ---- KK: 1991 (the pause before) — the reactor's defect, the false charge, 1983 ---- */
const KK = {
  name: '1991年の報告書', ch: '1991年の報告書', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43']);
    if (b === 'L41') { bgF(c, '#0c0c10', t); yearFlash(c, t, at(S, 'L41', 0), '1991', 216, 10, 'ソ連 特別委員会'); report(c, 60, 50, '再調査の報告書', { year: '1991' }); return { z: 1.03 + 0.05 * sg(t, at(S, 'L41', 0), lastSe(S)), fx: 165, fy: 110 }; }
    if (b === 'L42') { bgF(c, '#0c0c10', t); report(c, 60, 50, '再調査の報告書', { year: '1991' }); if (after(S, t, 'L42', 1)) plate(c, 186, 60, '制御棒の欠陥', '#f8c8c8'); if (after(S, t, 'L42', 2)) plate(c, 186, 88, '当局の怠慢', '#f8c8c8'); if (after(S, t, 'L42', 4)) stamp(c, t, at(S, 'L42', 4), 200, 140, '運転員は濡れ衣', 130, '#3c5c8c'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (!after(S, t, 'L43', 3)) { coreDiag(c, t, { rods: 0.2, rodsIn: 0, hotLow: 0.6 + 0.3 * Math.sin(t * 4) }); plate(c, 40, 44, '止めようとすると強まる', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (!after(S, t, 'L43', 6)) { plant(c, t, {}); yearFlash(c, t, at(S, 'L43', 3), '1983', 216, 10, '4号炉の試運転'); plate(c, 40, 44, 'すでに観測されていた', '#f8e8b0'); return { z: 1.04, fx: 250, fy: 110 }; }
    bgF(c, '#141410', t); report(c, 100, 40, '危険の報告', { year: '1983' }); stamp(c, t, at(S, 'L43', 7), 160, 84, '放置', 80, '#5c5c64'); plate(c, 40, 116, '直さず、教えず', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
KK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 0), 'drop'); ev(at(S, 'L42', 1), 'tick'); ev(at(S, 'L42', 2), 'tick'); ev(at(S, 'L42', 4) - 0.05, 'stamp'); ev(at(S, 'L43', 0), 'heart'); ev(at(S, 'L43', 3), 'toll'); ev(at(S, 'L43', 7) - 0.05, 'stamp'); };
KK.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L41', 0) - 1.4, at(S, 'L42', 4)]; };

/* ---- KL: the death toll (disputed), thyroid cancer, Gorbachev ---- */
const KL = {
  name: '数えきれない影響', ch: '影響', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L44', 'L45', 'L46']);
    if (b === 'L44') { bgF(c, '#141c24', t); plate(c, 40, 44, '死者の数は、決まっていない', '#f8e8b0'); if (after(S, t, 'L44', 3)) plate(c, 40, 72, '早い時期　およそ30人', '#c8d8f8'); if (after(S, t, 'L44', 5)) { const est = [['4千人', 40], ['9千人', 60], ['1万6千人', 80], ['9万3千人', 120], ['数十万人', 200]]; est.forEach(([s, w], i) => { const k = eOut(sg(t, at(S, 'L44', 6) + i * 0.4, at(S, 'L44', 6) + i * 0.4 + 0.4)); if (k <= 0) return; R(c, 60, 96 + i * 10, w * k, 7, '#8c5c4c'); if (k > 0.9) TX(c, s, 66 + w, 92 + i * 10, '#f4ecd8', 12, null); }); } return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L45') { barsAB(c, t, 7, 333, '事故の前 9年', '事故の後 9年', eOut(sg(t, at(S, 'L45', 3), at(S, 'L45', 5) + 0.4)), { suf: '人' }); plate(c, 40, 44, 'ベラルーシ　子どもの甲状腺がん', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#1c1410', t); if (!after(S, t, 'L46', 3)) yearFlash(c, t, at(S, 'L46', 1), '2006', 216, 10, '事故から20年'); plate(c, 40, 44, 'ゴルバチョフ', '#f8e8b0'); if (after(S, t, 'L46', 3)) plate(c, 40, 80, 'チェルノブイリの事故こそが', '#e8e0c8'); if (after(S, t, 'L46', 4)) plate(c, 40, 104, 'ソ連崩壊の、本当の原因', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
KL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L44', 0), 'toll'); for (let i = 0; i < 5; i++) ev(at(S, 'L44', 6) + i * 0.4, 'tick'); ev(at(S, 'L45', 3), 'tick'); ev(at(S, 'L45', 5), 'thud'); ev(at(S, 'L46', 0), 'type'); };

/* ---- KM: the arch (2016) and the empty town ---- */
const KM = {
  name: 'アーチ', ch: 'いま', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L47', 'L48']);
    if (b === 'L47') { plant(c, t, { arch: after(S, t, 'L47', 3), sarc: !after(S, t, 'L47', 3) }); if (!after(S, t, 'L47', 3)) yearFlash(c, t, at(S, 'L47', 0), '2016', 216, 10, '新しいアーチ'); if (after(S, t, 'L47', 4)) plate(c, 40, 44, '高さ108メートル', '#f8e8b0'); if (after(S, t, 'L47', 5)) plate(c, 40, 68, '重さ3万6千トン', '#f8e8b0'); return { z: 1.03, fx: 240, fy: 110 }; }
    if (!after(S, t, 'L48', 3)) { controlRoom(c, t, {}); dim(c, 0.45); plate(c, 40, 44, '知らされていなかった危険', '#f8c8c8'); return { z: 1.1, fx: 258, fy: 136 }; }
    town(c, t, { empty: true, dusk: true }); fogLite(c, t); plate(c, 40, 44, 'プリピャチ　いまも無人', '#c8c8d0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L48', 3), S.dur), fx: 160, fy: 110 };
  }
};
function fogLite(c, t) { c.save(); for (let i = 0; i < 6; i++) { c.globalAlpha = 0.12; E(c, ((i * 70 + t * 6) % 420) - 50, 140 + (i % 3) * 8, 60, 10, '#e8e4dc'); } c.restore(); }
KM.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L47', 3), 'shine'); ev(at(S, 'L48', 0), 'heart'); ev(at(S, 'L48', 3), 'wind', 4); ev(S.tEnd, 'end'); };
KM.bgmTrack = (S, tr) => { tr.fin = 3; };
KM.ending = true;

/* ---- short / TikTok ---- */
const SS1 = { name: 'ボタン', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const pr = after(S, t, 'S1', 4); controlRoom(c, t, { pressed: pr }); person(c, OPER, 236, 158, { arm: pr ? 'fwd' : null, flip: true, s: 1.3 }); plate(c, 56, 44, '午前1時23分', '#f8e8b0'); if (after(S, t, 'S1', 4)) plate(c, 56, 68, '原子炉を止めるボタン', '#f8c8c8'); return { z: 1.02 + 0.06 * sg(t, at(S, 'S1', 3), S.dur), fx: 200, fy: 120 }; } }; // 連絡102: labels stay inside the tall frame
const SST = { name: '爆発', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.4; }, draw(c, t, S) { const k = after(S, t, 'T2', 2); plant(c, t, { night: true, burst: k, fire: k, smoke: k }); plate(c, 40, 44, '数秒後', '#f8e8b0'); return { z: 1.06 + 0.02 * (k ? Math.sin(t * 30) : 0), fx: 250, fy: 100 }; } };
const SS2 = { name: '黒鉛の先', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { coreDiag(c, t, { rods: 0.2, rodsIn: 0, hotLow: 0.7 + 0.3 * Math.sin(t * 4), boil: 1 }); plate(c, 40, 44, 'なぜ、止めるボタンが', '#f8c8c8'); if (after(S, t, 'S2', 2)) plate(c, 40, 68, '知らされていなかったこと', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; } };
