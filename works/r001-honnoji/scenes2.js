/* ================= 歴史 #001 本能寺の変: scenes =================
   Every shot keeps something moving: torches, banners, river, smoke, embers. No wounds, no bodies — the deaths are told, the fire is shown. */
const NC = (c, t, o = {}) => closeUp(c, t, nobuFace({ blink: o.grim ? 0 : blinkOf(t, 5), grim: o.grim, fire: o.fire }), { bg: o.bg || ['#140c08', '#3c2414'], spk: 'nobunaga', glow: o.fire ? '#f86830' : null });
const RC = (c, t) => closeUp(c, t, ranFace({ blink: blinkOf(t, 4), eyes: 'wide' }), { bg: ['#1c0c10', '#4c2028'], spk: 'ranmaru' });
const MC = (c, t, o = {}) => closeUp(c, t, mitsuFace({ blink: o.eyes === 'shut' ? 0 : blinkOf(t, 6), eyes: o.eyes || 'open', grim: o.grim }), { bg: o.bg || ['#0c1020', '#2c3c5c'], spk: 'mitsuhide' });
const HC = (c, t) => closeUp(c, t, honjoFace({ blink: blinkOf(t, 5) }), { bg: ['#0c1018', '#24304c'], spk: 'honjo' });
const MuC = (c, t) => closeUp(c, t, muraiFace({ blink: blinkOf(t, 6) }), { bg: ['#1c140c', '#4c3c24'], spk: 'murai' });
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });
// a castle on a stone base (o.lake: Sakamoto by Lake Biwa; o.hill: Kameyama)
function castle(c, t, o = {}) {
  VG(c, 0, 0, W, 130, o.dusk ? ['#2c3450', '#8c6c7c', '#e8a87c'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  if (o.hill) PF(c, [0, 130, 90, 80, 230, 80, 320, 130], '#3c5c3c');
  const y0 = o.hill ? 84 : 100; PF(c, [110, y0 + 30, 120, y0, 200, y0, 210, y0 + 30], '#8c8478'); for (let i = 0; i < 5; i++) L(c, 112 + i * 2, y0 + 30 - i * 6, 208 - i * 2, y0 + 30 - i * 6, '#6c6458');
  R(c, 126, y0 - 30, 68, 30, '#f0ece4'); PF(c, [116, y0 - 28, 160, y0 - 46, 204, y0 - 28], '#2c3c44'); R(c, 138, y0 - 62, 44, 18, '#f0ece4'); PF(c, [130, y0 - 60, 160, y0 - 76, 190, y0 - 60], '#2c3c44'); for (let i = 0; i < 4; i++) R(c, 134 + i * 16, y0 - 22, 6, 6, '#2c2c34');
  if (o.lake) { R(c, 0, 130, W, 60, '#4c7c9c'); for (let i = 0; i < 8; i++) R(c, ((i * 53 + t * 8) % 360) - 20, 138 + (i % 4) * 10, 26, 1, '#8cb4cc'); } else R(c, 0, 130, W, 60, '#4c5c3c');
}

/* ---- HZ: the opening (Muse 連絡44 template): the result in one line (O1: killed in one night by his own retainer; 13,000 men, the temple surrounded by dawn) → the question and the three promises (O2) ---- */
const HZ = {
  name: '本能寺の朝', ch: '本能寺の朝', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2']);
    if (b === 'O1') {
      if (!after(S, t, 'O1', 4)) { honnoji(c, t, { troops: true, fire: 0.55 + 0.35 * sg(t, at(S, 'O1', 0), at(S, 'O1', 4)) }); if (after(S, t, 'O1', 3)) stamp(c, t, at(S, 'O1', 3) - 0.1, 160, 58, '本能寺の変', 112, '#c81818'); else cap(c, after(S, t, 'O1', 1) ? 'ひと晩のうちに' : '天下統一を、目前に', 46, '#f8c8c8'); return { z: 1.03 + 0.05 * sg(t, at(S, 'O1', 0), at(S, 'O1', 4)), fx: 160, fy: 96 }; }
      if (!after(S, t, 'O1', 6)) { nightKyoto(c, t); R(c, 0, 110, W, 80, '#14120e'); column(c, t, { y: 160, n: 10, s: 0.8, v: 14, fuse: true }); cap(c, '1万3千の兵', 46); return { z: 1.03, fx: 160, fy: 120 }; }
      honnoji(c, t, { troops: true, dawn: true }); cap(c, '夜明けには、包囲', 46); return { z: 1.03 + 0.04 * sg(t, at(S, 'O1', 6), at(S, 'O2', 0)), fx: 160, fy: 110 };
    }
    if (!after(S, t, 'O2', 2)) { MC(c, t, { grim: true }); cap(c, 'なぜ、主君を？', 124, '#f8c8a8'); return { z: 1.02 + 0.04 * sg(t, at(S, 'O2', 0), at(S, 'O2', 2)), fx: 160, fy: 96 }; }
    bgF(c, '#1c140c'); glow(c, 160, 90, 120, 70, '#f86830', 0.12);
    const items = [['一', '決行までの、道のり', 2], ['二', '夜明けの、本能寺', 3], ['三', '謀反の、理由', 7]];
    items.forEach(([n, tx, k], i) => { if (after(S, t, 'O2', k)) { const e = eOut(sg(t, at(S, 'O2', k) - 0.3, at(S, 'O2', k))), y = 52 + i * 34; c.save(); c.globalAlpha = e; R(c, 64, y - 4, 26, 24, '#8c1c14'); TX(c, n, 69, y, '#f4ecd8', 16, null); plate(c, 100, y, tx, i === 2 ? '#f8c8a8' : '#f8e8b0'); c.restore(); } });
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- HA: spring 1582 — the Takeda fall; a triumphant journey home; who is left: Uesugi, Mōri, Chōsokabe ---- */
const HA = {
  name: '天下のゆくえ', ch: '天下のゆくえ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1') {
      if (!after(S, t, 'L1', 7)) { mapJP(c, t, { marks: after(S, t, 'L1', 3) ? [[192, 102, '甲州征伐', '#c81818'], [146, 112, '安土', '#3c3c3c']] : [[146, 112, '安土', '#3c3c3c']] }); if (after(S, t, 'L1', 5)) cap(c, '宿敵、武田勝頼', 46); else cap(c, '天正10年（1582年）3月', 46); return { z: 1.03 + 0.05 * sg(t, at(S, 'L1', 0), at(S, 'L1', 7)), fx: 180, fy: 100 }; }
      VG(c, 0, 0, W, 130, ['#7ca8d0', '#a8c8e0', '#e8ece0']); PF(c, [60, 130, 150, 40, 170, 40, 260, 130], '#5c6c8c'); PF(c, [134, 62, 150, 40, 170, 40, 186, 62, 172, 56, 160, 64, 148, 56], '#f4f4f0'); R(c, 0, 126, W, 64, '#6c8c4c'); R(c, 0, 146, W, 12, '#a89c7c');
      const x0 = 40 + (t - at(S, 'L1', 7)) * 9; robe(c, PAGE, x0 - 30, 154, { f: Math.floor(t * 4) % 4 }); robe(c, NOBU, x0, 154, { f: Math.floor(t * 4 + 1) % 4 }); robe(c, PAGE, x0 + 30, 154, { f: Math.floor(t * 4 + 2) % 4 }); nobori(c, x0 + 44, 104, t, 1);
      cap(c, after(S, t, 'L1', 10) ? '大変満足な凱旋' : '跡継ぎ、信忠の手柄', 46); return { z: 1.02, fx: 160, fy: 110 };
    }
    const m = [[146, 112, '京', '#3c3c3c']]; if (after(S, t, 'L2', 0)) m.push([206, 76, '上杉', '#5c3c8c']); if (after(S, t, 'L2', 2)) m.push([84, 112, '毛利', '#2c6c3c']); if (after(S, t, 'L2', 3)) m.push([100, 140, '長宗我部', '#8c5c1c']);
    mapJP(c, t, { marks: m }); return { z: 1.03 + 0.03 * Math.sin(t * 0.4), fx: 160, fy: 100 };
  }
};

/* ---- HB: Mitsuhide — lord of the Kinki; the Shikoku go-between; the change of plan; the fleet sails on 6/3 ---- */
const HB = {
  name: '明智光秀', ch: '光秀の立場', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5', 'L5x']);
    if (b === 'L3') {
      if (!after(S, t, 'L3', 2)) { hall(c, t, { day: true, lamp: false }); robe(c, MITSU, 160, 150, { pose: 'sit', f: -1 }); for (let i = 0; i < 4; i++) robe(c, i % 2 ? SAMU : ASHI, 60 + i * 20 + (i > 1 ? 120 : 0), 166, { pose: 'kneel', flip: i > 1 }); cap(c, '明智光秀', 46); return { z: 1.04, fx: 160, fy: 120 }; }
      mapJP(c, t, { hl: true, marks: [[146, 112, '近畿', '#3c4c7c']] }); if (after(S, t, 'L3', 8)) stamp(c, t, at(S, 'L3', 8) - 0.1, 236, 60, '近畿管領', 96, '#3c4c7c'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L3', 2), at(S, 'L4', 0)), fx: 150, fy: 108 };
    }
    if (b === 'L4') {
      if (!after(S, t, 'L4', 5)) { mapJP(c, t, { marks: [[146, 112, '光秀', '#3c4c7c'], [100, 140, '長宗我部', '#8c5c1c']] }); const k = sg(t, at(S, 'L4', 3), at(S, 'L4', 4)); if (k > 0) PL(c, [146, 112, lerp(146, 100, k), lerp(112, 140, k)], '#f4ecd8', 2); cap(c, '四国との、取り次ぎ', 46); return { z: 1.04, fx: 130, fy: 120 }; }
      bgF(c, '#2c2018'); scroll(c, 100, 28, ['四国の儀は', '元親', '手柄次第に', '切取候へ']); R(c, 64, 124, 12, 12, '#c82c1c'); plate(c, 170, 70, '信長の朱印状', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L4', 5), S.dur), fx: 160, fy: 80 };
    }
    if (b === 'L5') {
      if (!after(S, t, 'L5', 6)) { bgF(c, '#2c2018'); scroll(c, 100, 28, ['土佐一国と', '南阿波二郡の', 'ほかは', '返上せよ'], { paper: '#f0e4c4' }); R(c, 64, 124, 12, 12, '#c82c1c'); plate(c, 160, 70, '天正10年の正月', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 80 }; }
      if (!after(S, t, 'L5', 9)) { hall(c, t, {}); robe(c, MITSU, 150, 158, { pose: 'kneel', f: -1 }); R(c, 166, 140, 30, 8, '#5c3c24'); R(c, 170, 136, 20, 5, '#ece0c4'); cap(c, '最後の説得', 46); return { z: 1.05, fx: 160, fy: 130 }; }
      mapJP(c, t, { marks: [[146, 112, '', '#3c3c3c'], [100, 140, '四国征伐', '#c81818']] }); const k = sg(t, at(S, 'L5', 9), at(S, 'L5', 11)); PL(c, [146, 112, lerp(146, 104, k), lerp(112, 136, k)], '#c81818', 3); return { z: 1.05, fx: 120, fy: 124 };
    }
    if (!after(S, t, 'L5x', 5)) { dateCard(c, t, '6月3日', after(S, t, 'L5x', 3) ? '本能寺の変の、翌日' : '四国へ渡る日'); return { z: 1.03, fx: 160, fy: 88 }; }
    MC(c, t, { grim: true, eyes: 'narrow' }); return { z: 1.02 + 0.05 * sg(t, at(S, 'L5x', 5), S.dur), fx: 160, fy: 96 };
  }
};

/* ---- HC: May — Ieyasu at Azuchi; Hideyoshi's letter; the order; back to Sakamoto; Kameyama; Atago, lots drawn twice, three times ---- */
const HC_ = {
  name: '五月', ch: '安土から亀山へ', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7', 'L8']);
    if (b === 'L6') { hall(c, t, { day: true, lamp: false }); robe(c, IEYASU, 200, 160, { pose: 'sit', flip: true }); const k = sg(t, at(S, 'L6', 0), at(S, 'L6', 3)); robe(c, MITSU, lerp(90, 130, k), 160, { pose: 'kneel' }); for (let i = 0; i < 3; i++) { R(c, 150 + i * 14, 150, 12, 4, '#8c2c1c'); E(c, 156 + i * 14, 148, 4, 2, '#e8d8a8'); } cap(c, after(S, t, 'L6', 5) ? '京や堺の、珍しい品' : '徳川家康の、もてなし役', 46); return { z: 1.04, fx: 170, fy: 130 }; }
    if (b === 'L7') {
      if (!after(S, t, 'L7', 3)) { mapJP(c, t, { marks: [[146, 112, '安土', '#3c3c3c'], [106, 112, '備中高松城', '#c81818']] }); const k = fr(t * 0.4); E(c, lerp(106, 146, k), 112, 2, 2, '#f8e8b0'); cap(c, '羽柴秀吉から、援軍の願い', 46); return { z: 1.05, fx: 126, fy: 110 }; }
      if (!after(S, t, 'L7', 8)) { hall(c, t, { day: true, lamp: false }); robe(c, NOBU, 200, 160, { arm: after(S, t, 'L7', 6) ? 'point' : null, flip: true }); robe(c, MITSU, 120, 160, { pose: 'bow' }); cap(c, after(S, t, 'L7', 6) ? '光秀に、先陣を' : '自ら出陣して、毛利を討つ', 46); return { z: 1.04, fx: 160, fy: 120 }; }
      castle(c, t, { lake: true }); cap(c, '坂本城へ', 46); return { z: 1.02 + 0.04 * sg(t, at(S, 'L7', 8), S.dur), fx: 160, fy: 96 };
    }
    if (!after(S, t, 'L8', 3)) { castle(c, t, { hill: true, dusk: true }); cap(c, '丹波、亀山城', 46); return { z: 1.03, fx: 160, fy: 90 }; }
    if (!after(S, t, 'L8', 7)) { atago(c, t); robe(c, MITSU, lerp(120, 150, sg(t, at(S, 'L8', 3), at(S, 'L8', 6))), 160, { f: Math.floor(t * 3) % 4 }); cap(c, '愛宕山', 46); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#1c140c'); glow(c, 160, 100, 90, 60, '#f8d888', 0.2); R(c, 136, 70, 48, 70, '#8c5c2c'); R(c, 140, 74, 40, 62, '#a86c34'); R(c, 156, 62, 8, 10, '#5c3c1c');
    const n = after(S, t, 'L8', 11) ? 3 : after(S, t, 'L8', 10) ? 2 : 1, ph = fr(t * 0.7); L(c, 160, 62, 160, 62 - 20 * Math.min(1, ph * 2), '#e8dcc0', 2); E(c, 166, 58 - 20 * Math.min(1, ph * 2), 6, 4, '#e8c098');
    if (after(S, t, 'L8', 10)) plate(c, 220, 76, n === 3 ? '三度' : '二度', '#f8e8b0'); cap(c, 'おみくじ', 46); return { z: 1.04, fx: 160, fy: 90 };
  }
};

/* ---- HD: the linked-verse party at Atago; "ときは今　あめが下しる　五月かな"; the reading (and the doubt about it) ---- */
const HD = {
  name: '愛宕百韻', ch: '愛宕百韻', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'M1', 'L9x']);
    if (b === 'L9') { hall(c, t, { day: true, lamp: false }); robe(c, MITSU, 110, 164, { pose: 'kneel' }); robe(c, SOU, 170, 164, { pose: 'kneel', flip: true }); robe(c, SOU, 214, 164, { pose: 'kneel', flip: true }); R(c, 128, 150, 30, 8, '#5c3c24'); R(c, 132, 146, 22, 5, '#ece0c4'); cap(c, '5月28日、連歌の会', 46); return { z: 1.04, fx: 160, fy: 130 }; }
    if (b === 'M1') { bgF(c, '#2c2018'); scroll(c, 100, 28, ['ときは今', 'あめが下しる', '五月かな'], { h: 116 }); return { z: 1.02 + 0.04 * sg(t, at(S, 'M1', 0), S.dur), fx: 160, fy: 84 }; }
    bgF(c, '#2c2018');
    if (!after(S, t, 'L9x', 8)) {
      const a1 = after(S, t, 'L9x', 1), a2 = after(S, t, 'L9x', 4), a3 = after(S, t, 'L9x', 6);
      if (a1) { plate(c, 60, 50, 'とき', '#f8e8b0'); plate(c, 120, 50, '＝', '#f8e8b0'); plate(c, 160, 50, '土岐（明智の本姓）', '#f8c8a8'); }
      if (a2) { plate(c, 60, 86, 'あめが下しる', '#f8e8b0'); plate(c, 170, 86, '＝　天下を治める', '#f8c8a8'); }
      if (a3) stamp(c, t, at(S, 'L9x', 6), 160, 132, '天下を取る思い？', 150, '#8c2c1c');
      return { z: 1.02, fx: 160, fy: 90 };
    }
    scroll(c, 100, 28, ['ときは今', 'あめが下しる', '五月かな'], { h: 116, paper: '#d8ccb0' }); for (let i = 0; i < 3; i++) TX(c, '？', 200 + i * 20, 40 + Math.sin(t * 2 + i) * 4 + i * 18, '#f8e8b0', 16, null); plate(c, 160, 110, 'のちのこじつけ？', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 84 };
  }
};

/* ---- HE: 5/29 Nobunaga rides into Kyoto with only his pages; 6/1 the tea gathering, the drink with Nobutada; go, then sleep ---- */
const HE = {
  name: '本能寺の夜', ch: '信長、本能寺へ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L11x']);
    if (b === 'L10') { honnoji(c, t, { dawn: true, gateOpen: true }); const k = sg(t, at(S, 'L10', 0), at(S, 'L10', 5) + 3); for (let i = 0; i < 4; i++) robe(c, i === 1 ? NOBU : PAGE, lerp(-40, 130, k) - i * 22 + (i === 1 ? 30 : 0), 166, { f: Math.floor(t * 4 + i) % 4 }); cap(c, after(S, t, 'L10', 5) ? '京での定宿、本能寺' : '小姓衆だけを、率いて', 46); return { z: 1.03, fx: 140, fy: 120 }; }
    if (b === 'L11') { hall(c, t, {}); if (after(S, t, 'L11', 4)) { for (let i = 0; i < 2; i++) { E(c, 134 + i * 14, 146, 4, 3, '#e8e0d0'); R(c, 132 + i * 14, 136, 4, 10, '#e8e0d0'); R(c, 133 + i * 14, 134, 2, 3, '#8c2c1c'); } R(c, 124, 152, 40, 3, '#8c2c1c'); E(c, 160, 156, 4, 2, '#c8a048'); } else teaSet(c, 140, 150, t); robe(c, NOBU, 110, 164, { pose: 'kneel' }); robe(c, KUGE, 200, 164, { pose: 'kneel', flip: true }); robe(c, KUGE2, 236, 164, { pose: 'kneel', flip: true }); if (after(S, t, 'L11', 4)) robe(c, TADA, 70, 164, { pose: 'kneel' }); if (after(S, t, 'L11', 4)) cap(c, '信忠と、久しぶりの酒', 46); else cap(c, '6月1日、本能寺の茶会', 46); return { z: 1.04, fx: 160, fy: 130 }; }
    const late = after(S, t, 'L11x', 3); hall(c, t, { lamp: !late }); if (late) dim(c, 0.35 * sg(t, at(S, 'L11x', 3), S.dur)); goBoard(c, 170, 150, t); robe(c, SOU, 136, 164, { pose: 'kneel' }); robe(c, SOU, 204, 164, { pose: 'kneel', flip: true }); robe(c, NOBU, 92, 164, { pose: 'sit' });
    if (!late) cap(c, '囲碁の対局', 46); return { z: 1.04, fx: 150, fy: 130 };
  }
};

/* ---- HF: 6/1 Kameyama — 13,000 march out; the five chief retainers told; east over Oinosaka ---- */
const HF = {
  name: '亀山を出る', ch: '亀山から', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14']);
    if (b === 'L12') { VG(c, 0, 0, W, 130, ['#2c3450', '#8c6c7c', '#e8a87c']); PF(c, [0, 130, 100, 74, 200, 96, 320, 70, 320, 130], '#2c3c2c'); R(c, 0, 126, W, 64, '#3c3c2c'); column(c, t, { y: 160, n: 10, s: 0.8 }); if (after(S, t, 'L12', 4)) cap(c, '信長様が、陣容を見たい', 46); else cap(c, '1万3千の兵', 46); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L13') { VG(c, 0, 0, W, 130, ['#0c1020', '#1c2440', '#3c3c5c']); R(c, 0, 126, W, 64, '#1c1c18'); torch(c, 160, 118, t, 1); glow(c, 160, 130, 80, 40, '#f8a040', 0.2); robe(c, MITSU_A, 160, 150, { pose: 'sit' }); for (let i = 0; i < 5; i++) robe(c, SAMU, [70, 104, 216, 250, 284][i], 166, { pose: 'kneel', flip: i > 1 }); cap(c, after(S, t, 'L13', 4) ? 'ここで初めて、謀反を' : '重臣5人', 46); return { z: 1.03 + 0.05 * sg(t, at(S, 'L13', 0), S.dur), fx: 160, fy: 130 }; }
    routeMap(c, t, after(S, t, 'L14', 2) ? 0.5 * sg(t, at(S, 'L14', 2), at(S, 'L14', 6)) : 0, { south: true }); return { z: 1.03, fx: 160, fy: 96 };
  }
};

/* ---- HG (after the midpoint pause): 6/2 before dawn at the Katsura — the horse-shoes cut, the fuses lit; "we thought it was Ieyasu"; daybreak ---- */
const HG = {
  name: '桂川', ch: '桂川', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'H1', 'L16x', 'L17']);
    if (b === 'L15') { katsura(c, t); column(c, t, { y: 160, n: 10, s: 0.8, v: 8, fuse: after(S, t, 'L15', 5) }); if (after(S, t, 'L15', 5)) cap(c, '火縄に、火を', 46, '#f8c8a8'); else if (after(S, t, 'L15', 2)) cap(c, '馬の沓を、切り捨て', 46); else cap(c, '6月2日、桂川', 46); return { z: 1.03 + 0.04 * sg(t, at(S, 'L15', 0), at(S, 'L16', 0)), fx: 160, fy: 120 }; }
    if (b === 'L16') { katsura(c, t); column(c, t, { y: 172, n: 6, s: 1.1, v: 6, fuse: true }); cap(c, '誰を討つのか', 46); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'H1') { HC(c, t); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L16x') { if (!after(S, t, 'L16x', 3)) { bgF(c, '#0c1018'); robe(c, IEYASU, 160, 150, { s: 1.6 }); c.save(); c.globalAlpha = 0.55; R(c, 0, 0, W, H, '#0c1018'); c.restore(); cap(c, '徳川家康を、討つ？', 46); return { z: 1.03, fx: 160, fy: 100 }; } bgF(c, '#2c2018'); scroll(c, 100, 28, ['敵は', '本能寺に', 'あり'], { h: 116 }); if (after(S, t, 'L16x', 7)) stamp(c, t, at(S, 'L16x', 7) - 0.1, 210, 90, '俗説', 70, '#c81818'); return { z: 1.03, fx: 160, fy: 84 }; }
    katsura(c, t, { dawn: true }); column(c, t, { y: 160, n: 10, s: 0.8, v: 16 }); if (after(S, t, 'L17', 3)) { for (let i = 0; i < 7; i++) E(c, 196 + i * 16, 96 - (i % 2) * 5, 11, 12, '#0c160e'); for (let i = 0; i < 6; i++) L(c, 292 + i * 4, 100, 293 + i * 4, 72 + (i % 3) * 5, '#142414', 2); tag(c, 214, 70, '本能寺の森', '#f4ecd8', '#8c1c14'); } cap(c, after(S, t, 'L17', 3) ? '本能寺の森を、目印に' : '夜が、明けた', 46); return { z: 1.03, fx: 160, fy: 120 };
  }
};
HG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'H1', 0) - 0.4, at(S, 'H1', 0) + 1.6]; };

/* ---- HH: 4 a.m., the temple surrounded; inside, "a brawl?"; the war cry, gunfire; "こは謀反か" "明智が者" "是非に及ばず" ---- */
const HH = {
  name: '包囲', ch: '是非に及ばず', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'N3', 'L19x', 'R2', 'N4', 'L20']);
    if (b === 'L18') { honnoji(c, t, { troops: true, gateOpen: after(S, t, 'L18', 3) }); cap(c, after(S, t, 'L18', 3) ? '門は、開いたまま' : '午前4時ごろ、包囲', 46); return { z: 1.03 + 0.05 * sg(t, at(S, 'L18', 0), at(S, 'L19', 0)), fx: 160, fy: 110 }; }
    if (b === 'L19') { const g = after(S, t, 'L19', 7); hall(c, t, { lamp: true }); robe(c, NOBU, 150, 160, { pose: 'sit' }); robe(c, RAN, 210, 164, { pose: 'kneel', flip: true }); if (g) { for (let i = 0; i < 4; i++) if (Math.sin(t * 7 + i * 2.1) > 0.8) { c.save(); c.globalAlpha = 0.4; R(c, 8 + i * 78, 14, 46, 96, '#fff4b0'); c.restore(); } } cap(c, g ? '鬨の声、鉄砲の音' : '下々の者の、喧嘩か', 46, g ? '#f8c8c8' : '#f8e8b0'); const s = g ? shake(t, 1) : { x: 0, y: 0 }; return { z: 1.04, fx: 160 + s.x, fy: 120 + s.y }; }
    if (b === 'N3') { NC(c, t); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L19x') { hall(c, t, {}); robe(c, NOBU, 110, 160, {}); const k = sg(t, at(S, 'L19x', 0), at(S, 'L19x', 1)); robe(c, RAN, lerp(300, 180, k), 164, { pose: k >= 1 ? 'kneel' : 'stand', flip: true, f: k >= 1 ? -1 : Math.floor(t * 6) % 4 }); return { z: 1.04, fx: 150, fy: 120 }; }
    if (b === 'R2') { RC(c, t); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'N4') { NC(c, t, { grim: true, bg: ['#1c0804', '#5c1c0c'] }); return { z: 1.02 + 0.06 * sg(t, at(S, 'N4', 0), at(S, 'L20', 0)), fx: 160, fy: 96 }; }
    bgF(c, '#1c0c08'); glow(c, 160, 90, 100, 70, '#f86830', 0.18); scroll(c, 100, 28, ['是非に', '及ばず'], { h: 116 }); if (after(S, t, 'L20', 2)) { plate(c, 160, 100, '逃げられない', '#f8e8b0'); tag(c, 168, 126, '一般的な解釈'); } return { z: 1.02 + 0.04 * sg(t, at(S, 'L20', 0), S.dur), fx: 160, fy: 84 };
  }
};
HH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'N3', 0) - 0.5, at(S, 'L20', 0) + 0.4]; };

/* ---- HI: the pages fight and fall (told, not shown); bows snap, the spear, the elbow; "女はくるしからず"; the fire; the doors shut; the body never found ---- */
const HI = {
  name: '炎の中', ch: '炎の中', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L22x', 'N5', 'L23', 'L23x']);
    if (b === 'L21') { hall(c, t, { fire: 0.25 }); for (let i = 0; i < 3; i++) robe(c, PAGE, 180 + i * 34, 164, { arm: 'staff', flip: true, f: Math.floor(t * 3 + i) % 4 }); for (let i = 0; i < 3; i++) robe(c, SAMU, 40 + i * 34, 164, { arm: 'staff', f: Math.floor(t * 3 + i + 1) % 4 }); if (after(S, t, 'L21', 5)) { dim(c, 0.45 * sg(t, at(S, 'L21', 5), at(S, 'L21', 6))); cap(c, '24人が、ことごとく討ち死に', 46, '#f8c8c8'); } else cap(c, '小姓衆と、御番衆', 46); const s = shake(t, 0.6); return { z: 1.04, fx: 160 + s.x, fy: 120 + s.y }; }
    if (b === 'L22') {
      hall(c, t, { fire: 0.4 }); const spear = after(S, t, 'L22', 4), snap = after(S, t, 'L22', 2) && !spear;
      robe(c, NOBU, 150, 164, { arm: spear ? 'staff' : 'reach' });
      if (!spear) { ER(c, 168, 132, 6, 20, '#8c5c2c', -Math.PI / 2, Math.PI / 2); if (!snap || fr(t * 1.2) < 0.5) L(c, 168, 112, 168, 152, '#e8dcc0'); else { L(c, 168, 112, 166, 124, '#e8dcc0'); L(c, 168, 152, 171, 142, '#e8dcc0'); } }
      cap(c, spear ? (after(S, t, 'L22', 6) ? '肘に、傷を受けて' : '槍を取って') : snap ? 'どの弓も、弦が切れる' : '弓を取って', 46); return { z: 1.05, fx: 160, fy: 124 };
    }
    if (b === 'L22x') { hall(c, t, { fire: 0.5 }); robe(c, NOBU, 110, 164, { arm: 'point' }); const k = sg(t, at(S, 'L22x', 0), S.dur); for (let i = 0; i < 3; i++) robe(c, LADY, lerp(170, 330, k) + i * 26, 164, { f: Math.floor(t * 6 + i) % 4 }); return { z: 1.04, fx: 160, fy: 124 }; }
    if (b === 'N5') { NC(c, t, { fire: true, bg: ['#2c0c04', '#7c2c0c'] }); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L23') { const k = sg(t, at(S, 'L23', 0), at(S, 'L23', 3)); hall(c, t, { fire: 0.7 + 0.3 * k }); R(c, 112, 14, 96, 96, '#c8b898'); for (let j = 1; j < 4; j++) R(c, 112, 14 + j * 24, 96, 1, '#8c7c64'); R(c, 159, 14, 2, 96, '#8c7c64'); c.save(); c.globalAlpha = 0.45 + 0.3 * k + 0.08 * Math.sin(t * 9); R(c, 0, 14, W, 96, '#f88830'); c.restore(); embers(c, t, 30, 13, [0, 10, W, 140], ['#f8e070', '#f89830']); smoke(c, 60, 40, t, 3); smoke(c, 260, 40, t, 6); if (after(S, t, 'L23', 3)) { flashScreen(c, 0.15 * (1 + Math.sin(t * 9)), '#f86830'); embers(c, t, 40, 11, [0, 0, W, 160], ['#f8e070', '#f89830', '#c83c1c']); } cap(c, after(S, t, 'L23', 2) ? '内側から、戸を閉めて' : '御殿には、もう火が', 46); return { z: 1.04 + 0.05 * k, fx: 160, fy: 80 }; }
    VG(c, 0, 0, W, 120, ['#5c6070', '#8c8c90', '#b8b0a0']); R(c, 0, 110, W, 80, '#3c3830'); for (let i = 0; i < 9; i++) { R(c, 30 + i * 32, 70 + (i % 3) * 10, 5, 44 - (i % 3) * 10, '#1c1814'); smoke(c, 32 + i * 32, 74 + (i % 3) * 10, t, i); }
    for (let i = 0; i < 3; i++) robe(c, ASHI, 70 + i * 90 + Math.sin(t * 0.6 + i) * 8, 164, { f: Math.floor(t * 2 + i) % 4, flip: i === 1 }); cap(c, after(S, t, 'L23x', 3) ? '行方は、分からずじまい' : '遺体を、探す', 46); return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- HJ: Nobutada at Myōkaku-ji, stopped by Murai; into the Nijō Shinkoshō; the prince walks out; noon: 10,000 against 1,500; three sallies; shot from the Konoe roof; the fire ---- */
const HJ = {
  name: '二条御新造', ch: '二条御新造', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'MU1', 'L25', 'L26', 'L27', 'L27x']);
    if (b === 'L24') {
      if (!after(S, t, 'L24', 3)) { bgF(c, '#2c2418'); R(c, 40, 24, 240, 130, '#d8c8a0'); for (let i = 0; i < 6; i++) { L(c, 40, 44 + i * 20, 280, 44 + i * 20, '#c0b088'); L(c, 60 + i * 40, 24, 60 + i * 40, 154, '#c0b088'); } E(c, 130, 128, 5, 5, '#c81818'); tag(c, 140, 124, '本能寺', '#f4ecd8', '#8c1c14'); const k = sg(t, at(S, 'L24', 0), at(S, 'L24', 2)); PL(c, [130, 128, lerp(130, 190, k), lerp(128, 50, k)], '#3c4c7c', 2); if (k >= 1) { E(c, 190, 50, 5, 5, '#5c3c7c'); tag(c, 200, 46, '妙覚寺', '#f4ecd8', '#5c3c7c'); tag(c, 120, 80, '1.2キロ', '#2c2018', '#d8c8a0'); } return { z: 1.03, fx: 160, fy: 90 }; }
      hall(c, t, { day: true, lamp: false }); robe(c, TADA, 140, 160, { arm: 'point', f: Math.floor(t * 3) % 4 }); robe(c, MURAI, 200, 164, { pose: 'kneel', flip: true }); cap(c, after(S, t, 'L24', 5) ? '止めたのは、村井貞勝' : '父を助けに', 46); return { z: 1.04, fx: 170, fy: 124 };
    }
    if (b === 'MU1') { MuC(c, t); return { z: 1.02, fx: 160, fy: 96 }; }
    if (b === 'L25') { nijo(c, t, { gateOpen: true }); if (!after(S, t, 'L25', 3)) { robe(c, TADA, lerp(300, 110, sg(t, at(S, 'L25', 0), at(S, 'L25', 2))), 166, { f: Math.floor(t * 4) % 4, flip: true }); cap(c, '二条御新造へ', 46); } else { const k = sg(t, at(S, 'L25', 6), S.dur); robe(c, KUGE, lerp(110, -20, k), 166, { f: Math.floor(t * 3) % 4, flip: true }); robe(c, KUGE2, lerp(130, 0, k), 166, { f: Math.floor(t * 3 + 2) % 4, flip: true }); cap(c, '誠仁親王は、内裏へ', 46); } return { z: 1.03, fx: 130, fy: 120 }; }
    if (b === 'L26') { nijo(c, t, { noon: true, gateOpen: after(S, t, 'L26', 6) }); for (let i = 0; i < 7; i++) robe(c, i % 2 ? SAMU : ASHI, 20 + i * 22 + Math.sin(t * 2 + i) * 4, 176, { arm: 'staff', s: 0.8, f: Math.floor(t * 4 + i) % 4 }); if (after(S, t, 'L26', 6)) { const k = fr((t - at(S, 'L26', 6)) * 0.4); for (let i = 0; i < 3; i++) robe(c, PAGE, 110 + i * 16 - k * 40, 170, { arm: 'staff', s: 0.8, flip: true, f: Math.floor(t * 6 + i) % 4 }); } if (after(S, t, 'L26', 9)) plate(c, 220, 70, '三度', '#f8e8b0'); cap(c, after(S, t, 'L26', 2) ? '千から千五百' : '明智勢、1万', 46); return { z: 1.03, fx: 140, fy: 120 }; }
    if (b === 'L27') { const f = after(S, t, 'L27', 6) ? sg(t, at(S, 'L27', 6), S.dur) : 0; nijo(c, t, { noon: true, attack: true, fire: f }); cap(c, f > 0 ? '建物に、火' : '近衛前久の屋敷の屋根から', 46, f > 0 ? '#f8c8c8' : '#f8e8b0'); return { z: 1.03, fx: 200, fy: 90 }; }
    nijo(c, t, { noon: true, fire: 1 }); dim(c, 0.3 * sg(t, at(S, 'L27x', 0), S.dur), '#1c0c04'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L27x', 0), S.dur), fx: 110, fy: 80 };
  }
};

/* ---- HK: the collapse; "maybe he lives"; 6/13 Yamazaki, eleven days; Hideyoshi rises ---- */
const HK = {
  name: 'その後', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30', 'L30x']);
    if (b === 'L28') { mapJP(c, t, { marks: [[146, 112, '京', '#3c3c3c']] }); c.save(); c.globalAlpha = 0.3 + 0.2 * Math.sin(t * 2); for (let i = 0; i < 6; i++) L(c, 146, 112, 146 + Math.cos(i) * 60, 112 + Math.sin(i * 1.7) * 40, '#c81818'); c.restore(); cap(c, '織田政権が、崩れていく', 46); return { z: 1.04, fx: 150, fy: 110 }; }
    if (b === 'L29') { VG(c, 0, 0, W, 120, ['#3c4050', '#6c6c78', '#9c9488']); R(c, 0, 110, W, 80, '#3c3830'); for (let i = 0; i < 9; i++) { R(c, 30 + i * 32, 70 + (i % 3) * 10, 5, 44 - (i % 3) * 10, '#1c1814'); smoke(c, 32 + i * 32, 74 + (i % 3) * 10, t, i); } robe(c, MITSU_A, 160, 160, { s: 1.1 }); if (after(S, t, 'L29', 2)) cap(c, '信長は、まだ生きている？', 46, '#f8c8c8'); else cap(c, '首は、見つからない', 46); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L30') { if (!after(S, t, 'L30', 4)) { dateCard(c, t, '6月13日', '山崎の戦い'); return { z: 1.03, fx: 160, fy: 88 }; } VG(c, 0, 0, W, 120, ['#7c8ca0', '#a8b0b8', '#c8c4b8']); R(c, 0, 118, W, 72, '#5c5c3c'); for (let i = 0; i < 5; i++) nobori(c, 30 + i * 22, 100 + (i % 2) * 6, t, i); for (let i = 0; i < 6; i++) { const x = 200 + i * 20; L(c, x, 100, x, 144, '#3c2c1c'); PF(c, [x + 1, 102, x + 12, 102, x + 12, 130, x + 1, 130], '#c8a030'); } cap(c, '11日後', 46); return { z: 1.03, fx: 160, fy: 110 }; }
    mapJP(c, t, { marks: [[146, 112, '豊臣政権へ', '#a8801c']] }); return { z: 1.03 + 0.04 * sg(t, at(S, 'L30x', 0), S.dur), fx: 160, fy: 110 };
  }
};

/* ---- HL: "why?" — (the pause) — "we don't know": no source; the theories; no proof for a mastermind; "no other plot in Japanese history has so many theories" ---- */
const HL = {
  name: '謎', ch: '光秀は、なぜ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33', 'L33x']);
    if (b === 'L31') { MC(c, t, { eyes: 'narrow', bg: ['#04060c', '#1c2438'] }); return { z: 1.02 + 0.06 * sg(t, at(S, 'L31', 0), S.dur), fx: 160, fy: 96 }; }
    if (b === 'L32') { bgF(c, '#1c140c'); scroll(c, 100, 28, ['', '', ''], { h: 116, paper: '#e8dcc0' }); if (after(S, t, 'L32', 2)) plate(c, 156, 100, '史料は、ない', '#f8e8b0'); else stamp(c, t, at(S, 'L32', 0), 200, 70, '分かっていない', 120, '#5c5c64'); return { z: 1.03, fx: 160, fy: 84 }; }
    bgF(c, '#1c140c'); const labels = ['野望説', '怨恨説', '四国説', '黒幕説'];
    labels.forEach((lb, i) => { const t0 = b === 'L33' ? at(S, 'L33', [0, 1, 2, 3][i] * 2 + 1) : 0; if (b === 'L33x' || t > t0 - 0.3) { plate(c, 52 + (i % 2) * 120, 52 + Math.floor(i / 2) * 44, lb, i === 3 && b === 'L33x' ? '#8c8c94' : '#f8e8b0'); } });
    if (b === 'L33x') { for (let i = 0; i < 10; i++) TX(c, '？', i % 2 ? 10 + hash(i * 7) * 22 : 288 + hash(i * 7) * 18, 150 - fr(t * 0.1 + hash(i)) * 100, '#a89870', 16, null); if (after(S, t, 'L33x', 2)) cap(c, '日本史上の陰謀で、ほかにない', 146 - 22, '#f8c8a8'); }
    return { z: 1.03, fx: 160, fy: 90 };
  }
};

/* ---- HM: ending — the dawn, the temple burning; the words ---- */
const HM = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    honnoji(c, t, { dawn: true, fire: 0.7 });
    if (after(S, t, 'L34', 2) && t < S.tEnd) cap(c, '是非に及ばず', 46, '#f8e8b0');
    return { z: 1.02 + 0.06 * sg(t, at(S, 'L34', 0), S.tEnd), fx: 160, fy: 96 };
  }
};

/* ---- short / TikTok ---- */
const SS1 = { name: '本能寺の変', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { honnoji(c, t, { troops: after(S, t, 'S1', 3) }); if (after(S, t, 'S1', 4)) for (let i = 0; i < 5; i++) if (Math.sin(t * 6 + i * 2.3) > 0.85) muzzleFlash(c, 30 + i * 62, 150, 1, 1); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
const SST = { name: '火縄', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { katsura(c, t); column(c, t, { y: 172, n: 6, s: 1.1, v: 6, fuse: true }); if (after(S, t, 'T2', 3)) cap(c, '徳川家康を、討つ？', 46); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 120 }; } };
const SS2 = { name: '物見', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { hall(c, t, { fire: 0.15 }); robe(c, NOBU, 120, 160, {}); robe(c, RAN, 190, 164, { pose: 'kneel', flip: true }); return { z: 1.04 + 0.05 * sg(t, 0, S.dur), fx: 150, fy: 120 }; } };
