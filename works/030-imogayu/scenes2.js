/* ================= 文庫 #030 芋粥: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const GOC = CU(goiFace, ['#141418', '#3c4048'], 'goi', {}, { glow: '#c8d0d8' });
const GOW = CU(goiFace, ['#0c0c10', '#2c2c38'], 'goi', { k: 'w', brow: 'worry' }, { glow: '#a8b0c8' });
const THC = CU(toshiFace, ['#0c1020', '#1c3460'], 'toshihito', {}, { glow: '#a8c0f8' });
const THL = CU(toshiFace, ['#1c1408', '#5c3c1c'], 'toshihito', { laugh: true }, { glow: '#f8d088' });
const KDC = CU(kodomoFace, ['#1c1408', '#6c5430'], 'kodomo', {}, { glow: '#f8d8a0' });
const RTC = CU(rotoFace, ['#1c100c', '#5c3424'], 'roto', {}, { glow: '#f8c8a0' });
const RTN = CU(rotoFace, ['#04060c', '#1c2438'], 'roto', {}, { glow: '#a8b8e0' });
const AIC = CU(ariFace, ['#140c18', '#4c3454'], 'arihito', {}, { glow: '#e0c8f0' });
const goi = (c, t, x, y, o = {}) => robe(c, GOI, x, y, Object.assign({ blink: blinkOf(t, 4) }, o));
const toshi = (c, t, x, y, o = {}) => robe(c, TOSHI, x, y, Object.assign({ blink: blinkOf(t + 1, 5), s: 1.15 }, o));
// a paper slip stuck on a topknot (the colleagues' prank)
function slip(c, x, y, t) { const w = Math.sin(t * 4) * 1.5; PF(c, [x, y, x + 8 + w, y - 3, x + 9 + w, y + 8, x + 1, y + 10], '#f0ece0'); L(c, x + 2, y + 3, x + 7, y + 2, '#8c8c8c'); }
function thought(c, t, x, y0, s = 1) { const y = y0 + Math.round(Math.sin(t * 1.5) * 3); for (let k = 0; k < 3; k++) E(c, x - 22 + k * 8, y + 24 - k * 7, 2 + k, 2 + k, '#f0ece4'); E(c, x, y, 26 * s, 18 * s, '#f0ece4'); E(c, x, y, 24 * s, 16 * s, '#fcfaf4'); wan(c, x, y + 4, 1.1 * s, { full: true, steam: true, t }); }
function dog(c, t, x, y, o = {}) { c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); const j = o.hit ? Math.sin(t * 20) : 0; E(c, 0, -8 + j, 10, 5, '#c8a878'); E(c, 10, -12 + j, 5, 4, '#c8a878'); PF(c, [8, -15 + j, 9, -19 + j, 11, -15 + j], '#a88858'); P(c, 12, -13 + j, '#141010'); for (const lx of [-7, -3, 4, 8]) R(c, lx, -4, 2, 4, '#a88858'); L(c, -10, -9, -14, -14 + j, '#c8a878', 2); L(c, 9, -9 + j, 30, -16, '#8c6c3c', 1); c.restore(); }

/* ---- AZ: cold open — the morning yard: yams heaped to the eaves, the cauldrons, the steam; one man; "what happened in his heart" ---- */
const AZ = withCuts({
  name: '山の芋の山', ch: 'プロローグ', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C3']);
    if (b === 'C3') { breakfast(c, t, { n: 1, px: 210, behind: () => goi(c, t, 130, 132, { pose: 'sit', s: 1.1 }) }); dim(c, 0.25); plate(c, 40, 44, '夢にまで見た、芋粥', '#f8e8b0'); return { z: 1.06 + 0.06 * pk(S, t, 'C3'), fx: 160, fy: 110 }; }
    imoYard(c, t, { heap: b === 'C0' ? 0.3 + 0.7 * sg(t, at(S, 'C0', 0), at(S, 'C0', 3)) : 1, kama: b === 'C1', maids: b === 'C1', haze: b === 'C1' ? sg(t, at(S, 'C1', 0), at(S, 'C1', 2)) : 0 });
    if (b === 'C1') { plate(c, 40, 44, '湯気が、庭いっぱいに', '#f8e8b0'); if (aft(S, t, 'C1', 3)) plate(c, 40, 68, '一人の男のために', '#f8c890'); return { z: 1.04, fx: 200, fy: 100 }; }
    plate(c, 40, 44, '軒に届く、山の芋', '#f8e8b0'); if (aft(S, t, 'C0', 4)) plate(c, 40, 68, '二千本から三千本', '#f8e8b0');
    return { z: 1.04 + 0.04 * pk(S, t, 'C0'), fx: 130, fy: 100 };
  }
}, [['C2', (c, t, S) => { const r = GOC(c, t); plate(c, 40, 44, '五位と呼ばれた侍', '#f8e8b0'); return r; }]]);

/* ---- AA: 1916; the Heian court; among the Regent Mototsune's samurai, a man called Goi ---- */
const AA = {
  name: '五位', ch: '大正五年の短編', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    samuraiHall(c, t, { sams: 3 }); goi(c, t, 90, 158, { pose: 'sit' });
    yearFlash(c, t, at(S, 'L1', 0), '1916', 216, 10, '大正五年');
    plate(c, 40, 44, aft(S, t, 'L1', 4) ? '摂政・藤原基経の侍所' : aft(S, t, 'L1', 2) ? '時は、平安時代' : '芥川龍之介', '#f8e8b0');
    if (aft(S, t, 'L1', 5)) plate(c, 40, 68, '五位と呼ばれる男', '#c8d8e8');
    return { z: 1.04, fx: 120, fy: 120 };
  }
};

/* ---- AB: no name survives; short, red nose, drooping eyes, thin moustache, past forty; faded suikan, wilted eboshi ---- */
const AB = withCuts({
  name: 'さえない男', ch: '名もない侍', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3', 'L4']);
    if (b === 'L4') { kyoStreet(c, t, { winter: true }); goi(c, t, 120 + (t * 10) % 40, 158, { f: walk(t) }); plate(c, 40, 44, '色のさめた水干', '#c8d0d8'); if (aft(S, t, 'L4', 2)) plate(c, 40, 68, '同じ役目を、毎日', '#f8e8b0'); return { z: 1.04, fx: 140, fy: 120 }; }
    R(c, 0, 0, W, H, '#0c0c10'); glow(c, 160, 100, 120, 90, '#8c94a8', 0.2); c.save(); c.globalAlpha = 0.5; goi(c, t, 160, 160, { s: 1.5 }); c.restore();
    plate(c, 40, 44, '名前は、伝わらない', '#c8d0d8'); if (aft(S, t, 'L2', 2)) plate(c, 40, 68, '平凡な男', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['L3', (c, t, S) => { const r = GOC(c, t); plate(c, 40, 44, aft(S, t, 'L3', 4) ? '年は、四十過ぎ' : '鼻は赤く、目じりは下がる', '#f8e8b0'); return r; }]]);

/* ---- AC: nobody pays him the heed of a fly; the superiors' hand-signs and sneers; the colleagues' teasing ---- */
const AC = {
  name: '侍所', ch: 'ハエほどの注意も', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7']);
    samuraiHall(c, t, { sams: b === 'L5' ? 3 : 0 });
    if (b === 'L6') { robe(c, ARI, 210, 158, { arm: aft(S, t, 'L6', 1) ? 'point' : null, flip: true, s: 1.1 }); goi(c, t, 110, 158, { pose: aft(S, t, 'L6', 3) ? 'bow' : null });
      plate(c, 40, 44, aft(S, t, 'L6', 3) ? '鼻で笑って、背を向ける' : '用を言うのも、手まねだけ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    if (b === 'L7') { for (let i = 0; i < 3; i++) robe(c, SAMS[i], 180 + i * 40, 158, { arm: i === 1 ? 'point' : null, flip: true, expr: 'grin', blink: blinkOf(t + i, 5) }); goi(c, t, 100, 158, {});
      plate(c, 40, 44, '鼻のこと、口ひげのこと', '#f8e8b0'); if (aft(S, t, 'L7', 3)) plate(c, 40, 68, 'たちの悪い、いたずら', '#f8c8a0'); return { z: 1.04, fx: 150, fy: 120 }; }
    goi(c, t, 90, 158, { pose: 'sit' }); for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i) % 2; if (ph < 1) { E(c, 210 + i * 40, 104, 10, 6, '#f0ece4'); P(c, 206 + i * 40, 104, '#5c5c5c'); P(c, 210 + i * 40, 104, '#5c5c5c'); P(c, 214 + i * 40, 104, '#5c5c5c'); } }
    { const fx = 120 + Math.sin(t * 3) * 20, fy = 100 + Math.cos(t * 4) * 10; R(c, fx, fy, 2, 2, '#141418'); P(c, fx - 1, fy - 1, '#a8b0c0'); P(c, fx + 2, fy - 1, '#a8b0c0'); }
    plate(c, 40, 44, 'ハエほどの注意も、払わない', '#f8e8b0'); if (aft(S, t, 'L5', 3)) plate(c, 40, 68, 'おしゃべりを、やめない', '#c8d8e8');
    return { z: 1.04, fx: 150, fy: 120 };
  }
};

/* ---- AD: a paper slip on his topknot: "ikenu no, omi-tachi wa"; the young man from Tanba who could not forget it ---- */
const AD = withCuts({
  name: 'いけぬのう', ch: 'いけぬのう、お身たちは', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10', 'L11']);
    samuraiHall(c, t, { sams: 0 });
    if (b === 'L8') { goi(c, t, 150, 158, { s: 1.2 }); slip(c, 156, 98, t); for (let i = 0; i < 2; i++) robe(c, SAMS[i], 240 + i * 34, 158, { expr: 'grin', flip: true }); plate(c, 40, 44, aft(S, t, 'L8', 3) ? 'まげに、紙切れ' : 'それでも、顔色を変えない', '#f8e8b0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L11') { goi(c, t, 110, 158, {}); robe(c, SEINEN, 230, 158, { flip: true }); for (let i = 0; i < 3; i++) robe(c, SAMS[i], 160 + i * 26, 158, { flip: true, expr: 'grin', s: 0.85 }); plate(c, 40, 44, '青年、ただ一人だけ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 120 }; }
    robe(c, SEINEN, 220, 158, { flip: true, s: 1.2 }); goi(c, t, 110, 158, { pose: 'sit' });
    if (b === 'L10') { glow(c, 100, 130, 50, 40, '#f8e0b0', 0.25 * sg(t, at(S, 'L10', 0), at(S, 'L10', 3))); plate(c, 40, 44, '別の人に、見えてきた', '#f8e8b0'); if (aft(S, t, 'L10', 4)) plate(c, 40, 68, 'べそをかいている、人間', '#f8d8a0'); return { z: 1.05, fx: 140, fy: 120 }; }
    plate(c, 40, 44, '丹波から来た、若い侍', '#c8e0c8'); return { z: 1.04, fx: 180, fy: 120 };
  }
}, [['GO1', (c, t, S) => { const r = GOW(c, t); slip(c, 176, 34, t); return r; }]]);

/* ---- AE: the boys and the stray dog; "let him be"; "mind your own business, red-nose!" ---- */
const AE = withCuts({
  name: '鼻赤め', ch: 'いらぬ世話', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15']);
    kyoStreet(c, t, { winter: true });
    if (b === 'L15') { dim(c, 0.35); goi(c, t, 160, 158, { s: 1.2, pose: 'bow' }); plate(c, 40, 44, '顔を、打たれたように', '#c8d0d8'); if (aft(S, t, 'L15', 3)) plate(c, 40, 68, '恥をかいた自分が、情けない', '#c8d0d8'); return { z: 1.05 + 0.04 * pk(S, t, 'L15'), fx: 160, fy: 110 }; }
    const hit = b === 'L12'; dog(c, t, 190, 160, { hit: hit && Math.sin(t * 6) > 0 });
    for (let i = 0; i < 3; i++) robe(c, i === 0 ? KODOMO : KIDS[i], 220 + i * 24, 158, { s: 0.75, flip: true, arm: hit && i === 0 ? 'up' : null, expr: b === 'L14' ? 'normal' : 'grin' });
    goi(c, t, b === 'L12' ? 80 : 150, 158, { arm: b === 'L13' ? 'reach' : null });
    plate(c, 40, 44, b === 'L14' ? 'さげすむように、見る' : b === 'L13' ? '相手は子ども、少し勇気が' : '迷い犬を、たたく子どもたち', '#f8e8b0');
    return { z: 1.04, fx: 180, fy: 120 };
  }
}, [['GO2', GOC], ['KO1', (c, t, S) => { const r = KDC(c, t); if (aft(S, t, 'KO1', 2)) stamp(c, t, at(S, 'KO1', 2), 240, 60, '鼻赤め', 90); return r; }]]);

/* ---- AF: but he had one wish: imogayu — yam in amazura syrup, fit for the emperor; a sip a year; to drink his fill ---- */
const AF = {
  name: '芋粥', ch: 'ただ一つの願い', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L19']);
    if (b === 'L17') { R(c, 0, 0, W, H, '#1c1410'); glow(c, 200, 100, 100, 70, '#f8d890', 0.25); wan(c, 220, 106, 3.2, { full: true, steam: true, t }); yam(c, 70, 128, 70, 6, -0.1); plate(c, 40, 44, '山の芋を、甘葛で煮た粥', '#f8e8b0'); if (aft(S, t, 'L17', 3)) plate(c, 40, 68, '天皇の食卓にも', '#f8d080'); return { z: 1.04, fx: 210, fy: 100 }; }
    if (b === 'L18') { feastHall(c, t); goi(c, t, 130, 158, { pose: 'sit' }); wan(c, 160, 124, 1.0, { full: false, steam: true, t }); plate(c, 40, 44, '年に一度の、宴のとき', '#f8e8b0'); if (aft(S, t, 'L18', 2)) plate(c, 40, 68, 'のどをうるおすほど', '#c8d8e8'); return { z: 1.05, fx: 150, fy: 120 }; }
    samuraiHall(c, t, { sams: 0 }); goi(c, t, 120, 158, { pose: 'sit', s: 1.1 });
    const k = b === 'L19' ? 1 : sg(t, at(S, 'L16', 3), at(S, 'L16', 5)); if (k > 0) { c.save(); c.globalAlpha = k; thought(c, t, 236, 108, 1.1); c.restore(); }
    plate(c, 40, 44, b === 'L19' ? '飽きるほど、飲んでみたい' : '何の望みも、なかったのか', b === 'L19' ? '#f8d080' : '#f8e8b0'); if (b === 'L19' && aft(S, t, 'L19', 3)) plate(c, 40, 68, '誰にも、話したことはない', '#c8d8e8');
    return { z: 1.04 + 0.03 * pk(S, t, b), fx: 170, fy: 100 };
  }
};

/* ---- AG: New Year's second day, the feast; "when will I ever tire of it"; Toshihito laughs: "I shall let you tire of it" ---- */
const AG = withCuts({
  name: '正月の宴', ch: 'お飽かせ申そう', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23', 'L24', 'L25', 'L26']);
    feastHall(c, t);
    if (b === 'L23') { toshi(c, t, 200, 158, { pose: 'sit', flip: true, s: 1.3 }); { const lift = Math.max(0, Math.sin(t * 2)) * 10; R(c, 162, 128 - lift, 8, 4, '#c8b8a0'); E(c, 166, 126 - lift, 4, 2, '#8c2c1c'); } plate(c, 40, 44, '藤原利仁', '#a8c0f8'); if (aft(S, t, 'L23', 2)) plate(c, 40, 68, 'たくましい大男の武人', '#f8e8b0'); return { z: 1.05, fx: 200, fy: 110 }; }
    for (let i = 0; i < 3; i++) { tray(c, 176 + i * 38, 138); sit(c, SAMS[i], 176 + i * 38, 158, { flip: true, expr: b === 'L25' ? 'grin' : 'normal', blink: blinkOf(t + i, 5), s: 0.9 }); }
    goi(c, t, 100, 158, { pose: 'sit' }); tray(c, 124, 140); wan(c, 124, 132, 0.8, { full: b === 'L21', t });
    if (b === 'L25') { toshi(c, t, 290, 150, { pose: 'sit', flip: true, expr: 'grin' }); for (let i = 0; i < 4; i++) { const ph = (t * 2 + i * 0.4) % 1; c.save(); c.globalAlpha = 1 - ph; TX(c, 'ハ', 190 + i * 30, 100 - ph * 20, '#f8e8b0', 16, null); c.restore(); } plate(c, 40, 44, 'いっせいに、吹き出す', '#f8e8b0'); return { z: 1.04, fx: 170, fy: 120 }; }
    if (b === 'L26') { const k = pk(S, t, 'L26'); c.save(); c.globalAlpha = 0.5 * k; R(c, 0, 0, W, H, '#1c1410'); c.restore(); glow(c, 100, 130, 50, 50, '#f8d890', 0.3 * k); plate(c, 40, 44, '芋粥の二文字で、頭がいっぱい', '#f8d080'); return { z: 1.05 + 0.06 * k, fx: 110, fy: 120 }; }
    if (b === 'L24') { toshi(c, t, 290, 150, { pose: 'sit', flip: true }); plate(c, 40, 44, 'みんなの目が、集まる', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 120 }; }
    if (b === 'L20') yearFlash(c, t, at(S, 'L20', 0), '正月', 216, 10, '二日');
    plate(c, 40, 44, b === 'L22' ? '空のお椀を、しげしげと' : b === 'L21' ? '今年は、とくに少ない' : '臨時の客の宴', '#f8e8b0');
    return { z: 1.04, fx: 130, fy: 120 };
  }
}, [['GO3', GOC], ['TO1', THL], ['TO2', THL], ['TO3', THC], ['GO4', (c, t, S) => { const r = GOW(c, t); plate(c, 40, 44, 'かたじけのうござる', '#f8e8b0'); return r; }]]);

/* ---- AH: a few days later, along the Kamo; "hot springs near Higashiyama"; past Awataguchi, Yamashina, Seki-yama, Miidera; "to Tsuruga" ---- */
const AH = withCuts({
  name: '旅', ch: '敦賀まで', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'L29', 'L30', 'L31', 'L32']);
    const two = (bg, plateTxt, col) => { bg(); rider(c, t, TOSHI, 180, 160, { col: '#d8c898', walk: true, saddle: true, s: 1.1 }); rider(c, t, GOI, 100, 160, { col: '#a8a8b0', dapple: true, walk: true, saddle: true }); if (plateTxt) plate(c, 40, 44, plateTxt, col || '#f8e8b0'); };
    if (b === 'L27') { two(() => kamoBank(c, t), '加茂川の河原'); if (aft(S, t, 'L27', 2)) plate(c, 40, 68, '利仁と、五位', '#c8d8e8'); return { z: 1.04, fx: 150, fy: 110 }; }
    if (b === 'L28') { two(() => kamoBank(c, t), '東山の湯へ、行こう'); if (aft(S, t, 'L28', 3)) plate(c, 40, 68, 'すっかり、信じている', '#c8d8e8'); return { z: 1.04, fx: 150, fy: 110 }; }
    if (b === 'L29') { two(() => winterField(c, t, {}), '粟田口を、過ぎても'); return { z: 1.04, fx: 150, fy: 110 }; }
    if (b === 'L30') { const k = pk(S, t, 'L30'); two(() => winterField(c, t, { dusk: k > 0.7 }), k < 0.35 ? '山科も過ぎ' : k < 0.7 ? '関山も越え' : '三井寺の前まで'); return { z: 1.04, fx: 150, fy: 110 }; }
    if (b === 'L31') { R(c, 0, 0, W, H, '#0c1014'); for (let i = 0; i < 4; i++) PF(c, [i * 80 - 20, 150, i * 80 + 30, 60 + (i % 2) * 20, i * 80 + 90, 150], ['#1c2c2c', '#24343c', '#1c2828', '#2c3c44'][i]); { const q = sg(t, at(S, 'L31', 0), at(S, 'L31', 0) + 4); L(c, 40, 140, 40 + 250 * q, 140 - 70 * q, '#f8d080', 2); for (let k = 0; k < 3; k++) { const ph = (t * 0.7 + k * 0.33) % 1; c.save(); c.globalAlpha = 1 - ph; c.strokeStyle = '#f84040'; c.beginPath(); c.arc(290, 70, 5 + ph * 14, 0, TAU); c.stroke(); c.restore(); } } E(c, 40, 140, 4, 4, '#f8e8b0'); E(c, 290, 70, 5, 5, '#f84040');
      plate(c, 40, 44, '越前の、敦賀', '#f8c8a0'); if (aft(S, t, 'L31', 3)) plate(c, 40, 68, '盗賊のうわさも', '#c8c8d8'); return { z: 1.04, fx: 170, fy: 100 }; }
    two(() => winterField(c, t, { dusk: true }), '芋粥に、飽きたい', '#f8d080'); if (aft(S, t, 'L32', 1)) plate(c, 40, 68, 'その思いだけで', '#c8d8e8'); return { z: 1.04, fx: 150, fy: 110 };
  }
}, [['GO5', GOC], ['TO4', THC], ['GO6', GOW], ['TO5', (c, t, S) => { const r = THL(c, t); if (aft(S, t, 'TO5', 1)) stamp(c, t, at(S, 'TO5', 1), 240, 60, '敦賀', 80); return r; }], ['GO7', GOW], ['TO6', THC]]);

/* ---- AI: the fox on the winter field; Toshihito grabs it by the hind legs and sends it to Tsuruga with a message ---- */
const AI = withCuts({
  name: '狐', ch: '坂本の狐', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L33', 'L34', 'L35']);
    winterField(c, t, { dusk: b !== 'L33' });
    if (b === 'L33') { const k = sg(t, at(S, 'L33', 4), at(S, 'L33', 6)); const caught = aft(S, t, 'L33', 6);
      if (!caught) { fox(c, t, lerp(250, 280, k), 150, 1.4, { run: k > 0 }); rider(c, t, TOSHI, lerp(120, 250, k), 160, { col: '#d8c898', walk: true, saddle: true, s: 1.1 }); }
      else { toshi(c, t, 200, 158, { arm: 'up' }); fox(c, t, 214, 92, 1.3, { hang: true }); }
      rider(c, t, GOI, 70, 160, { col: '#a8a8b0', dapple: true, saddle: true }); plate(c, 40, 44, caught ? '後ろ足を、つかむ' : '冬の野、一匹の狐', '#f8e8b0'); return { z: 1.04, fx: 190, fy: 110 }; }
    if (b === 'L34') { const k = sg(t, at(S, 'L34', 0), lastSe(S)); fox(c, t, lerp(150, 330, k), 150 - Math.sin(Math.min(1, k * 3) * Math.PI) * 30, 1.2, { run: true }); toshi(c, t, 110, 158, { arm: 'point', flip: false }); plate(c, 40, 44, '夕日の中を、どこまでも', '#f8d8a0'); return { z: 1.04, fx: 180, fy: 110 }; }
    toshi(c, t, 200, 158, {}); goi(c, t, 130, 158, { arm: null }); plate(c, 40, 44, '狐さえ使う、野育ちの武人', '#f8e8b0'); return { z: 1.05, fx: 170, fy: 110 };
  }
}, [['TO7', (c, t, S) => { winterField(c, t, {}); toshi(c, t, 222, 162, { arm: 'up', s: 1.5 }); fox(c, t, 248, 84, 1.8, { hang: true }); plate(c, 40, 44, '今夜のうちに、敦賀へ', '#f8e8b0'); if (aft(S, t, 'TO7', 6)) plate(c, 40, 68, '高島まで、迎えを', '#f8d080'); return { z: 1.05, fx: 170, fy: 100 }; }]]);

/* ---- AJ: Takashima by Lake Biwa: twenty or thirty men with two saddled horses; the possessed lady; "even beasts serve Toshihito" ---- */
const AJ = withCuts({
  name: '高島', ch: '迎え', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37']);
    takashima(c, t);
    if (b === 'L37') { toshi(c, t, 200, 158, { expr: 'grin' }); goi(c, t, 120, 158, { expr: 'shock' }); plate(c, 40, 44, 'わざと、あきれてみせる', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 110 }; }
    const k = sg(t, at(S, 'L36', 0), at(S, 'L36', 0) + 6);
    for (let i = 0; i < 6; i++) robe(c, MEN[i % 3], lerp(300, 190, k) + i * 22, 158, { f: walk(t + i), flip: true, s: 0.8 });
    horse(c, t, lerp(300, 150, k), 150, 0.9, { flip: true, col: '#d8c898', saddle: true, walk: k < 1 }); horse(c, t, lerp(330, 186, k), 150, 0.9, { flip: true, col: '#a8a8b0', dapple: true, saddle: true, walk: k < 1 });
    toshi(c, t, 80, 158, {}); goi(c, t, 40, 158, {});
    plate(c, 40, 44, aft(S, t, 'L36', 2) ? '鞍を置いた馬が、二頭' : '琵琶湖のほとり、高島', '#f8e8b0'); if (aft(S, t, 'L36', 4)) plate(c, 40, 68, '二、三十人の男たち', '#c8d8e8');
    return { z: 1.04, fx: 180, fy: 110 };
  }
}, [['RO1', (c, t, S) => { const r = RTC(c, t); if (aft(S, t, 'RO1', 5)) plate(c, 40, 44, 'おのれは、坂本の狐じゃ', '#f8c8a0'); return r; }], ['RO2', RTC], ['TO8', THL]]);

/* ---- AK: the night in Toshihito's house; the strange unease; the old retainer's call: "a yam each, three sun across, five shaku long" ---- */
const AK = withCuts({
  name: '眠れない夜', ch: 'つり合いのとれない不安', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41', 'L42']);
    nightRoom(c, t, {});
    if (b === 'L39') { c.save(); c.globalAlpha = 0.6; thought(c, t, 262, 114, 0.9); c.restore(); plate(c, 40, 44, '朝が、待ち遠しい', '#f8e8b0'); if (aft(S, t, 'L39', 3)) plate(c, 40, 68, 'でも、早く来てはならない', '#c8c8e0'); return { z: 1.05, fx: 160, fy: 110 }; }
    if (b === 'L40') { for (let k = 0; k < 3; k++) { const ph = (t * 1.2 + k * 0.33) % 1; c.save(); c.globalAlpha = 0.6 * (1 - ph); c.strokeStyle = '#f8e8b0'; c.beginPath(); c.arc(236, 56, 6 + ph * 22, -0.6, 0.6); c.stroke(); c.restore(); } plate(c, 40, 44, '外の庭から、大きな声', '#f8e8b0'); return { z: 1.05, fx: 200, fy: 90 }; }
    if (b === 'L41') { c.save(); c.globalAlpha = 0.7; yam(c, 190, 60, 80, 7, 0.05); c.restore(); plate(c, 40, 44, 'こんなにたやすく、かなっては', '#f8e8b0'); if (aft(S, t, 'L41', 2)) plate(c, 40, 68, 'むだな骨折りのよう', '#c8c8e0'); return { z: 1.05, fx: 180, fy: 100 }; }
    if (b === 'L42') { const k = sg(t, at(S, 'L42', 4), lastSe(S)); dim(c, 0.6 * k); plate(c, 40, 44, '何か、邪魔が入ってほしい', '#c8c8e0'); if (k > 0.2) plate(c, 40, 68, 'ぐっすり、眠ってしまう', '#a8b0c8'); return { z: 1.05, fx: 150, fy: 120 }; }
    plate(c, 40, 44, '寝つけない', '#c8c8e0'); if (aft(S, t, 'L38', 2)) plate(c, 40, 68, '汗が出そうなほど、暖かい', '#f8d8a0'); return { z: 1.04, fx: 150, fy: 120 };
  }
}, [['RO3', (c, t, S) => { R(c, 0, 0, W, H, '#04060c'); VG(c, 0, 0, W, 100, ['#04060c', '#0c1428', '#141c34']); R(c, 0, 120, W, H - 120, '#141814'); robe(c, ROTO, 244 + Math.sin(t * 1.3) * 6, 158, { arm: Math.floor(t * 1.5) % 2 ? 'up' : 'point', s: 1.4 }); glow(c, 200, 110, 30, 30, '#f8a040', 0.4); R(c, 198, 100, 4, 30, '#5c4430'); E(c, 200, 98, 4, 6, '#f8c060');
  plate(c, 40, 44, '明朝、卯の時までに', '#f8e8b0'); if (aft(S, t, 'RO3', 3)) plate(c, 40, 68, '切り口三寸、長さ五尺', '#f8d080'); return { z: 1.05, fx: 160, fy: 110 }; }]]);

/* ---- AL: morning — the yam heap to the eaves; the cauldrons, the young women, the grey haze; his appetite half gone (the pause before the truth) ---- */
const AL = {
  name: '翌朝', ch: '山のような、山の芋', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45', 'L46', 'L47']);
    if (b === 'L43') { nightRoom(c, t, { goi: false, open: sg(t, at(S, 'L43', 1), at(S, 'L43', 2)) > 0.5, dawn: true }); goi(c, t, 230, 158, { arm: 'up' }); plate(c, 40, 44, '翌朝、戸を上げると', '#f8e8b0'); return { z: 1.04, fx: 220, fy: 100 }; }
    if (b === 'L44') { imoYard(c, t, { heap: 1 }); goi(c, t, 270, 150, { expr: 'shock' }); plate(c, 40, 44, '軒先に届くほど', '#f8e8b0'); if (aft(S, t, 'L44', 4)) plate(c, 40, 68, '切り口三寸、長さ五尺', '#f8d080'); return { z: 1.04 + 0.04 * pk(S, t, 'L44'), fx: 140, fy: 90 }; }
    if (b === 'L45') { imoYard(c, t, { heap: 1, kama: true, maids: true, haze: sg(t, at(S, 'L45', 3), lastSe(S)) }); plate(c, 40, 44, '大きな釜が、五つ六つ', '#f8e8b0'); if (aft(S, t, 'L45', 5)) plate(c, 40, 68, '庭じゅうが、灰色に', '#c8c8c8'); return { z: 1.04, fx: 220, fy: 100 }; }
    imoYard(c, t, { heap: 1, kama: true, haze: 1 }); dim(c, b === 'L47' ? 0.3 + 0.3 * pk(S, t, 'L47') : 0.2); goi(c, t, 160, 164, { s: 1.4, pose: b === 'L47' ? 'bow' : null });
    plate(c, 40, 44, b === 'L47' ? '何もかもが、情けない' : 'そのために、敦賀まで', b === 'L47' ? '#c8c8d8' : '#f8e8b0'); if (b === 'L47' && aft(S, t, 'L47', 2)) plate(c, 40, 68, '食欲は、もう半分', '#f8c8a0');
    return { z: 1.05 + 0.05 * pk(S, t, b), fx: 160, fy: 110 };
  }
};

/* ---- AM: breakfast — a silver pot of a to, brimming like the sea; Arihito presses more; he drinks half with his eyes shut; "enough, truly enough" ---- */
const AM = withCuts({
  name: '朝の膳', ch: '海のような芋粥', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L48', 'L49', 'L50', 'L51']);
    const n = b === 'L48' || b === 'L49' ? 1 : 3; breakfast(c, t, { n, px: n === 1 ? 210 : 170, behind: () => { goi(c, t, 110, 132, { pose: 'sit', s: 1.1, closed: b === 'L50' || b === 'L51' }); if (b !== 'L49') { robe(c, ARI, 292, 150, { pose: 'sit', flip: true }); robe(c, TOSHI, 22, 150, { pose: 'sit' }); } } });
    if (b === 'L49') { c.save(); c.globalAlpha = 0.5; R(c, 0, 0, W, H, '#c8c8c8'); c.restore(); plate(c, 40, 44, 'すべて、見ていた', '#f8e8b0'); if (aft(S, t, 'L49', 6)) plate(c, 40, 68, 'もう、おなかがいっぱい', '#f8c8a0'); return { z: 1.05, fx: 160, fy: 110 }; }
    plate(c, 40, 44, b === 'L51' ? '本当は、ひとわんも' : b === 'L50' ? '目をつぶって、半分' : '一斗も入る、銀の器', '#f8e8b0'); if (b === 'L48' && aft(S, t, 'L48', 3)) plate(c, 40, 68, '海のように、なみなみと', '#f8e8b0');
    return { z: 1.04, fx: 160, fy: 110 };
  }
}, [['AR1', AIC], ['TO9', THL], ['GO8', GOW], ['AR2', (c, t, S) => { const r = AIC(c, t); if (aft(S, t, 'AR2', 3)) stamp(c, t, at(S, 'AR2', 3), 240, 60, 'もっと', 80, '#c8a018'); return r; }], ['GO9', (c, t, S) => { const r = GOW(c, t); plate(c, 40, 44, '十分でござる', '#f8e8b0'); return r; }]]);

/* ---- AN: the fox on the eaves in the morning sun; "even the fox wants imogayu"; it eats ---- */
const AN = withCuts({
  name: '狐も', ch: '見参した狐', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L52', 'L53']);
    imoYard(c, t, { heap: 0.6 });
    if (b === 'L53') { const k = sg(t, at(S, 'L53', 0), at(S, 'L53', 1)); fox(c, t, lerp(240, 180, k), lerp(28, 150, Math.min(1, k * 1.4)), 1.3, { run: k < 1, flip: true }); if (k >= 1) wan(c, 160, 148, 1.4, { full: true, steam: true, t }); plate(c, 40, 44, '芋粥の、ごちそうに', '#f8e8b0'); return { z: 1.05, fx: 180, fy: 110 }; }
    glow(c, 256, 56, 40, 30, '#f8e8b0', 0.45); fox(c, t, 256, 64, 1.6, { sit: true, flip: true }); toshi(c, t, 110, 160, { arm: 'point' }); goi(c, t, 60, 160, {});
    plate(c, 40, 68, '軒に、一匹の獣', '#f8e8b0'); if (aft(S, t, 'L52', 3)) plate(c, 40, 92, 'あの日の、坂本の狐', '#f8d080');
    return { z: 1.04, fx: 180, fy: 90 };
  }
}, [['TO10', THL]]);

/* ---- AO: watching the fox, he remembers who he was: mocked, "red-nose", wandering like a stray dog — and yet happy, keeping his one wish ---- */
const AO = {
  name: '以前の自分', ch: '幸福な自分', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L54', 'L55', 'L56']);
    if (b === 'L54') { imoYard(c, t, { heap: 0.6 }); fox(c, t, 200, 150, 1.3, { flip: true }); wan(c, 180, 148, 1.2, { full: true, t }); goi(c, t, 100, 160, { s: 1.2 }); plate(c, 40, 44, 'ここへ来る前の自分', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 110 }; }
    const sep = (fn) => { fn(); c.save(); c.globalCompositeOperation = 'color'; R(c, 0, 0, W, H, '#a8885c'); c.restore(); c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#2c1c0c'); c.restore(); };
    if (b === 'L55') { const k = pk(S, t, 'L55');
      if (k < 0.33) sep(() => { samuraiHall(c, t, { sams: 3 }); goi(c, t, 90, 158, { pose: 'sit' }); });
      else if (k < 0.6) sep(() => { kyoStreet(c, t, { winter: true }); robe(c, KODOMO, 230, 158, { s: 0.75, flip: true }); goi(c, t, 140, 158, { pose: 'bow' }); });
      else sep(() => { kyoStreet(c, t, { winter: true }); goi(c, t, lerp(60, 200, (k - 0.6) / 0.4), 158, { f: walk(t) }); dog(c, t, lerp(20, 160, (k - 0.6) / 0.4), 162, {}); });
      plate(c, 40, 44, k < 0.33 ? 'ばかにされていた自分' : k < 0.6 ? '鼻赤め、と言われた自分' : '孤独な自分', '#e8d8b8'); return { z: 1.04, fx: 150, fy: 110 }; }
    sep(() => { samuraiHall(c, t, { sams: 0 }); goi(c, t, 120, 158, { pose: 'sit' }); }); c.save(); c.globalAlpha = sg(t, at(S, 'L56', 1), at(S, 'L56', 2)); thought(c, t, 214, 70, 1.1); c.restore(); glow(c, 120, 130, 60, 50, '#f8d890', 0.3);
    plate(c, 40, 44, 'ただ一つの願いを、守っていた', '#f8e8b0'); if (aft(S, t, 'L56', 2)) plate(c, 40, 68, '幸福な自分', '#f8d080');
    return { z: 1.04 + 0.04 * pk(S, t, 'L56'), fx: 150, fy: 110 };
  }
};

/* ---- AP: no more imogayu; the sweat dries from his nose; the cold Tsuruga wind; a big sneeze over the silver pot ---- */
const AP = {
  name: 'くしゃみ', ch: '敦賀の朝', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + D; S.tEnd = lastSe(S); },
  draw(c, t, S) {
    const b = beat(S, t, ['L57', 'L58', 'L59']);
    if (b === 'L59') { const k = sg(t, at(S, 'L59', 0), lastSe(S)); imoYard(c, t, { heap: 0.6 }); wan(c, 160, 130, 2.2, { full: true, steam: true, t }); dim(c, 0.4 * k); plate(c, 40, 44, '芋粥', '#f8e8b0'); return { z: 1.03 + 0.04 * k, fx: 160, fy: 110 }; }
    const sneeze = b === 'L58' && aft(S, t, 'L58', 4); breakfast(c, t, { n: 1, px: 210, behind: () => goi(c, t, 130, 132, { pose: 'sit', s: 1.1, expr: sneeze ? 'shock' : 'normal' }) });
    if (sneeze) { const k = sg(t, at(S, 'L58', 4), at(S, 'L58', 4) + 0.5); for (let i = 0; i < 8; i++) P(c, 150 + Math.cos(i) * 24 * k, 96 + Math.sin(i) * 10 * k, '#e8f0f8'); stamp(c, t, at(S, 'L58', 4), 250, 128, 'ハクション', 110, '#5c8cd8'); }
    if (b === 'L58' && !sneeze) for (let i = 0; i < 8; i++) { const x = (t * 80 + i * 50) % 360 - 20; L(c, x, 40 + i * 12, x + 16, 40 + i * 12, '#e8ecf4'); }
    plate(c, 40, 44, b === 'L58' ? '敦賀の朝は、風が冷たい' : 'もう、飲まずにすむ', '#f8e8b0'); if (b === 'L57' && aft(S, t, 'L57', 2)) plate(c, 40, 68, '汗が、かわいていく', '#c8d8e8');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- shorts ---- */
const SS1 = { name: '芋粥', bgm: 'memory', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { samuraiHall(c, t, { sams: 2 }); goi(c, t, 110, 158, { pose: 'sit', s: 1.1 }); if (aft(S, t, 'S1', 2)) { c.save(); c.globalAlpha = sg(t, at(S, 'S1', 2), at(S, 'S1', 2) + 0.6); thought(c, t, 214, 70, 1.1); c.restore(); } plate(c, 40, 44, aft(S, t, 'S1', 2) ? '芋粥を、飽きるほど' : '五位と呼ばれた侍', '#f8e8b0'); return { z: 1.05, fx: 150, fy: 110 }; } };
const SST = { name: '狐の使い', bgm: 'climb', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { winterField(c, t, { dusk: true }); const k = sg(t, at(S, 'T2', 1), lastSe(S)); toshi(c, t, 110, 158, { arm: 'point' }); fox(c, t, lerp(150, 330, k), 150, 1.2, { run: true }); plate(c, 40, 44, '狐を、敦賀への使いに', '#f8d8a0'); return { z: 1.04, fx: 170, fy: 110 }; } };
const SS2 = { name: 'ふしぎな不安', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { nightRoom(c, t, {}); c.save(); c.globalAlpha = 0.6; thought(c, t, 250, 100, 0.9); c.restore(); plate(c, 40, 44, 'ふしぎな、不安', '#c8c8e0'); return { z: 1.05, fx: 160, fy: 110 }; } };
const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, SS1, SST, SS2];
ALL.forEach(sc => sc.wideDY = 30);
ALL.forEach(sc => { const d0 = sc.draw; sc.draw = function (c, t, S) { const r = d0.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.018 + 0.018 * Math.sin(t * 0.45), fx: (r.fx == null ? 160 : r.fx) + 5 * Math.sin(t * 0.31) }); }; });
AP.ending = true;
