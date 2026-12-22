/* ================= 歴史 #004 桜田門外の変: scenes =================
   SCRIPT 3.5: the fight is told with the snow, the map, silhouettes and objects (the bagged sword, the palanquin).
   No wounds, no blood, no bodies, no beheading shown. */
const NaC = (c, t, o = {}) => closeUp(c, t, naoFace({ blink: blinkOf(t, 5), grim: o.grim, eyes: o.eyes }), { bg: o.bg || ['#140c0c', '#4c2c28'] });
const NrC = (c, t, o = {}) => closeUp(c, t, nariFace({ blink: blinkOf(t, 6), grim: o.grim }), { bg: o.bg || ['#0c1018', '#2c3c4c'] });
const OgC = (c, t) => closeUp(c, t, ogaFace({ blink: blinkOf(t, 4) }), { bg: ['#1c2028', '#8c94a0'], spk: 'ogawara' });
const UtC = (c, t) => closeUp(c, t, utsuFace({ blink: blinkOf(t, 5) }), { bg: ['#14100a', '#3c3424'] });
// a time card at the top right: big time + a small note under it
function yearFlash(c, t, t0, big, x, y, sub) { if (t < t0) return; const e = eOut(sg(t, t0, t0 + 0.35)); y = Math.max(y, 44); x = Math.min(x, 226); c.save(); c.globalAlpha = e; R(c, x, y, 86, sub ? 46 : 24, '#141008'); R(c, x + 2, y + 2, 82, sub ? 42 : 20, '#2c2418'); TX(c, big, x + 8, y + 4, '#f8e070', 16, null); if (sub) TX(c, sub, x + 8, y + 24, '#f4ecd8', 12, null); c.restore(); }
// two bars: the attackers against the guard
function forceBars(c, t, a, b, o = {}) { bgF(c, '#1c140c'); R(c, 40, 52, 240, 96, '#2c2418'); L(c, 60, 124, 270, 124, '#a89870', 1); [['襲撃', a, MITO], ['行列', b, HIK]].forEach(([n, v, col], i) => { const x = 96 + i * 100, h = Math.max(2, v / 60 * 56 * Math.min(1, (o.k == null ? 1 : o.k))); R(c, x, 124 - h, 44, h, col); R(c, x, 124 - h, 44, 2, '#f4ecd8'); tag(c, x + 10, 127, n, '#f4ecd8', '#2c2018'); const s = (o.lbl || [])[i]; if (s) { const sp = textSpr(s, 12, '#f8e8b0'); R(c, x + 22 - sp.width / 2 - 2, 124 - h - 16, sp.width + 4, 15, '#000'); c.drawImage(sp, x + 22 - sp.width / 2, 124 - h - 15); } }); }
// a row of portrait cards (faces with names under), shown one by one
function faceRow(c, t, list, o = {}) { const n = list.length, gap = o.gap || 64, x0 = 160 - (n - 1) * gap / 2, y = o.y || 96; list.forEach(([face, name, col, t0], i) => { if (t0 != null && t < t0) return; const e = t0 == null ? 1 : eOut(sg(t, t0, t0 + 0.3)), x = x0 + i * gap; c.save(); c.globalAlpha = e; R(c, x - 24, y - 44, 48, 48, col || '#3c3428'); c.drawImage(face, 0, 0, 48, 48, x - 23, y - 43, 46, 46); const s = textSpr(name, 12, '#f4ecd8'); R(c, x - s.width / 2 - 3, y + 6, s.width + 6, 15, col || '#3c3428'); c.drawImage(s, x - s.width / 2, y + 7); c.restore(); }); }
// lamp-lit room at night (an inn): o.n figures seated in a row as silhouettes
function innNight(c, t, o = {}) { hall(c, t, {}); dim(c, 0.35, '#0c0806'); glow(c, 160, 100, 140, 70, '#f8c870', 0.18); for (let i = 0; i < (o.n || 0); i++) { const x = 34 + i * (252 / Math.max(1, o.n - 1)), y = 156 + (i % 2) * 4; robeSil(c, i % 3 === 2 ? RONIN_S : RONIN, x, y, { pose: 'sit', s: 0.9, rim: '#f8c870', dark: '#140c08' }); } }

/* ---- OZ: the opening (連絡44 template): the result → the question → three promises ---- */
const OZ = {
  name: '桜田門外', ch: '桜田門外', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2']);
    if (b === 'O1') {
      if (!after(S, t, 'O1', 2)) { dateCard(c, t, '3月3日', '1860年　江戸', { era: '安政7年' }); snowF(c, t, 30, 0.7); return { z: 1.03 + 0.03 * sg(t, 0, at(S, 'O1', 2)), fx: 160, fy: 88 }; }
      if (!after(S, t, 'O1', 5)) { gateView(c, t, { proc: sg(t, at(S, 'O1', 2), at(S, 'O1', 5) + 1.5) * 0.6 }); snowF(c, t, 60); if (after(S, t, 'O1', 4)) tag(c, 214, 40, '桜田門', '#f4ecd8', '#3c2c1c'); return { z: 1.04 + 0.04 * sg(t, at(S, 'O1', 2), at(S, 'O1', 5)), fx: 160, fy: 110 }; }
      NaC(c, t); stamp(c, t, at(S, 'O1', 6) - 0.1, 236, 60, '大老 井伊直弼', 130, HIK);
      return { z: 1.03, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'O2', 4)) { bgF(c, '#1c140c'); faceRow(c, t, [[kaneFace({ blink: blinkOf(t, 3) }), '水戸を抜けた者', MITO, at(S, 'O2', 1) - 0.2], [ariFace({ blink: blinkOf(t, 4) }), '薩摩藩士', '#5c4c2c', at(S, 'O2', 2) - 0.2]], { gap: 110, y: 104 }); if (after(S, t, 'O2', 3)) plate(c, 112, 44, 'あわせて18人', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (!after(S, t, 'O2', 7)) { forceBars(c, t, 18, 60, { lbl: ['18人', '60人ほど'] }); if (after(S, t, 'O2', 5)) plate(c, 40, 44, 'わずか数分で崩れた？', '#f8c8a8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'O2', 4), at(S, 'O2', 7)), fx: 160, fy: 96 }; }
    bgF(c, '#1c140c'); glow(c, 160, 90, 120, 70, '#c8d8f8', 0.10); snowF(c, t, 20, 0.5);
    const items = [['一', '大老と、安政の大獄', 7], ['二', '雪の朝の、数分', 8], ['三', '隠された、死', 8]];
    items.forEach(([n, tx, k], i) => { const t0 = at(S, 'O2', k) + (i === 2 ? 1.0 : 0); if (t > t0 - 0.3) { const e = eOut(sg(t, t0 - 0.3, t0)), y = 46 + i * 32; c.save(); c.globalAlpha = e; R(c, 60, y - 4, 26, 24, '#8c1c14'); TX(c, n, 65, y, '#f4ecd8', 16, null); plate(c, 96, y, tx, i === 2 ? '#f8c8a8' : '#f8e8b0'); c.restore(); } });
    return { z: 1.02, fx: 160, fy: 96 };
  }
};

/* ---- OA: Naosuke becomes tairō (1858); two problems; the heir dispute ---- */
const OA = {
  name: '大老 井伊直弼', ch: '大老 井伊直弼', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L1') {
      if (!after(S, t, 'L1', 2)) { mapJP(c, t, { marks: [[150, 108, '彦根', HIK], [226, 96, '江戸', '#5c1c14']] }); yearFlash(c, t, at(S, 'L1', 0), '1858年', 210, 44, '安政5年4月'); return { z: 1.1, fx: 180, fy: 100 }; }
      NaC(c, t); plate(c, 10, 60, '彦根藩主', '#f8c8a8'); plate(c, 10, 84, '井伊直弼', '#f8c8a8'); // 連絡102: left of the face, clear of the topknot if (after(S, t, 'L1', 4)) stamp(c, t, at(S, 'L1', 4) - 0.1, 236, 70, '大老', 64, HIK);
      return { z: 1.03 + 0.03 * sg(t, at(S, 'L1', 2), lastSe(S)), fx: 160, fy: 96 };
    }
    if (b === 'L2') {
      castle(c, t, { name: '江戸城' }); dim(c, 0.35, '#1c140c');
      const k1 = after(S, t, 'L2', 2), k2 = after(S, t, 'L2', 5);
      if (k1) { R(c, 44, 56, 108, 64, '#141008'); R(c, 46, 58, 104, 60, '#2c2418'); TX(c, '一', 54, 62, '#f8e070', 16, null); TX(c, 'あとつぎ', 74, 62, '#f4ecd8', 16, null); if (after(S, t, 'L2', 3)) TX(c, '13代 家定', 58, 90, '#c8c8e0', 12, null); }
      if (k2) { R(c, 168, 56, 112, 64, '#141008'); R(c, 170, 58, 108, 60, '#2c2418'); TX(c, '二', 178, 62, '#f8e070', 16, null); TX(c, '通商条約', 198, 62, '#f4ecd8', 16, null); if (after(S, t, 'L2', 6)) TX(c, 'アメリカと', 184, 90, '#c8c8e0', 12, null); }
      if (!k1) plate(c, 92, 44, '二つの難問', '#f8e8b0');
      return { z: 1.02, fx: 160, fy: 96 };
    }
    const sh = []; if (after(S, t, 'L3', 1)) sh.push('慶喜'); if (after(S, t, 'L3', 2)) sh.push('慶福');
    relChart(c, t, { 慶喜: [96, 96, keiFace({ blink: blinkOf(t, 5) }), '一橋慶喜 21歳', '#4c3c5c'], 慶福: [224, 96, tomiFace({ blink: blinkOf(t, 3) }), '徳川慶福 12歳', '#5c4c2c'] }, [['慶喜', '慶福', '', '#a89870', true]], { show: sh });
    if (!after(S, t, 'L3', 5)) plate(c, 112, 44, 'あとつぎ争い', '#f8e8b0');
    if (after(S, t, 'L3', 1)) tag(c, 72, 132, '一橋派', '#f4ecd8', '#4c3c5c');
    if (after(S, t, 'L3', 3)) tag(c, 204, 132, '南紀派', '#f4ecd8', '#5c4c2c');
    if (after(S, t, 'L3', 4)) { stamp(c, t, at(S, 'L3', 4) - 0.1, 276, 100, '決定', 56, HIK); c.save(); c.globalAlpha = 0.5; R(c, 60, 62, 72, 86, '#1c140c'); c.restore(); }
    if (after(S, t, 'L3', 5)) plate(c, 156, 44, 'のちの14代 家茂', '#f8e070');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};
OA.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L1', 0), 'thud'); ev(at(S, 'L1', 4) - 0.1, 'stamp'); ev(at(S, 'L1', 4) + 0.2, 'toll'); ev(at(S, 'L2', 2), 'tick'); ev(at(S, 'L2', 5), 'tick'); ev(at(S, 'L3', 1), 'whoosh'); ev(at(S, 'L3', 2), 'whoosh'); ev(at(S, 'L3', 4) - 0.1, 'stamp'); };

/* ---- OB: the treaty without imperial sanction; Nariaki storms the castle ---- */
const OB = {
  name: '勅許なき条約', ch: '勅許なき条約', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    if (b === 'L4') {
      bgF(c, '#1c140c'); letter(c, 160, 36, ['日米修好', '通商条約'], { h: 104, seal: after(S, t, 'L4', 3) }); yearFlash(c, t, at(S, 'L4', 0), '6月19日', 226, 44, '安政5年');
      if (after(S, t, 'L4', 2)) stamp(c, t, at(S, 'L4', 2), 90, 70, '勅許なし', 96, '#c81818');
      return { z: 1.03 + 0.04 * sg(t, at(S, 'L4', 0), lastSe(S)), fx: 160, fy: 90 };
    }
    if (!after(S, t, 'L5', 2)) { NrC(c, t, { grim: true }); plate(c, 40, 44, '前の水戸藩主　徳川斉昭', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (!after(S, t, 'L5', 5)) { hall(c, t, { day: true }); robe(c, NARI, 90, 168, { arm: 'point', s: 1.4 }); robe(c, RONIN, 54, 168, { s: 1.3, arm: 'clasp' }); robe(c, NAO, 232, 168, { pose: 'sit', s: 1.4, flip: true }); plate(c, 40, 44, '決まりの日ではないのに', '#f8e8b0'); if (after(S, t, 'L5', 3)) plate(c, 120, 68, '天皇の意に背く！', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    NaC(c, t, { grim: true }); plate(c, 40, 44, 'のちに、処分', '#f8c8a8');
    return { z: 1.03 + 0.03 * sg(t, at(S, 'L5', 5), lastSe(S)), fx: 160, fy: 96 };
  }
};
OB.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L4', 0), 'type'); ev(at(S, 'L4', 2) - 0.05, 'stamp'); ev(at(S, 'L4', 3), 'thud'); ev(at(S, 'L5', 2), 'step'); ev(at(S, 'L5', 3), 'excl'); ev(at(S, 'L5', 6), 'gavel'); };

/* ---- OC: the secret edict to Mito (Bogo no Mitchoku); the Ansei purge ---- */
const OC = {
  name: '戊午の密勅', ch: '戊午の密勅', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7']);
    if (b === 'L6') {
      bgF(c, '#1c140c'); const box = (x, y, txt, col) => { R(c, x - 40, y - 12, 80, 26, '#141008'); R(c, x - 38, y - 10, 76, 22, col); const s = textSpr(txt, 16, '#f4ecd8'); c.drawImage(s, x - s.width / 2, y - 9); };
      box(160, 52, '朝廷', '#6c2c5c'); box(80, 132, '幕府', '#3c3c48'); box(240, 132, '水戸藩', MITO);
      yearFlash(c, t, at(S, 'L6', 0), '8月', 226, 44, '安政5年');
      if (after(S, t, 'L6', 2)) { c.save(); c.globalAlpha = 0.5; L(c, 140, 66, 94, 118, '#a89870', 2); c.restore(); const e = sg(t, at(S, 'L6', 2), at(S, 'L6', 2) + 0.4); if (e > 0) { L(c, 104, 82, 128, 102, '#c81818', 3); L(c, 128, 82, 104, 102, '#c81818', 3); } }
      if (after(S, t, 'L6', 3)) arrowPath(c, [[176, 66], [226, 116]], sg(t, at(S, 'L6', 3), at(S, 'L6', 4)), '#f8e070', 3);
      if (after(S, t, 'L6', 5)) stamp(c, t, at(S, 'L6', 5) - 0.1, 236, 100, '戊午の密勅', 108, '#8c1c5c');
      if (after(S, t, 'L6', 8)) plate(c, 40, 76, '前代未聞', '#f8c8a8');
      return { z: 1.02, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'L7', 2)) { NaC(c, t, { grim: true, eyes: 'open' }); plate(c, 40, 44, '水戸のたくらみ？', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 96 }; }
    if (!after(S, t, 'L7', 4)) { hall(c, t, {}); dim(c, 0.4, '#0c0806'); for (let i = 0; i < 9; i++) { const k = sg(t, at(S, 'L7', 2) - 0.6 + i * 0.15, at(S, 'L7', 2) - 0.6 + i * 0.15 + 0.3); if (k <= 0) continue; c.save(); c.globalAlpha = k; robeSil(c, i % 2 ? RONIN : SIDE, 40 + i * 30, 168, { pose: 'kneel', s: 1, rim: '#c8a868', dark: '#140c08' }); c.restore(); } if (after(S, t, 'L7', 3)) stamp(c, t, at(S, 'L7', 3) - 0.1, 160, 70, '安政の大獄', 120, '#c81818'); return { z: 1.03, fx: 160, fy: 110 }; }
    bgF(c, '#1c140c'); const n = Math.round(100 * sg(t, at(S, 'L7', 4), at(S, 'L7', 6))); for (let i = 0; i < n; i++) { const x = 44 + (i % 20) * 12, y = 58 + Math.floor(i / 20) * 16; R(c, x, y, 8, 12, i % 7 === 0 ? '#c8a868' : '#8c7c64'); R(c, x + 2, y + 1, 4, 3, '#e0c8a0'); }
    if (after(S, t, 'L7', 6)) plate(c, 104, 136, '100人以上', '#f8e070');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};
OC.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L6', 0), 'toll'); ev(at(S, 'L6', 2), 'snap'); ev(at(S, 'L6', 3), 'whoosh'); ev(at(S, 'L6', 5) - 0.1, 'stamp'); ev(at(S, 'L7', 2), 'step'); ev(at(S, 'L7', 3) - 0.1, 'stamp'); ev(at(S, 'L7', 3) + 0.2, 'slam'); ev(at(S, 'L7', 6), 'tick'); };

/* ---- OD: Mito is punished; the edict must be returned; the plotters ---- */
const OD = {
  name: '水戸の者たち', ch: '水戸の者たち', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9']);
    if (b === 'L8') {
      if (!after(S, t, 'L8', 3)) { bgF(c, '#140c08'); yearFlash(c, t, at(S, 'L8', 0), '1859年', 210, 44, '安政6年8月'); letter(c, 120, 40, ['水戸藩家老', '安島帯刀'], { h: 100 }); if (after(S, t, 'L8', 2)) plate(c, 160, 100, '切腹', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 90 }; }
      if (!after(S, t, 'L8', 5)) { NrC(c, t, { grim: true }); stamp(c, t, at(S, 'L8', 4), 250, 64, '永蟄居', 96, '#5c5c64'); return { z: 1.03, fx: 160, fy: 96 }; }
      bgF(c, '#1c140c'); letter(c, 220, 40, ['密勅を', '返せ'], { h: 96, seal: true }); arrowPath(c, [[180, 90], [80, 90]], sg(t, at(S, 'L8', 5), at(S, 'L8', 7)), '#c81818', 3); tag(c, 54, 108, '水戸藩', '#f4ecd8', MITO); tag(c, 150, 44, '幕府', '#f4ecd8', '#3c3c48');
      return { z: 1.03, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'L9', 3)) { bgF(c, '#0c0c14'); glow(c, 240, 50, 90, 40, '#8c9cc8', 0.25); for (let i = 0; i < 6; i++) robeSil(c, RONIN, 50 + i * 44, 170, { s: 1.1, rim: '#7c8cb8', dark: '#0a0a10', arm: i === 2 ? 'point' : null }); plate(c, 40, 44, '返すことに、強く反対', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    bgF(c, '#0c0c14'); faceRow(c, t, [[kaneFace({ blink: blinkOf(t, 3) }), '金子孫二郎', MITO, at(S, 'L9', 3) - 0.2], [takaFace({ blink: blinkOf(t, 5) }), '高橋多一郎', MITO, at(S, 'L9', 4) - 0.2], [sekiFace({ blink: blinkOf(t, 6) }), '関鉄之介', MITO, at(S, 'L9', 5) - 0.2], [ariFace({ blink: blinkOf(t, 4) }), '有村次左衛門', '#5c4c2c', at(S, 'L9', 7) - 0.2]], { gap: 72, y: 96 });
    if (after(S, t, 'L9', 7)) tag(c, 242, 124, '薩摩', '#f4ecd8', '#5c4c2c');
    if (after(S, t, 'L9', 8)) plate(c, 96, 136, '直弼を討つ計画', '#f8c8a8');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};
OD.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L8', 0), 'toll'); ev(at(S, 'L8', 4) - 0.05, 'stamp'); ev(at(S, 'L8', 5), 'whoosh'); ev(at(S, 'L9', 0), 'wind', 3); ev(at(S, 'L9', 3), 'tick'); ev(at(S, 'L9', 4), 'tick'); ev(at(S, 'L9', 5), 'tick'); ev(at(S, 'L9', 7), 'tick'); ev(at(S, 'L9', 8), 'sting'); };

/* ---- OE: into Edo in secret; the decision at Yamazaki-ya; the Hinamatsuri question; the farewell night ---- */
const OE = {
  name: '決行の日', ch: '決行の日', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12']);
    if (b === 'L10') {
      mapJP(c, t, { marks: [[244, 84, '', MITO], [226, 96, '', '#5c1c14']] }); tag(c, 252, 72, '水戸', '#f4ecd8', MITO); tag(c, 234, 100, '江戸', '#f4ecd8', '#5c1c14'); arrowPath(c, [[244, 84], [238, 92], [228, 96]], sg(t, at(S, 'L10', 1), at(S, 'L10', 3)), MITO, 2);
      yearFlash(c, t, at(S, 'L10', 0), '1860年', 40, 44, '安政7年2月');
      if (after(S, t, 'L10', 4)) { const n = Math.min(5, Math.floor(sg(t, at(S, 'L10', 4), at(S, 'L10', 6) + 0.6) * 6)); R(c, 50, 120, 180, 26, '#140c08'); for (let i = 0; i < n; i++) { R(c, 56 + i * 34, 124, 26, 18, '#3c2c1c'); R(c, 58 + i * 34, 126, 22, 8, '#f8c870'); } plate(c, 40, 96, '宿を、何度も変えて', '#f8e8b0'); }
      return { z: 1.2 + 0.06 * sg(t, at(S, 'L10', 0), lastSe(S)), fx: 220, fy: 100 };
    }
    if (b === 'L11') {
      if (!after(S, t, 'L11', 3)) { innNight(c, t, { n: 0 }); robe(c, RONIN, 160, 170, { pose: 'sit', s: 1.5, arm: 'point' }); yearFlash(c, t, at(S, 'L11', 0), '3月1日', 210, 44, '日本橋　山崎屋'); plate(c, 40, 44, '金子孫二郎', '#c8d8f8'); return { z: 1.04, fx: 160, fy: 110 }; }
      if (!after(S, t, 'L11', 5)) { dateCard(c, t, '3月3日', '決行', { era: '安政7年' }); return { z: 1.04, fx: 160, fy: 88 }; }
      edoMap(c, t, { hl: ['彦根藩邸', '桜田門'] }); stamp(c, t, at(S, 'L11', 6) - 0.1, 236, 74, '討つ', 56, '#c81818');
      return { z: 1.1, fx: 180, fy: 96 };
    }
    castle(c, t, { name: '江戸城' }); for (let i = 0; i < 5; i++) { const k = fr(t * 0.08 + i / 5); procession(c, t, lerp(-80, 420, k), 150 + (i % 2) * 6, { s: 0.55, n: 8 }); }
    if (after(S, t, 'L12', 1)) plate(c, 40, 44, 'ひな祭り', '#f8c8e0');
    if (after(S, t, 'L12', 4)) plate(c, 40, 68, '大名がそろって登城', '#f8e8b0');
    if (after(S, t, 'L12', 6)) { dim(c, 0.35 * sg(t, at(S, 'L12', 6), at(S, 'L12', 6) + 0.6)); plate(c, 120, 100, 'なぜ、この朝を？', '#f8c8a8'); }
    return { z: 1.03, fx: 160, fy: 110 };
  }
};
OE.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L10', 1), 'step'); ev(at(S, 'L10', 4), 'door'); ev(at(S, 'L10', 5), 'door'); ev(at(S, 'L11', 0), 'creak'); ev(at(S, 'L11', 3), 'heart'); ev(at(S, 'L11', 6) - 0.1, 'stamp'); ev(at(S, 'L12', 1), 'shine'); ev(at(S, 'L12', 6), 'sting'); };

/* ---- OF: the farewell drinking at Sagami-ya; the papers leaving the clan ---- */
const OF = {
  name: '別れの夜', ch: '別れの夜', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L13x']);
    if (b === 'L13') { const n = after(S, t, 'L13', 3) ? 9 : 5; innNight(c, t, { n }); yearFlash(c, t, at(S, 'L13', 0), '3月2日', 210, 44, '品川　相模屋'); if (after(S, t, 'L13', 3)) plate(c, 40, 44, '18人が、そろう', '#f8e8b0'); if (after(S, t, 'L13', 5)) plate(c, 40, 68, '最初で、最後の夜', '#f8c8a8'); return { z: 1.03 + 0.05 * sg(t, at(S, 'L13', 0), lastSe(S)), fx: 160, fy: 120 }; }
    bgF(c, '#140c08'); glow(c, 160, 90, 110, 60, '#f8c870', 0.12); for (let i = 0; i < 4; i++) { const k = eOut(sg(t, at(S, 'L13x', 0) + i * 0.3, at(S, 'L13x', 0) + i * 0.3 + 0.4)); if (k <= 0) continue; c.save(); c.globalAlpha = k; letter(c, 70 + i * 60, 44 + (i % 2) * 8, ['籍を', '抜く願い'], { h: 84 }); c.restore(); }
    if (after(S, t, 'L13x', 2)) plate(c, 40, 140, '夜明けまでに', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 96 };
  }
};
OF.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L13', 0), 'creak'); ev(at(S, 'L13', 3), 'drip'); ev(at(S, 'L13', 5), 'toll'); ev(at(S, 'L13x', 0), 'type'); };

/* ---- OG: the snow morning; the onlookers with bukan ---- */
const OG = {
  name: '雪の朝', ch: '雪の朝', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15']);
    if (b === 'L14') { const k = sg(t, at(S, 'L14', 1), at(S, 'L14', 4)); gateView(c, t, { dawn: k < 0.5 }); snowF(c, t, 30 + Math.round(60 * k)); dim(c, 0.4 * (1 - k), '#1c2030'); yearFlash(c, t, at(S, 'L14', 0), '3月3日', 40, 44, '安政7年'); return { z: 1.04 + 0.05 * k, fx: 160, fy: 110 }; }
    if (!after(S, t, 'L15', 3)) { gateView(c, t, { crowd: true }); snowF(c, t, 70); plate(c, 40, 44, '行列を見物する人々', '#f8e8b0'); return { z: 1.06, fx: 120, fy: 120 }; }
    if (!after(S, t, 'L15', 6)) { bgF(c, '#2c3038'); snowF(c, t, 40, 0.6); bukan(c, 160, 60, { label: true }); if (after(S, t, 'L15', 4)) plate(c, 40, 132, '家紋や、供の姿', '#f8e8b0'); return { z: 1.06 + 0.06 * sg(t, at(S, 'L15', 3), at(S, 'L15', 6)), fx: 160, fy: 92 }; }
    gateView(c, t, { crowd: true }); robe(c, RONIN, 186, 164, { arm: 'reach', s: 1.2 }); robe(c, RONIN, 150, 166, { s: 1.2 }); snowF(c, t, 70);
    if (after(S, t, 'L15', 8)) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4); L(c, 140, 104, 200, 104, '#c81818', 1); c.restore(); plate(c, 40, 44, '見物人のふり', '#f8c8a8'); }
    return { z: 1.1, fx: 170, fy: 120 };
  }
};
OG.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L14', 0), 'wind', 6); ev(at(S, 'L15', 3), 'type'); ev(at(S, 'L15', 6), 'heart'); };

/* ---- OH: the drum, the gate opens; sixty men; rain capes and sword bags; the warnings ---- */
const OH = {
  name: '行列', ch: '雨合羽と柄袋', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L18x']);
    if (b === 'L16') {
      if (!after(S, t, 'L16', 2)) { castle(c, t, { name: '江戸城' }); snowF(c, t, 60); yearFlash(c, t, at(S, 'L16', 0), '午前8時', 40, 44, '登城の太鼓'); return { z: 1.04, fx: 160, fy: 96 }; }
      edoMap(c, t, { snow: true, hl: ['彦根藩邸', '桜田門'], dot: 0.05 * sg(t, at(S, 'L16', 3), at(S, 'L16', 4) + 1) }); yearFlash(c, t, at(S, 'L16', 2), '午前9時', 40, 98, 'ごろ');
      if (after(S, t, 'L16', 5)) { counter(c, 186, 50, '供の数', 'およそ60人'); }
      return { z: 1.12, fx: 120, fy: 90 };
    }
    if (b === 'L17') {
      if (!after(S, t, 'L17', 2)) { gateView(c, t, {}); procession(c, t, 120 + t * 4 % 40, 176, { s: 1.5, n: 5 }); snowF(c, t, 80); plate(c, 40, 44, '雨合羽', '#f8e8b0'); return { z: 1.06, fx: 120, fy: 130 }; }
      snowBg(c, t); snowF(c, t, 40, 0.8); swordBag(c, 170, 100, { s: 1.4, sheath: after(S, t, 'L17', 2) });
      if (after(S, t, 'L17', 2)) plate(c, 40, 44, '柄袋・鞘袋', '#f8e8b0'); if (after(S, t, 'L17', 4)) stamp(c, t, at(S, 'L17', 4), 230, 132, 'すぐ抜けない', 120, '#c81818');
      return { z: 1.04 + 0.05 * sg(t, at(S, 'L17', 2), lastSe(S)), fx: 170, fy: 100 };
    }
    if (b === 'L18') {
      if (!after(S, t, 'L18', 5)) { bgF(c, '#1c140c'); for (let i = 0; i < 3; i++) { const t0 = at(S, 'L18', 3) + i * 0.4; if (t < t0 - 0.2) continue; letter(c, 90 + i * 70, 72 + (i % 2) * 4, ['怪しい者', 'あり'], { h: 72 }); } plate(c, 40, 44, '前から届いていた知らせ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 90 }; }
      if (!after(S, t, 'L18', 7)) { bgF(c, '#0c0c14'); letter(c, 160, 40, ['警告'], { h: 88, seal: true }); yearFlash(c, t, at(S, 'L18', 5), '夜明け前', 210, 44); return { z: 1.06, fx: 160, fy: 90 }; }
      NaC(c, t); stamp(c, t, at(S, 'L18', 8), 232, 128, '護衛は増やさない', 150, '#5c5c64');
      return { z: 1.03 + 0.04 * sg(t, at(S, 'L18', 7), lastSe(S)), fx: 160, fy: 96 };
    }
    NaC(c, t, { eyes: 'shut' }); plate(c, 40, 44, '守りを厚くすれば', '#f8e8b0'); if (after(S, t, 'L18x', 2)) plate(c, 40, 68, '迷いがあると見られる', '#f8c8a8');
    return { z: 1.06, fx: 160, fy: 96 };
  }
};
OH.sfx = (S, ev0) => { const ev = EV(ev0); for (let k = 0; k < 4; k++) ev(at(S, 'L16', 0) + 0.3 + k * 0.55, 'thud'); ev(at(S, 'L16', 3), 'door'); steps(ev, at(S, 'L16', 4), 6, 0.45); ev(at(S, 'L17', 0), 'wind', 3); ev(at(S, 'L17', 2), 'close'); ev(at(S, 'L17', 4), 'stamp'); ev(at(S, 'L18', 3), 'type'); ev(at(S, 'L18', 6), 'excl'); ev(at(S, 'L18', 8), 'stamp'); };

/* ---- OI: Utsugi finds the open letter — and the news comes ---- */
const OI = {
  name: '開かれた手紙', ch: '開かれた手紙', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    if (!after(S, t, 'L19', 2)) { UtC(c, t); plate(c, 40, 44, '側役　宇津木左近', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (!after(S, t, 'L19', 6)) { hall(c, t, { day: true }); R(c, 100, 140, 120, 30, '#5c3c24'); R(c, 100, 136, 120, 6, '#6c4c2c'); letter(c, 160, 64, ['水戸の浪士', '襲撃を', '企てる'], { h: 76 }); if (after(S, t, 'L19', 4)) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6); R(c, 116, 62, 88, 2, '#c81818'); c.restore(); } return { z: 1.06 + 0.06 * sg(t, at(S, 'L19', 2), at(S, 'L19', 6)), fx: 160, fy: 100 }; }
    if (!after(S, t, 'L19', 8)) { hall(c, t, { day: true }); robe(c, SIDE, 120, 168, { s: 1.5, arm: 'point' }); plate(c, 40, 44, '護衛を増やそう…', '#f8e8b0'); return { z: 1.04, fx: 140, fy: 110 }; }
    hall(c, t, { day: true }); robe(c, SIDE, 120, 168, { s: 1.5, flip: true }); robe(c, BEARER, 250 - 60 * sg(t, at(S, 'L19', 8), at(S, 'L19', 9)), 168, { s: 1.5, flip: true, arm: 'reach', f: Math.floor(t * 8) % 4 }); dim(c, 0.2);
    if (after(S, t, 'L19', 9)) stamp(c, t, at(S, 'L19', 9), 160, 70, '知らせ', 72, '#c81818');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};
OI.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L19', 2), 'creak'); ev(at(S, 'L19', 3), 'type'); ev(at(S, 'L19', 4), 'heart'); ev(at(S, 'L19', 8), 'step'); ev(at(S, 'L19', 9), 'slam'); ev(at(S, 'L19', 9) + 0.2, 'sting'); };
OI.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L19', 8), S.dur + 1]; };

/* ---- OJ: the attack — Mori's feigned petition, the pistol, the rush from four sides ---- */
const OJ = {
  name: '一発の銃声', ch: '一発の銃声', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22']);
    if (b === 'L20') {
      if (!after(S, t, 'L20', 2)) { edoMap(c, t, { snow: true, hl: ['杵築藩邸', '桜田門'], route: 1, dot: lerp(0.2, 0.55, sg(t, at(S, 'L20', 0), at(S, 'L20', 2))) }); return { z: 1.2, fx: 170, fy: 104 }; }
      gateView(c, t, {}); procession(c, t, 250, 176, { s: 1.4, n: 4 }); snowF(c, t, 80);
      const k = sg(t, at(S, 'L20', 2), at(S, 'L20', 3)); robeSil(c, RONIN, lerp(330, 286, k), 176, { s: 1.4, flip: true, arm: after(S, t, 'L20', 3) ? 'up' : 'reach', rim: '#e8ecf4', dark: '#1c1c24' });
      plate(c, 40, 44, '訴えを装った森五六郎', '#c8d8f8');
      return { z: 1.06, fx: 200, fy: 130 };
    }
    if (b === 'L21') {
      const tg = at(S, 'L21', 2) - 0.15;
      if (t < tg) { gateView(c, t, {}); procession(c, t, 250, 176, { s: 1.4, n: 6 }); snowF(c, t, 80); plate(c, 40, 44, '前へ、注意が集まる', '#f8e8b0'); return { z: 1.04 + 0.08 * sg(t, at(S, 'L21', 0), tg), fx: 160, fy: 130 }; }
      if (t < tg + 0.12) { R(c, 0, 0, W, H, '#f4f6fa'); return { z: 1.1, fx: 160, fy: 120 }; }
      if (!after(S, t, 'L21', 4)) { snowBg(c, t); snowF(c, t, 60); kago(c, 160, 150, 2.2, { snow: true }); for (let i = 0; i < 6; i++) { const u = fr((t - tg) * 0.3 + i / 6); c.save(); c.globalAlpha = 0.5 * (1 - u); E(c, 90 - u * 20, 80 - u * 30, 6 + u * 10, 4 + u * 6, '#8c8c94'); c.restore(); } if (after(S, t, 'L21', 3)) plate(c, 40, 44, '合図のピストル', '#f8c8a8'); return { z: 1.06, fx: 160, fy: 110 }; }
      bgF(c, '#2c2c34'); snowF(c, t, 40, 0.6); kago(c, 160, 150, 2.2, { snow: true }); dim(c, 0.3); plate(c, 40, 44, '直弼は動けなくなった', '#f8e8b0'); if (after(S, t, 'L21', 6)) plate(c, 40, 68, 'と考えられている', '#c8c8e0');
      return { z: 1.06 + 0.04 * sg(t, at(S, 'L21', 4), lastSe(S)), fx: 160, fy: 110 };
    }
    if (!after(S, t, 'L22', 3)) { edoMap(c, t, { snow: true, hl: ['杵築藩邸', '桜田門'], route: 1, dot: 0.55, attack: sg(t, at(S, 'L22', 1), at(S, 'L22', 2) + 0.6) }); if (after(S, t, 'L22', 2)) stamp(c, t, at(S, 'L22', 2), 104, 88, '四方から', 88, MITO); return { z: 1.24, fx: 172, fy: 108 }; }
    snowBg(c, t); snowF(c, t, 70); kago(c, 160, 150, 2.0, { snow: true }); const k = sg(t, at(S, 'L22', 3), at(S, 'L22', 4) + 0.8); robe(c, BEARER, lerp(110, 20, k), 172, { s: 1.4, flip: true, f: Math.floor(t * 10) % 4 }); robe(c, BEARER, lerp(214, 300, k), 172, { s: 1.4, f: Math.floor(t * 10 + 2) % 4 });
    if (after(S, t, 'L22', 4)) plate(c, 40, 44, 'かつぐ者の多くは逃げた', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 120 };
  }
};
OJ.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L20', 0), 'wind', 3); steps(ev, at(S, 'L20', 0), 6, 0.45); ev(at(S, 'L20', 2), 'step'); ev(at(S, 'L20', 3), 'clang'); ev(at(S, 'L21', 2) - 0.15, 'gun'); ev(at(S, 'L21', 3), 'heart'); ev(at(S, 'L22', 1), 'whoosh'); ev(at(S, 'L22', 2), 'stamp'); ev(at(S, 'L22', 3), 'step'); ev(at(S, 'L22', 4), 'thud'); };
OJ.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L21', 2) - 0.6, at(S, 'L21', 4)]; };

/* ---- OK: swords in bags; Kasai with two swords ---- */
const OK = {
  name: '袋をかけた刀', ch: '袋をかけた刀', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L24']);
    if (b === 'L23') {
      if (!after(S, t, 'L23', 2)) { snowBg(c, t); snowF(c, t, 50); const sh = Math.sin(t * 22) * 1.5 * sg(t, at(S, 'L23', 0), at(S, 'L23', 1)); swordBag(c, 170 + sh, 100, { s: 1.4, sheath: true }); plate(c, 40, 44, 'すぐには抜けない', '#f8c8a8'); return { z: 1.06, fx: 170, fy: 100 }; }
      gateView(c, t, {}); snowF(c, t, 90); dim(c, 0.25, '#2c3040');
      for (let i = 0; i < 4; i++) { const x = 70 + i * 60, sw = Math.sin(t * 5 + i * 1.7); robeSil(c, i % 2 ? GUARD : RONIN, x + sw * 3, 170, { s: 1.4, flip: i % 2 === 0, arm: sw > 0 ? 'up' : 'reach', rim: '#e8ecf4', dark: '#14141c' }); }
      plate(c, 40, 44, '鞘のまま、素手で', '#f8e8b0');
      return { z: 1.05, fx: 160, fy: 130 };
    }
    if (!after(S, t, 'L24', 3)) { bgF(c, '#1c140c'); faceRow(c, t, [[samFace({ id: 'ks', skin: '#e0b890', hair: '#1c1c24', kimono: '#6c6448', under: '#d8d0c0', pate: true, brows: 'sharp', eyes: 'open', blink: blinkOf(t, 4), grim: true }), '河西忠左衛門', HIK, at(S, 'L24', 1) - 0.2]], { y: 100 }); if (after(S, t, 'L24', 1)) plate(c, 40, 44, '彦根藩一の剣の使い手', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 96 }; }
    if (!after(S, t, 'L24', 5)) { snowBg(c, t); snowF(c, t, 60); swordBag(c, 170, 100, { s: 1.4, bare: true }); plate(c, 40, 44, '柄袋を外し、二刀で', '#f8c8a8'); return { z: 1.06, fx: 170, fy: 100 }; }
    gateView(c, t, {}); snowF(c, t, 90); dim(c, 0.3, '#2c3040'); kago(c, 170, 168, 1.4, { snow: true }); const fall = after(S, t, 'L24', 7);
    robeSil(c, SIDE, 120, 170, { s: 1.5, arm: fall ? null : 'up', pose: fall ? 'kneel' : 'stand', rim: '#e8ecf4', dark: '#14141c' });
    if (after(S, t, 'L24', 5)) plate(c, 40, 44, '稲田重蔵を倒す', '#c8d8f8'); if (fall) plate(c, 40, 68, 'やがて、河西も', '#f8c8a8');
    return { z: 1.05, fx: 150, fy: 130 };
  }
};
OK.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L23', 0), 'clang'); ev(at(S, 'L23', 2), 'clang'); ev(at(S, 'L23', 3), 'hit'); ev(at(S, 'L23', 4), 'clang'); ev(at(S, 'L24', 1), 'toll'); ev(at(S, 'L24', 3), 'whoosh'); ev(at(S, 'L24', 4), 'clang'); ev(at(S, 'L24', 5), 'clang'); ev(at(S, 'L24', 7), 'thud'); };

/* ---- OL: the palanquin alone; "two pipes of tobacco"; Ogawara ---- */
const OL = {
  name: 'わずか数分', ch: 'わずか数分', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'OG1']);
    if (b === 'L25') {
      if (!after(S, t, 'L25', 3)) { snowBg(c, t); snowF(c, t, 90); kago(c, 160, 160, 2.2, { snow: true, door: after(S, t, 'L25', 1) }); dim(c, 0.2 * sg(t, at(S, 'L25', 1), at(S, 'L25', 2)), '#2c3040'); if (after(S, t, 'L25', 2)) plate(c, 40, 44, '直弼、討ち取られる', '#f8c8a8'); return { z: 1.04 + 0.06 * sg(t, at(S, 'L25', 0), at(S, 'L25', 3)), fx: 160, fy: 120 }; }
      hall(c, t, {}); dim(c, 0.3, '#0c0806'); R(c, 70, 108, 150, 6, '#5c3c24'); R(c, 66, 106, 10, 10, '#c8a860'); R(c, 214, 98, 16, 18, '#8c7c64'); R(c, 216, 96, 12, 4, '#2c2420'); for (let i = 0; i < 2; i++) { const k = after(S, t, 'L25', 6) ? sg(t, at(S, 'L25', 6) + i * 0.7, at(S, 'L25', 6) + i * 0.7 + 0.4) : 0; for (let j = 0; j < 6; j++) { const u = fr(t * 0.3 + j / 6); c.save(); c.globalAlpha = 0.6 * (1 - u) * k; E(c, 222 + u * 14 + i * 26, 92 - u * 44, 4 + u * 7, 3 + u * 5, '#d8d8e0'); c.restore(); } } if (after(S, t, 'L25', 6)) { const n = after(S, t, 'L25', 6) ? Math.min(2, 1 + Math.floor((t - at(S, 'L25', 6)) / 0.7)) : 0; for (let i = 0; i < n; i++) tag(c, 230 + i * 30, 130, '一服', '#f4ecd8', '#3c2c1c'); }
      if (after(S, t, 'L25', 6)) plate(c, 40, 44, 'たばこを二服', '#f8e8b0'); if (after(S, t, 'L25', 8)) stamp(c, t, at(S, 'L25', 8), 160, 128, 'わずか数分', 112, '#c81818');
      return { z: 1.04, fx: 160, fy: 96 };
    }
    if (b === 'L26') {
      if (!after(S, t, 'L26', 4)) { gateView(c, t, {}); snowF(c, t, 80); dim(c, 0.3, '#2c3040'); const k = sg(t, at(S, 'L26', 2), at(S, 'L26', 4) + 0.5); robeSil(c, GUARD, lerp(90, 160, k), 170, { s: 1.5, pose: k > 0 ? 'stand' : 'kneel', arm: k > 0 ? 'reach' : null, rim: '#e8ecf4', dark: '#14141c', f: k > 0 && k < 1 ? Math.floor(t * 6) % 4 : -1 }); plate(c, 40, 44, '彦根藩士　小河原秀之丞', '#f8e8b0'); return { z: 1.05, fx: 140, fy: 130 }; }
      gateView(c, t, { foot: true }); snowF(c, t, 70); dim(c, 0.45, '#1c2030'); for (let i = 0; i < 26; i++) E(c, 60 + i * 8 + Math.sin(i) * 4, 150 + (i % 2) * 8, 3, 1.5, '#8c94a4');
      plate(c, 40, 44, 'その日のうちに', '#c8c8e0'); if (after(S, t, 'L26', 7)) plate(c, 40, 68, '無念の言葉', '#f8c8a8');
      return { z: 1.04, fx: 160, fy: 110 };
    }
    OgC(c, t); snowF(c, t, 30, 0.5);
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
OL.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L25', 0), 'wind', 4); ev(at(S, 'L25', 2), 'toll'); ev(at(S, 'L25', 6), 'breath'); ev(at(S, 'L25', 8) - 0.05, 'stamp'); ev(at(S, 'L26', 2), 'excl'); steps(ev, at(S, 'L26', 3), 5, 0.4); ev(at(S, 'L26', 5), 'thud'); ev(at(S, 'L26', 7), 'toll'); };
OL.bgmTrack = (S, tr) => { tr.mute = [at(S, 'OG1', 0) - 0.4, S.dur + 1]; };

/* ---- OM: the attackers' fate; the surrender; the onlookers; the senryū ---- */
const OM = {
  name: 'その日の江戸', ch: 'その日の江戸', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L29x']);
    if (b === 'L27') {
      if (!after(S, t, 'L27', 4)) { bgF(c, '#1c140c'); faceRow(c, t, [[ariFace({ blink: blinkOf(t, 4), eyes: 'shut' }), '有村次左衛門', '#5c4c2c', at(S, 'L27', 2) - 0.2]], { y: 100 }); plate(c, 40, 44, '襲った側も', '#c8d8f8'); if (after(S, t, 'L27', 3)) plate(c, 40, 132, '深い傷を負い、自決', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 96 }; }
      bgF(c, '#1c140c'); R(c, 0, 118, W, 40, '#3c3428'); R(c, 0, 118, W, 2, '#5c5040'); // snow-trodden ground the men stand on
      const goneT = after(S, t, 'L27', 6);
      for (const [row, n, x0, y0, sc] of [[0, 8, 52, 128, 0.72], [1, 8, 37, 152, 0.82]]) for (let k = 0; k < n; k++) { // 連絡102: whole figures (head, feet, ground), back row then front
        const i = row * 8 + k, x = x0 + k * 30, gone = i < 5 && goneT;
        if (gone) robeSil(c, MITO_R, x, y0, { s: sc, rim: '#6c6048', dark: '#2c2418' }); else robe(c, MITO_R, x, y0, { s: sc, pose: 'stand' }); }
      counter(c, 40, 34, '斬り合いに加わった', '16人');
      if (after(S, t, 'L27', 6)) plate(c, 216, 48, 'うち5人', '#f8c8a8');
      return { z: 1.02, fx: 160, fy: 100 };
    }
    if (b === 'L28') {
      if (!after(S, t, 'L28', 3)) { bgF(c, '#2c3038'); snowF(c, t, 40, 0.6); for (let i = 0; i < 8; i++) robe(c, RONIN, 50 + i * 30, 160, { pose: 'kneel', s: 1 }); plate(c, 40, 44, '8人、自ら名乗り出る', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
      bgF(c, '#1c140c'); letter(c, 160, 36, ['斬奸', '趣意書'], { h: 104 }); if (after(S, t, 'L28', 5)) plate(c, 40, 140, 'その多くは、のちに斬首', '#c8c8e0');
      return { z: 1.04, fx: 160, fy: 90 };
    }
    if (b === 'L29') { gateView(c, t, { crowd: after(S, t, 'L29', 3), foot: true }); snowF(c, t, 20, 0.6); yearFlash(c, t, at(S, 'L29', 2), '午後', 226, 44, '桜田門'); if (after(S, t, 'L29', 5)) plate(c, 40, 44, '川柳まで詠まれる', '#f8e8b0'); return { z: 1.05, fx: 140, fy: 120 }; }
    bgF(c, '#1c140c'); scroll(c, 120, 34, ['いい鴨を', '網でとらずに', '駕籠でとり'], { h: 120 });
    if (after(S, t, 'L29x', 3)) { plate(c, 196, 60, '役名', '#c8c8e0'); plate(c, 196, 84, '掃部頭', '#f8e070'); } if (after(S, t, 'L29x', 4)) plate(c, 196, 108, '＝かもん', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};
OM.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L27', 2), 'toll'); ev(at(S, 'L27', 4), 'tick'); ev(at(S, 'L27', 6), 'drop'); ev(at(S, 'L28', 0), 'step'); ev(at(S, 'L28', 3), 'type'); ev(at(S, 'L29', 1), 'wind', 3); ev(at(S, 'L29x', 0), 'shine'); ev(at(S, 'L29x', 4), 'tick'); };

/* ---- ON: the hidden death; the record says illness; the grave date ---- */
const ON = {
  name: '隠された死', ch: '隠された死', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32']);
    if (b === 'L30') { castle(c, t, { name: '江戸城' }); snowF(c, t, 30, 0.6); dim(c, 0.5 * sg(t, at(S, 'L30', 0), at(S, 'L30', 2)), '#0c0c14'); if (after(S, t, 'L30', 2)) stamp(c, t, at(S, 'L30', 2), 160, 100, '伏せられた死', 128, '#5c5c64'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L31') {
      if (!after(S, t, 'L31', 4)) { bgF(c, '#1c140c'); letter(c, 236, 36, ['公の記録', '急病にて', '療養ののち'], { h: 104 }); if (after(S, t, 'L31', 2)) plate(c, 40, 68, '急な病で亡くなった', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 90 }; }
      bgF(c, '#1c140c'); R(c, 110, 70, 100, 56, '#5c3c24'); R(c, 114, 74, 92, 48, '#8c6c44'); R(c, 110, 92, 100, 6, '#c8281c'); for (let i = 0; i < 3; i++) { L(c, 130 + i * 24, 78, 140 + i * 24, 116, '#e8c890', 3); L(c, 140 + i * 24, 100, 148 + i * 24, 112, '#e8c890', 2); }
      plate(c, 40, 44, '将軍からの見舞い', '#f8e8b0'); if (after(S, t, 'L31', 6)) plate(c, 104, 136, '朝鮮人参', '#f8e070');
      return { z: 1.04, fx: 160, fy: 96 };
    }
    if (!after(S, t, 'L32', 3)) { bgF(c, '#1c140c'); const box = (x, txt) => { R(c, x - 70, 64, 140, 40, '#141008'); R(c, x - 68, 66, 136, 36, '#2c2418'); const s = textSpr(txt, 16, '#f4ecd8'); c.drawImage(s, x - s.width / 2, 75); }; box(88, '井伊家の取り潰し'); if (after(S, t, 'L32', 1)) box(232, '水戸への仇討ち'); for (const x of [88, 232]) if (x === 88 || after(S, t, 'L32', 1)) { L(c, x - 60, 108, x + 60, 60, '#c81818', 3); } if (after(S, t, 'L32', 2)) plate(c, 104, 128, '破格の計らい', '#f8e070'); return { z: 1.02, fx: 160, fy: 96 }; }
    bgF(c, '#3c4048'); grave(c, 110, 40, ['万延元年', '閏三月二十八日']); snowF(c, t, 20, 0.5);
    if (after(S, t, 'L32', 3)) tag(c, 40, 44, '豪徳寺', '#f4ecd8', '#3c2c1c');
    if (after(S, t, 'L32', 5)) { plate(c, 168, 52, '3月3日', '#c8c8e0'); const k = sg(t, at(S, 'L32', 5), at(S, 'L32', 5) + 0.4); if (k > 0) L(c, 160, 62, 160 + 74 * k, 62, '#c81818', 3); }
    if (after(S, t, 'L32', 7)) plate(c, 168, 80, '閏3月28日', '#f8e070'); if (after(S, t, 'L32', 9)) plate(c, 168, 108, '約2か月後', '#f8c8a8');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};
ON.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L30', 0), 'drop'); ev(at(S, 'L30', 2), 'stamp'); ev(at(S, 'L31', 0), 'type'); ev(at(S, 'L31', 4), 'door'); ev(at(S, 'L31', 6), 'shine'); ev(at(S, 'L32', 0), 'snap'); ev(at(S, 'L32', 1), 'snap'); ev(at(S, 'L32', 3), 'toll'); ev(at(S, 'L32', 5), 'snap'); ev(at(S, 'L32', 7), 'sting'); };
ON.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L30', 0) - 0.3, at(S, 'L30', 2) + 0.5]; };

/* ---- OO: the shogunate shaken; 1867; Yoshinobu ---- */
const OO = {
  name: '揺らぐ幕府', ch: '揺らぐ幕府', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34', 'L34x']);
    if (b === 'L33') { const k = sg(t, at(S, 'L33', 3), at(S, 'L33', 4)); castle(c, t, { name: '江戸城' }); dim(c, 0.3 + 0.2 * k, '#1c140c'); if (k > 0) { const sh = Math.sin(t * 30) * 2 * (1 - sg(t, at(S, 'L33', 4), at(S, 'L33', 5))); L(c, 150 + sh, 40, 164, 80, '#140c08', 2); L(c, 164, 80, 156, 112, '#140c08', 2); } if (after(S, t, 'L33', 4)) for (let i = 0; i < 4; i++) hata(c, 30 + i * 80, 70, t, i, '#8c2c1c', 1.2); plate(c, 40, 44, after(S, t, 'L33', 3) ? '幕府の権威が揺らぐ' : '力で抑えた政治の終わり', '#f8e8b0'); if (after(S, t, 'L33', 4)) plate(c, 40, 68, '尊王攘夷', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (b === 'L34') { bgF(c, '#1c140c'); L(c, 50, 100, 270, 100, '#a89870', 2); const k = sg(t, at(S, 'L34', 0), at(S, 'L34', 3)); R(c, 50, 98, 220 * k, 5, '#c8a868'); E(c, 50, 100, 5, 5, HIK); tag(c, 34, 112, '1860年', '#f4ecd8', HIK); if (after(S, t, 'L34', 1)) plate(c, 112, 60, '7年7か月', '#f8e070'); if (after(S, t, 'L34', 3)) { E(c, 270, 100, 5, 5, '#c8a868'); tag(c, 232, 112, '1867年', '#f4ecd8', '#5c3c1c'); } if (after(S, t, 'L34', 6)) stamp(c, t, at(S, 'L34', 6), 160, 140, '大政奉還', 104, '#c81818'); return { z: 1.02, fx: 160, fy: 100 }; }
    closeUp(c, t, keiFace({ blink: blinkOf(t, 5) }), { bg: ['#140c18', '#3c2c4c'] }); if (after(S, t, 'L34x', 1)) plate(c, 40, 44, '15代将軍　徳川慶喜', '#e8c8f8'); if (after(S, t, 'L34x', 4)) plate(c, 40, 68, 'あの日、退けられた人', '#f8c8a8');
    return { z: 1.03 + 0.04 * sg(t, at(S, 'L34x', 0), lastSe(S)), fx: 160, fy: 96 };
  }
};
OO.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L33', 0), 'thud'); ev(at(S, 'L33', 3), 'crackle'); ev(at(S, 'L33', 4), 'wind', 3); ev(at(S, 'L34', 0), 'whoosh'); ev(at(S, 'L34', 1), 'tick'); ev(at(S, 'L34', 6) - 0.05, 'stamp'); ev(at(S, 'L34x', 1), 'toll'); ev(at(S, 'L34x', 4), 'sting'); };

/* ---- OP: Mito and Hikone, 1968; the snow morning again (the end) ---- */
const OP = {
  name: '結び', ch: '結び', bgm: 'ending',
  init(S) { S.tEnd = lastSe(S) + 0.6; S.dur = lastSe(S) + 3.5; },
  draw(c, t, S) {
    if (!after(S, t, 'L36', 0)) {
      bgF(c, '#1c2418'); const k = sg(t, at(S, 'L35', 2), at(S, 'L35', 3));
      for (const [x, n, col] of [[96, '水戸', MITO], [224, '彦根', HIK]]) { R(c, x - 40, 64, 80, 40, '#141008'); R(c, x - 38, 66, 76, 36, col); const s = textSpr(n, 16, '#f4ecd8'); c.save(); c.translate(x, 84); c.scale(1.5, 1.5); c.drawImage(s, -s.width / 2, -9); c.restore(); }
      if (k > 0) { L(c, 136, 84, 136 + 24 * k, 84, '#f8e070', 3); L(c, 184, 84, 184 - 24 * k, 84, '#f8e070', 3); }
      if (after(S, t, 'L35', 3)) plate(c, 112, 44, '親善都市', '#f8e070'); if (after(S, t, 'L35', 5)) plate(c, 128, 106, '1968年', '#f8e8b0');
      if (after(S, t, 'L35', 6)) { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; E(c, 76 + Math.cos(a) * 6, 122 + Math.sin(a) * 6, 4, 4, '#f8c8d8'); } E(c, 76, 122, 3, 3, '#f8e070'); tag(c, 46, 133, '偕楽園の梅', '#f4ecd8', MITO); }
      if (after(S, t, 'L35', 8)) { E(c, 248, 124, 10, 6, '#f4f4f0'); L(c, 254, 122, 258, 112, '#f4f4f0', 2); R(c, 258, 111, 4, 2, '#e8a030'); tag(c, 212, 133, 'お堀の白鳥', '#f4ecd8', HIK); }
      return { z: 1.02, fx: 160, fy: 100 };
    }
    gateView(c, t, { empty: true }); snowF(c, t, 70); dim(c, 0.25, '#1c2030');
    if (after(S, t, 'L36', 2) && t < S.tEnd + 2) { plate(c, 40, 44, '袋をかけたままの刀', '#f8e8b0'); if (after(S, t, 'L36', 3)) plate(c, 40, 68, '退けられた警告', '#f8c8a8'); }
    return { z: 1.02 + 0.05 * sg(t, at(S, 'L36', 0), S.tEnd), fx: 160, fy: 110 };
  }
};
OP.sfx = (S, ev0) => { const ev = EV(ev0); ev(at(S, 'L35', 3), 'shine'); ev(at(S, 'L35', 6), 'sparkle'); ev(at(S, 'L35', 8), 'splash'); ev(at(S, 'L36', 0), 'wind', 4); ev(at(S, 'L36', 4), 'toll'); ev(S.tEnd, 'end'); };
OP.bgmTrack = (S, tr) => { tr.fin = 3; };
OP.ending = true;

/* ---- the Short / TikTok ---- */
const SS1 = { name: '桜田門外', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { gateView(c, t, { proc: 0.55 }); snowF(c, t, 80); if (after(S, t, 'S1', 2)) stamp(c, t, at(S, 'S1', 2) - 0.1, 160, 70, '桜田門外の変', 112, '#c81818'); if (after(S, t, 'S1', 5)) plate(c, 104, 96, '大老　井伊直弼', '#f8c8a8'); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 110 }; } };
const SST = { name: '供の数', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { forceBars(c, t, 18, 60, { lbl: ['18人', '60人'] }); if (after(S, t, 'T2', 3)) plate(c, 104, 44, 'わずか数分', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 96 }; } };
const SS2 = { name: '謎', ch: '', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 2.4; }, draw(c, t, S) { if (!after(S, t, 'S2', 2)) { snowBg(c, t); snowF(c, t, 50); swordBag(c, 170, 100, { s: 1.4, sheath: true }); stamp(c, t, at(S, 'S2', 1), 160, 140, '？', 40, '#8c5c1c'); return { z: 1.06, fx: 160, fy: 100 }; } bgF(c, '#0c0c14'); letter(c, 160, 40, ['警告'], { h: 88, seal: true }); stamp(c, t, at(S, 'S2', 4), 160, 140, '？', 40, '#8c5c1c'); return { z: 1.06, fx: 160, fy: 90 }; } };
