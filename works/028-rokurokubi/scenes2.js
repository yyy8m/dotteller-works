/* ================= 文庫 #028 ろくろ首: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const KRC = CU(kairyuFace, ['#0c0c14', '#2c2c44'], 'kairyu', {}, { glow: '#c8c8e8' });
const KRX = CU(kairyuFace, ['#0c0806', '#3c2410'], 'kairyu', { sharp: true }, { glow: '#f8c060', lines: '#a87c3c' });
const KRL = CU(kairyuFace, ['#1c1408', '#6c4c1c'], 'kairyu', { laugh: true }, { glow: '#f8e0a0' });
const ARC = CU(arujiFace, ['#140c08', '#4c3420'], 'aruji', {}, { glow: '#f8c880' });
const ARS = CU(arujiFace, ['#0c0c10', '#3c3428'], 'aruji', { closed: true }, { glow: '#d8c090' });
const RJC = CU(rojinFace, ['#1c140c', '#5c4430'], 'rojin', {}, { glow: '#f8e0b0' });
const TZC = CU(tozokuFace, ['#14140c', '#4c4c2c'], 'tozoku', {}, { glow: '#d8d8a0' });
// a talking flying head, big: no body at all, only the hair streaming and a thin wisp under the chin (no wound, no blood)
function headCU(c, t, o = {}) {
  VG(c, 0, 0, W, H, o.bg || ['#04060a', '#14202c', '#04060a']); glow(c, 160, 100, 140, 100, o.glow || '#a8c0e0', 0.25);
  for (let i = 0; i < 6; i++) { const x = 10 + i * 56; R(c, x, 0, 12, 180, '#0c100c'); }
  const tk = window.__talk, talking = tk && tk.spk === o.spk && tk.mouth > 0.3;
  flyHead(c, 160 + Math.sin(t * 1.3) * 6, 116 + Math.sin(t * 2) * 3, t, Object.assign({ s: 4.6, teeth: talking && !o.grin, dir: 1 }, o));
  return { z: 1 + 0.03 * Math.sin(t * 0.5), fx: 160, fy: 110 };
}
const HEAD_AR = (o = {}) => (c, t) => headCU(c, t, Object.assign({ spk: 'aruji', sk: '#e0bc98', sk2: '#c09c78' }, o));
const HEAD_ON = (c, t) => headCU(c, t, { spk: 'onna', sk: '#f0d4bc', sk2: '#d0b49c', female: true, bg: ['#0a040a', '#2c1424', '#0a040a'], glow: '#e0a8c8' });
const monk = (c, t, x, y, o = {}) => robe(c, o.nb ? KAIRYU_NB : KAIRYU, x, y, Object.assign({ blink: blinkOf(t, 4) }, o));
// the monk with the dead head still biting his left sleeve
function monkHead(c, t, x, y, o = {}) { monk(c, t, x, y, o); const d = o.flip ? -1 : 1; flyHead(c, x - 9 * d, y - 26, t, { s: 0.75, still: true, teeth: true, dir: d, tilt: 0.3 * d }); }
function liePerson(c, st, x, y, o = {}) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); robe(c, st, 0, 0, o); c.restore(); }

/* ---- AZ: cold open — the five headless sleepers by lamplight; the monk understands ---- (moves: the lamp, the fusuma sliding) */
const AZ = withCuts({
  name: '首のない五人', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C3']);
    if (b === 'C3') { nightForest(c, t, {}); moon(c, 250, 40, 16); for (let i = 0; i < 5; i++) flyHead(c, 60 + i * 44 + Math.sin(t + i) * 8, 70 + Math.sin(t * 1.6 + i * 2) * 12 + (i % 2) * 18, t, { s: 1.1, i, female: i === 1 || i === 2, dir: i % 2 ? -1 : 1 });
      plate(c, 40, 46, '首は、どこへ', '#d8e0f0'); return { z: 1.04 + 0.04 * pk(S, t, 'C3'), fx: 160, fy: 90 }; }
    const op = sg(t, at(S, 'C0', 0), at(S, 'C0', 0) + 2);
    smallRoom(c, t, { fusuma: 1, lampX: 260 }); c.save(); c.beginPath(); c.rect(70, 18, 54 * op + 1, 92); c.clip(); R(c, 70, 18, 60, 92, '#2c2014'); c.restore();
    c.save(); c.translate(0, 0); sleepers(c, t, { y: 140, n: 5 }); c.restore();
    if (b === 'C1') stamp(c, t, at(S, 'C1', 1), 160, 70, '頭が、ない', 110);
    else plate(c, 40, 46, '山の上の小屋', '#f8e8b0');
    return { z: 1.05 + 0.05 * pk(S, t, 'C1'), fx: 160, fy: 120 };
  }
}, [['C2', KRX]]);

/* ---- AA: KWAIDAN, 1904 ---- (moves: the book slides in, a head drifts across its cover) */
const AA = {
  name: '怪談', ch: '明治三十七年の怪談集', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    R(c, 0, 0, W, H, '#14100c'); glow(c, 160, 96, 130, 90, '#f8d888', 0.16); const k = eOut(sg(t, at(S, 'L1', 0), at(S, 'L1', 0) + 0.8));
    c.save(); c.translate(0, (1 - k) * 12); R(c, 108, 40, 104, 118, '#3c2c1c'); R(c, 112, 44, 96, 110, '#e8dcc0'); R(c, 112, 44, 8, 110, '#a8946c');
    TX(c, '怪談', 144, 52, '#141418', 16, null); TX(c, 'KWAIDAN', 132, 122, '#5c1c1c', 16, null);
    flyHead(c, 160 + Math.sin(t) * 10, 100 + Math.sin(t * 1.7) * 4, t, { s: 1.3 }); c.restore();
    plate(c, 40, 46, aft(S, t, 'L1', 3) ? '首だけが、夜の森を飛ぶ' : '一九〇四年　小泉八雲', '#f8e8b0');
    return { z: 1.03 + 0.04 * pk(S, t, 'L1'), fx: 160, fy: 96 };
  }
};

/* ---- AB: Isogai, the samurai of Kikuchi; the house falls; he leaves the world ---- (moves: banners flap, then fall) */
const AB = {
  name: '磯貝平太左衛門', ch: '菊池家の侍', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3']);
    kaiDusk(c, t, {});
    if (b === 'L2') { for (let i = 0; i < 4; i++) banner(c, 30 + i * 70, 64, t); robe(c, ISOGAI, 160, 160, { arm: aft(S, t, 'L2', 2) ? 'staff' : 'point', blink: blinkOf(t, 4) }); plate(c, 40, 46, aft(S, t, 'L2', 2) ? '剣も弓も槍も' : '九州　菊池家の侍', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L3', 0), at(S, 'L3', 0) + 2.5);
    for (let i = 0; i < 4; i++) { c.save(); c.translate(31 + i * 70, 134); c.rotate(k * (0.9 + i * 0.15) * (i % 2 ? 1 : -1)); banner(c, -1, -70, t); c.restore(); }
    dim(c, 0.3 * k); robe(c, ISOGAI, 160, 160, { pose: aft(S, t, 'L3', 2) ? 'kneel' : null, expr: 'sad', blink: blinkOf(t, 4) });
    plate(c, 40, 46, aft(S, t, 'L3', 3) ? '浮き世を、捨てる' : '主君を失う', '#f8e8b0');
    return { z: 1.04 + 0.04 * k, fx: 160, fy: 120 };
  }
};

/* ---- AC: the head shaved; the name Kairyu; a samurai's soul under the robe; alone into dangerous lands ---- (moves: hair falls, the monk walks) */
const AC = {
  name: '回龍', ch: '侍の魂', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5']);
    if (b === 'L4') { R(c, 0, 0, W, H, '#1c140c'); glow(c, 160, 100, 120, 80, '#f8d8a0', 0.2); const k = sg(t, at(S, 'L4', 0), at(S, 'L4', 2));
      robe(c, k < 0.5 ? ISOGAI : KAIRYU, 160, 160, { pose: 'sit', blink: blinkOf(t, 5) }); if (k > 0.2 && k < 0.8) for (let i = 0; i < 8; i++) { const y = 90 + ((t * 40 + i * 9) % 60); P(c, 150 + (i * 7) % 22, y, '#141418'); }
      if (aft(S, t, 'L4', 2)) stamp(c, t, at(S, 'L4', 2), 236, 72, '回龍', 80); else plate(c, 40, 46, '髪をそって、僧に', '#f8e8b0'); return { z: 1.05 + 0.04 * k, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L5', 0), lastSe(S)); kaiDusk(c, t, { night: k > 0.6 });
    monk(c, t, lerp(60, 240, k), 160, { f: walk(t), arm: 'staff' }); if (!aft(S, t, 'L5', 2)) { c.save(); c.globalAlpha = 0.35; robe(c, ISOGAI, lerp(60, 240, k), 158, { f: walk(t) }); c.restore(); }
    plate(c, 40, 46, aft(S, t, 'L5', 2) ? '危ない土地へ、ひとりで' : '衣の下の、侍の魂', '#f8e8b0');
    return { z: 1.04, fx: lerp(90, 220, k), fy: 120 };
  }
};

/* ---- AD: dusk in the mountains of Kai; he lies on the grass: rock for a bed, pine root for a pillow ---- (moves: the dusk darkening, the stars) */
const AD = {
  name: '甲斐の山', ch: '野宿', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L7']);
    const k = sg(t, at(S, 'L6', 0), at(S, 'L7', 0)); kaiDusk(c, t, { night: k > 0.5 }); if (k > 0.2 && k <= 0.5) dim(c, (k - 0.2) * 1.2, '#0c1020');
    if (b === 'L6') { monk(c, t, lerp(120, 170, k), 160, { f: walk(t), arm: 'staff' }); plate(c, 40, 46, '甲斐の国、山の中', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    R(c, 110, 148, 60, 10, '#5c5c54'); L(c, 176, 146, 210, 150, '#4c3424', 4); liePerson(c, KAIRYU, 172, 150, { blink: 1 });
    plate(c, 40, 46, aft(S, t, 'L7', 2) ? '松の根を、枕に' : '岩を、寝床に', '#f8e8b0');
    return { z: 1.08, fx: 160, fy: 130 };
  }
};

/* ---- AE: the woodcutter with axe and firewood; "are you not afraid of monsters?" ---- (moves: the woodcutter walks in) */
const AE = withCuts({
  name: '木こり', ch: '化けものが出ます', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9']);
    kaiDusk(c, t, { night: true });
    const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 2)), x = b === 'L9' ? lerp(200, 290, sg(t, at(S, 'L9', 1), lastSe(S))) : lerp(330, 210, k);
    R(c, x + 2, 96, 14, 40, '#6c5434'); for (let i = 0; i < 4; i++) R(c, x + 3 + i * 3, 94, 2, 44, '#8c6c44'); L(c, x - 10, 110, x - 16, 136, '#5c4430', 2); R(c, x - 20, 106, 8, 6, '#a8a8b0');
    robe(c, ARUJI, x, 160, { f: k < 1 || b === 'L9' ? walk(t) : -1, flip: b !== 'L9', blink: blinkOf(t, 4) });
    if (b === 'L9') monk(c, t, x - 40, 160, { f: walk(t), arm: 'staff' }); else monk(c, t, 120, 160, { arm: 'staff' });
    plate(c, 40, 46, b === 'L9' ? '親切な調子' : '斧と、たきぎ', '#f8e8b0');
    return { z: 1.05, fx: b === 'L9' ? x - 20 : 170, fy: 120 };
  }
}, [['KI1', ARC], ['KA1', KRL], ['KI2', ARC]]);

/* ---- AF: the cliff path by moonlight; the flat top, the hut's warm light; the waterfall like a long white robe ---- (moves: the climb, the falling water) */
const AF = {
  name: '山の上の小屋', ch: '満月の頂き', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12']);
    if (b === 'L10') { const k = sg(t, at(S, 'L10', 0), at(S, 'L11', 0)); cliffPath(c, t, k); robe(c, ARUJI, 190, 148, { f: walk(t) }); monk(c, t, 150, 150, { f: walk(t), arm: 'staff' }); plate(c, 40, 46, aft(S, t, 'L10', 2) ? 'とがった岩のあいだ' : 'がけのふち', '#d8e0f0'); return { z: 1.06, fx: 170, fy: 120 }; }
    if (b === 'L11') { hutTop(c, t, {}); const k = sg(t, at(S, 'L11', 0), lastSe(S)); robe(c, ARUJI, lerp(40, 90, k), 160, { f: walk(t) }); monk(c, t, lerp(10, 60, k), 160, { f: walk(t), arm: 'staff' }); plate(c, 40, 46, '陽気な明かり', '#f8e8b0'); return { z: 1.03 + 0.03 * k, fx: 130, fy: 110 }; }
    hutTop(c, t, { hx: 70 }); plate(c, 40, 46, '長い白い着物のような滝', '#e0e8f8');
    return { z: 1.06, fx: 240, fy: 90 };
  }
};

/* ---- AG: the hearth; four bow politely; such refined words; the master's past; Kairyu promises sutras ---- (moves: the fire, the smoke) */
function hearthAll(c, t, o = {}) { hutInside(c, t); for (let i = 0; i < 4; i++) sit(c, HOUSE[i], [56, 96, 226, 266][i], 150, { pose: o.bow ? 'bow' : 'sit', flip: i >= 2, blink: blinkOf(t + i, 4 + i) }); sit(c, ARUJI, 160, 104, { blink: blinkOf(t, 5) }); monk(c, t, 18, 160, { pose: 'sit' }); }
const AG = withCuts({
  name: '炉ばた', ch: '上品な言葉', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L13', 'L14']);
    hearthAll(c, t, { bow: b === 'L13' && aft(S, t, 'L13', 1) });
    plate(c, 40, 46, b === 'L13' ? 'ていねいな、おじぎ' : 'なぜ、上品な言葉を', '#f8e8b0');
    return { z: 1.05, fx: 160, fy: 120 };
  }
}, [['KA2', KRC], ['KI3', (c, t, S) => { const r = ARS(c, t); if (aft(S, t, 'KI3', 3)) stamp(c, t, at(S, 'KI3', 3), 250, 66, '罪', 56); return r; }], ['KI4', ARS], ['KA3', KRC]]);

/* ---- AH: sutras by the lamp; the window: moonlit garden, insects, the waterfall deepening; thirst; the fusuma ---- (moves: the lamp, the crickets, the fusuma) */
const AH = {
  name: 'お経', ch: '夜ふけの庭', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L17']);
    if (b === 'L16') { gardenNight(c, t); plate(c, 40, 46, aft(S, t, 'L16', 3) ? '深くなる、滝の音' : '露にぬれた庭', '#d8e0f0'); return { z: 1.03 + 0.03 * Math.sin(t * 0.3), fx: 160, fy: 100 }; }
    smallRoom(c, t, { open: b === 'L15' && aft(S, t, 'L15', 1) });
    if (b === 'L15') { monk(c, t, 150, 152, { pose: 'sit', arm: 'clasp' }); R(c, 160, 136, 14, 8, '#e8dcc0'); plate(c, 40, 46, '行灯のそばで、お経', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 120 }; }
    const k = sg(t, at(S, 'L17', 2), lastSe(S)); monk(c, t, lerp(150, 100, k), 156, { f: k > 0 && k < 1 ? walk(t) : -1, arm: k > 0.6 ? 'reach' : null, flip: true });
    if (k > 0.7) { const op = (k - 0.7) / 0.3; R(c, 70, 18, 54 * op, 92, '#1c140c'); }
    plate(c, 40, 46, aft(S, t, 'L17', 2) ? 'そっと、ふすまを' : 'のどが、かわく', '#f8e8b0');
    return { z: 1.05 + 0.03 * k, fx: 120, fy: 110 };
  }
};

/* ---- AI (turning point): five bodies, no heads; no blood; the old book: move the body and the head cannot return ---- (moves: the lamp flickers, the monk rises) */
const AI = withCuts({
  name: '五つの体', ch: '頭が、なかった', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    hutInside(c, t, { fire: false }); dim(c, 0.35); andon(c, 290, 132, t); sleepers(c, t, { y: 142, n: 5, heads: b === 'L18' && !aft(S, t, 'L18', 2) });
    if (b === 'L19') { stamp(c, t, at(S, 'L19', 1), 160, 70, '頭が、ない', 110); return { z: 1.08 + 0.06 * pk(S, t, 'L19'), fx: 160, fy: 130 }; }
    if (b === 'L20') { monk(c, t, 300, 160, { expr: 'shock', flip: true }); plate(c, 40, 46, aft(S, t, 'L20', 2) ? '血は、一滴もない' : '人殺しか', '#f8e8b0'); return { z: 1.05, fx: 200, fy: 120 }; }
    plate(c, 40, 46, '横になって眠る五人', '#f8e8b0');
    return { z: 1.06, fx: 160, fy: 130 };
  }
}, [['KA4', (c, t, S) => { const r = KRX(c, t); if (aft(S, t, 'KA4', 3)) stamp(c, t, at(S, 'KA4', 3), 250, 66, 'ろくろ首', 100); return r; }]]);

/* ---- AJ: the master's body dragged out of the window; out by the back door, shadow to shadow into the wood ---- (moves: the body slides, the monk sneaks) */
const AJ = {
  name: '体を外へ', ch: '影から影へ', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22']);
    if (b === 'L21') { const k = sg(t, at(S, 'L21', 0), lastSe(S) - 0.5); smallRoom(c, t, { open: true }); R(c, lerp(80, 210, k), 132, 40, 12, '#6c5438'); R(c, lerp(80, 210, k) - 4, 134, 6, 8, '#6c5438'); monk(c, t, lerp(126, 250, k), 158, { f: walk(t), arm: 'reach' }); plate(c, 40, 46, '主人の体を、窓へ', '#f8e8b0'); return { z: 1.05, fx: lerp(120, 220, k), fy: 120 }; }
    const k = sg(t, at(S, 'L22', 2), lastSe(S)); if (!aft(S, t, 'L22', 2)) { hutTop(c, t, {}); for (let k2 = 0; k2 < 5; k2++) { const ph = (t * 0.4 + k2 * 0.2) % 1; c.save(); c.globalAlpha = 0.5 * (1 - ph); E(c, 120 + ph * 30, 56 - ph * 50, 3, 2, '#c8d0e0'); c.restore(); } plate(c, 40, 46, '屋根の煙出しから', '#d8e0f0'); return { z: 1.06, fx: 120, fy: 80 }; }
    nightForest(c, t); const x = lerp(20, 280, k); c.save(); c.globalAlpha = 0.85; monk(c, t, x, 156, { f: walk(t) }); c.restore(); dim(c, 0.2);
    plate(c, 40, 46, '影から影へ', '#d8e0f0'); return { z: 1.05, fx: x, fy: 120 };
  }
};

/* ---- AK: five heads among the trees, laughing, eating insects; "that fat monk — let's eat him" ---- (moves: the heads fly and circle) */
function headsWood(c, t, o = {}) { nightForest(c, t, { tree: o.tree || 40 }); for (let i = 0; i < (o.n || 5); i++) { const a = t * 0.8 + i * 1.26, r = 46 + (i % 2) * 14; flyHead(c, 180 + Math.cos(a) * r * 1.6, 92 + Math.sin(a) * r * 0.6, t, { s: 1.4, i, female: i === 1 || i === 2, dir: Math.sin(a) > 0 ? -1 : 1, grin: o.grin, wild: o.wild && i === 0, angry: o.wild && i === 0 }); }
  for (let i = 0; i < 8; i++) { const tw = Math.sin(t * 9 + i * 3) > 0.4; if (tw) P(c, 120 + hash(i * 5) * 160, 60 + hash(i * 9) * 70, '#c8f088'); }
  monk(c, t, 40, 158, { blink: blinkOf(t, 3) }); }
const AK = withCuts({
  name: '飛ぶ首', ch: '木の間の五つの首', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    headsWood(c, t, { grin: aft(S, t, 'L23', 3) }); plate(c, 40, 46, aft(S, t, 'L23', 3) ? '笑い、しゃべり、虫を食べる' : '木の幹のうしろから', '#d8e0f0');
    return { z: 1.05 + 0.04 * pk(S, t, 'L23'), fx: 180, fy: 100 };
  }
}, [['KI5', HEAD_AR({ grin: true })], ['KI6', HEAD_AR()]]);

/* ---- AL: the woman's head flies home and back: "the body is gone"; the master's head — eyes wide, hair on end, teeth grinding ---- (moves: the head flits like a bat) */
const AL = withCuts({
  name: '主人の体がない', ch: 'こうもりのように', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25']);
    if (b === 'L24') { const k = sg(t, at(S, 'L24', 0), at(S, 'L24', 0) + 3), back = aft(S, t, 'L24', 3); nightForest(c, t); const x = back ? lerp(320, 170, sg(t, at(S, 'L24', 3), at(S, 'L24', 3) + 1.5)) : lerp(170, 340, k);
      flyHead(c, x, 80 + Math.sin(t * 9) * 8, t, { s: 1.6, female: true, dir: back ? -1 : 1 }); plate(c, 40, 46, back ? 'しゃがれた声' : 'こうもりのように', '#d8e0f0'); return { z: 1.05, fx: x, fy: 90 }; }
    const r = headCU(c, t, { spk: 'aruji', sk: '#e0bc98', sk2: '#c09c78', wild: true, angry: true, teeth: true, bg: ['#100404', '#3c0c0c', '#100404'], glow: '#f86848' }); plate(c, 40, 46, '目が開き、髪が逆立つ', '#f8c8c8'); return r;
  }
}, [['ON1', HEAD_ON], ['KI7', (c, t, S) => { const r = headCU(c, t, { spk: 'aruji', sk: '#e0bc98', sk2: '#c09c78', wild: true, angry: true, bg: ['#100404', '#3c0c0c', '#100404'], glow: '#f86848' }); if (aft(S, t, 'KI7', 8)) stamp(c, t, at(S, 'KI7', 8), 250, 66, 'あそこだ', 100); return r; }]]);

/* ---- AM: the heads fly at him; the sapling swung; four flee; the master's head bites the left sleeve and will not let go; stillness ---- (moves: the swing, the heads diving) */
const AM = {
  name: '袖にかみつく', ch: '若木を振り回す', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28']);
    nightForest(c, t); const sw = Math.sin(t * 7);
    if (b === 'L26') { monk(c, t, 150, 160, { arm: 'staff' }); c.save(); c.translate(156, 116); c.rotate(sw * 1.1); L(c, 0, 0, 0, -56, '#5c7c3c', 3); for (let k = 0; k < 4; k++) L(c, 0, -30 - k * 7, (k % 2 ? 8 : -8), -36 - k * 7, '#7c9c4c', 2); c.restore();
      for (let i = 0; i < 5; i++) { const a = t * 2.2 + i * 1.26; flyHead(c, 150 + Math.cos(a) * 80, 90 + Math.sin(a) * 30, t, { s: 1.3, i, female: i === 1 || i === 2, angry: i === 0, wild: i === 0, teeth: true, dir: Math.cos(a) > 0 ? -1 : 1 }); }
      plate(c, 40, 46, '若木を、振り回す', '#f8e8b0'); return { z: 1.06 + 0.02 * Math.abs(sw), fx: 150, fy: 110 }; }
    if (b === 'L27') { const k = sg(t, at(S, 'L27', 0), at(S, 'L27', 2)); monk(c, t, 150, 160, { arm: 'staff' }); for (let i = 1; i < 5; i++) flyHead(c, 150 + (i % 2 ? 1 : -1) * lerp(70, 220, k), 80 - i * 6, t, { s: 1.2, i, female: i === 1 || i === 2, dir: i % 2 ? 1 : -1 });
      if (aft(S, t, 'L27', 3)) flyHead(c, 141, 134, t, { s: 1.0, still: false, wild: true, angry: true, teeth: true, tilt: 0.3 }); else flyHead(c, 110 + Math.sin(t * 8) * 16, 100 + Math.cos(t * 6) * 10, t, { s: 1.3, wild: true, angry: true, teeth: true });
      plate(c, 40, 46, aft(S, t, 'L27', 3) ? '衣の左の袖に' : '四つの首は、逃げた', '#f8e8b0'); return { z: 1.06, fx: 150, fy: 120 }; }
    monkHead(c, t, 150, 160, { arm: aft(S, t, 'L28', 3) ? null : 'reach' }); dim(c, 0.15 * sg(t, at(S, 'L28', 3), lastSe(S)));
    plate(c, 40, 46, aft(S, t, 'L28', 3) ? '歯だけは、袖に' : '首は、袖を離さない', '#f8e8b0');
    return { z: 1.1, fx: 150, fy: 128 };
  }
};

/* ---- AN: back at the hut — four fled shouting; the dawn; "what a souvenir!"; laughing, he walks down the mountain ---- (moves: the dawn, the four running) */
const AN = withCuts({
  name: 'みやげ', ch: '夜明け', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31']);
    const dawn = b === 'L29' ? 0 : sg(t, at(S, 'L30', 0), at(S, 'L30', 3)) * 0.8 + (b === 'L31' ? 0.2 : 0);
    hutTop(c, t, { dawn });
    if (b === 'L29') { const k = sg(t, at(S, 'L29', 2), lastSe(S)); for (let i = 0; i < 4; i++) robe(c, HOUSE[i], lerp(150, 330, k) + i * 16, 160, { f: walk(t + i), expr: 'shock' }); monkHead(c, t, 90, 160, {}); plate(c, 40, 46, '僧が来た、僧が来た', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 120 }; }
    if (b === 'L30') { monkHead(c, t, 160, 160, {}); plate(c, 40, 46, '東の空が、白む', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L31', 0), lastSe(S)); kaiDusk(c, t, {}); c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#f8d8a8'); c.restore(); monkHead(c, t, lerp(60, 260, k), 160, { f: walk(t), arm: 'staff' });
    plate(c, 40, 46, '大笑いして、山を下りる', '#f8e8b0'); return { z: 1.04, fx: lerp(80, 240, k), fy: 120 };
  }
}, [['KA5', KRL]]);

/* ---- AO: Suwa — a monk walking the main street with a head at his elbow; women faint, children flee; arrest, the cell ---- (moves: the crowd scatters) */
const AO = {
  name: '諏訪', ch: 'ひじに首をぶら下げて', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33']);
    if (b === 'L32') { const k = sg(t, at(S, 'L32', 0), lastSe(S)), run = aft(S, t, 'L32', 6); suwaStreet(c, t); monkHead(c, t, lerp(40, 150, k), 160, { f: walk(t), arm: 'staff' });
      for (let i = 0; i < 4; i++) { const x0 = 200 + i * 30; if (run && i === 1) liePerson(c, TOWN[i], x0, 156, {}); else robe(c, TOWN[i], run ? x0 + (t - at(S, 'L32', 2)) * 40 * (i % 2 ? 1 : 1.4) : x0, 160, { f: run ? walk(t + i) : -1, expr: run ? 'shock' : 'normal', flip: !run }); }
      plate(c, 40, 46, run ? '気を失い、逃げ出す' : '信州、諏訪の大通り', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    R(c, 0, 0, W, H, '#1c1814'); for (let x = 60; x < 270; x += 16) R(c, x, 30, 5, 130, '#3c2c1c'); R(c, 56, 30, 216, 6, '#3c2c1c'); R(c, 56, 150, 216, 6, '#3c2c1c');
    monkHead(c, t, 160, 152, { pose: 'sit' }); for (let i = 0; i < 2; i++) robe(c, YAKU[i], 30 + i * 260, 160, { flip: i === 1, arm: 'staff' });
    plate(c, 40, 46, aft(S, t, 'L33', 1) ? '殺された人の首か' : '牢へ', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 };
  }
};

/* ---- AP: the court — "the head came to me"; his great laugh; nobody laughs; death decided — one old official rises ---- (moves: the officials, the laugh) */
const AP = withCuts({
  name: '取り調べ', ch: 'ずぶとい罪人', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const up = aft(S, t, 'L34', 6); court(c, t, { officials: false }); for (let i = 0; i < 3; i++) sit(c, YAKU[i], 60 + i * 50, 112, { blink: blinkOf(t + i, 4 + i), expr: aft(S, t, 'L34', 2) ? 'angry' : 'normal' }); robe(c, ROJIN, 250, 112, { pose: up ? null : 'sit', blink: blinkOf(t, 6) }); monkHead(c, t, 160, 150, { pose: 'kneel' });
    plate(c, 40, 46, up ? '年老いた役人が' : aft(S, t, 'L34', 2) ? '役人は、笑わない' : '大笑い', '#f8e8b0');
    if (aft(S, t, 'L34', 4) && !up) stamp(c, t, at(S, 'L34', 4), 250, 66, '死罪', 64);
    return { z: 1.04 + 0.04 * pk(S, t, 'L34'), fx: up ? 240 : 160, fy: 110 };
  }
}, [['KA6', KRL], ['RO1', RJC]]);

/* ---- AQ (truth): the old man turns the head over: a strange red mark; the neck smooth as a leaf falling — "it is a rokurokubi"; "you were a samurai"; the name ---- (moves: the head turned, the red marks glowing) */
const AQ = withCuts({
  name: '赤い文字', ch: '真実', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35']);
    R(c, 0, 0, W, H, '#1c140c'); glow(c, 160, 96, 120, 90, '#f8e0b0', 0.25); R(c, 100, 120, 120, 8, '#5c4430');
    const k = sg(t, at(S, 'L35', 0), at(S, 'L35', 3)), turn = aft(S, t, 'L35', 2);
    flyHead(c, 160, 114, t, { s: 3.4, still: true, dir: turn ? -1 : 1, tilt: Math.sin(t * 0.8) * 0.15 });
    if (turn) { const a = 0.6 + 0.4 * Math.sin(t * 4); glow(c, 128, 84, 22, 16, '#f83838', 0.2 * a); c.save(); c.globalAlpha = a; TX(c, '文', 120, 76, '#e81818', 16, null); c.restore(); }
    for (let i = 0; i < 2; i++) { const lx = 230 + Math.sin(t * 1.2 + i) * 30, ly = 60 + ((t * 18 + i * 50) % 90); E(c, lx, ly, 5, 2.5, '#c8883c'); }
    plate(c, 40, 46, aft(S, t, 'L35', 5) ? '落ち葉のように、なめらか' : turn ? '妙な赤い文字' : '首を、ひっくり返す', '#f8e8b0');
    return { z: 1.04 + 0.04 * k, fx: 160, fy: 100 };
  }
}, [['RO2', (c, t, S) => { const r = RJC(c, t); if (aft(S, t, 'RO2', 2)) stamp(c, t, at(S, 'RO2', 2), 250, 66, '本当だ', 90); return r; }], ['RO3', (c, t, S) => { if (!aft(S, t, 'RO3', 2)) return RJC(c, t); court(c, t, { officials: false }); for (let i = 0; i < 3; i++) sit(c, YAKU[i], 60 + i * 50, 112, { blink: blinkOf(t + i, 4 + i) }); robe(c, ROJIN, 220, 140, { arm: 'point', flip: true, blink: blinkOf(t, 6) }); monkHead(c, t, 150, 150, { pose: 'kneel' }); plate(c, 40, 46, '侍の風がある', '#f8e8b0'); return { z: 1.06, fx: 180, fy: 110 }; }], ['KA7', (c, t, S) => { const r = closeUp(c, t, isogaiFace({ blink: blinkOf(t, 5) }), { bg: ['#0c0c14', '#2c2c4c'], glow: '#c8c8f0', spk: 'kairyu', lines: '#5c5c9c' }); if (aft(S, t, 'KA7', 2)) stamp(c, t, at(S, 'KA7', 2), 226, 66, '磯貝平太左衛門', 150); return r; }]]);

/* ---- AR: the murmur of admiration; feasted at the governor's; he leaves Suwa, the head still on his sleeve ---- (moves: the bows, the walk) */
const AR = {
  name: '感嘆のささやき', ch: '国守のもてなし', bgm: 'carnival',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const k = sg(t, at(S, 'L36', 4), lastSe(S));
    if (!aft(S, t, 'L36', 4)) { court(c, t); for (let i = 0; i < 3; i++) if (Math.sin(t * 5 + i * 2) > 0.3) { TX(c, '…', 70 + i * 50, 84, '#f8f0d8', 16, null); } monkHead(c, t, 160, 150, { pose: 'sit' }); plate(c, 40, 46, aft(S, t, 'L36', 2) ? '国守の屋敷で' : '感嘆のささやき', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    suwaStreet(c, t); monkHead(c, t, lerp(140, 300, k), 160, { f: walk(t), arm: 'staff' }); plate(c, 40, 46, '首は、持ったまま', '#f8e8b0');
    return { z: 1.04, fx: lerp(150, 260, k), fy: 120 };
  }
};

/* ---- AS: and what became of the head? the robber; "five ryo"; "if it brings trouble, don't say I cheated you" ---- (moves: the robe handed over, the coins) */
const AS = withCuts({
  name: '追いはぎ', ch: 'その首を、売ってくれ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L37', 'L38', 'L39']);
    if (b === 'L37') { R(c, 0, 0, W, H, '#0c0a08'); glow(c, 160, 100, 100, 70, '#c8a888', 0.18); flyHead(c, 160, 100, t, { s: 3, still: true, teeth: true, tilt: 0.2 }); plate(c, 40, 46, 'その首は、どうなったか', '#f8e8b0'); return { z: 1.04 + 0.04 * pk(S, t, 'L37'), fx: 160, fy: 100 }; }
    kaiDusk(c, t, {});
    if (b === 'L38') { const give = aft(S, t, 'L38', 3); robe(c, TOZOKU, 210, 160, { arm: 'point', flip: true, blink: blinkOf(t, 4) }); if (give) { robe(c, KAIRYU_NB, 120, 160, { arm: 'reach' }); R(c, 140, 120, 18, 16, '#2c2c34'); flyHead(c, 147, 116, t, { s: 0.75, still: true, teeth: true }); } else monkHead(c, t, 120, 160, {});
      plate(c, 40, 46, give ? 'すぐに、衣を脱いで' : '着物を脱げ', '#f8e8b0'); return { z: 1.05, fx: 165, fy: 120 }; }
    const k = sg(t, at(S, 'L39', 0), lastSe(S)); robe(c, TOZOKU_M, 210, 160, { flip: true, blink: blinkOf(t, 4) }); robe(c, KAIRYU_NB, lerp(110, -20, k), 160, { f: walk(t), flip: true });
    plate(c, 40, 46, '大笑いして、去る', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 };
  }
}, [['TO1', (c, t, S) => { const r = TZC(c, t); if (aft(S, t, 'TO1', 4)) stamp(c, t, at(S, 'TO1', 4), 250, 66, '五両', 64); return r; }], ['KA8', KRL]]);

/* ---- AT: the robber scares people with it; hears the true story near Suwa; finds the empty hut; buries the head; the mound remains ---- (moves: the dig, the incense) */
const AT = {
  name: 'ろくろ首の塚', ch: '今でも、そこに', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L40', 'L41', 'L42']);
    if (b === 'L40') { const scared = aft(S, t, 'L40', 2); suwaStreet(c, t); robe(c, TOZOKU_M, 140, 160, { arm: scared ? null : 'up', expr: scared ? 'shock' : 'normal' }); flyHead(c, 130, scared ? 134 : 96, t, { s: 0.8, still: true, teeth: true });
      if (!scared) for (let i = 0; i < 2; i++) robe(c, TOWN[i], 220 + (t * 30 % 60) + i * 30, 160, { f: walk(t + i), expr: 'shock' });
      plate(c, 40, 46, scared ? 'たたりが、恐ろしく' : '人をおどかして回る', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 120 }; }
    if (b === 'L41') { const dig = aft(S, t, 'L41', 3); if (!dig) { hutTop(c, t, { kakei: false }); dim(c, 0.3); robe(c, TOZOKU_M, 200, 160, {}); plate(c, 40, 46, 'もう、だれもいない', '#d8e0f0'); return { z: 1.05, fx: 160, fy: 110 }; }
      mound(c, t, { incense: aft(S, t, 'L41', 5) }); robe(c, TOZOKU_M, 210, 160, { pose: aft(S, t, 'L41', 5) ? 'bow' : 'kneel' }); plate(c, 40, 46, 'ていねいに、とむらう', '#f8e8b0'); return { z: 1.06, fx: 170, fy: 120 }; }
    const k = sg(t, at(S, 'L42', 0), lastSe(S)); mound(c, t, { incense: true }); dim(c, 0.4 * k);
    plate(c, 40, 46, 'ろくろ首の塚', '#f8e8b0');
    return { z: 1.03 + 0.05 * k, fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: 'ろくろ首', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const op = Math.min(1, t / 1.5); smallRoom(c, t, { fusuma: 1, lampX: 260 }); R(c, 70, 18, 54 * op, 92, '#2c2014'); sleepers(c, t, { y: 140, n: 5, heads: t < 1.2 }); if (t > 2.5) stamp(c, t, 2.5, 160, 70, '首がない', 100); return { z: 1.06, fx: 160, fy: 120 }; } };
const SS2 = { name: '飛ぶ首', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { headsWood(c, t, { grin: true }); return { z: 1.06, fx: 180, fy: 100 }; } };
