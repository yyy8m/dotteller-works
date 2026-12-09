/* ================= 記録 #036 人民寺院（ジョーンズタウン）: scenes ================= */
const JJC = (c, t) => closeUp(c, t, jonesFace({}), { bg: ['#140c14', '#2c1c2c'], spk: 'jones' });
const MAC = (c, t) => closeUp(c, t, wifeFace({ blink: blinkOf(t, 5) }), { bg: ['#1c2030', '#3c4458'], spk: 'tsuma' });

/* ---- JZ: cold open — the village cut out of the jungle at dusk; the vat of purple drink and paper cups; the empty benches (moves: palms, lamp, the cups appearing) ---- */
const JZ = {
  name: 'ジャングルの村', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0); S.t2 = at(S, 'C2', 0); S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (t < S.t1 - 0.3) { jungle(c, t, 'dusk'); huts(c, 18, 'dusk'); pavilion(c, t, { dusk: true, lamp: true }); plate(c, 40, 48, '1978年11月18日', '#f8e8b0'); plate(c, 40, 72, 'ガイアナ', '#c8d8f0'); return { z: 1.04 + 0.04 * sg(t, 0, S.t1), fx: 160, fy: 104 }; }
    if (t < S.t2 - 0.3) { R(c, 0, 0, W, H, '#1c1418'); R(c, 0, 136, W, H - 136, '#2c2018'); R(c, 156, 30, 2, 40, '#3c3c3c'); E(c, 157, 72, 4, 4, '#f8e098'); vat(c, 120, 140, { cups: Math.floor(18 * sg(t, S.t1, S.t1 + 4)) }); if (t > at(S, 'C1', 3) - 0.3) plate(c, 40, 48, '毒が、混ぜられていた', '#f86868'); return { z: 1.08, fx: 150, fy: 116 }; }
    jungle(c, t, 'night'); pavilion(c, t, { dusk: true }); dim(c, 0.35); bigNum(c, t, S.t2 + 0.5, 40, 48, 900, 0, '人を超える'); if (t > at(S, 'C2', 1) - 0.3) plate(c, 40, 72, 'うち、子ども 276人', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 110 };
  }
};

/* ---- JA: Indianapolis 1955 — the storefront church, the mixed congregation; the soup kitchen; the "healing" (a chicken liver on a cloth); the "revelations" (the detective's notes) (moves: steam, the crowd growing, the reveal) ---- */
const JA = {
  name: 'インディアナポリス', ch: '教会の誕生', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5', 'L5b']);
    if (b === 'L1') { church(c, t); jones(c, 160, 106, { s: 0.8 }); plate(c, 40, 48, '1955年', '#f8e8b0'); plate(c, 40, 72, 'インディアナポリス', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L2') { church(c, t); jones(c, 160, 106, { s: 0.8, arm: 'point' }); const k = sg(t, at(S, 'L2', 4), at(S, 'L2', 6)); const n = 4 + Math.floor(10 * k); for (let i = 0; i < n; i++) fig(c, FOL(i), 30 + (i % 7) * 40, 150 + Math.floor(i / 7) * 10, { s: 0.55, flip: true }); plate(c, 40, 48, '人種の平等', '#f8e8b0'); if (k > 0) plate(c, 40, 72, k < 1 ? '黒人の信者 15％' : '黒人の信者 半分近くに', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L3') { R(c, 0, 0, W, H, '#4c3c2c'); R(c, 0, 120, W, H - 120, '#3c2c1c'); R(c, 20, 110, 280, 10, '#8c6c44'); for (let i = 0; i < 6; i++) soupBowl(c, 40 + i * 46, 108, t + i); for (let i = 0; i < 5; i++) fig(c, FOL(i + 2), lerp(-20, 300, fr(t * 0.05 + i / 5)), 160, { s: 0.6, f: walk(t + i) }); bigNum(c, t, at(S, 'L3', 1), 40, 48, 2800, 0, '食／月'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L4') { church(c, t, { pews: false }); const k = sg(t, at(S, 'L4', 3), at(S, 'L4', 3) + 1.2); jones(c, 130, 140, { s: 0.9, arm: 'point' }); fig(c, FOL(4), 200, 140, { s: 0.9, flip: true }); if (k > 0) liver(c, 166, 112); plate(c, 40, 48, '心霊治療', '#f8e8b0'); if (k > 0.5) plate(c, 40, 72, '鶏の肝臓', '#f86868'); return { z: 1.08, fx: 166, fy: 104 }; }
    if (b === 'L5') { R(c, 0, 0, W, H, '#2c2c34'); R(c, 0, 130, W, H - 130, '#1c1c24'); const k = sg(t, at(S, 'L5', 3), at(S, 'L5', 3) + 0.8); memo(c, 50, 60, '住所…  電話番号…', 1); memo(c, 150, 100, '社会保障番号…', 1); if (k > 0) { R(c, 200, 40, 60, 40, '#5c4c3c'); fig(c, PRESS, 236, 100, { s: 0.7, sil: '#1c1c24', k: 'd' }); plate(c, 40, 48, '探偵が、前もって', '#f86868'); } return { z: 1.05, fx: 150, fy: 96 }; }
    church(c, t); dim(c, 0.3); jones(c, 160, 106, { s: 0.8, arm: 'point' }); const k = sg(t, at(S, 'L5b', 2), at(S, 'L5b', 2) + 2); E(c, 160, 58, 20 * k, 6 * k, DA('#f8e8b0', 0.5)); crowd(c, t, 40, 150, 9, { s: 0.55, dx: 30, flip: true }); plate(c, 40, 48, 'キリストのような存在', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 100 };
  }
};

/* ---- JB: the prophecy of 1967-07-15 (a distant flash); the caravan to Redwood Valley; the buses; bus No.7; the property handed over (moves: the flash, the road, the keys) ---- */
const JB = {
  name: '予言', ch: '核の予言', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8', 'L9', 'L10']);
    if (b === 'L6') { city(c, 'eve'); const k = sg(t, at(S, 'L6', 1), at(S, 'L6', 1) + 3); mushroom(c, t, k); if (k > 0 && k < 0.15) flashScreen(c, 0.4); plate(c, 40, 48, '1965年の予言', '#f8e8b0'); if (k > 0) plate(c, 40, 72, '1967年7月15日、核攻撃', '#f86868'); return { z: 1.04, fx: 170, fy: 96 }; }
    if (b === 'L7') { sky(c, 'day'); R(c, 0, 100, W, 30, '#8c9c5c'); for (let i = 0; i < 9; i++) { const x = i * 40 + 10; R(c, x, 82, 4, 20, '#5c4c2c'); E(c, x + 2, 80, 12, 10, '#4c7c3c'); } R(c, 0, 130, W, 40, '#5c5c5c'); for (let i = 0; i < 12; i++) R(c, i * 30 + (t * 30) % 30, 146, 14, 2, '#d8d8c8'); const k = sg(t, at(S, 'L7', 0), at(S, 'L7', 2)); for (let i = 0; i < 3; i++) bus(c, lerp(-130, 330, k) - i * 120, 158, { s: 0.8 }); plate(c, 40, 48, 'およそ140人', '#f8e8b0'); plate(c, 40, 72, 'レッドウッド・ヴァレーへ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L8') { city(c, 'day'); for (let i = 0; i < 4; i++) bus(c, ((t * 40 + i * 100) % 440) - 120, 160, { s: 0.7 }); plate(c, 40, 48, '毎週、10〜15台のバス', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L9') { R(c, 0, 0, W, H, '#3c4048'); R(c, 0, 140, W, H - 140, '#5c5c5c'); bus(c, 40, 150, { s: 2.2, no: 7 }); R(c, 240, 76, 4, 50, '#8c949c'); R(c, 252, 76, 30, 50, '#6c2424'); jones(c, 268, 124, { s: 0.7 }); plate(c, 40, 48, '7号車', '#f8e8b0'); plate(c, 160, 72, '鉄板の仕切り', '#c8d8f0'); return { z: 1.06, fx: 180, fy: 100 }; }
    R(c, 0, 0, W, H, '#3c2c24'); R(c, 0, 130, W, H - 130, '#2c2018'); R(c, 120, 100, 80, 30, '#6c4c2c'); const k = sg(t, at(S, 'L10', 0), at(S, 'L10', 2)); for (let i = 0; i < 5; i++) { const x = lerp(20 + i * 18, 140 + i * 8, k); R(c, x, 94 - i * 2, 10, 6, ['#c8a848', '#8c8c8c', '#c8a848', '#5c4c3c', '#e8e4d8'][i]); } for (let i = 0; i < 4; i++) fig(c, FOL(i), 30 + i * 22, 156, { s: 0.6 }); jones(c, 240, 156, { s: 0.7, flip: true }); plate(c, 40, 48, '財産を、教団へ', '#f8e8b0'); if (t > at(S, 'L10', 2) - 0.3) plate(c, 40, 72, 'クリスマスも、教団の家族と', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- JC: San Francisco — votes, the housing-authority chair, the First Lady; the wife's admission; the Bible slammed on the table (moves: ballots, the nameplate, the slam) ---- */
const JC = {
  name: 'サンフランシスコ', ch: '町の有力者', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13', 'MA1', 'L14', 'JJ1']);
    if (b === 'MA1') return MAC(c, t);
    if (b === 'JJ1') return JJC(c, t);
    if (b === 'L11') { city(c, 'day'); R(c, 130, 110, 60, 40, '#2c4c8c'); R(c, 150, 106, 20, 4, '#1c1c1c'); for (let i = 0; i < 6; i++) { const u = fr(t * 0.6 + i / 6); R(c, 150 + Math.sin(i) * 6, lerp(60, 106, u), 10, 6, '#f0f0e8'); } crowd(c, t, 20, 160, 6, { dx: 18, walk: true, s: 0.55 }); if (t > at(S, 'L11', 2) - 0.3) nameplate(c, 170, 130, '住宅公社委員会 委員長'); plate(c, 40, 48, '1975年 市長選挙', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L12') { sky(c, 'day'); R(c, 0, 130, W, 40, '#5c8c4c'); whitehouse(c, 100, 130); jones(c, 140, 160, { s: 0.6 }); fig(c, WIFE, 162, 160, { s: 0.6, flip: true }); plate(c, 40, 48, '大統領の夫人とも', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L13') { R(c, 0, 0, W, H, '#2c2c34'); newspaper(c, 110, 56, '牧師の妻、語る', { fs: 12 }); plate(c, 40, 48, '1977年', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    church(c, t, { pews: false }); const tk = at(S, 'L14', 1); const k = sg(t, tk - 0.6, tk); R(c, 110, 128, 100, 8, '#6c4c2c'); jones(c, 130, 160, { s: 0.9, arm: 'point' }); bible(c, 150, lerp(70, 112, k), 1); if (t > tk && t < tk + 0.15) flashScreen(c, 0.2); plate(c, 40, 48, '聖書を、テーブルに', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 };
  }
};

/* ---- JD: 1973 — the eight young defectors drive away; the hired plane over the highway; thirty followers at his house; the rehearsals (cups in rows, lights dim); 1972 newspapers cut 7→4 (moves: trucks, the plane, the cups) ---- */
const JD = {
  name: '8人の離反', ch: '1973年', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'JJ2', 'L17', 'L17b']);
    if (b === 'JJ2') return JJC(c, t);
    if (b === 'L15') { sky(c, 'eve'); R(c, 0, 96, W, 20, '#5c6c4c'); R(c, 0, 116, W, 50, '#4c4c4c'); for (let i = 0; i < 12; i++) R(c, i * 30 + (t * 50) % 30, 136, 14, 2, '#d8d8c8'); for (let i = 0; i < 3; i++) truck(c, 200 - i * 80 + Math.sin(t + i) * 2, 148, 1.1); if (t > at(S, 'L15', 4) - 0.3) plane(c, lerp(360, -40, fr((t - at(S, 'L15', 4)) * 0.1)), 60, 0.9); plate(c, 40, 48, '1973年 若い信者8人', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L16') { R(c, 0, 0, W, H, '#2c241c'); R(c, 0, 130, W, H - 130, '#3c2c1c'); R(c, 230, 50, 40, 50, '#1c2030'); jones(c, 250, 156, { s: 0.8, flip: true }); crowd(c, t, 20, 140, 15, { cols: 8, dx: 22, dy: 14, s: 0.5, seed: 1 }); plate(c, 40, 48, '30人を、自宅に', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L17') { R(c, 0, 0, W, H, '#14101c'); R(c, 0, 130, W, H - 130, '#1c1824'); const k = sg(t, at(S, 'L17', 1), at(S, 'L17', 1) + 3); for (let i = 0; i < 24 * k; i++) { const cx = 60 + (i % 12) * 18, cy = 120 + Math.floor(i / 12) * 14; PF(c, [cx - 3, cy - 7, cx + 3, cy - 7, cx + 2, cy, cx - 2, cy], '#d8d4c8'); } dim(c, 0.2 + 0.2 * Math.sin(t * 2) ** 2); plate(c, 40, 48, '実行されなかった計画', '#c8d8f0'); if (k > 0) plate(c, 40, 72, '自殺のまねごとの儀式', '#f86868'); return { z: 1.05, fx: 160, fy: 110 }; }
    R(c, 0, 0, W, H, '#3c3c44'); newspaper(c, 50, 74, '教団の内幕', { fs: 12 }); newspaper(c, 180, 66, '連載', { fs: 12 }); stamp(c, t, at(S, 'L17b', 2), 240, 124, '7回→4回', 90); plate(c, 40, 48, '1972年', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- JE: 1977 — the editor reads the article down the phone; Jones writes a note; "we must leave tonight"; the flight south; the village grows 50 → 900+; "paradise" (moves: the phone cord, the note being written, the plane, the huts appearing) ---- */
const JE = {
  name: '今夜発つ', ch: 'ガイアナへ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'JJ3', 'L20', 'L20b', 'L21', 'L21b']);
    if (b === 'JJ3') return JJC(c, t);
    if (b === 'L18') { R(c, 0, 0, W, H, '#2c2c34'); newspaper(c, 110, 56, '元信者の告発', { fs: 12 }); plate(c, 40, 48, '1977年', '#f8e8b0'); return { z: 1.05 + 0.03 * sg(t, at(S, 'L18', 0), at(S, 'L18', 0) + 6), fx: 160, fy: 96 }; }
    if (b === 'L19') { R(c, 0, 0, W, H, '#241c1c'); R(c, 0, 130, W, H - 130, '#3c2c24'); R(c, 40, 126, 240, 8, '#6c4c2c'); phone(c, 90, 120); L(c, 90, 114, 120, 80, '#1c1c1c'); jones(c, 126, 156, { s: 0.9 }); const k = sg(t, at(S, 'L19', 2), at(S, 'L19', 2) + 3); if (k > 0) memo(c, 170, 90, '今夜、発つ', k); plate(c, 40, 48, '電話で、記事を', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 104 }; }
    if (b === 'L20') { const k = sg(t, at(S, 'L20', 0), at(S, 'L20', 1) + 1); mapGuyana(c, t, k); if (t > at(S, 'L20', 3) - 0.3) plate(c, 40, 48, 'ジョーンズタウン', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L20b') { mapGuyana(c, t, 1); plate(c, 40, 48, '南米で、ただ一つ', '#f8e8b0'); plate(c, 40, 72, '英語が公用語の国', '#c8d8f0'); return { z: 1.05, fx: 220, fy: 110 }; }
    if (b === 'L21') { jungle(c, t, 'day'); const k = sg(t, at(S, 'L21', 2), at(S, 'L21', 3) + 2); huts(c, 4 + Math.floor(32 * k), 'day'); pavilion(c, t); plate(c, 40, 48, '社会主義者の楽園', '#f8e8b0'); plate(c, 40, 72, k < 0.5 ? '50人ほど' : '900人を超えて', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    jungle(c, t, 'day'); huts(c, 30, 'day'); pavilion(c, t); crowd(c, t, 40, 160, 10, { dx: 26, walk: true, s: 0.5 }); plate(c, 40, 48, '南国の楽園', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 114 };
  }
};

/* ---- JF (midpoint): Nov 17, 1978 — Congressman Ryan arrives; the whisper "I want to leave"; Jones: "Ryan is a CIA spy" (moves: plane landing, the folded note passed) ---- */
const JF = {
  name: '議員の訪問', ch: '1978年11月17日', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'T2', 'L24', 'JJ4']);
    if (b === 'JJ4') return JJC(c, t);
    if (b === 'L22') { jungle(c, t, 'day'); huts(c, 30); pavilion(c, t); const k = sg(t, at(S, 'L22', 0), at(S, 'L22', 1) + 1); fig(c, RYAN, lerp(-20, 120, k), 160, { s: 0.7, f: k < 1 ? walk(t) : -1 }); fig(c, PRESS, lerp(-44, 96, k), 160, { s: 0.7, f: k < 1 ? walk(t + 1) : -1 }); plate(c, 40, 48, '1978年11月17日', '#f8e8b0'); plate(c, 40, 72, '下院議員 レオ・ライアン', '#c8d8f0'); return { z: 1.04, fx: 140, fy: 114 }; }
    if (b === 'L23' || b === 'T2') { jungle(c, t, 'dusk'); pavilion(c, t, { dusk: true, lamp: true }); fig(c, RYAN, 120, 160, { s: 0.9 }); fig(c, FOL(3), 150, 160, { s: 0.9, flip: true }); const id = b === 'T2' ? 'T2' : 'L23', k = sg(t, at(S, id, 0) + 0.5, at(S, id, 0) + 1.5); if (k > 0) { R(c, lerp(150, 132, k), 124, 8, 6, '#f0ead8'); } plate(c, 40, 48, 'この村を、離れたい', '#f8e8b0'); return { z: 1.08, fx: 140, fy: 116 }; }
    jungle(c, t, 'dusk'); pavilion(c, t, { dusk: true, lamp: true }); dim(c, 0.3); jones(c, 160, 136, { s: 0.8 }); plate(c, 40, 48, 'ジョーンズは、言った', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 104 };
  }
};

/* ---- JG: Nov 18 afternoon — the airstrip at Port Kaituma; the trailer arrives; the shots (far, small flashes, nobody shown falling); the camera's few seconds of film (moves: the plane, the truck, the film running) ---- */
const JG = {
  name: '空港', ch: 'ポート・カイトゥマ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27']);
    if (b === 'L27') { R(c, 0, 0, W, H, '#1c1c1c'); filmFrames(c, t, 60 - (t * 20) % 48, 70); plate(c, 40, 48, '数秒間の映像', '#f8e8b0'); plate(c, 40, 132, 'ボブ・ブラウンのカメラ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    sky(c, 'day'); R(c, 0, 110, W, 60, '#7c8c4c'); R(c, 0, 128, W, 14, '#a89c7c'); for (let i = 0; i < 6; i++) { const x = i * 60; E(c, x, 104, 24, 12, '#3c6c34'); } plane(c, 200, 124, 1.4);
    if (b === 'L25') { const k = sg(t, at(S, 'L25', 1), at(S, 'L25', 2) + 2); for (let i = 0; i < 5; i++) fig(c, i === 0 ? RYAN : FOL(i), lerp(-20, 150, k) - i * 16, 160, { s: 0.6, f: k < 1 ? walk(t + i) : -1 }); plate(c, 40, 48, '11月18日 午後', '#f8e8b0'); plate(c, 40, 72, 'ポート・カイトゥマの空港', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L26', 0), at(S, 'L26', 0) + 2); truck(c, lerp(-80, 40, k), 150, 1); for (let i = 0; i < 4; i++) fig(c, GUARD, lerp(-60, 60, k) + i * 14, 160, { s: 0.6, sil: '#141414', k: 'g' }); const ts = at(S, 'L26', 0) + 2.2; if (t > ts && t < ts + 2 && fr(t * 4) < 0.3) muzzleFlash(c, 110, 130, 1, 0.6); if (t > at(S, 'L26', 1) - 0.3) { dim(c, 0.35); plate(c, 40, 48, '議員ら5人が、殺害', '#f86868'); } return { z: 1.04, fx: 150, fy: 110 };
  }
};

/* ---- JH: the evening assembly — the pavilion under a single lamp; the vat; music stops before the name of the poison (moves: lamp sway, the cups) ---- */
const JH = {
  name: '夕方の集会', ch: '11月18日 夕方', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29']);
    if (b === 'L28') { jungle(c, t, 'dusk'); huts(c, 24, 'dusk'); pavilion(c, t, { dusk: true, lamp: true }); crowd(c, t, 90, 136, 16, { cols: 8, dx: 18, dy: 6, s: 0.4, sil: '#1c1820' }); plate(c, 40, 48, 'その日の夕方', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L28', 0), S.dur), fx: 160, fy: 110 }; }
    R(c, 0, 0, W, H, '#140c14'); R(c, 0, 140, W, H - 140, '#1c1418'); const sw = Math.sin(t * 1.1) * 6; L(c, 150, 30, 150 + sw, 50, '#3c3c3c'); E(c, 150 + sw, 52, 3, 3, '#f8e098'); vat(c, 130, 150, { cups: 18 }); plate(c, 40, 48, 'フレーバー・エイド', '#c8a8f8'); if (t > at(S, 'L29', 2) - 0.3) plate(c, 40, 72, 'シアン化物', '#f86868'); return { z: 1.06, fx: 150, fy: 116 };
  }
};

/* ---- JI: reported as mass suicide; the survivors: mass murder; the "death tape"; the soldier's account (moves: newspaper zoom, reels turning, the waveform) ---- */
const JI = {
  name: '死のテープ', ch: '集団自殺か、大量殺人か', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32', 'L33']);
    if (b === 'L30') { R(c, 0, 0, W, H, '#2c2c34'); newspaper(c, 130, 62, '集団自殺', {}); plate(c, 40, 48, 'はじめの報道', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L30', 0), S.dur), fx: 160, fy: 96 }; }
    if (b === 'L31') { R(c, 0, 0, W, H, '#1c1c24'); R(c, 0, 130, W, H - 130, '#141418'); for (let i = 0; i < 3; i++) fig(c, FOL(i + 1), 80 + i * 40, 156, { s: 0.8, sil: '#3c3c48', k: 's' }); stamp(c, t, at(S, 'L31', 1), 240, 90, '大量殺人', 90); plate(c, 40, 48, '生き残った人々の証言', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 106 }; }
    if (b === 'L32') { R(c, 0, 0, W, H, '#14141a'); tape(c, 160, 96, t); for (let i = 0; i < 60; i++) { const a = Math.abs(Math.sin(i * 1.7 + t * 9)) * (6 + 10 * hash(i + Math.floor(t * 6))); R(c, 70 + i * 3, 140 - a / 2, 2, a, '#c83c3c'); } plate(c, 40, 48, '死のテープ', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 100 }; }
    jungle(c, t, 'grey'); pavilion(c, t); dim(c, 0.25); fig(c, SOLD, 120, 160, { s: 0.8 }); fig(c, SOLD, 150, 160, { s: 0.8, flip: true }); plate(c, 40, 48, '駆けつけた米軍の兵士', '#c8d8f0'); return { z: 1.04, fx: 150, fy: 110 };
  }
};

/* ---- JJ: the count — 914, of them 276 children (shown as rows of small candles, never bodies); the record until 2001 (moves: candles lighting one by one) ---- */
const JJ = {
  name: '914人', ch: '犠牲者', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35']); R(c, 0, 0, W, H, '#0c0c14'); R(c, 0, 140, W, H - 140, '#141420');
    const k = sg(t, at(S, 'L34', 0), at(S, 'L34', 1) + 2); const n = Math.floor(120 * k); for (let i = 0; i < n; i++) { const x = 20 + (i % 30) * 9.5, y = 96 + Math.floor(i / 30) * 12, kid = i % 10 < 3; R(c, x, y, 2, kid ? 3 : 5, '#e8e4d8'); E(c, x + 1, y - 2 + Math.sin(t * 6 + i) * 0.5, 1.5, 2, i % 3 ? '#f8c868' : '#f8e098'); }
    if (b === 'L34') { bigNum(c, t, at(S, 'L34', 0), 40, 48, 914, 0, '人'); if (t > at(S, 'L34', 1) - 0.3) plate(c, 140, 48, 'うち、子ども 276人', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 104 }; }
    plate(c, 40, 48, '2001年まで、最多', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 };
  }
};

/* ---- JK: the end of the church — bankrupt, dissolved; the SF building fell in the 1989 quake, now a post office; 5,000 pages, every request refused (moves: the stamp, the shaking, the stack and the stamps) ---- */
const JK = {
  name: 'その後', ch: '消えた教団', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38']);
    if (b === 'L36') { R(c, 0, 0, W, H, '#2c241c'); R(c, 60, 50, 200, 90, '#e8e4d8'); TX(c, '人民寺院', 120, 70, '#2c2c2c', 16, null); for (let i = 0; i < 4; i++) R(c, 80, 100 + i * 8, 160, 2, '#8c8c8c'); stamp(c, t, at(S, 'L36', 1), 120, 120, '破産', 70); stamp(c, t, at(S, 'L36', 3), 210, 120, '解散', 70); plate(c, 40, 48, '1978年の終わり', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L37') { city(c, 'day'); const k = sg(t, at(S, 'L37', 1), at(S, 'L37', 1) + 1.5), q = k > 0 && k < 1 ? Math.sin(t * 60) * 3 : 0; if (k < 1) { c.save(); c.translate(q, 0); R(c, 100, 70 + 60 * k, 120, 60 * (1 - k), '#8c7c6c'); c.restore(); } else postOffice(c, 100, 130); plate(c, 40, 48, k < 1 ? '1989年の地震' : '今は、郵便局', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#2c2c34'); R(c, 0, 140, W, H - 140, '#1c1c24'); docs(c, 70, 140, 30); docs(c, 140, 140, 24); bigNum(c, t, at(S, 'L38', 0), 40, 48, 5000, 0, 'ページ'); for (let i = 0; i < 3; i++) stamp(c, t, at(S, 'L38', 3) + i * 0.5, 230, 70 + i * 30, '却下', 64); return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- JL: the bowl of soup in Indianapolis and the paper cup in the jungle; the end card (moves: steam, dusk falling) ---- */
const JL = {
  name: '旅の終わり', ch: '楽園', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    const k = sg(t, at(S, 'L39', 2), at(S, 'L39', 2) + 3); jungle(c, t, k < 0.5 ? 'dusk' : 'night'); pavilion(c, t, { dusk: true, lamp: true }); dim(c, 0.3 + 0.3 * k);
    R(c, 70, 120, 60, 20, '#3c2c1c'); soupBowl(c, 100, 118, t); if (k > 0) { const cx = 220, cy = 138; PF(c, [cx - 5, cy - 12, cx + 5, cy - 12, cx + 4, cy, cx - 4, cy], DA('#f0f0e8', k)); }
    plate(c, 40, 48, '人種の平等を訴えた教会', '#f8e8b0'); return { z: 1.04 - 0.02 * sg(t, at(S, 'L39', 0), S.dur), fx: 160, fy: 110 };
  }
};

const SS1 = { name: 'ジャングルの村', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { jungle(c, t, 'day'); huts(c, 30); pavilion(c, t); return { z: 1.15 + 0.1 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
const SS2 = { name: '集会', ch: '', bgm: 'requiem', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { jungle(c, t, 'dusk'); pavilion(c, t, { dusk: true, lamp: true }); vat(c, 160, 140, { cups: 12 }); return { z: 1.15 + 0.1 * sg(t, 0, S.dur), fx: 170, fy: 116 }; } };

[JZ, JA, JB, JC, JD, JE, JF, JG, JH, JI, JJ, JK, JL].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
