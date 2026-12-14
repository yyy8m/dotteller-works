/* ================= 記録 #035 あさま山荘事件: scenes ================= */
const FACE = (fn, bg, spk) => (c, t) => closeUp(c, t, fn({ blink: blinkOf(t, 5) }), { bg, spk });
const SKC = (c, t) => closeUp(c, t, redFace({}), { bg: ['#06060a', '#1c1c24'], spk: 'sakaguchi' });
const HJC = FACE(hostFace, ['#1c1820', '#3c3440'], 'hitojichi');
const HHC = FACE(hahaFace, ['#1c2024', '#3c4448'], 'haha');
// the lodge on its cliff, seen from the road, with the police lines in front
function siege(c, t, o = {}) { const n = o.time === 'night'; sky(c, o.time || 'grey'); mtAsama(c, t, o.time || 'day', 70); ridges(c, o.time || 'day'); lodge(c, t, { time: o.time, broken: o.broken, lights: o.lights }); if (o.beams) floodBeams(c, t); if (o.snow !== false) snowfall(c, t, 30); }

/* ---- AZ: cold open — the snowy lodge; the crane swings its iron ball; then a TV set at home: 89.7% (moves: snow, the swing, the TV scanlines) ---- */
const AZ = {
  name: '雪の山荘', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.t1 = at(S, 'C1', 0); S.t2 = at(S, 'C2', 0); S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (t < S.t2 - 0.3) { siege(c, t, { broken: t > S.t1 + 3 ? 1 : 0 }); if (t > S.t1 - 0.3) { const sw = Math.sin((t - S.t1) * 1.4) * 0.9; crane(c, 10, 166, sw); } return { z: 1.05 + 0.05 * sg(t, 0, S.t2), fx: 190, fy: 100 }; }
    siege(c, t, { time: 'night', snow: true }); dim(c, 0.25); if (t > S.t2 + 0.4) plate(c, 40, 48, '人質：管理人の妻', '#f8e8b0'); if (t > at(S, 'C2', 2) - 0.3) plate(c, 40, 72, '10日間の籠城', '#c8d8f0'); /* 連絡45: the 89.7% TV rating is told once, at the end (L43) */
    return { z: 1.08, fx: 160, fy: 96 };
  }
};

/* ---- AA: the Red Army — robberies for money and guns; the mountain hideout; "sokatsu" turns to violence (no picture of it: the hut, the lamp going out, the count 12); over the snowy ridges into Nagano; 29 → 5 (moves: flashlights, the count, the fading figures) ---- */
const AA = {
  name: '連合赤軍', ch: '山を越えた5人', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4', 'L5']);
    if (b === 'L1') { R(c, 0, 0, W, H, '#1c1c20'); newsBoard(c, 30, 40, '銀行強盗', '1971年'); newsBoard(c, 150, 56, '銃砲店襲撃', '銃と弾薬'); for (let i = 0; i < 3; i++) red(c, 250 + i * 18, 168, { gun: i === 1, s: 0.8 }); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L2') { hut(c, t); for (let i = 0; i < 5; i++) red(c, 60 + i * 14, 160, { gun: false, s: 0.6 }); plate(c, 40, 48, '連合赤軍', '#f86868'); plate(c, 40, 72, '群馬の山岳ベース', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L3') { const k = sg(t, at(S, 'L3', 0), at(S, 'L3', 3)); hut(c, t, { lamp: fr(t * 0.7) > 0.15 * k }); dim(c, 0.4 * k); stamp(c, t, at(S, 'L3', 3), 240, 60, '12人', 70); plate(c, 40, 48, '総括', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L4') { sky(c, 'night'); ridges(c, 'night'); R(c, 0, 130, W, H - 130, '#2c3038'); snowfall(c, t, 50, 1.4); const k = sg(t, at(S, 'L4', 1), at(S, 'L4', 0) + 9); for (let i = 0; i < 9; i++) { const x = lerp(-20, 300, k) - i * 16; red(c, x, 156 - i % 2, { gun: false, s: 0.6, f: walk(t + i) }); if (i % 3 === 0) { c.save(); c.globalAlpha = 0.25; PF(c, [x + 4, 132, x + 40, 120, x + 40, 146], '#f8f0c8'); c.restore(); } } plate(c, 40, 48, '雪山を越えて、長野へ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 110 }; }
    R(c, 0, 0, W, H, '#14141a'); const k = sg(t, at(S, 'L5', 1), at(S, 'L5', 3)); for (let i = 0; i < 29; i++) { const gx = 40 + (i % 10) * 24, gy = 60 + Math.floor(i / 10) * 40, keep = [3, 8, 14, 21, 27].includes(i); c.save(); c.globalAlpha = keep ? 1 : 1 - k; red(c, gx, gy + 30, { gun: false, s: 0.5, k: 'g' }); c.restore(); }
    plate(c, 40, 48, t > at(S, 'L5', 3) - 0.3 ? '残りは、5人' : '29人', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- AB: Feb 19 — the empty Satsuki villa; the squad calls out; gunfire from the window; the five run to the Asama lodge; the caretaker's wife alone; "no one can drive" (moves: snow, flashes, the run) ---- */
const AB = {
  name: 'さつき山荘', ch: '2月19日', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8', 'SK1', 'L9']);
    if (b === 'SK1') return SKC(c, t);
    if (b === 'L6') { satsuki(c, t); snowfall(c, t, 25); for (let i = 0; i < 5; i++) red(c, lerp(40, 200, sg(t, at(S, 'L6', 0), at(S, 'L6', 2))) + i * 12, 150, { gun: false, s: 0.7, f: walk(t + i) }); plate(c, 40, 48, '2月19日', '#f8e8b0'); plate(c, 40, 72, '無人の別荘', '#c8d8f0'); return { z: 1.05, fx: 180, fy: 110 }; }
    if (b === 'L7') { satsuki(c, t); snowfall(c, t, 25); for (let i = 0; i < 5; i++) fig(c, PREF, 40 + i * 20, 156, { blink: blinkOf(t, i), s: 0.85 }); const shot = t > at(S, 'L7', 2) - 0.3; if (shot && fr(t * 2.2) < 0.2) { muzzleFlash(c, 206, 106, -1, 1); flashScreen(c, 0.15); } plate(c, 40, 48, shot ? '返ってきたのは、銃弾' : '外へ出てきなさい', shot ? '#f86868' : '#f8e8b0'); return { z: 1.05 + 0.05 * sg(t, at(S, 'L7', 2), S.dur), fx: 170, fy: 110 }; }
    siege(c, t); const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 1)); if (b === 'L8') for (let i = 0; i < 5; i++) red(c, lerp(-30, 140, k) - i * 14, 130, { s: 0.6, f: walk(t + i) });
    if (b === 'L9' || t > at(S, 'L8', 2) - 0.3) { const wx = 194, wy = 112; R(c, wx, wy, 16, 12, '#e8c878'); fig(c, HOST, wx + 8, wy + 22, { s: 0.35 }); if (b === 'L9') { fig(c, RED, wx + 22, wy + 22, { sil: '#0c0c10', s: 0.35, k: 'w' }); if (t > at(S, 'L9', 2) - 0.3) plate(c, 40, 48, '運転免許は、だれも', '#f8e8b0'); else plate(c, 40, 48, '人質をとって、籠城', '#f86868'); } else plate(c, 40, 48, '管理人の妻、ひとり', '#f8e8b0'); }
    return { z: 1.05, fx: 190, fy: 104 };
  }
};

/* ---- AC: no demands — "we fight here"; a phone ringing unanswered; the cross-section: the lodge built like a fortress on its cliff; food for 20 days (moves: the ringing phone, the snow, the crates) ---- */
const AC = {
  name: '要求のない籠城', ch: '徹底抗戦', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'SK2', 'L11', 'L12', 'L13']);
    if (b === 'SK2') return SKC(c, t);
    if (b === 'L10') { R(c, 0, 0, W, H, '#14100c'); R(c, 0, 130, W, H - 130, '#2c2418'); R(c, 220, 40, 60, 50, '#3c4858'); R(c, 248, 40, 4, 50, '#14100c'); for (let i = 0; i < 5; i++) red(c, 60 + i * 30, 160, { gun: i !== 4, blink: 0, s: 0.9 }); plate(c, 40, 48, '坂口弘', '#f8e8b0'); return { z: 1.05, fx: 140, fy: 110 }; }
    if (b === 'L11') { R(c, 0, 0, W, H, '#14100c'); const ring = fr(t * 0.8) < 0.5; R(c, 130, 100, 60, 26, '#1c1c1c'); R(c, 126, 90, 68, 12, '#2c2c2c'); E(c, 160, 113, 10, 8, '#e8e8e8'); if (ring) { for (let i = 0; i < 3; i++) L(c, 120 - i * 6, 84 - i * 6, 112 - i * 6, 76 - i * 6, '#f8e8b0', 2); for (let i = 0; i < 3; i++) L(c, 200 + i * 6, 84 - i * 6, 208 + i * 6, 76 - i * 6, '#f8e8b0', 2); } plate(c, 40, 48, '要求は、なし', '#f8e8b0'); plate(c, 40, 72, '電話にも出ない', '#c8d8f0'); return { z: 1.06, fx: 160, fy: 100 }; }
    if (b === 'L12') { sky(c, 'grey'); R(c, 0, 150, W, H - 150, '#d8dce4'); PF(c, [0, 92, 150, 92, 250, 170, 0, 170], '#8c8c94'); R(c, 0, 86, 150, 8, '#5c5c64'); R(c, 150, 60, 90, 112, '#7c5c3c'); for (let k = 0; k < 3; k++) { R(c, 150, 92 + k * 26, 90, 2, '#5c4428'); TX(c, (3 - k) + '階', 196, 72 + k * 26, '#f0e8d0', 12, null); } PF(c, [140, 64, 195, 34, 250, 64], '#e8ecf0'); fig(c, PREF, 60, 86, { s: 0.7 }); plate(c, 40, 48, '玄関は3階、前は道路', '#f8e8b0'); plate(c, 40, 72, '要塞のような山荘', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#1c1810'); R(c, 0, 130, W, H - 130, '#3c3020'); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { R(c, 50 + i * 40, 128 - k * 22, 34, 20, '#8c6c44'); R(c, 50 + i * 40, 128 - k * 22, 34, 2, '#a88c5c'); }
    bigNum(c, t, at(S, 'L13', 0), 200, 72, 20, 0, '日分'); if (t > at(S, 'L13', 1) - 0.3) plate(c, 40, 48, '兵糧攻めは、無理', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 100 };
  }
};

/* ---- AD: voices — the hostage's family from the armoured car; Feb 22, Yoshino's mother: "can you shoot your mother?"; the bullet sparks off the car (moves: the loudspeaker rings, the spark) ---- */
const AD = {
  name: '母の呼びかけ', ch: '説得', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13b', 'L14', 'HH1', 'L15']);
    if (b === 'HH1') return HHC(c, t);
    siege(c, t); armored(c, 30, 166, { speaker: true }); const sp = fr(t * 1.2); c.save(); c.globalAlpha = 0.5 * (1 - sp); c.strokeStyle = '#f8e8b0'; c.beginPath(); c.arc(86, 116, 8 + sp * 30, -0.6, 0.6); c.stroke(); c.restore();
    if (b === 'L13b') { plate(c, 40, 48, '人質の家族の呼びかけ', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L14') { if (t > at(S, 'L14', 3) - 0.3 && fr(t * 1.5) < 0.15) muzzleFlash(c, 196, 104, -1, 1); plate(c, 40, 48, '2月22日', '#f8e8b0'); plate(c, 40, 72, '吉野雅邦の母', '#c8d8f0'); return { z: 1.05, fx: 150, fy: 110 }; }
    const hit = fr(t * 0.9) < 0.12; if (hit) { muzzleFlash(c, 196, 104, -1, 1); for (let i = 0; i < 6; i++) L(c, 108, 134, 108 + Math.cos(i) * 10, 134 + Math.sin(i * 2) * 8, '#f8f0a0'); }
    plate(c, 40, 48, 'それでも、撃った', '#f86868'); return { z: 1.08, fx: 120, fy: 120 };
  }
};

/* ---- AE: Feb 22 — a civilian walks up with the fruit basket to take the hostage's place; shot, he crawls up the steps; two officers shot behind the armoured car; the power cut, floodlights; the lamp shot out (moves: the walk, the beams, the shattered lamp) ---- */
const AE = {
  name: '身代わりの男', ch: '2月22日', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L19', 'L19b']);
    if (b === 'L19' || b === 'L19b') { siege(c, t, { time: 'night', lights: true, beams: true }); if (b === 'L19b') { const k = sg(t, at(S, 'L19b', 1), at(S, 'L19b', 1) + 0.3); if (k > 0 && k < 1) { muzzleFlash(c, 196, 104, -1, 1); for (let i = 0; i < 8; i++) R(c, 260 + Math.cos(i) * 20 * k, 162 - Math.abs(Math.sin(i)) * 30 * k, 2, 2, '#f8f4d8'); } plate(c, 40, 48, '投光器も、撃ち抜かれた', '#f8e8b0'); } else plate(c, 40, 48, '電気が、止められた', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 }; }
    siege(c, t);
    if (b === 'L16') { const k = sg(t, at(S, 'L16', 1), at(S, 'L16', 3)); fig(c, CIV, lerp(10, 130, k), 132, { f: k < 1 ? walk(t) : -1, s: 0.7 }); R(c, lerp(10, 130, k) + 6, 108, 8, 6, '#c89848'); plate(c, 40, 48, '身代わりになる', '#f8e8b0'); return { z: 1.06, fx: 140, fy: 106 }; }
    if (b === 'L17') { const shot = at(S, 'L17', 0) + 0.6, k = sg(t, at(S, 'L17', 1), at(S, 'L17', 2)); if (t > shot - 0.1 && t < shot + 0.2) { muzzleFlash(c, 196, 104, -1, 1); flashScreen(c, 0.25); } fig(c, CIV, 130 - 10 * k, 132, { s: 0.7, f: k > 0 && k < 1 ? walk(t * 0.4) : -1 }); if (t > at(S, 'L17', 3) - 0.3) plate(c, 40, 48, '3月1日、死亡', '#c8d8f0'); return { z: 1.06, fx: 150, fy: 106 }; }
    armored(c, 60, 140); for (let i = 0; i < 3; i++) fig(c, PREF, 66 + i * 14, 140, { s: 0.6, f: walk(t + i) }); if (fr(t * 1.1) < 0.12) muzzleFlash(c, 196, 104, -1, 1); plate(c, 40, 48, '警察官2人が、撃たれる', '#f86868');
    return { z: 1.05, fx: 150, fy: 106 };
  }
};

/* ---- AF: the cold — minus 15 degrees; frozen bento; the Cup Noodle steaming in gloved hands on TV; gas shells, water cannon, recorded gunfire and stones; lemons against the gas (moves: steam, the jet, the falling mercury) ---- */
const AF = {
  name: '酷寒の包囲', ch: '酷寒の包囲', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23']);
    if (b === 'L20') { sky(c, 'grey'); ridges(c, 'day'); R(c, 0, 130, W, H - 130, '#e8ecf0'); snowfall(c, t, 60, 1.6); thermo(c, 70, 50, sg(t, at(S, 'L20', 0), at(S, 'L20', 1))); bento(c, 180, 150); for (let i = 0; i < 6; i++) P(c, 186 + i * 5, 138, '#f0f8ff'); plate(c, 40, 48, 'マイナス15度', '#c8e0f8'); if (t > at(S, 'L20', 2) - 0.3) plate(c, 140, 120, '弁当が、凍る', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 104 }; }
    if (b === 'L21') { R(c, 0, 0, W, H, '#2c241c'); R(c, 0, 140, W, H - 140, '#4c3c2c'); tv(c, 70, 36, 180, 100, (cc, tt) => { sky(cc, 'grey'); R(cc, 0, 0, W, H, '#8c949c'); snowfall(cc, tt, 20); riot(cc, 150, 168, { s: 1.6, shield: false }); cupNoodle(cc, 178, 134, tt, 1.4); }, t); plate(c, 40, 48, 'カップヌードル', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'L22') { siege(c, t, { time: 'night', lights: true, beams: true }); gasCloud(c, t, 0.8); armored(c, 20, 166); waterJet(c, 110, 128, 196, 100, t); for (let i = 0; i < 4; i++) { const u = fr(t * 0.9 + i / 4); E(c, lerp(40, 190, u), 140 - Math.sin(u * Math.PI) * 50, 2, 2, '#8c8c8c'); } plate(c, 40, 48, '眠らせない', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 }; }
    R(c, 0, 0, W, H, '#14100c'); gasCloud(c, t, 1); for (let i = 0; i < 5; i++) { const x = 60 + i * 50; R(c, x - 8, 120, 16, 30, i === 2 ? '#8c6c7c' : '#1c1c20'); E(c, x, 112, 8, 9, i === 2 ? '#ecd0b8' : '#1c1c20'); lemon(c, x + 8, 106 + Math.sin(t * 2 + i) * 2); }
    plate(c, 40, 48, 'レモンを、目のまわりに', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 104 };
  }
};

/* ---- AG (midpoint): "why throw your life away?" — the bedroom, the hostage on the bed among silhouettes; the parents of a member already dead (moves: the candle-dim room, the loudspeaker rings) ---- */
const AG = {
  name: '人質の問い', ch: '人質', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'HJ1', 'SK3', 'L25', 'L26']);
    if (b === 'HJ1') return HJC(c, t);
    if (b === 'SK3') return SKC(c, t);
    if (b === 'L26') { siege(c, t, { time: 'eve' }); armored(c, 30, 166, { speaker: true }); fig(c, OLDM, 140, 160, { s: 0.8 }); fig(c, OLDW, 156, 160, { s: 0.8 }); plate(c, 40, 48, '死んだ仲間の両親', '#c8d8f0'); return { z: 1.05, fx: 150, fy: 110 }; }
    R(c, 0, 0, W, H, '#100c0c'); R(c, 0, 128, W, H - 128, '#241c14'); R(c, 200, 30, 70, 50, '#1c2430'); for (let i = 0; i < 3; i++) R(c, 200, 30 + i * 18, 70, 2, '#2c2418'); R(c, 120, 118, 100, 20, '#d8d0c0'); R(c, 120, 112, 24, 8, '#e8e4d8');
    if (b === 'L25') { fig(c, HOST, 150, 128, { s: 0.6 }); dim(c, 0.2); plate(c, 40, 48, '黙り込んだ人質', '#c8d8f0'); return { z: 1.06, fx: 170, fy: 110 }; }
    fig(c, HOST, 170, 128, { s: 0.8 }); for (let i = 0; i < 2; i++) red(c, 60 + i * 30, 156, { s: 0.9 }); plate(c, 40, 48, '2月26日', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 110 };
  }
};

/* ---- AH: Feb 28 — the stones stop; the last warning at 9:55; 10:00 the assault; the crane and the iron ball smash the wall and the roof; the water cannon into the hole (moves: the swinging ball, the debris, the jet) ---- */
const AH = {
  name: '鉄球', ch: '鉄球作戦', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29']);
    const br = b === 'L29' ? (t > at(S, 'L29', 1) ? 2 : 1) : 0; siege(c, t, { time: 'dawn', broken: br, snow: false });
    if (b === 'L27') { PF(c, [96, 152, 96, 146, 250, 134, 300, 136, 300, 152], '#c8d0d8'); PL(c, [96, 146, 250, 134, 300, 136], '#e8eef4', 2); for (let i = 0; i < 6; i++) R(c, 110 + i * 30, 148 - i * 2, 8, 1, '#a8b0bc'); armored(c, 20, 166, { speaker: true }); for (let i = 0; i < 4; i++) riot(c, 130 + i * 26, 145 - i * 2.4, { s: 0.6, f: t > at(S, 'L27', 3) - 0.3 ? walk(t + i) : -1 }); plate(c, 40, 48, t > at(S, 'L27', 3) - 0.3 ? '10時、突入開始' : '9時55分、最後の通告', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 104 }; }
    const sw = Math.sin((t - at(S, 'L28', 0)) * 1.5) * (b === 'L28' ? 0.5 : 1.0); const [bx, by] = crane(c, -10, 168, sw);
    if (b === 'L29') { if (Math.abs(sw) > 0.9) for (let i = 0; i < 8; i++) R(c, 190 + Math.cos(i * 2) * 20, 70 + Math.sin(i * 3) * 14, 3, 3, '#5c4428'); waterJet(c, 120, 150, 168, 124, t); plate(c, 40, 48, '壁と屋根を、打ち砕く', '#f8e8b0'); }
    else plate(c, 40, 48, 'クレーンと、鉄の球', '#f8e8b0');
    return { z: 1.06, fx: 170, fy: 100 };
  }
};

/* ---- AI: the firefight — shots from the holes; 11:27 Inspector Takami, 11:56 Superintendent Uchida (helmets, no blood); the radio; the hostage pleads; tear gas; Sakaguchi smashes the window: Mt. Asama (moves: flashes, the radio needle, the glass) ---- */
const AI = {
  name: '銃撃戦', ch: '2月28日', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32', 'HJ2', 'L33']);
    if (b === 'HJ2') return HJC(c, t);
    if (b === 'L33') { const k = sg(t, at(S, 'L33', 1), at(S, 'L33', 1) + 0.4); R(c, 0, 0, W, H, '#14100c'); R(c, 80, 30, 160, 100, '#3c4048'); if (k > 0) { c.save(); c.beginPath(); c.rect(80, 30, 160, 100); c.clip(); sky(c, 'eve'); mtAsama(c, t, 'day', 160); c.restore(); for (let i = 0; i < 10; i++) R(c, 80 + hash(i) * 160, 30 + hash(i + 3) * 100 + k * 30, 3, 2, '#c8d8e8'); } gasCloud(c, t, 0.7); red(c, 160, 168, { gun: false, s: 1.1 }); if (k >= 1) plate(c, 40, 48, '浅間山', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    if (b === 'L32') { R(c, 0, 0, W, H, '#100c0c'); R(c, 120, 90, 80, 44, '#5c4430'); R(c, 126, 96, 40, 32, '#3c3c3c'); for (let i = 0; i < 5; i++) R(c, 128, 98 + i * 6, 36, 2, '#5c5c5c'); R(c, 172, 100, 22, 8, '#e8e0c0'); R(c, 172 + 10 + Math.sin(t * 3) * 6, 100, 2, 8, '#c81818'); fig(c, HOST, 240, 150, { s: 0.8 }); plate(c, 40, 48, 'ラジオの知らせ', '#f8e8b0'); return { z: 1.05, fx: 170, fy: 104 }; }
    siege(c, t, { broken: 2, snow: false }); for (let i = 0; i < 3; i++) { const u = fr(t * 1.4 + i / 3); if (u < 0.12) muzzleFlash(c, 176 + i * 16, 118, -1, 1); }
    const tk = b === 'L30' ? at(S, 'L30', 2) : at(S, 'L31', 1); for (let i = 0; i < 4; i++) { const down = i === 1 && t > tk; if (down) { c.save(); c.translate(60 + i * 22, 150); c.rotate(-1.4); fig(c, RIOT, 0, 0, { s: 0.6, k: 'd' }); c.restore(); } else riot(c, 60 + i * 22, 136, { s: 0.6 }); }
    plate(c, 40, 48, b === 'L30' ? '11時27分' : '11時56分', '#f8e8b0'); if (t > tk + 0.3) plate(c, 40, 72, b === 'L30' ? '高見繁光警部、殉職' : '内田尚孝警視、殉職', '#c8d8f0');
    return { z: 1.05, fx: 150, fy: 104 };
  }
};

/* ---- AJ: the last hour — barricades pulled away piece by piece; a hole in the wall (silence); 18:10, 28 officers rush in, all five arrested; the hostage carried out safe; 218 hours (moves: the barricade, the breach, the counter) ---- */
const AJ = {
  name: '突入', ch: '218時間', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L34', 'L35', 'L36', 'L37']);
    if (b === 'L37') { siege(c, t, { time: 'night', broken: 2, beams: true }); const k = sg(t, at(S, 'L37', 0), at(S, 'L37', 0) + 4); riot(c, lerp(150, 40, k), 132, { s: 0.7, shield: false, f: walk(t) }); fig(c, HOST, lerp(166, 56, k), 132, { s: 0.65, f: walk(t + 0.2) }); riot(c, lerp(182, 72, k), 132, { s: 0.7, shield: false, f: walk(t + 0.4) }); bigNum(c, t, at(S, 'L37', 2), 40, 48, 218, 0, '時間', '#f8e8b0'); return { z: 1.06, fx: 120, fy: 104 }; }
    R(c, 0, 0, W, H, '#1c1610'); R(c, 0, 140, W, H - 140, '#2c2418');
    if (b === 'L34') { const k = sg(t, at(S, 'L34', 0), S.dur); for (let i = 0; i < 6; i++) { const gone = i < k * 6 * 1.2; if (!gone) R(c, 180 + (i % 3) * 22, 100 + Math.floor(i / 3) * 22, 20, 20, i % 2 ? '#6c4c2c' : '#8c6c44'); } for (let i = 0; i < 3; i++) riot(c, 60 + i * 26, 160, { s: 0.85, f: walk(t + i) }); plate(c, 40, 48, 'バリケードを、ひとつずつ', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 110 }; }
    R(c, 160, 40, 160, 110, '#5c4430'); const k = sg(t, at(S, 'L35', 0), at(S, 'L35', 0) + 2); E(c, 230, 96, 30 * k, 22 * k, '#060606');
    if (b === 'L36') { const k2 = sg(t, at(S, 'L36', 0), at(S, 'L36', 1)); for (let i = 0; i < 6; i++) riot(c, lerp(40, 230, k2) - i * 22, 160, { s: 0.85, f: walk(t + i) }); if (t > at(S, 'L36', 2) - 0.3) stamp(c, t, at(S, 'L36', 2), 230, 72, '全員逮捕', 96); plate(c, 40, 48, '18時10分', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 104 }; }
    return { z: 1.06 + 0.04 * k, fx: 220, fy: 100 };
  }
};
AJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L35', 0) - 0.4, at(S, 'L36', 0) - 0.2]; };

/* ---- AK: after — led away barefoot through the snow, camera flashes; Bando's father (a TV light in an empty room only); the sentences; 1975, released abroad; still wanted (moves: flashes, the plane, the poster) ---- */
const AK = {
  name: 'その後', ch: '終わらない事件', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41', 'L42']);
    if (b === 'L38') { sky(c, 'night'); R(c, 0, 130, W, H - 130, '#2c3038'); snowfall(c, t, 50); const k = sg(t, at(S, 'L38', 0), S.dur); for (let i = 0; i < 3; i++) { riot(c, lerp(-20, 200, k) + i * 40, 156, { s: 0.75, shield: false, f: walk(t + i) }); red(c, lerp(-20, 200, k) + i * 40 + 16, 156, { gun: false, s: 0.75, f: walk(t + i), k: 'a' }); } for (let i = 0; i < 6; i++) fig(c, PRESS, 30 + i * 50, 176, { s: 0.7 }); if (fr(t * 1.7) < 0.15) flashScreen(c, 0.2); plate(c, 40, 48, '裸足で、雪の中を', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L39') { R(c, 0, 0, W, H, '#0c0a08'); R(c, 0, 140, W, H - 140, '#1c1610'); glow(c, 200, 100, 80, 60, '#a8c8e8', 0.2); tv(c, 160, 70, 80, 56, (cc, tt) => { siege(cc, tt, { time: 'night', beams: true }); }, t); R(c, 70, 110, 40, 30, '#3c2c1c'); R(c, 70, 96, 6, 44, '#3c2c1c'); plate(c, 40, 48, '犯人の父', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 100 }; }
    if (b === 'L40') { R(c, 0, 0, W, H, '#2c241c'); R(c, 40, 50, 240, 40, '#5c4430'); R(c, 0, 90, W, 60, '#3c2c1c'); stamp(c, t, at(S, 'L40', 1), 110, 116, '死刑', 70); stamp(c, t, at(S, 'L40', 2), 210, 116, '無期懲役', 96); plate(c, 40, 48, '判決', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L41') { sky(c, 'day'); R(c, 0, 140, W, H - 140, '#8c8c94'); plane(c, lerp(-40, 360, fr((t - at(S, 'L41', 0)) * 0.12)), 80); plate(c, 40, 48, '1975年', '#f8e8b0'); plate(c, 40, 72, '超法規的措置で釈放', '#f86868'); return { z: 1.04, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#3c3c40'); R(c, 0, 140, W, H - 140, '#2c2c30'); wanted(c, 170, 44); plate(c, 40, 48, '今も、国際手配', '#f8e8b0'); return { z: 1.03 + 0.02 * sg(t, at(S, 'L42', 0), S.dur), fx: 160, fy: 104 };
  }
};

/* ---- AL: the record — 89.7% and 50.8% on the TV; helmets and flowers in the snow; the lodge at dusk (moves: numbers, snow, the slow pull-back) ---- */
const AL = {
  name: '雪の中の10日間', ch: '10日間', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 1.2; S.dur = lastSe(S) + 6.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45']);
    if (b === 'L43') { R(c, 0, 0, W, H, '#2c241c'); R(c, 0, 140, W, H - 140, '#4c3c2c'); tv(c, 80, 36, 160, 90, (cc, tt) => { siege(cc, tt, { broken: 2 }); }, t); bigNum(c, t, at(S, 'L43', 0) + 0.8, 40, 48, 89.7, 1, '％'); bigNum(c, t, at(S, 'L43', 2), 200, 140, 50.8, 1, '％', '#c8d8f0'); return { z: 1.05, fx: 160, fy: 96 }; }
    if (b === 'L44') { sky(c, 'grey'); ridges(c, 'day'); R(c, 0, 130, W, H - 130, '#e8ecf0'); snowfall(c, t, 40); helmetRow(c, 140, 150); helmetRow(c, 170, 150); E(c, 204, 151, 11, 6, '#d0d4dc'); R(c, 203, 136, 2, 14, '#6c5038'); R(c, 199, 140, 10, 2, '#6c5038'); for (let i = 0; i < 6; i++) { R(c, 120 + i * 18, 140, 1, 12, '#3c6c3c'); E(c, 120 + i * 18, 138, 3, 3, ['#f8f8f8', '#f8e848', '#f8f8f8', '#e8a8c8', '#f8f8f8', '#f8e848'][i]); } plate(c, 40, 48, '亡くなった3人', '#c8d8f0'); return { z: 1.06, fx: 150, fy: 120 }; }
    siege(c, t, { time: 'eve' }); dim(c, sg(t, lastSe(S), S.dur) * 0.85); if (t < lastSe(S)) plate(c, 40, 48, '雪の中の、10日間', '#f8e8b0');
    return { z: 1.06 - 0.03 * sg(t, at(S, 'L45', 0), S.dur), fx: 170, fy: 100 };
  }
};
AL.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '籠城', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { siege(c, t, { time: 'night', beams: true }); armored(c, 30, 166); return { z: 1.2 + 0.1 * sg(t, 0, S.dur), fx: 190, fy: 100 }; } };
const SS2 = { name: '鉄球', ch: '', bgm: 'chase', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { siege(c, t, { time: 'dawn', snow: false }); crane(c, -10, 168, Math.sin(t * 1.4) * 0.6); return { z: 1.15 + 0.1 * sg(t, 0, S.dur), fx: 170, fy: 100 }; } };

[AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.025 + 0.02 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 7, fy: (r.fy || 100) + Math.sin(t * 0.17) * 3 }); }; });
