/* ================= 記録 #033 三菱銀行人質事件: scenes ================= */
const RBC = (c, t) => closeUp(c, t, robFace({}), { bg: ['#1c1c24', '#3c3c48'], spk: 'hannin', talk: false });
const RBR = (c, t) => closeUp(c, t, robFace({}), { bg: ['#2c0c0c', '#5c1c14'], spk: 'hannin', talk: false, glow: '#c83c1c' });
const MOC = (c, t) => closeUp(c, t, momFace({ blink: blinkOf(t, 4) }), { bg: ['#2c2830', '#4c4450'], spk: 'haha' });
const STAFF = [...CLERK_M, ...CLERK_F];
// a row of hostages standing behind the counter (heads above it); o.sil makes them grey shapes (the "shield"), o.n how many
function hostRow(c, x0, y, n, o = {}) { for (let i = 0; i < n; i++) { const st = STAFF[i % STAFF.length]; fig(c, st, x0 + i * 24, y + (i % 2) * 2, { k: 'h' + i + (o.k || ''), sil: o.sil, blink: blinkOf(o.t || 0, 3 + i), expr: o.expr }); } }
function big(c, txt, y, col = '#f8e8b0', a = 1) { bigCap(c, txt, y, 32, col, a); }

/* ---- MZ: cold open — a shutter at night with small holes; through one, the gunman and the hostages; 42 hours, waiting for one second (moves: holes appear one by one, the peep view breathes) ---- */
const MZ = {
  name: 'シャッターの穴', ch: '事件', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { bankOut(c, t, { time: 'night', shut: 1, gap: 6, holes: 7, lit: true, police: true }); if (t > at(S, 'C2', 1) - 0.3) plate(c, 40, 48, '42時間', '#f8c8c8'); if (t > at(S, 'C2', 3) - 0.3) plate(c, 40, 72, 'たった1秒の隙', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, S.t2, S.dur), fx: 160, fy: 112 }; }
    if (t > S.t1) { peep(c, t, (c, t) => { bankIn(c, t, { dark: true, bar: true }); hostRow(c, 100, 150, 6, { sil: '#4c4c54', k: 'z' }); gunman(c, 168, 152, { flip: true }); bankCounter(c, { dark: true }); }); if (t > at(S, 'C1', 2) - 0.3) plate(c, 40, 48, '人質 30人以上', '#f8c8c8'); return { z: 1.02 + 0.05 * sg(t, S.t1, S.t2), fx: 160, fy: 92 }; }
    const n = Math.floor(7 * sg(t, at(S, 'C0', 2), at(S, 'C0', 3) + 1.2)); bankOut(c, t, { time: 'night', shut: 1, gap: 6, holes: n, lit: true }); yearFlash(c, t, at(S, 'C0', 0), '1979年', 216, 10, '1月');
    return { z: 1.02 + 0.08 * sg(t, 0, S.t1), fx: 160, fy: 118 };
  }
};

/* ---- MA: January 26, morning — the man's ordinary morning (silhouette), the alibi, the car switch, why this branch: three minutes (moves: walking, the map line, the clock) ---- */
function street(c, t, o = {}) { sky(c, 'day'); R(c, 0, 120, W, 70, '#6c6c6c'); R(c, 0, 146, W, 44, '#5c5c5c'); const shops = o.shops || [['食料品', '#c8a858'], ['理髪', '#8cacc8'], ['スナック', '#a86c8c'], ['寿司', '#5c8c6c']]; shops.forEach(([nm, col], i) => { const x = 6 + i * 78; R(c, x, 88, 72, 34, '#bcb4a0'); R(c, x, 88, 72, 17, col); const tw = textSpr(nm, 16, '#fff').width; TX(c, nm, x + 36 - tw / 2, 88, '#f8f8f0', 16, null); R(c, x + 10, 107, 52, 15, '#4c5c6c'); if (nm === '理髪') { R(c, x + 64, 104, 5, 18, '#f0f0f0'); for (let k = 0; k < 3; k++) R(c, x + 64, 104 + ((k * 6 + t * 20) % 18), 5, 2, k % 2 ? '#c81818' : '#1838a8'); } }); }
const MAN = { id: 'mn', top: 'jacket', coat: '#2c2c30', shirt: '#3c3c40', pants: '#1c1c20', shoes: '#0c0c0c', skin: '#2c2c30', hair: '#0c0c0c', hairStyle: 'side' };
const MA = {
  name: '1月26日の朝', ch: '1月26日', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5']);
    if (b === 'L1') { street(c, t); const x = lerp(-10, 150, sg(t, at(S, 'L1', 2), at(S, 'L1', 4))); fig(c, MAN, x, 160, { sil: '#1c1c24', f: Math.floor(t * 5) & 3, k: 'w' }); if (t > at(S, 'L1', 3) - 0.3) plate(c, 40, 44, 'コーヒー牛乳', '#f8e8b0'); if (t > at(S, 'L1', 4) - 0.3) plate(c, 40, 66, 'パーマ', '#f8e8b0'); yearFlash(c, t, at(S, 'L1', 0), '1979年', 216, 10, '1月26日'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L2') { if (t < at(S, 'L2', 4) - 0.3) { street(c, t, { shops: [['スナック', '#a86c8c'], ['喫茶', '#8c7c5c'], ['寿司', '#5c8c6c'], ['酒', '#7c5c3c']] }); fig(c, MAN, lerp(40, 90, sg(t, at(S, 'L2', 0), at(S, 'L2', 2))), 160, { sil: '#1c1c24', f: Math.floor(t * 5) & 3, k: 'w' }); if (t > at(S, 'L2', 1) - 0.3) plate(c, 40, 44, '港区の友達に、映写機を', '#f8e8b0'); if (t > at(S, 'L2', 3) - 0.3) stamp(c, t, at(S, 'L2', 3), 220, 66, 'アリバイ', 90); return { z: 1.04, fx: 120, fy: 110 }; }
      R(c, 0, 0, W, H, '#5c4434'); R(c, 0, 116, W, 74, '#c8a878'); R(c, 0, 112, W, 6, '#e8d0a0'); for (let i = 0; i < 4; i++) { R(c, 30 + i * 70, 40, 50, 24, '#f4ecd8'); } fig(c, MAN, 140, 152, { sil: '#1c1c24', k: 'sit' }); R(c, 190, 96, 10, 16, '#e8e4d8'); R(c, 192, 92, 6, 4, '#e8e4d8'); E(c, 220, 108, 14, 4, '#f0f0f0'); E(c, 220, 105, 9, 3, '#5c4c3c'); R(c, 0, 112, W, 4, '#e8d0a0'); if (t > at(S, 'L2', 5) - 0.3) plate(c, 40, 48, 'ナマコ・日本酒一合', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 100 }; }
    if (b === 'L3') { sky(c, 'day'); R(c, 0, 118, W, 72, '#7c7c74'); for (let i = 0; i < 3; i++) { R(c, 10 + i * 110, 60, 90, 60, '#c8c0b0'); PF(c, [4 + i * 110, 62, 55 + i * 110, 36, 106 + i * 110, 62], '#5c5c6c'); } oldCar(c, 30, 150, { col: '#8c2c2c' }); oldCar(c, 200, 150, { col: '#c8c8c0' }); const k = sg(t, at(S, 'L3', 1), at(S, 'L3', 2)); fig(c, MAN, lerp(120, 190, k), 158, { sil: '#1c1c24', f: k > 0 && k < 1 ? Math.floor(t * 5) & 3 : -1, k: 'w' }); if (t > at(S, 'L3', 0) - 0.3) plate(c, 40, 48, '帝塚山', '#f8e8b0'); if (t > at(S, 'L3', 1) - 0.3) plate(c, 40, 72, '変装用の服', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L4') { osakaMap(c, t, { police: t > at(S, 'L4', 2) - 0.3, k: sg(t, at(S, 'L4', 2), at(S, 'L4', 3) + 1) }); if (t > at(S, 'L4', 3) - 0.3) plate(c, 40, 110, '車で3分以上', '#f8e8b0', '#2c2c34'); return { z: 1.04, fx: 160, fy: 92 }; }
    R(c, 0, 0, W, H, '#1c1c24'); const tt = sg(t, at(S, 'L5', 0), at(S, 'L5', 1) + 1.5); E(c, 160, 90, 44, 44, '#e8e4d8'); E(c, 160, 90, 40, 40, '#f8f8f0'); for (let i = 0; i < 12; i++) R(c, 160 + Math.sin(i / 12 * TAU) * 34 - 1, 90 - Math.cos(i / 12 * TAU) * 34 - 1, 3, 3, '#2c2c34'); c.save(); c.globalAlpha = 0.5; c.fillStyle = '#c83c3c'; c.beginPath(); c.moveTo(160, 90); c.arc(160, 90, 38, -Math.PI / 2, -Math.PI / 2 + tt * TAU * 3 / 60); c.closePath(); c.fill(); c.restore(); L(c, 160, 90, 160 + Math.sin(tt * TAU * 3 / 60) * 32, 90 - Math.cos(tt * TAU * 3 / 60) * 32, '#c81818', 2);
    if (t > at(S, 'L5', 1) - 0.3) plate(c, 40, 48, '3分以内に', '#f8e8b0'); if (t > at(S, 'L5', 4) - 0.3) plate(c, 40, 72, '警察は署から？', '#f8c8c8'); if (t > at(S, 'L5', 6) - 0.3) stamp(c, t, at(S, 'L5', 6), 240, 112, '思い込み', 90);
    return { z: 1.04, fx: 160, fy: 92 };
  }
};

/* ---- MB: before 3 p.m. — the gunman bursts in, two shots at the ceiling; the young clerk at the emergency phone; a customer runs out (moves: the entrance, the flash, the falling) ---- */
const MB = {
  name: '15時前', ch: '押し入る', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'H1', 'L7', 'L8']);
    if (b === 'L8') { bankOut(c, t, { time: 'day' }); const k = sg(t, at(S, 'L8', 1), at(S, 'L8', 2) + 0.8); fig(c, CUST[1], lerp(150, 30, k), 162, { f: Math.floor(t * 8) & 3, k: 'run', flip: true }); fig(c, CLERK_M[0], lerp(170, 300, k), 164, { f: Math.floor(t * 8 + 1) & 3, k: 'run' }); if (t > at(S, 'L8', 4) - 0.3) { const k2 = sg(t, at(S, 'L8', 4), at(S, 'L8', 5)); bicycle(c, lerp(330, 240, k2), 170); fig(c, POL, lerp(330, 240, k2), 156, { k: 'bk' }); } return { z: 1.04, fx: 160, fy: 120 }; }
    const hr = 2.9; bankIn(c, t, { hour: hr, min: 55 }); const cl = [[60, CLERK_F[0]], [110, CLERK_M[0]], [150, CLERK_F[1]], [200, CLERK_M[1]], [250, CLERK_M[2]]];
    const tShot = at(S, 'L7', 1); cl.forEach(([x, st], i) => { if (i === 4 && t > tShot) return; fig(c, st, x, 150, { k: 'c' + i, expr: t > at(S, 'L6', 5) ? 'sad' : 'normal', blink: blinkOf(t, 3 + i) }); });
    if (t < tShot + 0.3) { R(c, 268, 112, 14, 10, '#c81818'); if (b === 'L7') plate(c, 220, 48, '非常電話', '#f8c8c8'); }
    bankCounter(c, {}); const inn = sg(t, at(S, 'L6', 3), at(S, 'L6', 3) + 1.2); if (t > at(S, 'L6', 3) - 0.5) gunman(c, lerp(-20, 90, inn), 176, { aim: b === 'L7', flash: (t > at(S, 'L6', 5) && t < at(S, 'L6', 5) + 0.15) || (t > at(S, 'L6', 5) + 0.5 && t < at(S, 'L6', 5) + 0.65) || (t > tShot && t < tShot + 0.15) });
    if (t > at(S, 'L6', 5) && t < at(S, 'L6', 5) + 0.7) flashScreen(c, 0.25 * (1 - fr((t - at(S, 'L6', 5)) * 2)));
    if (b === 'L6') { if (t > at(S, 'L6', 0) - 0.3) plate(c, 40, 48, '閉店の15時前', '#f8e8b0'); if (t > at(S, 'L6', 1) - 0.3 && t < at(S, 'L6', 3)) plate(c, 40, 72, '黒いサングラス、白いマスク', '#f8e8b0'); }
    if (b === 'L7' && t > tShot - 0.3) plate(c, 40, 48, '20歳の男性行員', '#f8c8c8');
    return { z: b === 'L7' ? 1.08 : 1.04, fx: b === 'L7' ? 200 : 140, fy: 110 };
  }
};
withCuts(MB, [['H1', RBC]]);

/* ---- MC: the officers — Sgt. Kusumoto by bicycle, Officer Maehata by patrol car; one vest in the trunk; the shutter stops 40 cm short (moves: arrivals, the flash, the shutter coming down) ---- */
const MC = {
  name: '駆けつけた警察官', ch: '警察官', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L11') { const k = sg(t, at(S, 'L11', 1), at(S, 'L11', 4)); bankOut(c, t, { time: 'eve', shut: k, gap: 8 }); if (t > at(S, 'L11', 3) - 0.3) { sign(c, 110, 142); bicycle(c, 190, 142); } if (t > at(S, 'L11', 5) - 0.3) { plate(c, 40, 48, '40センチの隙間', '#f8e8b0'); L(c, 250, 132, 262, 132, '#f8e8b0', 1); L(c, 250, 140, 262, 140, '#f8e8b0', 1); L(c, 256, 132, 256, 140, '#f8e8b0', 1); } return { z: 1.04 + 0.06 * sg(t, at(S, 'L11', 3), S.dur), fx: 160, fy: 126 }; }
    bankOut(c, t, { time: 'day' });
    if (b === 'L9') { const fall = at(S, 'L9', 4); bicycle(c, 220, 170); if (t < fall) fig(c, POL, 160, 166, { arm: t > at(S, 'L9', 3) - 0.3 ? 'point' : null, k: 'ku' }); else { lyingBody(c, POL, 160, 154, 1, { id: 'ku' }); dim(c, 0.25 * sg(t, fall, fall + 1)); } if (t > fall - 0.1 && t < fall + 0.15) muzzleFlash(c, 120, 122, 1, 1); if (t > at(S, 'L9', 1) - 0.3) plate(c, 40, 48, '楠本正己警部補（52）', '#f8e8b0'); if (t > at(S, 'L9', 5) - 0.3) plate(c, 40, 72, '110番、110番……', '#c8c8d8'); return { z: 1.06, fx: 160, fy: 130 }; }
    const fall = at(S, 'L10', 2) - 0.6; lyingBody(c, POL, 160, 154, 1, { id: 'ku' }); const kc = sg(t, at(S, 'L10', 0), at(S, 'L10', 0) + 1.2); patrolCar(c, lerp(330, 210, kc), 176, t); if (t < fall) fig(c, POL, 200, 168, { k: 'mh' }); else lyingBody(c, POL, 210, 156, -1, { id: 'mh' }); if (t > fall - 0.1 && t < fall + 0.15) muzzleFlash(c, 130, 124, 1, 1);
    if (t > at(S, 'L10', 3) - 0.3) fig(c, POL, 290, 170, { k: 'jc', flip: true, expr: 'shock' }); if (t > at(S, 'L10', 1) - 0.3) plate(c, 40, 48, '前畑和明巡査（29）', '#f8e8b0'); if (t > at(S, 'L10', 6) - 0.3) plate(c, 40, 72, '防弾チョッキは、一着だけ', '#f8c8c8');
    return { z: 1.05, fx: 180, fy: 130 };
  }
};

/* ---- MD: 43 people inside — a mother and two boys let go ("ボク、立てや"), a pregnant customer; barricades, the roll call, the branch manager; the "shield" (moves: the boys walking out, the barricade rising, the shield closing in) ---- */
const MD = {
  name: '43人の人質', ch: '籠城', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'H2', 'L13', 'L14', 'H3', 'L15']);
    if (b === 'L15') { bankIn(c, t, { dark: true, bar: true }); const k = sg(t, at(S, 'L15', 1), at(S, 'L15', 2) + 1); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, r = lerp(110, 44, k); fig(c, STAFF[i], 160 + Math.cos(a) * r, 150 + Math.sin(a) * 6, { sil: '#6c6c74', k: 'sh' + i }); } gunman(c, 160, 154, {}); bankCounter(c, { dark: true }); if (t > at(S, 'L15', 3) - 0.3) plate(c, 40, 48, '肉の盾', '#f8c8c8'); if (t > at(S, 'L15', 5) - 0.3) { c.save(); c.globalAlpha = 0.85; R(c, 0, 0, W, H, '#060608'); c.restore(); peep(c, t, (c, t) => { bankIn(c, t, { dark: true, bar: true }); for (let i = 0; i < 6; i++) fig(c, STAFF[i], 112 + i * 18, 150, { sil: '#6c6c74', k: 'sh' + i }); gunman(c, 168, 154, {}); bankCounter(c, { dark: true }); }, 50); } return { z: 1.04, fx: 160, fy: 104 }; }
    bankIn(c, t, { bar: b === 'L14' && t > at(S, 'L14', 1) - 0.3 || b === 'H3', hour: 3, min: 20 }); const shot = at(S, 'L14', 6) - 0.2;
    hostRow(c, 70, 150, 8, { t, expr: 'sad' }); if (!(t > shot)) fig(c, CLERK_M[1], 268, 150, { k: 'mgr', expr: 'shock' }); bankCounter(c, {});
    if (b === 'L12' || b === 'H2' || b === 'L13') { if (t > at(S, 'L12', 2) - 0.3) plate(c, 40, 48, '客と行員 43人', '#f8e8b0'); if (t > at(S, 'L12', 4) - 0.3) { const k = sg(t, at(S, 'H2', 1, at(S, 'L12', 6)), at(S, 'L13', 0, S.dur)); fig(c, MOM, lerp(60, -20, k), 176, { k: 'mo', f: k > 0 && k < 1 ? Math.floor(t * 5) & 3 : -1, flip: true }); KIDS.forEach((st, i) => fig(c, st, lerp(80 + i * 16, 0 + i * 16, k), 178, { k: 'kd' + i, f: k > 0 && k < 1 ? Math.floor(t * 6 + i) & 3 : -1, flip: true })); } if (b === 'L13') { const k = sg(t, at(S, 'L13', 0), at(S, 'L13', 1) + 0.6); fig(c, CUST[1], lerp(100, -20, k), 176, { k: 'pg', f: Math.floor(t * 5) & 3, flip: true }); if (t > at(S, 'L13', 3) - 0.3) counter_(c, t, at(S, 'L13', 3)); } gunman(c, 240, 178, { flip: true }); return { z: 1.04, fx: 150, fy: 120 }; }
    gunman(c, 230, 178, { flip: true, aim: t > at(S, 'L14', 5) - 0.4 && t < shot + 0.4, flash: t > shot && t < shot + 0.15 }); if (b === 'L14' && t > at(S, 'L14', 2) - 0.3 && t < shot) plate(c, 40, 48, '点呼', '#f8e8b0'); if (t > shot) { dim(c, 0.35 * sg(t, shot, shot + 0.8)); redVignette(c, 0.3 * sg(t, shot, shot + 0.5)); plate(c, 40, 48, '支店長', '#f8c8c8'); }
    return { z: 1.04, fx: 160, fy: 110 };
  }
};
function counter_(c, t, t0) { plate(c, 40, 72, '残った人質 39人', '#f8c8c8'); }
withCuts(MD, [['H3', RBR]]);

/* ---- ME: the eldest clerk shot, playing dead; the knife and the order (never shown); "かまわん" — "すまん、生きていてくれ" (moves: the dark, a knife glint, the whispers) ---- */
const ME = {
  name: '死んだふり', ch: '死んだふり', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18']);
    bankIn(c, t, { dark: true, bar: true }); const shot = at(S, 'L16', 1) - 0.2;
    if (t < shot) fig(c, CLERK_M[2], 120, 160, { k: 'el', expr: 'shock' }); else lyingBody(c, CLERK_M[2], 120, 154, 1, { id: 'el', dark: '#3c3834' });
    gunman(c, 240, 160, { flip: true, aim: b === 'L16' && t < shot + 0.6, flash: t > shot && t < shot + 0.15 });
    if (b === 'L16') { if (t > at(S, 'L16', 1) - 0.3) plate(c, 40, 48, '最年長の行員（47）', '#f8e8b0'); if (t > at(S, 'L16', 5) - 0.3) plate(c, 40, 72, '死んだふり', '#c8c8d8'); return { z: 1.05, fx: 150, fy: 120 }; }
    if (b === 'L17') { fig(c, CLERK_M[0], 190, 160, { k: 'or', expr: 'shock' }); if (t > at(S, 'L17', 1) - 0.3) { const g = 0.5 + 0.5 * Math.sin(t * 8); c.save(); c.translate(176, 132); c.rotate(-0.4); R(c, 0, 0, 22, 3, '#d8d8e0'); R(c, -10, -1, 10, 5, '#3c2c1c'); c.restore(); glow(c, 186, 128, 8, 4, '#ffffff', 0.4 * g); } if (t > at(S, 'L17', 3) - 0.3) plate(c, 40, 48, 'もう死んでいます', '#c8c8d8'); if (t > at(S, 'L17', 6) - 0.3) { plate(c, 40, 72, '耳を切り取ってこい', '#f8c8c8'); dim(c, 0.4 * sg(t, at(S, 'L17', 6), at(S, 'L17', 7) + 1)); } return { z: 1.06, fx: 170, fy: 120 }; }
    dim(c, 0.55); fig(c, CLERK_M[0], 150, 166, { k: 'kn', sil: '#2c2c30' }); if (t > at(S, 'L18', 3) - 0.3) plate(c, 40, 48, 'かまわん', '#c8c8d8'); if (t > at(S, 'L18', 6) - 0.3) plate(c, 40, 72, 'すまん、生きていてくれ', '#c8c8d8'); dim(c, 0.5 * sg(t, at(S, 'L18', 9), S.dur));
    return { z: 1.08, fx: 140, fy: 130 };
  }
};

/* ---- MF: police HQ upstairs, the hotline, 1,000+ officers; drilling the shutter with oil, 20 min a hole; seven holes; steak and wine tasted by hostages (moves: the drill, the count of holes) ---- */
const MF = {
  name: '現地本部', ch: '警察', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21']);
    if (b === 'L19') { if (t < at(S, 'L19', 3) - 0.3) { roomBg(c, { wall: '#8c8478', wall2: '#847c70', floor: '#5c5448' }); R(c, 80, 120, 160, 12, '#6c5434'); R(c, 84, 132, 6, 28, '#5c4424'); R(c, 230, 132, 6, 28, '#5c4424'); hotPhone(c, 146, 120, Math.sin(t * 3) > 0.6 ? t : 0); for (let i = 0; i < 3; i++) fig(c, POL, 100 + i * 60, 150, { k: 'hq' + i, blink: blinkOf(t, 4 + i) }); R(c, 80, 118, 160, 4, '#8c6c44'); plate(c, 40, 48, '2階・現地本部', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
      bankOut(c, t, { time: 'eve', shut: 1, gap: 8, police: true }); if (t > at(S, 'L19', 4) - 0.3) plate(c, 40, 48, '警察官 1000人以上', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L20') { R(c, 0, 0, W, H, '#7c7c80'); for (let y = 0; y < H; y += 6) R(c, 0, y, W, 2, '#6c6c70'); fig(c, POL, 76, 186, { k: 'dr', s: 1.6 }); drill(c, 120, 100, t); E(c, 158, 100, 3, 3, '#141414'); if (t > at(S, 'L20', 4) - 0.3) { for (let i = 0; i < 3; i++) { const y = 104 + ((t * 30 + i * 9) % 26); E(c, 152, y, 1.5, 2.5, '#c8a838'); } plate(c, 40, 48, '刃先に油', '#f8e8b0'); } if (t > at(S, 'L20', 5) - 0.3) plate(c, 40, 72, '1つの穴に 20分以上', '#f8e8b0'); return { z: 1.04, fx: 150, fy: 100 }; }
    if (t < at(S, 'L21', 3) - 0.3) { const n = Math.min(7, 1 + Math.floor(6 * sg(t, at(S, 'L21', 0), at(S, 'L21', 2)))); bankOut(c, t, { time: 'night', shut: 1, gap: 8, holes: n, lit: true }); plate(c, 40, 48, '穴 ' + n + 'つ', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 116 }; }
    bankIn(c, t, { dark: true, bar: true }); hostRow(c, 70, 150, 4, { t, sil: '#5c5c64', k: 'f' }); bankCounter(c, { dark: true }); steak(c, 200, 132); gunman(c, 270, 178, { flip: true }); if (t > at(S, 'L21', 5) - 0.3) plate(c, 40, 48, 'サーロインステーキとワイン', '#f8e8b0'); if (t > at(S, 'L21', 7) - 0.3) plate(c, 40, 72, 'まず、人質に毒見', '#f8c8c8');
    return { z: 1.06, fx: 180, fy: 118 };
  }
};

/* ---- MG: the turning point — Tajimi station at 11:30 p.m.; the man who stole the van; the name: 梅川昭美, 30; robbery-murder at 15; the gun licence (moves: questioning, the name stamp, the year card) ---- */
const MG = {
  name: '犯人の名前', ch: '1月26日 深夜', bgm: 'eerie',
  init(S) { S.tR = at(S, 'L25', 0); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L24', 'L25', 'L26']);
    if (b === 'L22') { bankOut(c, t, { time: 'night', shut: 1, gap: 8, holes: 7, lit: true }); dim(c, 0.4); stamp(c, t, at(S, 'L22', 2) - 0.2, 160, 80, '犯人の名前 ？', 130, '#8c8ca8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L23') { stationNight(c, t); fig(c, MAN31, 150, 160, { k: 'm31', blink: blinkOf(t, 3) }); fig(c, POL, 190, 160, { k: 'tj1', flip: true }); fig(c, POL, 110, 160, { k: 'tj2' }); if (t > at(S, 'L23', 2) - 0.3) plate(c, 40, 46, '多治見駅前・31歳の男', '#f8e8b0'); if (t > at(S, 'L23', 4) - 0.3) plate(c, 40, 96, '車は、自分が盗んだ', '#f8c8c8'); return { z: 1.05, fx: 150, fy: 110 }; }
    R(c, 0, 0, W, H, '#14141c'); glow(c, 160, 90, 120, 60, '#3c3c5c', 0.4);
    if (b === 'L24') { fig(c, MAN, 160, 150, { sil: '#0c0c10', k: 'nm', s: 1.4 }); if (t > at(S, 'L24', 3) - 0.3) stamp(c, t, at(S, 'L24', 3) - 0.1, 160, 56, '梅川昭美', 120); if (t > at(S, 'L24', 4) - 0.3) plate(c, 200, 72, '30歳', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L25') { fig(c, MAN, 160, 150, { sil: '#0c0c10', k: 'nm', s: 1.4 }); yearFlash(c, t, at(S, 'L25', 1), '1963年', 216, 10, '15歳'); if (t > at(S, 'L25', 2) - 0.3) stamp(c, t, at(S, 'L25', 2), 130, 70, '強盗殺人', 110); return { z: 1.06, fx: 160, fy: 100 }; }
    permit(c, 96, 70); if (t > at(S, 'L26', 0) - 0.3 && t < at(S, 'L26', 2)) plate(c, 40, 48, '少年院 1年半ほど', '#f8e8b0'); if (t > at(S, 'L26', 6) - 0.3) stamp(c, t, at(S, 'L26', 6), 196, 124, '許可', 70);
    return { z: 1.04, fx: 160, fy: 90 };
  }
};
MG.bgmTrack = (S, tr) => { if (S.tR < 1e8) tr.mute = [S.tR - 1.4, S.tR + 2.0]; };

/* ---- MH: January 27 — the radio and the wrong name; the mother by helicopter; the money errand; the letter; the eldest clerk sits up, alive (moves: the radio needle, the helicopter, the walking out) ---- */
const MH = {
  name: '1月27日', ch: '1月27日', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'H4', 'L28', 'L30', 'L29', 'H5', 'L29x', 'H7', 'L29y']);
    if (b === 'L27' || b === 'H4') { R(c, 0, 0, W, H, '#2c2820'); glow(c, 160, 100, 90, 50, '#5c4c34', 0.4); radioBox(c, 130, 140, t); yearFlash(c, t, at(S, 'L27', 0), '1979年', 216, 10, '1月27日'); if (t > at(S, 'L27', 4) - 0.3) plate(c, 40, 48, 'テルミ？', '#c8c8d8'); if (b === 'H4') { plate(c, 40, 72, 'アキヨシ', '#f8c8c8'); L(c, 44, 58, 104, 58, '#c81818', 2); } return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L28') { if (t < at(S, 'L28', 7) - 0.3) { sky(c, 'day'); R(c, 0, 130, W, 60, '#5c8c4c'); const k = sg(t, at(S, 'L28', 1), at(S, 'L28', 3) + 1); heli(c, lerp(-40, 200, k), lerp(50, 110, k), t); if (t > at(S, 'L28', 3) - 0.3) plate(c, 40, 48, '香川県から、梅川の母', '#f8e8b0'); if (t > at(S, 'L28', 4) - 0.3) plate(c, 40, 72, '撃たれて死んでも構いません', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
      roomBg(c, { wall: '#8c8478', wall2: '#847c70' }); fig(c, MOM, 150, 158, { k: 'mt', blink: blinkOf(t, 3) }); hotPhone(c, 186, 124); R(c, 120, 124, 100, 6, '#6c5434'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L30') { bankIn(c, t, { bar: true, hour: 14, min: 40 }); moneyStack(c, 150, 132, 4); fig(c, CLERK_M[2], 110, 150, { k: 'e', blink: blinkOf(t, 3) }); bankCounter(c, {}); gunman(c, 250, 178, { flip: true }); if (t > at(S, 'L30', 3) - 0.3) plate(c, 40, 48, '母への遺産と、借金の返済', '#f8e8b0'); if (t > at(S, 'L30', 5) - 0.3) plate(c, 40, 72, '業務係長', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 112 }; }
    if (b === 'L29' || b === 'H5') { if (t < at(S, 'L29', 5) - 0.3) { roomBg(c, { wall: '#8c8478', wall2: '#847c70' }); fig(c, MOM, 150, 158, { k: 'mt', blink: blinkOf(t, 3) }); hotPhone(c, 186, 124); R(c, 120, 124, 100, 6, '#6c5434'); plate(c, 40, 48, 'もしもし', '#f8e8b0'); if (t > at(S, 'L29', 3) - 0.3) plate(c, 40, 72, '……ツー、ツー', '#c8c8d8'); return { z: 1.06, fx: 160, fy: 110 }; }
      R(c, 0, 0, W, H, '#3c342c'); letter(c, 105, 44, sg(t, at(S, 'L29', 5) - 0.3, at(S, 'L29', 5) + 0.5)); if (t > at(S, 'L29', 6) - 0.3) plate(c, 40, 120, '母の手紙', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 80 }; }
    bankIn(c, t, { bar: true }); hostRow(c, 70, 150, 5, { t }); bankCounter(c, {}); const up = sg(t, at(S, 'L29x', 2), at(S, 'L29x', 2) + 0.8);
    if (b === 'L29y') { const k = sg(t, at(S, 'L29y', 2), at(S, 'L29y', 3) + 1); for (let i = 0; i < 3; i++) fig(c, CLERK_M[i], lerp(150 + i * 20, -30 + i * 20, k), 166, { k: 'out' + i, f: Math.floor(t * 4 + i) & 3, flip: true }); if (t > at(S, 'L29y', 4) - 0.3) plate(c, 40, 48, '一命をとりとめた', '#f8e8b0'); }
    else { if (up < 0.5) lyingBody(c, CLERK_M[2], 160, 156, 1, { id: 'el' }); else fig(c, CLERK_M[2], 160, 166, { k: 'el', expr: 'sad' }); if (t > at(S, 'L29x', 3) - 0.3) plate(c, 40, 48, '外に出してくれ', '#c8c8d8'); }
    gunman(c, 250, 178, { flip: true, aim: b === 'H7' });
    return { z: 1.05, fx: 160, fy: 118 };
  }
};
withCuts(MH, [['H5', RBC], ['H7', RBC]]);

/* ---- MI: the last supper; the peepholes found and blocked, all but one at the cash corner; the section chief goes back in (moves: wine, lockers sliding, the last hole's glow) ---- */
const MI = {
  name: '最後の晩餐', ch: '1月27日 夜', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'H6', 'L33', 'L31']);
    if (b === 'L32') { bankIn(c, t, { dark: true, bar: true }); hostRow(c, 70, 150, 5, { t, k: 'i' }); bankCounter(c, { dark: true }); steak(c, 200, 132); gunman(c, 270, 178, { flip: true }); if (t > at(S, 'L32', 2) - 0.3) plate(c, 40, 48, '高級なワイン', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 118 }; }
    if (b === 'L33') { bankIn(c, t, { dark: true, bar: true }); if (t < at(S, 'L33', 4)) { hostRow(c, 70, 150, 5, { t, k: 'i' }); gunman(c, 200, 160, { flip: true }); } for (let i = 0; i < 4; i++) { const k = sg(t, at(S, 'L33', 4) + i * 0.3, at(S, 'L33', 5) + i * 0.3); locker(c, lerp(-40, 40 + i * 50, k), 160); } const g = t > at(S, 'L33', 7) - 0.3; R(c, 260, 96, 50, 64, '#5c5c60'); for (let y = 98; y < 160; y += 4) R(c, 260, y, 50, 1, '#4c4c50'); E(c, 285, 120, 2, 2, g ? '#f8f0c8' : '#141414'); if (g) { glow(c, 285, 120, 12 + Math.sin(t * 4) * 2, 12, '#f8e8a8', 0.5); plate(c, 40, 72, 'キャッシュコーナーの穴', '#f8e8b0'); } if (t > at(S, 'L33', 3) - 0.3) plate(c, 40, 48, '穴に気づいた', '#f8c8c8'); return { z: 1.04, fx: 200, fy: 112 }; }
    bankOut(c, t, { time: 'night', shut: 1, gap: 8, holes: 1, lit: true, police: true }); const k = sg(t, at(S, 'L31', 0), at(S, 'L31', 1) + 0.8); hireCar(c, lerp(330, 220, k), 168); if (t > at(S, 'L31', 4) - 0.3) plate(c, 40, 48, 'チャンスがあれば、合図を', '#f8e8b0'); if (t > at(S, 'L31', 7) - 0.3) { const k2 = sg(t, at(S, 'L31', 7), at(S, 'L31', 8) + 0.8); fig(c, CLERK_M[2], lerp(230, 150, k2), 170, { k: 'e2', f: Math.floor(t * 4) & 3, flip: true }); }
    return { z: 1.04, fx: 180, fy: 120 };
  }
};
withCuts(MI, [['H6', RBR]]);

/* ---- MJ: January 28 — two nights without rest; the watchers at the last hole, second by second: "隙なし" (moves: the eye at the hole, the notebook filling) ---- */
const MJ = {
  name: '隙なし', ch: '1月28日', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'T2', 'K1', 'K2', 'K3', 'L35x']);
    if (b === 'L34') { bankIn(c, t, { dark: true, bar: true, hour: 5, min: 10 }); hostRow(c, 70, 150, 5, { t, k: 'j' }); bankCounter(c, { dark: true }); gunman(c, 250, 178, { flip: true }); yearFlash(c, t, at(S, 'L34', 0), '1979年', 216, 10, '1月28日'); if (t > at(S, 'L34', 4) - 0.3) plate(c, 40, 48, '朝5時すぎ', '#f8e8b0'); if (t > at(S, 'L34', 6) - 0.3) plate(c, 40, 72, '7時15分なのに', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 110 }; }
    const view = (c, t) => { bankIn(c, t, { dark: true, bar: true }); R(c, 140, 118, 60, 8, '#6c5434'); gunman(c, 160, 152, {}); newspaper(c, 176, 112, 0.6); bankCounter(c, { dark: true }); };
    const recs = ['味噌汁 1.5秒', '飲み物 隙なし', '新聞 まったく隙なし'];
    const n = b === 'K1' ? 1 : b === 'K2' ? 2 : b === 'K3' || b === 'L35x' ? 3 : 0;
    if (b === 'L35' || b === 'T2') { peep(c, t, view, 56); if (b === 'L35') { if (t > at(S, 'L35', 3) - 0.3) plate(c, 40, 48, '秒単位の記録', '#f8e8b0'); } else plate(c, 40, 48, '隙なし', '#f8c8c8'); return { z: 1.03 + 0.03 * Math.sin(t * 0.7), fx: 160, fy: 92 }; }
    R(c, 0, 0, W, H, '#060608'); c.save(); c.beginPath(); c.arc(84, 90, 44, 0, TAU); c.clip(); c.translate(-76, -2); view(c, t); c.restore(); notebook(c, 140, 44, recs, n); if (b === 'L35x') { if (t > at(S, 'L35x', 0) - 0.3) plate(c, 40, 120, '1秒を超える隙を', '#f8e8b0'); }
    return { z: 1.03, fx: 160, fy: 90 };
  }
};

/* ---- MK: the climax — the clothes swap and "not now"; 8:30 melon and newspaper; 8:40 the clerk leaves; 8:41 he dozes, the hand leaves the gun; the signal; "伏せろ" (moves: the swap, the head nodding, the palm, the rush) ---- */
const MK = {
  name: '8時41分', ch: '突入', bgm: 'pulse',
  init(S) { S.tS = at(S, 'L40', 0); S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38', 'L39', 'L40', 'L41', 'L42']);
    if (b === 'L36' || b === 'L37') { bankIn(c, t, { bar: true, hour: 8, min: 5 }); hostRow(c, 60, 150, 4, { t, k: 'k' }); const sw = t > at(S, 'L36', 3) - 0.3; fig(c, sw ? CLERK_M[1] : ROB, 220, 150, { sil: sw ? null : '#101014', k: 'sw1' }); if (sw) { fig(c, ROB, 180, 150, { k: 'sw2', sil: '#3c3c44' }); R(c, 175, 99, 10, 3, '#0c0c0c'); } bankCounter(c, {}); if (t > at(S, 'L36', 2) - 0.3) plate(c, 40, 48, '服を取り替える', '#f8e8b0'); if (t > at(S, 'L36', 4) - 0.3 && b === 'L36') plate(c, 40, 72, '人質解放や', '#f8c8c8'); if (b === 'L37') { fig(c, CLERK_M[2], 284, 150, { k: 'e3', arm: t > at(S, 'L37', 5) - 0.3 ? 'wave' : null, flip: true }); if (t > at(S, 'L37', 5) - 0.3) plate(c, 40, 72, '今はダメだ', '#f8c8c8'); } return { z: 1.05, fx: 180, fy: 110 }; }
    if (b === 'L38' || b === 'L39') { bankIn(c, t, { bar: true, hour: 8, min: b === 'L39' ? 41 : 30 }); R(c, 170, 124, 90, 8, '#6c5434'); const doze = b === 'L39' ? sg(t, at(S, 'L39', 3), at(S, 'L39', 3) + 1.5) : 0; if (doze > 0.5) rifle(c, 242, 126, 0.04); fig(c, ROB, 214 + Math.round(doze * 3), 154 + Math.round(doze * 5), { sil: '#101014', k: 'ds' }); if (doze <= 0.5) rifle(c, 236, 120, -0.3); newspaper(c, 196, 128 + doze * 4, 0.6); melon(c, 186, 120);
      const lv = at(S, 'L38', 9) - 0.3; if (b === 'L39') { } else if (t < lv) fig(c, CLERK_F[0], 150, 150, { k: 'tea' }); else fig(c, CLERK_F[0], lerp(150, 40, sg(t, lv, lv + 1.5)), 150, { k: 'tea', f: Math.floor(t * 5) & 3, flip: true }); hostRow(c, 20, 150, 3, { t, k: 'k2' }); bankCounter(c, {});
      if (b === 'L38') { plate(c, 40, 48, t > at(S, 'L38', 6) - 0.3 ? '8時40分' : '8時30分', '#f8e8b0'); if (t > at(S, 'L38', 10) - 0.3) plate(c, 40, 72, 'そばに、人質がいない', '#f8c8c8'); } else { plate(c, 40, 48, '8時41分', '#f8c8c8'); if (t > at(S, 'L39', 4) - 0.3) plate(c, 40, 72, '手が、離れている', '#f8c8c8'); }
      return { z: b === 'L39' ? 1.08 + 0.06 * sg(t, at(S, 'L39', 0), S.tS) : 1.05, fx: 214, fy: 112 }; }
    if (b === 'L40') { R(c, 0, 0, W, H, '#1c1814'); glow(c, 160, 92, 80, 50, '#5c4c3c', 0.4); const up = Math.sin((t - S.tS) * 6) > 0; c.save(); c.translate(160, 96 + (up ? -8 : 8)); E(c, 0, 0, 26, 16, '#e0c0a0'); for (let i = 0; i < 4; i++) R(c, -20 + i * 11, -26, 8, 20, '#e0c0a0'); R(c, 22, -10, 14, 8, '#e0c0a0'); R(c, -30, 10, 60, 30, '#e8e4d8'); c.restore(); plate(c, 40, 48, '合図', '#f8e8b0'); return { z: 1.1, fx: 160, fy: 96 }; }
    bankIn(c, t, { bar: true, hour: 8, min: 41 }); const tg = at(S, 'L41', 3);
    if (b === 'L41') { const k = sg(t, at(S, 'L41', 2), tg + 0.4); for (let i = 0; i < 7; i++) fig(c, SWAT, lerp(-30 - i * 20, 40 + i * 24, k), 150, { k: 'sw' + i, f: Math.floor(t * 8 + i) & 3, arm: t > tg ? 'point' : null }); if (t < at(S, 'L41', 6)) fig(c, ROB, 250, 150, { sil: '#101014', k: 'gs', expr: 'shock' }); hostRow(c, 200, 176, 2, { t, k: 'dn', sil: '#8c8478' }); bankCounter(c, {}); for (let i = 0; i < 8; i++) { const ts = tg + 0.2 + i * 0.12; if (t > ts && t < ts + 0.08) { muzzleFlash(c, 160 + (i % 3) * 20, 112, 1, 1); flashScreen(c, 0.2); } } if (t > at(S, 'L41', 0) - 0.3) plate(c, 40, 48, '伏せろ！', '#f8c8c8'); if (t > at(S, 'L41', 5) - 0.3) plate(c, 40, 72, '8発、3発が命中', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 110 }; }
    for (let i = 0; i < 4; i++) fig(c, SWAT, 110 + i * 26, 150, { k: 'sw' + i }); bankCounter(c, {}); lyingBody(c, ROB, 240, 156, 1, { id: 'gd', dark: '#101014' }); if (t > at(S, 'L42', 4) - 0.3) { const k = sg(t, at(S, 'L42', 4), at(S, 'L42', 5) + 1); for (let i = 0; i < 5; i++) fig(c, STAFF[i], lerp(120 + i * 22, -40 + i * 22, k), 166, { k: 'res' + i, f: Math.floor(t * 4 + i) & 3, flip: true }); plate(c, 40, 48, '人質は全員救出', '#f8e8b0'); }
    return { z: 1.04, fx: 180, fy: 110 };
  }
};
MK.bgmTrack = (S, tr) => { const a = at(S, 'L39', 0), e = at(S, 'L41', 3); if (a < 1e8) tr.mute = [a - 0.5, e + 1.5]; };

/* ---- MM: the end — the hospital; the mother's words; a funeral of three; four lives (candles); the one hole that was never found (moves: the monitor line, the candles, the light in the hole) ---- */
const MM = {
  name: 'のぞき穴', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'M1', 'L44', 'L45', 'L46']);
    if (b === 'L43') { hospital(c, t - at(S, 'L43', 0)); if (t > at(S, 'L43', 1) - 0.3) plate(c, 40, 48, '1月28日 夕方', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L44') { roomBg(c, { wall: '#5c5448', wall2: '#544c40', floor: '#3c342c' }); R(c, 130, 90, 60, 40, '#2c2c2c'); R(c, 150, 70, 20, 20, '#e8e4d8'); candle(c, 140, 128, t, 0, 1); candle(c, 180, 128, t, 1, 1); fig(c, MOM, 100, 160, { k: 'fu1', expr: 'sad' }); fig(c, { id: 'oj', top: 'jacket', coat: '#2c2c30', shirt: '#e8e8e8', pants: '#2c2c30', shoes: '#141414', skin: '#d8b494', hair: '#6c6c6c', hairStyle: 'side', tie: '#3c3c44' }, 220, 160, { k: 'fu2', flip: true }); fig(c, { id: 'bz', top: 'jacket', coat: '#2c2c2c', shirt: '#2c2c2c', pants: '#2c2c2c', shoes: '#141414', skin: '#d8b494', hair: '#d8b494', hairStyle: 'short' }, 260, 160, { k: 'fu3', flip: true }); if (t > at(S, 'L44', 3) - 0.3) plate(c, 40, 48, '参列は、3人だけ', '#c8c8d8'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L45') { R(c, 0, 0, W, H, '#0c0a10'); const nm = ['楠本正己警部補', '前畑和明巡査', '支店長', '20歳の行員']; const ts = [at(S, 'L45', 0), at(S, 'L45', 0) + 1, at(S, 'L45', 1), at(S, 'L45', 2)]; for (let i = 0; i < 4; i++) if (t > ts[i] - 0.3) { candle(c, 70 + i * 60, 130, t, i, 1); } const cur = ts.filter(x => t > x - 0.3).length; if (cur > 0 && t < at(S, 'L45', 3)) plate(c, 40, 48, nm[cur - 1], '#f8e8b0'); if (t > at(S, 'L45', 3) - 0.3) plate(c, 40, 48, '奪われた命、4人', '#f8e8b0'); if (t > at(S, 'L45', 6) - 0.3) plate(c, 40, 72, '人質事件で、初めての死者', '#c8c8d8'); return { z: 1.04, fx: 160, fy: 100 }; }
    bankOut(c, t, { time: 'dawn', shut: 1, gap: 8, holes: 1, lit: true }); const k = sg(t, at(S, 'L46', 3), S.tEnd + 1); c.save(); c.globalAlpha = 0.4 * k; PF(c, [90, 112, 160, 30, 230, 30], '#f8f0c8'); c.restore(); if (t > at(S, 'L46', 2) - 0.3) plate(c, 40, 48, 'たった一つの、のぞき穴', '#f8e8b0'); dim(c, sg(t, S.tEnd, S.dur) * 0.7);
    return { z: 1.04 + 0.08 * sg(t, at(S, 'L46', 0), S.dur), fx: 90, fy: 112 };
  }
};
withCuts(MM, [['M1', MOC]]);

/* ---- Short / TikTok only ---- */
const SS1 = { name: 'のぞき穴', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { peep(c, t, (c, t) => { bankIn(c, t, { dark: true, bar: true }); hostRow(c, 100, 150, 6, { sil: '#4c4c54', k: 'z' }); gunman(c, 168, 152, { flip: true, aim: true }); bankCounter(c, { dark: true }); }, 58); if (t > at(S, 'S1', 1) - 0.3) plate(c, 40, 48, '42時間', '#f8c8c8'); return { z: 1.06 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 92 }; } };
const SS2 = { name: '3日目の朝', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { peep(c, t, (c, t) => { bankIn(c, t, { bar: true, hour: 8, min: 41 }); R(c, 140, 118, 60, 8, '#6c5434'); fig(c, ROB, 160, 152 + Math.round(sg(t, 1, 3) * 3), { sil: '#101014', k: 'ss' }); rifle(c, 182, 120, -0.3 + 0.3 * sg(t, 1.5, 3)); newspaper(c, 150, 114, 0.6); bankCounter(c, {}); }, 58); return { z: 1.05 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 92 }; } };
