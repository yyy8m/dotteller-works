/* ================= 文庫 #032 山椒大夫: scenes ================= */
const D = SHORT ? 0.4 : 1.0;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
const CU = (fn, bg, spk, extra, more) => (c, t) => closeUp(c, t, fn(Object.assign({ blink: blinkOf(t, 5) }, extra || {})), Object.assign({ bg, spk }, more || {}));
const HHC = CU(hahaFace, ['#140c18', '#4c3c5c'], 'haha', {}, { glow: '#d8c8e8' });
const HHS = CU(hahaFace, ['#04060c', '#1c2c44'], 'haha', { sad: true }, { glow: '#a8b8d8' });
const AJT = CU(anjuFace, ['#2c1408', '#a8542c'], 'anju', {}, { glow: '#f8c890' });          // on the autumn road
const AJW = CU(anjuFace, ['#0c0c14', '#2c3044'], 'anju', { work: true }, { glow: '#c8c8e0' });
const AJS = CU(anjuFace, ['#06060c', '#1c1c2c'], 'anju', { work: true, set: true }, { glow: '#9ca0c0' });
const AJG = CU(anjuFace, ['#1c0c0c', '#5c2c2c'], 'anju', { work: true, glow: true }, { glow: '#f8c8a8' });
const AJK = CU(anjuFace, ['#14200c', '#4c6c3c'], 'anju', { cut: true, glow: true }, { glow: '#e8f8c8' });
const ZSC = CU(zushioFace, ['#0c0c14', '#2c3044'], 'zushio', { work: true }, { glow: '#c8c8e0' });
const ZSK = CU(zushioFace, ['#14200c', '#4c6c3c'], 'zushio', { work: true, cry: true }, { glow: '#e8f8c8' });
const ZSM = CU(zushioFace, ['#140c08', '#4c3420'], 'zushio', { monk: true, cry: true }, { glow: '#f8d8a8' });
const YMC = CU(yamaFace, ['#140c08', '#4c3018'], 'yamaoka', {}, { glow: '#f8c080' });
const YMK = CU(yamaFace, ['#04080c', '#1c3444'], 'yamaoka', { cold: true }, { glow: '#a8c8d8' });
const SDC = CU(sanshoFace, ['#140404', '#5c1c0c'], 'sansho', { fire: true }, { glow: '#f8803c' });
const SBC = CU(saburoFace, ['#06060c', '#2c1c1c'], 'saburo', {}, { glow: '#c86c5c' });
const SBT = CU(saburoFace, ['#0c0404', '#4c1c0c'], 'saburo', { k: 't' }, { glow: '#f8a040' });
const DMC = CU(donmyoFace, ['#140c04', '#5c4020'], 'donmyo', {}, { glow: '#f8d890' });
const MRC = CU(moroFace, ['#1c140c', '#6c5434'], 'morozane', {}, { glow: '#f8e8c0' });
const RBC = CU(rouboFace, ['#1c2c3c', '#8cacc8'], 'roubo', {}, { glow: '#f8f0d0' });
const RBO = CU(rouboFace, ['#2c2c1c', '#c8b47c'], 'roubo', { open: true }, { glow: '#fff8d8' });
const MSC = CU(masaFace, ['#1c2c3c', '#8cacc8'], null, { cry: true }, { glow: '#f8f0d0' });
const fig = (st, s0 = 1, ph = 0) => (c, t, x, y, o = {}) => robe(c, st, x, y, Object.assign({ blink: blinkOf(t + ph, 4 + ph), s: s0 }, o));
const haha = fig(HAHA, 1, 0.3), anju = fig(ANJU, 0.84, 1), anjuW = fig(ANJU_W, 0.84, 1), anjuC = fig(ANJU_C, 0.84, 1), zushio = fig(ZUSHIO, 0.78, 2), zushioW = fig(ZUSHIO_W, 0.78, 2), zushioM = fig(ZUSHIO_M, 0.8, 2);
const uba = fig(UBA, 0.96, 3), yama = fig(YAMA, 1.12, 0.6), sansho = fig(SANSHO, 1.2, 1.4), jiro = fig(JIRO, 1.05, 2.2), saburo = fig(SABURO, 1.08, 0.9), kashira = fig(KASHIRA, 1.02, 1.7);
const kohagi = fig(KOHAGI, 0.86, 2.6), kikori = fig(KIKORI, 1.02, 3.1), donmyo = fig(DONMYO, 1.15, 0.4), bellK = fig(BELL, 1, 1.1), moro = fig(MORO, 1.05, 2.9), masa = fig(MASA, 1.05, 0.2), roubo = fig(ROUBO, 1, 1.5);
// a boat with its riders standing in it (drawn behind the gunwale)
function boatWith(c, t, x, y, s, riders, o = {}) { const by = y + Math.sin(t * 1.6 + (o.ph || 0)) * 1.5; riders.forEach(([fn, dx, oo]) => fn(c, t, x + dx * s, by - 4 * s, Object.assign({ s: (oo && oo.s0 || 1) * s * (fn === anju || fn === zushio ? 0.82 : 1) }, oo || {}))); boat(c, t, x, y, s, o); }

/* ---- AZ: cold open — the autumn road in Echigo; mother, two children, the old maid; the boats that part ---- */
const AZ = withCuts({
  name: '旅の一群れ', ch: 'プロローグ', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C3']);
    if (b === 'C3') { const k = sg(t, at(S, 'C3', 0), lastSe(S)); sea(c, t, { dusk: true }); boatWith(c, t, 150 - 110 * k, 128, 0.8, [[haha, 0], [uba, 14]], { ph: 0 }); boatWith(c, t, 175 + 110 * k, 132, 0.8, [[anju, -4], [zushio, 10]], { ph: 1, flip: true }); plate(c, 40, 44, '二度と、そろわない', '#e8d8f0'); if (aft(S, t, 'C3', 3)) plate(c, 40, 68, '姉の、ひとつの決心', '#f8c8b8'); return { z: 1.04 + 0.03 * k, fx: 160, fy: 112 }; }
    autumnRoad(c, t, { dusk: b === 'C1' }); const wx = (t * 6) % 30;
    haha(c, t, 120 + wx, 158, { f: walk(t) }); anju(c, t, 100 + wx, 158, { f: walk(t + 0.5) }); zushio(c, t, 142 + wx, 158, { f: walk(t + 0.2) }); uba(c, t, 78 + wx, 158, { f: walk(t + 0.7), arm: 'staff' });
    if (b === 'C1') { plate(c, 40, 44, '姉は十四、弟は十二', '#f8e8c8'); if (aft(S, t, 'C1', 1)) plate(c, 40, 68, '父をたずねる旅', '#f8e8c8'); return { z: 1.08, fx: 120, fy: 116 }; }
    plate(c, 40, 44, '平安の終わり、越後の道', '#f8e8c8'); return { z: 1.04 + 0.03 * pk(S, t, 'C0'), fx: 140, fy: 110 };
  }
}, [['C2', (c, t, S) => { const r = AJT(c, t); plate(c, 40, 44, '姉の安寿', '#f8e8c8'); return r; }]]);

/* ---- AA: 1915; the old sekkyō-bushi tale retold ---- */
const AA = {
  name: '山椒大夫', ch: '大正四年の短編', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    R(c, 0, 0, W, H, '#e8dcc0'); for (let i = 0; i < 40; i++) P(c, hash(i) * W, hash(i + 9) * H, '#d8c8a8'); R(c, 60, 60, 200, 110, '#f4ecd8'); R(c, 52, 56, 8, 118, '#8c5c3c'); R(c, 260, 56, 8, 118, '#8c5c3c');
    for (let k = 0; k < 9; k++) for (let r = 0; r < 6; r++) R(c, 236 - k * 20, 74 + r * 15, 10, 2, '#5c4c44');
    yearFlash(c, t, at(S, 'L1', 0), '1915', 216, 10, '大正四年');
    plate(c, 40, 44, '森鴎外、山椒大夫', '#f8e8c8'); if (aft(S, t, 'L1', 1)) plate(c, 40, 68, '語り継がれた物語を', '#f8e8c8');
    return { z: 1.04, fx: 160, fy: 110 };
  }
};

/* ---- AB: the names; no inn will take travellers (the governor's notice at the bridge); the timber under the bridge ---- */
const AB = {
  name: '国守の掟', ch: '泊めてはならない', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L2', 'L3', 'L4']);
    if (b === 'L4') { underBridge(c, t, { cloth: true }); haha(c, t, 120, 150, { pose: 'sit' }); anju(c, t, 96, 152, { pose: 'sit' }); zushio(c, t, 144, 152, { pose: 'sit' }); uba(c, t, 180, 150, { pose: 'kneel' }); plate(c, 40, 44, '橋の下の、材木のかげ', '#f8e0c0'); return { z: 1.08, fx: 140, fy: 120 }; }
    if (b === 'L3') { bridgeDusk(c, t, {}); haha(c, t, 170, 158); anju(c, t, 150, 158); zushio(c, t, 190, 158); uba(c, t, 212, 158, { arm: 'staff' }); plate(c, 40, 44, '旅人を、泊めてはならない', '#f8e0c0'); if (aft(S, t, 'L3', 2)) plate(c, 40, 68, '人買いが出る', '#f8b8a8'); return { z: 1.1, fx: 110, fy: 104 }; }
    autumnRoad(c, t, { dusk: true }); anju(c, t, 110, 158); zushio(c, t, 140, 158); haha(c, t, 170, 158); uba(c, t, 200, 158, { arm: 'staff' });
    plate(c, 40, 44, '姉の安寿', '#f8e8c8'); if (aft(S, t, 'L2', 1)) plate(c, 40, 68, '弟の厨子王', '#c8e0f8'); if (aft(S, t, 'L2', 2)) plate(c, 40, 92, '女中の姥竹', '#f0e0c8');
    return { z: 1.1, fx: 150, fy: 112 };
  }
};

/* ---- AC: a man with a rosary — 山岡大夫; the night in his hut; the sea route; he keeps the purse ---- */
const AC = withCuts({
  name: '山岡大夫', ch: '数珠を持った男', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L7', 'L8', 'L9']);
    if (b === 'L9') { const morn = aft(S, t, 'L9', 2); autumnRoad(c, t, {}); thatchHouse(c, 250, 120, 1.1); yama(c, t, 150, 158, { arm: aft(S, t, 'L9', 1) && !morn ? 'reach' : null }); haha(c, t, 120, 158, { arm: aft(S, t, 'L9', 1) && !morn ? 'reach' : null }); if (aft(S, t, 'L9', 1)) { E(c, 136, 132, 4, 5, '#8c6c4c'); L(c, 134, 128, 138, 128, '#5c3c2c'); } uba(c, t, 90, 158, { arm: 'clasp' }); anju(c, t, 70, 158); zushio(c, t, 52, 158); plate(c, 40, 44, morn ? '姥竹だけは、不安' : 'お金の袋を、預かろう', '#f8e0c0'); return morn ? { z: 1.3, fx: 90, fy: 124 } : { z: 1.12, fx: 130, fy: 116 }; }
    if (b === 'L8') { coastMap(c, t, 0.25 + 0.2 * pk(S, t, 'L8')); plate(c, 40, 44, '船なら、安心', '#5c3c2c', '#f8ecd0'); if (aft(S, t, 'L8', 2)) plate(c, 40, 68, '親不知子不知の難所', '#5c3c2c', '#f8ecd0'); return { z: 1.04, fx: 200, fy: 100 }; }
    if (b === 'L7') { yamaHut(c, t, {}); yama(c, t, 210, 156, { pose: 'sit' }); haha(c, t, 110, 156, { pose: 'sit' }); anju(c, t, 84, 158, { pose: 'sit' }); zushio(c, t, 64, 158, { pose: 'sit' }); uba(c, t, 40, 156, { pose: 'kneel' }); plate(c, 40, 44, '掟にそむいてまで', '#f8e0c0'); return { z: 1.06, fx: 140, fy: 116 }; }
    const k = sg(t, at(S, 'L5', 2), at(S, 'L5', 2) + 2); underBridge(c, t, { cloth: true }); haha(c, t, 120, 150, { pose: 'sit' }); anju(c, t, 96, 152, { pose: 'sit' }); zushio(c, t, 144, 152, { pose: 'sit' }); yama(c, t, lerp(300, 220, k), 158, { f: k < 1 ? walk(t) : -1 }); if (k > 0.5) rosary(c, lerp(300, 220, k) - 14, 126, t);
    plate(c, 40, 44, aft(S, t, 'L5', 2) ? '手には、数珠' : '一人の男', '#f8e0c0'); return { z: 1.08, fx: 180, fy: 118 };
  }
}, [['L6', (c, t, S) => { const r = YMC(c, t); plate(c, 40, 44, '山岡大夫という船乗り', '#f8e0c0'); return r; }]]);

/* ---- AD: Naoe bay; two boats in a cove; the finger signs — four head; the prices; "two to each boat" ---- */
const AD = withCuts({
  name: '直江の浦', ch: '指の合図', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L14']);
    if (b === 'L12') { R(c, 0, 0, W, H, '#06060a'); glow(c, 160, 110, 120, 60, '#5c2c2c', 0.3); const k = sg(t, at(S, 'L12', 0), at(S, 'L12', 0) + 1); c.save(); c.globalAlpha = k; for (let i = 0; i < 5; i++) { E(c, 120 + i * 20, 120, 7, 2, '#a88c3c'); R(c, 117 + i * 20, 118, 6, 2, '#5c4c1c'); } c.restore(); plate(c, 40, 44, '人の、値段', '#f8b8a8'); return { z: 1.06, fx: 160, fy: 110 }; }
    if (b === 'L11') { // the hands: Yamaoka folds a thumb (four); the others show their price
      R(c, 0, 0, W, H, '#1c3c5c'); waves(c, t, 0, '#5c8cb8', 20); const hand = (x, y, fold, open, col) => { E(c, x, y, 12, 14, col); for (let f = 0; f < 4; f++) R(c, x - 9 + f * 6, y - 26 + (open ? 0 : 12), 5, open ? 16 : 6, col); R(c, x - 18, y - 4 + (fold ? 8 : -8), 8, fold ? 5 : 12, col); };
      hand(90, 130, true, true, '#c89868'); if (aft(S, t, 'L11', 3)) { hand(170, 130, false, true, '#b88858'); hand(240, 130, false, aft(S, t, 'L11', 4), '#a88068'); }
      plate(c, 40, 44, aft(S, t, 'L11', 3) ? '指で、値をつける' : '親指を折る＝四人', '#f8e0c0'); return { z: 1.04, fx: 160, fy: 110 };
    }
    sea(c, t, { haze: b === 'L10', rocks: true });
    if (b === 'L14') { const k = sg(t, at(S, 'L14', 2), lastSe(S)); boatWith(c, t, 120, 130, 0.9, [[haha, -4], [uba, 12], [BOATS[1], 26]], { ph: 0 }); boatWith(c, t, 210, 134, 0.9, [[anju, -6], [zushio, 8], [BOATS[0], 26]], { ph: 1 }); boatWith(c, t, 300 + 60 * k, 128, 0.8, [[yama, 22]], { ph: 2 }); plate(c, 40, 44, aft(S, t, 'L14', 2) ? '大夫は、漕ぎ去った' : '子どもたちは、宮崎の舟へ', '#f8e0c0'); if (!aft(S, t, 'L14', 2) && aft(S, t, 'L14', 1)) plate(c, 40, 68, '母と姥竹は、佐渡の舟へ', '#f8e0c0'); return { z: 1.05, fx: 170, fy: 114 }; }
    boatWith(c, t, 160, 132, 0.95, [[uba, -24], [haha, -10], [anju, 4], [zushio, 16], [yama, 28]], { ph: 0 }); if (b === 'L11' || aft(S, t, 'L10', 2)) { boatWith(c, t, 250, 126, 0.75, [[BOATS[0], 20]], { ph: 1, oar: false }); boatWith(c, t, 60, 124, 0.75, [[BOATS[1], 20]], { ph: 2, oar: false }); }
    plate(c, 40, 44, aft(S, t, 'L10', 2) ? '岩かげの、二艘の舟' : '直江の浦', '#f8e0c0'); return { z: 1.04, fx: 160, fy: 112 };
  }
}, [['L13', (c, t, S) => { const r = YMK(c, t); plate(c, 40, 44, '西国への便船じゃ', '#c8e0f0'); return r; }]]);
const BOATS = BOATMEN.map((st, i) => fig(st, 1.05, i));

/* ---- AE: one boat north, one south; the mother's last words; Ubatake into the sea (not shown); the mother bound ---- */
const AE = withCuts({
  name: '別れ', ch: '北へ、南へ', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L18']), k = b === 'L15' ? sg(t, at(S, 'L15', 0), at(S, 'L15', 0) + 6) : 1;
    sea(c, t, {});
    if (b === 'L18') { const k2 = sg(t, at(S, 'L18', 7), lastSe(S)); boatWith(c, t, 90 - 30 * k2, 124, 0.7, aft(S, t, 'L18', 6) ? [[haha, 0, { pose: 'kneel' }], [BOATS[1], 22]] : [[haha, 0], [uba, 12], [BOATS[1], 22]], { ph: 0 }); if (aft(S, t, 'L18', 6)) { const u = sg(t, at(S, 'L18', 6), at(S, 'L18', 6) + 3); c.save(); c.globalAlpha = 1 - u; for (let r = 0; r < 3; r++) { c.strokeStyle = '#e8f4f8'; c.lineWidth = 1; c.beginPath(); c.ellipse(130, 140, 6 + r * 6 + u * 16, 2 + r * 2 + u * 4, 0, 0, TAU); c.stroke(); } c.restore(); }
      plate(c, 40, 44, aft(S, t, 'L18', 7) ? '母は、北の佐渡へ' : '姥竹は、海へ', '#c8d8f0'); return { z: 1.06, fx: 110, fy: 116 }; }
    boatWith(c, t, 150 - 90 * k, 126, 0.85, [[haha, -4, { arm: 'reach' }], [uba, 10], [BOATS[1], 26]], { ph: 0 }); boatWith(c, t, 175 + 90 * k, 132, 0.85, [[anju, -6, { arm: 'reach' }], [zushio, 8, { arm: 'reach' }], [BOATS[0], 26]], { ph: 1, flip: true });
    plate(c, 40, 44, '一艘は北へ、一艘は南へ', '#c8d8f0'); return { z: 1.04, fx: 160, fy: 114 };
  }
}, [['L16', (c, t, S) => { const r = HHS(c, t); plate(c, 40, 44, 'これが別れだよ', '#d8e0f8'); if (aft(S, t, 'L16', 2)) plate(c, 40, 68, '地蔵様と、護り刀', '#f8e8b0'); return r; }], ['L17', (c, t, S) => { const r = AJW(c, t); plate(c, 40, 44, 'お母あさま', '#d8e0f8'); return r; }]]);

/* ---- AF: port after port along the coast to Yura in Tango; 山椒大夫's estate; seven kan ---- */
const AF = {
  name: '由良の港', ch: '七貫文', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20']);
    if (b === 'L19') { coastMap(c, t, 0.2 + 0.8 * sg(t, at(S, 'L19', 0), at(S, 'L19', 0) + 5)); plate(c, 40, 44, '港から港へ', '#5c3c2c', '#f8ecd0'); if (aft(S, t, 'L19', 1)) plate(c, 40, 68, '丹後の由良', '#c83c2c', '#f8ecd0'); return { z: 1.04, fx: 120, fy: 110 }; }
    estate(c, t, {}); for (let i = 0; i < 4; i++) fig(SLAVES[i], 1, i)(c, t, (40 + i * 70 + t * 10) % 330, 160, { f: walk(t + i) }); kashira(c, t, 200, 158); anjuW(c, t, 150, 158); zushioW(c, t, 172, 158);
    plate(c, 40, 44, '山椒大夫', '#f8e0c0'); if (aft(S, t, 'L20', 2) && !aft(S, t, 'L20', 3)) plate(c, 40, 68, '人なら、いくらでも買う', '#f8e0c0'); if (aft(S, t, 'L20', 3)) stamp(c, t, at(S, 'L20', 3), 256, 92, '七貫文', 80);
    return { z: 1.06, fx: 170, fy: 112 };
  }
};

/* ---- AG: the great hall, the hearth; 山椒大夫 and his sons; new names; three loads of brine, three of brushwood ---- */
const AG = withCuts({
  name: '大夫の広間', ch: '名は、わしがつけてやる', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L23']);
    if (b === 'L23') { const half = (fn, x0, lab) => { c.save(); c.beginPath(); c.rect(x0, 0, 160, H); c.clip(); c.translate(x0 - 80, 0); fn(); c.restore(); plate(c, x0 + 16, 44, lab, '#f8e0c0'); };
      half(() => { beach(c, t, {}); anjuW(c, t, 160, 158, { arm: 'reach' }); bucket(c, 176, 158, 1); }, 0, '浜で、潮を汲む'); half(() => { slope(c, t, {}); zushioW(c, t, 160, 158); basket(c, 146, 150); sickle(c, 172, 140); }, 160, '山で、柴を刈る'); R(c, 159, 0, 2, H, '#141010'); return { z: 1.0, fx: 160, fy: 112 }; }
    greatHall(c, t, { big: true }); sansho(c, t, 160, 116, { pose: 'sit' }); jiro(c, t, 112, 118, { pose: 'sit' }); saburo(c, t, 208, 118, { pose: 'sit' }); kashira(c, t, 60, 160, { pose: 'kneel' }); anjuW(c, t, 140, 172); zushioW(c, t, 176, 172);
    plate(c, 40, 44, '奥深い広間', '#f8d0a0'); if (aft(S, t, 'L21', 1)) plate(c, 40, 68, '銀色のひげの老人', '#f8d0a0'); return { z: 1.12, fx: 160, fy: 120 };
  }
}, [['L22', (c, t, S) => { const r = SDC(c, t); plate(c, 40, 44, aft(S, t, 'L22', 2) ? '垣衣と、萱草' : '名は、わしがつけてやる', '#f8d0a0'); return r; }]]);

/* ---- AH: the first day: Zushio's cut finger, the woodcutter's help; Anju's lost ladle, Kohagi's help; the hut at night ---- */
const AH = {
  name: '最初の日', ch: '潮汲みと柴刈り', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26']);
    if (b === 'L26') { slaveHut(c, t, {}); anjuW(c, t, 140, 156, { pose: 'sit' }); zushioW(c, t, 166, 158, { pose: 'sit' }); E(c, 154, 140, 3, 2, '#f0d0b0'); plate(c, 40, 44, '父が恋しい、母が恋しい', '#d8d8f0'); return { z: 1.18, fx: 150, fy: 126 }; }
    if (b === 'L25') { beach(c, t, {}); const lost = aft(S, t, 'L25', 0) && !aft(S, t, 'L25', 2); anjuW(c, t, 140, 158, { arm: lost ? 'reach' : null }); bucket(c, 124, 158); kohagi(c, t, aft(S, t, 'L25', 2) ? 170 : 240, 158, { arm: aft(S, t, 'L25', 2) ? 'reach' : null }); bucket(c, aft(S, t, 'L25', 2) ? 186 : 256, 158);
      if (lost) { const u = (t * 0.4) % 1; c.save(); c.translate(150 + u * 60, 124 - Math.sin(u * 3) * 4); L(c, 0, 0, 10, -2, '#8c6c44', 2); E(c, 11, -2, 3, 2, '#8c6c44'); c.restore(); }
      plate(c, 40, 44, aft(S, t, 'L25', 2) ? '伊勢の、小萩' : '波に、杓を取られて', '#f8e0c0'); if (aft(S, t, 'L25', 3)) plate(c, 40, 68, '姉妹の誓い', '#f8c8d8'); return { z: 1.1, fx: 170, fy: 116 }; }
    slope(c, t, {}); const help = aft(S, t, 'L24', 4); zushioW(c, t, 140, 158, { pose: help ? null : 'sit' }); if (!help) { R(c, 147, 140, 1, 4, '#a8d0f8'); } sickle(c, 120, 154, 1, 1.2); basket(c, 110, 158);
    if (help) { kikori(c, t, 186, 158, { arm: 'reach' }); basket(c, 210, 158, 1.2); for (let k = 0; k < 5; k++) L(c, 202 + k * 3, 140, 205 + k * 3, 126, '#7c5c34'); }
    plate(c, 40, 44, help ? '木こりが、一荷' : '指を傷めて、ひとり泣く', '#f8e0c0'); return { z: 1.12, fx: 150, fy: 118 };
  }
};

/* ---- AI: "you must run alone"; Saburo overhears; the law of the brand; Anju talks it away ---- */
const AI = withCuts({
  name: '立ち聞き', ch: '逃げる相談', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L29', 'L31']), door = b !== 'L27';
    slaveHut(c, t, {}); anjuW(c, t, 140, 156, { pose: 'sit' }); zushioW(c, t, 166, 158, { pose: 'sit' });
    if (door) { R(c, 276, 40, 30, 72, '#06060a'); saburo(c, t, b === 'L31' ? 330 : 290, 158, { flip: true, arm: 'staff' }); }
    if (b === 'L31') { plate(c, 40, 44, 'ただの、夢のような話', '#d8d8f0'); return { z: 1.12, fx: 160, fy: 124 }; }
    plate(c, 40, 44, door ? '三郎が、立ち聞き' : 'ある晩', door ? '#f8b8a8' : '#d8d8f0'); return door ? { z: 1.1, fx: 220, fy: 116 } : { z: 1.18, fx: 152, fy: 126 };
  }
}, [['L28', (c, t, S) => { const r = AJW(c, t); plate(c, 40, 44, 'お前一人で、逃げて', '#d8d8f0'); return r; }], ['L30', (c, t, S) => { const r = SBC(c, t); plate(c, 40, 44, aft(S, t, 'L30', 1) ? '焼き印をする' : '逃げる相談をしておるな', '#f8b8a8'); return r; }]]);

/* ---- AJ: the dream — the hearth, the iron (never touching anyone on screen); the Jizo; the cross on its brow ---- */
const AJ = {
  name: '夢', ch: '地蔵様の額', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33']);
    if (b === 'L33') { const woke = aft(S, t, 'L33', 2), close = aft(S, t, 'L33', 3); if (!woke) { R(c, 0, 0, W, H, '#100c06'); glow(c, 160, 110, 120, 100, '#f8e090', 0.4); jizo(c, t, 160, 150, 2.4, { shine: true }); anjuW(c, t, 110, 158, { pose: 'bow' }); zushioW(c, t, 210, 158, { pose: 'bow', flip: true }); plate(c, 40, 44, '痛みが、すっと消えた', '#f8e8b0'); return { z: 1.06, fx: 160, fy: 120 }; }
      slaveHut(c, t, {}); if (close) { R(c, 0, 0, W, H, '#140e08'); glow(c, 160, 100, 100, 80, '#f8d890', 0.35); jizo(c, t, 160, 196, 4, { scar: true }); plate(c, 40, 44, '額に、十文字の傷', '#f8b8a8'); return { z: 1.06, fx: 160, fy: 96 }; }
      jizo(c, t, 154, 150, 1.4, { shine: true }); anjuW(c, t, 124, 156, { pose: 'sit' }); zushioW(c, t, 184, 158, { pose: 'sit', flip: true }); plate(c, 40, 44, '目をさますと', '#f8e8b0'); return { z: 1.2, fx: 154, fy: 126 }; }
    const k = sg(t, at(S, 'L32', 0), lastSe(S)), flash = aft(S, t, 'L32', 2); R(c, 0, 0, W, H, '#0c0404'); glow(c, 160, 150, 160, 90, '#c83c1c', 0.5 + 0.1 * Math.sin(t * 6)); hearth(c, t, 160, 150, 120, { big: true });
    c.save(); c.globalAlpha = 0.9; robe(c, Object.assign({}, SABURO, { id: 'sbs', robe: '#0c0808', robe2: '#0c0808', trim: '#1c1010', sash: '#0c0808', skin: '#1c1010', skin2: '#140c0c' }), 210, 138, { arm: 'reach', s: 1.4 }); c.restore();
    L(c, 236, 112, 206, 140, '#3c3c40', 2); glow(c, 204, 142, 10, 10, '#f86c2c', 0.8); E(c, 204, 142, 2, 2, '#ffd080');
    if (flash) { const u = sg(t, at(S, 'L32', 2), at(S, 'L32', 2) + 0.4); c.save(); c.globalAlpha = 0.9 * (1 - u * 0.6); R(c, 0, 0, W, H, '#fff4e8'); c.restore(); }
    plate(c, 40, 44, '恐ろしい夢', '#f8b8a8'); return { z: 1.04 + 0.04 * k, fx: 180, fy: 110 };
  }
};

/* ---- AK: Anju changes — the set brows, the silence; winter; spinning and straw-beating ---- */
const AK = withCuts({
  name: '変わった姉', ch: '安寿の変化', bgm: 'thread',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    slaveHut(c, t, { snow: true }); anjuW(c, t, 130, 156, { pose: 'sit' }); const sp = t * 6; L(c, 148, 140, 148 + Math.cos(sp) * 4, 140 + Math.sin(sp) * 2, '#c8bca4'); E(c, 148, 146, 3, 1, '#8c6c44');
    zushioW(c, t, 190, 158, { pose: 'sit', flip: true }); R(c, 200, 150, 12, 3, '#c8b07c');
    plate(c, 40, 44, '雪の冬', '#d8e0f0'); return { z: 1.14, fx: 160, fy: 124 };
  }
}, [['L34', (c, t, S) => { const r = AJS(c, t); plate(c, 40, 44, 'その日から、安寿は', '#c8c8e0'); if (aft(S, t, 'L34', 2)) plate(c, 40, 68, '物を言わない', '#c8c8e0'); return r; }], ['L35', (c, t, S) => ZSC(c, t)], ['L36', (c, t, S) => AJS(c, t)]]);

/* ---- AL: spring; Anju's only request — to the mountain with her brother; the hair; the sickle ---- */
const AL = withCuts({
  name: '髪', ch: 'ただ一つのお願い', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L37', 'L39', 'L40', 'L42']);
    if (b === 'L42') { // the long hair, the sickle's one stroke; strands fall
      const t0 = at(S, 'L42', 1), k = sg(t, t0, t0 + 0.5), fall = sg(t, t0 + 0.3, lastSe(S)); R(c, 0, 0, W, H, '#1c1810'); glow(c, 160, 100, 120, 80, '#f8e8c8', 0.25);
      c.save(); c.translate(160, 40); for (let i = 0; i < 12; i++) { const x = -22 + i * 4; L(c, x, 0, x + Math.sin(i) * 2, 80, '#141418', 3); } c.restore();
      if (fall > 0) { c.save(); for (let i = 0; i < 12; i++) { const x = 138 + i * 4, y = 100 + fall * (40 + hash(i) * 40); c.globalAlpha = 1 - fall * 0.5; L(c, x, y, x + Math.sin(i + fall * 4) * 6, y + 50, '#141418', 3); } c.restore(); R(c, 130, 96, 60, H, '#1c1810'); }
      const sx = lerp(260, 60, k); c.save(); c.translate(sx, 100); c.rotate(-0.4); sickle(c, 0, 0, 3, 0); c.restore(); if (k > 0 && k < 1) { c.save(); c.globalAlpha = 0.7; L(c, sx, 98, 260, 98, '#f8f8f0', 1); c.restore(); }
      plate(c, 40, 44, 'さっくりと、切れた', '#f8e8c8'); return { z: 1.04, fx: 160, fy: 104 }; }
    slaveHut(c, t, {}); R(c, 220, 30, 44, 34, '#d8ecc0'); for (let k = 1; k < 4; k++) R(c, 220 + k * 11, 30, 1, 34, '#2c2418'); glow(c, 242, 60, 90, 70, '#f8f4d0', 0.35); const jx = b === 'L37' ? lerp(320, 230, sg(t, at(S, 'L37', 1), at(S, 'L37', 1) + 2)) : 230; jiro(c, t, jx, 158, { flip: true }); anjuW(c, t, 170, 158, { arm: b === 'L37' && aft(S, t, 'L37', 2) ? 'clasp' : null }); zushioW(c, t, 100, 158, { pose: 'sit' });
    if (b === 'L40') { kashira(c, t, 270, 158, { flip: true }); sickle(c, 256, 128, 1.2); plate(c, 40, 44, aft(S, t, 'L40', 1) ? '男の仕事なら、髪を切れ' : '願いは、聞き入れられた', '#f8e0c0'); return { z: 1.12, fx: 200, fy: 118 }; }
    if (b === 'L39') { plate(c, 40, 44, '目が、かがやいていた', '#f8d8c8'); return { z: 1.3, fx: 170, fy: 120 }; }
    plate(c, 40, 44, '春が来た', '#e8f0d0'); return { z: 1.1, fx: 190, fy: 118 };
  }
}, [['L38', (c, t, S) => { const r = AJG(c, t); plate(c, 40, 44, '弟と同じ山で', '#f8d8c8'); if (aft(S, t, 'L38', 2)) stamp(c, t, at(S, 'L38', 2), 244, 128, '決心', 70); return r; }], ['L41', (c, t, S) => { const r = AJG(c, t); plate(c, 40, 44, 'わたしも男じゃ', '#f8d8c8'); return r; }]]);

/* ---- AM: the first walk together; violets; the summit — the pagoda at Nakayama; "run to the capital"; the Jizo handed over ---- */
const AM = withCuts({
  name: '中山の塔', ch: '都へ登っておくれ', bgm: 'paradise',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L43', 'L44', 'L45', 'L49']);
    if (b === 'L49') { slope(c, t, { spring: true }); anjuC(c, t, 140, 158, { arm: 'reach' }); zushioW(c, t, 176, 158, { flip: true, arm: 'reach' }); jizo(c, t, 158, 128, 0.9, { shine: true }); basket(c, 100, 158); basket(c, 216, 158); plate(c, 40, 44, '守り本尊を、弟の手に', '#f8e8b0'); return { z: 1.3, fx: 158, fy: 124 }; }
    if (b === 'L45' && aft(S, t, 'L45', 1)) { summit(c, t, {}); anjuC(c, t, 110, 158, { arm: aft(S, t, 'L45', 2) ? 'point' : null }); zushioW(c, t, 84, 158); plate(c, 40, 44, aft(S, t, 'L45', 2) ? '川の向こうに、塔の先' : 'もっと高くへ', '#f8e8c8'); return aft(S, t, 'L45', 2) ? { z: 1.2, fx: 220, fy: 100 } : { z: 1.04, fx: 140, fy: 112 }; }
    slope(c, t, { spring: true }); const wx = b === 'L43' ? (t * 8) % 40 : 0; anjuC(c, t, 140 + wx, 158, { f: b === 'L43' ? walk(t) : -1, arm: b === 'L44' ? 'point' : 'reach' }); zushioW(c, t, 118 + wx, 158, { f: b === 'L43' ? walk(t + 0.5) : -1 }); basket(c, 130 + wx, 140, 0.8);
    if (b !== 'L43') { for (let i = 0; i < 3; i++) violet(c, 196 + i * 7, 158 - (i % 2) * 3, 1.6); }
    plate(c, 40, 44, b === 'L43' ? '手を引き合って' : b === 'L44' ? 'もう、春になるのね' : '小さな、すみれ', '#f8e8c8'); return b === 'L43' ? { z: 1.1, fx: 150, fy: 118 } : { z: 1.3, fx: 180, fy: 130 };
  }
}, [['L46', (c, t, S) => { const r = AJK(c, t); plate(c, 40, 44, '都へ登っておくれ', '#f8e8c8'); return r; }], ['L47', (c, t, S) => { const r = ZSK(c, t); plate(c, 40, 44, 'あなたは、どうする', '#e8f8d8'); return r; }], ['L48', (c, t, S) => { const r = AJK(c, t); plate(c, 40, 44, '助けに来ておくれ', '#f8e8c8'); return r; }], ['L50', (c, t, S) => { const r = AJK(c, t); plate(c, 40, 44, 'わたしだと思って', '#f8e8b0'); return r; }]]);

/* ---- AN: the spring; a wooden bowl of water — "the wine for your departure"; he runs; she watches; the sandals by the swamp ---- */
const AN = withCuts({
  name: '門出', ch: '門出の酒', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; S.tEnd = lastSe(S); },
  draw(c, t, S) {
    const b = beat(S, t, ['L51', 'L53', 'L54']);
    if (b === 'L54') { const k = sg(t, at(S, 'L54', 0), lastSe(S)); swamp(c, t, {}); waraji(c, 160, 150, 1.6); plate(c, 40, 44, '小さな、わらじ', '#e8e8e0'); if (aft(S, t, 'L54', 2)) plate(c, 40, 68, '安寿の、わらじ', '#e8e8e0'); return { z: 1.06 + 0.12 * k, fx: 160, fy: 140 }; }
    slope(c, t, { spring: true }); R(c, 180, 140, 40, 10, '#8cb8d8'); for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; E(c, 200, 142 - u * 6, 2 + u * 4, 1, DA('#e8f4f8', 1 - u)); } pine(c, 60, 140, 1); pine(c, 290, 140, 1.1);
    if (b === 'L53') { const k = sg(t, at(S, 'L53', 0), at(S, 'L53', 2)); anjuC(c, t, 150, 158); zushioW(c, t, lerp(176, 340, k), 158, { f: walk(t * 2), flip: true }); plate(c, 40, 44, aft(S, t, 'L53', 2) ? '小さくなるまで、見送った' : '坂を駆けおりて', '#f8e8c8'); return aft(S, t, 'L53', 2) ? { z: 1.4, fx: 150, fy: 126 } : { z: 1.06, fx: 200, fy: 116 }; }
    anjuC(c, t, 150, 158, { arm: 'reach' }); zushioW(c, t, 176, 158, { flip: true }); E(c, 163, 134, 4, 2, '#8c6c44'); plate(c, 40, 44, '清水の湧くところ', '#f8e8c8'); return { z: 1.18, fx: 170, fy: 124 };
  }
}, [['L52', (c, t, S) => { const r = AJK(c, t); plate(c, 40, 44, '門出を祝う、お酒', '#f8e8c8'); return r; }]]);

/* ---- AO: the temple at night: torches, Saburo's demand; the abbot Donmyō closes the door; the bell-keeper's lie ---- */
const AO = withCuts({
  name: '国分寺', ch: '曇猛律師', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L55', 'L57', 'L59', 'L60']), gone = b === 'L60' ? sg(t, at(S, 'L60', 0), at(S, 'L60', 0) + 3) : 0;
    templeNight(c, t, { open: b === 'L57' });
    if (b !== 'L60' || gone < 1) for (let i = 0; i < 6; i++) { const x = 30 + i * 46 - gone * 340, y = 168 + (i % 2) * 4; fig(MEN[i % 4], 1, i)(c, t, x, y, { arm: 'up' }); torch(c, t, x + 9, y - 46, 0.9); }
    if (b !== 'L60') saburo(c, t, 160 - gone * 300, 160, { arm: 'staff' });
    if (b === 'L57') { donmyo(c, t, 160, 112); plate(c, 40, 44, '本堂の戸が、静かに開く', '#f8e0b0'); return { z: 1.12, fx: 160, fy: 100 }; }
    if (b === 'L59') { if (aft(S, t, 'L59', 2)) { R(c, 226, 70, 40, 50, '#2c1c14'); PF(c, [218, 72, 246, 54, 274, 72], '#141418'); E(c, 246, 86, 10, 12, '#5c4c3c'); bellK(c, t, 246, 122, { arm: 'point', flip: true }); } plate(c, 40, 44, aft(S, t, 'L59', 2) ? '南へ急いで行ったぞ' : '戸を破る勇気は、ない', '#f8e0b0'); return aft(S, t, 'L59', 2) ? { z: 1.2, fx: 236, fy: 108 } : { z: 1.06, fx: 160, fy: 112 }; }
    if (b === 'L60') { if (aft(S, t, 'L60', 1)) { c.save(); c.globalAlpha = sg(t, at(S, 'L60', 1), at(S, 'L60', 1) + 1); R(c, 120, 66, 80, 46, '#c89c5c'); zushioW(c, t, 160, 108, { pose: 'sit' }); c.restore(); } plate(c, 40, 44, aft(S, t, 'L60', 1) ? '寺の中に、かくまわれていた' : '追っ手は、南へ', '#f8e0b0'); return { z: 1.1, fx: 160, fy: 104 }; }
    plate(c, 40, 44, 'たいまつの追っ手', '#f8c890'); return { z: 1.04, fx: 160, fy: 110 };
  }
}, [['L56', (c, t, S) => { const r = SBT(c, t); plate(c, 40, 44, '出してもらおう', '#f8c890'); return r; }], ['L58', (c, t, S) => { const r = DMC(c, t); plate(c, 40, 44, aft(S, t, 'L58', 2) ? '早う、引き取られよ' : '当山は、勅願の寺', '#f8e0b0'); return r; }]]);

/* ---- AP: the news from Ishiura (the swamp, told only); the abbot walks the boy-monk toward the capital ---- */
const AP = withCuts({
  name: '知らせ', ch: '姉と同じことを', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L61', 'L62', 'L64']);
    if (b === 'L61') { swamp(c, t, { dawn: true }); violet(c, 160, 150, 2.4); plate(c, 40, 44, '数日後の、知らせ', '#d8d8e8'); if (aft(S, t, 'L61', 1)) plate(c, 40, 68, '安寿は、あの沼に', '#d8d8e8'); return { z: 1.06 + 0.06 * pk(S, t, 'L61'), fx: 160, fy: 130 }; }
    summit(c, t, {}); const wx = (t * 8) % 40; donmyo(c, t, 150 + wx, 158, { f: walk(t), arm: 'staff' }); zushioM(c, t, 120 + wx, 158, { f: walk(t + 0.5) });
    plate(c, 40, 44, b === 'L64' ? '亡くなった姉と、同じ' : '都の近くまで', '#f8e8c8'); return b === 'L64' ? { z: 1.4, fx: 130 + wx, fy: 124 } : { z: 1.08, fx: 150, fy: 116 };
  }
}, [['L63', (c, t, S) => { const r = DMC(c, t); plate(c, 40, 44, '父母の消息は、きっと知れる', '#f8e0b0'); return r; }], ['L64', (c, t, S) => { if (aft(S, t, 'L64', 1)) return null; const r = ZSM(c, t); return r; }]]);

/* ---- AQ: Kiyomizu-dera; the Regent's dream; the princess healed; Zushiō becomes Masamichi, governor of Tango; no more buying and selling of people ---- */
const AQ = withCuts({
  name: '清水寺', ch: '丹後の国守', bgm: 'climb',
  init(S) { S.dur = lastSe(S) + D; },
  draw(c, t, S) {
    const b = beat(S, t, ['L65', 'L67', 'L68', 'L69']);
    if (b === 'L69') { sea(c, t, {}); boatWith(c, t, lerp(80, 250, sg(t, at(S, 'L69', 0), lastSe(S))), 130, 0.9, [[masa, 0], [BOATS[0], 26]], { ph: 0 }); plate(c, 40, 44, aft(S, t, 'L69', 1) ? 'ひとり、佐渡へ' : '父は、すでに', '#d8e8f8'); return { z: 1.06, fx: 170, fy: 114 }; }
    if (b === 'L68') { if (aft(S, t, 'L68', 2)) { govGate(c, t, {}); for (let i = 0; i < 5; i++) { const x = lerp(160, 30 + i * 64, sg(t, at(S, 'L68', 3) + i * 0.3, at(S, 'L68', 3) + 3 + i * 0.3)); fig(FREED[i], 1, i)(c, t, x, 160, { f: walk(t + i), arm: i === 2 ? 'up' : null }); } masa(c, t, 160, 124); plate(c, 40, 44, '人の売り買いを、禁じる', '#f8e8c8'); return { z: 1.06, fx: 160, fy: 112 }; }
      kiyomizu(c, t, {}); masa(c, t, 160, 158); moro(c, t, 110, 158, { pose: 'sit' }); plate(c, 40, 44, '正道と名をあらため', '#f8e8c8'); if (aft(S, t, 'L68', 1)) plate(c, 40, 68, '丹後の国守に', '#f8e8c8'); return { z: 1.14, fx: 150, fy: 118 }; }
    kiyomizu(c, t, {}); zushioM(c, t, 160, 160, { pose: b === 'L65' && !aft(S, t, 'L65', 1) ? 'sit' : 'sit' }); if (aft(S, t, 'L65', 1) || b !== 'L65') moro(c, t, 210, 158, { flip: true, arm: b === 'L67' ? 'reach' : null });
    if (b === 'L67') { jizo(c, t, 186, 132, 1.2, { shine: true }); glow(c, 186, 120, 80, 60, '#f8e8a0', 0.3 + 0.1 * Math.sin(t * 3)); plate(c, 40, 44, '長い病が、治った', '#f8e8b0'); if (aft(S, t, 'L67', 1)) plate(c, 40, 68, '厨子王の家柄も', '#f8e8b0'); return { z: 1.16, fx: 180, fy: 120 }; }
    plate(c, 40, 44, aft(S, t, 'L65', 1) ? '関白、藤原師実' : '都の清水寺', '#f8e8c8'); return { z: 1.1, fx: 180, fy: 118 };
  }
}, [['L66', (c, t, S) => { const r = MRC(c, t); plate(c, 40, 44, '夢に、お告げがあった', '#f8e8c8'); return r; }]]);

/* ---- AR: Sado: a millet yard; a blind woman in rags scaring sparrows; the song; he falls before her; her eyes open ---- */
const AR = withCuts({
  name: '佐渡', ch: '安寿恋しや', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + D; S.tEnd = lastSe(S); },
  draw(c, t, S) {
    const b = beat(S, t, ['L70', 'L71', 'L72', 'L73', 'L74', 'L76']);
    sadoField(c, t, {}); const pole = Math.sin(t * 1.2) * 0.4;
    if (b === 'L76') { const k = sg(t, at(S, 'L76', 0), at(S, 'L76', 0) + 1.5); roubo(c, t, 150, 152, { pose: 'kneel' }); masa(c, t, lerp(184, 168, k), 152, { pose: 'kneel', flip: true }); glow(c, 160, 130, 70, 50, '#fff4d0', 0.3 * k); plate(c, 40, 44, 'ぴったりと、抱き合った', '#f8e8c8'); if (aft(S, t, 'L76', 1)) plate(c, 40, 68, '母のもとへ', '#f8e8c8'); return { z: 1.2 + 0.1 * pk(S, t, 'L76'), fx: 160, fy: 128 }; }
    roubo(c, t, 160, 150, { pose: 'sit' }); L(c, 168, 128, 168 + Math.cos(-0.6 + pole) * 46, 128 + Math.sin(-0.6 + pole) * 46, '#8c7c5c', 2);
    const birds = b === 'L70' || b === 'L71' || b === 'L72'; if (birds) for (let i = 0; i < 6; i++) { const fly = Math.sin(t * 1.2 + i) > 0.6; sparrow(c, t, 90 + i * 28 + (fly ? Math.sin(t * 3 + i) * 10 : 0), fly ? 112 - i * 3 : 140 + (i % 3) * 8, { fly, flip: i % 2 }); }
    if (b === 'L73' || b === 'L74') { masa(c, t, 196, 158, { pose: 'bow', flip: true }); jizo(c, t, 186, 148, 0.7, { shine: true }); }
    else masa(c, t, 268, 158, { flip: true });
    if (b === 'L72') { plate(c, 40, 44, '安寿恋しや、ほうやれほ', '#f8e8c8'); if (aft(S, t, 'L72', 1)) plate(c, 40, 68, '厨子王恋しや、ほうやれほ', '#f8e8c8'); return { z: 1.16, fx: 170, fy: 122 }; }
    if (b === 'L73') { plate(c, 40, 44, '垣の中へ、駆けこむ', '#f8e8c8'); return { z: 1.16, fx: 176, fy: 124 }; }
    plate(c, 40, 44, b === 'L70' ? '佐渡の、畑の道' : '目は、見えていなかった', '#f8e8c8'); return b === 'L70' ? { z: 1.04, fx: 200, fy: 112 } : { z: 1.2, fx: 160, fy: 124 };
  }
}, [['L71', (c, t, S) => { if (!aft(S, t, 'L71', 1)) return null; const r = RBC(c, t); plate(c, 40, 44, '目は、見えていなかった', '#f8e8c8'); return r; }], ['L73', (c, t, S) => { if (aft(S, t, 'L73', 2)) return null; const r = MSC(c, t); plate(c, 40, 44, '涙が、あふれる', '#f8e8c8'); return r; }], ['L74', (c, t, S) => { const r = aft(S, t, 'L74', 1) ? RBO(c, t) : RBC(c, t); plate(c, 40, 44, '目が、開いた', '#f8e8c8'); return r; }], ['L75', (c, t, S) => { const r = RBO(c, t); plate(c, 40, 44, '厨子王', '#f8e8c8'); return r; }]]);

/* ---- AW: ending ---- */
const AW = {
  name: '山椒大夫', ch: '結び', bgm: 'ending', ending: true,
  init(S) { S.dur = lastSe(S) + 2.4; S.tEnd = lastSe(S); },
  draw(c, t, S) { R(c, 0, 0, W, H, '#f4ecdc'); jizo(c, t, 160, 150, 2.2, { shine: true }); for (let i = 0; i < 3; i++) violet(c, 196 + i * 8, 152, 1.8); plate(c, 40, 44, '森鴎外「山椒大夫」', '#5c4c3c', '#f4ecdc'); return { z: 1.02, fx: 160, fy: 120 }; }
};

/* ---- shorts ---- */
const SS1 = { name: '髪を切った姉', bgm: 'climb', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { slaveHut(c, t, {}); anjuW(c, t, 150, 158); kashira(c, t, 200, 158, { flip: true }); sickle(c, 186, 128, 1.2); plate(c, 40, 44, aft(S, t, 'S1', 3) ? '人買いに売られた、姉と弟' : '姉は、自分の髪を', '#f8e0c0'); return { z: 1.14, fx: 170, fy: 120 }; } };
const SST = { name: 'なぜ山へ', bgm: 'eerie', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { summit(c, t, {}); anjuC(c, t, 140, 158); zushioW(c, t, 112, 158); plate(c, 40, 44, 'なぜ、同じ山へ', '#f8e8c8'); return { z: 1.1, fx: 140, fy: 118 }; } };
const SS2 = { name: '弟を逃がすため', bgm: 'requiem', init(S) { S.dur = lastSe(S) + 0.2; }, draw(c, t, S) { slope(c, t, { spring: true }); anjuC(c, t, 150, 158); zushioW(c, t, 220 + (t * 30) % 60, 158, { f: walk(t * 2), flip: true }); plate(c, 40, 44, '弟を、逃がすため', '#f8e8c8'); return { z: 1.1, fx: 170, fy: 120 }; } };

const ALL = [AZ, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, AR, AW, SS1, SST, SS2];
ALL.forEach(sc => { const d0 = sc.draw; sc.draw = function (c, t, S) { const r = d0.call(this, c, t, S) || {}; return Object.assign({}, r, { z: Math.min(r.z || 1, 1.12) + 0.018 + 0.018 * Math.sin(t * 0.45), fx: (r.fx == null ? 160 : r.fx) + 5 * Math.sin(t * 0.31) }); }; });
