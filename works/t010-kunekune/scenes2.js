/* ================= 都市伝説 #010 くねくね: scenes ================= */
const AC = (c, t, o = {}) => closeUp(c, t, aniFace({ blink: blinkOf(t, 4), pale: o.pale }), { bg: o.pale ? ['#1c2430', '#5c6c7c'] : ['#3c6c8c', '#8cc0e8'], spk: 'ani' });
const NC = (c, t) => closeUp(c, t, shonenFace({ blink: blinkOf(t, 6), fear: true }), { bg: ['#3c5c3c', '#8cb07c'], spk: 'shonen' });
const OC = (c, t, o = {}) => closeUp(c, t, soboFace({ blink: blinkOf(t, 3) }), { bg: o.bg || ['#2c2418', '#6c5c44'], spk: 'sobo' });

/* ---- KNZ: cold open — a summer paddy under a hard sky; far off, a white shape twisting; heat haze; then darker: the shape alone (moves: the shape writhes, the haze wobbles, the cicadas) ---- */
const KNZ = {
  name: '夏の田んぼ', ch: '噂', bgm: 'eerie',
  init(S) { S.tDark = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.tDark) { paddy(c, t, { still: true, far: 160, fy: 116, fs: 0.7, cicada: false }); dim(c, 0.55, '#0c0408'); return { z: 1.04 + 0.08 * sg(t, S.tDark, S.dur), fx: 160, fy: 100 }; }
    paddy(c, t, { still: t > at(S, 'C1', 0) - 0.3, far: 220, fy: 104, fs: 0.4 }); haze(c, t, 84, 112, 1.2);
    return { z: 1.04 + 0.12 * sg(t, 0, S.tDark), fx: 220, fy: 100 };
  }
};

/* ---- KNA: what the rumour is — a forum page glows on a screen; far fields; harmless while far, dangerous once understood; many tellings (moves: the cursor, text lines scroll, the white figure blurs then sharpens and is cut) ---- */
const KNA = {
  name: '掲示板の噂', ch: 'くねくねとは', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1y', 'L1x']);
    if (b === 'L1x') { bgF(c, '#14141c', t); for (let i = 0; i < 5; i++) { const x = 30 + i * 56, k = sg(t, at(S, 'L1x', 0) + i * 0.3, at(S, 'L1x', 0) + i * 0.3 + 0.6); R(c, x, 60 + (1 - k) * 20, 48, 64, '#e8e4d8'); for (let j = 0; j < 5; j++) R(c, x + 6, 70 + j * 10 + (1 - k) * 20, 36 - (j % 2) * 10, 2, '#5c5c64'); kune(c, t, x + 24, 120 + (1 - k) * 20, { s: 0.3, col: i % 2 ? '#2c2c2c' : '#c8c8c0' }); } return { z: 1.04, fx: 160, fy: 96 }; }
    if (b === 'L1y') { paddy(c, t, { far: 180, fy: 104, fs: 0.4 }); const k = sg(t, at(S, 'L1y', 2) - 0.3, at(S, 'L1y', 3)); if (k > 0) { c.save(); c.globalAlpha = k; R(c, 0, 0, W, H, '#0c0408'); c.restore(); kune(c, t, 180, 130, { s: 1.2 * k + 0.4, a: k }); } return { z: 1.04 + 0.1 * k, fx: 180, fy: 100 }; }
    R(c, 0, 0, W, H, '#0c0c14'); R(c, 50, 30, 220, 130, '#2c2c34'); R(c, 56, 36, 208, 110, '#e8ecf0'); R(c, 56, 36, 208, 12, '#5c7c9c'); for (let i = 0; i < 8; i++) { const y = 54 + i * 11 - (t * 6) % 11; if (y > 48 && y < 140) R(c, 64, y, 150 - (i * 23) % 70, 2, i % 3 ? '#5c5c64' : '#c83c3c'); } if (Math.floor(t * 2) % 2) R(c, 64, 132, 6, 8, '#1c1c24'); R(c, 140, 160, 40, 10, '#1c1c24');
    if (t > at(S, 'L1', 2) - 0.3) { c.save(); c.beginPath(); c.rect(160, 56, 96, 80); c.clip(); paddy(c, t, { far: 210, fy: 104, fs: 0.4 }); c.restore(); R(c, 158, 54, 100, 2, '#2c2c34'); }
    return { z: 1.04, fx: 160, fy: 96 };
  }
};

/* ---- KNB: arrival — summer holiday, the grandmother's farmhouse in the paddies; the brother with binoculars; the first night: the lit window, her warning; they shrug it off (moves: the brother scanning the sky, cicadas, the night insects, the lamp in the window) ---- */
const KNB = withCuts({
  name: '祖母の家', ch: '夏休み', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L2x', 'L2y', 'L2z']);
    if (b === 'L2y' || b === 'L2z') { farmhouse(c, t, { night: true }); for (let i = 0; i < 6; i++) { const x = (hash(i * 5) * W + Math.sin(t * 2 + i) * 6), y = 120 + hash(i * 9) * 20 + Math.cos(t * 3 + i) * 3; P(c, x, y, '#f8f8a0'); } shadow(c, SOBO, 124, 124, { col: '#5c4424', s: 0.6 }); shadow(c, ANI, 140, 124, { col: '#5c4424', s: 0.6 }); shadow(c, SHONEN, 152, 124, { col: '#5c4424', s: 0.6 }); return { z: 1.06, fx: 140, fy: 100 }; }
    if (b === 'L2x') { paddy(c, t, {}); person(c, ANI, 150, 172, { f: -1, arm: 'up' }); binoculars(c, 152, 128, 0.5); person(c, SHONEN, 190, 172, { f: -1, flip: true }); plate(c, 40, 48, '兄の双眼鏡', '#1c1c24', '#f8f0d8'); return { z: 1.08, fx: 160, fy: 130 }; }
    farmhouse(c, t, {}); const k = sg(t, at(S, 'L2', 0), at(S, 'L2', 2)); person(c, ANI, lerp(-10, 120, k), 182, { f: k < 1 ? Math.floor(t * 6) % 4 : -1 }); person(c, SHONEN, lerp(-30, 100, k), 182, { f: k < 1 ? Math.floor(t * 6 + 2) % 4 : -1 }); person(c, SOBO, 200, 182, { f: -1, flip: true }); plate(c, 40, 48, '夏休み、祖母の家', '#1c1c24', '#f8f0d8');
    return { z: 1.04, fx: 160, fy: 120 };
  }
}, [['O0', (c, t) => OC(c, t, { bg: ['#1c140c', '#4c3c24'] })]]);

/* ---- KNC: the second afternoon — walking the raised path; the cicadas; no wind, the rice dead still; the brother stops: "What's that?"; far off, the white thing twisting; the boy thinks of a scarecrow, but there is no wind; he remembers her words; the brother grins (moves: the walk, the still rice, the thing writhing, the slow push-in) ---- */
const KNC = withCuts({
  name: 'あぜ道', ch: '白いもの', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L3x', 'L4', 'L5', 'L5x', 'L6', 'L6x', 'L6y', 'L7']);
    if (b === 'L6y') { paddy(c, t, { still: true, far: 220, fy: 104, fs: 0.45 }); dim(c, 0.35, '#1c140c'); c.save(); c.globalAlpha = 0.85; blit(c, soboFace({}), 80, 86, 24, 24, { s: 1.6 }); c.restore(); plate(c, 130, 116, 'じっと見たらいかんよ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L5x' || b === 'L6x') { paddy(c, t, { still: true, cicada: false }); kune(c, t, 200, 118, { s: 1.05 }); haze(c, t, 80, 124, 1); return { z: 1.06 + 0.06 * sg(t, at(S, b, 0), at(S, b, 0) + 6), fx: 200, fy: 100 }; }
    if (b === 'L6') { closeUp(c, t, shonenFace({ blink: blinkOf(t, 6) }), { bg: ['#3c5c3c', '#8cb07c'], talk: false }); if (t > at(S, 'L6', 1) - 0.3 && t < at(S, 'L6', 2) - 0.3) { R(c, 214, 50, 40, 6, '#8c6c44'); R(c, 232, 40, 4, 60, '#8c6c44'); E(c, 234, 38, 8, 6, '#d8c890'); } return { z: 1, fx: 160, fy: 110 }; }
    const far = b === 'L5' || b === 'L7' || b === 'L4' ? 230 : null;
    const walking = b === 'L3' || b === 'L3x'; const x = walking ? lerp(60, 140, sg(t, at(S, 'L3', 0), at(S, 'L3x', 2))) : 140;
    paddy(c, t, { path: 168, still: b !== 'L3', far, fy: 106, fs: 0.5 });
    person(c, ANI, x + 30, 168, { f: walking ? Math.floor(t * 5) % 4 : -1, arm: b === 'L4' || b === 'L5' ? 'point' : null }); person(c, SHONEN, x, 168, { f: walking ? Math.floor(t * 5 + 2) % 4 : -1 });
    if (b === 'L3x') plate(c, 40, 48, '風が、ない', '#1c1c24', '#f8f0d8'); if (b === 'L3') plate(c, 40, 48, '二日目の昼下がり', '#1c1c24', '#f8f0d8');
    return { z: 1.04 + (far ? 0.06 * sg(t, at(S, 'L5', 0), at(S, 'L5', 0) + 4) : 0), fx: far ? 200 : 160, fy: 130 };
  }
}, [['A1', (c, t) => AC(c, t)], ['A2', (c, t) => AC(c, t)]]);

/* ---- KND: the binoculars — he raises them; through the lenses the white thing comes closer, he turns the focus... cut to black before it resolves; silence; his hands shake; "What did you see?"; he lowers them, drained; "Don't look"; he sits on the path and giggles (moves: the focus ring, the lens view sliding, the trembling hands) ---- */
const KND = withCuts({
  name: '双眼鏡', ch: '双眼鏡', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L8x', 'L9', 'L9x', 'L10', 'L11', 'L11x']);
    if (b === 'L11' || b === 'L11x') { paddy(c, t, { path: 168, still: true, cicada: false }); dim(c, 0.2, '#0c0c14'); seatBench(c, 140, 170, 30, '#a8946c'); seatedFig(c, ANI, 156, 170, { k: 'ss' }); person(c, SHONEN, b === 'L11x' ? 186 : 200, 168, { f: -1, flip: true, arm: b === 'L11x' ? 'point' : null }); binoculars(c, 130, 168, 0.4); if (b === 'L11') { for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; c.save(); c.globalAlpha = 1 - u; TX(c, 'ふ', 168 + i * 6, 110 - u * 20, '#f0f0f8', 16, null); c.restore(); } } return { z: 1.08, fx: 160, fy: 130 }; }
    if (b === 'L10') { closeUp(c, t, aniFace({ blink: 0, pale: sg(t, at(S, 'L10', 0), at(S, 'L10', 1)) > 0.5 }), { bg: ['#1c2430', '#5c6c7c'], talk: false }); return { z: 1, fx: 160, fy: 110 }; }
    if (b === 'L9' || b === 'L9x') { closeUp(c, t, aniFace({ blink: 0 }), { bg: ['#3c6c8c', '#8cc0e8'], talk: false }); const sh = b === 'L9x' ? Math.round(Math.sin(t * 40) * 2) : 0; c.save(); c.translate(sh, 0); for (const x of [136, 184]) { R(c, x - 18, 86, 36, 18, '#2c2c2c'); E(c, x, 106, 19, 17, '#1c1c1c'); E(c, x, 106, 13, 11, '#3c5c7c'); E(c, x - 4, 102, 3, 2, '#8cacc8'); } R(c, 150, 96, 20, 12, '#2c2c2c'); for (const x of [110, 210]) { E(c, x, 100, 10, 14, '#e0bc98'); for (let k = 0; k < 3; k++) L(c, x - 4, 92 + k * 6, x + 4, 92 + k * 6, '#b89474'); } c.restore(); return { z: 1, fx: 160, fy: 100 }; }
    if (b === 'L8x') { const k = sg(t, at(S, 'L8x', 0), at(S, 'L8x', 4) + 0.6); const cut = t > ln(S, 'L8x').se + 0.4; if (cut) { R(c, 0, 0, W, H, '#000000'); return { z: 1, fx: 160, fy: 96 }; } scopeView(c, t, (cc, tt) => { cc.save(); cc.translate(160, 100); cc.scale(1 + k * 1.6, 1 + k * 1.6); cc.translate(-200, -110); paddy(cc, tt, { still: true, cicada: false }); kune(cc, tt, 200, 118, { s: 1.1 }); cc.restore(); if (k < 0.6) { cc.save(); cc.globalAlpha = 0.6 - k; R(cc, 0, 0, W, H, '#c8d8c8'); cc.restore(); } }); return { z: 1, fx: 160, fy: 100 }; }
    paddy(c, t, { path: 168, still: true, far: 230, fy: 106, fs: 0.5 }); person(c, ANI, 170, 168, { f: -1, arm: 'up' }); binoculars(c, 172, 124, 0.5); person(c, SHONEN, 140, 168, { f: -1 });
    return { z: 1.06 + 0.06 * sg(t, at(S, 'L8', 0), at(S, 'L8x', 0)), fx: 170, fy: 130 };
  }
}, [['B1', (c, t) => NC(c, t)], ['A3', (c, t) => AC(c, t, { pale: true })]]);
// horror cut: the brother's emptied face, the fixed smile
const KNH0 = { name: '兄の顔', bgm: null, grade: false, init(S) { S.dur = 3.6; }, draw(c, t, S) { horrorCloseup(c, t, aniFace({ pale: true }), [[18, 21], [29, 21]], S.dur); return { z: 1, fx: 160, fy: 120, sx: t < 0.5 ? Math.round(Math.sin(t * 90) * 2) : 0 }; } };

/* ---- KNE: the grandmother — running from the house; "You saw it?"; she wraps the binoculars in a towel; at home she shuts every shutter facing the fields (moves: her run, the towel wrapping, shutters sliding) ---- */
const KNE = withCuts({
  name: '祖母', ch: '祖母', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L13x']);
    if (b === 'L13x') { const k = sg(t, at(S, 'L13x', 0), at(S, 'L13x', 2)); farmhouse(c, t, { shut: k > 0.6 }); if (k <= 0.6) for (let i = 0; i < Math.floor(k / 0.6 * 8); i++) { R(c, 60 + i * 25, 78, 22, 40, '#7c6444'); for (let j = 0; j < 5; j++) R(c, 60 + i * 25, 80 + j * 8, 22, 1, '#5c4c34'); } return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L13') { bgF(c, '#2c2418', t); const k = sg(t, at(S, 'L13', 0), at(S, 'L13', 1)); binoculars(c, 160, 96, 2.6, { wrap: k > 0.5 }); if (k > 0 && k <= 0.5) { c.save(); c.globalAlpha = k * 2; E(c, 160, 96, 40, 26, '#e8e4dc'); c.restore(); } R(c, 120 + Math.sin(t * 6) * 4, 130, 30, 14, '#d8b898'); R(c, 170 - Math.sin(t * 6) * 4, 130, 30, 14, '#d8b898'); return { z: 1.06, fx: 160, fy: 96 }; }
    paddy(c, t, { path: 168, still: true, cicada: false }); const k = sg(t, at(S, 'L12', 0), at(S, 'L12', 2)); person(c, SOBO, lerp(330, 210, k), 168, { f: k < 1 ? Math.floor(t * 9) % 4 : -1, flip: true }); seatBench(c, 140, 170, 30, '#a8946c'); seatedFig(c, ANI, 156, 170, { k: 'ss' }); person(c, SHONEN, 186, 168, { f: -1 });
    return { z: 1.04, fx: 180, fy: 130 };
  }
}, [['O1', (c, t) => OC(c, t, { bg: ['#3c2c1c', '#8c6c44'] })]]);

/* ---- KNF: that night — the back room, the brother on the futon staring at the ceiling, giggling; midnight: his shadow on the shoji, swaying; the kitchen, the grandmother's low voice; what she meant (far = harmless, understood = lost); the wrapped binoculars (moves: the lamp flicker, the swaying shadow, the kettle steam) ---- */
const KNF = withCuts({
  name: '奥の座敷', ch: 'その夜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L14x', 'L15', 'L16', 'L17']);
    if (b === 'L17') { bgF(c, '#1c1410', t); R(c, 60, 120, 200, 10, '#5c4430'); binoculars(c, 160, 106, 2, { wrap: true }); glow(c, 160, 100, 70, 40, '#f8d890', 0.15 + 0.03 * Math.sin(t * 5)); return { z: 1.06 + 0.04 * sg(t, at(S, 'L17', 0), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L16') { paddy(c, t, { still: true, cicada: false }); const k = sg(t, at(S, 'L16', 0), at(S, 'L16', 2)); kune(c, t, 200, 104 + k * 14, { s: 0.4 + k * 0.8 }); if (k < 0.5) plate(c, 40, 48, '遠くから眺める', '#1c1c24', '#f8f0d8'); else { plate(c, 40, 48, '正体を知る', '#f8f0d8', '#5c0c0c'); dim(c, (k - 0.5) * 0.8, '#0c0408'); } return { z: 1.04, fx: 200, fy: 110 }; }
    if (b === 'L15') { bgF(c, '#1c1410', t); R(c, 0, 130, W, 60, '#3c3024'); R(c, 200, 90, 60, 40, '#2c2c2c'); E(c, 230, 84, 14, 10, '#5c5c5c'); for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; E(c, 230 + Math.sin(u * 6) * 4, 74 - u * 30, 3 + u * 3, 2 + u * 2, DA('#d8d8d8', 0.4 * (1 - u))); } glow(c, 140, 40, 40, 30, '#f8d890', 0.3); R(c, 139, 0, 2, 30, '#1c1c1c'); person(c, SOBO, 120, 172, { f: -1 }); person(c, SHONEN, 170, 172, { f: -1, flip: true }); plate(c, 40, 48, 'その夜更け', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 120 }; }
    if (b === 'L14x') { R(c, 0, 0, W, H, '#0c0a08'); R(c, 40, 20, 240, 140, '#d8ccb0'); for (let i = 1; i < 6; i++) R(c, 40 + i * 40, 20, 2, 140, '#5c4c3c'); for (let j = 1; j < 5; j++) R(c, 40, 20 + j * 28, 240, 2, '#5c4c3c'); glow(c, 160, 100, 120, 70, '#f8d890', 0.12); c.save(); c.translate(170, 158); c.rotate(Math.sin(t * 1.6) * 0.25); blit(c, tintSpr(modFig(ANI, { f: -1, k: 'shj' }), '#2c241c', 'shjA'), 0, 0, FIG_AX2, FIG_AY2, { s: 2.2 }); c.restore(); R(c, 0, 160, W, 30, '#0c0a08'); return { z: 1.02, fx: 160, fy: 100 }; }
    R(c, 0, 0, W, H, '#1c1810'); R(c, 0, 120, W, 70, '#5c5438'); for (let x = 0; x < W; x += 60) R(c, x, 120, 2, 70, '#4c4428'); R(c, 0, 20, W, 100, '#8c7c5c'); for (let i = 0; i < 4; i++) R(c, 20 + i * 80, 20, 2, 100, '#5c4c34');
    R(c, 60, 98, 190, 40, '#e8e0d0'); R(c, 60, 98, 190, 4, '#c8c0b0'); for (let k = 0; k < 4; k++) R(c, 110 + k * 34, 104, 2, 30, '#d0c8b8'); R(c, 64, 102, 34, 12, '#f0ece0'); E(c, 81, 104, 11, 10, '#e8c4a0'); E(c, 81, 97, 11, 6, '#2c2018'); R(c, 76, 103, 3, 2, '#1c1c1c'); R(c, 84, 103, 3, 2, '#1c1c1c'); if (Math.floor(t * 1.5) % 3 === 0) L(c, 77, 109, 85, 109, '#8c6c6c'); else R(c, 79, 109, 5, 1, '#a07c6c'); R(c, 94, 104, 154, 34, '#d8d0c0'); R(c, 94, 104, 154, 3, '#c8c0b0'); person(c, SHONEN, 270, 150, { f: -1, flip: true }); glow(c, 260, 60, 30, 30, '#f8d890', 0.2);
    return { z: 1.04, fx: 140, fy: 120 };
  }
}, [['O2', (c, t) => OC(c, t, { bg: ['#1c140c', '#4c3c24'] })]]);

/* ---- KNG: the next day — parents' car arrives; long talk; "We'll keep him here"; incense at the altar; the drive away: through the rear window the house shrinks; on the veranda, the brother, facing the far fields, swaying; the boy shuts his eyes (moves: the car, incense smoke, the receding house, the sway) ---- */
const KNG = withCuts({
  name: '帰り道', ch: '次の日', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L18x', 'L19', 'L19x', 'L20', 'L20x', 'L21']);
    if (b === 'L21') { closeUp(c, t, shonenFace({ blink: 2 }), { bg: ['#0c0c14', '#2c2c3c'], talk: false }); dim(c, 0.35 + 0.4 * sg(t, at(S, 'L21', 0), S.dur)); return { z: 1, fx: 160, fy: 110 }; }
    if (b === 'L19x' || b === 'L20' || b === 'L20x') { farmhouse(c, t, {}); c.save(); const sway = b === 'L20' || b === 'L20x' ? Math.sin(t * 1.8) * 0.16 : 0; c.translate(158, 124); c.rotate(sway); c.translate(-158, -124); seatedFig(c, ANI, 158, 141, { k: 'eg' }); c.restore(); if (b === 'L20x') dim(c, 0.3); return { z: 1.12 + 0.06 * sg(t, at(S, 'L19x', 0), at(S, 'L21', 0)), fx: 158, fy: 120 }; }
    if (b === 'L19') { R(c, 0, 0, W, H, '#2c2c34'); c.save(); c.beginPath(); c.rect(50, 30, 220, 100); c.clip(); const k = sg(t, at(S, 'L19', 0), S.dur); c.translate(160, 80); c.scale(1 - k * 0.5, 1 - k * 0.5); c.translate(-160, -80); farmhouse(c, t, {}); c.restore(); R(c, 50, 30, 220, 4, '#1c1c24'); R(c, 40, 130, 240, 40, '#3c3c44'); E(c, 100, 150, 10, 12, '#141418'); return { z: 1.02, fx: 160, fy: 80 }; }
    if (b === 'L18x') { bgF(c, '#1c140c', t); R(c, 100, 40, 120, 100, '#3c2414'); R(c, 108, 48, 104, 70, '#1c0c08'); R(c, 150, 60, 20, 30, '#c8a848'); for (let i = 0; i < 3; i++) { const u = (t * 0.4 + i / 3) % 1; E(c, 160 + Math.sin(u * 8 + i) * 4, 100 - u * 50, 1.5, 3, DA('#d8d8d8', 0.5 * (1 - u))); } R(c, 158, 100, 4, 18, '#8c8c84'); glow(c, 160, 100, 30, 20, '#f8c860', 0.25); person(c, SOBO, 160, 182, { f: -1 }); return { z: 1.06, fx: 160, fy: 100 }; }
    farmhouse(c, t, {}); const k = sg(t, at(S, 'L18', 0), at(S, 'L18', 1)); R(c, lerp(-80, 20, k), 150, 64, 10, '#5c6c7c'); R(c, lerp(-80, 20, k) + 12, 140, 38, 10, '#4c5c6c'); for (const wx of [12, 52]) E(c, lerp(-80, 20, k) + wx, 162, 6, 6, '#141414'); person(c, PAPA, 140, 182, { f: -1 }); person(c, MAMA, 166, 182, { f: -1 }); person(c, SOBO, 200, 182, { f: -1, flip: true }); plate(c, 40, 48, '次の日', '#1c1c24', '#f8f0d8');
    return { z: 1.04, fx: 170, fy: 120 };
  }
}, [['O3', (c, t) => OC(c, t, { bg: ['#2c2418', '#6c5c44'] })]]);

/* ---- KNI: the storehouse — the wrapped binoculars deep inside; the story ends here (moves: dust in the shaft of light) ---- */
const KNI = {
  name: '蔵', ch: '蔵の奥', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23']);
    if (b === 'L23') { bgF(c, '#0c0a08', t); beam(c, 60, 0, 1.0, 220, 0.12, 0.18); for (let i = 0; i < 20; i++) { const x = 60 + hash(i) * 140 + Math.sin(t + i) * 4, y = hash(i * 3) * 160 + Math.cos(t * 0.7 + i) * 4; P(c, x, y, '#c8b890'); } R(c, 120, 120, 120, 6, '#4c3c2c'); binoculars(c, 180, 110, 1.4, { wrap: true }); return { z: 1.04 + 0.06 * sg(t, at(S, 'L23', 0), S.dur), fx: 180, fy: 110 }; }
    kura(c, t, { open: t > at(S, 'L22', 1) - 0.3 }); return { z: 1.04 + 0.06 * sg(t, 0, S.dur), fx: 160, fy: 100 };
  }
};

/* ---- KNJ: the rumour itself — many versions (white / black; paddy, riverbank, seashore); heat haze, a white cloth?; why it frightens: it never chases; the fear of looking and of understanding; binoculars pull far things close; the farthest edge of a summer landscape (moves: the triptych slides, the haze, the lens) ---- */
const KNJ = {
  name: '噂のかたち', ch: 'なぜ怖いのか', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L24x', 'L25', 'L25x', 'L26', 'L26y', 'L26x']);
    if (b === 'L26x') { paddy(c, t, { still: true, far: 290, fy: 98, fs: 0.25 }); return { z: 1.04 + 0.08 * sg(t, at(S, 'L26x', 0), S.dur), fx: 290, fy: 96 }; }
    if (b === 'L26y') { const k = sg(t, at(S, 'L26y', 0), at(S, 'L26y', 3)); scopeView(c, t, (cc, tt) => { cc.save(); cc.translate(160, 100); cc.scale(1 + k * 1.2, 1 + k * 1.2); cc.translate(-200, -110); paddy(cc, tt, { still: true, cicada: false }); kune(cc, tt, 200, 116, { s: 0.6, a: 0.7 }); cc.restore(); }); if (k > 0.8) dim(c, (k - 0.8) * 4, '#000000'); return { z: 1, fx: 160, fy: 100 }; }
    if (b === 'L26') { bgF(c, '#14141c', t); const e = sg(t, at(S, 'L26', 1) - 0.3, at(S, 'L26', 1) + 0.6); E(c, 160, 90, 50, 26, '#f0f0ec'); E(c, 160, 90, 22, 22, '#3c5c7c'); E(c, 160, 90, 10, 10, '#0c0c10'); P(c, 155, 85, '#ffffff'); if (e > 0) { c.save(); c.globalAlpha = e; kune(c, t, 160, 100, { s: 0.35, col: '#f8f8f0' }); c.restore(); } return { z: 1.04 + 0.06 * sg(t, at(S, 'L26', 0), at(S, 'L26y', 0)), fx: 160, fy: 90 }; }
    if (b === 'L25' || b === 'L25x') { paddy(c, t, { still: true, far: 200, fy: 106, fs: 0.5, cicada: false }); dim(c, 0.4, '#0c0c1c'); return { z: 1.04, fx: 200, fy: 100 }; }
    if (b === 'L24x') { paddy(c, t, { far: 200, fy: 106, fs: 0.5 }); haze(c, t, 70, 120, 2.5); if (t > at(S, 'L24x', 1) - 0.3) { const sw = Math.sin(t * 2) * 6; PF(c, [190, 70, 214 + sw, 74, 210 + sw, 100, 192, 96], '#f8f8f0'); L(c, 190, 70, 190, 106, '#5c4c3c', 2); } return { z: 1.04, fx: 200, fy: 100 }; }
    const panels = [['田んぼ', 0], ['川べり', 1], ['海辺', 2]]; R(c, 0, 0, W, H, '#0c0c14');
    panels.forEach(([nm, i]) => { const k = sg(t, at(S, 'L24', Math.min(4, 3 + i)) - 0.4 - (i === 0 ? 1.5 : 0), at(S, 'L24', Math.min(4, 3 + i)) + 0.3); if (k <= 0) return; const x = 8 + i * 104; c.save(); c.beginPath(); c.rect(x, 40, 96, 100); c.clip(); c.translate(x, 34); if (i === 0) paddy(c, t, { far: 50, fy: 104, fs: 0.4 }); else if (i === 1) { VG(c, 0, 0, 96, 80, ['#8cb0d0', '#c8dce8', '#e8f0f0']); R(c, 0, 80, 96, 30, '#5c8cac'); R(c, 0, 100, 96, 10, '#a89c84'); kune(c, t, 50, 100, { s: 0.4, col: '#1c1c1c' }); } else { VG(c, 0, 0, 96, 70, ['#5c9cd0', '#9cc8e0', '#e8f0e8']); R(c, 0, 70, 96, 20, '#2c6c9c'); R(c, 0, 90, 96, 20, '#e8d8a8'); kune(c, t, 50, 96, { s: 0.4 }); } c.restore(); R(c, x, 40, 96, 2, '#3c3c44'); R(c, x + 14, 112, 68, 22, '#000000'); TX(c, nm, x + 20, 115, '#f8f8f0', 16, null); });
    return { z: 1.02, fx: 160, fy: 90 };
  }
};

/* ---- KNM: ending — dusk over the paddies; something pale far off; then dark (moves: the sky darkens, the far shape barely moves) ---- */
const KNM = {
  name: '夕暮れの田んぼ', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.4; S.dur = lastSe(S) + 4.2; },
  draw(c, t, S) {
    paddy(c, t, { dusk: true, still: true, far: 240, fy: 100, fs: 0.3, fa: t > at(S, 'L28', 0) - 0.3 ? 1 - sg(t, at(S, 'L28', 1), at(S, 'L29', 0)) : 0.9, cicada: false }); dim(c, sg(t, at(S, 'L29', 0), S.dur) * 0.7);
    return { z: 1.04 + 0.06 * sg(t, 0, S.dur), fx: 240, fy: 100 };
  }
};

/* ---- shorts: SS1 hook (the still paddy, the white thing twisting, closer); SS2 loop (the brother's "don't look", the shape at the edge) ---- */
const SS1 = { name: '白いもの', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { paddy(c, t, { still: true, far: 200, fy: 112, fs: 0.75, cicada: false }); haze(c, t, 80, 120, 1); return { z: 1.06 + 0.05 * sg(t, 0, S.dur), fx: 200, fy: 100 }; } };
const SS2 = { name: '見るな', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { paddy(c, t, { still: true, far: 210, fy: 108, fs: 0.6, cicada: false }); dim(c, 0.3, '#0c0408'); return { z: 1.06, fx: 200, fy: 100 }; } };
