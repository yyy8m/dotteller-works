/* ================= 記録 #050 アポロ13号: scenes ================= */
const TIME = (c, t, t0, hm, sub = '') => yearFlash(c, t, t0, hm, 216, 10, sub);

/* ---- AZ: cold open — 13 April 1970, 320,000 km out; a jolt; "Houston, we've had a problem"; the oxygen tank; the gauge falling; can three men get home? ---- */
const AZ = {
  name: '宇宙の衝撃', ch: '事故', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { space(c, t, { earth: [70, 170, 26], moon: [270, 60, 12] }); apollo(c, t, 170, 112, 0.8, { vent: true, bay: true }); plate(c, 40, 44, '3人は、帰れるのか', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, S.t3, S.dur), fx: 160, fy: 120 }; }
    if (t > S.t2) { if (after(S, t, 'C2', 2)) { o2Gauge(c, t, { v1: 0.7 - 0.4 * sg(t, at(S, 'C2', 2), S.t3), v2: 0 }); plate(c, 40, 44, '酸素の残りが、減っていく', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; } tankDiag(c, t, { burst: sg(t, S.t2, S.t2 + 1.4) }); plate(c, 40, 44, '酸素タンクが、爆発', '#f8c8a0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (t > S.t1) { lmCabin(c, t, { three: true }); plate(c, 40, 44, '「ヒューストン、', '#f8e8b0'); plate(c, 40, 68, '何か問題が発生したようだ」', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    space(c, t, { earth: [60, 180, 22] }); const jolt = after(S, t, 'C0', 2); const sh = jolt ? Math.sin(t * 50) * 2 * (1 - sg(t, at(S, 'C0', 2), at(S, 'C0', 2) + 1.2)) : 0;
    apollo(c, t, 170 + sh, 110, 0.9, { burst: jolt ? sg(t, at(S, 'C0', 2), at(S, 'C0', 2) + 1.4) : 0, vent: jolt });
    yearFlash(c, t, at(S, 'C0', 0), '1970', 216, 10, '4月13日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '地球から32万キロ', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, 0, S.t1), fx: 170, fy: 110 };
  }
};

/* ---- AA: 11 April 1970, 13:13 CST, launch from KSC; the third moon landing, Fra Mauro; the crew Lovell, Swigert, Haise ---- */
const AA = {
  name: '打ち上げ', ch: '打ち上げ', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { crewRow(c, t, { swap: true }); const n = ['ラヴェル', 'スワイガート', 'ヘイズ']; for (let i = 0; i <= Math.min(2, Math.floor(sg(t, at(S, 'L3', 0), at(S, 'L3', 3)) * 3)); i++) { const w = n[i].length * 16; tag(c, Math.max(4, 60 + i * 100 - w / 2), 64, n[i]); } return { z: 1.02, fx: 160, fy: 120 }; }
    if (b === 'L2') { space(c, t, { earth: [40, 200, 40] }); moonDisc(c, 210, 120, 60); const k = after(S, t, 'L2', 3); if (k) { E(c, 196, 130, 6, 6, '#f8e060'); glow(c, 196, 130, 14, 14, '#f8e060', 0.5); } plate(c, 40, 44, '3度目の月着陸', '#f8e8b0'); if (k) plate(c, 40, 68, 'フラ・マウロ高地', '#f8e060'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L2', 0), at(S, 'L3', 0)), fx: 200, fy: 120 }; }
    const k = sg(t, at(S, 'L1', 2), at(S, 'L2', 0)); launchPad(c, t, { lift: k }); yearFlash(c, t, at(S, 'L1', 0), '1970', 216, 10, '4月11日'); if (after(S, t, 'L1', 1)) plate(c, 40, 44, '中部時間 13時13分', '#f8e8b0'); if (after(S, t, 'L1', 3)) plate(c, 40, 68, 'ケネディ宇宙センター', '#f8e8b0');
    return { z: 1.02 + 0.03 * k, fx: 176, fy: 110 - k * 30 };
  }
};

/* ---- AB: Swigert was the backup; two days before, a backup man caught measles from his child; Mattingly had no immunity — swapped ---- */
const AB = {
  name: '交替', ch: '交替', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    const f = b === 'L5' ? sg(t, at(S, 'L5', 1), at(S, 'L5', 2)) : null;
    crewRow(c, t, { flip: f, swap: f != null && f >= 0.5 });
    if (b === 'L5') { plate(c, 40, 44, '免疫がなかった', '#f8e8b0'); if (f < 0.5) tag(c, 96, 66, 'マッティングリー'); else tag(c, 112, 66, 'スワイガート', '#f8e060'); return { z: 1.03, fx: 160, fy: 110 }; }
    plate(c, 40, 44, after(S, t, 'L4', 4) ? 'はしかを、うつされた' : after(S, t, 'L4', 2) ? '発射の2日前' : 'もともとは、予備の飛行士', after(S, t, 'L4', 4) ? '#f8c8a0' : '#f8e8b0'); tag(c, 96, 66, 'マッティングリー');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- AC: the three parts — Odyssey (the command module), the service module (oxygen, power), Aquarius (the lunar module) ---- */
const AC = {
  name: '3つの部分', ch: '宇宙船', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const k = after(S, t, 'L6', 5) ? 3 : after(S, t, 'L6', 3) ? 2 : after(S, t, 'L6', 1) ? 1 : 0;
    modulesDiag(c, t, k);
    if (k === 0) plate(c, 40, 44, '宇宙船は、3つの部分', '#f8e8b0');
    if (k >= 1) plate(c, 40, 44, '司令船 オディッセイ', '#f8e8b0');
    if (k >= 2) plate(c, 40, 68, '機械船（酸素・電気）', '#c8d8f8');
    if (k >= 3) plate(c, 40, 92, '着陸船 アクエリアス', '#f8d880');
    return { z: 1.02, fx: 160, fy: 130 };
  }
};

/* ---- AD: the second stage's centre engine stopped two minutes early; the four outer engines burned longer; on to the moon ---- */
const AD = {
  name: '中央エンジン', ch: '不具合', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8']);
    if (b === 'L8' && after(S, t, 'L8', 2)) { space(c, t, { earth: [40, 190, 50], moon: [280, 60, 14] }); apollo(c, t, 120 + 60 * sg(t, at(S, 'L8', 2), lastSe(S)), 110, 0.8, {}); plate(c, 40, 44, '宇宙船は、月へ', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 110 }; }
    engines5(c, t, { out: after(S, t, 'L7', 3), shake: !after(S, t, 'L7', 3) && after(S, t, 'L7', 1) });
    if (b === 'L8') { plate(c, 40, 44, 'まわりの4基が、長く燃えて補う', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    plate(c, 40, 44, '第2段ロケット', '#f8e8b0'); if (after(S, t, 'L7', 3)) plate(c, 40, 68, '真ん中のエンジンが、止まる', '#f8c8a0'); if (after(S, t, 'L7', 4)) plate(c, 40, 116, '予定より2分早く', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- AE: about 46h40m in, tank 2's gauge goes odd; they stir the tank to find out why; a spark from a damaged wire — the tank explodes ---- */
const AE = {
  name: '攪拌', ch: '爆発', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L11') { const t0 = at(S, 'L11', 2); tankDiag(c, t, { spin: true, bare: true, spark: after(S, t, 'L11', 1) && t < t0, burst: t > t0 ? sg(t, t0, t0 + 1.6) : 0 }); plate(c, 40, 44, '傷んだ電線から、火花', '#f8c8a0'); if (t > t0) plate(c, 40, 68, '酸素タンクは、爆発', '#f84040'); return { z: 1.03 + (t > t0 ? 0.04 * Math.sin(t * 40) * (1 - sg(t, t0, t0 + 0.8)) : 0), fx: 230, fy: 100 }; }
    if (b === 'L10') { tankDiag(c, t, { spin: after(S, t, 'L10', 1) }); plate(c, 40, 44, 'タンクの中を、かき混ぜる', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    o2Gauge(c, t, { odd: after(S, t, 'L9', 2) }); plate(c, 40, 44, '打ち上げから46時間40分', '#f8e8b0'); if (after(S, t, 'L9', 2)) plate(c, 40, 68, '2つめのタンクの計器が、おかしい', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- AF: the blast damaged tank 1 too; hours until the SM's oxygen is gone; they thought a meteoroid hit them; the cause known two months later ---- */
const AF = {
  name: '酸素', ch: '酸素', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13']);
    if (b === 'L13') { space(c, t, { earth: [60, 190, 24] }); apollo(c, t, 190, 110, 0.9, { vent: true, bay: true }); const mx = lerp(320, 220, sg(t, at(S, 'L13', 0), at(S, 'L13', 1))); if (!after(S, t, 'L13', 2)) { R(c, mx, 80, 3, 3, '#c8c8c0'); L(c, mx + 3, 81, mx + 24, 78, '#8c8c8c', 1); } plate(c, 40, 44, '小さな天体が、ぶつかった？', '#f8e8b0'); if (after(S, t, 'L13', 2)) plate(c, 40, 68, '原因がわかったのは、2か月後', '#c8d8f8'); return { z: 1.03, fx: 180, fy: 110 }; }
    o2Gauge(c, t, { v1: 0.8 - 0.6 * sg(t, at(S, 'L12', 0), lastSe(S)), v2: 0 }); plate(c, 40, 44, 'もう1つのタンクも、傷つく', '#f8c8a0'); if (after(S, t, 'L12', 3)) plate(c, 40, 68, '数時間後には、空に', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- AG (midpoint turn): no landing now; the CM's oxygen and batteries only for re-entry, about 10 hours; Houston: shut the CM down, move to the LM;
   a drill never meant to be used; the little lander becomes the lifeboat ---- */
const AG = {
  name: '救命ボート', ch: '着陸船へ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17', 'L18']);
    if (b === 'L18') { space(c, t, { earth: [60, 190, 24] }); apollo(c, t, 150, 110, 1.1, { bay: true, dark: true }); glow(c, 150 + 48 * 1.1, 110, 30, 24, '#f8d880', 0.3 + 0.1 * Math.sin(t * 2)); plate(c, 40, 44, '小さな着陸船が、', '#f8e8b0'); if (after(S, t, 'L18', 1)) plate(c, 40, 68, '3人の救命ボートに', '#f8d880'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L18', 0), S.dur), fx: 200, fy: 110 }; }
    if (b === 'L17') { lmCabin(c, t, {}); plate(c, 40, 44, '訓練では、何度も', '#f8e8b0'); if (after(S, t, 'L17', 1)) plate(c, 40, 68, '本当に行う日が来るとは', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L16') { missionCtl(c, t, { stand: true, point: after(S, t, 'L16', 2), alarm: true }); plate(c, 40, 44, 'ヒューストン', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 40, 68, '司令船を止め、着陸船へ移れ', '#f8e060'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L15') { space(c, t, {}); apollo(c, t, 236, 96, 1.4, { noSM: true, noLM: true }); plate(c, 40, 44, '司令船の酸素と電池', '#f8e8b0'); if (after(S, t, 'L15', 2)) plate(c, 40, 68, '大気に戻るときのためのもの', '#f8e8b0'); if (after(S, t, 'L15', 4)) plate(c, 40, 116, 'およそ10時間分', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 110 }; }
    space(c, t, { moon: [230, 120, 50] }); xMark(c, 216, 130, 12); plate(c, 40, 44, '月への着陸は、不可能に', '#f8c8a0'); if (after(S, t, 'L14', 2)) plate(c, 40, 68, 'すぐに地球へ帰す', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L14', 0), at(S, 'L15', 0)), fx: 200, fy: 120 };
  }
};

/* ---- AH: two ways home — turn round with the SM engine (direct), or round the moon (free return); the SM engine may be damaged; the moon way chosen;
   5½ hours after: the LM's descent engine puts them back on the free return; 2 hours after closest approach: PC+2 to speed up ---- */
const AH = {
  name: '帰り道', ch: '帰還軌道', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21', 'L22']);
    if (b === 'L22') { emMap(c, t, { free: 1, pos: lerp(0.6, 0.7, sg(t, at(S, 'L22', 0), lastSe(S))), burn: after(S, t, 'L22', 1) ? 0.62 : null }); plate(c, 40, 44, '月にいちばん近づいた2時間後', '#f8e8b0'); if (after(S, t, 'L22', 1)) plate(c, 40, 68, 'もう一度噴射して、急ぐ', '#f8e060'); return { z: 1.02, fx: 200, fy: 120 }; }
    if (b === 'L21') { emMap(c, t, { free: sg(t, at(S, 'L21', 1), at(S, 'L21', 3)), hybrid: !after(S, t, 'L21', 2), pos: 0.3, burn: after(S, t, 'L21', 1) ? 0.3 : null }); plate(c, 40, 44, '事故からおよそ5時間半', '#f8e8b0'); if (after(S, t, 'L21', 1)) plate(c, 40, 68, '着陸船のエンジンを噴射', '#f8d880'); return { z: 1.02, fx: 160, fy: 120 }; }
    if (b === 'L20') { emMap(c, t, { direct: true, directX: true, free: sg(t, at(S, 'L20', 2), lastSe(S)), pos: 0.3 }); plate(c, 40, 44, 'エンジンは、傷んでいるかも', '#c8d8f8'); if (after(S, t, 'L20', 2)) plate(c, 40, 68, '月を回る道を選ぶ', '#f8e060'); return { z: 1.02, fx: 160, fy: 120 }; }
    emMap(c, t, { direct: after(S, t, 'L19', 1), free: after(S, t, 'L19', 5) ? sg(t, at(S, 'L19', 5), at(S, 'L19', 7)) : 0, pos: 0.3 }); plate(c, 40, 44, '帰る道は、2つ', '#f8e8b0'); if (after(S, t, 'L19', 5)) plate(c, 40, 68, '月の裏側を回って、戻る', '#f8e060'); else if (after(S, t, 'L19', 1)) plate(c, 40, 68, '向きを変えて、引き返す', '#8cb8f8');
    return { z: 1.02, fx: 160, fy: 120 };
  }
};

/* ---- AI: the far side, about 100 km higher than other flights; the farthest any humans had gone, until 2026 ---- */
const AI = {
  name: '月の裏側', ch: '最も遠く', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; S.t0 = at(S, 'L23', 0); },
  draw(c, t, S) {
    farSide(c, t, { t0: S.t0, alt: after(S, t, 'L23', 1) && !after(S, t, 'L23', 3) });
    if (after(S, t, 'L23', 3)) { plate(c, 40, 44, '人間が地球から最も遠く', '#f8e060'); if (after(S, t, 'L23', 4)) plate(c, 40, 68, '2026年まで、破られなかった', '#f8e8b0'); }
    else { plate(c, 40, 44, '月の裏側', '#f8e8b0'); if (after(S, t, 'L23', 1)) plate(c, 40, 68, 'およそ100キロ高く', '#f8e060'); }
    return { z: 1.02 + 0.03 * sg(t, S.t0, lastSe(S)), fx: 160, fy: 110 };
  }
};

/* ---- AJ: the LM was built for two for two days, not three for four; the CO2 — the LM's filters not enough; the CM's spares square, the LM's socket round ---- */
const AJ = {
  name: '二酸化炭素', ch: '二酸化炭素', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26']);
    if (b === 'L26') { filterDiag(c, t, { k: sg(t, at(S, 'L26', 0), at(S, 'L26', 1) + 0.6), x: after(S, t, 'L26', 2) }); plate(c, 40, 44, '四角いフィルターと、丸い口', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L25') { lmCabin(c, t, {}); c.save(); c.globalAlpha = 0.18 + 0.1 * sg(t, at(S, 'L25', 0), lastSe(S)); R(c, 0, 0, W, H, '#5c8c3c'); c.restore(); plate(c, 40, 44, '息から出る、二酸化炭素', '#f8e8b0'); if (after(S, t, 'L25', 2)) plate(c, 40, 68, '取り除くフィルターが、足りない', '#f8c8a0'); return { z: 1.03, fx: 160, fy: 130 }; }
    lmCabin(c, t, { three: after(S, t, 'L24', 2) }); plate(c, 40, 44, '本来は、2人で2日間', '#f8e8b0'); if (after(S, t, 'L24', 2)) plate(c, 40, 68, '3人で、4日間', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* ---- AK: on the ground they work out a box of cardboard, plastic bags and tape, and talk the crew through it by voice; the crew call it the mailbox ---- */
const AK = {
  name: 'メールボックス', ch: 'メールボックス', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28']);
    if (b === 'L28') { lmCabin(c, t, { mailbox: true }); plate(c, 40, 44, 'メールボックス', '#f8e060'); return { z: 1.04, fx: 240, fy: 150 }; }
    if (after(S, t, 'L27', 3)) { lmCabin(c, t, { mailbox: sg(t, at(S, 'L27', 4), lastSe(S)) > 0.5 }); waves(c, t, 60, 40, '#f8e060', 3); plate(c, 40, 44, '作り方を、口で伝える', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 140 }; }
    missionCtl(c, t, { stand: false }); R(c, 60, 92, 150, 36, '#2c2c30'); R(c, 70, 96, 34, 26, '#c8b080'); R(c, 114, 98, 34, 22, '#d8e0e8'); E(c, 176, 109, 11, 11, '#8c8c8c'); E(c, 176, 109, 5, 5, '#2c2c30');
    plate(c, 40, 44, 'ボール紙、ビニール袋', '#f8e8b0'); if (after(S, t, 'L27', 2)) plate(c, 40, 68, 'ガムテープで、貼り合わせる', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 150 };
  }
};
function waves(c, t, x, y, col = '#f8e060', n = 4) { for (let i = 0; i < n; i++) { const u = (t * 0.8 + i / n) % 1; c.save(); c.globalAlpha = 0.7 * (1 - u); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 6 + u * 40, -0.8, 0.8); c.stroke(); c.restore(); } }

/* ---- AL: power and water — the LM's batteries make no water; power down, drink little; cold enough to freeze a hot dog; drops on the panels;
   Mattingly, on the ground, finding in the simulator how to start the CM on little power ---- */
const AL = {
  name: '寒さ', ch: '電気と水', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31']);
    if (b === 'L31') { missionCtl(c, t, { stand: false }); R(c, 200, 92, 100, 40, '#2c3038'); R(c, 206, 96, 88, 22, '#0c1c14'); for (let i = 0; i < 3; i++) R(c, 210, 100 + i * 6, 40 + (i % 2) * 30, 1, '#5cf88c'); person(c, Object.assign({}, AST.swigert, { id: 'am', hair: '#8c6c3c' }), 250, 176, { f: -1, s: 1, flip: true });
      plate(c, 40, 44, '地上のマッティングリー', '#f8e8b0'); if (after(S, t, 'L31', 2)) plate(c, 40, 68, 'シミュレーターで、方法を探す', '#c8d8f8'); return { z: 1.03, fx: 220, fy: 150 }; }
    if (b === 'L30') { lmCabin(c, t, { dark: true, cold: true, drops: after(S, t, 'L30', 3) }); plate(c, 40, 44, 'ひどく冷え込む', '#c8d8f8'); if (after(S, t, 'L30', 1)) plate(c, 40, 68, 'ホットドッグが凍るほど', '#c8d8f8'); if (after(S, t, 'L30', 3)) plate(c, 40, 92, '計器盤に、無数の水滴', '#c8e0f8'); return { z: 1.03, fx: 160, fy: 120 }; }
    lmCabin(c, t, { dark: after(S, t, 'L29', 4) }); plate(c, 40, 44, '着陸船の電池は、水を生まない', '#f8e8b0'); if (after(S, t, 'L29', 4)) plate(c, 40, 68, '電気は、最低限に', '#c8d8f8'); if (after(S, t, 'L29', 6)) plate(c, 40, 92, '水も、控える', '#c8d8f8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* ---- AM: the earth near; first the SM let go — the whole side panel gone; then Aquarius released; Odyssey into the air; 17 April, the Pacific ---- */
const AM = {
  name: '帰還', ch: '帰還', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34', 'L35']);
    if (b === 'L35') { splash(c, t, { down: sg(t, at(S, 'L35', 0) - 0.3, at(S, 'L35', 1)) }); yearFlash(c, t, at(S, 'L35', 0), '1970', 216, 10, '4月17日'); if (after(S, t, 'L35', 1)) plate(c, 40, 44, '太平洋に着水', '#f8e8b0'); if (after(S, t, 'L35', 2)) plate(c, 40, 68, '3人は、生きて帰った', '#f8e060'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L35', 0), S.dur), fx: 160, fy: 120 }; }
    if (b === 'L34') { jettison(c, t, { lm: true, k: sg(t, at(S, 'L34', 0), at(S, 'L34', 2)) }); plate(c, 40, 44, '着陸船を、切り離す', '#f8d880'); return { z: 1.03, fx: 160, fy: 110 }; }
    jettison(c, t, { k: sg(t, at(S, 'L32', 1), lastSe(S)) * 0.8 }); if (b === 'L33') { plate(c, 40, 44, 'カバーが、そっくりない', '#f8c8a0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L33', 0), lastSe(S)), fx: 130, fy: 110 }; }
    plate(c, 40, 44, '地球が、近づく', '#f8e8b0'); if (after(S, t, 'L32', 2)) plate(c, 40, 68, 'まず、機械船を切り離す', '#f8e8b0');
    return { z: 1.03, fx: 180, fy: 110 };
  }
};

/* ---- AN (the pause before the truth): why did the tank explode? the heater built for 28 V; the pad supply 65 V; the heater changed, the thermostat not ---- */
const AN = {
  name: 'なぜ', ch: '原因', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38']);
    if (b === 'L36') { tankDiag(c, t, {}); dim(c, 0.4); plate(c, 40, 44, 'なぜ、爆発したのか', '#f8e8b0'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L36', 0), at(S, 'L37', 0)), fx: 160, fy: 110 }; }
    voltDiag(c, t, { heater65: after(S, t, 'L38', 1) });
    if (b === 'L38') { plate(c, 40, 44, 'ヒーターは、作り直された', '#f8e8b0'); if (after(S, t, 'L38', 3)) plate(c, 40, 68, 'サーモスタットは、そのまま', '#f8c8a0'); return { z: 1.03, fx: 230, fy: 124 }; }
    plate(c, 40, 44, 'もともとは、28ボルト', '#8cb8f8'); if (after(S, t, 'L37', 2)) plate(c, 40, 68, '発射台の電源は、65ボルト', '#f8c060');
    return { z: 1.03, fx: 160, fy: 124 };
  }
};

/* ---- AO: the shelf dropped 5 cm, the drain pipe loose; after a test they boiled the oxygen off with the heater (Lovell agreed); 8 hours of current;
   the thermostat welded by 65 V; 538 degrees; the thermometer read only to 38; the wire insulation burned away — a bomb, carried into space ---- */
const AO = {
  name: '538度', ch: '8時間', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L39', 'L40', 'L41', 'L42', 'L43']);
    if (b === 'L43') { tankDiag(c, t, { bare: true }); plate(c, 40, 44, '電線の被膜は、焼けてなくなる', '#f8c8a0'); if (after(S, t, 'L43', 2)) plate(c, 40, 68, '爆弾のような状態のまま', '#f84040'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L43', 2), lastSe(S)), fx: 160, fy: 110 }; }
    if (b === 'L42') { thermoCard(c, t, { k: sg(t, at(S, 'L42', 0), at(S, 'L42', 2)) }); counterBig(c, t, at(S, 'L42', 0), 60, 76, 538, '度', '#f86040', 1.6); if (after(S, t, 'L42', 3)) plate(c, 40, 44, '異常に気づく者は、いない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L41') { voltDiag(c, t, { heater65: true, melt: after(S, t, 'L41', 2) }); plate(c, 40, 44, '8時間、電気が流れたまま', '#f8c8a0'); if (after(S, t, 'L41', 3)) plate(c, 40, 68, 'サーモスタットは、溶けていた', '#f84040'); return { z: 1.03, fx: 230, fy: 124 }; }
    if (b === 'L40') { tankDiag(c, t, { heat: sg(t, at(S, 'L40', 2), lastSe(S)) * 0.5 }); plate(c, 40, 44, 'ヒーターで温めて、抜く', '#f8e8b0'); if (after(S, t, 'L40', 5)) plate(c, 40, 68, 'ラヴェル船長も、認めた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    shelfDrop(c, t, { k: sg(t, at(S, 'L39', 1), at(S, 'L39', 3)), pipe: after(S, t, 'L39', 3) }); plate(c, 40, 44, '5センチ持ち上げて、落とす', '#f8e8b0'); if (after(S, t, 'L39', 3)) plate(c, 40, 68, '酸素を抜くパイプが、外れる', '#f8c8a0');
    return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* ---- AP: one more thing — the stir was meant for after the landing; the faulty gauge made them stir early; otherwise the blast after the LM was gone,
   with no hope; the broken gauge saved them ---- */
const AP = {
  name: '壊れた計器', ch: '真実', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L44', 'L45', 'L46', 'L47']);
    if (b === 'L47') { o2Gauge(c, t, { odd: true }); glow(c, 282, 90, 30, 56, '#f8e060', 0.25); plate(c, 40, 44, '壊れた計器が、', '#f8e8b0'); if (after(S, t, 'L47', 1)) plate(c, 40, 68, '3人の命を救った', '#f8e060'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L47', 0), S.dur), fx: 250, fy: 90 }; }
    if (b === 'L46') { space(c, t, { moon: [272, 40, 18] }); apollo(c, t, 150, 86, 1, { noLM: true, burst: after(S, t, 'L46', 2) ? sg(t, at(S, 'L46', 2), at(S, 'L46', 2) + 1.6) : 0 }); plate(c, 40, 116, '着陸船を切り離したあとなら', '#f8e8b0'); if (after(S, t, 'L46', 4)) plate(c, 40, 44, '助かる見込みは、まずない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L45') { o2Gauge(c, t, { odd: true }); plate(c, 40, 44, '計器が故障したため', '#f8e8b0'); if (after(S, t, 'L45', 1)) plate(c, 40, 68, '早めにスイッチを入れた', '#f8e060'); return { z: 1.03, fx: 250, fy: 90 }; }
    space(c, t, { moon: [230, 120, 50] }); plate(c, 40, 44, 'かき混ぜる操作は、本来', '#f8e8b0'); if (after(S, t, 'L44', 2)) plate(c, 40, 68, '月に着陸したあとの予定', '#f8e060');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L44', 0), lastSe(S)), fx: 200, fy: 120 };
  }
};

/* ---- AQ: no landing, but "a successful failure"; the Presidential Medal of Freedom; tanks set far apart afterwards; the closing: 320,000 km, four days ---- */
const AQ = {
  name: '成功した失敗', ch: '結び', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L48', 'L49', 'L50']);
    if (b === 'L50') { space(c, t, { earth: [90, 150, 40], moon: [270, 60, 10] }); apollo(c, t, 210 - 30 * sg(t, at(S, 'L50', 0), S.dur), 100, 0.6, { bay: true }); dim(c, 0.3 * sg(t, at(S, 'L50', 3), S.dur)); plate(c, 40, 44, '地球から32万キロ', '#f8e8b0'); if (after(S, t, 'L50', 2)) plate(c, 40, 68, '地上と一緒に作り上げた4日間', '#f8e060'); return { z: 1.02 + 0.04 * sg(t, at(S, 'L50', 0), S.dur), fx: 160, fy: 120 }; }
    if (b === 'L49') { if (after(S, t, 'L49', 3)) { tankDiag(c, t, {}); plate(c, 40, 44, '2つのタンクを、離して置く', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; } medal(c, t); plate(c, 40, 116, '大統領自由勲章', '#f8e060'); return { z: 1.03, fx: 160, fy: 100 }; }
    splash(c, t, { down: 1 }); plate(c, 40, 44, '月には、降りられなかった', '#f8e8b0'); if (after(S, t, 'L48', 3)) plate(c, 40, 68, '成功した失敗', '#f8e060');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L48', 0), lastSe(S)), fx: 160, fy: 120 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '爆発', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'S1', 2)) { space(c, t, { earth: [60, 180, 22] }); apollo(c, t, 170, 110, 0.9, { vent: true, bay: true }); plate(c, 40, 44, '3人は、生きて帰れるのか', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'S1', 2), S.dur), fx: 170, fy: 110 }; }
  space(c, t, { earth: [60, 180, 22] }); const t0 = at(S, 'S1', 1); apollo(c, t, 170, 110, 0.9, { burst: t > t0 ? sg(t, t0, t0 + 1.4) : 0, vent: t > t0 }); yearFlash(c, t, 0.2, '1970', 216, 10, 'アポロ13号'); if (after(S, t, 'S1', 1)) plate(c, 40, 44, '酸素タンクが、爆発', '#f8c8a0'); return { z: 1.03, fx: 170, fy: 110 }; } };
const SST = { name: '救命ボート', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { o2Gauge(c, t, { odd: true }); plate(c, 40, 44, '爆発の引き金は、', '#f8e8b0'); if (after(S, t, 'T3', 1)) plate(c, 40, 68, '壊れた計器だった', '#f84040'); return { z: 1.03, fx: 250, fy: 90 }; }
  space(c, t, { earth: [60, 190, 24] }); apollo(c, t, 150, 110, 1.1, { bay: true, dark: true }); glow(c, 203, 110, 30, 24, '#f8d880', 0.35); plate(c, 40, 44, '小さな着陸船が、', '#f8e8b0'); if (after(S, t, 'T2', 1)) plate(c, 40, 68, '3人の救命ボートに', '#f8d880'); return { z: 1.03, fx: 200, fy: 110 }; } };
const SS2 = { name: 'ヒューストン', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { space(c, t, { earth: [60, 180, 22] }); const t0 = at(S, 'S2', 1); apollo(c, t, 170, 110, 0.9, { burst: t > t0 ? sg(t, t0, t0 + 1.4) : 0 }); yearFlash(c, t, 0.2, '1970', 216, 10, '4月13日'); if (after(S, t, 'S2', 2)) { plate(c, 40, 92, '「ヒューストン、', '#f8e8b0'); plate(c, 40, 116, '何か問題が発生したようだ」', '#f8e8b0'); } return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 170, fy: 110 }; } };
AQ.ending = true;
[AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
