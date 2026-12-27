/* ================= 記録 #048 北陸トンネル火災事故: scenes ================= */
const TIME = (c, t, t0, hm, sub = '') => yearFlash(c, t, t0, hm, 216, 10, sub);

/* ---- KZ: cold open — a night express stopped in the middle of a 14 km tunnel; the diner on fire; the power goes; smoke; why did it stop there? ---- */
const KZ = {
  name: '長いトンネル', ch: '火災', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { tunnelMap(c, t, { pos: 0.45, fire: true }); plate(c, 40, 44, 'なぜ、トンネルの中で', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, S.t3, S.dur), fx: 160, fy: 120 }; }
    if (t > S.t2) { tunnelIn(c, t, { lit: 0, glow: 0.8, train: true, smoke: 0.3 + 0.6 * sg(t, S.t2, S.t3) }); if (after(S, t, 'C2', 0)) plate(c, 40, 44, '架線の電気が止まる', '#f8e8b0'); return { z: 1.03 + 0.04 * sg(t, S.t2, S.t3), fx: 160, fy: 100 }; }
    if (t > S.t1) { tunnelWall(c, t, {}); kitaguni(c, t, 330, 148, { n: 5, dinerAt: 1, fire: 0.7, sleep: true }); plate(c, 40, 44, '食堂車から、火', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 110 }; }
    tunnelIn(c, t, { lit: 0.6, glow: 0.3 * sg(t, at(S, 'C0', 1), at(S, 'C0', 2)), train: true }); if (after(S, t, 'C0', 0)) plate(c, 40, 44, '長さ、およそ14キロ', '#f8e8b0');
    return { z: 1.02 + 0.04 * sg(t, 0, S.t1), fx: 160, fy: 96 };
  }
};

/* ---- KA: 6 Nov 1972 before dawn, Tsuruga, the Hokuriku Main Line; the tunnel 13,870 m, the pride of the railways' engineering ---- */
const KA = {
  name: '北陸トンネル', ch: 'トンネル', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L2', 0)) { tunnelMap(c, t, { len: true, k: eOut(sg(t, at(S, 'L2', 0), at(S, 'L2', 1))) }); plate(c, 40, 44, '1万3870メートル', '#f8e8b0'); if (after(S, t, 'L2', 2)) plate(c, 40, 68, '安全性は、きわめて高い', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    portal(c, t, {}); yearFlash(c, t, at(S, 'L1', 0), '1972', 216, 10, '11月6日'); if (after(S, t, 'L1', 2)) plate(c, 40, 44, '福井県敦賀市', '#f8e8b0'); if (after(S, t, 'L1', 3)) plate(c, 40, 68, '国鉄北陸本線', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L1', 0), at(S, 'L2', 0)), fx: 160, fy: 110 };
  }
};

/* ---- KB: the down express Kitaguni, Osaka to Aomori, 15 cars; about 760 aboard; sleepers in the front cars ---- */
const KB = {
  name: '急行きたぐに', ch: 'きたぐに', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L4', 0)) { tunnelWall(c, t, { lamps: false, scroll: 60 }); kitaguni(c, t, 330, 148, { n: 5, sleep: true, dinerAt: 9 }); counterBig(c, t, at(S, 'L4', 0), 40, 44, 760, '人', '#f8e8b0'); if (after(S, t, 'L4', 1)) plate(c, 40, 92, '寝台車では、多くの人が眠る', '#c8d0e0'); return { z: 1.03, fx: 200, fy: 110 }; }
    portal(c, t, {}); const k = sg(t, at(S, 'L3', 0), lastSe(S)); c.save(); c.beginPath(); c.rect(0, 0, 196, H); c.clip(); kitaguni(c, t, lerp(-20, 200, k), 150, { n: 4, dinerAt: 9 }); c.restore();
    plate(c, 40, 44, '下り急行 きたぐに', '#f8e8b0'); if (after(S, t, 'L3', 1)) plate(c, 40, 68, '大阪発 → 青森行き', '#f8e8b0'); if (after(S, t, 'L3', 3)) plate(c, 40, 92, '15両編成', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 110 };
  }
};

/* ---- KC: car 3, the diner; the smoking room's U-shaped sofa; the electric heater under it, switched on ---- */
const KC = {
  name: '食堂車', ch: '食堂車', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L6', 0)) { dinerInt(c, t, { cut: true, heat: after(S, t, 'L6', 1) ? 1 : 0 }); plate(c, 40, 44, 'ソファの下に、電気暖房', '#f8e8b0'); if (after(S, t, 'L6', 1)) plate(c, 40, 68, '電気が、通っていた', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 140 }; }
    dinerInt(c, t, {}); plate(c, 40, 44, '3号車 食堂車', '#f8e8b0'); if (after(S, t, 'L5', 1)) plate(c, 40, 68, '喫煙室のコの字ソファ', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L5', 0), lastSe(S)), fx: 160, fy: 120 };
  }
};

/* ---- KD: 1:08-09 a passenger sees fire and smells it; 1:13 the train stops in the tunnel by the rules, 5.3 km from the Tsuruga mouth;
   extinguishers and water from the kitchen; the iron kick plate keeps it from the fire ---- */
const KD = {
  name: '出火', ch: '発見', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9']);
    if (b === 'L9') { dinerInt(c, t, { fire: 0.5 + 0.4 * sg(t, at(S, 'L9', 0), lastSe(S)), smoke: 0.4 }); person(c, RAIL, 290, 168, { f: -1, s: 1, arm: 'fwd', flip: true }); plate(c, 40, 44, '消火器と、調理室の水', '#f8e8b0'); if (after(S, t, 'L9', 1)) plate(c, 40, 68, '鉄の板が、火元をふさぐ', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 130 }; }
    if (b === 'L8') { if (t < at(S, 'L8', 2) - 0.2) { tunnelWall(c, t, { scroll: 60 * (1 - sg(t, at(S, 'L8', 0), at(S, 'L8', 1))) }); kitaguni(c, t, 330, 148, { n: 5, dinerAt: 3, fire: 0.3, sleep: true }); TIME(c, t, at(S, 'L8', 0), '1:13', '停止'); plate(c, 40, 44, '決まりどおり、停止', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 110 }; }
      tunnelMap(c, t, { pos: 5.3 / 13.87, fire: true, stopAt: true }); plate(c, 40, 44, '敦賀側の入口から', '#f8e8b0'); return { z: 1.04, fx: 120, fy: 120 }; }
    dinerInt(c, t, { fire: 0.15 + 0.2 * sg(t, at(S, 'L7', 1), lastSe(S)), smoke: 0.15 }); person(c, PASS, 40, 172, { f: -1, s: 1, arm: 'point' }); TIME(c, t, at(S, 'L7', 0), '1:08', 'ごろ'); if (after(S, t, 'L7', 1)) plate(c, 40, 44, '火と、異臭', '#f8c8a0'); if (after(S, t, 'L7', 2)) plate(c, 40, 68, '乗客が車掌に知らせる', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* ---- KE: 1:21 cutting the burning car away (two places, by the rules); 1:28 the phone to Imajo; 1:34 the first cut; 1:50 the second — about 40 minutes ---- */
const KE = {
  name: '切り離し', ch: '切り離し', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13']);
    if (b === 'L11') { tunnelPhone(c, t, { man: RAIL2, smoke: 0.2 }); TIME(c, t, at(S, 'L11', 0), '1:28', 'ごろ'); plate(c, 40, 44, '今庄駅に、通報', '#f8e8b0'); return { z: 1.04, fx: 190, fy: 100 }; }
    const g1 = b === 'L12' || b === 'L13', g2 = b === 'L13';
    tunnelWall(c, t, {}); dim(c, 0.15); kitaguni(c, t, 360, 148, { n: 6, dinerAt: 2, fire: 0.6, gaps: [g2 ? 2 : -1, g1 ? 3 : -1].filter(x => x >= 0) });
    if (!g1) { person(c, RAIL, 100, 168, { f: Math.floor(t * 3) % 2, s: 0.9, arm: 'dig' }); TIME(c, t, at(S, 'L10', 0), '1:21', 'ごろ'); plate(c, 40, 44, '燃える車両を切り離す', '#f8e8b0'); if (after(S, t, 'L10', 2)) plate(c, 40, 68, '決まりに従った手順', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (!g2) { TIME(c, t, at(S, 'L12', 0), '1:34', 'ごろ'); plate(c, 40, 44, '1か所めが終わる', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    TIME(c, t, at(S, 'L13', 0), '1:50', 'ごろ'); plate(c, 40, 44, '2か所めが終わる', '#f8e8b0'); if (after(S, t, 'L13', 1)) plate(c, 40, 68, '切り離しに、約40分', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* ---- KF: 1:52 moving the front cars — the arc between catenary and gutter, the power cut; the train cannot move;
   the pilot driver phones again and again; the dispatchers keep the power off for fear of melting wires and shocks ---- */
const KF = {
  name: '送電停止', ch: '停電', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17']);
    if (b === 'L17') { if (t < at(S, 'L17', 2) - 0.2) { tunnelPhone(c, t, { man: RAIL, smoke: 0.4 }); plate(c, 40, 44, '送電の再開を、何度も', '#f8e8b0'); return { z: 1.04, fx: 190, fy: 100 }; } dispatchRoom(c, t, { no: after(S, t, 'L17', 3) }); plate(c, 40, 44, '指令：焼け切れ・感電の危険', '#f8e8b0'); if (after(S, t, 'L17', 3)) plate(c, 40, 68, '送電は、止めたまま', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 110 }; }
    if (b === 'L16') { tunnelWall(c, t, {}); dim(c, 0.45); kitaguni(c, t, 330, 148, { n: 5, lit: false, gaps: [] }); plate(c, 40, 44, '自分の力では、出られない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L15') { arcShot(c, t, { arc: !after(S, t, 'L15', 2), smoke: 1, dead: after(S, t, 'L15', 2) }); plate(c, 40, 92, '架線と、壁の樋', '#f8e8b0'); if (after(S, t, 'L15', 2)) plate(c, 40, 116, '送電停止', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 70 }; }
    tunnelWall(c, t, {}); dim(c, 0.2); kitaguni(c, t, 330 + 4 * sg(t, at(S, 'L14', 1), lastSe(S)), 148, { n: 5, gaps: [] }); TIME(c, t, at(S, 'L14', 0), '1:52', 'ごろ'); plate(c, 40, 44, '前の車両を動かす', '#f8e8b0');
    return { z: 1.03, fx: 200, fy: 120 };
  }
};

/* ---- KG: darkness — the tunnel lights normally off; no master switch: 680 lights, 500 switches; walking out through the smoke from the middle ---- */
const KG = {
  name: '暗闇と煙', ch: '暗闇', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    if (b === 'L20') { if (t < at(S, 'L20', 2) - 0.2) { tunnelIn(c, t, { lit: 0.1, smoke: 0.7, walk: 7 }); plate(c, 40, 44, '救助を待つか、歩くか', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 140 }; } tunnelMap(c, t, { pos: 5.3 / 13.87, fire: true }); plate(c, 40, 44, 'トンネルの、ほぼ真ん中', '#f8c8c8'); if (after(S, t, 'L20', 3)) plate(c, 40, 68, '歩いて出るには、遠すぎる', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L19') { switchBoard(c, t, sg(t, at(S, 'L19', 1), lastSe(S)) * 0.4); plate(c, 40, 44, '照明680個・スイッチ500個', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 40, 68, 'ひとつずつ、入れる', '#c8d0e0'); return { z: 1.03, fx: 160, fy: 100 }; }
    tunnelIn(c, t, { lit: 0, smoke: 0.5 + 0.3 * sg(t, at(S, 'L18', 0), lastSe(S)), glow: 0.4, train: true }); plate(c, 40, 44, '煙が満ちていく', '#f8e8b0'); if (after(S, t, 'L18', 1)) plate(c, 40, 68, '照明は、ふだん消されていた', '#f8c8a0');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L18', 0), lastSe(S)), fx: 160, fy: 100 };
  }
};

/* ---- KH: the up express Tateyama 3 held at the signal box inside; creeps on; finds people walking; stops, doors open, 225 rescued; smoke, backs out ---- */
const KH = {
  name: '立山3号', ch: '上り列車', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23', 'L24']);
    if (b === 'L24') { tunnelWall(c, t, {}); dim(c, 0.3); tateyama(c, t, 60 + 120 * sg(t, at(S, 'L24', 1), lastSe(S)), 148, {}); for (let i = 0; i < 8; i++) { const u = (t * 0.1 + i / 8) % 1; c.save(); c.globalAlpha = 0.3; E(c, 20 + hash(i) * 120, 70 + u * 60, 40, 14, '#3c3c40'); c.restore(); } plate(c, 40, 44, 'これ以上は、危ない', '#f8e8b0'); if (after(S, t, 'L24', 1)) plate(c, 40, 68, '後ろへ走り、トンネルを出る', '#c8d0e0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L23') { tunnelWall(c, t, { lamps: false }); dim(c, 0.2); tateyama(c, t, 60, 148, { open: true }); walkers(c, t, 6, 168, 20, 100, { shirt: true }); counterBig(c, t, at(S, 'L23', 1), 40, 44, 225, '人', '#f8e8b0'); plate(c, 40, 92, 'ドアを開けて、救う', '#c8d8f8'); return { z: 1.03, fx: 120, fy: 120 }; }
    if (b === 'L22') { tunnelIn(c, t, { lit: 0.2, smoke: 0.3, walk: 5 }); plate(c, 40, 44, '逃げてきた乗客', '#f8e8b0'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L22', 0), lastSe(S)), fx: 160, fy: 150 }; }
    if (t < at(S, 'L21', 2) - 0.2) { tunnelMap(c, t, { pos: 5.3 / 13.87, fire: true, tate: true }); plate(c, 40, 44, '上り線の急行 立山3号', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 120 }; }
    tunnelWall(c, t, { lamps: true }); tateyama(c, t, 60, 148, { head: true }); plate(c, 40, 44, '信号場で、止められる', '#f8e8b0');
    return { z: 1.03, fx: 120, fy: 120 };
  }
};

/* ---- KI: the fire brigades told at 1:51 / 2:07; the motor car refused at first ("the bureau must approve"); rescue trains bring many out,
   but cannot reach the burning train; nothing to fight the fire with — wait for it to burn out ---- */
const KI = {
  name: '救助', ch: '救助', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27', 'L28']);
    if (b === 'L28') { tunnelIn(c, t, { lit: 0.1, glow: 0.9, smoke: 0.8 }); plate(c, 40, 44, '消火器のほかに、設備はない', '#f8e8b0'); if (after(S, t, 'L28', 2)) plate(c, 40, 68, '自然に消えるのを、待つ', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L27') { tunnelWall(c, t, { lamps: true }); tateyama(c, t, 40 + 30 * Math.sin(t * 0.2), 148, { open: true, lit: true }); person(c, FIREMAN, 250, 168, { f: -1, s: 1, flip: true }); person(c, FIREMAN, 280, 168, { f: -1, s: 1, flip: true }); plate(c, 40, 44, '救援の列車', '#f8e8b0'); if (after(S, t, 'L27', 1)) plate(c, 40, 68, '火元の列車には、近づけない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L26') { portal(c, t, { smoke: 0.6 }); person(c, FIREMAN, 80, 196, { f: -1, s: 1.2, arm: 'point' }); person(c, RAIL, 230, 196, { f: -1, s: 1.2, flip: true }); plate(c, 40, 44, 'モーターカーを出して', '#f8e8b0'); if (after(S, t, 'L26', 1)) plate(c, 40, 68, '「管理局の許可がいる」', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 150 }; }
    bgF(c, '#0c1018', t); const x0 = 50, x1 = 270, y = 100, k = sg(t, at(S, 'L25', 0), at(S, 'L25', 2));
    R(c, x0, y, x1 - x0, 6, '#2c2c34'); R(c, x0, y, (x1 - x0) * k, 6, '#c83c2c'); E(c, x0, y + 3, 5, 5, '#f8e8b0'); TX(c, '1:09', x0 - 18, y + 12, '#f8e8b0', 16, null); TX(c, '出火', x0 - 16, y + 30, '#f8c8a0', 16, '#000000');
    const m = (hm, xx, lbl) => { L(c, xx, y - 4, xx, y - 18, '#f8e8b0'); TX(c, hm, xx - 18, y + 12, '#f8e8b0', 16, null); TX(c, lbl, xx - 30, y + 30, '#c8d0e0', 16, '#000000'); };
    if (after(S, t, 'L25', 0)) m('1:51', lerp(x0, x1, 0.7), '敦賀側'); if (after(S, t, 'L25', 1)) m('2:07', x1, '今庄側'); plate(c, 40, 44, after(S, t, 'L25', 2) ? '出火から、1時間近く' : '消防への知らせ', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- KJ: 9:30 the fire burns out — 8 and a half hours; 10 and a half to bring everyone out; 30 dead (one the pilot driver), 714 hurt; 29 by CO;
   a week later, one passenger found left in the tunnel (shown only as words) ---- */
const KJ = {
  name: '鎮火', ch: '鎮火', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32']);
    if (b === 'L32') { tunnelIn(c, t, { lit: 0.8 }); dim(c, 0.5); plate(c, 40, 44, '1週間後', '#f8e8b0'); plate(c, 40, 68, '置き去りにされていた', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L31') { portal(c, t, { morning: true, smoke: 0.2 }); dim(c, 0.55); plate(c, 40, 44, '30人のうち29人', '#f8e8b0'); if (after(S, t, 'L31', 1)) plate(c, 40, 68, '一酸化炭素中毒', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L30') { portal(c, t, { morning: true, smoke: 0.3, amb: true }); dim(c, 0.55); if (after(S, t, 'L30', 2)) { counterBig(c, t, at(S, 'L30', 2), 40, 44, 714, '人', '#f8e8b0'); plate(c, 40, 92, 'けがをした人', '#f8e8b0'); } else { counterBig(c, t, at(S, 'L30', 0), 40, 44, 30, '人', '#f8c8c8'); if (after(S, t, 'L30', 1)) plate(c, 40, 92, 'うち1人は、指導機関士', '#f8e8b0'); } return { z: 1.02, fx: 160, fy: 100 }; }
    portal(c, t, { morning: true, smoke: 0.6 * (1 - sg(t, at(S, 'L29', 0), lastSe(S)) * 0.6), amb: true }); TIME(c, t, at(S, 'L29', 0), '9:30', 'ごろ'); plate(c, 40, 44, '出火から、約8時間半', '#f8e8b0'); if (after(S, t, 'L29', 2)) plate(c, 40, 68, '救出まで約10時間半', '#f8e8b0');
    return { z: 1.02 + 0.02 * sg(t, at(S, 'L29', 0), lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- KK: the turn — why the fire: three expert reports; the court's account: the heater added in 1962, fixed only at both ends, shaking;
   screw and nut, no washer; switched on ~50 min before, the joint above 1,100 C; the 3 cm rule broken, wire on the floor; the floor chars and burns;
   the diner second-lowest of six grades for flammability ---- */
const KK = {
  name: '火の原因', ch: '真相', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34', 'L35', 'L36', 'L37', 'L38', 'L39', 'L40']);
    if (b === 'L40') { if (t < at(S, 'L40', 1) - 0.2) { scale6(c, t); plate(c, 40, 44, '6段階の下から2番目', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; } dinerInt(c, t, { fire: 1, smoke: 0.6 }); plate(c, 40, 44, '車両ごと、火に包まれる', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L39') { faultDiag(c, t, { stage: after(S, t, 'L39', 2) ? 4 : 3, k: sg(t, at(S, 'L39', 2), lastSe(S)) }); plate(c, 40, 44, '木の床が、炭のように', '#f8e8b0'); if (after(S, t, 'L39', 2)) plate(c, 40, 68, 'ソファの下の床から、火', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 130 }; }
    if (b === 'L38') { faultDiag(c, t, { stage: 3 }); plate(c, 40, 44, '床から3cm以上はなす決まり', '#f8e8b0'); if (after(S, t, 'L38', 1)) plate(c, 40, 68, '実際は、床にふれていた', '#f8c8c8'); return { z: 1.04, fx: 200, fy: 120 }; }
    if (b === 'L37') { faultDiag(c, t, { stage: after(S, t, 'L37', 1) ? 2 : 1 }); plate(c, 40, 44, '火が出る約50分前、通電', '#f8e8b0'); return { z: 1.04, fx: 220, fy: 100 }; }
    if (b === 'L36') { faultDiag(c, t, { stage: 1 }); plate(c, 40, 44, 'ビスとナットだけ', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 68, '揺れのたびに、ゆるむ', '#f8c8a0'); return { z: 1.06, fx: 226, fy: 100 }; }
    if (b === 'L35') { faultDiag(c, t, { stage: 0 }); yearFlash(c, t, at(S, 'L35', 0), '1962', 216, 10, 'あとから'); plate(c, 40, 44, '後付けの電気暖房', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 110 }; }
    if (b === 'L34') { bgF(c, '#1c1814', t); for (let i = 0; i < 3; i++) { const x = 70 + i * 66; R(c, x, 94, 50, 66, '#ece4cc'); for (let k = 0; k < 5; k++) R(c, x + 6, 104 + k * 9, 36 - (k % 2) * 10, 2, '#5c5448'); if (i === 2 && after(S, t, 'L34', 1)) { c.save(); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.strokeRect(x - 3, 91, 56, 72); c.restore(); } } plate(c, 40, 44, '鑑定書は、3通', '#f8e8b0'); if (after(S, t, 'L34', 1)) plate(c, 40, 68, '裁判所が、筋が通るとした流れ', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    dinerInt(c, t, { cut: true, heat: 1 }); dim(c, 0.4); plate(c, 40, 44, '火は、なぜ出たのか', '#f8c8c8');
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L33', 0), lastSe(S)), fx: 160, fy: 150 };
  }
};

/* ---- KL: the warnings — 1967 the Tsuruga fire station asked for life-saving gear and breathing sets; the "no fires in electrified tunnels" line, set aside;
   1969 the Nihonkai fire: the crew drove out and put it out, nobody hurt; the handbook never rewritten ---- */
const KL = {
  name: '警告', ch: '警告', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43', 'L44', 'L45']);
    if (b === 'L45') { bgF(c, '#1c1814', t); R(c, 110, 76, 100, 74, '#ece4cc'); R(c, 110, 76, 100, 20, '#5c4c3c'); TX(c, '手引き', 136, 78, '#f4ecd8', 16, null); for (let k = 0; k < 5; k++) R(c, 120, 104 + k * 9, 80 - (k % 2) * 20, 2, '#5c5448'); plate(c, 40, 44, '書き直されないまま', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L44') { const k = sg(t, at(S, 'L44', 1), at(S, 'L44', 3)); portal(c, t, { smoke: 0.3 }); c.save(); c.beginPath(); c.rect(196, 0, W, H); c.clip(); coach(c, lerp(150, 340, k), 150, { lit: true, diner: true, fire: 0.4 * (1 - k), t }); c.restore(); yearFlash(c, t, at(S, 'L44', 0), '1969', 216, 10, '寝台特急 日本海'); if (after(S, t, 'L44', 2)) plate(c, 40, 44, '外で、消した', '#c8d8f8'); if (after(S, t, 'L44', 3)) plate(c, 40, 68, '死傷者は、なし', '#c8d8f8'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L43') { letter1967(c, t, { aside: after(S, t, 'L43', 2), sign: true }); plate(c, 40, 120, '申し入れは、取り上げられず', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L42') { letter1967(c, t, {}); yearFlash(c, t, at(S, 'L42', 0), '1967', 216, 10, '申し入れ'); if (after(S, t, 'L42', 1)) plate(c, 40, 44, '敦賀の消防署', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 40, 68, '救命の道具と呼吸器を', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    tunnelIn(c, t, { lit: 0 }); dim(c, 0.3); plate(c, 40, 44, '警告は、出ていた', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L41', 0), lastSe(S)), fx: 160, fy: 100 };
  }
};

/* ---- KM: the trial — driver and conductor charged; 1980 Fukui District Court: not guilty; "kept to the rules and did their best"; no senior official held to account ---- */
const KM = {
  name: '裁判', ch: '裁判', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L47', 0)) { courtRoom(c, t); plate(c, 40, 44, '決まりを守り、最善を尽くした', '#f8e8b0'); if (after(S, t, 'L47', 2)) plate(c, 40, 116, '幹部の責任は、問われず', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 90 }; }
    courtRoom(c, t); yearFlash(c, t, at(S, 'L46', 2), '1980', 216, 10, '福井地裁'); plate(c, 40, 44, '機関士と専務車掌', '#f8e8b0'); if (after(S, t, 'L46', 3)) plate(c, 40, 116, '無罪', '#c8d8f8');
    return { z: 1.03, fx: 160, fy: 90 };
  }
};

/* ---- KN: 1974 the world's first burn test with a moving car in a tunnel; the rule changed: do not stop, drive out; flame-resistant cars; tunnel lights always on ---- */
const KN = {
  name: '燃焼実験', ch: '教訓', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L50', 0)) { tunnelIn(c, t, { lit: 1 }); plate(c, 40, 44, '燃えにくい車両へ', '#c8d8f8'); if (after(S, t, 'L50', 1)) plate(c, 40, 68, '照明は、いつも点ける', '#c8d8f8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L50', 0), lastSe(S)), fx: 160, fy: 100 }; }
    burnTest(c, t, sg(t, at(S, 'L48', 0), at(S, 'L49', 3))); if (!after(S, t, 'L49', 0)) { yearFlash(c, t, at(S, 'L48', 0), '1974', 216, 10, '燃焼実験'); plate(c, 40, 44, '走る車両を燃やす実験', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    plate(c, 40, 44, '止まらず、走って出る', '#c8d8f8'); if (after(S, t, 'L49', 2)) plate(c, 40, 68, '決まりは、改められた', '#c8d8f8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* ---- KO: the memorial on the Tsuruga side; the closing question ---- */
const KO = {
  name: '慰霊碑', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    if (after(S, t, 'L52', 0)) { tunnelIn(c, t, { lit: 0.2 * (1 - sg(t, at(S, 'L52', 2), lastSe(S))) }); if (after(S, t, 'L52', 0)) plate(c, 40, 44, '罪に、問われなかった', '#f8e8b0'); if (after(S, t, 'L52', 1)) plate(c, 40, 68, '決まりは、何を守るため', '#f8c8a0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L52', 0), S.dur), fx: 160, fy: 100 }; }
    memorial(c, t); plate(c, 40, 44, '敦賀側の慰霊碑', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '長いトンネル', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (after(S, t, 'S1', 2)) { tunnelWall(c, t, {}); kitaguni(c, t, 330, 148, { n: 5, dinerAt: 1, fire: 0.7, sleep: true }); plate(c, 40, 44, '食堂車から、火', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 110 }; } tunnelIn(c, t, { lit: 0.5, train: true, glow: 0.4 }); yearFlash(c, t, 0.2, '1972', 216, 10, '11月6日'); if (after(S, t, 'S1', 0)) plate(c, 40, 44, '長さ14キロのトンネル', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SST = { name: '決まり', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { if (after(S, t, 'T3', 2)) { tunnelIn(c, t, { lit: 0, smoke: 0.7, walk: 5 }); plate(c, 40, 44, '照明は、ふだん消されていた', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 140 }; } portal(c, t, { morning: true, smoke: 0.4 }); dim(c, 0.55); counterBig(c, t, at(S, 'T3', 0), 110, 60, 30, '人', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 90 }; }
  if (after(S, t, 'T2', 3)) { tunnelMap(c, t, { pos: 5.3 / 13.87, fire: true }); plate(c, 40, 44, 'トンネルの、ほぼ真ん中', '#f8c8c8'); return { z: 1.04, fx: 140, fy: 120 }; }
  tunnelWall(c, t, {}); kitaguni(c, t, 330, 148, { n: 5, dinerAt: 3, fire: 0.4 }); plate(c, 40, 44, '火が出たら、その場で止まる', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 110 }; } };
const SS2 = { name: 'なぜ', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { tunnelIn(c, t, { lit: 0, glow: 0.7, train: true, smoke: 0.5 }); if (after(S, t, 'S2', 0)) plate(c, 40, 44, '列車は、なぜ止まったのか', '#f8e8b0'); if (after(S, t, 'S2', 2)) plate(c, 40, 68, '答えは、決まりの中に', '#f8c8a0'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };

KO.ending = true;
[KZ, KA, KB, KC, KD, KE, KF, KG, KH, KI, KJ, KK, KL, KM, KN, KO, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
