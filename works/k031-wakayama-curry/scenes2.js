/* ================= 記録 #031 和歌山毒物カレー事件: scenes ================= */
const JC = (c, t) => closeUp(c, t, juminFace({ blink: blinkOf(t, 4) }), { bg: ['#5c5c5c', '#8c8c84'], spk: 'jumin' });

/* ---- WKZ: cold open — July 25, 1998: the festival tent at dusk, lanterns, steam from the pots; 67 poisoned, four lights; then the courthouse: no witness, no confession, a death sentence, and she says she is innocent (moves: lantern sway, steam, the lights, the gavel) ---- */
const WKZ = {
  name: '夏祭り', ch: '事件', bgm: 'memory',
  init(S) { S.t67 = at(S, 'C1', 0) - 0.3; S.tCourt = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tCourt) { court(c, t, {}); if (t > at(S, 'C2', 3) - 0.3) stamp(c, t, at(S, 'C2', 3) - 0.2, 104, 84, '死刑判決', 90); if (t > at(S, 'C2', 4) - 0.3) plate(c, 160, 116, '本人は無実を訴える', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (t > S.t67) { bgF(c, '#0c0c14', t); counter(c, t, S.t67 + 0.2, 40, 48, 67, '人がヒ素中毒', '#f8e8b0'); if (t > at(S, 'C1', 1) - 0.3) lightsRow(c, t, 4, 115, 104); return { z: 1.02, fx: 160, fy: 96 }; }
    festival(c, t, {}); yearFlash(c, t, 0.4, '1998', 216, 10, '7月25日');
    return { z: 1.04 + 0.05 * sg(t, 0, S.t67), fx: 160, fy: 96 };
  }
};

/* ---- WKA: the estate and the plan — Sonobe, a new housing estate; a summer festival every year since 1992; the June 30 meeting: curry and oden, cooking from 8:30, watchers in turns from noon; she is a group leader (moves: the sky, the notebook pages, the roster) ---- */
const WKA = {
  name: '園部の住宅地', ch: '夏祭りの段取り', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { bgF(c, '#2c2820', t); R(c, 70, 40, 180, 90, '#f0ece0'); TX(c, '見張り当番', 120, 46, '#1c1c1c', 16, null); const rows = ['12:00〜13:00', '13:00〜14:00', '14:00〜15:00']; rows.forEach((r, i) => { TX(c, r, 84, 64 + i * 16, '#3c3c5c', 16, null); R(c, 200, 66 + i * 16, 36, 12, i === 0 ? '#2c2c34' : '#c8c4b8'); }); plate(c, 40, 118, '1班の班長', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 86 }; }
    if (b === 'L2') { R(c, 0, 0, W, H, '#3c3428'); R(c, 0, 0, W, 130, '#5c4c3c'); R(c, 60, 100, 200, 10, '#8c6c44'); for (let i = 0; i < 6; i++) person(c, WIVES[i], 50 + i * 44, 150, { f: -1, s: 0.9 }); R(c, 120, 40, 80, 50, '#f0ece0'); TX(c, 'カレー', 136, 46, '#8c3c1c', 16, null); TX(c, 'おでん', 136, 66, '#5c4c3c', 16, null); yearFlash(c, t, at(S, 'L2', 0), '1998', 216, 10, '6月30日'); return { z: 1.04, fx: 160, fy: 100 }; }
    estate(c, t, {}); plate(c, 40, 48, '和歌山市園部', '#1c1c24', '#f8f0d8'); if (t > at(S, 'L1', 1) - 0.3) plate(c, 40, 72, '毎年の夏祭り', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- WKB: noon in the garage — housewives cooking since morning; she arrives; nobody greets her; "you don't need to stir"; 12:20 the neighbour leaves; forty minutes alone (as the court found); 1 p.m. "I only sat"; that evening: retort curry for her children, the meal ticket given away, karaoke (moves: steam, the clock, the silhouette, the lid) ---- */
const WKB = withCuts({
  name: '正午のガレージ', ch: '正午のガレージ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6', 'L6x', 'L6y']);
    if (b === 'L6y') { bgF(c, '#2c2418', t); R(c, 90, 70, 80, 40, '#e8d8a8'); TX(c, 'レトルト', 98, 80, '#8c3c1c', 16, null); R(c, 200, 76, 70, 30, '#f0ece0'); TX(c, '引換券', 210, 82, '#3c3c3c', 16, null); if (t > at(S, 'L6y', 2) - 0.3) plate(c, 40, 124, '控訴審の判決が挙げた事情', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L6x') { garage(c, t, { clock: '13:00' }); shadow(c, ACCUSED, 210, 150, { col: '#1c1c24', flip: true }); person(c, WIVES[2], 260, 150, { f: -1, flip: true }); plate(c, 100, 48, '「座っていただけ」', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 100 }; }
    if (b === 'L6') { const alone = t > at(S, 'L6', 1) - 0.3; garage(c, t, { clock: alone ? '12:20' : '12:15' }); if (!alone) { person(c, WIVES[0], lerp(220, 340, sg(t, at(S, 'L6', 0), at(S, 'L6', 1))), 150, { f: Math.floor(t * 4) % 4 }); } shadow(c, ACCUSED, 200, 150, { col: '#1c1c24', flip: true }); if (alone) { plate(c, 112, 48, '一人で約40分', '#f8c8c8'); plate(c, 112, 72, '（裁判所の認定）', '#f8e8b0'); } return { z: 1.04 + 0.06 * sg(t, at(S, 'L6', 1), S.dur), fx: 150, fy: 96 }; }
    if (b === 'L5') { garage(c, t, { clock: '12:00' }); for (let i = 0; i < 4; i++) person(c, WIVES[i], 40 + i * 30, 150, { f: -1 }); shadow(c, ACCUSED, 240, 150, { col: '#1c1c24', flip: true }); plate(c, 100, 48, '誰も、あいさつをしない', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    garage(c, t, { clock: '8:30' }); for (let i = 0; i < 5; i++) person(c, WIVES[i], 30 + i * 30 + Math.sin(t * 2 + i) * 2, 150, { f: -1, arm: i % 2 ? 'fwd' : null }); if (t > at(S, 'L4', 1) - 0.3) { shadow(c, ACCUSED, lerp(340, 250, sg(t, at(S, 'L4', 1), at(S, 'L4', 2))), 150, { col: '#1c1c24', flip: true, f: Math.floor(t * 4) % 4 }); }
    return { z: 1.04, fx: 160, fy: 96 };
  }
}, [['J1', (c, t) => JC(c, t)]]);

/* ---- WKC: evening — the festival begins, curry handed out; one after another, pain and vomiting; ambulances, 30 of them minors; four dead: the chairman, the vice-chairman, a schoolboy, a high-school girl (lights only) (moves: lanterns, the ambulance lights, the four lights) ---- */
const WKC = {
  name: '夕方のテント', ch: 'その夕方', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L7x', 'L8', 'L9']);
    if (b === 'L7x') { estate(c, t, { dusk: true }); R(c, 100, 80, 120, 40, '#3c2c3c'); R(c, 110, 86, 100, 16, '#f84c8c'); TX(c, 'カラオケ', 124, 86, '#1c0c1c', 16, null); glow(c, 160, 94, 60, 20, '#f84c8c', 0.3); R(c, lerp(-80, 60, sg(t, at(S, 'L7x', 0), at(S, 'L7x', 2))), 140, 64, 12, '#5c6c7c'); R(c, lerp(-80, 60, sg(t, at(S, 'L7x', 0), at(S, 'L7x', 2))) + 12, 130, 38, 10, '#4c5c6c'); plate(c, 40, 48, '午後6時ごろ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L9') { bgF(c, '#0c0c14', t); lightsRow(c, t, 4, 70, 80, 60); const nm = ['自治会長', '副会長', '小学生', '高校生']; for (let i = 0; i < 4; i++) if (t > at(S, 'L9', 1 + Math.min(i, 2)) - 0.3 + (i === 3 ? 0.6 : 0)) TX(c, nm[i], 70 + i * 60 - nm[i].length * 8, 98, '#a8a8c0', 16, null); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L8') { festival(c, t, { night: true }); const bl = Math.floor(t * 4) & 1; for (let i = 0; i < 2; i++) { R(c, 30 + i * 200, 120, 70, 24, '#f0f0f0'); R(c, 30 + i * 200, 130, 70, 3, '#e81c1c'); R(c, 54 + i * 200, 114, 20, 6, bl ? '#e81c1c' : '#8c1c1c'); glow(c, 64 + i * 200, 116, 20, 10, '#e81c1c', bl ? 0.4 : 0.1); } counter(c, t, at(S, 'L8', 1), 40, 48, 30, '人の未成年', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
    festival(c, t, {}); for (let i = 0; i < 6; i++) person(c, VILLAGERS[i], 30 + i * 50, 160, { f: Math.floor(t * 3 + i) % 4, s: 0.85 });
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- WKD: the investigation — food poisoning first; a quick test says cyanide (wrong: onion compounds); arsenic in all four; October 5; the blue paper cup in the rubbish bag; the morning tasters were fine (moves: test tubes change colour, the stamp, the cup rises from the bag) ---- */
const WKD = {
  name: '青い紙コップ', ch: '捜査', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13', 'L14', 'L14x']);
    const tubes = (col) => { for (let i = 0; i < 4; i++) { R(c, 90 + i * 40, 60, 14, 50, '#e8f0f0'); R(c, 90 + i * 40, 86, 14, 24, col); E(c, 97 + i * 40, 110, 7, 4, col); } R(c, 80, 108, 180, 6, '#5c5c64'); };
    if (b === 'L14x') { bgF(c, '#1c1c24', t); for (let i = 0; i < 3; i++) { R(c, 70 + i * 70, 60, 40, 50, '#f0ece0'); R(c, 76 + i * 70, 70, 28, 2, '#5c5c5c'); TX(c, '正常', 72 + i * 70, 84, '#2c6cc8', 16, null); } plate(c, 40, 48, '朝の味見をした住民', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L14') { bgF(c, '#4c4c58', t); R(c, 150, 90, 140, 40, '#2c2c2c'); PF(c, [150, 90, 220, 66, 290, 90], '#1c1c1c'); const k = sg(t, at(S, 'L14', 0), at(S, 'L14', 1)); E(c, 220, 98 - k * 30 + 24, 22, 5, 'rgba(0,0,0,0.35)'); cup(c, 220, 98 - k * 30, 2.2); plate(c, 40, 112, '青い紙コップ', '#c8e0f8'); if (k >= 1) plate(c, 40, 48, 'ヒ素が付いていた', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 80 }; }
    if (b === 'L13') { bgF(c, '#14141c', t); tubes('#c8c040'); TX(c, 'As', 150, 120, '#f8e8b0', 16, null); yearFlash(c, t, at(S, 'L13', 2) - 0.3, '1998', 216, 10, '10月5日'); if (t > at(S, 'L13', 3) - 0.3) plate(c, 40, 48, '急性ヒ素中毒', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L12') { bgF(c, '#14141c', t); tubes('#5c8cc8'); stamp(c, t, at(S, 'L12', 0), 200, 104, '誤り', 70); E(c, 260, 120, 12, 10, '#e8d8a8'); plate(c, 40, 48, 'タマネギなどの成分', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    if (b === 'L11') { bgF(c, '#14141c', t); tubes('#5c8cc8'); plate(c, 40, 48, '「青酸」？', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
    estate(c, t, {}); R(c, 120, 70, 90, 40, '#e8e4dc'); TX(c, '保健所', 136, 76, '#1c1c1c', 16, null); for (let i = 0; i < 2; i++) person(c, POL, 120 + i * 40, 150, { f: -1 }); plate(c, 40, 48, '集団食中毒？', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- WKE: the turn — arsenous acid, tightly controlled; the couple had worked in termite control; August 30, cans from her brother; reporters camped for months; October 4 the arrest (attempted murder, insurance fraud); December 9 rearrest for the curry, indicted on the 29th (moves: the poison label, the cans, camera flashes, the calendar) ---- */
const WKE = {
  name: '白アリ駆除', ch: '浮かび上がった夫婦', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17', 'L18', 'L19']);
    if (b === 'L19') { court(c, t, {}); yearFlash(c, t, at(S, 'L19', 0), '1998', 216, 10, '10月4日'); if (t > at(S, 'L19', 2) - 0.3) yearFlash(c, t, at(S, 'L19', 2) - 0.3, '1998', 216, 10, '12月9日'); plate(c, 40, 48, '逮捕', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L18') { estate(c, t, {}); for (let i = 0; i < 4; i++) person(c, PRESS[i], 40 + i * 70, 160, { f: -1 }); if (Math.floor(t * 3) % 3 === 0) flashScreen(c, 0.25); counter(c, t, at(S, 'L18', 0), 40, 48, 2, 'か月以上', '#f8e8b0', 0.6); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L17') { bgF(c, '#1c1c24', t); R(c, 80, 70, 50, 60, '#3c6c3c'); E(c, 105, 70, 25, 6, '#4c7c4c'); R(c, 150, 80, 36, 50, '#a8a8b0'); R(c, 200, 84, 40, 46, '#8c8c84'); TX(c, '重', 212, 96, '#1c1c1c', 16, null); yearFlash(c, t, at(S, 'L17', 0), '1998', 30, 10, '8月30日'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L16') { estate(c, t, {}); for (let i = 0; i < 5; i++) { const x = 60 + i * 50; E(c, x, 130, 4, 2, '#f0ece0'); E(c, x + 3, 129, 2, 2, '#c8a860'); } shadow(c, ACCUSED, 140, 150, { col: '#1c1c24' }); shadow(c, Object.assign({}, ACCUSED, { id: 'hs', top: 'shirt', hairStyle: 'short' }), 170, 150, { col: '#1c1c24' }); plate(c, 40, 48, '白アリ駆除の仕事', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    bgF(c, '#1c1c24', t); R(c, 120, 50, 80, 70, '#f0ece0'); R(c, 120, 50, 80, 20, '#c81818'); TX(c, '毒物', 144, 52, '#f8f8f0', 16, null); TX(c, '亜ヒ酸', 136, 84, '#1c1c1c', 16, null);
    return { z: 1.06, fx: 160, fy: 86 };
  }
};

/* ---- WKF: the trial — silence; 95 hearings over 3 years 7 months; December 11, 2002, death sentence; no direct evidence: four circumstantial points (the arsenic's trace elements, the hair, the forty minutes and the lid, the earlier arsenic cases); the husband's 6 years (moves: the counter, the gavel, four cards turning over) ---- */
const WKF = {
  name: '状況証拠', ch: '裁判', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L21x', 'L22', 'L23', 'L24', 'L25', 'L26']);
    const cards = (n) => { const nm = ['ヒ素', '髪の毛', '40分', '過去']; for (let i = 0; i < 4; i++) { const x = 20 + i * 74; R(c, x, 50, 66, 64, i < n ? '#f0ece0' : '#3c3c44'); if (i < n) { TX(c, String(i + 1), x + 26, 56, '#8c1c1c', 16, null); TX(c, nm[i], x + 33 - nm[i].length * 8, 84, '#1c1c1c', 16, null); } } };
    if (['L23', 'L24', 'L25', 'L26'].includes(b)) {
      const lastSeg = { L23: 6, L24: 6, L25: 7, L26: 10 }[b];
      if (t > at(S, b, 2) - 0.1 && t < at(S, b, lastSeg) - 0.1) {
        if (b === 'L23') { bgF(c, '#24242c', t); for (const [x, nm] of [[100, 'カレーの鍋'], [220, '林家など']]) { R(c, x - 26, 62, 52, 46, '#e8e0c8'); R(c, x - 22, 84, 44, 22, '#d8d0a0'); R(c, x - 28, 56, 56, 8, '#8c8c94'); TX(c, nm, x - nm.length * 8, 112, '#f8e8b0', 16, null); } TX(c, '≒', 152, 76, '#f8c8c8', 16, null); return { z: 1.03, fx: 160, fy: 86 }; }
        if (b === 'L24') { bgF(c, '#2c2428', t); for (let i = 0; i < 5; i++) { let x = 70 + i * 8, y = 60; for (let k = 0; k < 20; k++) { const nx = x + 9, ny = y + Math.sin(k * 0.7 + i) * 4 + 2; L(c, x, y, nx, ny, '#141418', 2); x = nx; y = ny; } } if (t > at(S, 'L24', 3) - 0.2) plate(c, 40, 112, 'ヒ素を検出', '#f8c8c8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L24', 2), at(S, 'L24', 6)), fx: 160, fy: 80 }; }
        if (b === 'L25') { garage(c, t, { clock: '12:20' }); shadow(c, ACCUSED, 200, 150, { col: '#1c1c24', flip: t > at(S, 'L25', 5) }); plate(c, 112, 48, '一人で約40分', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 96 }; }
        if (b === 'L26') { bgF(c, '#1c1c24', t); R(c, 50, 96, 220, 8, '#6c4c34'); cup(c, 110, 84, 1.2, '#e8e8e0'); R(c, 180, 70, 24, 26, '#c8c0a8'); R(c, 184, 74, 16, 20, '#a87c4c'); const n = Math.min(4, Math.max(0, Math.floor((t - at(S, 'L26', 4) + 0.3) * 4))); for (let i = 0; i < n; i++) R(c, 228 + i * 8, 60, 3, 22, '#f8e8b0'); plate(c, 40, 112, '保険金目当て（裁判所の認定）', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 86 }; }
      }
      bgF(c, '#1c1c24', t); cards(['L23', 'L24', 'L25', 'L26'].indexOf(b) + 1); plate(c, 40, 124, '裁判所の認定', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 86 }; }
    if (b === 'L22') { bgF(c, '#1c1c24', t); cards(0); plate(c, 40, 124, '直接の証拠はない', '#f8c8c8'); return { z: 1.02, fx: 160, fy: 86 }; }
    if (b === 'L21x') { court(c, t, {}); plate(c, 40, 48, '夫・健治：懲役6年', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L21') { court(c, t, { name: '和歌山地裁' }); yearFlash(c, t, at(S, 'L21', 0), '2002', 216, 10, '12月11日'); if (t > at(S, 'L21', 1) - 0.3) stamp(c, t, at(S, 'L21', 1) - 0.2, 130, 90, '死刑', 70); return { z: 1.04, fx: 160, fy: 96 }; }
    court(c, t, { name: '和歌山地裁' }); counter(c, t, at(S, 'L20', 1), 40, 48, 95, '回の公判', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- WKG: finality and the retrial requests — she starts to speak; 2005 the appeal fails; 2009 the Supreme Court; the 11th woman on death row since the war; no motive; the defence's doubts; retrial requests 1 and 2 rejected (probative force lowered "only slightly"); the third pending (moves: the documents stacking, the timeline) ---- */
const WKG = {
  name: '再審請求', ch: '確定と再審', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L29x', 'L30', 'L31', 'L32']);
    if (['L30', 'L31', 'L32'].includes(b)) { bgF(c, '#1c1c24', t); const st = [['1回目', '棄却'], ['2回目', '棄却'], ['3回目', '継続中']]; const n = b === 'L30' ? 0 : b === 'L31' ? 1 : 3; for (let i = 0; i < 3; i++) { const x = 30 + i * 90; R(c, x, 56, 80, 60, i < n ? '#f0ece0' : '#3c3c44'); if (i < n) { TX(c, st[i][0], x + 10, 62, '#1c1c1c', 16, null); TX(c, st[i][1], x + 8, 90, i === 2 ? '#2c6cc8' : '#8c1c1c', 16, null); } } plate(c, 40, 124, '再審＝裁判のやり直し', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 86 }; }
    if (b === 'L29x' || b === 'L29') { bgF(c, '#1c1814', t); R(c, 80, 44, 160, 80, '#f0ece0'); TX(c, b === 'L29' ? '動機は？' : '弁護側の疑問', 104, 52, '#1c1c1c', 16, null); for (let i = 0; i < 4; i++) R(c, 94, 80 + i * 9, 130 - i * 16, 2, '#5c5c5c'); return { z: 1.04, fx: 160, fy: 86 }; }
    if (b === 'L28') { court(c, t, { name: '最高裁判所' }); if (t < at(S, 'L28', 2) - 0.1) yearFlash(c, t, at(S, 'L28', 0), '2009', 216, 10, '4月21日'); else yearFlash(c, t, at(S, 'L28', 2) - 0.1, '2009', 216, 10, '5月19日'); if (t > at(S, 'L28', 4) - 0.3) plate(c, 40, 112, '戦後11人目の女性死刑囚', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 96 }; }
    court(c, t, { name: '大阪高裁' }); yearFlash(c, t, at(S, 'L27', 1) - 0.3, '2005', 216, 10, '控訴棄却');
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- WKM: ending — the festival at night, the lanterns out; four lights (moves: the last lantern sways, the lights) ---- */
const WKM = {
  name: '4つの明かり', ch: '結び', bgm: 'requiem',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    festival(c, t, { night: true, lit: false }); dim(c, 0.35); if (t > at(S, 'L34', 0) - 0.3) lightsRow(c, t, 4, 115, 120); dim(c, sg(t, lastSe(S), S.dur) * 0.7);
    return { z: 1.04 + 0.05 * sg(t, 0, S.dur), fx: 160, fy: 100 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: 'ガレージ', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { festival(c, t, {}); return { z: 1.06, fx: 160, fy: 96 }; } };
const SS2 = { name: '正午', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { garage(c, t, { clock: '12:00' }); for (let i = 0; i < 3; i++) person(c, WIVES[i], 50 + i * 30, 150, { f: -1 }); shadow(c, ACCUSED, 240, 150, { col: '#1c1c24', flip: true }); return { z: 1.04, fx: 160, fy: 96 }; } };
