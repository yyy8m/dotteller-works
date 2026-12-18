/* ================= 歴史 #003 桶狭間の戦い: scenes =================
   Maps carry the moves; the fighting is shown as banners, units on the map and silhouettes. No wounds, no bodies, no beheading shown. */
const NC = (c, t, o = {}) => closeUp(c, t, nobuFace({ blink: blinkOf(t, 5), grim: o.grim }), { bg: o.bg || ['#0c1018', '#24304c'], spk: 'nobunaga' });
const YC = (c, t, o = {}) => closeUp(c, t, yoshiFace({ blink: blinkOf(t, 6), grim: o.grim }), { bg: o.bg || ['#140c18', '#3c2448'] });
const MoC = (c, t, o = {}) => closeUp(c, t, motoFace({ blink: blinkOf(t, 4), grim: o.grim }), { bg: o.bg || ['#0c140c', '#2c3c24'], spk: 'motoyasu' });
const KC = (c, t) => closeUp(c, t, karouFace({ blink: blinkOf(t, 6) }), { bg: ['#14100a', '#3c3424'], spk: 'karou' });
const capR = (c, txt, y = 34, col = '#f8e8b0') => plate(c, 196, y, txt, col);
// a time card at the top right: big time + a small note under it
function yearFlash(c, t, t0, big, x, y, sub) { if (t < t0) return; const e = eOut(sg(t, t0, t0 + 0.35)); y = Math.max(y, 44); x = Math.min(x, 226); c.save(); c.globalAlpha = e; R(c, x, y, 86, sub ? 46 : 24, '#141008'); R(c, x + 2, y + 2, 82, sub ? 42 : 20, '#2c2418'); TX(c, big, x + 8, y + 4, '#f8e070', 16, null); if (sub) TX(c, sub, x + 8, y + 24, '#f4ecd8', 12, null); c.restore(); }
// a bar pair: Oda vs Imagawa troops
function forceBars(c, t, a, b, o = {}) { bgF(c, '#1c140c'); R(c, 40, 52, 240, 96, '#2c2418'); L(c, 60, 124, 270, 124, '#a89870', 1); [['織田', a, ODA], ['今川', b, IMA]].forEach(([n, v, col], i) => { const x = 96 + i * 100, h = Math.max(2, v / 25000 * 52); R(c, x, 124 - h, 44, h, col); R(c, x, 124 - h, 44, 2, '#f4ecd8'); tag(c, x + 10, 127, n, '#f4ecd8', '#2c2018'); const s = (o.lbl || [])[i]; if (s) { const sp = textSpr(s, 12, '#f8e8b0'); R(c, x + 22 - sp.width / 2 - 2, 124 - h - 16, sp.width + 4, 14, '#000'); TX(c, s, x + 22 - sp.width / 2, 124 - h - 15, '#f8e8b0', 12, null); } }); }
const ARW = { suruga: [[304, 88], [262, 80], [232, 76]], kutsu: [[232, 76], [214, 96], [204, 112]], moto: [[232, 76], [190, 104], [150, 132]], kiyosu: [[62, 46], [94, 88]], zen: [[94, 88], [130, 86], [150, 78]], naka: [[150, 78], [158, 100]], front: [[158, 100], [180, 108], [196, 112]], around: [[150, 78], [178, 70], [212, 84], [214, 104]], kyo: [[204, 112], [120, 60], [20, 40]] };

/* ---- OZ: the opening (連絡44 template): the result → the question → three promises ---- */
const OZ = {
  name: '桶狭間', ch: '桶狭間', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2']);
    if (b === 'O1') {
      if (!after(S, t, 'O1', 2)) { dateCard(c, t, '5月19日', '1560年　尾張・桶狭間', { era: '永禄3年' }); return { z: 1.03 + 0.03 * sg(t, 0, at(S, 'O1', 2)), fx: 160, fy: 88 }; }
      if (!after(S, t, 'O1', 4)) { owariMap(c, t, { hl: ['桶狭間山', '沓掛'], arrows: [[ARW.suruga, 1, IMA], [ARW.kutsu, sg(t, at(S, 'O1', 2), at(S, 'O1', 3) + 1)]] }); if (after(S, t, 'O1', 3)) capR(c, '2万5千ともいわれる大軍', 44, '#f8c8a8'); return { z: 1.03, fx: 200, fy: 96 }; }
      honjin(c, t, { rain: true }); if (after(S, t, 'O1', 4)) stamp(c, t, at(S, 'O1', 4) - 0.1, 200, 60, '今川義元、討たれる', 150, '#c81818');
      return { z: 1.03 + 0.03 * sg(t, at(S, 'O1', 4), lastSe(S)), fx: 160, fy: 96 };
    }
    if (!after(S, t, 'O2', 2)) { forceBars(c, t, 2500, 25000, { lbl: ['2千ほど', '2万5千'] }); plate(c, 60, 44, 'なぜ、小さな織田が？', '#f8c8a8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'O2', 0), at(S, 'O2', 2)), fx: 160, fy: 96 }; }
    bgF(c, '#1c140c'); glow(c, 160, 90, 120, 70, '#c8a030', 0.10);
    const items = [['一', '合戦に至るまで', 3], ['二', '豪雨の午後', 4], ['三', '「奇襲」の本当の姿', 6]];
    items.forEach(([n, tx, k], i) => { if (after(S, t, 'O2', k)) { const e = eOut(sg(t, at(S, 'O2', k) - 0.3, at(S, 'O2', k))), y = 46 + i * 32; c.save(); c.globalAlpha = e; R(c, 60, y - 4, 26, 24, '#8c1c14'); TX(c, n, 65, y, '#f4ecd8', 16, null); plate(c, 96, y, tx, i === 2 ? '#f8c8a8' : '#f8e8b0'); c.restore(); } });
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- OA: the two houses — Imagawa holds Suruga, Tōtōmi, Mikawa under its wing; the triple alliance ---- */
const OA = {
  name: '今川と織田', ch: '今川と織田', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1x']);
    if (b === 'L1') {
      if (!after(S, t, 'L1', 3)) { mapJP(c, t, { marks: [[200, 106, '駿河・遠江', IMA], [178, 114, '', '#8c5c3c']] }); tag(c, 150, 116, '三河', '#f4ecd8', '#8c5c3c'); cap(c, '今川義元', 44); return { z: 1.1 + 0.1 * sg(t, at(S, 'L1', 0), at(S, 'L1', 3)), fx: 180, fy: 104 }; }
      if (!after(S, t, 'L1', 4)) { YC(c, t); plate(c, 40, 44, '駿河の今川義元', '#e8c8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
      mapJP(c, t, { marks: [[196, 100, '今川', IMA], [158, 104, '織田', ODA]] }); arrowPath(c, [[176, 112], [162, 106]], sg(t, at(S, 'L1', 4), at(S, 'L1', 5)), '#f8e070', 2); cap(c, '長く国境を争う', 44, '#f8c8a8'); return { z: 1.16, fx: 178, fy: 104 };
    }
    const sh = ['今川']; if (after(S, t, 'L1x', 1)) sh.push('武田'); if (after(S, t, 'L1x', 2)) sh.push('北条');
    relChart(c, t, { 今川: [160, 120, yoshiFace({ blink: blinkOf(t, 6) }), '今川（駿河）', IMA], 武田: [80, 70, samFace({ id: 'tk', skin: '#e0b890', kimono: '#8c2c2c', under: '#e8e0d0', pate: true, brows: 'sharp', mous: true, beard: true, blink: blinkOf(t, 5) }), '武田（甲斐）', '#8c2c2c'], 北条: [240, 70, samFace({ id: 'hj', skin: '#e8c4a0', kimono: '#2c4c3c', under: '#e8e0d0', pate: true, brows: 'soft', mous: true, blink: blinkOf(t, 4) }), '北条（相模）', '#2c4c3c'] }, [['今川', '武田', '', '#c8a030'], ['今川', '北条', '', '#c8a030'], ['武田', '北条', '', '#c8a030']], { show: sh });
    if (after(S, t, 'L1x', 3)) plate(c, 104, 44, '甲相駿三国同盟', '#f8e070');
    if (after(S, t, 'L1x', 5)) { const k = sg(t, at(S, 'L1x', 5), at(S, 'L1x', 7)); arrowPath(c, [[160, 150], [100, 150], [44, 150]], k, IMA, 3); if (k > 0.5) tag(c, 40, 132, '西の三河・尾張へ', '#f4ecd8', IMA); }
    return { z: 1.02, fx: 160, fy: 96 };
  }
};
OA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'thud'); ev(at(S, 'L1', 3), 'toll'); ev(at(S, 'L1x', 1), 'stamp'); ev(at(S, 'L1x', 2), 'stamp'); ev(at(S, 'L1x', 3), 'clang'); ev(at(S, 'L1x', 5), 'whoosh'); };

/* ---- OB: Nobuhide dies (1551); the brothers quarrel; four castles fall to Imagawa; the threat to the bay ---- */
const OB = {
  name: '揺れる尾張', ch: '揺れる尾張', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3', 'L3x']);
    if (b === 'L2') {
      if (!after(S, t, 'L2', 4)) { dateCard(c, t, '1551年', '信長の父・信秀が病死', { era: '天文20年' }); return { z: 1.03, fx: 160, fy: 88 }; }
      hall(c, t, {}); robe(c, NOBU_Y, 110, 160, { s: 0.95, f: -1 }); robe(c, { id: 'nk', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#e8e0c8', sash: '#2c2c34', skin: '#f0c8a0', hair: '#1c1c24', hat: 'mage' }, 210, 160, { s: 0.95, flip: true });
      cap(c, '家督をめぐる争い', 44, '#f8c8a8'); if (after(S, t, 'L2', 6)) { plate(c, 60, 68, '信長', '#c8d8f8'); plate(c, 200, 68, '弟・信勝', '#c8d8f8'); }
      return { z: 1.03, fx: 160, fy: 110 };
    }
    const lost = after(S, t, 'L3', 1) ? (after(S, t, 'L3', 4) ? ['鳴海', '笠寺', '大高', '沓掛'] : ['鳴海', '笠寺']) : [];
    owariMap(c, t, { hl: ['清洲', '鳴海', '笠寺', '大高', '沓掛'], lost, cols: { 清洲: ODA }, night: false });
    if (b === 'L3') { if (after(S, t, 'L3', 1)) stamp(c, t, at(S, 'L3', 2), 220, 52, '寝返り', 80, IMA); return { z: 1.06, fx: 160, fy: 96 }; }
    if (after(S, t, 'L3x', 0)) { c.save(); c.globalAlpha = 0.25 + 0.1 * Math.sin(t * 4); L(c, 100, 40, 160, 150, IMA, 3); c.restore(); }
    if (after(S, t, 'L3x', 2)) capR(c, '尾張と知多を分ける', 44, '#f8e8b0');
    if (after(S, t, 'L3x', 4)) capR(c, '伊勢湾の港・津島', 68, '#c8e0f8');
    return { z: 1.04, fx: 140, fy: 100 };
  }
};
OB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L2', 0), 'toll'); ev(at(S, 'L2', 5), 'slam'); ev(at(S, 'L3', 2) - 0.05, 'stamp'); ev(at(S, 'L3', 4), 'thud'); ev(at(S, 'L3x', 0), 'sting'); };

/* ---- OC: the forts — Nobunaga rings Narumi and Ōdaka with five forts and cuts them off ---- */
const OC = {
  name: '五つの砦', ch: '五つの砦', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    if (b === 'L4' && !after(S, t, 'L4', 1)) { NC(c, t); cap(c, '織田信長', 44); return { z: 1.03, fx: 160, fy: 96 }; }
    const k = sg(t, at(S, 'L4', 1), at(S, 'L4', 6));
    owariMap(c, t, { hl: b === 'L5' ? ['鳴海', '大高'] : ['鳴海', '大高', '丹下', '善照寺', '中嶋', '丸根', '鷲津'], lost: ['鳴海', '笠寺', '大高', '沓掛'], cols: { 丹下: ODA, 善照寺: ODA, 中嶋: ODA, 丸根: ODA, 鷲津: ODA }, forts: k, cut: after(S, t, 'L4', 7) });
    if (b === 'L4') { if (after(S, t, 'L4', 7)) capR(c, '城どうしの連絡を断つ', 44, '#c8d8f8'); return { z: 1.04 + 0.04 * k, fx: 150, fy: 104 }; }
    for (const n of ['鳴海', '大高']) { const [x, y] = OW[n]; c.save(); c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5); E(c, x, y, 12, 12, IMA); c.restore(); }
    capR(c, '囲まれた二つの城', 44, '#f8c8a8'); return { z: 1.1, fx: 150, fy: 110 };
  }
};
OC.sfx = (S, ev0) => { const ev = EV(ev0); for (let i = 0; i < 5; i++) ev(at(S, 'L4', 1) + i * 0.9, 'stamp'); ev(at(S, 'L4', 7), 'clang'); ev(at(S, 'L5', 0), 'heart'); };

/* ---- OD: Yoshimoto marches (5/12 → 5/18 Kutsukake); Motoyasu brings rice into Ōdaka; "the later Ieyasu" ---- */
const OD = {
  name: '義元の出陣', ch: '義元の出陣', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L6x']);
    if (b === 'L6x') { MoC(c, t); plate(c, 40, 44, '松平元康（19歳）', '#d8e8c0'); if (after(S, t, 'L6x', 1)) plate(c, 40, 68, 'のちの徳川家康', '#f8e070'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (!after(S, t, 'L6', 2)) { castle(c, t, { name: '駿府' }); for (let i = 0; i < 6; i++) robe(c, ASHI_I, 20 + ((i * 50 + t * 22) % 330), 172, { s: 0.7, f: Math.floor(t * 6 + i) % 4, arm: 'staff' }); cap(c, '5月12日　駿府を出陣', 44); return { z: 1.03, fx: 160, fy: 100 }; }
    owariMap(c, t, { hl: ['沓掛', '大高'], lost: ['沓掛', '大高'], arrows: [[ARW.suruga, sg(t, at(S, 'L6', 2), at(S, 'L6', 3)), IMA], [ARW.moto, sg(t, at(S, 'L6', 5), lastSe(S)), '#3c7c3c']] });
    if (after(S, t, 'L6', 3)) capR(c, '18日　沓掛城へ', 44); if (after(S, t, 'L6', 5)) capR(c, '大高城へ兵糧', 68, '#d8e8c0');
    return { z: 1.06, fx: 200, fy: 100 };
  }
};
OD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L6', 0), 'toll'); for (let i = 0; i < 8; i++) ev(at(S, 'L6', 0) + 0.4 + i * 0.5, 'step'); ev(at(S, 'L6', 3), 'stamp'); ev(at(S, 'L6', 5), 'whoosh'); ev(at(S, 'L6x', 1), 'sparkle'); };

/* ---- OE: the council at Kiyosu — Nobunaga only chats; "the mirror of wisdom clouds"; the elders leave ---- */
const OE = {
  name: '清洲の軍議', ch: '清洲の軍議', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'K1', 'L8']);
    if (b === 'K1') { KC(c, t); return { z: 1.03, fx: 160, fy: 96 }; }
    hall(c, t, {}); robe(c, NOBU_Y, 160, 158, { pose: 'sit', s: 1 });
    const go = b === 'L8' ? sg(t, at(S, 'L8', 0), at(S, 'L8', 2)) : 0;
    [[70, 0], [110, 1], [220, 2], [260, 3]].forEach(([x, i]) => robe(c, KAROU, x + (x < 160 ? -go * 90 : go * 90), 160, { pose: go > 0 ? 'stand' : 'sit', s: 0.9, flip: x > 160, f: go > 0 ? Math.floor(t * 6 + i) % 4 : -1 }));
    cap(c, '前の夜　清洲城の軍議', 44);
    if (b === 'L7' && after(S, t, 'L7', 2)) { plate(c, 150, 68, '雑談ばかり', '#f8e8b0'); for (let i = 0; i < 3; i++) TX(c, '…', 168 + i * 10, 112 - fr(t * 0.6 + i / 3) * 14, '#f4ecd8', 12, null); }
    if (b === 'L8') plate(c, 40, 68, '重臣たちは、引き下がる', '#c8c8e0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
OE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L7', 0), 'creak'); ev(at(S, 'L7', 2), 'tick'); ev(at(S, 'K1', 0) - 0.2, 'toll'); ev(at(S, 'L8', 0), 'step'); ev(at(S, 'L8', 1), 'close'); };

/* ---- OF: 5/19 3 am the forts are attacked; Nobunaga dances Atsumori; leaves Kiyosu at 4 am with five pages ---- */
const OF = {
  name: '夜明けの出陣', ch: '夜明けの出陣', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L9') { owariMap(c, t, { night: true, hl: ['丸根', '鷲津', '大高'], lost: ['大高'], cols: { 丸根: ODA, 鷲津: ODA }, forts: 1, units: [[lerp(140, 166, sg(t, at(S, 'L9', 2), lastSe(S))), lerp(136, 128, sg(t, at(S, 'L9', 2), lastSe(S))), '#3c7c3c']] }); yearFlash(c, t, at(S, 'L9', 0), '3:00', 216, 10, '5月19日'); if (after(S, t, 'L9', 2)) plate(c, 40, 44, '丸根・鷲津へ攻撃', '#f8c8a8'); return { z: 1.08, fx: 150, fy: 110 }; }
    if (b === 'L10') { hall(c, t, {}); const sw = Math.sin(t * 2.2); robe(c, NOBU_Y, 160 + sw * 12, 162, { s: 1.15, arm: Math.floor(t * 1.1) % 2 ? 'up' : 'reach', flip: sw < 0 }); R(c, 160 + sw * 12 + (sw < 0 ? -16 : 12), 104 + Math.cos(t * 2.2) * 4, 8, 5, '#e8c848'); plate(c, 40, 44, '幸若舞「敦盛」', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    castle(c, t, { dusk: true, name: '清洲城' }); yearFlash(c, t, at(S, 'L11', 0), '4:00', 216, 10, '清洲を出る');
    const k = sg(t, at(S, 'L11', 0), lastSe(S)); for (let i = 0; i < 6; i++) rider(c, i === 0 ? NOBU_A : PAGE_O, lerp(60, 300, k) - i * 26, 176 + (i % 2) * 6, t, { s: 0.8, ph: i });
    if (after(S, t, 'L11', 2)) plate(c, 40, 44, '小姓衆 わずか5騎', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
OF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L9', 0), 'toll'); ev(at(S, 'L9', 2), 'gun'); ev(at(S, 'L9', 3), 'gun'); ev(at(S, 'L10', 0), 'excl'); ev(at(S, 'L10', 2), 'shine'); ev(at(S, 'L11', 0), 'whoosh'); for (let i = 0; i < 10; i++) ev(at(S, 'L11', 0) + 0.3 + i * 0.32, 'step'); };

/* ---- OG: Atsuta 8 am — black smoke over the forts; Marune and Washizu fall ---- */
const OG = {
  name: '黒い煙', ch: '黒い煙', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13']);
    if (b === 'L12') { atsuta(c, t, { smoke: after(S, t, 'L12', 2) }); rider(c, NOBU_A, 150, 172, t * 0.2, { s: 0.9 }); yearFlash(c, t, at(S, 'L12', 0), '8:00', 216, 10, '熱田神宮'); if (after(S, t, 'L12', 2)) plate(c, 40, 44, '砦の方角に、黒い煙', '#c8c8e0'); return { z: 1.03 + 0.04 * sg(t, at(S, 'L12', 0), lastSe(S)), fx: 220, fy: 100 }; }
    owariMap(c, t, { hl: ['丸根', '鷲津'], lost: ['丸根', '鷲津', '大高'], forts: 1, fallen: ['丸根', '鷲津'], smoke: ['丸根', '鷲津'] });
    if (after(S, t, 'L13', 0)) plate(c, 40, 44, '丸根砦　佐久間盛重、討死', '#f8c8a8'); if (after(S, t, 'L13', 2)) plate(c, 40, 68, '鷲津砦　飯尾定宗・織田秀敏、討死', '#f8c8a8');
    return { z: 1.1, fx: 160, fy: 112 };
  }
};
OG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L12', 0), 'wind', 3); ev(at(S, 'L12', 2), 'sting'); ev(at(S, 'L13', 0), 'toll'); ev(at(S, 'L13', 2), 'toll'); };

/* ---- OH: Zenshōji 10 am, 2,000–3,000 men; Imagawa 25,000 — but (midpoint turn) the guard around Yoshimoto was not so large ---- */
const OH = {
  name: '兵の数', ch: '兵の数', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L14x']);
    if (b === 'L14' && !after(S, t, 'L14', 3)) { owariMap(c, t, { hl: ['善照寺'], cols: { 善照寺: ODA }, forts: 1, fallen: ['丸根', '鷲津'], arrows: [[ARW.kiyosu, 1, ODA], [ARW.zen, sg(t, at(S, 'L14', 0), at(S, 'L14', 2)), ODA]] }); yearFlash(c, t, at(S, 'L14', 0), '10:00', 216, 10, '善照寺砦'); return { z: 1.06, fx: 130, fy: 96 }; }
    if (b === 'L14') { const u = eOut(sg(t, at(S, 'L14', 3), at(S, 'L14', 3) + 1.2)); forceBars(c, t, 2500 * u, 25000 * u, { lbl: [u > 0.9 ? '2千〜3千' : '', u > 0.9 && after(S, t, 'L14', 4) ? '2万5千' : ''] }); return { z: 1.03, fx: 160, fy: 96 }; }
    const k = sg(t, at(S, 'L14x', 4), at(S, 'L14x', 6));
    forceBars(c, t, 2500, lerp(25000, 5000, k), { lbl: ['2千〜3千', k > 0.9 ? '義元のまわり' : '2万5千'] });
    if (after(S, t, 'L14x', 1)) { const n = Math.min(6, Math.floor((t - at(S, 'L14x', 1)) * 3)); for (let i = 0; i < n; i++) { R(c, 222 + (i % 3) * 12, 60 + Math.floor(i / 3) * 12, 9, 7, '#8c6c3c'); } tag(c, 206, 86, '荷物を運ぶ兵', '#f4ecd8', '#5c4428'); }
    if (after(S, t, 'L14x', 7)) stamp(c, t, at(S, 'L14x', 7), 160, 64, '大きな差はなかった？', 150, '#8c5c1c');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
OH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 0), 'toll'); ev(at(S, 'L14', 3), 'thump'); ev(at(S, 'L14', 4), 'thud'); ev(at(S, 'L14x', 0), 'tick'); ev(at(S, 'L14x', 4), 'whoosh'); ev(at(S, 'L14x', 7) - 0.05, 'stamp'); };

/* ---- OI: noon — Sassa and Senshū fall; Yoshimoto rejoices, has songs sung, rests on Okehazama-yama; Nobunaga at Nakajima: "they are tired" ---- */
const OI = {
  name: '正午', ch: '正午の桶狭間山', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17', 'N1']);
    if (b === 'N1') { NC(c, t, { grim: true }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L15') { const k = sg(t, at(S, 'L15', 2), at(S, 'L15', 4)), gone = sg(t, at(S, 'L15', 5), lastSe(S)); owariMap(c, t, { hl: ['中嶋', '桶狭間山'], cols: { 中嶋: ODA }, forts: 1, fallen: ['丸根', '鷲津'], units: [[lerp(160, 182, k), lerp(102, 122, k), ODA, 1 - gone], [190, 128, IMA], [222, 128, IMA]] }); yearFlash(c, t, at(S, 'L15', 0), '12:00', 216, 10, '正午ごろ'); if (after(S, t, 'L15', 2)) plate(c, 40, 44, '佐々政次・千秋四郎ら', '#c8d8f8'); if (after(S, t, 'L15', 5)) plate(c, 40, 68, '反撃され、討死', '#f8c8a8'); return { z: 1.1, fx: 180, fy: 108 }; }
    if (b === 'L16') { honjin(c, t, {}); robe(c, YOSHI, 160, 152, { pose: 'sit', s: 1.1 }); if (after(S, t, 'L16', 1)) for (let i = 0; i < 4; i++) TX(c, '♪', 186 + i * 16, 96 - fr(t * 0.5 + i / 4) * 30, '#f8e8b0', 12, null); plate(c, 40, 44, '大いに喜び、謡をうたわせる', '#f8e8b0'); if (after(S, t, 'L16', 4)) plate(c, 40, 68, '桶狭間山で休む', '#e8c8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    owariMap(c, t, { hl: ['中嶋', '善照寺'], cols: { 中嶋: ODA, 善照寺: ODA }, forts: 1, fallen: ['丸根', '鷲津'], arrows: [[ARW.naka, sg(t, at(S, 'L17', 0), at(S, 'L17', 1)), ODA]] }); plate(c, 40, 44, '中嶋砦へ', '#c8d8f8'); if (after(S, t, 'L17', 2)) plate(c, 40, 68, '止める家老たち', '#f8e8b0');
    return { z: 1.1, fx: 160, fy: 100 };
  }
};
OI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L15', 0), 'toll'); ev(at(S, 'L15', 2), 'whoosh'); ev(at(S, 'L15', 4), 'clang'); ev(at(S, 'L15', 5), 'thud'); ev(at(S, 'L16', 1), 'sparkle'); ev(at(S, 'L17', 0), 'step'); ev(at(S, 'N1', 0) - 0.2, 'heart'); };

/* ---- OJ: 1 pm the storm (hail?); after it the Oda advance, the Imagawa front collapses; Yoshimoto abandons the palanquin; five attacks; he falls (no wound, no body shown) ---- */
const OJ = {
  name: '豪雨の午後', ch: '豪雨の午後', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20', 'L21', 'L22']);
    if (b === 'L18') { honjin(c, t, { rain: true }); yearFlash(c, t, at(S, 'L18', 0), '13:00', 216, 10, '豪雨'); if (after(S, t, 'L18', 3)) plate(c, 40, 44, '「石水混じり」', '#e8eef4'); if (after(S, t, 'L18', 5)) plate(c, 40, 68, '雹だった？', '#c8d8f8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L18', 0), lastSe(S)), fx: 160, fy: 100 }; }
    if (b === 'L19') { const k = sg(t, at(S, 'L19', 1), at(S, 'L19', 3)), col = sg(t, at(S, 'L19', 3), at(S, 'L19', 5)); owariMap(c, t, { hl: ['中嶋', '桶狭間山'], cols: { 中嶋: ODA }, forts: 1, fallen: ['丸根', '鷲津'], arrows: [[ARW.front, k, ODA]], units: [[lerp(188, 214, col), lerp(126, 136, col), IMA, 1 - col * 0.6], [222, 128, IMA]] }); if (after(S, t, 'L19', 3)) plate(c, 40, 44, '今川の前衛、崩れ去る', '#f8c8a8'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L20') { honjin(c, t, { empty: true }); const k = sg(t, at(S, 'L20', 1), lastSe(S)); for (let i = 0; i < 5; i++) rider(c, YOSHI_A, lerp(150, -60, k) + i * 26, 172 + (i % 2) * 5, t, { s: 0.75, flip: true, ph: i }); plate(c, 40, 44, '輿を捨てる', '#f8e8b0'); if (after(S, t, 'L20', 1)) plate(c, 40, 68, '旗本300騎に守られ、退く', '#e8c8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L21') { bgF(c, '#1c140c'); const n = Math.min(5, 1 + Math.floor((t - at(S, 'L21', 1)) / 1.1)), ring = 46 - n * 7; E(c, 160, 104, 52, 40, '#2c2418'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; if (i < 16 - n * 3) robe(c, ASHI_I, 160 + Math.cos(a) * ring * 1.2, 118 + Math.sin(a) * ring * 0.7, { s: 0.45 }); } robe(c, YOSHI_A, 160, 120, { s: 0.6 }); for (let i = 0; i < n; i++) { R(c, 56 + i * 44, 44, 34, 20, '#1c1c14'); R(c, 57 + i * 44, 45, 32, 18, ODA); TX(c, (i + 1) + '度', 63 + i * 44, 47, '#f4ecd8', 12, null); } if (after(S, t, 'L21', 4)) plate(c, 60, 116, '馬廻に、追いつかれる', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    honjin(c, t, { rain: false, empty: true }); dim(c, 0.35); c.save(); c.translate(176, 142); c.rotate(1.2); L(c, 0, 0, 0, -50, '#3c2c1c', 2); PF(c, [1, -48, 16, -48, 16, -20, 1, -20], IMA); E(c, 8, -40, 4, 4, '#f4ecd8'); E(c, 8, -40, 2, 2, IMA); c.restore(); PF(c, [106, 146, 110, 136, 122, 132, 134, 136, 138, 146], '#3c3424'); R(c, 104, 145, 36, 3, '#2c2418'); PF(c, [114, 134, 108, 122, 112, 122, 120, 132], '#d8b048'); PF(c, [130, 134, 136, 122, 132, 122, 124, 132], '#d8b048');
    if (after(S, t, 'L22', 2)) plate(c, 40, 44, '一番槍・服部一忠の膝を切る', '#f8e8b0'); if (after(S, t, 'L22', 4)) plate(c, 40, 68, '毛利新介に、組み伏せられる', '#f8c8a8'); if (after(S, t, 'L22', 6)) plate(c, 200, 116, '享年42', '#c8c8e0');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L22', 0), lastSe(S)), fx: 150, fy: 120 };
  }
};
OJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L18', 0), 'thunder'); ev(at(S, 'L18', 0) + 0.2, 'rain', 8); ev(at(S, 'L18', 3), 'thunder'); ev(at(S, 'L19', 1), 'whoosh'); for (let i = 0; i < 8; i++) ev(at(S, 'L19', 1) + i * 0.35, 'step'); ev(at(S, 'L19', 3), 'clang'); ev(at(S, 'L20', 0), 'thud'); for (let i = 0; i < 6; i++) ev(at(S, 'L20', 1) + i * 0.3, 'step'); for (let i = 0; i < 5; i++) ev(at(S, 'L21', 1) + i * 1.1, 'clang'); ev(at(S, 'L22', 2), 'clang'); ev(at(S, 'L22', 4), 'thud'); ev(at(S, 'L22', 6), 'toll'); };

/* ---- OK: the rout; the casualty list (and its doubt) ---- */
const OK = {
  name: '総崩れ', ch: '総崩れ', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L23x']);
    if (b === 'L23') { const k = sg(t, at(S, 'L23', 1), lastSe(S)); owariMap(c, t, { hl: ['桶狭間山'], forts: 1, fallen: ['丸根', '鷲津'], units: [[204 + k * 40, 112 - k * 20, IMA, 1 - k * 0.8], [220 + k * 50, 120 - k * 10, IMA, 1 - k * 0.8], [196, 108, ODA]] }); if (after(S, t, 'L23', 1)) plate(c, 40, 44, '今川軍、総崩れ', '#f8c8a8'); if (after(S, t, 'L23', 3)) stamp(c, t, at(S, 'L23', 3), 220, 60, '織田軍の勝利', 112, ODA); return { z: 1.08, fx: 200, fy: 104 }; }
    bgF(c, '#1c140c'); letter(c, 96, 40, ['桶狭間合戦', '討死者書上'], { h: 100 });
    if (after(S, t, 'L23x', 2)) plate(c, 160, 52, '今川方　2753人', '#e8c8f8'); if (after(S, t, 'L23x', 3)) plate(c, 160, 76, '織田方　990人余り', '#c8d8f8');
    if (after(S, t, 'L23x', 5)) stamp(c, t, at(S, 'L23x', 5), 210, 120, '偽りとみる説も', 120, '#5c5c64');
    return { z: 1.03, fx: 160, fy: 92 };
  }
};
OK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L23', 1), 'whoosh'); ev(at(S, 'L23', 3) - 0.05, 'stamp'); ev(at(S, 'L23x', 0), 'type'); ev(at(S, 'L23x', 2), 'tick'); ev(at(S, 'L23x', 3), 'tick'); ev(at(S, 'L23x', 5) - 0.05, 'stamp'); };

/* ---- OL: Motoyasu leaves Ōdaka; enters Okazaki ("a cast-off castle — I'll pick it up"); allies with Nobunaga; Uesugi and Takeda ---- */
const OL = {
  name: '元康の決断', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'M1', 'L26', 'L26x']);
    if (b === 'M1') { MoC(c, t); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L24') { castle(c, t, { dusk: true, hill: true }); dim(c, 0.4, '#0c1020'); const k = sg(t, at(S, 'L24', 3), lastSe(S)); for (let i = 0; i < 4; i++) robe(c, ASHI_K_ || MOTO_A, lerp(150, 330, k) + i * 20, 176, { s: 0.7, f: Math.floor(t * 6 + i) % 4 }); robe(c, MOTO_A, lerp(130, 310, k), 178, { s: 0.85, f: Math.floor(t * 6) % 4 }); plate(c, 40, 44, '大高城の松平元康', '#d8e8c0'); if (after(S, t, 'L24', 3)) plate(c, 40, 68, 'その夜のうちに、城を出る', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L25') { castle(c, t, { hill: true }); robe(c, MOTO_A, lerp(40, 140, sg(t, at(S, 'L25', 0), lastSe(S))), 176, { s: 0.9, f: Math.floor(t * 5) % 4 }); yearFlash(c, t, at(S, 'L25', 0), '5月23日', 216, 10, '岡崎城へ'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L26') { const sh = ['元康']; if (after(S, t, 'L26', 2)) sh.push('信長'); relChart(c, t, { 元康: [90, 110, motoFace({ blink: blinkOf(t, 4) }), '松平元康', '#3c7c3c'], 信長: [230, 110, nobuFace({ blink: blinkOf(t, 5) }), '織田信長', ODA] }, [['元康', '信長', '永禄5年　手を結ぶ', '#c8a030']], { show: sh }); if (after(S, t, 'L26', 4)) plate(c, 40, 44, '東の心配がなくなる', '#c8d8f8'); if (after(S, t, 'L26', 6)) plate(c, 150, 68, '美濃の斎藤氏へ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    mapJP(c, t, { marks: [[200, 112, '今川', IMA], [204, 70, '長尾（上杉）', '#3c5c8c'], [192, 94, '武田', '#8c2c2c']] }); if (after(S, t, 'L26x', 1)) plate(c, 40, 44, '長尾景虎、勢いづく', '#c8d8f8'); if (after(S, t, 'L26x', 4)) plate(c, 40, 68, '武田と今川の仲も悪く', '#f8c8a8');
    return { z: 1.14, fx: 190, fy: 90 };
  }
};
const ASHI_K_ = { id: 'mk', robe: '#3c4c3c', robe2: '#2c3c2c', trim: '#d8b048', sash: '#1c1c24', skin: '#d8b088', hair: '#1c1c24', hat: 'jingasa', armor: '#3c7c3c' };
OL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L24', 0), 'wind', 3); for (let i = 0; i < 6; i++) ev(at(S, 'L24', 3) + i * 0.4, 'step'); ev(at(S, 'L25', 0), 'door'); ev(at(S, 'M1', 0) - 0.2, 'shine'); ev(at(S, 'L26', 2), 'clang'); ev(at(S, 'L26x', 1), 'whoosh'); };

/* ---- OM: the truth — the famous detour-and-surprise story comes from Hoan's 信長記 (early Edo); 信長公記 says: head-on (pause before it) ---- */
const OM = {
  name: '奇襲の真相', ch: '「奇襲」の真相', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L30', 'L31']);
    if (b === 'L27') { const k = sg(t, at(S, 'L27', 1), at(S, 'L27', 4)); owariMap(c, t, { hl: ['善照寺', '桶狭間山'], cols: { 善照寺: ODA }, arrows: [[ARW.around, k, '#f8e070']], rain: after(S, t, 'L27', 3) }); if (after(S, t, 'L27', 5)) stamp(c, t, at(S, 'L27', 5), 220, 56, '奇襲？', 80, '#8c5c1c'); plate(c, 40, 44, 'よく知られた話', '#f8e8b0'); return { z: 1.1, fx: 180, fy: 96 }; }
    if (b === 'L28') { bgF(c, '#1c140c'); letter(c, 110, 36, ['信長記', '小瀬甫庵'], { h: 108 }); plate(c, 170, 52, '江戸時代の初め', '#f8e8b0'); if (after(S, t, 'L28', 4)) plate(c, 170, 76, '長く定説に', '#f8c8a8'); return { z: 1.03, fx: 140, fy: 90 }; }
    if (b === 'L29') { bgF(c, '#0c0a08'); letter(c, 160, 36, ['信長公記', '太田牛一'], { h: 108, paper: '#e8dcb8' }); if (after(S, t, 'L29', 1)) plate(c, 40, 52, '信長に仕えた', '#c8d8f8'); return { z: 1.03 + 0.08 * sg(t, at(S, 'L29', 0), at(S, 'L30', 0)), fx: 160, fy: 90 }; }
    if (b === 'L30') { const k = sg(t, at(S, 'L30', 1), at(S, 'L30', 3)); owariMap(c, t, { hl: ['中嶋', '桶狭間山'], cols: { 中嶋: ODA }, arrows: [[ARW.around, 1, 'rgba(248,224,112,0.35)'], [ARW.front, k, ODA]] }); if (after(S, t, 'L30', 2)) stamp(c, t, at(S, 'L30', 2), 230, 60, '正面から', 96, ODA); return { z: 1.12, fx: 180, fy: 104 }; }
    if (!after(S, t, 'L31', 4)) { NC(c, t); plate(c, 40, 44, '敵は、疲れた先鋒', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
    owariMap(c, t, { hl: ['桶狭間山'], arrows: [[ARW.front, 1, ODA]], units: [[204, 112, IMA]] }); stamp(c, t, at(S, 'L31', 6), 200, 60, '偶然、本陣へ？', 120, '#8c5c1c');
    return { z: 1.12, fx: 190, fy: 104 };
  }
};
OM.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L27', 1), 'whoosh'); ev(at(S, 'L27', 3), 'rain', 3); ev(at(S, 'L27', 5) - 0.05, 'stamp'); ev(at(S, 'L28', 0), 'type'); ev(at(S, 'L29', 0), 'drop'); ev(at(S, 'L30', 2) - 0.05, 'stamp'); ev(at(S, 'L30', 3), 'toll'); ev(at(S, 'L31', 6) - 0.05, 'stamp'); };
OM.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L29', 0) + 0.5, at(S, 'L30', 3)]; };

/* ---- ON: no clear record of carelessness; Mikawa monogatari; Yanada; why Yoshimoto marched ---- */
const ON = {
  name: '伝説と史料', ch: '伝説と史料', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L33x']);
    if (b === 'L32') { honjin(c, t, {}); robe(c, YOSHI_A, 160, 152, { s: 1.05, arm: 'point', flip: true }); plate(c, 40, 44, '油断していた？', '#f8e8b0'); if (after(S, t, 'L32', 3)) plate(c, 40, 68, '三河物語：北西の守りを固める', '#e8c8f8'); return { z: 1.03, fx: 160, fy: 108 }; }
    if (b === 'L33') { owariMap(c, t, { hl: ['沓掛'], cols: { 沓掛: ODA } }); plate(c, 40, 44, '簗田出羽守', '#f8e8b0'); if (after(S, t, 'L33', 3)) stamp(c, t, at(S, 'L33', 3), 220, 56, '史料にない', 96, '#5c5c64'); if (after(S, t, 'L33', 5)) plate(c, 40, 68, '確かなのは、沓掛を得たこと', '#c8d8f8'); return { z: 1.06, fx: 200, fy: 90 }; }
    const k = sg(t, at(S, 'L33x', 1), at(S, 'L33x', 3)), v = sg(t, at(S, 'L33x', 4), lastSe(S));
    owariMap(c, t, { hl: ['鳴海', '大高'], lost: ['鳴海', '大高'], arrows: [[ARW.kyo, k, '#8c8c84'], [ARW.kutsu, v, IMA]] }); if (after(S, t, 'L33x', 1)) plate(c, 40, 44, '京へのぼるため？', '#c8c8e0');
    if (after(S, t, 'L33x', 3)) { c.save(); c.globalAlpha = 0.8; L(c, 40, 40, 160, 80, '#c81818', 3); c.restore(); }
    if (after(S, t, 'L33x', 4)) plate(c, 150, 68, '国境の城を救う', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
ON.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L32', 3), 'type'); ev(at(S, 'L33', 3) - 0.05, 'stamp'); ev(at(S, 'L33', 5), 'sparkle'); ev(at(S, 'L33x', 1), 'whoosh'); ev(at(S, 'L33x', 3), 'slam'); ev(at(S, 'L33x', 4), 'whoosh'); };

/* ---- OP: ending — a rare death of a daimyō on the field; your view?; next: Sekigahara ---- */
const OP = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    honjin(c, t, { empty: true }); dim(c, 0.3, '#2c1c14'); fog(c, t, 0.5, 60, 150);
    if (after(S, t, 'L34', 2) && !after(S, t, 'L35', 0)) plate(c, 40, 44, '戦国大名の、まれな討死', '#f8e8b0');
    if (after(S, t, 'L35', 0) && !after(S, t, 'L35', 4)) { plate(c, 40, 44, '条件が重なった勝利？', '#c8c8e0'); if (after(S, t, 'L35', 1)) plate(c, 40, 68, '信長の読み？', '#f8c8a8'); }
    if (after(S, t, 'L35', 4) && t < S.tEnd + 2) { plate(c, 40, 44, '次回', '#c8d8f8'); plate(c, 40, 68, '関ヶ原の戦い', '#f8e8b0'); }
    return { z: 1.02 + 0.05 * sg(t, at(S, 'L34', 0), S.tEnd), fx: 160, fy: 100 };
  }
};
OP.sfx = (S, ev0) => { const ev = EV(ev0); ev(0.3, 'wind', 3); ev(at(S, 'L34', 2), 'toll'); ev(at(S, 'L35', 4), 'shine'); ev(S.tEnd, 'end'); };
OP.bgmTrack = (S, tr) => { tr.fin = 3; };
OP.ending = true;

/* ---- short / TikTok ---- */
const SS1 = { name: '桶狭間', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { honjin(c, t, { rain: true }); if (after(S, t, 'S1', 1)) stamp(c, t, at(S, 'S1', 1) - 0.1, 200, 56, '桶狭間の戦い', 112, '#c81818'); if (after(S, t, 'S1', 3)) plate(c, 40, 92, '今川義元、討たれる', '#f8c8a8'); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SST = { name: '兵の数', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { forceBars(c, t, 2500, 25000, { lbl: ['2千ほど', '2万5千'] }); plate(c, 40, 44, '討ったのは、信長', '#c8d8f8'); return { z: 1.04, fx: 160, fy: 96 }; } };
const SS2 = { name: '謎', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { owariMap(c, t, { hl: ['桶狭間山'], arrows: [[ARW.around, 1, 'rgba(248,224,112,0.5)']], bare: true }); if (after(S, t, 'S2', 1)) stamp(c, t, at(S, 'S2', 1), 220, 56, '奇襲？', 80, '#8c5c1c'); if (after(S, t, 'S2', 2)) { bgF(c, '#1c140c'); letter(c, 120, 36, ['信長公記', '太田牛一'], { h: 108, paper: '#e8dcb8' }); for (let i = 0; i < 6; i++) TX(c, '？', i % 2 ? 12 + hash(i * 7) * 20 : 288 + hash(i * 7) * 16, 140 - fr(t * 0.12 + hash(i)) * 90, '#a89870', 16, null); plate(c, 180, 92, '別の姿？', '#f8c8a8'); return { z: 1.02 + 0.04 * sg(t, 0, S.dur), fx: 150, fy: 90 }; } return { z: 1.35, fx: 200, fy: 100 }; } };
