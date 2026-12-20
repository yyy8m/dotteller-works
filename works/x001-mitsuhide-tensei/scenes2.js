/* ================= 歴史 特別回 光秀転生: scenes =================
   Storyboard: Muse 連絡78 添付2 (cuts 1–16). Each shot keeps one thing moving: fire, banners, the counting numbers, the filling grid, the arrow on the map.
   hud: 'kasetsu' (この動画の計算（仮説）) / 'shi' (史実) / opt: n (選択肢n/5 + 仮説) — drawn on the video frame by HUD() in story.js.
   Top plates sit at y >= 52 so the top-right status never touches them. */
const FIREBG = ['#1c0804', '#5c2010'];
function emberOver(c, t, n = 30) { embers(c, t, n, 9, [0, 10, W, 170], ['#f8e070', '#f89830', '#c83c1c']); }
function listItem(c, t, k, i, num, txt, col = '#f8e8b0', y0 = 62, gap = 30) { if (k <= 0) return; const y = y0 + i * gap; c.save(); c.globalAlpha = Math.min(1, k); R(c, 28, y - 3, 22, 22, '#8c1c14'); TX(c, num, 34, y, '#f4ecd8', 16, null); c.restore(); plate(c, 60, y, txt, col); }

/* ---- cut 1–2 / X0: 光秀に転生したら — the face in the fire; 成功率21%; 5回に4回; five options; three rules ---- */
const X0 = {
  name: '光秀に転生したら', ch: '光秀に転生したら', bgm: 'dread', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 0.9; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2', 'O3']);
    if (b === 'O1') {
      const z = 1.02 + 0.05 * sg(t, 0, at(S, 'O1', 5));
      if (!after(S, t, 'O1', 5)) { MC(c, t, { bg: FIREBG, glow: '#f86830', fire: true }); emberOver(c, t, 40); if (after(S, t, 'O1', 3)) cap(c, '1年かけて、できる手を全部', 52, '#f8e8b0'); else cap(c, '現代の記憶を持った明智光秀', 52, '#f8e8b0'); return { z, fx: 160, fy: 100 }; }
      MC(c, t, { bg: FIREBG, glow: '#f86830', fire: true }); dim(c, 0.55); emberOver(c, t, 30);
      if (!after(S, t, 'O1', 6)) { const k = since(S, t, 'O1', 5, 0.35); big(c, '天下を取れる成功率', 160, 56, '#f4ecd8', k, 1); bigO(c, '21%', 160, 78, '#f8c040', k, 3); return { z: 1.04, fx: 160, fy: 100 }; }
      bigO(c, '21%', 160, 54, '#f8c040', 1, 2); iconRow(c, 92, 96, 5, 4, sg(t, at(S, 'O1', 6) - 0.2, at(S, 'O1', 7))); if (after(S, t, 'O1', 7)) cap(c, '5回に4回は、負ける', 116, '#f8c8c8');
      return { z: 1.04, fx: 160, fy: 100 };
    }
    if (b === 'O2') {
      bgF(c, '#14100c'); glow(c, 160, 100, 140, 60, '#c8a060', 0.10);
      for (let i = 0; i < 5; i++) { const k = since(S, t, 'O2', 1, 0.3 + i * 0.12), x = 46 + i * 58, y = 74 + (1 - k) * 20 + Math.sin(t * 2 + i) * 1.5; if (k <= 0) continue; c.save(); c.globalAlpha = k; R(c, x - 2, y - 2, 48, 64, '#000000'); R(c, x, y, 44, 60, '#e8dcc0'); R(c, x, y, 44, 14, '#8c2c1c'); c.restore(); big(c, String(i + 1), x + 22, y + 20, '#2c2018', k, 2); }
      cap(c, '5つの選択肢を比べる', 52); return { z: 1.02, fx: 160, fy: 100 };
    }
    bgF(c, '#14100c'); glow(c, 250, 110, 80, 70, '#5c7cc8', 0.12);
    robe(c, MITSU, 262, 150, { s: 1.15, blink: blinkOf(t, 6) });
    big(c, 'ルール', 92, 40, '#f8c040', since(S, t, 'O3', 0), 1.2);
    listItem(c, t, since(S, t, 'O3', 1), 0, '一', '本能寺の1年前に転生', '#f8e8b0', 66, 25);
    listItem(c, t, since(S, t, 'O3', 2), 1, '二', '持参は記憶と知識だけ', '#f8e8b0', 66, 25);
    listItem(c, t, since(S, t, 'O3', 3), 2, '三', '身体も兵力も、光秀のまま', '#f8c8a8', 66, 25);
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- cut 3 / PA: the numbers of history — 13,000 against fewer than 100; the raid all but certain ---- */
const PA = {
  name: '史実の数字', ch: '史実の数字', bgm: 'thread', hud: 'shi',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['P1', 'P2', 'P3']);
    if (b === 'P1') { bgF(c, '#1c140c'); scroll(c, 160, 52, ['天正十年', '六月二日'], { h: 92 }); cap(c, '史実の数字', 52, '#c8e8ff'); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'P2' && !after(S, t, 'P2', 3)) { honnoji(c, t, { troops: true, dawn: true, fire: after(S, t, 'P2', 2) ? 0.35 * sg(t, at(S, 'P2', 2), at(S, 'P2', 3)) : 0 }); if (after(S, t, 'P2', 2)) capR(c, '明智軍　約13,000', 52, '#c8d8ff'); else cap(c, '1582年6月2日　明け方', 52); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'P2') { hall(c, t, {}); robe(c, NOBU, 160, 150, { s: 1.2, blink: blinkOf(t, 5) }); for (let i = 0; i < 5; i++) robe(c, i % 2 ? SAMU : ASHI, 60 + i * 50 - (i > 1 ? -60 : 0), 160, { s: 0.7, f: -1 }); capR(c, '信長の近習　100人足らず', 52, '#f8e8b0'); mtag(c, 196, 78, '兵数は諸説あり', '#c8b890', '#000000'); return { z: 1.02, fx: 160, fy: 104 }; }
    honnoji(c, t, { troops: true, fire: 0.7 }); const k = since(S, t, 'P3', 1, 0.6); R(c, 70, 66, 180, 28, '#000000'); R(c, 74, 70, 172 * 0.97 * k, 20, '#c8a040'); TX(c, '襲撃', 80, 72, '#1c140c', 16, null); if (k > 0.9) mtag(c, 186, 100, 'ほぼ確実', '#f8e8b0', '#000000');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- PB: the eleven days — 6月2日 → 6月13日, a day counter; Yamazaki ---- */
const PB = {
  name: '11日後', ch: '', bgm: 'pulse', hud: 'shi',
  init(S) { S.dur = lastSe(S) + 0.6; },
  draw(c, t, S) {
    bgF(c, '#1c140c'); const k = sg(t, at(S, 'P4', 1) - 0.2, at(S, 'P4', 2)), day = 2 + Math.round(11 * k);
    R(c, 96, 52, 128, 92, '#e8dcc0'); R(c, 96, 52, 128, 20, '#8c2c1c'); TX(c, '天正10年', 128, 54, '#f4ecd8', 16, null); big(c, '6月' + day + '日', 160, 82, '#2c2018', 1, 2); TX(c, day === 13 ? '山崎の戦い' : '', 120, 120, '#8c2c1c', 16, null);
    if (after(S, t, 'P4', 1)) mtag(c, 236, 70, '11日後', '#f8c8c8', '#5c1c14');
    if (after(S, t, 'P4', 2)) { stamp(c, t, at(S, 'P4', 2) + 1.2, 160, 128, '敗れて、死ぬ', 104); }
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- cut 4 / PC: 中国大返し — the red arrow from Takamatsu to Yamazaki, distance and day counters ---- */
const PC = {
  name: '中国大返し', ch: '中国大返し', bgm: 'chase', hud: 'shi',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const k = sg(t, at(S, 'P5', 0), at(S, 'P5', 3) + 0.2);
    westMap(c, t, { route: k, dots: ['takamatsu', 'himeji', 'amagasaki', 'yamazaki', 'kyoto'], labels: [['takamatsu', -24, 8], ['himeji', -14, 8], ['yamazaki', -8, 12, '#f8e8b0', '#8c1c14'], ['kyoto', 10, 4]] });
    counterBox(c, 14, 46, '距離', String(Math.round(230 * eOut(sg(t, at(S, 'P5', 0), at(S, 'P5', 1) + 1)))), 'km');
    counterBox(c, 124, 46, '日数', String(Math.max(1, Math.round(9 * eOut(sg(t, at(S, 'P5', 1), at(S, 'P5', 2) + 0.8))))), '日');
    if (after(S, t, 'P5', 3)) mtag(c, 232, 52, '中国大返し', '#f8e8b0', '#8c1c14');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};

/* ---- cut 5 / PD: Yamazaki — the force bars; then the allies drift to Hideyoshi's side ---- */
const PD = {
  name: '山崎の兵力', ch: '山崎の戦い', bgm: 'pulse', hud: 'shi',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['P6', 'P7']);
    if (b === 'P6') {
      bgF(c, '#10141c'); mtag(c, 24, 46, '山崎の兵力（史料に幅あり）', '#f8e8b0', '#000000');
      rangeBar(c, 40, 94, 240, 20000, 40000, 42000, eOut(sg(t, at(S, 'P6', 2) - 0.3, at(S, 'P6', 2) + 0.8)), '羽柴方', '2万〜4万', '#c8a040');
      rangeBar(c, 40, 130, 240, 10000, 16000, 42000, eOut(sg(t, at(S, 'P6', 3) - 0.3, at(S, 'P6', 3) + 0.8)), '明智方', '1万〜1万6,000', '#5c7cc8');
      if (after(S, t, 'P6', 4)) stamp(c, t, at(S, 'P6', 4), 274, 78, '2〜3倍', 72);
      return { z: 1.0, fx: 160, fy: 100 };
    }
    // the allies: three groups between the two sides; they move to the right (Hashiba)
    bgF(c, '#14100c'); R(c, 0, 150, W, 40, '#2c2418');
    robe(c, MITSU_A, 40, 150, { s: 1.0 }); nobori(c, 52, 90, t, 0); robe(c, HIDE_A, 284, 150, { s: 1.0, flip: true }); L(c, 268, 90, 268, 134, '#3c2c1c'); PF(c, [256, 92, 268, 92, 268, 120, 256, 120], '#c8a040'); kiri(c, 262, 106, 4, '#f4ecd8');
    mtag(c, 18, 56, '明智', '#c8d8ff', '#1c2c5c'); mtag(c, 262, 56, '羽柴', '#f8e8b0', '#5c4414');
    const go = (id, k) => after(S, t, 'P7', k) ? eOut(sg(t, at(S, 'P7', k), at(S, 'P7', k) + 1.4)) : 0;
    const groups = [['細川', HOSO, 1, 2, 'stay'], ['筒井', TSUTSUI, 4, 5, 'go'], ['摂津衆', ASHI, 6, 7, 'go']];
    groups.forEach(([nm, st, k0, k1, how], i) => { const show = after(S, t, 'P7', k0) ? 1 : 0; if (!show) return; const m = how === 'go' ? go(nm, k1) : 0, x = lerp(124 + i * 34, 220 + i * 10, m), y = 150 - i * 2; robe(c, st, x, y, { s: 0.85, flip: m > 0.5 }); if (st === ASHI) robe(c, ASHI, x + 14, y + 2, { s: 0.75, flip: m > 0.5 }); mtag(c, x - 18, 86 + i * 22, nm + (how === 'stay' ? '　中立' : m > 0.9 ? '　→羽柴' : ''), '#f4ecd8', how === 'stay' ? '#3c3c44' : '#5c4414'); });
    if (!after(S, t, 'P7', 1)) cap(c, '味方は集まらなかった', 52, '#f8c8c8');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};

/* ---- PE: what was missing — three empty gauges (味方・時間・兵力) ---- */
const PE = {
  name: '足りなかったもの', ch: '', bgm: 'thread', hud: 'shi',
  init(S) { S.dur = lastSe(S) + 0.9; },
  draw(c, t, S) {
    bgF(c, '#14100c'); robe(c, MITSU_A, 262, 152, { s: 1.1, expr: 'grim' });
    const items = [['味方', 0.15], ['時間', 0.1], ['兵力', 0.4]];
    items.forEach(([lb, v], i) => { const y = 70 + i * 23, k = since(S, t, 'P8', 3, 0.4 + i * 0.2); mtag(c, 30, y, lb, '#f4ecd8', '#000000'); R(c, 76, y, 120, 16, '#2c2418'); R(c, 76, y, 120 * v * k, 16, '#8c2c1c'); if (k > 0.9) TX(c, '足りない', 204, y, '#f8c8c8', 16, null); });
    if (after(S, t, 'P8', 4)) stamp(c, t, at(S, 'P8', 4), 112, 54, '史実', 64, '#3c5c8c');
    else cap(c, 'その先の11日間', 44);
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- PF: the waking — a man of today falls asleep; the same eyes open as Mitsuhide; 「あと1年」; the seasons turn four times ---- */
const PF0 = {
  name: '転生', ch: '転生したら', bgm: 'eerie', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 0.9; },
  draw(c, t, S) {
    const b = beat(S, t, ['P9', 'P10', 'P11']);
    if (b === 'P9') { // a desk in a room of today: the man reads a history book; the screen ripples
      R(c, 0, 0, W, H, '#20242c'); R(c, 0, 0, W, 120, '#2c3440'); R(c, 220, 20, 70, 50, '#3c5070'); R(c, 224, 24, 62, 42, '#7ca0c8'); R(c, 0, 120, W, 70, '#3c3028');
      R(c, 70, 112, 180, 8, '#6c4c34'); R(c, 80, 120, 6, 40, '#4c3424'); R(c, 234, 120, 6, 40, '#4c3424'); R(c, 112, 102, 40, 10, '#e8e0d0'); R(c, 113, 103, 38, 3, '#8c2c1c');
      person(c, MAN, 160, 150, { blink: blinkOf(t, 3) }); const r = sg(t, at(S, 'P9', 2), at(S, 'P9', 4) + 1); if (r > 0) { c.save(); c.globalAlpha = r * 0.7; for (let i = 0; i < 6; i++) { const u = fr(t * 0.6 + i / 6); E(c, 160, 104, 20 + u * 140, 14 + u * 90, DA('#f8e8b0', 0.5 * (1 - u))); } c.restore(); }
      cap(c, after(S, t, 'P9', 3) ? '選択肢を5つ、成功率を計算' : '1年前から準備したら？', 52); return { z: 1.02 + 0.06 * r, fx: 160, fy: 100 };
    }
    if (b === 'P10') {
      if (!after(S, t, 'P10', 2)) { MC(c, t, { eyes: t > at(S, 'P10', 1) - 0.1 ? 'wide' : 'shut' }); cap(c, '目覚めると、光秀', 52); return { z: 1.04, fx: 160, fy: 100 }; }
      if (!after(S, t, 'P10', 5)) { bgF(c, '#1c140c'); R(c, 96, 56, 128, 86, '#e8dcc0'); R(c, 96, 56, 128, 18, '#8c2c1c'); TX(c, '本能寺まで', 124, 57, '#f4ecd8', 16, null); big(c, 'あと1年', 160, 86, '#2c2018', 1, 2); if (after(S, t, 'P10', 4)) stamp(c, t, at(S, 'P10', 4), 160, 132, '11日で、死ぬ', 108); return { z: 1.02, fx: 160, fy: 100 }; }
      MC(c, t, { grim: true }); if (after(S, t, 'P10', 7)) { mtag(c, 40, 120, '逃げるか', '#f4ecd8', '#3c3c44'); if (after(S, t, 'P10', 8)) mtag(c, 210, 120, '変えるか', '#f8e8b0', '#8c1c14'); } else cap(c, '教科書の結末が、自分の未来に', 52);
      return { z: 1.03, fx: 160, fy: 100 };
    }
    const s = Math.min(3, Math.floor(sg(t, at(S, 'P11', 2), at(S, 'P11', 4) + 1.2) * 4)); seasonSky(c, t, s); castle(c, t, { lake: true, small: true }); dim(c, s === 3 ? 0.1 : 0);
    ['春', '夏', '秋', '冬'].forEach((nm, i) => { R(c, 96 + i * 34, 120, 28, 20, i <= s ? '#8c2c1c' : '#3c342c'); TX(c, nm, 102 + i * 34, 122, '#f4ecd8', 16, null); });
    cap(c, after(S, t, 'P11', 4) ? '季節が4回、巡るだけ' : '1年は、長いようで短い', 52); return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- PG: how it is counted — 10,000 trials fill a grid; the assumptions are in the description; 17〜27% ---- */
const PG = {
  name: '計算の前提', ch: '計算の前提', bgm: 'thread', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    bgF(c, '#10141c'); const k = sg(t, at(S, 'P12', 1) - 0.2, at(S, 'P12', 2) + 1.5); trialGrid(c, t, 30, 50, k, 0.215, 5);
    mtag(c, 148, 56, '各選択肢を1万回試行', '#f8e8b0', '#000000'); mtag(c, 148, 80, '集計した割合', '#f4ecd8', '#000000');
    if (after(S, t, 'P12', 2) && !after(S, t, 'P13', 1)) mtag(c, 148, 108, '前提は概要欄に', '#c8e8ff', '#1c2c4c');
    if (after(S, t, 'P12', 3) && !after(S, t, 'P13', 1)) mtag(c, 148, 132, '兵力・距離・日数＝史料', '#c8e8ff', '#000000');
    if (after(S, t, 'P12', 4) && !after(S, t, 'P13', 1)) mtag(c, 148, 108, '味方が付く確率＝推定', '#f8c8a8', '#3c1c14');
    if (after(S, t, 'P13', 1)) { R(c, 148, 104, 156, 44, '#000000'); TX(c, '前提を変えると', 154, 106, '#f4ecd8', 16, null); TX(c, '17〜27%程度', 154, 126, '#f8c040', 16, null); }
    return { z: 1.0, fx: 160, fy: 100 };
  }
};

/* ---- option cards (cut 6, 8, 10, 12, 14) ---- */
const mkCard = (n, id) => ({ name: '選択肢' + n, ch: '選択肢' + n + '　' + OPT[n], bgm: 'pulse', opt: n, init(S) { S.dur = lastSe(S) + 0.7; }, draw(c, t, S) { optionCard(c, t, n, sg(t, 0.05, 0.5)); return { z: 1.0 + 0.02 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } });

/* ---- 選択肢1: do not do it ---- */
const A0 = mkCard(1, 'A1');
const AA = {
  name: '中国へ出陣', ch: '', bgm: 'memory', opt: 1,
  init(S) { S.dur = lastSe(S) + 0.6; },
  draw(c, t, S) {
    if (!after(S, t, 'A2', 4)) { MC(c, t, { bg: ['#0c1020', '#2c3c5c'] }); cap(c, after(S, t, 'A2', 2) ? '討たなければ、死なない' : '最初に思いつく手', 52); return { z: 1.03, fx: 160, fy: 100 }; }
    VG(c, 0, 0, W, 130, ['#7ca8d0', '#a8c8e0', '#e0e4dc']); PF(c, [0, 120, 80, 80, 170, 96, 260, 70, 320, 100, 320, 130, 0, 130], '#5c7c5c'); R(c, 0, 128, W, 62, '#8c7c5c');
    column(c, t, { y: 152, n: 9, s: 0.82, v: 12, left: true }); cap(c, '中国へ出陣　忠誠を尽くす', 52); return { z: 1.02, fx: 160, fy: 110 };
  }
};
const AB = {
  name: '結果　選択肢1', ch: '', bgm: 'thread', opt: 1,
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) { resultCard(c, t, sg(t, at(S, 'A4', 1) - 0.2, at(S, 'A4', 1) + 1.2), sg(t, at(S, 'A3', 1) - 0.2, at(S, 'A3', 1) + 1.4), 1.7, 85.5, { liveFirst: true }); if (after(S, t, 'A3', 2) && !after(S, t, 'A4', 0)) mtag(c, 220, 52, '一番高い', '#a8f0c8', '#1c3c2c'); return { z: 1.0, fx: 160, fy: 100 }; }
};
const AC = {
  name: '信長の天下', ch: '', bgm: 'thread', opt: 1,
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['A5', 'A6', 'A7']);
    if (b === 'A5') { hall(c, t, { day: true }); R(c, 120, 100, 80, 14, '#a8842c'); robe(c, NOBU, 160, 128, { s: 1.25, blink: blinkOf(t, 5) }); robe(c, MITSU, 70, 158, { s: 0.9, pose: 'kneel' }); if (after(S, t, 'A5', 3)) { const g = sg(t, at(S, 'A5', 3), at(S, 'A5', 4) + 1); c.save(); c.globalAlpha = 0.5 * g; R(c, 40, 100, 60, 60, '#c8c8c8'); c.restore(); cap(c, '有力な家臣のまま', 52); } else cap(c, '天下の実権は、信長に', 52); return { z: 1.02, fx: 150, fy: 110 }; }
    if (b === 'A6') { bgF(c, '#14100c'); const k = since(S, t, 'A6', 0, 0.6); for (let i = 0; i < 3; i++) { const x = 90 + i * 70, r = Math.sin(t * 6 + i) * 0.3 * (1 - k); c.save(); c.translate(x, 96); c.rotate(r); R(c, -16, -16, 32, 32, '#f4ecd8'); R(c, -15, -15, 30, 30, '#e8e0d0'); for (let j = 0; j <= i; j++) E(c, -8 + j * 8, -8 + j * 8, 3, 3, i === 2 ? '#c81818' : '#2c2018'); c.restore(); } mtag(c, 46, 52, '病気・事故・後継争い', '#f8e8b0', '#000000'); if (after(S, t, 'A6', 2)) mtag(c, 100, 132, '偶然が重なれば', '#f8c040', '#3c2c14'); return { z: 1.02, fx: 160, fy: 100 }; }
    bgF(c, '#14100c'); const tilt = -0.18 * eOut(sg(t, at(S, 'A7', 0), at(S, 'A7', 1) + 0.6)); L(c, 160, 70, 160, 150, '#8c7c5c', 3); R(c, 140, 150, 40, 6, '#5c4c3c'); c.save(); c.translate(160, 72); c.rotate(tilt); R(c, -96, -2, 192, 4, '#a8946c'); c.restore();
    const ly = 72 + Math.sin(-tilt) * 96, ry = 72 - Math.sin(-tilt) * 96; R(c, 50, ly + 20, 40, 4, '#a8946c'); R(c, 230, ry + 20, 40, 4, '#a8946c'); mtag(c, 40, ly + 30, '生存', '#a8f0c8', '#1c3c2c'); mtag(c, 222, ry + 30, '天下', '#f8e8b0', '#5c4414');
    cap(c, after(S, t, 'A7', 2) ? '天下を取りたいなら、話は別' : '生き延びたいなら、正解', 52); return { z: 1.02, fx: 160, fy: 100 };
  }
};
const AD = {
  name: 'やらない代償', ch: '', bgm: 'dread', opt: 1,
  init(S) { S.dur = lastSe(S) + 0.9; },
  draw(c, t, S) {
    if (!after(S, t, 'A8', 4)) { NC(c, t, { grim: after(S, t, 'A8', 2) }); cap(c, after(S, t, 'A8', 3) ? '代わりが利く存在' : 'やらない選択の、代償', 52, '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (!after(S, t, 'A9', 0)) { hall(c, t, {}); robe(c, NOBU, 200, 140, { s: 1.2, arm: 'point' }); robe(c, MITSU, 96, 158, { s: 0.95, pose: 'kneel' }); stamp(c, t, at(S, 'A8', 4), 110, 70, '領地召し上げ', 116); if (after(S, t, 'A8', 6)) mtag(c, 170, 52, '機嫌ひとつで、人生', '#f8e8b0', '#000000'); return { z: 1.02, fx: 160, fy: 110 }; }
    MC(c, t, { eyes: 'narrow' }); cap(c, '死ぬよりは、ましか', 52); return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- 選択肢2: as in history ---- */
const B0 = {
  name: '選択肢2', ch: '選択肢2　史実通り', bgm: 'pulse', opt: 2,
  init(S) { S.dur = lastSe(S) + 0.7; },
  draw(c, t, S) { if (!after(S, t, 'B1', 3)) { optionCard(c, t, 2, sg(t, 0.05, 0.5)); return { z: 1.0, fx: 160, fy: 100 }; } bgF(c, '#14100c'); listItem(c, t, since(S, t, 'B1', 3), 0, '×', '味方作りは、しない', '#f8c8c8', 70); listItem(c, t, since(S, t, 'B1', 5), 1, '○', '段取りは、少し良くなる', '#f8e8b0', 70); robe(c, MITSU_A, 264, 152, { s: 1.1 }); return { z: 1.02, fx: 160, fy: 100 }; }
};
const BA = {
  name: '結果　選択肢2', ch: '', bgm: 'thread', opt: 2,
  init(S) { S.dur = lastSe(S) + 0.6; },
  draw(c, t, S) {
    if (beat(S, t, ['B2', 'B3']) === 'B2') { resultCard(c, t, sg(t, at(S, 'B2', 1) - 0.2, at(S, 'B2', 1) + 1.2), sg(t, at(S, 'B2', 2) - 0.2, at(S, 'B2', 2) + 1.2), 6.3, 14.4); return { z: 1.0, fx: 160, fy: 100 }; }
    honnoji(c, t, { troops: true, fire: 0.8 }); R(c, 60, 64, 200, 30, '#000000'); R(c, 64, 68, 192 * 0.97 * eOut(sg(t, at(S, 'B3', 1) - 0.3, at(S, 'B3', 1) + 0.6)), 22, '#c8a040'); TX(c, '本能寺', 70, 71, '#1c140c', 16, null); if (after(S, t, 'B3', 2)) mtag(c, 116, 100, '1万3,000 対 100人足らず', '#f8e8b0', '#000000'); else mtag(c, 196, 100, 'ほぼ毎回成功', '#f8e8b0', '#000000');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};
const BB = {
  name: '山崎で負ける', ch: '', bgm: 'chase', opt: 2,
  init(S) { S.dur = lastSe(S) + 0.7; },
  draw(c, t, S) {
    if (!after(S, t, 'B4', 3)) { const k = sg(t, at(S, 'B4', 1) - 0.4, at(S, 'B4', 1) + 1.4); westMap(c, t, { route: k, dots: ['takamatsu', 'himeji', 'amagasaki', 'yamazaki', 'kyoto'], labels: [['takamatsu', -24, 8], ['yamazaki', -8, 12, '#f8e8b0', '#8c1c14']] }); counterBox(c, 14, 46, '日数', String(Math.max(1, Math.round(9 * eOut(k)))), '日'); if (after(S, t, 'B4', 2)) mtag(c, 180, 52, '2〜3倍の兵力', '#f8c8c8', '#5c1c14'); return { z: 1.0, fx: 160, fy: 100 }; }
    // the field at Yamazaki: the Akechi line (left) breaks under the Hashiba wave (right)
    VG(c, 0, 0, W, 120, ['#5c6c7c', '#8c949c', '#b8b0a0']); PF(c, [0, 110, 50, 70, 110, 96, 320, 100, 320, 120, 0, 120], '#3c4c3c'); R(c, 0, 118, W, 72, '#5c5c3c');
    const br = sg(t, at(S, 'B4', 3), at(S, 'B4', 4) + 1.2);
    for (let i = 0; i < 5; i++) { const x = 40 + i * 22 - br * (20 + i * 8), y = 150 + (i % 2) * 4; robe(c, i % 2 ? SAMU : ASHI, x, y, { s: 0.7, flip: br > 0.5, f: Math.floor(t * 5 + i) % 4 }); }
    for (let i = 0; i < 9; i++) { const x = 300 - i * 18 - br * 40, y = 148 + (i % 3) * 4; robe(c, HASHI, x, y, { s: 0.7, flip: true, arm: 'staff', f: Math.floor(t * 5 + i) % 4 }); }
    mtag(c, 20, 56, '細川も筒井も、動かない', '#f4ecd8', '#3c3c44'); if (after(S, t, 'B4', 4)) mtag(c, 170, 82, '摂津は羽柴側', '#f8e8b0', '#5c4414');
    return { z: 1.02, fx: 160, fy: 110 };
  }
};
const BC = {
  name: '11日では足りない', ch: '', bgm: 'thread', opt: 2,
  init(S) { S.dur = lastSe(S) + 0.7; },
  draw(c, t, S) {
    const b = beat(S, t, ['B5', 'B6', 'B7', 'B8']);
    if (b === 'B5') { bgF(c, '#14100c'); hourglass(c, 92, 100, sg(t, at(S, 'B5', 0), at(S, 'B5', 3) + 0.5)); mtag(c, 40, 56, '11日間', '#f8e8b0', '#000000'); if (after(S, t, 'B5', 2)) mtag(c, 148, 96, '人を動かすには、時間', '#f8c8a8', '#000000'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'B6') {
      if (!after(S, t, 'B6', 2)) { hall(c, t, {}); letter(c, 160, 52, ['御加勢', 'たのみ', '入り候'], { h: 92 }); mtag(c, 30, 56, '光秀→細川', '#c8d8ff', '#1c2c5c'); return { z: 1.03, fx: 160, fy: 96 }; }
      if (!after(S, t, 'B6', 4)) { closeUp(c, t, hosoFace({ blink: blinkOf(t, 7) }), { bg: ['#14141c', '#3c3c4c'], talk: false }); cap(c, '剃髪して、喪に服す', 52, '#e8e8f0'); return { z: 1.03, fx: 160, fy: 100 }; }
      bgF(c, '#14100c'); for (let i = 0; i < 4; i++) { const x = 60 + i * 66; robe(c, [HOSO, TSUTSUI, ASHI, SAMU][i], x, 150, { s: 0.9, flip: i > 1 }); } cap(c, '誰にとっても、危険な賭け', 52, '#f8c8c8'); return { z: 1.02, fx: 160, fy: 110 };
    }
    if (b === 'B7') { // a boat tilting into the waves
      VG(c, 0, 0, W, 110, ['#2c3440', '#4c5c6c', '#6c7c8c']); const tilt = 0.25 * eOut(sg(t, at(S, 'B7', 1) - 0.2, at(S, 'B7', 1) + 2)); for (let i = 0; i < 4; i++) R(c, 0, 106 + i * 18, W, 18, ['#1c3c5c', '#244c6c', '#1c3c5c', '#14304c'][i]);
      c.save(); c.translate(160, 116 + tilt * 30); c.rotate(tilt); PF(c, [-60, -6, 60, -6, 46, 14, -46, 14], '#5c3c24'); R(c, -2, -50, 4, 44, '#3c2c1c'); PF(c, [2, -46, 36, -12, 2, -12], '#e8dcc0'); bellflower(c, 16, -26, 5, '#5c7cc8'); c.restore();
      for (let i = 0; i < 8; i++) R(c, ((i * 47 + t * 30) % 360) - 20, 112 + (i % 3) * 8, 22, 2, '#8cb4cc');
      cap(c, '沈むかもしれない船', 52); return { z: 1.02, fx: 160, fy: 104 };
    }
    bgF(c, '#14100c'); hourglass(c, 160, 100, 1 - sg(t, at(S, 'B8', 0), at(S, 'B8', 1) + 0.8)); mtag(c, 40, 56, 'その時間を、1年使ったら', '#f8e8b0', '#000000'); return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- 選択肢3: a year to make allies — the relation lines thicken, the force bar grows ---- */
const C0 = mkCard(3, 'C1');
function relGraph(c, t, kH, kT, o = {}) {
  bgF(c, '#10141c'); const M = [160, 116], Hs = [70, 78], Ts = [250, 78];
  const line = (a, b, k, col) => { const w = 1 + Math.round(5 * k); for (let d = -Math.floor(w / 2); d < Math.ceil(w / 2); d++) L(c, a[0], a[1] + d, b[0], b[1] + d, col); };
  line(M, Hs, kH, kH > 0.5 ? '#e8b040' : '#5c5c64'); line(M, Ts, kT, kT > 0.5 ? '#e8b040' : '#5c5c64');
  const face = (f, [x, y], nm, col) => { R(c, x - 26, y - 26, 52, 52, '#000000'); R(c, x - 25, y - 25, 50, 50, col); c.drawImage(f, x - 24, y - 24); mtag(c, x - 16, y + 28, nm, '#f4ecd8', '#000000'); };
  face(mitsuFace({ blink: blinkOf(t, 6) }), M, '光秀', '#2c3c5c'); face(hosoFace({ blink: blinkOf(t, 7) }), Hs, '細川', '#3c3c4c'); face(tsutsuiFace({ blink: blinkOf(t, 5) }), Ts, '筒井', '#4c2c4c');
}
const CA = {
  name: '根回し', ch: '', bgm: 'memory', opt: 3,
  init(S) { S.dur = lastSe(S) + 0.7; },
  draw(c, t, S) {
    const b = beat(S, t, ['C2', 'C3']);
    if (b === 'C2') { const kk = sg(t, at(S, 'C2', 4) - 0.2, at(S, 'C2', 6) + 1); relGraph(c, t, 0.1 + 0.8 * kk, 0.1 + 0.8 * kk); if (!after(S, t, 'C2', 3)) mtag(c, 96, 52, '史実：中立と、様子見', '#c8e8ff', '#1c2c4c'); else mtag(c, 96, 52, ['根回し', '恩を売る', '約束を取り付ける'][Math.min(2, Math.max(0, Math.floor((t - at(S, 'C2', 4)) / 1.4)))], '#f8e8b0', '#5c4414'); return { z: 1.0, fx: 160, fy: 100 }; }
    bgF(c, '#10141c'); pctBar(c, 40, 76, 170, 45, eOut(sg(t, at(S, 'C3', 1) - 0.2, at(S, 'C3', 1) + 1)), '細川が加勢する確率', '#e8b040'); pctBar(c, 40, 124, 170, 50, eOut(sg(t, at(S, 'C3', 2) - 0.2, at(S, 'C3', 2) + 1)), '筒井が加勢する確率', '#e8b040');
    if (after(S, t, 'C3', 1)) big(c, '45%', 256, 68, '#e8b040', 1, 2); if (after(S, t, 'C3', 2)) big(c, '50%', 256, 116, '#e8b040', 1, 2);
    if (after(S, t, 'C3', 4)) mtag(c, 128, 126, '裏切る可能性は半分（推定）', '#f8c8a8', '#3c1c14');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};
const CB = {
  name: '結果　選択肢3', ch: '', bgm: 'thread', opt: 3,
  init(S) { S.dur = lastSe(S) + 0.7; },
  draw(c, t, S) {
    if (beat(S, t, ['C4', 'C5']) === 'C4') { resultCard(c, t, sg(t, at(S, 'C4', 1) - 0.2, at(S, 'C4', 1) + 1.2), sg(t, at(S, 'C4', 1) + 0.6, at(S, 'C4', 1) + 1.8), 11.9, 21.6); if (after(S, t, 'C4', 2)) mtag(c, 196, 52, '史実の約2倍', '#f8e8b0', '#5c4414'); return { z: 1.0, fx: 160, fy: 100 }; }
    bgF(c, '#10141c'); mtag(c, 40, 52, '山崎の明智方', '#c8d8ff', '#000000');
    const W0 = 240, mx = 24000, base = 13000 / mx * W0, kH = eOut(sg(t, at(S, 'C5', 1) - 0.2, at(S, 'C5', 1) + 0.8)), kT = eOut(sg(t, at(S, 'C5', 2) - 0.2, at(S, 'C5', 2) + 0.8));
    R(c, 40, 92, W0, 20, '#2c2418'); R(c, 40, 92, base, 20, '#5c7cc8'); R(c, 40 + base, 92, 3000 / mx * W0 * kH, 20, '#8ca0d8'); R(c, 40 + base + 3000 / mx * W0, 92, 4000 / mx * W0 * kT, 20, '#b8c8f0');
    mtag(c, 40, 120, '明智 約13,000', '#c8d8ff', '#000000'); if (kH > 0.5) mtag(c, 40 + base - 10, 70, '+細川 約3,000', '#f4ecd8', '#000000'); if (kT > 0.5) mtag(c, 150, 120, '+筒井 約4,000', '#f4ecd8', '#000000');
    const x2 = 40 + 20000 / mx * W0; L(c, x2, 86, x2, 116, '#e8b040', 2); if (after(S, t, 'C5', 3)) mtag(c, x2 - 30, 122, '最大で2万超', '#f8e8b0', '#5c4414');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};
const CC = {
  name: '時間は敵', ch: '', bgm: 'pulse', opt: 3,
  init(S) { S.dur = lastSe(S) + 0.9; },
  draw(c, t, S) {
    if (beat(S, t, ['C6', 'C7']) === 'C6') { const k = sg(t, at(S, 'C6', 1), at(S, 'C6', 2) + 1.2); westMap(c, t, { route: k, dots: ['takamatsu', 'himeji', 'yamazaki', 'kyoto', 'tango', 'yamato'], labels: [['takamatsu', -24, 8], ['yamazaki', -8, 12, '#f8e8b0', '#8c1c14'], ['tango', -16, -24, '#f8e8b0', '#5c4414'], ['yamato', 6, 4, '#f8e8b0', '#5c4414']] }); if (after(S, t, 'C6', 3)) mtag(c, 40, 52, '時間は、光秀の敵', '#f8c8c8', '#5c1c14'); else mtag(c, 40, 52, '帰還は止まらない', '#f4ecd8', '#000000'); return { z: 1.0, fx: 160, fy: 100 }; }
    if (!after(S, t, 'C7', 4)) { NC(c, t, { grim: true }); const k = sg(t, at(S, 'C7', 2) - 0.2, at(S, 'C7', 2) + 0.6); if (k > 0) { c.save(); c.globalAlpha = 0.25 * k; R(c, 0, 0, W, H, '#c81818'); c.restore(); } cap(c, after(S, t, 'C7', 3) ? '本能寺の前に、光秀が消える' : '謀反の気配を察知されたら', 52, '#f8c8c8'); return { z: 1.03 + 0.04 * k, fx: 160, fy: 100 }; }
    bgF(c, '#10141c'); mtag(c, 40, 56, 'この危険は、計算に入れていない', '#f8c8a8', '#3c1c14'); R(c, 60, 96, 200, 20, '#2c2418'); R(c, 60, 96, 200 * 0.119, 20, '#e8b040'); const d = sg(t, at(S, 'C7', 6) - 0.2, at(S, 'C7', 6) + 1); R(c, 60 + 200 * 0.119 * (1 - d * 0.35), 96, 200 * 0.119 * d * 0.35, 20, '#5c4c3c'); mtag(c, 60, 124, '実際は、もう少し厳しい', '#f4ecd8', '#000000');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};

/* ---- 選択肢4: slow Hideyoshi down — the envoy to the Mōri, the arrow halts, the days counter; the castles made ready ---- */
const D0 = mkCard(4, 'D1');
const DA0 = {
  name: '毛利への使者', ch: '', bgm: 'chase', opt: 4,
  init(S) { S.dur = lastSe(S) + 0.7; },
  draw(c, t, S) {
    const b = beat(S, t, ['D2', 'D3', 'D4']);
    if (b === 'D2') { const ke = sg(t, at(S, 'D2', 2) - 0.2, at(S, 'D2', 4)); westMap(c, t, { envoy: ke, dots: ['mori', 'takamatsu', 'yamazaki', 'kyoto'], labels: [['mori', 2, 8, '#f4ecd8', '#3c4c2c'], ['takamatsu', -20, 10], ['kyoto', 6, -26]] }); if (!after(S, t, 'D2', 2)) mtag(c, 40, 52, '秀吉は、毛利とすぐ講和', '#f4ecd8', '#000000'); else if (after(S, t, 'D2', 3)) { R(c, 120, 96, 184, 42, '#000000'); TX(c, '秀吉と講和するな', 126, 98, '#f8e8b0', 16, null); TX(c, '畿内は明智が押さえる', 126, 118, '#f8e8b0', 16, null); } else mtag(c, 40, 52, '光秀の使者', '#c8d8ff', '#1c2c5c'); return { z: 1.0, fx: 160, fy: 100 }; }
    const stop = b === 'D3' ? sg(t, at(S, 'D3', 1), at(S, 'D3', 2) + 1) : 1, k = b === 'D3' ? 0.25 + 0.17 * stop : 0.42;
    westMap(c, t, { route: k, envoy: 1, ring: [[WP.settsu[0], WP.settsu[1], '#3c5cc8']], dots: ['mori', 'takamatsu', 'himeji', 'settsu', 'yamazaki'], labels: [['himeji', -14, 8], ['settsu', 0, 6, '#c8d8ff', '#1c2c5c'], ['yamazaki', 8, -4, '#f8e8b0', '#8c1c14']] });
    if (b === 'D3') { mtag(c, 40, 52, '摂津の武将を、先に抱き込む', '#c8d8ff', '#1c2c5c'); if (stop > 0.8) stamp(c, t, at(S, 'D3', 2) + 0.4, 122, 82, '足止め', 64, '#3c5cc8'); return { z: 1.0, fx: 160, fy: 100 }; }
    const days = Math.round(lerp(2, 5, 0.5 + 0.5 * Math.sin(t * 1.6))); counterBox(c, 14, 46, '帰還の遅れ', '+' + days, '日'); mtag(c, 124, 52, '2〜5日（推定）', '#f8c8a8', '#3c1c14');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};
const DB = {
  name: '城の備え', ch: '', bgm: 'memory', opt: 4,
  init(S) { S.dur = lastSe(S) + 0.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['D4', 'D5']);
    if (b === 'D4') { castle(c, t, { hill: true, low: true }); const k = sg(t, at(S, 'D4', 2) - 0.2, at(S, 'D4', 2) + 3); for (let i = 0; i < 6; i++) { const x = 70 + i * 34, h = 10 * k; R(c, x, 130 - h, 22, h, '#8c8478'); } for (let i = 0; i < 4; i++) robe(c, ASHI, 60 + i * 66, 160, { s: 0.7, arm: i % 2 ? 'carry' : 'staff', f: Math.floor(t * 4 + i) % 4 }); mtag(c, 40, 52, '淀城・勝龍寺城の備え', '#f8e8b0', '#000000'); return { z: 1.02, fx: 160, fy: 110 }; }
    resultCard(c, t, sg(t, at(S, 'D5', 1) - 0.2, at(S, 'D5', 1) + 1.2), sg(t, at(S, 'D5', 2) - 0.2, at(S, 'D5', 2) + 1.2), 14.1, 24.0); if (after(S, t, 'D5', 3)) mtag(c, 168, 52, '味方作りより、少し上', '#f8e8b0', '#5c4414'); return { z: 1.0, fx: 160, fy: 100 };
  }
};
const DC = {
  name: '時間を兵力に', ch: '', bgm: 'thread', opt: 4,
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['D6', 'D7', 'D8', 'D9']);
    if (b === 'D6') { bgF(c, '#14100c'); hourglass(c, 70, 100, 0.6); TX(c, '＝', 112, 92, '#f8e8b0', 16, null); for (let i = 0; i < 6; i++) robe(c, SAMU, 150 + i * 24, 150, { s: 0.6 }); R(c, 140, 150, 160, 8, '#5c4c3c'); if (after(S, t, 'D6', 1)) mtag(c, 140, 70, '準備した陣地', '#f8e8b0', '#000000'); if (after(S, t, 'D6', 2)) mtag(c, 40, 52, '2倍の相手でも、互角に近づく', '#f8e8b0', '#5c4414'); else mtag(c, 40, 52, '時間は、兵力に換算できる', '#f4ecd8', '#000000'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'D7') { hall(c, t, {}); letter(c, 76, 60, ['講和', 'するな'], { h: 80 }); const q = 0.5 + 0.5 * Math.sin(t * 3); big(c, '？', 262, 80, '#f8c8a8', 0.6 + 0.4 * q, 3); mtag(c, after(S, t, 'D7', 4) ? 130 : 124, after(S, t, 'D7', 4) ? 124 : 52, after(S, t, 'D7', 4) ? 'この作戦の弱点' : '毛利は、信じるか', '#f8c8a8', '#3c1c14'); return { z: 1.02, fx: 160, fy: 96 }; }
    castle(c, t, { hill: true }); const steps = [['城を直し', 5], ['兵を休ませ', 6], ['布陣を決める', 7]]; steps.forEach(([s, k], i) => { if (b === 'D8' && after(S, t, 'D8', k) || b === 'D9') listItem(c, t, 1, i, String(i + 1), s, '#f8e8b0', 60); });
    if (b === 'D9') mtag(c, 150, 124, '数日の差＝勝率の差', '#f8e8b0', '#5c4414'); else if (!after(S, t, 'D8', 5)) mtag(c, 40, 52, '準備が整ったかどうか', '#f4ecd8', '#000000');
    return { z: 1.02, fx: 160, fy: 104 };
  }
};

/* ---- 選択肢5: everything — the overlay of all the moves; (movie: Yamazaki) ; 21.5% ---- */
const E0 = mkCard(5, 'E1');
const EA = {
  name: '全部入り', ch: '', bgm: 'pulse', opt: 5,
  init(S) { S.dur = lastSe(S) + 0.6; },
  draw(c, t, S) {
    if (beat(S, t, ['E2', 'E3']) === 'E2') {
      westMap(c, t, { route: 0.42, stop: true, envoy: sg(t, at(S, 'E2', 1) - 0.3, at(S, 'E2', 1) + 1), ring: after(S, t, 'E2', 2) ? [[WP.settsu[0], WP.settsu[1], '#3c5cc8'], [WP.tango[0], WP.tango[1], '#e8b040'], [WP.yamato[0], WP.yamato[1], '#e8b040']] : [[WP.tango[0], WP.tango[1], '#e8b040'], [WP.yamato[0], WP.yamato[1], '#e8b040']], dots: ['mori', 'takamatsu', 'himeji', 'settsu', 'yamazaki', 'kyoto', 'azuchi', 'tango', 'yamato'], labels: after(S, t, 'E2', 3) ? [['azuchi', -16, -26, '#f8e8b0', '#5c4414']] : [] });
      const items = ['細川・筒井を味方に', '毛利へ使者', '摂津を抱き込む', '安土の金銀で工作']; items.forEach((s, i) => { if (after(S, t, 'E2', i)) { R(c, 8, 48 + i * 22, 20, 20, '#000000'); TX(c, '○', 12, 50 + i * 22, '#e8b040', 16, null); mtag(c, 32, 50 + i * 22, s, '#f8e8b0', '#000000'); } });
      return { z: 1.0, fx: 160, fy: 100 };
    }
    MC(c, t, { bg: ['#0c1020', '#3c4c7c'], glow: '#f8c040' }); cap(c, '1年の準備を、全部使う', 52); return { z: 1.04, fx: 160, fy: 100 };
  }
};
const EB = {
  name: '結果　選択肢5', ch: '', bgm: 'thread', opt: 5,
  init(S) { S.dur = lastSe(S) + 0.9; },
  draw(c, t, S) {
    if (beat(S, t, ['E4', 'E5']) === 'E4') {
      bgF(c, '#10141c'); glow(c, 160, 90, 140, 60, '#f8c040', 0.12 * sg(t, at(S, 'E4', 1), at(S, 'E4', 1) + 1));
      const k1 = eOut(sg(t, at(S, 'E4', 1) - 0.2, at(S, 'E4', 1) + 1.5)); big(c, '天下への道　成功率', 160, 50, '#f4ecd8', 1, 1); bigO(c, (21.5 * k1).toFixed(1) + '%', 160, 70, '#f8c040', 1, 3);
      if (after(S, t, 'E4', 2)) mtag(c, 104, 124, '生存率 ' + countTo(31.8, t, at(S, 'E4', 2) - 0.2, at(S, 'E4', 2) + 1) + '%', '#a8f0c8', '#1c3c2c');
      if (after(S, t, 'E4', 3)) mtag(c, 60, 126, '前提で 17.3〜26.6%', '#f8c8a8', '#3c1c14');
      return { z: 1.0, fx: 160, fy: 100 };
    }
    bgF(c, '#10141c'); mtag(c, 40, 52, '史実の約3倍以上', '#f8e8b0', '#5c4414');
    iconRow(c, 70, 94, 5, 4, sg(t, at(S, 'E5', 2) - 0.2, at(S, 'E5', 2) + 1)); if (after(S, t, 'E5', 2)) mtag(c, 246, 86, '天下', '#f8e8b0', '#000000');
    iconRow(c, 104, 132, 3, 2, sg(t, at(S, 'E5', 3) - 0.2, at(S, 'E5', 3) + 0.8), '#5cb888'); if (after(S, t, 'E5', 3)) mtag(c, 246, 124, '生存', '#a8f0c8', '#000000');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};
const EC = {
  name: '主君殺し', ch: '主君殺しの壁', bgm: 'dread', opt: 5,
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['E6', 'E7', 'E8', 'E9']);
    if (b === 'E6') {
      const show = (k) => after(S, t, 'E6', k); westMap(c, t, { kinki: show(5) ? '#c83c1c' : '#5c7cc8', dots: ['yamazaki', 'kyoto', 'azuchi', 'mori'], labels: [] });
      if (show(2)) { mtag(c, 236, 52, '柴田勝家', '#f4ecd8', '#3c3c44'); arrowPath(c, [[262, 62], [248, 80]], 1, '#c81818', 2); }
      if (show(3)) { mtag(c, 236, 126, '徳川家康', '#f4ecd8', '#2c4c2c'); arrowPath(c, [[300, 120], [252, 102]], 1, '#c81818', 2); }
      if (show(4)) { mtag(c, 14, 74, '毛利', '#f4ecd8', '#3c4c2c'); arrowPath(c, [[40, 92], [176, 96]], sg(t, at(S, 'E6', 4), at(S, 'E6', 4) + 1), '#c81818', 2); }
      if (!show(2)) mtag(c, 40, 52, '山崎に勝っても', '#f4ecd8', '#000000');
      return { z: 1.0, fx: 160, fy: 100 };
    }
    if (b === 'E7') { MC(c, t, { grim: true, bg: ['#1c0808', '#4c1c1c'] }); if (after(S, t, 'E7', 3)) stamp(c, t, at(S, 'E7', 3) + 0.8, 160, 132, '主君殺し', 96); else cap(c, '弱点は、戦の強さではない', 52, '#f8c8c8'); if (after(S, t, 'E7', 5)) mtag(c, 40, 52, '評判だけは、消せない', '#f8c8c8', '#3c1c14'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'E8') {
      if (!after(S, t, 'E8', 3)) { hall(c, t, { day: true }); robe(c, HIDE, 160, 140, { s: 1.2, blink: blinkOf(t, 4) }); for (let i = 0; i < 4; i++) robe(c, i % 2 ? SAMU : NOBU, 50 + i * 74 - (i > 1 ? -40 : 0), 160, { s: 0.75, pose: 'kneel', flip: i > 1 }); if (after(S, t, 'E8', 2)) { R(c, 46, 52, 228, 26, '#8c1c14'); TX(c, '信長の仇を討った者', 160 - textSpr('信長の仇を討った者', 16, '#fff').width / 2, 56, '#f8e8b0', 16, null); } else mtag(c, 40, 52, '清洲会議で主導権', '#f8e8b0', '#5c4414'); return { z: 1.02, fx: 160, fy: 108 }; }
      MC(c, t, { eyes: 'narrow', bg: ['#0c0c14', '#24243c'] }); cap(c, 'その大義は、永遠に手に入らない', 52, '#c8c8d8'); return { z: 1.03, fx: 160, fy: 100 };
    }
    bgF(c, '#140c0c'); robe(c, MITSU_A, 160, 150, { s: 1.1 }); const n = 6; for (let i = 0; i < n; i++) { const a = Math.PI + i / (n - 1) * Math.PI, r = 110 - 10 * sg(t, at(S, 'E9', 0), at(S, 'E9', 1) + 1), x = 160 + Math.cos(a) * r, y = 150 + Math.sin(a) * 40; robe(c, i % 2 ? SAMU : HASHI, x, y + 4, { s: 0.7, arm: 'staff', flip: x > 160 }); }
    cap(c, after(S, t, 'E9', 1) ? '次は、自分が討たれる' : '勝てば勝つほど', 52, '#f8c8c8'); return { z: 1.02, fx: 160, fy: 110 };
  }
};

/* ---- cut 16 / ZA: all results in one table (5 rows), then the three walls, the question, the end card ---- */
const ROWS = [['1', '本能寺をやらない', 1.7, 85.5], ['2', '史実通り', 6.3, 14.4], ['3', '1年かけて味方を作る', 11.9, 21.6], ['4', '秀吉の帰還を遅らせる', 14.1, 24.0], ['5', '全部入り', 21.5, 31.8]];
function table(c, t, S, upto) {
  bgF(c, '#10141c'); R(c, 8, 44, 304, 22, '#3c2c1c'); TX(c, '選択肢', 14, 47, '#f4ecd8', 16, null); TX(c, '成功率', 192, 47, '#f8c040', 16, null); TX(c, '生存率', 256, 47, '#a8f0c8', 16, null);
  ROWS.forEach(([n, nm, w, l], i) => { const id = 'Z' + (i + 2), k = upto === 9 ? 1 : since(S, t, id, 0, 0.4); if (k <= 0) return; const y = 70 + i * 18, hl = upto !== 9 && beat(S, t, ['Z2', 'Z3', 'Z4', 'Z5', 'Z6', 'Z7']) === id; if (hl) R(c, 8, y - 1, 304, 18, '#2c2418'); c.save(); c.globalAlpha = k; TX(c, n + ' ' + nm, 14, y, hl ? '#f8e8b0' : '#c8b890', 16, null); c.restore(); const k1 = upto === 9 ? 1 : sg(t, at(S, id, 1) - 0.3, at(S, id, 1) + 0.8), k2 = upto === 9 ? 1 : sg(t, at(S, id, 2) - 0.3, at(S, id, 2) + 0.8); TX(c, (w * eOut(k1)).toFixed(1) + '%', 196, y, '#f8c040', 16, null); TX(c, (l * eOut(k2)).toFixed(1) + '%', 258, y, '#a8f0c8', 16, null); });
}
const ZA = {
  name: '結果一覧', ch: '結果一覧', bgm: 'requiem', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['Z1', 'Z2', 'Z7']);
    if (b !== 'Z7') { table(c, t, S, 0); return { z: 1.0, fx: 160, fy: 100 }; }
    bgF(c, '#10141c'); mtag(c, 40, 52, '現代の記憶は、武器になる', '#f8e8b0', '#000000');
    const k = eOut(sg(t, at(S, 'Z7', 2) - 0.2, at(S, 'Z7', 3) + 0.6)); R(c, 60, 96, 200, 18, '#2c2418'); R(c, 60, 96, 200 * 0.063, 18, '#8c7c5c'); R(c, 60, 124, 200, 18, '#2c2418'); R(c, 60, 124, 200 * 0.215 * k, 18, '#e8b040'); mtag(c, 268, 96, '史実', '#c8b890', '#000000'); mtag(c, 268, 124, '全部', '#f8e8b0', '#000000'); if (k > 0.9) stamp(c, t, at(S, 'Z7', 3), 160, 150, '約3倍', 64, '#8c6c1c');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};
const ZB = {
  name: '3つの壁', ch: '', bgm: 'requiem', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['Z8', 'Z9', 'Z10']);
    if (b === 'Z8') { bgF(c, '#10141c'); if (!after(S, t, 'Z8', 4)) { iconRow(c, 24, 96, 10, 8, sg(t, at(S, 'Z8', 1) - 0.2, at(S, 'Z8', 1) + 1)); mtag(c, 40, 52, '10回中8回は、届かない', '#f8c8c8', '#3c1c14'); return { z: 1.0, fx: 160, fy: 100 }; }
      [['味方の信用', 4], ['時間', 5], ['主君殺し', 6]].forEach(([s, k], i) => { const e = since(S, t, 'Z8', k, 0.4); if (e <= 0) return; const x = 30 + i * 96, y = 70 + (1 - e) * 30; c.save(); c.globalAlpha = e; R(c, x, y, 80, 80, '#5c5048'); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) R(c, x + 2 + q * 26 + (r % 2) * 13 - 6, y + 2 + r * 20, 24, 18, '#7c7064'); c.restore(); mtag(c, x + 40 - textSpr(s, 16, '#fff').width / 2, y + 30, s, '#f8e8b0', '#000000'); });
      if (after(S, t, 'Z8', 7)) mtag(c, 40, 52, '知識では消えない、3つの壁', '#f8e8b0', '#000000'); return { z: 1.0, fx: 160, fy: 100 }; }
    if (b === 'Z9') { MC(c, t, { bg: ['#0c1020', '#2c3c5c'] }); if (after(S, t, 'Z9', 2)) mtag(c, 30, 120, '選択肢1　生き延びる', '#a8f0c8', '#1c3c2c'); if (after(S, t, 'Z9', 3)) mtag(c, 176, 120, '選択肢5　天下', '#f8e8b0', '#5c4414'); cap(c, after(S, t, 'Z9', 4) ? 'コメントで教えてください' : 'あなたなら、どれを取る？', 52); return { z: 1.02, fx: 160, fy: 100 }; }
    // the end card: back to the regular episodes (the 本能寺の変 episode)
    bgF(c, '#1c140c'); R(c, 60, 60, 200, 92, '#000000'); honnojiMini(c, t, 62, 62); R(c, 60, 130, 200, 22, '#8c1c14'); TX(c, '歴史 #001　本能寺の変', 160 - textSpr('歴史 #001　本能寺の変', 16, '#fff').width / 2, 133, '#f8e8b0', 16, null); mtag(c, 96, 158 - 6, '次回は通常回', '#f4ecd8', '#000000');
    return { z: 1.0, fx: 160, fy: 100 };
  }
};
// a small picture of the burning temple for the end card (196 x 66)
function honnojiMini(c, t, x, y) { c.save(); c.beginPath(); c.rect(x, y, 196, 66); c.clip(); c.translate(x - 62, y - 36); honnoji(c, t, { fire: 0.8 }); c.restore(); }

/* ---- the Short / TikTok cards (Muse 連絡78 添付2: start on the number, the drop 「負ける理由は」, loop back with 「だから、成功率は21%」) ---- */
const SS1 = {
  name: '光秀に転生したら', ch: '', bgm: 'dread', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) { MC(c, t, { bg: FIREBG, glow: '#f86830', fire: true }); emberOver(c, t, 40); if (after(S, t, 'S1', 2)) { dim(c, 0.45); bigO(c, '21%', 160, 60, '#f8c040', since(S, t, 'S1', 3, 0.3), 3); } else cap(c, '全部やっても', 52); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 100 }; }
};
const ST1 = {
  name: '負ける理由', ch: '', bgm: 'dread', opt: 5,
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) { MC(c, t, { grim: true, bg: ['#1c0808', '#4c1c1c'] }); if (after(S, t, 'T1', 1)) stamp(c, t, at(S, 'T1', 1), 160, 132, '主君殺し', 96); cap(c, '戦の弱さじゃなかった', 52, '#f8c8c8'); return { z: 1.04, fx: 160, fy: 100 }; }
};
const SS2 = {
  name: 'だから21%', ch: '', bgm: 'dread', hud: 'kasetsu',
  init(S) { S.dur = lastSe(S) + 0.2; },
  draw(c, t, S) { MC(c, t, { bg: FIREBG, glow: '#f86830', fire: true }); emberOver(c, t, 40); dim(c, 0.45); bigO(c, '21%', 160, 60, '#f8c040', since(S, t, 'S2', 1, 0.3), 3); return { z: 1.05, fx: 160, fy: 100 }; }
};
