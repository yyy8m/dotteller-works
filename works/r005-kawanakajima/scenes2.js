/* ================= 歴史 #005 川中島の戦い: scenes =================
   Maps carry the moves; the fighting is shown as banners, units on the map and silhouettes. No wounds, no bodies shown.
   The famous details of the 4th battle come from 甲陽軍鑑 and other later war tales: the plates say so where it matters. */
const SC = (c, t, o = {}) => closeUp(c, t, shinFace({ blink: blinkOf(t, 5), grim: o.grim }), { bg: o.bg || ['#180c0a', '#4c2418'] });
const KC = (c, t, o = {}) => closeUp(c, t, kenFace({ blink: blinkOf(t, 6), grim: o.grim, wrap: o.wrap }), { bg: o.bg || ['#0a0c18', '#24304c'] });
const KaC = (c, t) => closeUp(c, t, kansFace({ blink: blinkOf(t, 6) }), { bg: ['#14100a', '#3c3424'] });
const capR = (c, txt, y = 44, col = '#f8e8b0') => plate(c, 196, y, txt, col);
function yearFlash(c, t, t0, big, x, y, sub) { if (t < t0) return; const e = eOut(sg(t, t0, t0 + 0.35)); y = Math.max(y, 44); x = Math.min(x, 226); c.save(); c.globalAlpha = e; R(c, x, y, 86, sub ? 46 : 24, '#141008'); R(c, x + 2, y + 2, 82, sub ? 42 : 20, '#2c2418'); TX(c, big, x + 8, y + 4, '#f8e070', 16, null); if (sub) TX(c, sub, x + 8, y + 24, '#f4ecd8', 12, null); c.restore(); }
// troops as bars: [[name, value, col, label]]
function bars(c, t, rows, max, k = 1) { bgF(c, '#1c140c'); R(c, 40, 52, 240, 96, '#2c2418'); L(c, 60, 128, 270, 128, '#a89870', 1); const gap = 200 / rows.length; rows.forEach(([n, v, col, lb], i) => { const x = 70 + i * gap + (gap - 44) / 2, h = Math.max(2, v / max * 56 * eOut(Math.min(1, k * 1.4 - i * 0.2))); R(c, x, 128 - h, 44, h, col); R(c, x, 128 - h, 44, 2, '#f4ecd8'); tag(c, x + 22 - textSpr(n, 12, '#fff').width / 2, 131, n, '#f4ecd8', '#2c2018'); if (lb && h > 8) { const sp = textSpr(lb, 12, '#f8e8b0'); R(c, x + 22 - sp.width / 2 - 2, 128 - h - 16, sp.width + 4, 14, '#000'); TX(c, lb, x + 22 - sp.width / 2, 128 - h - 15, '#f8e8b0', 12, null); } }); }
// routes on the river map
const RT = {
  ues: [[150, 30], [150, 44], [176, 66], [170, 96], [150, 116], [140, 128]],        // Zenkōji → over the Sai → Saijō-san
  kofu: [[300, 150], [262, 136], [226, 124], [210, 120]],                           // from Kōfu (south-east) into Kaizu
  betsu: [[206, 118], [180, 136], [152, 138]],                                      // the detached force to the back of Saijō-san
  honT: [[206, 118], [196, 100], [174, 92], [156, 88]],                             // the main body to Hachimanbara
  down: [[140, 130], [118, 128], [106, 120], [114, 106], [134, 96]],                // Kenshin down by night, over at Amenomiya
  attack: [[134, 96], [146, 90]],
  betsu2: [[148, 136], [118, 126], [108, 116], [126, 100], [144, 92]],              // the detached force hurries to the plain
  back: [[150, 86], [170, 70], [190, 56], [160, 44]],                              // Uesugi back over the Sai to Zenkōji
};

/* ---- KZ: the opening (連絡44 template): the result → the question → three promises ---- */
const KZ = {
  name: '霧の朝', ch: '霧の朝', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2']);
    if (b === 'O1') {
      if (!after(S, t, 'O1', 2)) { dateCard(c, t, '9月10日', '1561年　信濃・川中島', { era: '永禄4年' }); return { z: 1.03 + 0.03 * sg(t, 0, at(S, 'O1', 2)), fx: 160, fy: 88 }; }
      const f = 1 - sg(t, at(S, 'O1', 3), at(S, 'O1', 4) + 0.6);
      plain(c, t, f); if (f < 0.9) armyLine(c, t, 150, UES, ASHI_U, { n: 9, mark: '毘', s: 0.7, x0: 14 }); if (f > 0) { c.save(); c.globalAlpha = f * 0.85; R(c, 0, 0, W, H, '#dcdedc'); c.restore(); fog(c, t, f, 60, 200); }
      if (!after(S, t, 'O1', 4)) { plate(c, 40, 44, '深い霧の八幡原', '#2c3c4c', '#e8ece8'); return { z: 1.04, fx: 160, fy: 110 }; }
      stamp(c, t, at(S, 'O1', 5) - 0.1, 200, 60, 'いるはずのない敵', 150, UES);
      return { z: 1.04 + 0.04 * sg(t, at(S, 'O1', 4), lastSe(S)), fx: 160, fy: 120 };
    }
    if (!after(S, t, 'O2', 3)) { kawaMap(c, t, { night: true, hl: ['妻女山', '八幡原'], cols: { 妻女山: UES }, arrows: [[RT.down, sg(t, at(S, 'O2', 0), at(S, 'O2', 2) + 0.8), '#c8d8f8']] }); plate(c, 40, 50, '夜のうちに、山を下りた', '#c8d8f8'); return { z: 1.06, fx: 140, fy: 110 }; }
    if (!after(S, t, 'O2', 5)) { SC(c, t, { grim: true }); plate(c, 40, 44, 'なぜ見破られた？', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 96 }; }
    nightView(c, t, { smoke: sg(t, at(S, 'O2', 5), at(S, 'O2', 7)) });
    if (after(S, t, 'O2', 6)) plate(c, 40, 44, '城から立ちのぼる煙', '#f8e8b0');
    return { z: 1.04 + 0.05 * sg(t, at(S, 'O2', 5), lastSe(S)), fx: 220, fy: 90 };
  }
};
KZ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'O1', 0), 'thud'); ev(at(S, 'O1', 2), 'wind', 3); ev(at(S, 'O1', 5) - 0.1, 'stamp'); ev(at(S, 'O1', 5) + 0.3, 'toll'); ev(at(S, 'O2', 0), 'whoosh'); ev(at(S, 'O2', 3), 'heart'); ev(at(S, 'O2', 5), 'sting'); };

/* ---- KA: the land — the triangle between the Chikuma and the Sai; a crossroads both sides wanted ---- */
const KA = {
  name: '川中島という土地', ch: '川中島という土地', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L1b']);
    if (b === 'L1') {
      if (!after(S, t, 'L1', 3)) { mapJP(c, t, { marks: [[190, 84, '川中島', '#5c1c14']] }); plate(c, 40, 56, '信濃の北（今の長野市）', '#f8e8b0'); return { z: 1.1 + 0.12 * sg(t, at(S, 'L1', 0), at(S, 'L1', 3)), fx: 190, fy: 86 }; }
      kawaMap(c, t, { tri: after(S, t, 'L1', 4), castle: false }); if (after(S, t, 'L1', 4)) plate(c, 104, 82, '川中島', '#5c1c14', '#f8e070');
      return { z: 1.03, fx: 150, fy: 92 };
    }
    mapJP(c, t, { marks: [[190, 84, '川中島', '#5c1c14']] });
    if (after(S, t, 'L1b', 2)) { arrowPath(c, [[186, 80], [192, 60]], sg(t, at(S, 'L1b', 2), at(S, 'L1b', 3) + 0.5), TKD, 3); if (!after(S, t, 'L1b', 6)) { tag(c, 198, 52, '越後へ', '#f4ecd8', TKD); tag(c, 128, 104, '武田（甲斐）', '#f4ecd8', TKD); } }
    if (after(S, t, 'L1b', 4)) { arrowPath(c, [[188, 90], [192, 108]], sg(t, at(S, 'L1b', 4), at(S, 'L1b', 5) + 0.3), UES, 3); arrowPath(c, [[192, 90], [214, 98]], sg(t, at(S, 'L1b', 5), at(S, 'L1b', 5) + 0.8), UES, 3); if (!after(S, t, 'L1b', 6)) { tag(c, 200, 110, '甲斐・上野へ', '#f4ecd8', UES); tag(c, 120, 56, '上杉（越後）', '#f4ecd8', UES); } }
    if (after(S, t, 'L1b', 6)) stamp(c, t, at(S, 'L1b', 6), 96, 124, 'ゆずれぬ土地', 112, '#8c1c14');
    return { z: 1.18, fx: 190, fy: 88 };
  }
};
KA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'thud'); ev(at(S, 'L1', 4), 'sparkle'); ev(at(S, 'L1b', 2), 'whoosh'); ev(at(S, 'L1b', 4), 'whoosh'); ev(at(S, 'L1b', 6), 'stamp'); };

/* ---- KB: two lords — Shingen pushes north, Murakami flees to Echigo; Kagetora answers (1553); five battles in twelve years ---- */
const KB = {
  name: '信玄と謙信', ch: '信玄と謙信', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3', 'L4']);
    if (b === 'L2') {
      if (!after(S, t, 'L2', 3)) { SC(c, t); plate(c, 40, 44, '甲斐の武田信玄', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 96 }; }
      mapJP(c, t, { marks: [[190, 84, '北信濃', '#5c5c64'], [196, 104, '甲斐', TKD], [198, 66, '越後', UES]] });
      arrowPath(c, [[196, 102], [190, 88]], 1, TKD, 3); arrowPath(c, [[188, 82], [196, 66]], sg(t, at(S, 'L2', 4), at(S, 'L2', 5) + 0.6), '#c8c8d0', 2);
      plate(c, 40, 56, '村上義清、越後へ', '#e8e8f0'); return { z: 1.2, fx: 192, fy: 86 };
    }
    if (b === 'L3') {
      if (!after(S, t, 'L3', 4)) { KC(c, t); plate(c, 40, 44, '越後の上杉謙信', '#c8d8f8'); if (after(S, t, 'L3', 2)) plate(c, 40, 68, '当時の名：長尾景虎', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
      dateCard(c, t, '1553年', '武田と上杉　初めての戦い', { era: '天文22年' }); return { z: 1.03 + 0.03 * sg(t, at(S, 'L3', 4), lastSe(S)), fx: 160, fy: 88 };
    }
    bgF(c, '#1c140c'); R(c, 40, 76, 240, 2, '#a89870');
    const ys = [['1553', '一'], ['1555', '二'], ['1557', '三'], ['1561', '四'], ['1564', '五']];
    ys.forEach(([y, n], i) => { const t0 = at(S, 'L4', 1) + i * 0.35; if (t < t0) return; const e = eOut(sg(t, t0, t0 + 0.3)), x = 64 + i * 48, big = i === 3 && after(S, t, 'L4', 4); c.save(); c.globalAlpha = e; R(c, x - 14, 64, 28, 26, big ? '#a8302c' : '#3c3024'); TX(c, n, x - 7, 68, '#f4ecd8', 16, null); tag(c, x - 13, 96, y, '#f4ecd8', '#2c2018'); c.restore(); });
    plate(c, 40, 44, '12年余りで、5回', '#f8e8b0');
    if (after(S, t, 'L4', 4)) { plate(c, 136, 118, 'ただ一度の大激戦', '#f8c8a8'); c.save(); c.globalAlpha = 0.4 + 0.3 * Math.sin(t * 5); R(c, 206, 60, 32, 34, '#f8e070'); c.restore(); }
    return { z: 1.03 + (after(S, t, 'L4', 4) ? 0.08 * sg(t, at(S, 'L4', 4), lastSe(S)) : 0), fx: 210, fy: 90 };
  }
};
KB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L2', 0), 'toll'); ev(at(S, 'L2', 4), 'whoosh'); ev(at(S, 'L3', 1), 'excl'); ev(at(S, 'L3', 4), 'stamp'); for (let i = 0; i < 5; i++) ev(at(S, 'L4', 1) + i * 0.35, 'tick'); ev(at(S, 'L4', 4), 'clang'); };

/* ---- KC0: a word first — the details come from 甲陽軍鑑 and other Edo-period tales ---- */
const KC0 = {
  name: '伝えられてきた話', ch: '伝えられてきた話', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    bgF(c, '#140e08'); glow(c, 120, 96, 90, 60, '#c8a030', 0.10);
    letter(c, 110, 40, ['甲陽軍鑑', '品第三十二'], { h: 108 });
    if (after(S, t, 'L5', 2)) plate(c, 178, 52, '江戸時代の軍記物語', '#f8e8b0');
    if (after(S, t, 'L5', 4)) plate(c, 178, 76, '確かな史料は少ない', '#c8c8e0');
    if (after(S, t, 'L5', 7)) stamp(c, t, at(S, 'L5', 7), 224, 116, '伝えられた話', 112, '#8c5c1c');
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L5', 0), lastSe(S)), fx: 140, fy: 90 };
  }
};
KC0.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L5', 0), 'drop'); ev(at(S, 'L5', 2), 'type'); ev(at(S, 'L5', 4), 'tick'); ev(at(S, 'L5', 7) - 0.05, 'stamp'); };

/* ---- KD: 1561 — Kenshin at Odawara, Shingen builds Kaizu castle at his back; Kenshin becomes Uesugi Masatora and marches in August ---- */
const KD = {
  name: '海津城', ch: '海津城', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7']);
    if (b === 'L6') {
      mapJP(c, t, { marks: [[218, 108, '小田原', '#5c5c64'], [190, 84, '海津城', TKD]] });
      arrowPath(c, [[212, 60], [246, 74], [240, 98], [224, 106]], sg(t, at(S, 'L6', 1), at(S, 'L6', 2)), UES, 3);
      if (after(S, t, 'L6', 2)) plate(c, 40, 54, '北条氏康の小田原城を囲む', '#c8d8f8');
      if (after(S, t, 'L6', 4)) { c.save(); c.globalAlpha = 0.4 + 0.25 * Math.sin(t * 5); E(c, 190, 84, 10, 8, TKD); c.restore(); plate(c, 40, 78, '背後に、武田の城', '#f8c8a8'); }
      return { z: 1.18, fx: 200, fy: 92 };
    }
    if (!after(S, t, 'L7', 4)) { KC(c, t); plate(c, 40, 44, '関東管領に', '#c8d8f8'); if (after(S, t, 'L7', 2)) plate(c, 40, 68, '名を、上杉政虎に', '#f8e070'); return { z: 1.03, fx: 160, fy: 96 }; }
    honjin(c, t, { side: 'ues' }); for (let i = 0; i < 7; i++) robe(c, ASHI_U, 20 + ((i * 50 + t * 22) % 330), 176, { s: 0.7, f: Math.floor(t * 6 + i) % 4, arm: 'staff' });
    yearFlash(c, t, at(S, 'L7', 5), '8月', 216, 44, '越後を発つ');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
KD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L6', 1), 'whoosh'); ev(at(S, 'L6', 4), 'heart'); ev(at(S, 'L7', 1), 'shine'); ev(at(S, 'L7', 3), 'stamp'); ev(at(S, 'L7', 5), 'toll'); for (let i = 0; i < 8; i++) ev(at(S, 'L7', 5) + 0.4 + i * 0.5, 'step'); };

/* ---- KE: Kenshin on Saijō-san (13,000; 5,000 left at Zenkōji); Shingen into Kaizu with 20,000; the stand-off; why Kenshin did not attack ---- */
const KE = {
  name: '妻女山', ch: '妻女山', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L9b']);
    const u0 = after(S, t, 'L8', 1) ? [[150, 44, UES, 1, '5000']] : [], k8 = sg(t, at(S, 'L8', 2), at(S, 'L8', 3) + 0.6);
    if (b === 'L8') {
      kawaMap(c, t, { hl: ['善光寺', '妻女山', ...(after(S, t, 'L8', 5) ? ['海津城'] : [])], cols: { 善光寺: UES, 妻女山: UES, 海津城: TKD }, units: [...u0, ...(k8 >= 1 ? [[140, 134, UES, 1, '1万3000']] : [])], arrows: [[RT.ues, k8, UES]] });
      if (after(S, t, 'L8', 5)) { c.save(); c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 4); L(c, 150, 132, 196, 120, '#f8e070', 1); c.restore(); }
      return { z: 1.05, fx: 160, fy: 104 };
    }
    const k9 = sg(t, at(S, 'L9', 1), at(S, 'L9', 3) + 0.5), base = [[150, 44, UES, 1], [140, 134, UES, 1, '1万3000'], ...(k9 >= 1 ? [[222, 116, TKD, 1, '2万']] : [])];
    if (b === 'L9') {
      kawaMap(c, t, { hl: ['妻女山', '海津城'], cols: { 妻女山: UES, 海津城: TKD }, units: base, arrows: [[RT.kofu, k9, TKD]] });
      yearFlash(c, t, at(S, 'L9', 2), '8月29日', 40, 44, '海津城に入る'); if (after(S, t, 'L9', 4)) plate(c, 150, 44, 'にらみ合い', '#f8e8b0');
      return { z: 1.06, fx: 180, fy: 110 };
    }
    if (!after(S, t, 'L9b', 3)) { kawaMap(c, t, { hl: ['妻女山', '海津城'], cols: { 妻女山: UES, 海津城: TKD }, units: [[140, 134, UES, 1]], arrows: [[[[148, 132], [192, 120]], sg(t, at(S, 'L9b', 1), at(S, 'L9b', 2) + 0.6), 'rgba(124,156,216,0.8)']] }); plate(c, 40, 52, '先に城を攻めれば？', '#c8d8f8'); return { z: 1.1, fx: 172, fy: 116 }; }
    if (!after(S, t, 'L9b', 5)) { KC(c, t); stamp(c, t, at(S, 'L9b', 4), 70, 112, '攻めない', 96, UES); return { z: 1.03, fx: 160, fy: 96 }; }
    kawaMap(c, t, { hl: ['海津城'], cols: { 海津城: TKD }, units: [[184, 122, UES, 1], [252, 132, TKD, 0.9]], arrows: [[[[262, 134], [204, 126]], sg(t, at(S, 'L9b', 6), at(S, 'L9b', 7)), TKD]] });
    plate(c, 40, 54, '城と本隊に挟まれる', '#f8c8a8'); if (after(S, t, 'L9b', 7)) plate(c, 40, 78, '（とも考えられる）', '#c8c8e0');
    return { z: 1.12, fx: 210, fy: 118 };
  }
};
KE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L8', 1), 'thud'); ev(at(S, 'L8', 2), 'whoosh'); ev(at(S, 'L8', 3), 'stamp'); ev(at(S, 'L9', 1), 'whoosh'); ev(at(S, 'L9', 3), 'stamp'); ev(at(S, 'L9', 4), 'heart'); ev(at(S, 'L9b', 4) - 0.05, 'stamp'); ev(at(S, 'L9b', 6), 'sting'); };

/* ---- KF: the council at Kaizu — the woodpecker plan of Yamamoto Kansuke and Baba Nobufusa ---- */
const KF = {
  name: '啄木鳥戦法', ch: '啄木鳥戦法', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13']);
    if (b === 'L10') {
      if (!after(S, t, 'L10', 3)) { hall(c, t, {}); robe(c, SHIN_R, 160, 158, { pose: 'sit', s: 1 }); [[70, 0], [110, 1], [220, 2], [260, 3]].forEach(([x, i]) => robe(c, ASHI_T, x, 160, { pose: 'sit', s: 0.85, flip: x > 160 })); plate(c, 40, 44, '家臣たち「決戦を」', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
      KaC(c, t); plate(c, 40, 44, '山本勘助', '#f8e8b0'); plate(c, 40, 68, 'と、馬場信房', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 };
    }
    if (b === 'L11') {
      board(c, t, '策'); const k = sg(t, at(S, 'L11', 2), at(S, 'L11', 3)), d = sg(t, at(S, 'L11', 3), at(S, 'L11', 4)), p = sg(t, at(S, 'L11', 4), at(S, 'L11', 5) + 0.6);
      PF(c, [176, 146, 220, 92, 266, 146], '#3c4c2c'); tag(c, 202, 128, '山', '#f4ecd8', '#3c4c2c');
      unitBlk(c, lerp(220, 214, d), lerp(116, 140, d) - 14 * (1 - d), UES, t);
      if (after(S, t, 'L11', 1)) { unitBlk(c, lerp(270, 286, k), lerp(140, 120, k), TKD, t); unitBlk(c, 80, 132, TKD, t); tag(c, 248, 80, '別働隊', '#f4ecd8', TKD); tag(c, 54, 80, '本隊', '#f4ecd8', TKD); }
      if (after(S, t, 'L11', 2)) arrowPath(c, [[286, 112], [262, 104], [232, 108]], k, TKD, 3);
      if (after(S, t, 'L11', 3)) arrowPath(c, [[204, 120], [170, 126], [140, 126]], d, UES, 3);
      if (after(S, t, 'L11', 5)) { arrowPath(c, [[96, 118], [124, 120]], p, TKD, 3); stamp(c, t, at(S, 'L11', 5), 112, 64, '挟み撃ち', 96, TKD); }
      return { z: 1.03, fx: 160, fy: 100 };
    }
    woodpecker(c, t, { bug: after(S, t, 'L12', 2) });
    if (b === 'L12' && after(S, t, 'L12', 3)) stamp(c, t, at(S, 'L12', 3), 214, 60, '啄木鳥戦法', 112, '#8c1c14');
    if (b === 'L13') { plate(c, 40, 44, '※実際のキツツキは、', '#f8e8b0'); plate(c, 40, 68, '　こう餌をとらない', '#f8e8b0'); }
    return { z: 1.05, fx: 150, fy: 110 };
  }
};
KF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L10', 0), 'creak'); ev(at(S, 'L10', 3), 'toll'); ev(at(S, 'L11', 1), 'stamp'); ev(at(S, 'L11', 2), 'whoosh'); ev(at(S, 'L11', 3), 'whoosh'); ev(at(S, 'L11', 5) - 0.05, 'stamp'); for (let i = 0; i < 6; i++) ev(at(S, 'L12', 1) + i * 0.17, 'tick'); ev(at(S, 'L12', 3) - 0.05, 'stamp'); ev(at(S, 'L13', 0), 'drop'); };

/* ---- KG: the night of the 9th — 12,000 to Saijō-san, 8,000 to Hachimanbara in the crane-wing ---- */
const KG = {
  name: '9月9日の夜', ch: '9月9日の夜', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const kb = sg(t, at(S, 'L14', 2), at(S, 'L14', 3) + 0.8), kh = sg(t, at(S, 'L14', 4), at(S, 'L14', 5) + 0.6);
    if (!after(S, t, 'L14', 6)) {
      kawaMap(c, t, { night: true, hl: ['妻女山', '八幡原'], cols: { 妻女山: UES, 八幡原: TKD }, units: [[140, 134, UES, 1], ...(kb >= 1 ? [[166, 140, TKD, 1, '1万2000']] : []), ...(kh >= 1 ? [[158, 88, TKD, 1, '8000']] : [])], arrows: [[RT.betsu, kb, TKD], [RT.honT, kh, TKD]] });
      yearFlash(c, t, at(S, 'L14', 0), '9月9日', 216, 48, '深夜');
      if (after(S, t, 'L14', 1)) plate(c, 40, 48, '高坂昌信・馬場信房ら', '#f8c8a8');
      return { z: 1.05, fx: 170, fy: 110 };
    }
    // the crane-wing (kakuyoku): units in a V opening to the south-west
    board(c, t, '鶴翼の陣'); const k = sg(t, at(S, 'L14', 6), lastSe(S) - 0.5);
    const pts = [[160, 128], [134, 118], [186, 118], [110, 106], [210, 106], [88, 92], [232, 92]];
    pts.forEach(([x, y], i) => { const e = eOut(sg(k, i * 0.1, i * 0.1 + 0.3)); if (e <= 0) return; unitBlk(c, x, lerp(146, y, e), TKD, t, { n: 2 }); });
    if (k > 0.5) { c.save(); c.globalAlpha = 0.35; PL(c, [76, 70, 160, 112, 244, 70], '#f8e070', 2); c.restore(); }
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
KG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 0), 'toll'); for (let i = 0; i < 8; i++) ev(at(S, 'L14', 2) + i * 0.4, 'step'); ev(at(S, 'L14', 4), 'whoosh'); ev(at(S, 'L14', 6), 'shine'); };

/* ---- KH: the turning point — too much smoke from Kaizu; the silent descent; 鞭声粛々; Amakasu left at the crossing ---- */
const KH = {
  name: '炊事の煙', ch: '炊事の煙', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17', 'L18']);
    if (b === 'L15') {
      if (!after(S, t, 'L15', 3)) { KC(c, t, { bg: ['#06080c', '#141c2c'] }); plate(c, 40, 44, 'その夜、妻女山', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
      nightView(c, t, { smoke: 0.3 + 0.7 * sg(t, at(S, 'L15', 3), at(S, 'L15', 5)) });
      if (after(S, t, 'L15', 4)) plate(c, 40, 44, '炊事の煙', '#f8e8b0');
      if (after(S, t, 'L15', 5)) stamp(c, t, at(S, 'L15', 5), 110, 92, 'いつになく多い', 132, '#8c1c14');
      return { z: 1.05 + 0.12 * sg(t, at(S, 'L15', 3), lastSe(S)), fx: 226, fy: 96 };
    }
    if (b === 'L16') {
      if (!after(S, t, 'L16', 4)) { R(c, 0, 0, W, H, '#06080c'); VG(c, 0, 0, W, 120, ['#06080c', '#0c1020', '#141a2c']); PF(c, [0, 200, 320, 120, 320, 240, 0, 240], '#0c0e14');
        for (let i = 0; i < 9; i++) { const k = fr(t * 0.05 + i / 9), x = lerp(300, 20, k), y = lerp(126, 204, k); robeSil(c, ASHI_U, x, y, { s: lerp(0.6, 1.1, k), arm: 'staff', f: Math.floor(t * 4 + i) % 4, rim: '#4c5c8c', dark: '#020306', flip: true }); }
        plate(c, 40, 44, '物音を立てるな', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 140 }; }
      kawaMap(c, t, { night: true, hl: ['雨宮', '妻女山'], cols: { 雨宮: UES, 妻女山: UES }, arrows: [[RT.down, sg(t, at(S, 'L16', 4), lastSe(S) - 0.4), '#c8d8f8']] });
      return { z: 1.14, fx: 124, fy: 118 };
    }
    if (b === 'L17') {
      if (!after(S, t, 'L17', 2)) { bgF(c, '#0c0a08'); scroll(c, 160, 40, ['鞭声粛粛夜過河']); plate(c, 40, 44, '頼山陽の漢詩', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
      R(c, 0, 0, W, H, '#06080c'); VG(c, 0, 0, W, 110, ['#06080c', '#0c1020', '#1c2438']); R(c, 0, 110, W, 130, '#141c2c'); for (let i = 0; i < 12; i++) R(c, ((i * 41 + t * 6) % 360) - 20, 118 + (i % 5) * 18, 24, 1, '#2c3c5c');
      for (let i = 0; i < 5; i++) { const x = ((i * 70 + t * 10) % 400) - 40; rider(c, i === 2 ? KEN_A : ASHI_U, x, 172 + (i % 2) * 8, t * 0.4, { s: 0.85, ph: i }); c.save(); c.globalAlpha = 0.5; R(c, x - 22, 168 + (i % 2) * 8, 44, 8, '#141c2c'); c.restore(); }
      plate(c, 40, 44, '鞭声粛々、夜、河を渡る', '#f8e8b0');
      return { z: 1.03, fx: 160, fy: 140 };
    }
    kawaMap(c, t, { night: true, hl: ['雨宮'], cols: { 雨宮: UES }, units: [[108, 112, UES, 1, '甘粕 1000'], [148, 92, UES, 0.9]] });
    if (after(S, t, 'L18', 3)) { arrowPath(c, [[150, 136], [124, 124]], 1, 'rgba(168,48,44,0.6)', 2); plate(c, 40, 54, '別働隊に備える', '#c8d8f8'); }
    return { z: 1.14, fx: 124, fy: 112 };
  }
};
KH.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L15', 0), 'wind', 3); ev(at(S, 'L15', 5) - 0.05, 'stamp'); ev(at(S, 'L15', 5) + 0.3, 'heart'); ev(at(S, 'L16', 1), 'wind', 2); for (let i = 0; i < 6; i++) ev(at(S, 'L16', 2) + i * 0.7, 'step'); ev(at(S, 'L16', 5), 'water', 3); ev(at(S, 'L17', 2), 'water', 4); ev(at(S, 'L18', 1), 'stamp'); };
KH.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L16', 0), at(S, 'L17', 4)]; };

/* ---- KI: the fog lifts (midpoint) — 8 am; 10/28 in today's calendar; the enemy who should be on the mountain ---- */
const KI = {
  name: '霧が晴れる', ch: '霧が晴れる', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L19b', 'L20']);
    if (b === 'L19b') { dateCard(c, t, '10月28日', '旧暦9月10日を今の暦で', { era: '1561年', bg: '#2c3034' }); return { z: 1.03, fx: 160, fy: 88 }; }
    const f = b === 'L19' ? 0.85 - 0.3 * sg(t, at(S, 'L19', 3), lastSe(S) + 3) : 0.65 * (1 - sg(t, at(S, 'L20', 0), at(S, 'L20', 2)));
    plain(c, t, 0); armyLine(c, t, 196, TKD, ASHI_T, { n: 4, s: 1.0, x0: 10, gap: 90 }); if (b === 'L20') armyLine(c, t, 140, UES, ASHI_U, { n: 9, mark: '毘', s: 0.6, x0: 14 });
    c.save(); c.globalAlpha = f * 0.9; R(c, 0, 0, W, H, '#dcdedc'); c.restore(); fog(c, t, Math.max(f, 0.2), 60, 200);
    if (b === 'L19') { yearFlash(c, t, at(S, 'L19', 1), '午前8時', 40, 44, '9月10日'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (after(S, t, 'L20', 2)) stamp(c, t, at(S, 'L20', 2), 200, 60, '上杉軍', 96, UES);
    return { z: 1.04 + 0.08 * sg(t, at(S, 'L20', 0), lastSe(S)), fx: 160, fy: 120 };
  }
};
KI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L19', 0), 'wind', 5); ev(at(S, 'L19', 1), 'toll'); ev(at(S, 'L19b', 2), 'tick'); ev(at(S, 'L20', 0), 'heart'); ev(at(S, 'L20', 2) - 0.05, 'stamp'); ev(at(S, 'L20', 2) + 0.2, 'excl'); };
KI.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L19b', 3), at(S, 'L20', 2)]; };

/* ---- KJ: the wheel attack (kuruma-gakari); Takeda generals fall ---- */
const KJ = {
  name: '車懸り', ch: '車懸り', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22']);
    if (b === 'L21') {
      board(c, t, after(S, t, 'L21', 3) ? '車懸り' : '八幡原'); const k = sg(t, at(S, 'L21', 2), lastSe(S));
      [[160, 128], [134, 118], [186, 118], [110, 106], [210, 106]].forEach(([x, y]) => unitBlk(c, x, y, TKD, t, { n: 2 }));
      for (let i = 0; i < 5; i++) { const a = t * 1.3 + i * 1.256, r = 26, cx = 160, cy = 74; const x = cx + Math.cos(a) * r * 1.6, y = cy + Math.sin(a) * r * 0.6; if (i / 5 <= k + 0.05) unitBlk(c, x, y + 10, i === 0 ? '#3c5cac' : UES, t, { n: 2 }); }
      if (after(S, t, 'L21', 1)) tag(c, 236, 54, '先頭：柿崎景家', '#f4ecd8', UES);
      if (after(S, t, 'L21', 4)) arrowPath(c, [[160, 92], [160, 108]], sg(t, at(S, 'L21', 4), at(S, 'L21', 4) + 0.5), UES, 4);
      return { z: 1.03 + 0.04 * k, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'L22', 2)) { honjin(c, t, { fog: 0.4 }); for (let i = 0; i < 5; i++) robe(c, ASHI_T, 50 + i * 54, 176, { s: 0.85, arm: 'staff', flip: i % 2 === 0 }); plate(c, 40, 44, '守るので精一杯', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    bgF(c, '#140c0a');
    const ppl = [['武田信繁', '信玄の弟', nobushigeFace(), 2], ['山本勘助', '策を立てた', kansFace({ eyes: 'shut' }), 4], ['諸角虎定', '', morozumiFace(), 6]];
    ppl.forEach(([n, sub, f, k], i) => { if (!after(S, t, 'L22', k)) return; const e = eOut(sg(t, at(S, 'L22', k) - 0.3, at(S, 'L22', k) + 0.2)), x = 72 + i * 88; c.save(); c.globalAlpha = e * (after(S, t, 'L22', 8) ? 0.7 : 1); R(c, x - 30, 54, 60, 64, '#3c2c24'); c.drawImage(f, 0, 0, 48, 48, x - 24, 58, 48, 48); R(c, x - 30, 108, 60, 10, '#3c2c24'); c.restore(); tag(c, x - textSpr(n, 12, '#fff').width / 2, 124, n, '#f4ecd8', '#5c1c14'); if (sub) tag(c, x - textSpr(sub, 12, '#fff').width / 2, 40, sub, '#f4ecd8', '#3c2c1c'); });
    if (after(S, t, 'L22', 8)) { honjin(c, t, { fog: 0.6 }); for (let i = 0; i < 4; i++) { const x = 60 + i * 64; L(c, x, 150, x + 30, 140, '#3c2c1c', 2); PF(c, [x + 8, 146, x + 26, 141, x + 27, 150, x + 9, 154], TKD); } dim(c, 0.25); plate(c, 40, 48, '次々に討ち死に', '#f8c8a8'); }
    return { z: 1.02, fx: 160, fy: 90 };
  }
};
KJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L21', 0), 'excl'); ev(at(S, 'L21', 2), 'whoosh'); ev(at(S, 'L21', 3), 'stamp'); ev(at(S, 'L21', 4), 'clang'); ev(at(S, 'L22', 0), 'clang'); ev(at(S, 'L22', 2), 'toll'); ev(at(S, 'L22', 4), 'toll'); ev(at(S, 'L22', 6), 'toll'); };

/* ---- KK: the single rider (as 甲陽軍鑑 tells it): white head-cloth, a pale horse, three cuts, the war fan, Hara's spear; 流星光底 ---- */
const KK = {
  name: '一騎の武者', ch: '一騎の武者', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24', 'L25', 'L26']);
    if (b === 'L23') { honjin(c, t, { fog: 0.3 }); shogi(c, 160, 158); robe(c, SHIN_A, 160, 150, { pose: 'sit', s: 1.05 }); gunbai(c, 178, 132, 1); const k = sg(t, at(S, 'L23', 2), lastSe(S)); if (k > 0) rider(c, KEN_A, lerp(-40, 60, k), 164, t, { s: 1.05, horse: '#a88c5c' }); plate(c, 40, 44, '手薄になった本陣', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L24') {
      if (!after(S, t, 'L24', 2)) { bgF(c, '#140e08'); letter(c, 160, 40, ['甲陽軍鑑'], { h: 100 }); plate(c, 40, 44, 'こう伝える', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 90 }; }
      if (!after(S, t, 'L24', 4)) { KC(c, t, { wrap: true, grim: true }); plate(c, 40, 44, '白い手ぬぐいの武者', '#f4f0e8'); if (after(S, t, 'L24', 3)) plate(c, 40, 68, '月毛の馬', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 66 }; }
      honjin(c, t, {}); shogi(c, 196, 158); robe(c, SHIN_A, 196, 150, { pose: 'sit', s: 1.05, flip: true }); rider(c, KEN_A, 112, 164, t * 0.3, { s: 1.05, horse: '#a88c5c', arm: 'up' });
      if (after(S, t, 'L24', 5)) for (let i = 0; i < 3; i++) { const t0 = at(S, 'L24', 5) + i * 0.45; if (t > t0 && t < t0 + 0.35) { const u = sg(t, t0, t0 + 0.2); c.save(); c.globalAlpha = 1 - u * 0.6; L(c, 150 + i * 6, 80, 186 + i * 4, 124, '#f8f8ff', 3); c.restore(); } }
      if (after(S, t, 'L24', 5)) stamp(c, t, at(S, 'L24', 5), 232, 60, '三度', 72, '#c81818');
      return { z: 1.06, fx: 160, fy: 130 };
    }
    if (b === 'L25') {
      honjin(c, t, {}); shogi(c, 200, 160); const up = after(S, t, 'L25', 0);
      robe(c, SHIN_A, 200, up ? 154 : 150, { pose: up ? 'stand' : 'sit', s: 1.05, flip: true, arm: 'up' }); if (after(S, t, 'L25', 1)) gunbai(c, 186, 86, 1.3, -0.5);
      const away = sg(t, at(S, 'L25', 5), at(S, 'L25', 6)); rider(c, KEN_A, lerp(124, -60, away), 164, t * (away > 0 ? 1 : 0.3), { s: 1.05, horse: '#a88c5c', flip: away > 0 });
      if (after(S, t, 'L25', 3)) { robe(c, HARA, 268, 158, { s: 0.95, flip: true, arm: 'staff' }); if (after(S, t, 'L25', 4) && !after(S, t, 'L25', 5)) L(c, 254, 130, 150, 148, '#a89c84', 2); tag(c, 248, 72, '原虎吉', '#f4ecd8', TKD); }
      if (after(S, t, 'L25', 1) && !after(S, t, 'L25', 3)) plate(c, 40, 44, '軍配で受けた', '#f8e070');
      if (after(S, t, 'L25', 7)) plate(c, 40, 44, 'その武者が、謙信', '#c8d8f8');
      return { z: 1.06, fx: 170, fy: 130 };
    }
    if (!after(S, t, 'L26', 5)) { bgF(c, '#0c0a08'); scroll(c, 160, 40, ['流星光底逸長蛇']); plate(c, 40, 44, '頼山陽', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    R(c, 0, 0, W, H, '#06060c'); const k = sg(t, at(S, 'L26', 5), at(S, 'L26', 6)); c.save(); c.globalAlpha = 1 - k * 0.5; L(c, 60, 30, 60 + 200 * k, 30 + 120 * k, '#f8f8ff', 3); c.restore(); glow(c, 60 + 200 * k, 30 + 120 * k, 40, 30, '#f8f8ff', 0.3 * (1 - k));
    if (after(S, t, 'L26', 6)) plate(c, 100, 118, '取り逃がした', '#c8c8e0');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
KK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L23', 2), 'whoosh'); for (let i = 0; i < 8; i++) ev(at(S, 'L23', 2) + i * 0.3, 'step'); ev(at(S, 'L24', 0), 'drop'); ev(at(S, 'L24', 2), 'shine'); for (let i = 0; i < 3; i++) ev(at(S, 'L24', 5) + i * 0.45, 'clang'); ev(at(S, 'L25', 1), 'clang'); ev(at(S, 'L25', 4), 'hit'); ev(at(S, 'L25', 5), 'whoosh'); ev(at(S, 'L25', 7), 'sting'); ev(at(S, 'L26', 2), 'shine'); ev(at(S, 'L26', 5), 'whoosh'); };

/* ---- KL: the truth (after the pause) — the duel is not confirmed; other versions; but the Konoe letter says Kenshin fought with his own sword ---- */
const KL = {
  name: '確かめられぬ一騎討ち', ch: '確かめられぬ一騎討ち', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28']);
    if (b === 'L27') {
      bgF(c, '#140e08');
      if (!after(S, t, 'L27', 3)) { statue(c, t); dim(c, 0.35); stamp(c, t, at(S, 'L27', 1), 160, 92, '確かめられていない', 168, '#5c5c64'); return { z: 1.03, fx: 160, fy: 100 }; }
      const cards = [['甲陽軍鑑', '本陣・軍配', 0], ['上杉方の軍記', '川の中・太刀', 3], ['別の記録', '謙信の家臣', 7]];
      cards.forEach(([n, d, k], i) => { if (!after(S, t, 'L27', k)) return; const e = eOut(sg(t, at(S, 'L27', k) - 0.2, at(S, 'L27', k) + 0.2)), x = 64 + i * 96; c.save(); c.globalAlpha = k === 0 ? 0.55 : e; R(c, x - 42, 52, 84, 74, '#e8dcc0'); R(c, x - 42, 52, 84, 16, '#5c3c1c'); TX(c, n, x - textSpr(n, 12, '#fff').width / 2, 54, '#f4ecd8', 12, null); TX(c, d, x - textSpr(d, 12, '#fff').width / 2, 80, '#2c2018', 12, null); c.restore(); });
      if (after(S, t, 'L27', 6) && !after(S, t, 'L27', 7)) plate(c, 112, 104, '手に傷を負った', '#f8c8a8');
      return { z: 1.02, fx: 160, fy: 90 };
    }
    bgF(c, '#0c0a08'); letter(c, 110, 40, ['近衛前久の手紙', '自身太刀打'], { h: 108, seal: true, paper: '#e8dcb8' });
    if (after(S, t, 'L28', 2)) plate(c, 178, 52, '関白・近衛前久', '#f8e8b0');
    if (after(S, t, 'L28', 4)) plate(c, 178, 76, '自ら太刀を振るった', '#c8d8f8');
    if (after(S, t, 'L28', 5)) stamp(c, t, at(S, 'L28', 5), 226, 118, '激戦は確か', 112, '#8c1c14');
    return { z: 1.03 + 0.05 * sg(t, at(S, 'L28', 0), lastSe(S)), fx: 140, fy: 90 };
  }
};
KL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L27', 1) - 0.05, 'stamp'); ev(at(S, 'L27', 3), 'type'); ev(at(S, 'L27', 7), 'type'); ev(at(S, 'L28', 0), 'drop'); ev(at(S, 'L28', 4), 'sparkle'); ev(at(S, 'L28', 5) - 0.05, 'stamp'); };
KL.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L27', 0) - 0.6, at(S, 'L27', 3)]; };

/* ---- KM: the second half — the detached force comes down, 11 am, the Uesugi caught between; back over the Sai; Amakasu holds three days; 4 pm ---- */
const KM = {
  name: '戦いの後半', ch: '戦いの後半', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31', 'L32']);
    if (b === 'L29') { const k = sg(t, at(S, 'L29', 1), at(S, 'L29', 2) + 0.8); kawaMap(c, t, { hl: ['八幡原'], cols: { 八幡原: TKD }, units: [[150, 88, UES, 1], [158, 96, TKD, 0.8], [108, 112, UES, 1, '甘粕']], arrows: [[RT.betsu2, Math.min(k, 0.45), TKD]] }); if (after(S, t, 'L29', 3)) stamp(c, t, at(S, 'L29', 3), 220, 60, '待ち構える', 104, UES); return { z: 1.08, fx: 140, fy: 108 }; }
    if (b === 'L30') { kawaMap(c, t, { hl: ['八幡原'], cols: { 八幡原: TKD }, units: [[150, 90, UES, 1], [168, 92, TKD, 1], [134, 98, TKD, 1]], arrows: [[RT.betsu2, 1, TKD]] }); yearFlash(c, t, at(S, 'L30', 2), '午前11時', 200, 48, '別働隊が着く'); if (after(S, t, 'L30', 4)) stamp(c, t, at(S, 'L30', 4), 230, 126, '逆の挟み撃ち', 128, TKD); return { z: 1.12, fx: 152, fy: 100 }; }
    if (b === 'L31') {
      if (!after(S, t, 'L31', 3)) { kawaMap(c, t, { hl: ['善光寺'], cols: { 善光寺: UES }, units: [[150, 88, TKD, 0.9]], arrows: [[RT.back, sg(t, at(S, 'L31', 0), at(S, 'L31', 2) + 0.6), UES]] }); return { z: 1.06, fx: 160, fy: 80 }; }
      riverbank(c, t); for (let i = 0; i < 4; i++) robe(c, ASHI_U, 70 + i * 50, 176, { s: 0.85, arm: i === 1 ? 'reach' : 'staff', flip: i % 2 === 1 }); yearFlash(c, t, at(S, 'L31', 4), '3日', 40, 44, '川岸に残る'); if (after(S, t, 'L31', 8)) plate(c, 150, 44, 'しんがり・甘粕', '#c8d8f8');
      return { z: 1.03, fx: 160, fy: 120 };
    }
    if (!after(S, t, 'L32', 3)) { plain(c, t, 0, { sky: ['#3c3450', '#8c6c7c', '#e8a87c'] }); yearFlash(c, t, at(S, 'L32', 1), '午後4時', 40, 44, '戦いが終わる'); return { z: 1.03, fx: 160, fy: 110 }; }
    bars(c, t, [['上杉', 3000, UES, '3000余り'], ['武田', 4000, TKD, '4000余り']], 4000, sg(t, at(S, 'L32', 3), at(S, 'L32', 5)));
    plate(c, 40, 44, '死者（伝承）', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 96 };
  }
};
KM.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L29', 1), 'whoosh'); ev(at(S, 'L29', 3) - 0.05, 'stamp'); ev(at(S, 'L30', 2), 'toll'); ev(at(S, 'L30', 4) - 0.05, 'stamp'); ev(at(S, 'L31', 0), 'whoosh'); ev(at(S, 'L31', 1), 'water', 2); ev(at(S, 'L31', 4), 'tick'); ev(at(S, 'L32', 1), 'toll'); ev(at(S, 'L32', 4), 'thud'); ev(at(S, 'L32', 5), 'thud'); };

/* ---- KN: who won? — first half Uesugi, second half Takeda; both claimed it; the seven letters of thanks, three left ---- */
const KN = {
  name: '勝ったのは', ch: '勝ったのは', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34']);
    if (b === 'L33') {
      if (!after(S, t, 'L33', 5)) { bgF(c, '#1c140c'); R(c, 40, 72, 240, 2, '#a89870'); R(c, 159, 60, 2, 70, '#a89870'); tag(c, 74, 56, '前半', '#f4ecd8', '#3c2c1c'); tag(c, 226, 56, '後半', '#f4ecd8', '#3c2c1c'); if (after(S, t, 'L33', 2)) plate(c, 56, 84, '上杉の勝ち', '#c8d8f8', UES); if (after(S, t, 'L33', 3)) plate(c, 176, 84, '武田の勝ち', '#f8c8a8', TKD); tag(c, 104, 124, '甲陽軍鑑より', '#f4ecd8', '#3c2c1c'); return { z: 1.03, fx: 160, fy: 92 }; }
      bgF(c, '#0c0a08'); letter(c, 96, 44, ['我が勝ち'], { h: 90 }); letter(c, 224, 44, ['我が勝ち'], { h: 90 }); tag(c, 76, 138, '上杉', '#f4ecd8', UES); tag(c, 204, 138, '武田', '#f4ecd8', TKD); if (after(S, t, 'L33', 6)) stamp(c, t, at(S, 'L33', 6), 160, 66, 'どちらも', 96, '#8c5c1c');
      return { z: 1.03, fx: 160, fy: 92 };
    }
    bgF(c, '#140e08'); const n = after(S, t, 'L34', 4) ? 3 : 7, k = sg(t, at(S, 'L34', 2), at(S, 'L34', 3));
    for (let i = 0; i < n; i++) { const x = n === 7 ? 52 + i * 36 : 100 + i * 60; if (n === 7 && i / 7 > k) continue; c.save(); R(c, x - 14, 52, 28, 76, '#e8dcc0'); for (let j = 0; j < 3; j++) R(c, x + 6 - j * 8, 58, 2, 56, '#3c2c1c'); if (n === 3) { c.globalAlpha = 0.35; E(c, x - 4, 100 + (i % 2) * 10, 7, 5, '#8c6c4c'); E(c, x + 6, 70, 4, 3, '#8c6c4c'); } c.restore(); }
    if (after(S, t, 'L34', 3) && !after(S, t, 'L34', 4)) plate(c, 112, 44, '感状7通', '#f8e8b0');
    if (after(S, t, 'L34', 5)) plate(c, 92, 136, '血染めの感状', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 92 };
  }
};
KN.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L33', 2), 'stamp'); ev(at(S, 'L33', 3), 'stamp'); ev(at(S, 'L33', 5), 'type'); ev(at(S, 'L33', 6) - 0.05, 'stamp'); for (let i = 0; i < 7; i++) ev(at(S, 'L34', 2) + i * 0.15, 'tick'); ev(at(S, 'L34', 4), 'drop'); ev(at(S, 'L34', 5), 'toll'); };

/* ---- KO: ending — the two turn elsewhere; the monk Kenshin came later (1570); the statue; what is left ---- */
const KO = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L38']);
    if (b === 'L35') {
      mapJP(c, t, { marks: [[190, 84, '川中島', '#5c5c64']] });
      if (after(S, t, 'L35', 4)) { arrowPath(c, [[196, 70], [170, 78]], sg(t, at(S, 'L35', 4), at(S, 'L35', 5)), UES, 3); tag(c, 132, 80, '越中へ', '#f4ecd8', UES); }
      if (after(S, t, 'L35', 6)) { arrowPath(c, [[196, 104], [176, 116]], sg(t, at(S, 'L35', 6), at(S, 'L35', 7)), TKD, 3); tag(c, 140, 122, '遠江・三河へ', '#f4ecd8', TKD); }
      plate(c, 40, 52, '正面からの戦いを避ける', '#f8e8b0');
      return { z: 1.18, fx: 184, fy: 92 };
    }
    if (b === 'L36') {
      if (!after(S, t, 'L36', 5)) { bgF(c, '#1c1814'); glow(c, 160, 110, 90, 70, '#e8d8b0', 0.12); robe(c, KEN_M, 160, 160, { s: 1.9 }); plate(c, 40, 44, '僧の姿の謙信', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
      if (!after(S, t, 'L36', 7)) { dateCard(c, t, '1570年', '謙信と名乗る', { era: '元亀元年' }); return { z: 1.03, fx: 160, fy: 88 }; }
      KC(c, t, { wrap: true }); plate(c, 40, 44, 'あの朝は、上杉政虎', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 66 };
    }
    if (b === 'L37') { statue(c, t); plate(c, 40, 44, '八幡原史跡公園', '#f8e8b0'); return { z: 1.03 + 0.05 * sg(t, at(S, 'L37', 0), lastSe(S)), fx: 180, fy: 100 }; }
    if (after(S, t, 'L38', 1) && !after(S, t, 'L38', 3)) { nightView(c, t, { smoke: 1 }); plate(c, 40, 44, '多すぎた炊事の煙', '#f8e8b0'); return { z: 1.06, fx: 226, fy: 96 }; }
    if (after(S, t, 'L38', 3) && !after(S, t, 'L38', 6)) { honjin(c, t, { fog: 0.3 }); robe(c, SHIN_A, 200, 154, { s: 1.05, flip: true, arm: 'up' }); gunbai(c, 186, 86, 1.3, -0.5); rider(c, KEN_A, 124, 164, t * 0.3, { s: 1.05, horse: '#a88c5c', arm: 'up' }); plate(c, 40, 44, '軍配で受けた三太刀', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 130 }; }
    plain(c, t, 0.6 * (1 - sg(t, at(S, 'L38', 0), at(S, 'L38', 1))), { sky: ['#a8bcd0', '#d0d8dc', '#ece4d0'] }); if (after(S, t, 'L38', 6)) armyLine(c, t, 150, TKD, ASHI_T, { n: 4, s: 0.6, x0: 20, gap: 40 }), armyLine(c, t, 150, UES, ASHI_U, { n: 4, s: 0.6, x0: 180, gap: 40, flip: true });
    if (after(S, t, 'L38', 0) && !after(S, t, 'L38', 1)) plate(c, 40, 44, '晴れていく霧', '#2c3c4c', '#e8ece8');
    return { z: 1.02 + 0.05 * sg(t, at(S, 'L38', 0), S.tEnd), fx: 160, fy: 100 };
  }
};
KO.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L35', 4), 'whoosh'); ev(at(S, 'L35', 6), 'whoosh'); ev(at(S, 'L36', 0), 'toll'); ev(at(S, 'L36', 5), 'stamp'); ev(at(S, 'L37', 0), 'shine'); ev(at(S, 'L38', 0), 'wind', 3); ev(S.tEnd, 'end'); };
KO.bgmTrack = (S, tr) => { tr.fin = 3; };
KO.ending = true;

/* ---- short / TikTok ---- */
const SS1 = { name: '川中島', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const f = 1 - sg(t, at(S, 'S1', 2), at(S, 'S1', 3) + 0.5); plain(c, t, 0); armyLine(c, t, 150, UES, ASHI_U, { n: 9, mark: '毘', s: 0.7, x0: 14 }); c.save(); c.globalAlpha = f * 0.9; R(c, 0, 0, W, H, '#dcdedc'); c.restore(); fog(c, t, Math.max(0.15, f), 60, 200); if (after(S, t, 'S1', 1)) stamp(c, t, at(S, 'S1', 1) - 0.1, 200, 56, '川中島の戦い', 112, '#c81818'); if (after(S, t, 'S1', 4)) plate(c, 40, 92, '山にいるはずの敵', '#c8d8f8'); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
const SST = { name: '一騎', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { honjin(c, t, { fog: 0.3 }); shogi(c, 200, 158); robe(c, SHIN_A, 200, 150, { pose: 'sit', s: 1.05, flip: true }); const k = sg(t, at(S, 'T2', 1), lastSe(S)); rider(c, KEN_A, lerp(-40, 120, k), 164, t, { s: 1.05, horse: '#a88c5c', arm: 'up' }); plate(c, 40, 44, '手薄になった本陣', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 130 }; } };
const SS2 = { name: '煙', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { if (!after(S, t, 'S2', 2)) { SC(c, t, { grim: true }); plate(c, 40, 44, 'なぜ見破られた？', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 96 }; } nightView(c, t, { smoke: sg(t, at(S, 'S2', 2), at(S, 'S2', 4)) }); if (after(S, t, 'S2', 3)) plate(c, 40, 44, '城から立ちのぼる煙', '#f8e8b0'); return { z: 1.04 + 0.08 * sg(t, at(S, 'S2', 2), S.dur), fx: 220, fy: 90 }; } };
