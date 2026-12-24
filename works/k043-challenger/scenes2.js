/* ================= 記録 #043 チャレンジャー号爆発事故: scenes ================= */
const EVW = ev0 => (t, ...a) => { if (t < 1e8) ev0(t, ...a); };
const CU = (c, t, k, o = {}) => closeUp(c, t, FACE[k]({ blink: blinkOf(t, 3 + k.length) }), Object.assign({ bg: ({ scobee: BG_CTRL, smith: BG_CTRL, fido: BG_CTRL, nesbitt: BG_CTRL, overmyer: BG_OFF, reagan: BG_OFF, feynman: BG_OFF })[k], spk: k }, o));
const tvLaunch = (k = 0) => (c, x, y, w, h) => { R(c, x, y, w, h, '#4c8cd8'); for (let i = 0; i < 8; i++) E(c, x + w / 2 + 2 + i, y + h - 6 - i * 4, 2 + i * 0.3, 2, '#f4f4f0'); if (k > 0) { E(c, x + w / 2 + 8, y + 10, 7 * k, 5 * k, '#f4f0ec'); L(c, x + w / 2 + 8, y + 10, x + w / 2 + 8 - 14 * k, y + 2, '#f4f0ec', 2); L(c, x + w / 2 + 8, y + 10, x + w / 2 + 8 + 14 * k, y + 4, '#f4f0ec', 2); } else { R(c, x + w / 2 + 9, y + 10, 2, 6, '#c8702c'); } };

/* ---- NZ: the opening ---- */
const NZ = {
  name: '73秒', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + (TIKTOK ? 0.6 : 1.4); },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2', 'C3']);
    if (b === 'C0') { const t3 = at(S, 'C0', 3); if (t < t3) { ascent(c, t, 168, lerp(120, 70, sg(t, 0, t3)), {}); yearFlash(c, t, 0.4, '1986', 216, 10, '1月28日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, 'フロリダ', '#f8e8b0'); if (after(S, t, 'C0', 2)) counterBig(c, t, at(S, 'C0', 2), 40, 70, 73, '秒', '#f8e8b0', 1.6); return { z: 1.03, fx: 160, fy: 100 }; }
      breakup(c, t, 172, 66, sg(t, t3, t3 + 2.5), {}); return { z: 1.05, fx: 170, fy: 90 }; }
    if (b === 'C1') { sky(c, t, { dusk: true, stars: true }); for (let i = 0; i < 7; i++) { const k = sg(t, at(S, 'C1', 0) + i * 0.25, at(S, 'C1', 0) + i * 0.25 + 0.4); if (k <= 0) continue; c.save(); c.globalAlpha = k; glow(c, 60 + i * 34, 64 + (i % 2) * 12, 8, 8, '#f8f0c8', 0.6); E(c, 60 + i * 34, 64 + (i % 2) * 12, 2, 2, '#fffbe8'); c.restore(); } plate(c, 40, 100, '乗っていた　7人', '#f8e8b0'); if (after(S, t, 'C1', 2)) plate(c, 40, 124, '高校の先生も', '#c8e8f8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'C2') { conference(c, t, { talk: 'L' }); dim(c, 0.25, '#06081c'); plate(c, 40, 44, 'その前の晩', '#f8e8b0'); if (after(S, t, 'C2', 1)) plate(c, 40, 68, '止めようとした　技術者たち', '#c8e8f8'); return { z: 1.06, fx: 80, fy: 100 }; }
    bgF(c, '#0c0e14', t); const items = [['寒すぎた朝', '#c8e8f8'], ['届かなかった警告', '#f8e8b0'], ['最後の73秒', '#f8a8a0']]; items.forEach(([s, col], i) => { if (after(S, t, 'C3', i)) plate(c, 70, 60 + i * 32, s, col); });
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
NZ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.3, 'wind', 3); ev(at(S, 'C0', 3), 'thud'); ev(at(S, 'C0', 3) + 0.3, 'whoosh'); ev(at(S, 'C1', 0), 'toll'); ev(at(S, 'C2', 0), 'tick', 6); for (let i = 0; i < 3; i++) ev(at(S, 'C3', i), 'stamp'); };

/* ---- NA: the shuttle, the crew ---- */
const NAMES = [['スコビー', '船長'], ['スミス', ''], ['マクネイア', ''], ['オニヅカ', ''], ['ジャービス', ''], ['レズニック', '']];
const NA = {
  name: 'チャレンジャー号', ch: 'チャレンジャー号', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L1', 'L2']) === 'L1') { padSite(c, t, {}); plate(c, 40, 44, 'スペースシャトル', '#f8e8b0'); if (after(S, t, 'L1', 1)) { plate(c, 40, 68, '10回目の飛行', '#c8e8f8'); for (let i = 0; i < 10; i++) { const k = sg(t, at(S, 'L1', 1) + i * 0.12, at(S, 'L1', 1) + i * 0.12 + 0.2); if (k > 0) R(c, 44 + i * 10, 94, 6, 10 * k, i === 9 ? '#f8e060' : '#a8b0c0'); } } return { z: 1.04, fx: 170, fy: 96 }; }
    bgF(c, '#101828', t); for (let i = 0; i < 7; i++) { const k = sg(t, at(S, 'L2', 0) + i * 0.15, at(S, 'L2', 0) + i * 0.15 + 0.3); if (k > 0) person(c, CREW[i], 46 + i * 38, 140, { f: -1, k: 'cr' }); }
    plate(c, 40, 44, '乗組員　7人', '#f8e8b0'); const seg = [1, 2, 3, 4, 5, 6]; let cur = -1; seg.forEach((s, i) => { if (after(S, t, 'L2', s)) cur = i; }); if (cur >= 0) { const [nm, rl] = NAMES[cur]; plate(c, 40, 68, (rl ? rl + '　' : '') + nm, '#c8e8f8'); c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6); c.strokeStyle = '#f8e060'; c.strokeRect(46 + cur * 38 - 13.5, 96.5, 27, 46); c.restore(); }
    return { z: 1.04, fx: 160, fy: 110 };
  }
};
NA.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L1', 1), 'tick', 10); ev(at(S, 'L2', 0), 'shine'); for (let i = 1; i <= 6; i++) ev(at(S, 'L2', i), 'step', 1); };

/* ---- NB: the teacher; the schools ---- */
const NB = {
  name: '先生', ch: '宇宙から授業を', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L3', 'L4']) === 'L3') { classroom(c, t, {}); dim(c, 0.2); person(c, TEACHER, 110, 132, { arm: after(S, t, 'L3', 3) ? 'up' : null, f: -1, s: 1.3 }); plate(c, 40, 44, 'クリスタ　マコーリフ', '#f8e8b0'); if (after(S, t, 'L3', 3)) plate(c, 40, 68, '高校の先生', '#c8e8f8'); if (after(S, t, 'L3', 5)) plate(c, 40, 92, '最初の教師', '#f8e0a0'); return { z: 1.12, fx: 120, fy: 104 }; }
    classroom(c, t, { tv: tvLaunch(0) }); plate(c, 40, 44, '教室に　中継', '#f8e8b0'); return { z: 1.03 + 0.06 * sg(t, at(S, 'L4', 0), lastSe(S)), fx: 220, fy: 90 };
  }
};
NB.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L3', 1), 'shine'); ev(at(S, 'L4', 2), 'type', 4); };

/* ---- NC: the delays ---- */
const NC = {
  name: '延期', ch: '延期、また延期', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7']);
    const A = k => at(S, 'L5', k), X = (t0) => sg(t, t0, t0 + 0.4);
    const cr = { 22: X(A(2)), 23: X(A(4)), 24: X(A(7)), 25: X(A(9)), 26: X(A(9) + 0.4), 27: sg(t, at(S, 'L6', 3), at(S, 'L6', 3) + 0.4) };
    const notes = []; if (after(S, t, 'L5', 2)) notes.push([23, '前の着陸']); if (after(S, t, 'L5', 6)) notes.push([25, 'ダカール悪天候']); if (after(S, t, 'L6', 0)) notes.push([27, 'ハッチ　横風']);
    if (b === 'L5' && after(S, t, 'L5', 5) && !after(S, t, 'L5', 7)) { VG(c, 0, 0, W, H, ['#2c3444', '#4c5464']); for (let i = 0; i < 5; i++) puff(c, 60 + i * 50, 60 + (i % 2) * 8, 34, 14, '#5c6474', 0.95); for (let i = 0; i < 40; i++) { const x = (hash(i * 7) * 340 + t * 30) % 340 - 10, y = fr(t * 1.4 + hash(i)) * 120 + 70; L(c, x, y, x - 3, y + 8, '#a8b8d0'); } plate(c, 40, 44, '緊急着陸地　ダカール', '#f8e8b0'); plate(c, 40, 68, '悪天候', '#c8e8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L6' && !after(S, t, 'L6', 3)) { bgF(c, '#141c28', t); R(c, 90, 60, 140, 80, '#e8e8e4'); E(c, 160, 100, 30, 30, '#c8c8cc'); E(c, 160, 100, 24, 24, '#5c6c7c'); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; E(c, 160 + Math.cos(a) * 34, 100 + Math.sin(a) * 34, 4, 4, '#8c8c94'); } plate(c, 40, 44, 'ハッチの取り付け具', '#f8e8b0'); if (after(S, t, 'L6', 2)) { const sx = 194 + Math.sin(t * 14) * 8; L(c, sx - 20, 70, sx + 20, 96, '#a8a8b0', 3); R(c, sx + 18, 92, 16, 8, '#6c4c2c'); plate(c, 40, 68, 'ノコギリで', '#c8e8f8'); } return { z: 1.05, fx: 160, fy: 100 }; }
    calendar(c, t, cr, notes); if (b === 'L7') { const k = eOut(sg(t, at(S, 'L7', 1), at(S, 'L7', 1) + 0.4)); if (k > 0) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.strokeRect(22 + 6 * 40 - 3, 63, 40, 42); c.restore(); plate(c, 40, 44, '1月28日　朝', '#f8e060'); } }
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
NC.sfx = (S, ev0) => { const ev = EVW(ev0); for (const k of [2, 4, 7, 9]) ev(at(S, 'L5', k), 'stamp'); ev(at(S, 'L5', 5), 'rain', 2); ev(at(S, 'L6', 2), 'creak'); ev(at(S, 'L6', 3), 'snap'); ev(at(S, 'L6', 3) + 0.4, 'wind', 2); ev(at(S, 'L7', 1), 'gavel'); };

/* ---- ND: the cold forecast; the booster makers ---- */
const ND = {
  name: '寒い朝', ch: '異常な寒さ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L8', 'L9']) === 'L8') { thermo(c, t, [[-1, '予報　マイナス1度', '#c8e8f8', after(S, t, 'L8', 1)]], { level: lerp(12, -1, sg(t, at(S, 'L8', 0), at(S, 'L8', 2))) }); plate(c, 150, 44, '発射台', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    bgF(c, '#1c1c28', t); R(c, 0, 132, W, H, '#2c2c34'); person(c, ENGR, 120, 140, { f: -1, s: 1.2 }); person(c, ENGR2, 170, 140, { f: -1, s: 1.2, flip: true }); person(c, BOIS, 220, 140, { f: -1, s: 1.2, flip: true }); R(c, 80, 120, 190, 8, '#6c4c34'); stack(c, t, 60, 128, 1, {});
    plate(c, 40, 44, 'サイオコール社', '#f8e8b0'); plate(c, 40, 68, '補助ロケットの会社', '#c8e8f8'); return { z: 1.06, fx: 170, fy: 104 };
  }
};
ND.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L8', 0), 'wind', 4); ev(at(S, 'L8', 1), 'tick', 4); ev(at(S, 'L9', 0), 'breath'); };

/* ---- NE: the booster joint and its O-rings ---- */
const NE = {
  name: 'Oリング', ch: 'Oリング', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12']);
    if (b === 'L10' && !after(S, t, 'L10', 2)) { padSite(c, t, {}); c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); c.strokeStyle = '#f8e060'; c.strokeRect(173.5, 42.5, 8, 80); c.restore(); plate(c, 40, 44, '固体燃料補助ロケット', '#f8e8b0'); plate(c, 40, 68, '2本', '#c8e8f8'); return { z: 1.2, fx: 176, fy: 90 }; }
    joint(c, t, { cold: b !== 'L10' && sg(t, at(S, 'L11', 0), at(S, 'L11', 1)) > 0.5, gas: b === 'L10' && after(S, t, 'L10', 4) ? 1 : 0 });
    if (b === 'L10') plate(c, 104, 40, after(S, t, 'L10', 4) ? '高温のガスを止める' : 'つなぎ目に　Oリング2本', after(S, t, 'L10', 4) ? '#f8c890' : '#f8e8b0');
    if (b === 'L11') { plate(c, 104, 40, '冷えると　硬くなる', '#c8e8f8'); }
    if (b === 'L12') stamp(c, t, at(S, 'L12', 0) + 0.3, 186, 118, '致命度1', 96);
    return { z: 1.03, fx: 170, fy: 104 };
  }
};
NE.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L10', 2), 'whoosh'); ev(at(S, 'L10', 4), 'burn', 2); ev(at(S, 'L11', 0), 'wind', 2); ev(at(S, 'L12', 0) + 0.3, 'stamp'); };

/* ---- NF: the conference on the night of the 27th ---- */
const NF = {
  name: '遠隔会議', ch: '前の晩の会議', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15']);
    if (b === 'L13') { conference(c, t, {}); plate(c, 40, 64, '1月27日の夜', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L14' && !after(S, t, 'L14', 3)) { conference(c, t, { chart: true, talk: 'L' }); plate(c, 40, 64, 'ロジャー　ボージョレー', '#f8e8b0'); return SHORT ? { z: 1.0, fx: 160, fy: 100 } : { z: 1.25, fx: 90, fy: 96 }; }
    if (b === 'L14') return thermo(c, t, [[12, 'データは12度まで', '#a8e8a8', 1], [4, '危険とされる4度', '#f8e060', after(S, t, 'L14', 5)]], { level: lerp(12, 2, sg(t, at(S, 'L14', 4), at(S, 'L14', 6))) }) || { z: 1.02, fx: 160, fy: 96 };
    joint(c, t, { cold: true, gas: 1, blow: after(S, t, 'L15', 2) ? 0.5 : 0 }); plate(c, 104, 40, after(S, t, 'L15', 2) ? '確かめられていない理屈' : '1本目がだめでも　2本目が', after(S, t, 'L15', 2) ? '#f8a8a0' : '#f8e8b0');
    return { z: 1.03, fx: 170, fy: 104 };
  }
};
NF.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L13', 0), 'tick', 6); ev(at(S, 'L14', 1), 'excl'); ev(at(S, 'L14', 5), 'sting'); ev(at(S, 'L15', 2), 'thud'); };

/* ---- NG: the managers decide ---- */
const NG = {
  name: '幹部の判断', ch: '届かなかった声', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L16', 'L17']) === 'L16') { conference(c, t, { talk: 'R', mute: sg(t, at(S, 'L16', 3), at(S, 'L16', 4)) }); plate(c, 40, 44, '危ないなら　示してみせろ', '#f8c8c8'); if (after(S, t, 'L16', 4)) plate(c, 40, 68, '予定どおり　打ち上げ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 100 }; }
    bgF(c, '#0c0e14', t); for (let i = 0; i < 3; i++) person(c, ENGR, 50 + i * 26, 140, { f: -1 }); person(c, MGR, 260, 140, { flip: true }); R(c, 180, 60, 8, 90, '#5c5c64'); const k = sg(t, at(S, 'L17', 0), at(S, 'L17', 0) + 1.2); arrow(c, 100, 100, lerp(100, 176, k), 100, '#f8e060'); if (k >= 1) xMark(c, 184, 100, 8);
    plate(c, 40, 44, '技術者の心配', '#f8e8b0'); if (after(S, t, 'L17', 1)) plate(c, 200, 44, 'NASAの上層部', '#c8e8f8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
NG.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L16', 0), 'sting'); ev(at(S, 'L16', 4), 'gavel'); ev(at(S, 'L17', 0) + 1.2, 'thud'); };

/* ---- NH: ice on the tower ---- */
const NH = {
  name: '氷', ch: '氷の発射台', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    if (b === 'L18') { padSite(c, t, { ice: sg(t, at(S, 'L18', 0), at(S, 'L18', 2)) }); yearFlash(c, t, at(S, 'L18', 0) + 0.2, '1986', 216, 10, '1月28日 朝'); if (after(S, t, 'L18', 2)) plate(c, 40, 44, 'つらら　50センチ超', '#c8e8f8'); return { z: 1.15 + 0.15 * sg(t, at(S, 'L18', 1), lastSe(S)), fx: 206, fy: 80 }; }
    if (b === 'L19') { padSite(c, t, { ice: 1 }); plate(c, 40, 44, 'ロックウェル社', '#f8e8b0'); if (after(S, t, 'L19', 2)) { for (let i = 0; i < 4; i++) { const u = fr(t * 0.8 + i / 4); PF(c, [210 - u * 30, 60 + u * 60, 213 - u * 30, 60 + u * 60, 211 - u * 30, 66 + u * 60], '#f0f8ff'); } plate(c, 40, 68, '落ちた氷が　タイルに', '#c8e8f8'); } if (after(S, t, 'L19', 4)) plate(c, 40, 92, '打ち上げを支持できない', '#f8c8c8'); return { z: 1.12, fx: 180, fy: 90 }; }
    padSite(c, t, { ice: 0.8 }); dim(c, 0.3); const mm = 38 * sg(t, at(S, 'L20', 1), lastSe(S)); clockFace(c, 100, 96, 26, 10 + Math.floor(mm / 60), mm % 60); plate(c, 40, 44, '氷を調べ直す', '#f8e8b0'); if (after(S, t, 'L20', 1)) plate(c, 40, 132, '1時間　遅らせて', '#c8e8f8'); return { z: 1.04, fx: 150, fy: 96 };
  }
};
NH.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L18', 0), 'wind', 4); ev(at(S, 'L18', 2), 'sparkle'); ev(at(S, 'L19', 2), 'drop'); ev(at(S, 'L20', 1), 'tick', 4); };

/* ---- NI: lift-off; the puff of black smoke ---- */
const NI = {
  name: '発射', ch: '発射', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L21') { padSite(c, t, { ice: 0.6 }); plate(c, 40, 44, '午前11時38分', '#f8e8b0'); if (after(S, t, 'L21', 1)) plate(c, 40, 68, '打ち上げ許可', '#a8e8a8'); return { z: 1.04, fx: 170, fy: 96 }; }
    if (b === 'L22') { const k = sg(t, at(S, 'L22', 0), at(S, 'L22', 1)); const up = Math.max(0, t - at(S, 'L22', 2)) * 18; padSite(c, t, { fire: k, steam: k, lift: up, ice: 0.4 }); return { z: 1.04, fx: 170, fy: 96 - up * 0.9, ...(k > 0.2 ? shake(t, 0.6) : {}) }; }
    // a frame from the launch film, enlarged
    bgF(c, '#0c0c10', t); R(c, 70, 36, 180, 112, '#1c1c20'); R(c, 74, 40, 172, 104, '#8cb4d8'); c.save(); c.beginPath(); c.rect(74, 40, 172, 104); c.clip(); R(c, 74, 130, 172, 14, '#5c6c4c'); stack(c, t, 150, 128, 2, { fire: 1, puff: sg(t, at(S, 'L23', 2), at(S, 'L23', 3)) }); c.restore();
    for (let i = 0; i < 6; i++) R(c, 70, 40 + i * 18, 4, 8, '#3c3c40'); for (let i = 0; i < 6; i++) R(c, 246, 40 + i * 18, 4, 8, '#3c3c40');
    plate(c, 40, 44, 'のちの映像調査', '#f8e8b0'); if (after(S, t, 'L23', 1)) plate(c, 200, 44, '0.678秒', '#f8e060'); if (after(S, t, 'L23', 3)) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6); c.strokeStyle = '#f8e060'; c.strokeRect(166.5, 82.5, 30, 30); c.restore(); plate(c, 40, 124, '黒い煙', '#f8c8c8'); L(c, 84, 124, 166, 100, '#f8c8c8'); }
    return { z: 1.03 + 0.05 * sg(t, at(S, 'L23', 2), lastSe(S)), fx: 176, fy: 98 };
  }
};
NI.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L21', 1), 'shine'); ev(at(S, 'L22', 0), 'thunder'); ev(at(S, 'L22', 1), 'burn', 4); ev(at(S, 'L23', 1), 'tick', 3); ev(at(S, 'L23', 2), 'sting'); };

/* ---- NJ: the temporary plug; the wind ---- */
const NJ = {
  name: '仮のふさぎ', ch: '0.678秒', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L24', 'L25']) === 'L24') { const pl = sg(t, at(S, 'L24', 3), at(S, 'L24', 4)); joint(c, t, { cold: true, gas: 1, blow: pl > 0 ? 0 : 1, plug: pl }); plate(c, 104, 40, pl > 0 ? '燃えかすが　穴をふさぐ' : 'ふさぐのが　間に合わない', pl > 0 ? '#c8c8d0' : '#f8a8a0'); return { z: 1.03, fx: 170, fy: 104 }; }
    ascent(c, t, 168, 80, {}); for (let i = 0; i < 6; i++) { const y = 50 + i * 16, x = fr(t * 0.7 + i / 6) * 360 - 20; arrow(c, x, y, x + 26, y + Math.sin(t * 3 + i) * 4, '#e8f0f8', 1); } plate(c, 40, 44, '発射から37秒', '#f8e8b0'); if (after(S, t, 'L25', 1)) plate(c, 40, 68, '最大の　風の乱れ', '#c8e8f8');
    return { z: 1.04, fx: 166, fy: 90, ...(after(S, t, 'L25', 1) ? shake(t, 0.4) : {}) };
  }
};
NJ.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L24', 0), 'burn', 2); ev(at(S, 'L24', 3), 'thud'); ev(at(S, 'L25', 0), 'wind', 5); ev(at(S, 'L25', 2), 'creak'); };

/* ---- NK: 58 s, the plume; "normal"; go at throttle up ---- */
const NK = withCuts({
  name: '推力上昇', ch: '58秒', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28']);
    if (b === 'L26') { const lk = after(S, t, 'L26', 2) ? 1 : sg(t, at(S, 'L26', 1), at(S, 'L26', 1) + 0.8) * 0.6; ascent(c, t, 176, 148, { leak: lk, s: 1.2 }); /* 連絡121: the orbiter's top inside the frame */ plate(c, 40, 44, after(S, t, 'L26', 2) ? '60秒　炎' : '58秒　煙', after(S, t, 'L26', 2) ? '#f8a870' : '#f8e8b0'); return { z: 1.03, fx: 176, fy: 110 }; }
    if (b === 'L27') { control(c, t, { screen: (cc, x, y, w, h) => { R(cc, x, y, w, h, '#4c8cd8'); for (let i = 0; i < 8; i++) E(cc, x + w / 2 + i, y + h - 4 - i * 5, 2, 2, '#f4f4f0'); R(cc, x + w / 2 + 8, y + 8, 2, 6, '#f4f4f0'); } }); plate(c, 40, 44, '状況は　正常', '#a8e8a8'); if (after(S, t, 'L27', 2)) plate(c, 40, 68, '68秒', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 90 }; }
    ascent(c, t, 168, 60, { leak: 1 }); dim(c, 0.35); plate(c, 40, 44, '最後の交信', '#f8e8b0'); return { z: 1.04, fx: 168, fy: 80 };
  }
}, [['SC1', (c, t, S) => CU(c, t, 'scobee')]]);
NK.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L26', 1), 'whoosh'); ev(at(S, 'L26', 2), 'burn', 3); ev(at(S, 'L27', 0), 'type', 6); ev(at(S, 'L28', 0), 'heart'); };

/* ---- NL: 72 s ---- */
const NL = withCuts({
  name: '72秒', ch: '72秒', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L29', 'L30']) === 'L29') { bgF(c, '#0c1018', t); const k = sg(t, at(S, 'L29', 1), at(S, 'L29', 1) + 1); c.save(); c.translate(160, 130); stack(c, t, 0, 0, 1.6, { fire: 1, leak: 1 }); c.restore(); c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 7); c.strokeStyle = '#f8e060'; c.strokeRect(166.5, 98.5, 16, 14); c.restore(); if (k > 0) arrow(c, 190, 100, 190 + 30 * k, 90, '#f8a8a0'); plate(c, 40, 44, '72秒', '#f8e8b0'); if (after(S, t, 'L29', 1)) plate(c, 40, 68, '支えが　外れる', '#f8c8c8'); return { z: 1.06, fx: 170, fy: 100, ...(after(S, t, 'L29', 3) ? shake(t, 0.8) : {}) }; }
    control(c, t, {}); dim(c, 0.4); R(c, 120, 70, 80, 50, '#3c3c44'); E(c, 140, 95, 10, 10, '#1c1c1c'); E(c, 180, 95, 10, 10, '#1c1c1c'); E(c, 140, 95, 3, 3, '#a8a8b0'); E(c, 180, 95, 3, 3, '#a8a8b0'); plate(c, 40, 44, '乗員室の録音機', '#f8e8b0');
    return { z: 1.1, fx: 160, fy: 96 };
  }
}, [['SM1', (c, t, S) => CU(c, t, 'smith')]]);
NL.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L29', 1), 'snap'); ev(at(S, 'L29', 3), 'thud'); ev(at(S, 'L30', 0), 'heart'); };

/* ---- NM: 73 s ---- */
const NM = {
  name: '73秒', ch: '73秒', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D + 0.6; },
  draw(c, t, S) {
    const t0 = at(S, 'L31', 2); breakup(c, t, 172, 70, sg(t, t0, t0 + 3), { debris: t > t0 + 1 }); plate(c, 40, 44, '73秒', '#f8e8b0'); if (after(S, t, 'L31', 1)) plate(c, 40, 68, '高度1万4600m', '#c8e8f8');
    return { z: 1.03 + 0.04 * sg(t, t0, S.dur), fx: 170, fy: 90 };
  }
};
NM.sfx = (S, ev0) => { const ev = EVW(ev0); const t0 = at(S, 'L31', 2); ev(t0, 'thunder'); ev(t0 + 0.4, 'whoosh'); ev(t0 + 2, 'wind', 4); };

/* ---- NN: the control room ---- */
const NN2 = withCuts({
  name: '管制室', ch: '管制室', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const scr = (cc, x, y, w, h) => { R(cc, x, y, w, h, '#4c8cd8'); E(cc, x + w / 2, y + 22, 12, 9, '#f4f0ec'); L(cc, x + w / 2, y + 22, x + w / 2 - 20, y + 8, '#f4f0ec', 2); L(cc, x + w / 2, y + 22, x + w / 2 + 22, y + 10, '#f4f0ec', 2); for (let i = 0; i < 6; i++) { const u = fr(t * 0.2 + i / 6); P(cc, x + 14 + i * 9, y + 30 + u * 28, '#e8e4dc'); } };
    const b = beat(S, t, ['L32', 'L32b', 'L33']);
    if (b !== 'L33') { control(c, t, { screen: scr }); plate(c, 40, 120, b === 'L32b' ? '広報担当官' : '飛行力学の担当官', '#f8e8b0'); return { z: 1.1, fx: 160, fy: 80 }; }
    control(c, t, { screen: scr, lock: true, tapes: true }); plate(c, 40, 120, '扉に鍵　データを守れ', '#f8e8b0'); return { z: 1.05, fx: 200, fy: 90 };
  }
}, [['FD1', (c, t, S) => CU(c, t, 'fido')], ['NB1', (c, t, S) => CU(c, t, 'nesbitt')]]);
NN2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L32', 0), 'siren', 2); ev(at(S, 'L33', 1), 'door'); ev(at(S, 'L33', 2), 'type', 6); };

/* ---- NO: the classrooms ---- */
const NO = {
  name: '教室', ch: '教室', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) { classroom(c, t, { tv: tvLaunch(sg(t, at(S, 'L34', 0), at(S, 'L34', 1))) }); dim(c, 0.15, '#0c0c1c'); plate(c, 40, 44, '教室のテレビ', '#f8e8b0'); return { z: 1.06 + 0.05 * sg(t, 0, S.dur), fx: 224, fy: 80 }; }
};
NO.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L34', 1), 'heart'); };

/* ---- NP: torn apart, not an explosion; the cabin's path ---- */
const NP = {
  name: '乗員室', ch: '爆発ではなかった', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L35', 'L36']) === 'L35' || !after(S, t, 'L36', 2)) { bgF(c, '#0c1018', t); stack(c, t, 160, 140, 1.4, {}); const k = after(S, t, 'L36', 0) ? sg(t, at(S, 'L36', 0), at(S, 'L36', 1)) : 0; for (let i = 0; i < 5; i++) arrow(c, 60 - 20 * k, 60 + i * 18, 110 - 20 * k, 60 + i * 18, '#c8e8f8', 2); stamp(c, t, at(S, 'L35', 0) + 0.6, 240, 104, '爆発？', 80, '#8c8c94'); if (k > 0) plate(c, 40, 40, '強い空気の力で　引き裂かれた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    cabinChart(c, t, sg(t, at(S, 'L36', 3), lastSe(S) - 0.5), { l1: true, l2: after(S, t, 'L36', 4), l3: true }); plate(c, 84, 116, '乗員室の高さ', '#f8e8b0');
    return { z: 1.02, fx: 170, fy: 96 };
  }
};
NP.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L35', 0) + 0.6, 'stamp'); ev(at(S, 'L36', 0), 'wind', 3); ev(at(S, 'L36', 4), 'shine'); };

/* ---- NQ: the air packs, the switches; the sea; unknown ---- */
const NQ = withCuts({
  name: '空気パック', ch: '2分45秒', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L37', 'L38', 'L39', 'L40']);
    if (b === 'L37') { bgF(c, '#101420', t); for (let i = 0; i < 4; i++) { const on = i < 3 && after(S, t, 'L37', 1 + i), x = 52 + i * 60; R(c, x, 70, 44, 50, '#5c6070'); R(c, x + 4, 74, 36, 30, '#3c4050'); E(c, x + 22, 112, 4, 4, on ? '#3cf86c' : '#2c2c30'); if (on) glow(c, x + 22, 112, 10, 8, '#3cf86c', 0.4); } plate(c, 40, 44, '空気パック　4つのうち3つ', '#f8e8b0'); if (after(S, t, 'L37', 4)) plate(c, 40, 128, '落ちた2分45秒と　合う', '#c8e8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L38') { bgF(c, '#101420', t); R(c, 60, 50, 200, 90, '#3c4048'); for (let i = 0; i < 12; i++) { const x = 76 + (i % 6) * 30, y = 70 + Math.floor(i / 6) * 34, flip = [2, 5, 9].includes(i) && after(S, t, 'L38', 1); R(c, x, y, 10, 16, '#1c1c24'); R(c, x + 3, flip ? y + 2 : y + 8, 4, 6, flip ? '#f8e060' : '#a8a8b0'); } plate(c, 40, 44, 'スミス飛行士の席', '#f8e8b0'); if (after(S, t, 'L38', 2)) plate(c, 52, 124, '電力を　取り戻そうと', '#c8e8f8'); return { z: 1.04, fx: 160, fy: 96 }; }
    sky(c, t, { dusk: true, hz: 120, stars: b === 'L40' }); if (b === 'L40') dim(c, 0.3, '#06081c'); if (b === 'L39') { plate(c, 40, 44, '時速約333キロ', '#f8e8b0'); } else { plate(c, 40, 44, 'いつ亡くなったのかは', '#f8e8b0'); plate(c, 40, 68, '特定されていない', '#c8e8f8'); }
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L39', 0), lastSe(S)), fx: 160, fy: 100 };
  }
}, [['OV1', (c, t, S) => CU(c, t, 'overmyer')]]);
NQ.sfx = (S, ev0) => { const ev = EVW(ev0); for (let i = 1; i <= 3; i++) ev(at(S, 'L37', i), 'tick', 1); ev(at(S, 'L38', 1), 'snap'); ev(at(S, 'L39', 0), 'wind', 3); ev(at(S, 'L40', 2), 'heart'); };

/* ---- NR: the president that night ---- */
const NR = withCuts({
  name: '大統領', ch: 'その夜', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) { oval(c, t); plate(c, 40, 44, 'その夜　大統領執務室', '#1c1c1c', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 100 }; }
}, [['RG1', (c, t, S) => CU(c, t, 'reagan')]]);
NR.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L41', 0), 'toll'); };

/* ---- NS: the sea floor ---- */
const NS = {
  name: '海の底', ch: '海の底', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) { seaShip(c, t, { find: sg(t, at(S, 'L42', 2), at(S, 'L42', 3)) }); yearFlash(c, t, at(S, 'L42', 0) + 0.2, '1986', 216, 10, '3月7日'); plate(c, 40, 44, '海軍の船', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
};
NS.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L42', 0), 'splash'); for (let i = 0; i < 3; i++) ev(at(S, 'L42', 1) + i * 0.8, 'tick', 1); ev(at(S, 'L42', 3), 'shine'); };

/* ---- NT: the commission; ice water ---- */
const NT = withCuts({
  name: '委員会', ch: 'コップの氷水', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L43', 'L44']) === 'L43') { hearing(c, t, {}); plate(c, 40, 44, 'ロジャース委員会', '#f8e8b0'); if (after(S, t, 'L43', 2)) plate(c, 40, 68, '副委員長　アームストロング', '#c8e8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (!after(S, t, 'L44', 2)) { hearing(c, t, { dip: sg(t, at(S, 'L44', 1), at(S, 'L44', 2)) }); plate(c, 80, 44, 'リチャード　ファインマン', '#f8e8b0'); return { z: 1.3, fx: 190, fy: 100 }; }
    bgF(c, '#1c1410', t); iceGlass(c, t, 160, 150, 3, { dip: 1 }); plate(c, 40, 44, '冷えたゴムは　弾力を失う', '#c8e8f8');
    return { z: 1.02, fx: 160, fy: 100 };
  }
}, [['FY1', (c, t, S) => CU(c, t, 'feynman')]]);
NT.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L43', 0), 'gavel'); ev(at(S, 'L44', 1), 'splash', 0.4); ev(at(S, 'L44', 3), 'sparkle'); };

/* ---- NU: known since 1977 ---- */
const NU = {
  name: '1977年', ch: '知っていた', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L45', 'L46']) === 'L45') { bgF(c, '#0c0e14', t); memo(c, 104, 44, '内部メモ'); stamp(c, t, at(S, 'L45', 2), 200, 130, '1977年', 90); plate(c, 40, 44, 'マーシャル宇宙飛行センター', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#0c0e14', t); R(c, 30, 110, 260, 3, '#8c8c94'); for (let i = 0; i < 6; i++) { const k = sg(t, at(S, 'L46', 1) + i * 0.3, at(S, 'L46', 1) + i * 0.3 + 0.3); if (k <= 0) continue; const x = 50 + i * 44; E(c, x, 111, 5, 5, '#f8a8a0'); c.save(); c.globalAlpha = k; memo(c, x - 14, 60, '', { w: 28, h: 36 }); c.restore(); if (after(S, t, 'L46', 2)) { c.save(); c.globalAlpha = 0.85; R(c, x - 16, 58, 32, 40, '#1c1c1c'); c.restore(); } }
    plate(c, 40, 44, '6度のトラブル', '#f8e8b0'); if (after(S, t, 'L46', 2)) plate(c, 40, 128, 'そのたびに　握りつぶし', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
NU.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L45', 2), 'stamp'); for (let i = 0; i < 6; i++) ev(at(S, 'L46', 1) + i * 0.3, 'drop'); ev(at(S, 'L46', 2), 'slam'); };

/* ---- NV: redesign; return to flight ---- */
const NV = {
  name: '再開', ch: '32か月', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L47', 'L48']) === 'L47') { if (!after(S, t, 'L47', 1)) { padSite(c, t, { empty: true, dawn: true }); plate(c, 40, 44, '32か月　止まった', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 96 }; } joint(c, t, { rings: 3, heat: true }); plate(c, 104, 40, 'Oリングは　三重に', '#a8e8a8'); return { z: 1.03, fx: 170, fy: 104 }; }
    const up = Math.max(0, t - at(S, 'L48', 1)) * 14; padSite(c, t, { fire: 1, steam: 1, lift: up }); yearFlash(c, t, at(S, 'L48', 0) + 0.2, '1988', 216, 10, '9月29日'); plate(c, 40, 44, 'ディスカバリー号', '#f8e8b0');
    return { z: 1.04, fx: 170, fy: 96 - up * 0.9 };
  }
};
NV.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L47', 1), 'shine'); ev(at(S, 'L48', 1), 'thunder'); ev(at(S, 'L48', 1) + 0.3, 'burn', 4); };

/* ---- NW: the engineer; Columbia ---- */
const NW = {
  name: '教訓', ch: '教訓', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (beat(S, t, ['L49', 'L50']) === 'L49') { R(c, 0, 0, W, H, '#3c4c5c'); R(c, 40, 36, 240, 64, '#2c4c3c'); TX(c, '技術者の倫理', 108, 58, '#e8e8e0', 16, null); person(c, BOIS, 70, 140, { arm: 'up', f: -1, s: 1.1 }); for (let i = 0; i < 6; i++) { E(c, 120 + i * 30, 150, 8, 8, ['#3c2c1c', '#c8a050', '#1c1814', '#8c5c2c', '#e8c870', '#5c3c24'][i]); } plate(c, 40, 120, 'ロジャー　ボージョレー', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#0c0e14', t); memo(c, 104, 40, '調査報告', { h: 110 }); yearFlash(c, t, at(S, 'L50', 0) + 0.2, '2003', 216, 10, 'コロンビア号'); if (after(S, t, 'L50', 2)) plate(c, 52, 124, '教訓から　ほとんど何も', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
NW.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L49', 0), 'step', 3); ev(at(S, 'L50', 0), 'toll'); ev(at(S, 'L50', 2), 'stamp'); };

/* ---- NX: 2007 ---- */
const NX = {
  name: '2007年', ch: 'バーバラ・モーガン', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) { const up = Math.max(0, t - at(S, 'L51', 3)) * 16; padSite(c, t, { fire: after(S, t, 'L51', 3) ? 1 : 0, steam: after(S, t, 'L51', 3) ? 1 : 0, lift: up }); yearFlash(c, t, at(S, 'L51', 0) + 0.2, '2007', 216, 10, '8月8日'); plate(c, 40, 44, 'バーバラ　モーガン', '#f8e8b0'); if (after(S, t, 'L51', 1)) plate(c, 40, 68, '予備の飛行士', '#c8e8f8'); return { z: 1.04, fx: 170, fy: 96 - up * 0.9 }; }
};
NX.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L51', 3), 'thunder'); ev(at(S, 'L51', 3) + 0.3, 'burn', 4); };

/* ---- NY: the end ---- */
const NY = {
  name: '届かなかった声', ch: '届かなかった声', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    padSite(c, t, { empty: true, dawn: true }); dim(c, 0.35, '#0c1028'); for (let i = 0; i < 7; i++) { glow(c, 50 + i * 36, 36 + (i % 2) * 10, 6, 6, '#f8f0c8', 0.5); E(c, 50 + i * 36, 36 + (i % 2) * 10, 1.5, 1.5, '#fffbe8'); }
    if (t < S.tEnd) { if (after(S, t, 'L52', 0)) plate(c, 40, 64, '寒すぎた朝', '#c8e8f8'); if (after(S, t, 'L52', 1)) plate(c, 40, 88, '止めようとした声は　あった', '#f8e8b0'); if (after(S, t, 'L52', 3)) plate(c, 40, 112, '届かなかった', '#f8c8c8'); }
    return { z: 1.03 + 0.06 * sg(t, 0, S.dur), fx: 160, fy: 80 };
  }
};
NY.sfx = (S, ev0) => { const ev = EVW(ev0); ev(at(S, 'L52', 0), 'wind', 4); ev(at(S, 'L52', 1), 'toll'); ev(S.tEnd, 'end'); };
NY.bgmTrack = (S, tr) => { tr.fin = 3; };
NY.ending = true;

/* ---- short / TikTok ---- */
const SS1 = { name: '73秒', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const t1 = at(S, 'S1', 1); if (t < t1) { ascent(c, t, 168, lerp(110, 76, sg(t, 0, t1)), {}); plate(c, 40, 44, '1986年1月28日', '#f8e8b0'); return { z: 1.1, fx: 166, fy: 96 }; } breakup(c, t, 172, 70, sg(t, t1, t1 + 2.5), {}); counterBig(c, t, 0, 40, 60, 73, '秒', '#f8e8b0', 0.2); return { z: 1.1, fx: 170, fy: 90 }; } };
const SST = { name: '前の晩', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { conference(c, t, { talk: 'L', chart: true }); plate(c, 40, 44, '前の晩', '#f8e8b0'); plate(c, 40, 68, '止めようとした', '#c8e8f8'); return { z: 1.0, fx: 160, fy: 100 }; } };
const SS3 = { name: 'Oリング', ch: '', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { joint(c, t, { cold: t > at(S, 'T3', 1), gas: 1 }); plate(c, 104, 40, '寒さで　硬くなる', '#c8e8f8'); return { z: 1.1, fx: 190, fy: 104 }; } };
const SS2 = { name: '届かなかった', ch: '', bgm: 'ending', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { padSite(c, t, { ice: 1 }); dim(c, 0.3, '#0c1028'); plate(c, 40, 44, '止めようとした声は', '#f8e8b0'); if (after(S, t, 'S2', 2)) plate(c, 40, 68, 'なぜ　届かなかったのか', '#f8c8c8'); return { z: 1.1, fx: 180, fy: 90 }; } };
SS1.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'burn', 2); ev(at(S, 'S1', 1), 'thunder'); ev(at(S, 'S1', 1) + 0.3, 'whoosh'); };
SST.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'tick', 4); ev(at(S, 'T2', 1), 'excl'); };
SS3.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.1, 'burn', 2); ev(at(S, 'T3', 1), 'wind', 2); };
SS2.sfx = (S, ev0) => { const ev = EVW(ev0); ev(0.2, 'wind', 3); ev(at(S, 'S2', 2), 'toll'); ev(at(S, 'S2', 3), 'heart'); };
