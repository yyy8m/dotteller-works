/* ================= 文庫 #031 外科室: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const FJC = CU(fujinFace, ['#e8e4e0', '#c8c4cc'], 'fujin', { closed: true }, { glow: '#ffffff', talk: false });
const FJT = CU(fujinFace, ['#d8d4dc', '#a8a4b8'], 'fujin', { half: true }, { glow: '#ffffff' });
const FJO = CU(fujinFace, ['#c8ccdc', '#8c94b0'], 'fujin', {}, { glow: '#ffffff' });
const FJB = CU(fujinFace, ['#ecdcdc', '#c8a8b0'], 'fujin', { blush: true }, { glow: '#fff0f0' });
const FJS = CU(fujinFace, ['#f4f0ec', '#d8d0d4'], 'fujin', { closed: true, smile: true }, { glow: '#ffffff', talk: false });
const TKC = CU(takaFace, ['#c8d0cc', '#8c9894'], 'takamine', {}, { glow: '#ffffff' });
const TKS = CU(takaFace, ['#c8d0cc', '#8c9894'], 'takamine', { smile: true }, { glow: '#ffffff', talk: false });
const TKP = CU(takaFace, ['#a8b0c0', '#5c6478'], 'takamine', { pale: true, brow: 'worry' }, { glow: '#e8ecf8' });
const HKC = CU(hakuFace, ['#1c1c24', '#4c4c5c'], 'hakushaku', {}, { glow: '#c8c8d8' });
const KSC = CU(koshaFace, ['#2c2018', '#5c4c3c'], 'koshaku', {}, { glow: '#e8d8c0' });
const AYC = CU(ayaFace, ['#2c1c34', '#5c3c6c'], 'aya', {}, { glow: '#f0d8f0' });
const KGC = CU(kangoFace, ['#c8d0cc', '#9ca8a4'], 'kango', {}, { glow: '#ffffff' });
const HSC = CU(hakaseFace, ['#1c2028', '#3c4450'], 'hakase', {}, { glow: '#c8d0e0' });
const S1C = CU(shonin1Face, ['#4c6c3c', '#8cac6c'], 'shonin1', {}, { glow: '#f8f0c0' });
const S2C = CU(shonin2Face, ['#4c6c3c', '#8cac6c'], 'shonin2', {}, { glow: '#f8f0c0' });
function chair(c, x, y, flip = false) { c.save(); c.translate(x, y); if (flip) c.scale(-1, 1); R(c, -8, -18, 18, 4, '#6c4c34'); R(c, -8, -14, 3, 14, '#5c3c24'); R(c, 7, -14, 3, 14, '#5c3c24'); R(c, -10, -44, 3, 30, '#5c3c24'); R(c, -10, -42, 6, 3, '#6c4c34'); c.restore(); }
// the theatre: o.taka 'sit' | 'stand' | 'near' | 'none'; o.nurses: 'back' | 'round' | 'none'; o.rel (relatives); o.cs (countess options); o.gaka (the painter at the left edge)
function theatre(c, t, o = {}) {
  opRoom(c, t, { dark: o.dark });
  if (o.rel !== false) { mfig(c, GENTS[0], 234, 148, { s: 0.9, flip: true, blink: blinkOf(t, 7) }); kosha(c, t, 290, 150, { s: 0.92, flip: true }); haku(c, t, 262, 152, { s: 0.95, flip: true, expr: o.hkExpr || 'sad' }); }
  const ns = o.nurses || 'back';
  if (ns === 'back') { for (let i = 0; i < 4; i++) nurse(c, t, i + 1, [112, 136, 196, 218][i], 146, { s: 0.88, flip: i >= 2 }); }
  if (ns === 'round') { const k = o.nk == null ? 1 : o.nk; for (let i = 0; i < 4; i++) nurse(c, t, i + 1, lerp([112, 136, 196, 218][i], [132, 150, 186, 204][i], k), 146, { s: 0.88, flip: i >= 2, arm: k > 0.5 ? 'fwd' : null }); }
  c.save(); c.translate(170, 112); c.scale(1.3, 1.3); c.translate(-170, -112); opTable(c, 170, 112); countess(c, t, 176, 112, o.cs || {}); c.restore();
  if (o.aya) aya(c, t, o.aya, 158, { flip: o.ayaFlip !== false, arm: o.ayaArm });
  if (o.kango) nurse(c, t, 0, o.kango, 158, { flip: !!o.kangoFlip, arm: o.kangoArm });
  if (o.hakase) hakase(c, t, o.hakase, 158, { flip: true, arm: o.hakaseArm });
  const tk = o.taka || 'sit';
  if (tk === 'sit') { chair(c, 64, 158); seatedFig(c, TAKA, 64, 158, { blink: blinkOf(t, 6), expr: o.tkExpr }); }
  else if (tk === 'stand') { chair(c, 64, 158); taka(c, t, o.tkx || 72, 158, { expr: o.tkExpr, arm: o.tkArm }); }
  else if (tk === 'near') taka(c, t, o.tkx || 112, 158, { expr: o.tkExpr, arm: o.tkArm || 'fwd' });
  if (o.gaka) gaka(c, t, 22, 158, { expr: o.gkExpr });
}

/* ---- AZ: cold open: the countess on the table refuses the anaesthetic; "I have a secret" ---- */
const AZ = withCuts({
  name: '外科室', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C3']);
    theatre(c, t, { taka: b === 'C0' ? 'sit' : 'sit', rel: b !== 'C0', nurses: b === 'C0' ? 'none' : 'back', dark: b === 'C3' ? 0.35 : 0 });
    if (b === 'C0') { plate(c, 40, 44, '明治の東京、外科室', '#f8f0d8'); if (aft(S, t, 'C0', 2)) plate(c, 40, 68, '手術台の伯爵夫人', '#e8e8f8'); return { z: 1.1 + 0.08 * pk(S, t, 'C0'), fx: 150, fy: 104 }; }
    if (b === 'C1') { plate(c, 40, 44, '胸を切る、大きな手術', '#f8f0d8'); if (aft(S, t, 'C1', 1)) plate(c, 40, 68, '眠り薬を、拒む', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 104 }; }
    plate(c, 40, 44, '命をかけて守る秘密', '#f8c8c8'); return { z: 1.08 + 0.05 * pk(S, t, 'C3'), fx: 150, fy: 104 };
  }
}, [['C2', (c, t, S) => { const r = FJT(c, t); plate(c, 40, 44, '心に一つ、秘密がある', '#f8e8f0'); return r; }]]);

/* ---- AA: 1895, Kyoka's breakthrough ---- */
const AA = {
  name: '泉鏡花', ch: '明治二十八年の短編', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    hospitalFront(c, t, {});
    yearFlash(c, t, at(S, 'L1', 0), '1895', 216, 10, '明治二十八年');
    plate(c, 40, 44, aft(S, t, 'L1', 3) ? '泉鏡花の出世作' : '泉鏡花「外科室」', '#f8f0d8');
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- AB: the painter and his friend Takamine; the painter talks his way in ---- */
const AB = {
  name: '画家と医学士', ch: '画家と高峰', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    atelier(c, t, { sketch: aft(S, t, 'L3', 0) });
    gaka(c, t, 130, 158, { arm: aft(S, t, 'L3', 0) && !aft(S, t, 'L3', 3) ? 'point' : null, expr: aft(S, t, 'L3', 4) ? 'smile' : null });
    taka(c, t, 210, 158, { flip: true, expr: aft(S, t, 'L2', 3) ? 'smile' : null });
    if (aft(S, t, 'L3', 0)) { plate(c, 40, 44, aft(S, t, 'L3', 4) ? '本当は、好奇心' : aft(S, t, 'L3', 3) ? '貴船伯爵夫人の手術' : '手術を見せてほしい', '#f8f0d8'); }
    else { plate(c, 40, 44, '語り手は、画家', '#f8f0d8'); if (aft(S, t, 'L2', 2)) plate(c, 40, 68, '親友の医学士・高峰', '#e8f0f8'); }
    return { z: 1.04, fx: 170, fy: 110 };
  }
};

/* ---- AC: the corridor: maids, a little girl, gentlemen, officers, ladies; carriages at the gate ---- */
const AC = {
  name: '病院の廊下', ch: '長い廊下', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    if (aft(S, t, 'L6', 3)) { hospitalFront(c, t, {}); plate(c, 40, 44, '門の前に、馬車が何台も', '#f8f0d8'); return { z: 1.05, fx: 160, fy: 120 }; }
    corridor(c, t, {});
    const u = (t * 6) % 40;
    if (!aft(S, t, 'L6', 0)) { robe(c, MAIDS[0], 196 - u * 0.5, 156, { f: walk(t), flip: true }); robe(c, AYA, 222 - u * 0.5, 158, { f: walk(t + 0.3), flip: true }); robe(c, MAIDS[1], 250 - u * 0.5, 156, { f: walk(t + 0.6), flip: true }); gaka(c, t, 90 + u * 0.3, 158, { f: walk(t) }); plate(c, 40, 44, '朝九時すぎの病院', '#f8f0d8'); if (aft(S, t, 'L4', 2)) plate(c, 40, 68, '華族の家の腰元たち', '#e8e0f0'); return { z: 1.04, fx: 170, fy: 110 }; }
    robe(c, HIME, 150, 150, { s: 0.72, f: walk(t), flip: true }); robe(c, AYA, 172, 156, { f: walk(t + 0.3), flip: true });
    mfig(c, GENTS[0], 76, 156, { flip: false, blink: blinkOf(t, 5) }); mfig(c, OFFICER, 104, 152, { s: 0.92, blink: blinkOf(t + 1, 6) }); robe(c, LADIES[0], 236, 154, { s: 0.95, flip: true }); mfig(c, GENTS[2], 266, 158, { flip: true, blink: blinkOf(t + 2, 4) });
    plate(c, 40, 44, aft(S, t, 'L6', 1) ? '紳士、軍人、気高い婦人' : '七つか八つの女の子', '#f8f0d8');
    return { z: 1.05, fx: 160, fy: 110 };
  }
};

/* ---- AD: the operating room: Takamine smiling, at ease; the staff; the relatives; the husband ---- */
const AD = withCuts({
  name: '外科室の人々', ch: '平然とした医学士', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10']);
    theatre(c, t, { gaka: true, tkExpr: 'smile', rel: b === 'L10' });
    if (b === 'L10') { plate(c, 40, 44, aft(S, t, 'L10', 4) ? '夫、貴船伯爵' : '助手、医博士、看護婦', '#f8f0d8'); if (aft(S, t, 'L10', 4)) glow(c, 262, 112, 18, 30, '#f8f0c0', 0.3); return { z: 1.06, fx: aft(S, t, 'L10', 4) ? 230 : 170, fy: 104 }; }
    plate(c, 40, 44, b === 'L9' ? '平然として、冷ややか' : '医学士・高峰', '#f8f0d8');
    return { z: 1.08, fx: 110, fy: 110 };
  }
}, [['L9', (c, t, S) => { const r = TKS(c, t); plate(c, 40, 44, '平然として、冷ややか', '#f8f0d8'); return r; }]]);

/* ---- AE: the countess on the table; the painter shivers; only Takamine sits ---- */
const AE = withCuts({
  name: '手術台', ch: '伯爵夫人', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L11', 'L12', 'L13']);
    theatre(c, t, { gaka: b !== 'L11', gkExpr: b === 'L12' ? 'shock' : null });
    if (b === 'L13') { glow(c, 64, 120, 26, 40, '#f8f0c0', 0.35); plate(c, 40, 44, '座っているのは、高峰だけ', '#f8f0d8'); return { z: 1.1, fx: 100, fy: 110 }; }
    if (b === 'L12') { plate(c, 40, 44, 'ぞっと、寒気', '#c8d8f8'); return { z: 1.06, fx: 120, fy: 110 }; }
    plate(c, 40, 44, '白い衣の伯爵夫人', '#f8f0d8'); return { z: 1.18 + 0.06 * pk(S, t, 'L11'), fx: 150, fy: 104 };
  }
}, [['L11', (c, t, S) => { if (!aft(S, t, 'L11', 3)) return null; const r = FJC(c, t); plate(c, 40, 44, '眉は、ひそめられて', '#f8f0d8'); return r; }]]);

/* ---- AF: the maid comes in: the little princess has stopped crying; "それでは、あなた" "よろしい" — his voice trembles ---- */
const AF = withCuts({
  name: '腰元', ch: '震える声', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17', 'L19']);
    theatre(c, t, { aya: lerp(320, 236, sg(t, at(S, 'L14', 0), at(S, 'L14', 1) + 1)), kango: aft(S, t, 'L16', 1) ? 100 : null, kangoFlip: true });
    if (b === 'L14') plate(c, 40, 44, '廊下で見かけた腰元', '#f8f0d8');
    if (b === 'L16') plate(c, 40, 44, '看護婦が、高峰の前に', '#f8f0d8');
    return { z: 1.05, fx: b === 'L16' ? 110 : 180, fy: 110 };
  }
}, [['L15', (c, t, S) => AYC(c, t)], ['L17', (c, t, S) => KGC(c, t)], ['L18', (c, t, S) => TKC(c, t)],
  ['L19', (c, t, S) => { const r = TKP(c, t); plate(c, 40, 44, '声が、少し震えた', '#c8d8f8'); return r; }]]);

/* ---- AG: the anaesthetic offered; "いや、よそうよ" ---- */
const AG = withCuts({
  name: '麻酔', ch: '「いや、よそうよ」', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L25', 'L27', 'L28']);
    theatre(c, t, { aya: 206, ayaArm: 'clasp', taka: 'sit' });
    if (b === 'L22') plate(c, 40, 44, '夫人は、答えない', '#f8f0d8');
    if (b === 'L25') plate(c, 40, 44, 'やがて、はっきりと', '#f8f0d8');
    if (b === 'L27') { plate(c, 40, 44, '一同、顔を見合わせる', '#f8f0d8'); return { z: 1.04 + 0.02 * Math.sin(t * 9), fx: 200, fy: 110 }; }
    return { z: 1.08, fx: 170, fy: 104 };
  }
}, [['L21', (c, t, S) => AYC(c, t)], ['L23', (c, t, S) => FJT(c, t)], ['L24', (c, t, S) => AYC(c, t)],
  ['L26', (c, t, S) => { const r = FJT(c, t); plate(c, 40, 44, '眠り薬を、拒む', '#f8c8c8'); return r; }], ['L28', (c, t, S) => AYC(c, t)], ['L29', (c, t, S) => FJT(c, t)]]);

/* ---- AH: the husband, the marquis, a nurse try to persuade her ---- */
const AH = withCuts({
  name: '説得', ch: '夫と侯爵', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) { theatre(c, t, { aya: 206, ayaArm: 'clasp' }); return { z: 1.05, fx: 200, fy: 110 }; }
}, [['L30', (c, t, S) => HKC(c, t)], ['L31', (c, t, S) => KSC(c, t)], ['L32', (c, t, S) => KGC(c, t)]]);

/* ---- AI: the secret: she would rather die than speak it in her sleep ---- */
const AI = withCuts({
  name: '秘密', ch: '心に一つ秘密がある', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    theatre(c, t, { aya: 206, ayaArm: 'clasp', hkExpr: 'shock', dark: 0.2 });
    if (aft(S, t, 'L36', 0) && !aft(S, t, 'L37', 0)) { plate(c, 40, 44, '死んでも、守る秘密', '#f8c8c8'); if (aft(S, t, 'L36', 1)) plate(c, 40, 68, '夫の胸の内は', '#c8d0e8'); return { z: 1.08, fx: 250, fy: 104 }; }
    plate(c, 40, 44, '眉が動き、口がゆがむ', '#f8f0d8'); return { z: 1.12, fx: 150, fy: 104 };
  }
}, [['L34', (c, t, S) => { const r = FJO(c, t); plate(c, 40, 44, aft(S, t, 'L34', 2) ? 'うわごとが、こわい' : '心に一つ、秘密がある', '#f8e8f0'); return r; }],
  ['L35', (c, t, S) => { const r = FJO(c, t); plate(c, 40, 44, 'なおらんでもいい', '#f8e8f0'); return r; }],
  ['L37', (c, t, S) => HKC(c, t)], ['L38', (c, t, S) => { const r = FJO(c, t); plate(c, 40, 44, 'だれにも、聞かせない', '#f8e8f0'); return r; }]]);

/* ---- AJ: the husband presses; she turns away, teeth chattering; only Takamine is calm; "bring the child" ---- */
const AJ = withCuts({
  name: '寝返り', ch: '「姫を連れて来い」', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L42', 'L43', 'L44']);
    theatre(c, t, { aya: 206, ayaArm: 'clasp', cs: { rise: b === 'L42' ? 0.08 * Math.abs(Math.sin(t * 10)) : 0 } });
    if (b === 'L42') { plate(c, 40, 44, '歯を鳴らす音', '#c8d8f8'); return { z: 1.1 + 0.01 * Math.sin(t * 20), fx: 150, fy: 104 }; }
    if (b === 'L43') { glow(c, 64, 120, 26, 40, '#f8f0c0', 0.35); plate(c, 40, 44, '顔色ひとつ変えない', '#f8f0d8'); return { z: 1.1, fx: 100, fy: 110 }; }
    return { z: 1.05, fx: 200, fy: 110 };
  }
}, [['L40', (c, t, S) => HKC(c, t)], ['L41', (c, t, S) => FJO(c, t)], ['L44', (c, t, S) => KSC(c, t)], ['L45', (c, t, S) => HKC(c, t)]]);

/* ---- AK: "綾、連れて来んでもいい" … "動きゃあしないから、切っておくれ" ---- */
const AK = withCuts({
  name: '切っておくれ', ch: '「切っておくれ」', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) { theatre(c, t, { aya: 206, ayaArm: 'clasp', kango: 120, gaka: aft(S, t, 'L49', 0), gkExpr: 'shock' }); if (aft(S, t, 'L49', 0)) { plate(c, 40, 44, 'あまりの無邪気さ', '#c8d8f8'); return { z: 1.06, fx: 100, fy: 110 }; } return { z: 1.05, fx: 170, fy: 110 }; }
}, [['L46', (c, t, S) => FJO(c, t)], ['L47', (c, t, S) => KGC(c, t)], ['L48', (c, t, S) => { const r = FJO(c, t); plate(c, 40, 44, '切っておくれ', '#f8e8f0'); return r; }], ['L50', (c, t, S) => KGC(c, t)]]);

/* ---- AL (midpoint): her eyes open: "刀を取る先生は、高峰様だろうね！" ---- */
const AL = withCuts({
  name: '高峰様', ch: '「高峰様だろうね」', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    theatre(c, t, { aya: 206, ayaArm: 'clasp', kango: 120, cs: { open: true } });
    if (aft(S, t, 'L53', 0)) { glow(c, 64, 120, 26, 40, '#f8f0c0', 0.3); return { z: 1.06, fx: 110, fy: 110 }; }
    plate(c, 40, 44, 'ぱっちりと、目を開く', '#f8f0d8'); return { z: 1.16, fx: 150, fy: 104 };
  }
}, [['L52', (c, t, S) => { const r = closeUp(c, t, fujinFace({}), { bg: ['#f0e8e8', '#b8a0b0'], spk: 'fujin', glow: '#ffffff', lines: '#ffffff' }); plate(c, 40, 44, '刀を取るのは、高峰様', '#f8e8f0'); stamp(c, t, at(S, 'L52', 0) + 0.8, 250, 92, '名指し', 64); return r; }],
  ['L53', (c, t, S) => KGC(c, t)], ['L54', (c, t, S) => FJO(c, t)]]);

/* ---- AM: the doctor of medicine: "flesh cut, bone shaved"; she is unmoved; the relatives want to postpone ---- */
const AM = withCuts({
  name: '医博士', ch: '肉をそぎ、骨を削る', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    theatre(c, t, { aya: 206, ayaArm: 'clasp', hakase: 112, cs: { open: true } });
    if (aft(S, t, 'L56', 0) && !aft(S, t, 'L57', 0)) { plate(c, 40, 44, '驚く様子もない', '#f8f0d8'); return { z: 1.1, fx: 160, fy: 104 }; }
    return { z: 1.05, fx: 200, fy: 110 };
  }
}, [['L55', (c, t, S) => { const r = HSC(c, t); plate(c, 40, 44, aft(S, t, 'L55', 2) ? '肉をそぎ、骨を削る' : '手軽い病ではない', '#f8f0d8'); return r; }], ['L57', (c, t, S) => FJO(c, t)], ['L58', (c, t, S) => HKC(c, t)], ['L59', (c, t, S) => KSC(c, t)]]);

/* ---- AN: "看護婦、お押さえ申せ"; five nurses close in; "綾！"; she opens her collar: "切ってもいい" ---- */
const AN = withCuts({
  name: '押さえ申せ', ch: '「切ってもいい」', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const nk = sg(t, at(S, 'L62', 0), at(S, 'L62', 1) + 0.5), back = aft(S, t, 'L64', 0) ? 1 - sg(t, at(S, 'L64', 0), at(S, 'L64', 1)) : 1;
    theatre(c, t, { aya: lerp(206, 196, nk * back), ayaArm: aft(S, t, 'L64', 0) ? 'reach' : 'clasp', hakase: 112, hakaseArm: aft(S, t, 'L61', 2) ? 'point' : null, nurses: 'round', nk: nk * back, cs: { open: true, collar: aft(S, t, 'L66', 0) } });
    if (aft(S, t, 'L67', 0)) { const r = FJO(c, t); plate(c, 40, 44, '切ってもいい', '#f8e8f0'); return r; }
    if (aft(S, t, 'L66', 0) && !aft(S, t, 'L67', 0)) { plate(c, 40, 44, '着物のえりを、くつろげる', '#f8f0d8'); return { z: 1.1, fx: 160, fy: 104 }; }
    if (aft(S, t, 'L62', 0) && !aft(S, t, 'L63', 0)) { plate(c, 40, 44, '五人の看護婦が囲む', '#f8f0d8'); return { z: 1.06 + 0.01 * Math.sin(t * 14), fx: 170, fy: 108 }; }
    return { z: 1.05, fx: 170, fy: 110 };
  }
}, [['L61', (c, t, S) => { const r = HSC(c, t); if (aft(S, t, 'L61', 2)) plate(c, 40, 44, '看護婦、押さえ申せ', '#f8c8c8'); return r; }], ['L63', (c, t, S) => FJO(c, t)], ['L64', (c, t, S) => AYC(c, t)], ['L65', (c, t, S) => FJO(c, t)],
  ['L67', (c, t, S) => { const r = FJO(c, t); plate(c, 40, 44, '切ってもいい', '#f8e8f0'); return r; }]]);

/* ---- AO: the hush; Takamine rises: "看護婦、メスを"; "責任を負って、手術します" ---- */
const AO = withCuts({
  name: 'メスを', ch: '「看護婦、メスを」', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L68', 'L69', 'L71', 'L76']);
    const near = b === 'L76' || aft(S, t, 'L72', 0), tx = near ? lerp(80, 112, sg(t, at(S, 'L76', 0), at(S, 'L76', 0) + 1.5)) : 72;
    theatre(c, t, { taka: b === 'L68' ? 'sit' : near ? 'near' : 'stand', tkx: tx, tkArm: near ? 'hold' : null, kango: b === 'L71' || near ? 140 : null, kangoFlip: true, kangoArm: b === 'L71' ? 'fwd' : null, aya: 236, ayaArm: 'clasp', cs: { open: true, collar: true }, dark: b === 'L68' ? 0.15 : 0 });
    if (near) { const hx = tx + 10, hy = 158 - 39; L(c, hx, hy, hx + 7, hy - 2, '#e8ecf4', 1); P(c, hx + 7, hy - 2, '#ffffff'); }
    if (b === 'L68') { plate(c, 40, 44, '部屋じゅうが、息をのむ', '#f8f0d8'); return { z: 1.04, fx: 160, fy: 108 }; }
    if (b === 'L69') { plate(c, 40, 44, '高峰が、立ちあがる', '#f8f0d8'); return { z: 1.1, fx: 90, fy: 112 }; }
    if (b === 'L71') { plate(c, 40, 44, '震えながら、メスを渡す', '#f8f0d8'); return { z: 1.1, fx: 110, fy: 110 }; }
    plate(c, 40, 44, '誓うように', '#f8f0d8'); return { z: 1.1, fx: 140, fy: 108 };
  }
}, [['L70', (c, t, S) => { const r = TKC(c, t); plate(c, 40, 44, '看護婦、メスを', '#f8f0d8'); return r; }], ['L72', (c, t, S) => KGC(c, t)], ['L73', (c, t, S) => TKC(c, t)], ['L74', (c, t, S) => KGC(c, t)], ['L75', (c, t, S) => TKC(c, t)],
  ['L77', (c, t, S) => { const r = TKC(c, t); plate(c, 40, 44, '責任を負って、手術します', '#f8f0d8'); return r; }]]);

/* ---- AP: "どうぞ" — a blush; the winter plum on the snow (no blood is drawn); the room recoils ---- */
const AP = withCuts({
  name: 'どうぞ', ch: '雪の寒紅梅', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L78', 'L80', 'L81', 'L82']);
    if (b === 'L81') { kanbai(c, t, sg(t, at(S, 'L81', 0), at(S, 'L81', 1) + 0.6)); plate(c, 40, 44, '雪の中の、寒紅梅', '#c83c54', '#f8f8fc'); if (aft(S, t, 'L81', 4)) plate(c, 40, 68, '足の指ひとつ、動かさない', '#3c3c4c', '#f8f8fc'); return { z: 1.04 + 0.05 * pk(S, t, 'L81'), fx: 170, fy: 90 }; }
    theatre(c, t, { taka: 'near', tkx: 112, tkArm: 'hold', aya: 236, ayaArm: b === 'L82' ? 'clasp' : 'clasp', hkExpr: b === 'L82' ? 'shock' : 'sad', cs: { open: true, collar: true, blush: b === 'L80' }, gaka: b === 'L82', gkExpr: 'shock' });
    if (b === 'L78') { glow(c, 112, 110, 30, 50, '#fffce8', 0.4); plate(c, 40, 44, '神聖で、犯しがたい', '#f8f0d8'); return { z: 1.12, fx: 130, fy: 108 }; }
    if (b === 'L82') { plate(c, 40, 44, '心臓まで、冷たく', '#c8d8f8'); return { z: 1.05, fx: 150, fy: 110 }; }
    return { z: 1.1, fx: 150, fy: 106 };
  }
}, [['L79', (c, t, S) => FJB(c, t)], ['L80', (c, t, S) => { if (aft(S, t, 'L80', 3)) return null; const r = FJB(c, t); plate(c, 40, 44, '頬に、紅がさす', '#f8e0e8'); return r; }]]);

/* ---- AQ: "あ" — she springs up and clings to his arm; "痛みますか" "いいえ、あなただから"; "私を知りますまい！" ---- */
const AQ = withCuts({
  name: 'あなただから', ch: '「私を知りますまい」', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const up = aft(S, t, 'L85', 0) ? sg(t, at(S, 'L85', 1), at(S, 'L85', 1) + 0.4) : 0, back = aft(S, t, 'L88', 0) ? sg(t, at(S, 'L88', 0), at(S, 'L88', 1)) : 0;
    theatre(c, t, { taka: 'near', tkx: 112, tkArm: 'hold', aya: 236, ayaArm: 'clasp', hkExpr: 'shock', cs: { open: true, collar: true, rise: up * (1 - back) * 0.55, reach: up > 0 && back < 0.8 }, dark: 0.2 });
    if (!aft(S, t, 'L85', 0)) { plate(c, 40, 44, 'メスが骨に届く、そのとき', '#f8f0d8'); return { z: 1.1, fx: 150, fy: 106 }; }
    if (aft(S, t, 'L88', 0)) { plate(c, 40, 44, '最後の目で、じっと', '#f8f0d8'); return { z: 1.16, fx: 140, fy: 104 }; }
    plate(c, 40, 44, '高峰の腕に、取りすがる', '#f8f0d8'); return { z: 1.14 + 0.01 * Math.sin(t * 16), fx: 140, fy: 104 };
  }
}, [['L84', (c, t, S) => { const r = FJO(c, t); stamp(c, t, at(S, 'L84', 0), 250, 70, 'あ', 44); return r; }], ['L86', (c, t, S) => TKP(c, t)], ['L87', (c, t, S) => { const r = FJO(c, t); plate(c, 40, 44, 'あなただから', '#f8e8f0'); return r; }],
  ['L89', (c, t, S) => { const r = closeUp(c, t, fujinFace({}), { bg: ['#1c1c2c', '#4c4c6c'], spk: 'fujin', glow: '#e8e8ff' }); plate(c, 40, 44, '私を、知りますまい', '#f8e8f0'); return r; }]]);

/* ---- AR: the truth (narrated only, never drawn): she draws the blade herself; "忘れません"; she smiles and falls back; nothing but the two of them ---- */
const AR = withCuts({
  name: '忘れません', ch: '「忘れません」', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L90', 'L91', 'L93', 'L94']);
    if (b === 'L90') { // white-out: only petals fall
      VG(c, 0, 0, W, H, ['#f8f8fc', '#ffffff', '#ecebf2']); for (let i = 0; i < 11; i++) { const u = (t * 0.2 + hash(i)) % 1, px = 40 + hash(i + 3) * 260 + Math.sin(t + i) * 10, py = -10 + u * 190, a0 = t * 1.5 + i; for (let k = 0; k < 5; k++) { const a = a0 + k * 1.2566; E(c, px + Math.cos(a) * 2.6, py + Math.sin(a) * 2.6, 2.2, 2.2, '#f2a6b8'); } E(c, px, py, 1.2, 1.2, '#f8e070'); }
      plate(c, 40, 44, '自らの手で', '#5c4c5c', '#f8f8fc'); return { z: 1.04, fx: 160, fy: 100 };
    }
    if (b === 'L94') { R(c, 0, 0, W, H, '#f8f6f0'); glow(c, 160, 110, 150, 90, '#ffffff', 0.8); c.save(); c.globalAlpha = 0.85; c.translate(170, 112); c.scale(1.3, 1.3); c.translate(-170, -112); opTable(c, 170, 112); countess(c, t, 176, 112, { collar: true }); c.restore(); c.save(); c.globalAlpha = 0.85; taka(c, t, 112, 158, { expr: 'sad' }); c.restore(); plate(c, 40, 44, '天もなく、地もなく', '#5c5c6c', '#f8f8fc'); if (aft(S, t, 'L94', 3)) plate(c, 40, 68, '人もいないかのよう', '#5c5c6c', '#f8f8fc'); return { z: 1.06 + 0.04 * pk(S, t, 'L94'), fx: 150, fy: 106 }; }
    theatre(c, t, { taka: 'near', tkx: 112, tkArm: null, tkExpr: 'shock', aya: 236, ayaArm: 'clasp', hkExpr: 'shock', cs: { collar: true, fade: b === 'L93' && aft(S, t, 'L93', 5) }, dark: 0.25 });
    if (b === 'L93') { plate(c, 40, 44, aft(S, t, 'L93', 5) ? '唇の色が、変わる' : 'うれしそうに', '#f8f0d8'); return { z: 1.12, fx: 150, fy: 106 }; }
    plate(c, 40, 44, '真っ青になって', '#c8d8f8'); return { z: 1.1, fx: 120, fy: 108 };
  }
}, [['L92', (c, t, S) => { const r = TKP(c, t); plate(c, 40, 44, '忘れません', '#f8f0d8'); return r; }], ['L93', (c, t, S) => { if (aft(S, t, 'L93', 3)) return null; const r = FJS(c, t); plate(c, 40, 44, 'あどけない笑み', '#f8f0d8'); return r; }]]);

/* ---- AS: nine years earlier, 5 May, the Koishikawa botanical garden; three ladies with parasols; Takamine looks back ---- */
const AS = {
  name: '九年前', ch: '九年前の植物園', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L95', 'L96', 'L97', 'L98', 'L99', 'L100', 'L101']);
    if (b === 'L95') { R(c, 0, 0, W, H, '#0c0c14'); glow(c, 160, 100, 120, 80, '#a890c8', 0.25); plate(c, 40, 44, '夫人の秘密とは', '#e8e0f8'); if (aft(S, t, 'L95', 1)) plate(c, 40, 68, '九年前へ', '#e8e0f8'); return { z: 1.04, fx: 160, fy: 100 }; }
    if (b === 'L101') { garden(c, t, { view: 'hill' }); gaka(c, t, 120, 158, { flip: false }); taka(c, t, 150, 158, { k: 'st', expr: 'sad' }); plate(c, 40, 44, 'つつじは、美しかった', '#f8f0d8'); if (aft(S, t, 'L101', 2)) plate(c, 40, 68, 'ただ、赤いだけ', '#f8c8c8'); return { z: 1.05, fx: 160, fy: 110 }; }
    garden(c, t, { view: 'pond' });
    const STU = Object.assign({}, GAKA, { id: 'gs' }), STT = Object.assign({}, TAKA, { id: 'ts', top: 'jacket', coat: '#2c2c38', shirt: '#f0ece4', tie: '#1c1c1c' });
    const walking = b === 'L96' || b === 'L97';
    const lx = b === 'L98' ? lerp(330, 200, sg(t, at(S, 'L98', 0), lastSe(S))) : b === 'L100' ? 150 : 400;
    mfig(c, STU, walking ? 110 + (t * 8) % 30 : 120, 158, { f: walking ? walk(t) : -1 });
    mfig(c, STT, walking ? 140 + (t * 8) % 30 : 96, 158, { f: walking ? walk(t + 0.3) : -1, flip: b === 'L99' || b === 'L100' });
    if (lx < 360) { mfig(c, GYOSHA[0], lx - 40, 156, { flip: true, f: walk(t) }); silkHat(c, lx - 40, 156); for (let i = 0; i < 3; i++) { const x0 = lx + i * 26; robe(c, LADIES[i], x0, 157, { flip: true, f: walk(t + i * 0.3) }); parasol(c, x0, 157, ['#e8e0f0', '#f4eef8', '#e0e8f0'][i], 1, t); } mfig(c, GYOSHA[1], lx + 84, 156, { flip: true, f: walk(t) }); silkHat(c, lx + 84, 156); }
    if (b === 'L96') { yearFlash(c, t, at(S, 'L96', 0), '5月5日', 216, 10, '九年前'); plate(c, 40, 44, '小石川の植物園', '#f8f0d8'); if (aft(S, t, 'L96', 2)) plate(c, 40, 68, '学生だった高峰', '#e8f0f8'); }
    if (b === 'L98') plate(c, 40, 44, '三人の婦人', '#e8e0f8');
    if (b === 'L99') plate(c, 40, 44, '思わず、ふり返る', '#f8f0d8');
    if (b === 'L100') plate(c, 40, 44, '「見たか」「むむ」', '#f8f0d8');
    return { z: 1.05, fx: b === 'L100' ? 120 : 180, fy: 112 };
  }
};

/* ---- AT: the two young merchants on the bench ---- */
const AT = withCuts({
  name: 'ベンチの二人', ch: 'ベンチの若者', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L102', 'L106', 'L108', 'L109', 'L112']);
    garden(c, t, { view: 'hill' }); bench(c, 180, 158, 70);
    sit(c, SHONIN[0], 196, 150, { blink: blinkOf(t, 4) }); sit(c, SHONIN[1], 228, 150, { blink: blinkOf(t + 1, 5), flip: true });
    gaka(c, t, 80, 158); taka(c, t, 108, 158, { expr: b === 'L112' ? 'sad' : null });
    if (b === 'L102') plate(c, 40, 44, '商人ふうの若い二人', '#f8f0d8');
    if (b === 'L106') plate(c, 40, 44, '着物は、藤色', '#d8c8f0');
    if (b === 'L108') { plate(c, 40, 44, 'ほかの女が、くすんで見える', '#f8f0d8'); }
    if (b === 'L109') plate(c, 40, 44, 'もし、声をかけられたら', '#f8f0d8');
    if (b === 'L112') plate(c, 40, 44, '二人は、黙りこむ', '#f8f0d8');
    return { z: 1.06, fx: 180, fy: 112 };
  }
}, [['L103', (c, t, S) => S1C(c, t)], ['L104', (c, t, S) => S2C(c, t)], ['L105', (c, t, S) => S1C(c, t)], ['L107', (c, t, S) => { const r = S1C(c, t); plate(c, 40, 44, '霞に乗って行くよう', '#f8f0d8'); return r; }], ['L110', (c, t, S) => S1C(c, t)], ['L111', (c, t, S) => S2C(c, t)]]);

/* ---- BU: "真の美の、人を動かすこと"; a glimpse of wisteria-coloured silk under the camphor tree; the carriage ---- */
const BU = withCuts({
  name: '藤色の衣', ch: '楠の木かげ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L114', 'L115']);
    if (b === 'L115') { garden(c, t, { view: 'camphor' }); carriage(c, t, 150, 158, {}); for (let i = 0; i < 3; i++) mfig(c, GYOSHA[i % 2], 230 + i * 24, 158, { flip: true, blink: blinkOf(t + i, 5) }); plate(c, 40, 44, 'すりガラスの馬車', '#f8f0d8'); return { z: 1.05, fx: 170, fy: 112 }; }
    garden(c, t, { view: 'camphor' }); const k = sg(t, at(S, 'L114', 0), lastSe(S));
    c.save(); c.globalAlpha = 0.8; robe(c, LADIES[1], lerp(250, 300, k), 150, { s: 0.7, flip: false, f: walk(t) }); c.restore();
    gaka(c, t, 80, 158, { flip: false }); taka(c, t, 108, 158, {});
    plate(c, 40, 44, '藤色の着物のすそ', '#d8c8f0'); return { z: 1.08, fx: 220, fy: 112 };
  }
}, [['L113', (c, t, S) => { const r = TKC(c, t); plate(c, 40, 44, '真の美の、人を動かすこと', '#f8f0d8'); return r; }]]);

/* ---- AV: nine years of silence; no wife; Aoyama and Yanaka, the same day; the question to the men of religion ---- */
const AV = {
  name: '同じ日に', ch: '青山と谷中', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L116', 'L117', 'L118', 'L119']);
    if (b === 'L116' || b === 'L117') { atelier(c, t, {}); taka(c, t, 180, 158, { expr: 'sad', flip: true }); gaka(c, t, 110, 158, {}); plate(c, 40, 44, b === 'L116' ? '九年間、一言も' : '妻を、迎えなかった', '#f8f0d8'); return { z: 1.05, fx: 150, fy: 110 }; }
    graves(c, t, {});
    if (b === 'L118') { plate(c, 40, 44, aft(S, t, 'L118', 2) ? '同じ日に、相次いで' : '青山の墓地と、谷中の墓地', '#f8f0d8'); return { z: 1.04, fx: 160, fy: 100 }; }
    plate(c, 40, 44, '天に行けないのか', '#f8f0d8'); return { z: 1.06 + 0.04 * pk(S, t, 'L119'), fx: 160, fy: 90 };
  }
};

/* ---- AW: ending ---- */
const AW = {
  name: '外科室', ch: '結び', bgm: 'ending', ending: true,
  init(S) { S.tEnd = lastSe(S) + 2.4; S.dur = S.tEnd + 0.6; },
  draw(c, t, S) { kanbai(c, t, 1); plate(c, 40, 44, '泉鏡花「外科室」', '#5c4c5c', '#f8f8fc'); return { z: 1.03, fx: 160, fy: 100 }; }
};

/* ---- short / TikTok scenes ---- */
const SS1 = { name: '外科室', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { theatre(c, t, { nurses: 'back' }); plate(c, 40, 44, aft(S, t, 'S1', 2) ? 'ひとつの、秘密' : '眠り薬を拒んだ夫人', '#f8f0d8'); return { z: 1.12, fx: 150, fy: 104 }; } };
const SST = { name: '高峰様', bgm: 'pulse', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { closeUp(c, t, takaFace({ blink: blinkOf(t, 5) }), { bg: ['#c8d0cc', '#8c9894'], glow: '#ffffff', talk: false }); plate(c, 40, 44, '名を呼んだ、ただ一人', '#f8f0d8'); return { z: 1.04, fx: 160, fy: 104 }; } };
const SS2 = { name: '目を閉じない', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { closeUp(c, t, fujinFace({}), { bg: ['#1c1c2c', '#4c4c6c'], glow: '#e8e8ff', talk: false }); plate(c, 40, 44, '目を、閉じなかった', '#f8e8f0'); return { z: 1.05, fx: 160, fy: 104 }; } };
const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, AR, AS, AT, BU, AV, AW, SS1, SST, SS2];
// a slow drift of the camera in the quiet rooms, so a long talk never sits on a frozen frame
[AZ, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, AR, AS, AT, BU, AV].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S); if (r && r.fx != null) { r.fx += Math.sin(t * 0.35) * 6; r.fy += Math.sin(t * 0.23) * 3; r.z += 0.02 * Math.sin(t * 0.27); } return r; }; });
