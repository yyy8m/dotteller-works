/* ================= 歴史 #002 関ヶ原の戦い: scenes =================
   Maps and charts carry the politics; the battle is shown as banners, units on the field map and silhouettes. No wounds, no bodies, no execution shown. */
const IC = (c, t, o = {}) => closeUp(c, t, ieyasuFace({ blink: blinkOf(t, 5), grim: o.grim }), { bg: o.bg || ['#14100a', '#4c3c1c'], spk: 'ieyasu' });
const MC = (c, t, o = {}) => closeUp(c, t, mitsuFace({ blink: blinkOf(t, 4), grim: o.grim, eyes: o.eyes }), { bg: o.bg || ['#0c0c18', '#2c2c4c'], spk: 'mitsunari' });
const HC = (c, t, o = {}) => closeUp(c, t, hideFace({ blink: blinkOf(t, 3), grim: o.grim }), { bg: o.bg || ['#14100a', '#5c4818'], spk: 'hideaki' });
const capR = (c, txt, y = 34, col = '#f8e8b0') => plate(c, 196, y, txt, col); // a caption at the top right (over maps whose left top is busy)
const NODE = {}; // relationship-chart faces (48x48 sprites)
const nodes = () => ({ 秀頼: [160, 66, yoriFace(), '豊臣秀頼（幼い）', '#8c6c1c'], 家康: [70, 116, ieyasuFace(), '徳川家康', EAST], 三成: [250, 116, mitsuFace(), '石田三成', WEST] });

/* ---- GZ: the opening (連絡44 template): the result in one line → the question → three promises ---- */
const GZ = {
  name: '天下分け目', ch: '天下分け目', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2']);
    if (b === 'O1') {
      if (!after(S, t, 'O1', 2)) { dateCard(c, t, '9月15日', '1600年　美濃・関ヶ原'); return { z: 1.03 + 0.03 * sg(t, 0, at(S, 'O1', 2)), fx: 160, fy: 88 }; }
      if (!after(S, t, 'O1', 4)) { battleMap(c, t, { clash: true }); if (after(S, t, 'O1', 3)) stamp(c, t, at(S, 'O1', 3) - 0.1, 210, 48, '関ヶ原の戦い', 112, '#c81818'); return { z: 1.03 + 0.04 * sg(t, at(S, 'O1', 2), at(S, 'O1', 4)), fx: 160, fy: 90 }; }
      battleMap(c, t, { clash: true, betray: sg(t, at(S, 'O1', 5), at(S, 'O1', 5) + 2.5), hl: ['小早川'] }); if (after(S, t, 'O1', 6)) capR(c, '昼ごろ、決着', 34, '#f8c8a8'); else if (after(S, t, 'O1', 5)) capR(c, '若い大名の寝返り', 34, '#f8c8a8');
      return { z: 1.03, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'O2', 2)) { HC(c, t, { grim: true }); cap(c, 'なぜ、それほど早く？', 118, '#f8c8a8'); return { z: 1.02 + 0.04 * sg(t, at(S, 'O2', 0), at(S, 'O2', 2)), fx: 160, fy: 96 }; }
    bgF(c, '#1c140c'); glow(c, 160, 90, 120, 70, '#c8a030', 0.10);
    const items = [['一', '豊臣家の中の争い', 3], ['二', '決戦の朝', 4], ['三', '名高い逸話の、出どころ', 7]];
    items.forEach(([n, tx, k], i) => { if (after(S, t, 'O2', k)) { const e = eOut(sg(t, at(S, 'O2', k) - 0.3, at(S, 'O2', k))), y = 46 + i * 32; c.save(); c.globalAlpha = e; R(c, 60, y - 4, 26, 24, '#8c1c14'); TX(c, n, 65, y, '#f4ecd8', 16, null); plate(c, 96, y, tx, i === 2 ? '#f8c8a8' : '#f8e8b0'); c.restore(); } });
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- GA: Hideyoshi dies (1598); the five elders and the five commissioners ---- */
const GA = {
  name: '秀吉の死', ch: '秀吉の死', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L1') {
      if (!after(S, t, 'L1', 2)) { dateCard(c, t, '8月', '秀吉、伏見城で死去', { era: '慶長3年（1598年）' }); return { z: 1.03, fx: 160, fy: 88 }; }
      if (!after(S, t, 'L1', 4)) { castle(c, t, { dusk: true, hill: true, name: '伏見城' }); cap(c, '天下人、豊臣秀吉', 46); return { z: 1.03 + 0.04 * sg(t, at(S, 'L1', 2), at(S, 'L1', 4)), fx: 160, fy: 80 }; }
      relChart(c, t, { 秀頼: [160, 96, yoriFace({ blink: blinkOf(t, 4) }), '跡継ぎ・豊臣秀頼', '#8c6c1c'] }, []); cap(c, 'まだ幼い', 40); return { z: 1.04, fx: 160, fy: 90 };
    }
    const n = nodes(), sh = ['秀頼']; if (after(S, t, 'L2', 3)) sh.push('家康'); if (after(S, t, 'L2', 4)) sh.push('三成');
    relChart(c, t, n, [['秀頼', '家康', '五大老', '#3c4c7c'], ['秀頼', '三成', '五奉行', '#7c3c2c']], { show: sh });
    if (after(S, t, 'L2', 7)) plate(c, 30, 56, '力のある大名', '#c8d8f8'); if (after(S, t, 'L2', 10)) plate(c, 190, 56, '政治を動かす', '#f8c8b8');
    return { z: 1.03, fx: 160, fy: 92 };
  }
};

/* ---- GB: the quarrel — marriages against the will; Toshiie; the seven generals attack Mitsunari; Sawayama; "天下殿" ---- */
const GB = {
  name: '対立', ch: '家康と三成', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5', 'L6', 'L7']);
    if (b === 'L3') { relChart(c, t, { 家康: [80, 110, ieyasuFace({ blink: blinkOf(t, 5) }), '徳川家康', EAST], 大名: [240, 110, null, '伊達・福島・蜂須賀', '#5c4c34'] }, [['家康', '大名', '縁組', '#a83c2c']], { show: after(S, t, 'L3', 4) ? ['家康', '大名'] : ['家康'] }); if (after(S, t, 'L3', 3)) stamp(c, t, at(S, 'L3', 3), 160, 60, '遺言で禁止', 104, '#c81818'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L4') { const mend = after(S, t, 'L4', 5); relChart(c, t, { 家康: [80, 110, ieyasuFace({ blink: blinkOf(t, 5) }), '徳川家康', EAST], 利家: [240, 110, toshiFace({ blink: blinkOf(t, 4) }), '前田利家', '#6c2c2c'] }, [['家康', '利家', mend ? '家康が引き下がる' : '一触即発', mend ? '#5c5c4c' : '#a83c2c', mend]], { show: after(S, t, 'L4', 2) ? ['家康', '利家'] : ['家康'] }); if (after(S, t, 'L4', 1) && !mend) plate(c, 176, 40, '秀頼の守り役', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L5') { const sh = after(S, t, 'L5', 2) ? ['七将', '三成'] : ['三成']; relChart(c, t, { 七将: [80, 110, kiyoFace({ blink: blinkOf(t, 4) }), '加藤清正・福島正則ら', '#3c4c5c'], 三成: [240, 110, mitsuFace({ blink: blinkOf(t, 4), grim: true }), '石田三成', WEST] }, [['七将', '三成', '襲撃', '#c81818', !after(S, t, 'L5', 3)]], { show: sh }); if (after(S, t, 'L5', 3)) plate(c, 40, 34, '7人の武将', '#f8c8b8'); if (after(S, t, 'L5', 4)) plate(c, 150, 58, '朝鮮出兵での不満', '#f8e8b0'); return { z: 1.03 + (after(S, t, 'L5', 3) && !after(S, t, 'L5', 4) ? 0.02 * Math.sin(t * 30) : 0), fx: 160, fy: 90 }; }
    if (b === 'L6') { if (!after(S, t, 'L6', 2)) { relChart(c, t, { 家康: [160, 110, ieyasuFace({ blink: blinkOf(t, 5) }), '徳川家康', EAST] }, []); cap(c, '家康らが仲立ち', 40); return { z: 1.03, fx: 160, fy: 90 }; } minoMap(c, t, { hl: ['佐和山'], cols: { 佐和山: WEST } }); plate(c, 120, 34, '奉行を外され、佐和山城へ', '#f8e8b0'); return { z: 1.04 + 0.04 * sg(t, at(S, 'L6', 2), S.dur), fx: 120, fy: 96 }; }
    castle(c, t, { hill: true, name: '伏見城' }); if (after(S, t, 'L7', 2)) { R(c, 30, 36, 96, 100, '#0c0806'); letter(c, 76, 38, ['当時の日記', '家康', '天下殿に'], { h: 96 }); } if (after(S, t, 'L7', 4)) stamp(c, t, at(S, 'L7', 4), 210, 110, '天下殿', 80, '#c81818');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L7', 0), S.dur), fx: 160, fy: 84 };
  }
};

/* ---- GC: Aizu — Uesugi Kagekatsu; Ieyasu marches east; behind him, Kamigata stirs; Mitsunari ---- */
const GC = {
  name: '会津へ', ch: '会津へ', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'M1']);
    if (b === 'M1') { MC(c, t, { grim: true }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L8') { const m = [jm('伏見', EAST)]; if (after(S, t, 'L8', 2)) m.push(jm('会津', '#5c3c8c', '会津・上杉景勝')); mapJP(c, t, { marks: m }); if (after(S, t, 'L8', 8)) arrowPath(c, [[146, 112], [176, 108], [204, 98], [222, 78]], sg(t, at(S, 'L8', 8), at(S, 'L8', 9) + 1.5), EAST); if (after(S, t, 'L8', 4) && !after(S, t, 'L8', 8)) cap(c, '謀反の疑い', 40, '#f8c8b8'); if (after(S, t, 'L8', 8)) cap(c, '会津攻め', 40); if (!after(S, t, 'L8', 2)) cap(c, '1600年', 40); return { z: 1.04, fx: 190, fy: 96 }; }
    mapJP(c, t, { marks: [jm('上方', WEST), jm('会津', '#5c3c8c')] }); arrowPath(c, [[146, 112], [176, 108], [204, 98], [222, 78]], 1, '#5c6c9c'); c.save(); c.globalAlpha = 0.35 + 0.2 * Math.sin(t * 4); E(c, 144, 114, 18, 12, '#e8442c'); c.restore(); cap(c, '留守の上方で', 40, '#f8c8b8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- GD: the rising — the letter against Ieyasu (7/17); Terumoto into Osaka; Ieyasu turns west ---- */
const GD = {
  name: '西軍の挙兵', ch: '西軍の挙兵', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'I1']);
    if (b === 'I1') { IC(c, t); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L10') { bgF(c, '#1c140c'); letter(c, 110, 36, ['内府ちがい', 'の条々', '一、', '一、'], { h: 108, seal: true }); if (after(S, t, 'L10', 0)) plate(c, 196, 40, '7月17日', '#f8e8b0'); if (after(S, t, 'L10', 4)) plate(c, 196, 64, '内府＝家康', '#c8d8f8'); if (after(S, t, 'L10', 7)) plate(c, 196, 88, '破った約束を', '#f8c8b8'); if (after(S, t, 'L10', 8)) plate(c, 196, 112, '書き並べる', '#f8c8b8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L10', 0), S.dur), fx: 130, fy: 90 }; }
    if (b === 'L11') { if (!after(S, t, 'L11', 4)) { castle(c, t, { name: '大坂城' }); for (let i = 0; i < 6; i++) hata(c, 20 + i * 18, 92 + (i % 2) * 4, t, i, WEST); cap(c, '西軍の総大将', 46); if (after(S, t, 'L11', 2)) cap(c, '毛利輝元', 70, '#f8c8b8'); return { z: 1.03, fx: 160, fy: 84 }; } relChart(c, t, { 宇喜: [90, 110, samFace({ id: 'uk', skin: '#f0c8a0', kimono: '#6c2c3c', under: '#e8e0d0', pate: true, brows: 'soft', eyes: 'open', blink: blinkOf(t, 5) }), '宇喜多秀家', WEST], 三成: [230, 110, mitsuFace({ blink: blinkOf(t, 4) }), '石田三成', WEST] }, [], { show: after(S, t, 'L11', 6) ? ['宇喜', '三成'] : ['宇喜'] }); cap(c, '中心となって動いた', 40); return { z: 1.03, fx: 160, fy: 92 }; }
    mapJP(c, t, { marks: [jm('小山', EAST), jm('大坂', WEST)] }); if (after(S, t, 'L12', 3)) arrowPath(c, [[212, 88], [190, 104], [166, 108]], sg(t, at(S, 'L12', 3), at(S, 'L12', 3) + 1.4), EAST); cap(c, after(S, t, 'L12', 1) ? '会津攻めを止める' : '知らせを受けて', 40);
    return { z: 1.04, fx: 180, fy: 100 };
  }
};

/* ---- GE: Oyama (no letter of the time); Gifu falls (8/23); Ieyasu reaches Akasaka (9/14); the night march to Sekigahara ---- */
const GE = {
  name: '美濃へ', ch: '美濃へ', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14', 'L15', 'I2', 'L16']);
    if (b === 'I2') { IC(c, t); for (let i = 0; i < 3; i++) hata(c, 20 + i * 14, 40 + i * 4, t, i, EAST, 0.8); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L13') { if (!after(S, t, 'L13', 3)) { hall(c, t, { day: true }); for (let i = 0; i < 5; i++) robe(c, i === 2 ? IEYASU : ASHI_E, 70 + i * 45, 150, { pose: 'sit', s: 0.9 }); cap(c, '小山の軍議？', 40); return { z: 1.03, fx: 160, fy: 110 }; } bgF(c, '#1c140c'); letter(c, 110, 38, ['', '', ''], { h: 100, paper: '#d8ccb0' }); if (after(S, t, 'L13', 4)) plate(c, 176, 52, '当時の手紙は', '#f8e8b0'); if (after(S, t, 'L13', 4)) plate(c, 176, 76, '見つかっていない', '#f8c8b8'); if (after(S, t, 'L13', 5)) plate(c, 176, 106, '後の書物だけ', '#c8c8e0'); return { z: 1.03, fx: 140, fy: 90 }; }
    if (b === 'L14') { minoMap(c, t, { hl: after(S, t, 'L14', 4) ? ['岐阜', '大垣'] : ['岐阜'], cols: { 岐阜: after(S, t, 'L14', 3) ? EAST : WEST, 大垣: WEST } }); if (after(S, t, 'L14', 3)) stamp(c, t, at(S, 'L14', 3), 250, 110, '岐阜城、落城', 116, '#3c5ca8'); plate(c, 40, 34, '8月23日', '#f8e8b0'); return { z: 1.04, fx: 220, fy: 80 }; }
    if (b === 'L15') { minoMap(c, t, { hl: ['大垣', '赤坂'], cols: { 大垣: WEST, 赤坂: EAST }, arrow: [[[304, 84], [262, 76], [222, 68]], sg(t, at(S, 'L15', 1), at(S, 'L15', 3)), EAST] }); plate(c, 40, 34, after(S, t, 'L15', 2) ? '9月14日' : '9月1日、江戸を発つ', '#f8e8b0'); if (after(S, t, 'L15', 4)) plate(c, 40, 118, '大垣城に動揺', '#f8c8b8'); return { z: 1.04, fx: 230, fy: 80 }; }
    minoMap(c, t, { hl: ['大垣', '関ヶ原'], cols: { 大垣: WEST, 関ヶ原: WEST }, night: true, arrow: [[[246, 86], [222, 70], [176, 78]], sg(t, at(S, 'L16', 2), at(S, 'L16', 3) + 1.2), WEST] }); plate(c, 40, 34, 'その夜', '#c8d8f8');
    return { z: 1.04, fx: 210, fy: 84 };
  }
};

/* ---- GF: the field — Matsuoyama, Nangūsan; the secret promise of the Mōri (9/14); invitations to Hideaki since August ---- */
const GF = {
  name: '布陣', ch: '布陣と密約', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19']);
    if (b === 'L17') { const hl = []; if (after(S, t, 'L17', 2)) hl.push('小早川'); if (after(S, t, 'L17', 4)) hl.push('毛利', '吉川'); battleMap(c, t, { hl }); return { z: 1.04 + 0.03 * sg(t, at(S, 'L17', 0), S.dur), fx: after(S, t, 'L17', 3) ? 240 : 150, fy: 100 }; }
    if (b === 'L18') { relChart(c, t, { 吉川: [80, 110, samFace({ id: 'kk', skin: '#e8c098', kimono: '#2c4c2c', under: '#e8e0d0', pate: true, brows: 'soft', mous: true, eyes: 'narrow', blink: blinkOf(t, 5) }), '毛利家・吉川広家', MORI], 徳川: [240, 110, ieyasuFace({ blink: blinkOf(t, 5) }), '徳川方', EAST] }, [['吉川', '徳川', '戦わない約束', '#5c5c4c', true]], { show: after(S, t, 'L18', 4) ? ['吉川', '徳川'] : ['吉川'] }); plate(c, 40, 34, '同じ14日', '#f8e8b0'); if (after(S, t, 'L18', 3)) plate(c, 176, 34, 'ひそかに', '#c8c8e0'); return { z: 1.03, fx: 160, fy: 92 }; }
    relChart(c, t, { 東軍: [80, 110, null, '東軍', EAST], 秀秋: [240, 110, hideFace({ blink: blinkOf(t, 3) }), '小早川秀秋', KOBA] }, [['東軍', '秀秋', '誘い', '#3c4c7c', true]], { show: after(S, t, 'L19', 2) ? ['東軍', '秀秋'] : ['秀秋'] });
    if (after(S, t, 'L19', 2)) for (let i = 0; i < 3; i++) { const u = fr(t * 0.35 + i / 3), x = lerp(100, 220, u), y = 96 - Math.sin(u * Math.PI) * 26; R(c, x - 5, y - 4, 10, 8, '#ece0c4'); R(c, x - 5, y - 4, 10, 1, '#a89870'); }
    if (after(S, t, 'L19', 3)) plate(c, 40, 34, '8月のうちから', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 92 };
  }
};

/* ---- GG: the morning of 9/15 — fog and rain; the fog lifts, Fukushima and Ii lead; Mitsunari holds ---- */
const GG = {
  name: '霧の朝', ch: '決戦の朝', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'M2']);
    if (b === 'M2') { MC(c, t, { grim: true, bg: ['#1c0808', '#5c2018'] }); return { z: 1.02 + 0.02 * Math.sin(t * 20), fx: 160, fy: 96 }; }
    if (b === 'L20') { if (!after(S, t, 'L20', 1)) { dateCard(c, t, '9月15日', '朝', { era: '慶長5年（1600年）' }); return { z: 1.03, fx: 160, fy: 88 }; } field(c, t); for (let i = 0; i < 9; i++) hata(c, 120 + i * 22, 90 + (i % 3) * 4, t, i, i < 5 ? WEST : EAST, 0.7); fog(c, t, 1, 40, 140); rainF(c, t, 50); cap(c, '霧と雨', 46, '#c8d8f8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L20', 1), S.dur), fx: 170, fy: 96 }; }
    const fg = 1 - sg(t, at(S, 'L21', 0), at(S, 'L21', 1) + 0.5), hl = [];
    if (after(S, t, 'L21', 3)) hl.push('福島'); if (after(S, t, 'L21', 5)) hl.push('井伊'); if (after(S, t, 'L21', 7)) hl.push('石田');
    battleMap(c, t, { fog: fg, clash: after(S, t, 'L21', 1), hl });
    if (after(S, t, 'L21', 7)) arrowPath(c, [[128, 44], [52, 46]], sg(t, at(S, 'L21', 7), at(S, 'L21', 8)), '#3c5ca8', 2);
    return { z: 1.04 + 0.03 * sg(t, at(S, 'L21', 0), S.dur), fx: 130, fy: 86 };
  }
};

/* ---- GH: the famous scene (told as a story): noon, Kobayakawa does not move; the guns at the hill; Hideaki moves ---- */
const GH = {
  name: '問い鉄砲', ch: '名高い場面', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) {
    const b = beat(S, t, ['L22', 'L23', 'I3', 'L24', 'H1']);
    if (b === 'H1') { HC(c, t, { grim: true }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'I3') { IC(c, t, { grim: true, bg: ['#1c0c04', '#5c3c14'] }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L22') { bgF(c, '#1c140c'); letter(c, 160, 38, ['関ヶ原の', '物語', ''], { h: 74, paper: '#e8dcc0' }); plate(c, 40, 118, 'よく知られた場面', '#f8e8b0'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L22', 0), S.dur), fx: 160, fy: 88 }; }
    if (b === 'L23') { battleMap(c, t, { clash: true, hl: ['小早川', '家康'], guns: after(S, t, 'L23', 4) }); if (!after(S, t, 'L23', 2)) capR(c, '動かない', 34, '#f8c8a8'); else capR(c, '鉄砲を撃ちかける', 34, '#f8c8a8'); return { z: 1.05, fx: 170, fy: 100 }; }
    field(c, t, { noon: true }); for (let i = 0; i < 5; i++) { if (Math.sin(t * 6 + i * 2.3) > 0.7) muzzleFlash(c, 180 + i * 26, 104, -1, 0.9); robe(c, ASHI_E, 184 + i * 26, 124, { s: 0.55, arm: 'reach', flip: true }); } for (let i = 0; i < 6; i++) hata(c, 14 + i * 14, 52 + (i % 2) * 6, t, i, KOBA, 0.6);
    cap(c, after(S, t, 'L24', 3) ? '――という話' : '驚いた秀秋は', 46, after(S, t, 'L24', 3) ? '#c8c8e0' : '#f8e8b0');
    return { z: 1.04, fx: 120, fy: 96 };
  }
};

/* ---- GI: the betrayal — down the hill onto Ōtani; Wakisaka turns; the west collapses; Shimazu breaks through; the Mōri never come down; "over by noon" ---- */
const GI = {
  name: '総崩れ', ch: '寝返りと総崩れ', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27']);
    if (b === 'L25') { battleMap(c, t, { clash: true, betray: sg(t, at(S, 'L25', 0), at(S, 'L25', 2) + 1), hl: after(S, t, 'L25', 3) ? ['小早川', '脇坂'] : ['小早川', '大谷'] }); if (after(S, t, 'L25', 3)) capR(c, '次々と寝返り', 34, '#f8c8a8'); return { z: 1.06, fx: 120, fy: 104 }; }
    if (b === 'L26') { battleMap(c, t, { betray: 1, collapse: sg(t, at(S, 'L26', 1), at(S, 'L26', 2) + 1), shimazu: sg(t, at(S, 'L26', 3), at(S, 'L26', 5) + 0.8), hl: after(S, t, 'L26', 3) ? ['島津'] : [] }); if (after(S, t, 'L26', 3)) arrowPath(c, [[84, 60], [140, 76], [200, 98]], sg(t, at(S, 'L26', 3), at(S, 'L26', 5)), '#f8e070', 2); capR(c, after(S, t, 'L26', 3) ? '敵中突破' : '西軍、総崩れ', 34, '#f8c8a8'); return { z: 1.04, fx: 150, fy: 96 }; }
    if (!after(S, t, 'L27', 3)) { battleMap(c, t, { betray: 1, collapse: 1, shimazu: 1, hl: ['毛利', '吉川'] }); capR(c, '最後まで動かず', 34, '#c8d8f8'); return { z: 1.06, fx: 260, fy: 104 }; }
    bgF(c, '#1c140c'); letter(c, 110, 36, ['伊達政宗へ', '昼ごろ', '戦い終わる'], { h: 108, seal: true }); plate(c, 190, 52, 'その日のうちに', '#f8e8b0'); if (after(S, t, 'L27', 6)) plate(c, 190, 80, '昼ごろ、決着', '#f8c8a8');
    return { z: 1.03, fx: 140, fy: 90 };
  }
};

/* ---- GJ: the truth of the guns — the letter of 9/17; no guns; (the pause) 63 years later; Ieyasu or Tōdō?; Hideaki's hesitation in the Kuroda records; invitations before the battle ---- */
const GJ = {
  name: '鉄砲の謎', ch: '鉄砲の話の出どころ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30', 'L31', 'L32', 'L33', 'L34']);
    if (b === 'L28') { bgF(c, '#1c140c'); letter(c, 90, 38, ['', '', ''], { h: 100 }); letter(c, 220, 44, ['', ''], { h: 94, paper: '#d8ccb0' }); cap(c, '古い書き物で、確かめる', 118); return { z: 1.03 + 0.04 * sg(t, at(S, 'L28', 0), S.dur), fx: 160, fy: 90 }; }
    if (b === 'L29' || b === 'L30') {
      bgF(c, '#1c140c'); letter(c, 110, 36, ['九月十七日', '攻めかかる時', '小早川ら裏切', '敵は崩れた'], { h: 108 }); plate(c, 200, 40, '合戦の2日後', '#f8e8b0');
      if (after(S, t, 'L29', 5)) { c.save(); c.globalAlpha = 0.35 + 0.15 * Math.sin(t * 4); R(c, 82, 40, 18, 90, '#f8e070'); c.restore(); }
      if (b === 'L30') stamp(c, t, at(S, 'L30', 0), 220, 104, '鉄砲の話は、ない', 148, '#5c5c64');
      return { z: 1.03 + 0.04 * sg(t, at(S, 'L29', 0), S.dur), fx: 130, fy: 90 };
    }
    if (b === 'L31') {
      bgF(c, '#0c0a08'); const k = sg(t, at(S, 'L31', 3), at(S, 'L31', 4) + 0.6); L(c, 50, 90, 270, 90, '#6c5c44', 2); E(c, 50, 90, 4, 4, '#c81818'); tag(c, 36, 100, '1600年 合戦', '#f4ecd8', '#5c1c14');
      if (k > 0) { L(c, 50, 90, lerp(50, 270, k), 90, '#f8e070', 2); if (k >= 1) { E(c, 270, 90, 4, 4, '#f8e070'); tag(c, 228, 100, '1663年 軍記物', '#1c1c14', '#f8e070'); plate(c, 128, 56, '63年後', '#f8e070'); } }
      if (!after(S, t, 'L31', 3)) cap(c, '松尾山への鉄砲', 46, '#c8c8e0');
      return { z: 1.02 + 0.03 * sg(t, at(S, 'L31', 0), S.dur), fx: 160, fy: 90 };
    }
    if (b === 'L32') { relChart(c, t, { 家康: [80, 110, ieyasuFace({ blink: blinkOf(t, 5) }), '徳川家康', EAST], 藤堂: [240, 110, samFace({ id: 'tt', skin: '#e0b890', kimono: '#4c4c3c', under: '#d8d4c8', pate: true, brows: 'sharp', mous: true, blink: blinkOf(t, 4) }), '藤堂高虎', '#4c4c3c'] }, [['家康', '藤堂', '？', '#5c5c4c', true]], { show: after(S, t, 'L32', 2) ? ['家康', '藤堂'] : ['家康'] }); cap(c, '撃たせたのは？', 40); if (after(S, t, 'L32', 4)) stamp(c, t, at(S, 'L32', 4), 214, 58, '書物で食い違う', 132, '#8c5c1c'); return { z: 1.03, fx: 160, fy: 92 }; }
    if (b === 'L33') { bgF(c, '#1c140c'); letter(c, 90, 40, ['徳川家', '秀秋', '迷う'], { h: 96 }); if (after(S, t, 'L33', 3)) letter(c, 220, 40, ['黒田家', '秀秋', '迷う'], { h: 96, paper: '#d8ccb0' }); if (after(S, t, 'L33', 4)) plate(c, 40, 118, 'すべてが作り話、とは言えない', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 90 }; }
    field(c, t); fog(c, t, 1 - 0.5 * sg(t, at(S, 'L34', 3), S.dur), 40, 140); for (let i = 0; i < 4; i++) hata(c, 14 + i * 14, 54 + (i % 2) * 6, t, i, KOBA, 0.6);
    if (after(S, t, 'L34', 1)) plate(c, 150, 46, '誘いは、戦いの前から', '#f8e8b0'); if (after(S, t, 'L34', 4)) plate(c, 150, 70, '霧が晴れる前から', '#f8c8a8');
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L34', 0), S.dur), fx: 120, fy: 90 };
  }
};

/* ---- GK: Mitsunari's end — the hunt; the village; "I am Ishida Mitsunari"; Ōtsu; 10/1 at Rokujō-gawara (an empty riverbank only) ---- */
const GK = {
  name: '三成の最期', ch: '三成の最期', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'I4', 'L36', 'M3', 'L37', 'M4', 'L38']);
    if (b === 'I4') { IC(c, t, { grim: true }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'M3') { MC(c, t, { eyes: 'open', bg: ['#14100c', '#3c342c'] }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'M4') { MC(c, t, { grim: true, bg: ['#1c0c08', '#4c2418'] }); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L35') { battleMap(c, t, { betray: 1, collapse: 1, shimazu: 1, labels: false }); fog(c, t, 0.3, 40, 140); capR(c, '逃げた三成たち', 34, '#f8c8a8'); return { z: 1.04, fx: 80, fy: 70 }; }
    if (b === 'L36') { village(c, t, { lit: true }); robe(c, VILL, 100, 160, { s: 0.85 }); robe(c, VILL, 130, 162, { s: 0.8, flip: true }); if (after(S, t, 'L36', 4)) robe(c, MITSU, 220, 160, { s: 0.9, flip: true }); plate(c, 40, 46, '近江の村', '#f8e8b0'); if (after(S, t, 'L36', 3)) plate(c, 40, 70, '罰を覚悟でかくまう', '#f8e8b0'); if (after(S, t, 'L36', 5)) plate(c, 176, 46, '自ら名乗り出る', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L37') { hall(c, t, { day: true }); robe(c, MITSU, 110, 160, { pose: 'sit', s: 0.95 }); if (after(S, t, 'L37', 1)) robe(c, HIDE_A, 220, 158, { s: 0.95, flip: true }); cap(c, '大津', 40); if (after(S, t, 'L37', 3)) plate(c, 160, 64, '裏切りを責める', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (!after(S, t, 'L38', 4)) { dateCard(c, t, '10月1日', '京・六条河原', { bg: '#0c0a08' }); return { z: 1.03, fx: 160, fy: 88 }; }
    riverbank(c, t); cap(c, '京・六条河原', 46, '#c8c8e0');
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L38', 4), S.dur), fx: 160, fy: 100 };
  }
};

/* ---- GL: the new order — the land redistributed (koku explained); shogun 1603; Hideaki dies two years later ---- */
const GL = {
  name: '天下の行方', ch: 'その後', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L39', 'L40']);
    if (b === 'L39') { kokuChart(c, t, S, at(S, 'L39', 8), at(S, 'L39', 10)); if (after(S, t, 'L39', 3) && !after(S, t, 'L39', 6)) plate(c, 40, 34, '石＝米のとれ高', '#c8d8f8'); else if (!after(S, t, 'L39', 3)) plate(c, 40, 34, '領地の配り直し', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 84 }; }
    if (!after(S, t, 'L40', 3)) { castle(c, t, { name: '江戸' }); for (let i = 0; i < 6; i++) hata(c, 20 + i * 18, 92 + (i % 2) * 4, t, i, EAST); cap(c, '1603年', 46); if (after(S, t, 'L40', 1)) cap(c, '征夷大将軍・江戸幕府', 70, '#f8e8b0'); return { z: 1.03, fx: 160, fy: 84 }; }
    relChart(c, t, { 秀秋: [160, 116, hideFace({ blink: blinkOf(t, 4), eyes: 'narrow' }), '小早川秀秋', KOBA] }, [], { bg: '#0c0a08' }); plate(c, 40, 40, '合戦の2年後に死去', '#c8c8e0'); if (after(S, t, 'L40', 5)) plate(c, 40, 64, '寝返りの理由は、語られず', '#f8c8a8');
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L40', 3), S.dur), fx: 160, fy: 96 };
  }
};

/* ---- GM: ending — the field in the fog; the next story (桜田門外の変) ---- */
const GM = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    field(c, t); for (let i = 0; i < 4; i++) hata(c, 14 + i * 14, 54 + (i % 2) * 6, t, i, KOBA, 0.6); fog(c, t, 0.8, 40, 140);
    if (after(S, t, 'L41', 2) && !after(S, t, 'L41', 5)) cap(c, '鉄砲は、鳴ったのか', 46, '#c8c8e0');
    if (after(S, t, 'L41', 5) && t < S.tEnd + 2) { plate(c, 40, 46, '次回', '#c8d8f8'); plate(c, 40, 70, '桜田門外の変', '#f8e8b0'); }
    return { z: 1.02 + 0.06 * sg(t, at(S, 'L41', 0), S.tEnd), fx: 120, fy: 96 };
  }
};

/* ---- short / TikTok ---- */
const SS1 = { name: '関ヶ原', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { battleMap(c, t, { clash: true }); if (after(S, t, 'S1', 1)) stamp(c, t, at(S, 'S1', 1) - 0.1, 210, 48, '関ヶ原の戦い', 112, '#c81818'); if (after(S, t, 'S1', 3)) capR(c, '昼ごろ、決着', 34, '#f8c8a8'); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 150, fy: 96 }; } };
const SST = { name: '寝返り', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { battleMap(c, t, { clash: true, betray: sg(t, at(S, 'T2', 1), at(S, 'T2', 2) + 1), hl: ['小早川'] }); if (after(S, t, 'T2', 2)) capR(c, '寝返り', 34, '#f8c8a8'); return { z: 1.06, fx: 120, fy: 104 }; } };
const SS2 = { name: '謎', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { bgF(c, '#1c140c'); letter(c, 96, 36, ['九月十七日', '攻めかかる時', '小早川ら裏切', '敵は崩れた'], { h: 108 }); for (let i = 0; i < 6; i++) TX(c, '？', i % 2 ? 12 + hash(i * 7) * 20 : 288 + hash(i * 7) * 16, 140 - fr(t * 0.12 + hash(i)) * 90, '#a89870', 16, null); if (after(S, t, 'S2', 3)) plate(c, 168, 104, '本当にあった？', '#f8c8a8'); return { z: 1.02 + 0.04 * sg(t, 0, S.dur), fx: 150, fy: 90 }; } };
