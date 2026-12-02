/* ================= 記録 #030 松本サリン事件: scenes ================= */
const KC = (c, t) => closeUp(c, t, konoFace({ blink: blinkOf(t, 4) }), { bg: ['#2c3444', '#5c6c7c'], spk: 'kono' });

/* ---- MSZ: cold open — June 27, 1994, night: the quiet streets of Matsumoto; seven lights; a house where the man who called for help lives, police tape (moves: windows going dark, the lights, the patrol lamp) ---- */
const MSZ = {
  name: '松本の夜', ch: '事件', bgm: 'eerie',
  init(S) { S.tLights = at(S, 'C1', 0) - 0.3; S.tHouse = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tHouse) { street(c, t, { lit: 0.15 }); R(c, 100, 84, 90, 44, '#3c3830'); PF(c, [94, 86, 145, 64, 196, 86], '#2c2824'); R(c, 120, 100, 14, 14, '#f8e0a0'); const b = Math.floor(t * 3) & 1; glow(c, 240, 110, 20, 10, b ? '#e81c1c' : '#1c4ce8', 0.35); L(c, 60, 116, 230, 116, '#e8d040', 2); return { z: 1.06, fx: 150, fy: 100 }; }
    if (t > S.tLights) { bgF(c, '#0c0c14', t); lightsRow(c, t, Math.min(7, 1 + Math.floor(sg(t, S.tLights, S.tLights + 2) * 7)), 70, 90); return { z: 1.02, fx: 160, fy: 96 }; }
    street(c, t, { lit: 0.45 - 0.3 * sg(t, 1, S.tLights) }); yearFlash(c, t, 0.4, '1994', 216, 10, '6月27日');
    return { z: 1.04 + 0.05 * sg(t, 0, S.tLights), fx: 160, fy: 96 };
  }
};

/* ---- MSA: what happened — the night of the 27th: a pale haze in the streets; 7 dead, about 600 hurt (19 to 53, students among them); the clock: 0:15, 2:19, 4:20; "a mystery poison gas" (moves: the haze drifts, the clock, the headline spins in) ---- */
const MSA = {
  name: '北深志の住宅街', ch: 'その夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4']);
    const clock = (txt) => { R(c, 230, 34, 70, 26, '#0c0c0c'); TX(c, txt, 238, 39, '#f84040', 16, null); };
    if (b === 'L4') { bgF(c, '#1c1814', t); const u = sg(t, at(S, 'L4', 0), at(S, 'L4', 0) + 1); spinPaper(c, cached('msPaper', () => { const [cv, x] = mk(150, 110); R(x, 0, 0, 150, 110, '#f0ece0'); TX(x, 'ナゾの毒ガス', 10, 20, '#141414', 16, null); TX(x, '7人死亡', 10, 44, '#8c1c1c', 16, null); for (let i = 0; i < 6; i++) R(x, 10, 70 + i * 6, 130, 2, '#8c8c84'); return cv; }), 160, 90, u); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L3') { bgF(c, '#0c0c14', t); const k = at(S, 'L3', 2); clock(t > k - 0.3 ? (t > at(S, 'L3', 3) - 0.3 ? '4:20' : '2:19') : '0:15'); lightsRow(c, t, t > at(S, 'L3', 3) - 0.3 ? 7 : t > k - 0.3 ? 6 : 5, 70, 100); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L2') { bgF(c, '#0c0c14', t); lightsRow(c, t, 7, 70, 90); counter(c, t, at(S, 'L2', 1), 40, 48, 600, '人が負傷', '#f8e8b0'); if (t > at(S, 'L2', 4) - 0.3) plate(c, 60, 112, '信州大学の学生も', '#c8c8d8'); return { z: 1.02, fx: 160, fy: 96 }; }
    street(c, t, { lit: 0.35, mist: sg(t, at(S, 'L1', 1), at(S, 'L1', 2) + 1) }); yearFlash(c, t, at(S, 'L1', 0), '1994', 216, 10, '6月27日');
    return { z: 1.04 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 100 };
  }
};
function counter(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.4) { const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); if (t < t0) return; plate(c, x, y, v + suf, col); }

/* ---- MSB: the first caller — the search of his house; he and his wife were victims; 20-odd chemicals seized; the ignored truck and the detective's guess; leaks and headlines; July 3: sarin; world first; letters of abuse; "my ancestors have nothing to do with it" (moves: flashlights in the garden, bottles stacking, presses, the letters pile) ---- */
const MSB = withCuts({
  name: '第一通報者', ch: '第一通報者', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7', 'L7x', 'L9', 'L10', 'L11', 'L8', 'L34', 'L12', 'K0']);
    if (b === 'L12' || b === 'K0') { bgF(c, '#1c1814', t); const n = Math.floor(sg(t, at(S, 'L12', 0), at(S, 'L12', 1)) * 14); for (let i = 0; i < n; i++) { const x = 70 + hash(i * 5) * 160, y = 60 + hash(i * 9) * 60; c.save(); c.translate(x, y); c.rotate((hash(i) - 0.5) * 0.6); R(c, -16, -10, 32, 20, '#f0ece0'); R(c, -12, -4, 24, 1, '#5c5c5c'); c.restore(); } if (t > at(S, 'L12', 1) - 0.3) plate(c, 40, 48, '家系図まで載せた週刊誌', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L34') { R(c, 0, 0, W, H, '#0c1424'); PF(c, [40, 70, 90, 50, 140, 60, 120, 90, 70, 96], '#2c4c3c'); PF(c, [160, 50, 230, 44, 280, 70, 250, 100, 190, 96], '#2c4c3c'); PF(c, [250, 110, 270, 104, 276, 120, 258, 126], '#2c4c3c'); E(c, 263, 113, 5, 5, '#f84040'); glow(c, 263, 113, 16, 16, '#f84040', 0.4); TX(c, '日本・松本', 210, 84, '#f8e8b0', 16, null); stamp(c, t, at(S, 'L34', 2) - 0.2, 140, 110, '世界で初めて', 110); return { z: 1.04, fx: 200, fy: 96 }; }
    if (b === 'L8') { bgF(c, '#14141c', t); R(c, 60, 40, 200, 90, '#e8ece8'); c.strokeStyle = '#2c6cc8'; c.lineWidth = 1; c.beginPath(); for (let x = 0; x < 180; x++) { const y = 120 - (Math.exp(-((x - 120) ** 2) / 20) * 60 + Math.exp(-((x - 60) ** 2) / 30) * 20 + hash(x) * 3); c.lineTo(70 + x, y); } c.stroke(); yearFlash(c, t, at(S, 'L8', 0), '1994', 216, 10, '7月3日'); if (t > at(S, 'L8', 1) - 0.3) stamp(c, t, at(S, 'L8', 1) - 0.2, 180, 70, 'サリン', 72); if (t > at(S, 'L8', 4) - 0.3) plate(c, 40, 48, '報道は、半年以上', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L11') { bgF(c, '#1c1814', t); const hs = ['会社員宅から薬品押収', '農薬調合に失敗か', '住宅街の庭で薬物実験か']; for (let i = 0; i < 3; i++) if (t > at(S, 'L11', 1 + i) - 0.4) headline(c, 50 + i * 16, 52 + i * 30, hs[i], { red: i === 1 }); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L10') { bgF(c, '#14141c', t); R(c, 110, 44, 100, 64, '#f0ece0'); R(c, 110, 44, 100, 22, '#c81818'); TX(c, '6月', 146, 47, '#f0ece0', 16, null); TX(c, '27日', 140, 76, '#1c1c1c', 16, null); if (t > at(S, 'L10', 1) - 0.3) stamp(c, t, at(S, 'L10', 1) - 0.2, 160, 124, '調合の事実なし', 120, '#2c6cc8'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L9') { R(c, 0, 0, W, H, '#1c1c24'); for (let i = 0; i < 3; i++) { R(c, 30 + i * 96, 40, 80, 60, '#2c2c34'); R(c, 34 + i * 96, 44, 72, 48, '#5c7c9c'); glow(c, 70 + i * 96, 68, 40, 30, '#8cb0f8', 0.15 + 0.05 * Math.sin(t * 7 + i)); R(c, 54 + i * 96, 58, 32, 20, '#e0c0a0'); } for (let i = 0; i < 4; i++) person(c, PRESS[i], 50 + i * 70, 160, { f: -1, s: 0.8 }); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L7x') { street(c, t, { day: true }); truck(c, 220, 140, {}); dim(c, 0.25); person(c, DETS[1], 100, 150, { f: -1, arm: 'point' }); person(c, DETS[0], 140, 150, { f: -1, flip: true }); if (t > at(S, 'L7x', 4) - 0.3) stamp(c, t, at(S, 'L7x', 4) - 0.2, 200, 70, '聞き入れず', 90); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L7') { bgF(c, '#1c1c24', t); const n = Math.min(22, Math.floor(sg(t, at(S, 'L7', 0), at(S, 'L7', 1)) * 23)); for (let i = 0; i < n; i++) { const x = 50 + (i % 11) * 22, y = 110 - Math.floor(i / 11) * 30; R(c, x, y - 20, 12, 20, ['#8c6c3c', '#5c7c5c', '#3c5c8c', '#a8a8a8'][i % 4]); R(c, x + 3, y - 24, 6, 4, '#2c2c2c'); } counter(c, t, at(S, 'L7', 0), 40, 48, 22, '点あまり', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L6') { R(c, 0, 0, W, H, '#c8d4dc'); R(c, 0, 120, W, 70, '#a8b4bc'); for (let i = 0; i < 2; i++) { R(c, 60 + i * 120, 100, 100, 20, '#f0f0f0'); R(c, 60 + i * 120, 120, 4, 30, '#8c8c94'); R(c, 156 + i * 120, 120, 4, 30, '#8c8c94'); E(c, 74 + i * 120, 96, 10, 8, '#e0c0a0'); } R(c, 290, 44, 4, 70, '#8c8c94'); R(c, 282, 44, 20, 26, '#e8f0f8'); plate(c, 40, 48, '河野さんも、妻も、被害者', '#1c1c24', '#f8f0d8'); return { z: 1.04, fx: 160, fy: 100 }; }
    street(c, t, { day: true }); R(c, 100, 84, 90, 44, '#d8d0c0'); PF(c, [94, 86, 145, 64, 196, 86], '#6c5c4c'); R(c, 140, 104, 14, 24, '#5c4434'); for (let i = 0; i < 3; i++) person(c, i < 2 ? POL : DETS[2], 110 + i * 40, 150, { f: Math.floor(t * 4 + i) % 4 }); yearFlash(c, t, at(S, 'L5', 0), '1994', 216, 10, '6月28日'); if (t > at(S, 'L5', 2) - 0.3) plate(c, 40, 48, '容疑者不詳のまま', '#f8c8c8');
    return { z: 1.04, fx: 150, fy: 100 };
  }
}, [['K1', (c, t) => { KC(c, t); plate(c, 40, 48, '本人の言葉より（合成音声）', '#f8e8b0'); return { z: 1, fx: 160, fy: 110 }; }]]);

/* ---- MSC: the turn — a local TV station that kept checking; an anonymous paper: "The sarin incident is Aum"; the chemical trail to front companies; soil near the cult's site, November; New Year's Day front page; the postscript's warning; evidence hidden, an earthquake takes the eyes away (moves: the camera's red light, the paper slides, the trail on a map, the front page) ---- */
const MSC = {
  name: '一考察', ch: '一通の文書', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15', 'L16', 'L17', 'L15x', 'L18']);
    if (b === 'L18') { bgF(c, '#1c1814', t); R(c, 60, 40, 200, 90, '#f0ece0'); TX(c, '証拠隠し', 80, 50, '#1c1c1c', 16, null); for (let i = 0; i < 4; i++) { const u = sg(t, at(S, 'L18', 0) + i * 0.4, at(S, 'L18', 0) + i * 0.4 + 0.6); R(c, 80, 76 + i * 12, 160 * (1 - u), 6, '#5c5c5c'); } if (t > at(S, 'L18', 1) - 0.3) plate(c, 40, 112, '阪神・淡路大震災', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L15x') { R(c, 0, 0, W, H, '#14141c'); R(c, 0, 100, W, 60, '#2c2c34'); for (let i = 0; i < 6; i++) R(c, (i * 60 - t * 40) % 360, 70, 50, 30, '#8c8c94'); R(c, 0, 100, W, 3, '#5c5c64'); R(c, 60, 46, 200, 26, '#f0ece0'); TX(c, '追伸：地下鉄で…', 70, 50, '#8c1c1c', 16, null); return { z: 1.04, fx: 160, fy: 80 }; }
    if (b === 'L17') { VG(c, 0, 0, W, 120, ['#8ca8c0', '#b8c8d0', '#d8dcd0']); PF(c, [0, 90, 80, 50, 180, 80, 260, 40, 320, 70, 320, 120, 0, 120], '#5c6c5c'); R(c, 0, 118, W, 72, '#7c6c54'); R(c, 180, 80, 90, 40, '#c8c8c0'); R(c, 120, 120, 30, 20, '#5c4c3c'); E(c, 135, 120, 12, 4, '#8c7c5c'); yearFlash(c, t, at(S, 'L17', 0), '1994', 216, 10, '11月'); if (t > at(S, 'L17', 2) - 0.3) { headline(c, 50, 48, '元日の一面', { red: true }); } return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L16') { R(c, 0, 0, W, H, '#2c241c'); const pts = [[60, 60], [120, 90], [180, 60], [240, 100], [270, 50]]; c.strokeStyle = '#c81818'; c.lineWidth = 2; c.beginPath(); const k = sg(t, at(S, 'L16', 0), at(S, 'L16', 2)); pts.forEach(([x, y], i) => { if (i / (pts.length - 1) <= k) c.lineTo(x, y); }); c.stroke(); pts.forEach(([x, y], i) => { if (i / (pts.length - 1) <= k) { R(c, x - 14, y - 10, 28, 20, '#f0ece0'); R(c, x - 10, y - 4, 20, 2, '#5c5c5c'); } }); if (k >= 1) plate(c, 40, 112, '名前を隠した会社', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 80 }; }
    if (b === 'L15') { bgF(c, '#14141c', t); R(c, 44, 44, 232, 90, '#f0ece0'); const s = 'サリン事件は、オウムである'; TX(c, s.slice(0, Math.floor(sg(t, at(S, 'L15', 1) - 0.2, at(S, 'L15', 1) + 1.2) * s.length)), 56, 76, '#1c1c1c', 16, null); return { z: 1.06, fx: 160, fy: 80 }; }
    if (b === 'L14') { bgF(c, '#1c1814', t); const u = sg(t, at(S, 'L14', 1), at(S, 'L14', 1) + 1); R(c, lerp(-200, 70, eOut(u)), 34, 180, 100, '#f0ece0'); TX(c, '一考察', lerp(-150, 130, eOut(u)), 42, '#1c1c1c', 16, null); for (let i = 0; i < 6; i++) R(c, lerp(-190, 84, eOut(u)), 70 + i * 9, 150 - (i % 3) * 20, 2, '#5c5c5c'); plate(c, 40, 112, '差出人のわからない文書', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 80 }; }
    R(c, 0, 0, W, H, '#1c1c24'); R(c, 0, 0, W, 130, '#2c2c34'); R(c, 120, 60, 60, 36, '#3c3c44'); R(c, 180, 70, 24, 16, '#2c2c2c'); E(c, 210, 78, 10, 10, '#1c1c1c'); E(c, 210, 78, 6, 6, '#5c7c9c'); E(c, 128, 66, 3, 3, Math.floor(t * 2) & 1 ? '#f84040' : '#5c1c1c'); R(c, 146, 96, 4, 40, '#3c3c44'); person(c, PRESS[0], 90, 150, { f: -1 }); plate(c, 40, 48, 'テレビ信州', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- MSD: March 20, 1995 — the subway; raids; arrests; May 17, the confession about Matsumoto; the clue to his innocence (moves: the train, the raid lights, the document) ---- */
const MSD = {
  name: '1995年3月20日', ch: 'もう一つの事件', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21']);
    if (b === 'L21') { street(c, t, { day: true }); R(c, 100, 84, 90, 44, '#d8d0c0'); PF(c, [94, 86, 145, 64, 196, 86], '#6c5c4c'); glow(c, 145, 100, 80, 50, '#f8e8b0', 0.2); return { z: 1.06, fx: 145, fy: 100 }; }
    if (b === 'L20') { bgF(c, '#1c1c24', t); R(c, 90, 30, 140, 100, '#f0ece0'); TX(c, '供述調書', 126, 36, '#1c1c1c', 16, null); for (let i = 0; i < 6; i++) R(c, 104, 60 + i * 10, 112 - (i % 3) * 18, 2, '#5c5c5c'); yearFlash(c, t, at(S, 'L20', 0), '1995', 216, 10, '5月17日'); if (t > at(S, 'L20', 2) - 0.3) stamp(c, t, at(S, 'L20', 2) - 0.2, 120, 118, '松本も教団の犯行', 130); return { z: 1.04, fx: 160, fy: 86 }; }
    R(c, 0, 0, W, H, '#1c1c24'); R(c, 0, 40, W, 70, '#3c3c44'); for (let i = 0; i < 8; i++) R(c, i * 40, 40, 2, 70, '#2c2c34'); R(c, 0, 110, W, 4, '#c8b048'); const x = 320 - ((t * 60) % 520); R(c, x, 60, 200, 46, '#c8c8d0'); for (let i = 0; i < 6; i++) R(c, x + 10 + i * 32, 68, 22, 16, '#5c7c9c'); R(c, x, 88, 200, 4, '#3c8c3c'); yearFlash(c, t, at(S, 'L19', 0), '1995', 216, 10, '3月20日'); if (t > at(S, 'L19', 2) - 0.3) { for (let i = 0; i < 3; i++) person(c, POL, 60 + i * 50, 160, { f: Math.floor(t * 5 + i) % 4 }); }
    return { z: 1.04, fx: 160, fy: 90 };
  }
};

/* ---- MSE: why Matsumoto — the clock turns back; the hidden land deal, the branch dojo; the lawsuit; the court's date, July 19; the order; the truck; "we're off to spray gas"; the court closed by the time they would arrive: the judges' residence instead; 10 p.m., the spraying; 10:50, gone; the dormitories and homes; July 19, the verdict postponed (moves: clock hands rewind, the truck on the night road, the haze from the nozzle) ---- */
const MSE = {
  name: '裁判官の宿舎', ch: 'なぜ松本だったのか', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'L23x', 'L23y', 'L24', 'L25', 'L26', 'L26x', 'L27', 'L27x', 'L28', 'L29', 'L30']);
    const clock = (txt) => { R(c, 230, 34, 70, 26, '#0c0c0c'); TX(c, txt, 238, 39, '#f84040', 16, null); };
    const court = (n) => { VG(c, 0, 0, W, 120, n ? ['#04040c', '#0c0c1c', '#14142a'] : ['#8cb0d0', '#b8cce0', '#e0e4d8']); R(c, 70, 50, 180, 74, n ? '#3c3c44' : '#c8c4b8'); R(c, 70, 46, 180, 6, n ? '#2c2c34' : '#a8a498'); for (let i = 0; i < 6; i++) R(c, 84 + i * 28, 60, 14, 50, n ? '#2c2c34' : '#a8a498'); R(c, 0, 124, W, 66, n ? '#1c1c20' : '#8c8478'); };
    if (b === 'L30') { court(false); yearFlash(c, t, at(S, 'L30', 0), '1994', 216, 10, '7月19日'); stamp(c, t, at(S, 'L30', 1) - 0.2, 160, 100, '判決延期', 90); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L29') { street(c, t, { lit: 0.4, mist: 1 }); return { z: 1.04 + 0.05 * sg(t, at(S, 'L29', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L28') { street(c, t, { lit: 0.4, mist: sg(t, at(S, 'L28', 1), at(S, 'L28', 3)) }); const gone = t > at(S, 'L28', 3) - 0.3; truck(c, gone ? lerp(220, 360, sg(t, at(S, 'L28', 3), at(S, 'L28', 4) + 1)) : 220, 150, { spray: !gone && t > at(S, 'L28', 1) - 0.3, t }); clock(gone ? '22:50' : '22:00'); return { z: 1.04, fx: 200, fy: 110 }; }
    if (b === 'L27x') { VG(c, 0, 0, W, 120, ['#04040c', '#0c0c1c', '#1c1c2c']); PF(c, [0, 100, 90, 70, 180, 96, 270, 66, 320, 90, 320, 120, 0, 120], '#0c140c'); R(c, 0, 118, W, 72, '#24242c'); for (let i = 0; i < 8; i++) R(c, (i * 50 - t * 80) % 400, 150, 24, 2, '#e8d870'); truck(c, 120, 150, {}); glow(c, 210, 140, 40, 14, '#f8f0c0', 0.25); plate(c, 40, 48, '高速道路を使わずに', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    if (b === 'L27') { VG(c, 0, 0, W, 120, ['#04040c', '#0c0c1c', '#1c1c2c']); R(c, 0, 120, W, 70, '#2c2c30'); R(c, 40, 70, 120, 50, '#3c3c44'); R(c, 50, 78, 100, 20, '#f8d890'); TX(c, 'DRIVE IN', 64, 80, '#3c2c14', 16, null); truck(c, 180, 150, {}); clock('20:00'); plate(c, 40, 48, '標的を、裁判官の宿舎へ', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L26x' || b === 'L26') { VG(c, 0, 0, W, 120, ['#c86c3c', '#e8a060', '#f0d0a0']); PF(c, [0, 90, 80, 60, 170, 84, 260, 50, 320, 80, 320, 120, 0, 120], '#5c4c3c'); R(c, 0, 118, W, 72, '#4c4c4c'); truck(c, lerp(-90, 200, sg(t, at(S, b, 0), S.dur)), 150, {}); for (let i = 0; i < 3; i++) shadow(c, SHADOWM, 40 + i * 24, 150, { col: '#1c1c24', s: 0.8 }); plate(c, 40, 48, b === 'L26' ? '改造したトラック' : '「ガスまきに行きます」', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L25') { R(c, 0, 0, W, H, '#140c0c'); R(c, 0, 0, W, 130, '#2c1c1c'); for (let i = 0; i < 4; i++) shadow(c, SHADOWM, 90 + i * 40, 150, { col: '#0c0808' }); shadow(c, SHADOWM, 50, 150, { col: '#3c1c1c', s: 1.2 }); yearFlash(c, t, at(S, 'L25', 0), '1994', 216, 10, '6月20日'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L24' || b === 'L23y') { court(false); if (b === 'L24') { R(c, 120, 90, 80, 30, '#f0ece0'); TX(c, '7月19日', 130, 96, '#8c1c1c', 16, null); plate(c, 40, 48, '判決の言い渡し', '#f8e8b0'); } else plate(c, 40, 48, '地主の側が、さらに提訴', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L23' || b === 'L23x') { VG(c, 0, 0, W, 120, ['#8cb0d0', '#b8cce0', '#e0e4d8']); R(c, 0, 118, W, 72, '#7c8c5c'); R(c, 90, 70, 140, 50, '#d8d0c0'); R(c, 90, 66, 140, 6, '#8c7c6c'); if (b === 'L23x') { L(c, 160, 70, 160, 120, '#c81818', 2); plate(c, 40, 48, '借りる部分・買う部分', '#f8e8b0'); } else { for (let i = 0; i < 5; i++) person(c, PRESS[i % 4], 40 + i * 22, 160, { f: -1, s: 0.8, arm: i % 2 ? 'up' : null }); plate(c, 40, 48, '住民の反対運動', '#f8e8b0'); } return { z: 1.04, fx: 160, fy: 100 }; }
    bgF(c, '#14141c', t); E(c, 160, 90, 40, 40, '#f0ece0'); E(c, 160, 90, 36, 36, '#2c2c34'); const a = -t * 4; L(c, 160, 90, 160 + Math.cos(a) * 28, 90 + Math.sin(a) * 28, '#f0ece0', 2); L(c, 160, 90, 160 + Math.cos(a / 12) * 18, 90 + Math.sin(a / 12) * 18, '#f0ece0', 3);
    return { z: 1.06, fx: 160, fy: 90 };
  }
};

/* ---- MSF: apologies — the Public Safety Commission chairman, in person; the prefectural police: "regret", not an apology; corrections and apologies in the press; the local station too; 2000, the cult's successor; 2002, he sits on the commission that oversees the police, and the chief apologises (moves: papers stack, a bow, the appointment card) ---- */
const MSF = {
  name: '謝罪', ch: '謝罪', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L32x', 'L33']);
    if (b === 'L33') { bgF(c, '#1c1c24', t); R(c, 50, 40, 150, 90, '#f0ece0'); TX(c, '任命', 108, 46, '#1c1c1c', 16, null); TX(c, '長野県公安委員', 66, 74, '#1c1c1c', 16, null); R(c, 150, 100, 22, 22, '#c81818'); yearFlash(c, t, at(S, 'L33', 0), '2002', 216, 10, ''); return { z: 1.04, fx: 160, fy: 86 }; }
    if (b === 'L32x') { R(c, 0, 0, W, H, '#1c1c24'); R(c, 0, 0, W, 130, '#2c2c34'); R(c, 120, 60, 60, 36, '#3c3c44'); R(c, 180, 70, 24, 16, '#2c2c2c'); E(c, 210, 78, 10, 10, '#1c1c1c'); E(c, 210, 78, 6, 6, '#5c7c9c'); E(c, 128, 66, 3, 3, '#f84040'); plate(c, 40, 48, t > at(S, 'L32x', 3) - 0.3 ? '2000年、教団の後の団体' : 'テレビ信州も、謝罪', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L32') { bgF(c, '#1c1814', t); headline(c, 60, 48, '遺憾（謝罪ではない）', {}); const n = Math.floor(sg(t, at(S, 'L32', 2), at(S, 'L32', 3) + 1) * 5); for (let i = 0; i < n; i++) headline(c, 70 + i * 10, 84 + i * 6, '訂正とおわび', { red: true }); return { z: 1.04, fx: 160, fy: 90 }; }
    roomBg(c, { wall: '#4c4438', wall2: '#443c30', floor: '#2c2418' }); person(c, KONO, 200, 150, { f: -1, flip: true }); person(c, DETS[0], 130, 150, { f: -1 }); if (t > at(S, 'L31', 1) - 0.3) plate(c, 40, 72, '個人として、直接謝罪', '#f8e8b0'); plate(c, 40, 48, '国家公安委員長', '#f8e8b0');
    return { z: 1.06, fx: 165, fy: 100 };
  }
};

/* ---- MSM: ending — August 5, 2008; the street at night; eight lights (moves: the lights, the windows going out one by one) ---- */
const MSM = {
  name: '8つの明かり', ch: '結び', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37']);
    if (b === 'L37') { street(c, t, { lit: 0.25 }); dim(c, 0.35); lightsRow(c, t, 8, 55, 100, 30); dim(c, sg(t, lastSe(S), S.dur) * 0.7); return { z: 1.04 + 0.04 * sg(t, at(S, 'L37', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L36') { street(c, t, { lit: 0.3 }); R(c, 100, 84, 90, 44, '#3c3830'); PF(c, [94, 86, 145, 64, 196, 86], '#2c2824'); R(c, 120, 100, 14, 14, '#f8e0a0'); glow(c, 127, 107, 20, 16, '#f8e0a0', 0.3); return { z: 1.06, fx: 145, fy: 100 }; }
    bgF(c, '#0c0c14', t); lightsRow(c, t, 7, 70, 90); if (t > at(S, 'L35', 2) - 0.3) { c.save(); c.globalAlpha = sg(t, at(S, 'L35', 2) - 0.3, at(S, 'L35', 3)); lightsRow(c, t, 1, 160, 124); c.restore(); } yearFlash(c, t, at(S, 'L35', 0), '2008', 216, 10, '8月5日');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '通報した人', ch: '', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { street(c, t, { lit: 0.3, mist: 0.6 }); R(c, 100, 84, 90, 44, '#3c3830'); PF(c, [94, 86, 145, 64, 196, 86], '#2c2824'); R(c, 120, 100, 14, 14, '#f8e0a0'); const b = Math.floor(t * 3) & 1; glow(c, 240, 110, 20, 10, b ? '#e81c1c' : '#1c4ce8', 0.35); return { z: 1.06, fx: 150, fy: 100 }; } };
const SS2 = { name: '被害者', ch: '', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { street(c, t, { lit: 0.3 }); dim(c, 0.3); glow(c, 160, 110, 60, 50, '#f8e8b0', 0.15); person(c, KONO, 145, 150, { f: -1 }); person(c, WIFE, 175, 150, { f: -1, flip: true }); return { z: 1.06, fx: 160, fy: 110 }; } };
