/* ================= 記録 #044 洞爺丸事故: scenes ================= */
const FCU = (k, bg, o = {}) => (c, t) => closeUp(c, t, FACE[k]({ blink: blinkOf(t, 3 + k.length) }), Object.assign({ bg, spk: k }, o));
const BG_NAVY = ['#0c1224', '#24304c'], BG_RADIO = ['#14100c', '#3c3024'], BG_NIGHT = ['#04060c', '#141c2c'];
const rock = (t, a = 1) => Math.sin(t * 1.4) * 0.035 * a;
// the ferry in a sea: o: { wave, night, rain, clear, x, s, lights, list, door }
function ferrySea(c, t, o = {}) { const hz = o.hz || 112; stormSea(c, t, { hz, wave: o.wave == null ? 0.5 : o.wave, night: o.night, rain: o.rain, clear: o.clear, gust: o.gust }); c.save(); c.beginPath(); c.rect(0, 0, W, hz + 26); c.clip(); ferry(c, o.x == null ? 160 : o.x, hz + 16, o.s || 0.6, { lights: o.lights == null ? true : o.lights, tilt: (o.tilt || 0) + rock(t, (o.wave == null ? 0.5 : o.wave) * 2), smoke: o.smoke !== false, gust: o.gust, list: o.list, door: o.door }); c.restore(); }

/* ---- NZ: cold open — Sept 26 1954, night; the ferry capsizes just outside Hakodate; 1,155 of 1,314; that evening the sky was clear; "the storm has passed"; the clear sky, the stopped engine, a few hundred metres to the beach ---- */
const NZ = {
  name: '港のすぐ外', ch: '事故', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) { // three quick images
      if (t < at(S, 'C3', 1) - 0.2) { stormSea(c, t, { hz: 120, wave: 0.2, clear: true }); plate(c, 40, 34, '晴れ間の空', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 80 }; }
      if (t < at(S, 'C3', 2) - 0.2) { engineRoom(c, t, { off: [1, 1], dark: true }); plate(c, 40, 34, '止まったエンジン', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }
      const k = sg(t, at(S, 'C3', 2), S.dur); beach(c, t, { list: 0.3 * k }); if (after(S, t, 'C3', 3)) plate(c, 40, 34, '浜まで、あと数百メートル', '#f8e8b0'); return { z: 1.02 + 0.03 * k, fx: 180, fy: 110 };
    }
    if (t > S.t2) { const k = sg(t, S.t2, S.t3); pier(c, t, {}); c.save(); c.globalAlpha = 0.5 * k; VG(c, 0, 0, W, 90, ['#5c6c8c', '#e8b088']); c.restore(); plate(c, 40, 34, 'その日の夕方', '#f8e8b0'); if (after(S, t, 'C2', 2)) plate(c, 150, 68, '空は、晴れていた', '#f8f0c8'); if (after(S, t, 'C2', 4)) plate(c, 40, 108, '嵐は、もう過ぎた', '#c8d8f8'); return { z: 1.02 + 0.02 * k, fx: 160, fy: 100 }; }
    if (t > S.t1) { stormSea(c, t, { hz: 120, wave: 0.9, night: true, rain: 0.8, gust: 1 }); const k1 = eOut(sg(t, at(S, 'C1', 0) + 0.3, at(S, 'C1', 1))); plate(c, 40, 34, '乗っていた人 ' + Math.round(1314 * k1).toLocaleString('en-US') + '人', '#f8e8b0'); if (after(S, t, 'C1', 3)) { const k2 = eOut(sg(t, at(S, 'C1', 3), at(S, 'C1', 3) + 1)); plate(c, 40, 68, '亡くなった人・行方不明 ' + Math.round(1155 * k2).toLocaleString('en-US') + '人', '#f8c8c8'); } if (after(S, t, 'C1', 5)) plate(c, 40, 108, '日本の海の事故で、最悪', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'C0', 4), S.t1 - 0.2); ferrySea(c, t, { hz: 112, wave: 0.9, night: true, rain: 0.8, gust: 1, tilt: 1.2 * eIn(k), lights: k > 0.6 ? false : 'dim', smoke: false }); yearFlash(c, t, 0.4, '1954', 216, 10, '9月26日'); if (after(S, t, 'C0', 1)) plate(c, 40, 34, '夜', '#f8e8b0'); if (after(S, t, 'C0', 3)) plate(c, 40, 108, '連絡船 洞爺丸', '#f8e8b0'); if (after(S, t, 'C0', 4)) plate(c, 150, 68, '函館港のすぐ外', '#f8c8c8');
    return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 };
  }
};

/* ---- NA: the ferry — Aomori ⇄ Hakodate, JNR; people and railway cars across the Tsugaru strait; 3,898 t; cars on rails through the stern ---- */
const NA = {
  name: '青函連絡船', ch: '洞爺丸', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2']);
    if (b === 'L2') { if (t < at(S, 'L2', 2) - 0.3) { ferrySea(c, t, { hz: 120, wave: 0.15, clear: true, s: 0.7 }); counterBig(c, t, at(S, 'L2', 1) - 0.2, 70, 40, 3898, 'トン', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; } const k = sg(t, at(S, 'L2', 2), at(S, 'L2', 4)); pier(c, t, { car: 0.2 + 0.8 * k }); plate(c, 40, 34, '船の後ろから', '#f8e8b0'); if (after(S, t, 'L2', 3)) plate(c, 150, 68, '線路ごと、車両を積む', '#f8f0c8'); return { z: 1.03, fx: 140, fy: 110 }; }
    if (t < at(S, 'L1', 4) - 0.3) { const k = sg(t, at(S, 'L1', 1), at(S, 'L1', 3)); straitMap(c, t, { k, ship: k > 0.99 ? (t * 0.08) % 1 : null }); if (after(S, t, 'L1', 1)) plate(c, 196, 120, '青森', '#f8e8b0'); if (after(S, t, 'L1', 2)) plate(c, 224, 44, '函館', '#f8e8b0'); if (after(S, t, 'L1', 3)) plate(c, 40, 108, '国鉄の船', '#c8d8f8'); return { z: 1.02, fx: 160, fy: 110 }; }
    straitMap(c, t, { k: 1, ship: (t * 0.08) % 1 }); plate(c, 40, 34, '人も、車両も', '#f8e8b0'); if (after(S, t, 'L1', 6)) plate(c, 40, 120, '津軽海峡', '#c8d8f8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- NB: typhoon No. 15 — north across Japan; landfall south Kyushu before dawn, 110 km/h, northeast; Hakodate observatory: 3 pm ~100 km west of Aomori; closest to the strait ~5 pm (forecast) ---- */
const NB = {
  name: '台風15号', ch: '台風', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4']);
    if (b === 'L4') { const k = 0.55 + 0.3 * sg(t, at(S, 'L4', 1), at(S, 'L4', 6)); japanMap(c, t, { k }); plate(c, 40, 34, '函館の気象台の予想', '#f8e8b0'); if (after(S, t, 'L4', 1)) plate(c, 40, 68, '午後3時 青森県の西 約100キロ', '#f8f0c8'); if (after(S, t, 'L4', 4)) plate(c, 40, 120, '夕方5時ごろ 海峡にいちばん近づく', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 100 }; }
    const k = 0.5 * sg(t, at(S, 'L3', 1), lastSe(S)); japanMap(c, t, { k }); yearFlash(c, t, at(S, 'L3', 0), '9月26日', 216, 10, '1954'); if (after(S, t, 'L3', 3)) plate(c, 40, 106, '未明 九州の南に上陸', '#f8e8b0') /* 連絡124: below the date card */; if (after(S, t, 'L3', 4)) plate(c, 40, 130, '時速110キロで北東へ', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 130 };
  }
};

/* ---- NC: the plan — Aomori 6:30 → Hakodate 11:05; back out at 14:40; Kondo plans to reach Mutsu bay before the typhoon; noon: Oshima-maru mid-strait reports; two ships behind turn back to Hakodate ---- */
const OSC = FCU('oshima', BG_RADIO);
const NC = withCuts({
  name: '渡島丸の知らせ', ch: '出航の予定', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7', 'L8']);
    if (b === 'L8') { const k = sg(t, at(S, 'L8', 1), at(S, 'L8', 3) + 0.6); straitMap(c, t, { k: 1, back: k }); plate(c, 40, 34, '後に続いていた2隻', '#f8e8b0'); if (after(S, t, 'L8', 3)) plate(c, 40, 120, '函館へ、引き返した', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 90 }; }
    if (b === 'L7') { straitMap(c, t, { k: 1, ship: 0.5 + Math.sin(t * 6) * 0.004 }); plate(c, 40, 34, '昼すぎ', '#f8e8b0'); if (after(S, t, 'L7', 1)) plate(c, 40, 120, '海峡の真ん中 貨物便の渡島丸', '#f8f0c8'); return { z: 1.04, fx: 180, fy: 110 }; }
    if (b === 'L6') { R(c, 0, 0, W, H, BG_NAVY[0]); c.save(); c.translate(-34, 18); closeUp(c, t, FACE.kondo({ blink: blinkOf(t, 7) }), { bg: BG_NAVY, talk: false }); c.restore(); plate(c, 40, 34, '船長 近藤平市', '#f8e8b0'); if (after(S, t, 'L6', 1)) plate(c, 184, 100, '先に陸奥湾へ', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 104 }; }
    const k = sg(t, at(S, 'L5', 1), at(S, 'L5', 2) + 0.4); straitMap(c, t, { k: 1, ship: 1 - k }); plate(c, 40, 34, '6:30 青森を出る', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 68, '11:05 函館に着く', '#f8e8b0'); if (after(S, t, 'L5', 4)) plate(c, 40, 120, '14:40 青森へ折り返す予定', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['OS1', (c, t) => { OSC(c, t); plate(c, 40, 34, '渡島丸の無線', '#f8e8b0'); plate(c, 196, 64, '動揺22度', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- ND: the blackout — 15:10, passengers and cars from Seikan-maru No. 11 (57 US military, 119 Japanese); the baggage car is slow; stop loading, raise the bridge; blackout, the bridge does not rise; departure postponed; the blackout lasted 2 minutes; the decision stood; had she left then… ---- */
const ND = {
  name: '2分間の停電', ch: '停電', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11', 'L12', 'L13']);
    if (b === 'L13') { const k = sg(t, at(S, 'L13', 1), lastSe(S)); straitMap(c, t, { k: 1, ship: 0.15 + 0.85 * k }); c.save(); c.globalAlpha = 0.35; R(c, 0, 0, W, H, '#1c1428'); c.restore(); plate(c, 40, 34, 'もし、この時に出ていれば', '#f8f0c8'); if (after(S, t, 'L13', 2)) plate(c, 40, 120, '無事に青森へ', '#c8d8f8'); return { z: 1.02, fx: 160, fy: 110 }; }
    if (b === 'L12') { pier(c, t, { up: 0 }); const k = sg(t, at(S, 'L12', 1), at(S, 'L12', 1) + 1.2); stamp(c, t, at(S, 'L12', 1), 230, 100, '2分間', 72, '#c81818'); if (after(S, t, 'L12', 2)) plate(c, 40, 34, '見合わせは、そのまま', '#f8c8c8'); return { z: 1.03 + 0.01 * k, fx: 160, fy: 104 }; }
    if (b === 'L11') { const dk = after(S, t, 'L11', 1); pier(c, t, { up: dk ? 0.15 : 0.3, dark: dk }); if (dk && after(S, t, 'L11', 2)) plate(c, 40, 34, '橋が、上がらない', '#f8c8c8'); if (after(S, t, 'L11', 4)) plate(c, 40, 108, '出航は、見合わせ', '#f8e8b0'); if (dk) plate(c, 200, 68, '停電', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L10') { const up = sg(t, at(S, 'L10', 6), at(S, 'L10', 7) + 0.8) * 0.3; pier(c, t, { car: 0.5 + Math.sin(t * 0.8) * 0.03, up }); plate(c, 40, 34, '荷物車の積みこみ', '#f8e8b0'); if (after(S, t, 'L10', 2)) plate(c, 40, 68, '陸奥湾へ逃げこめない', '#f8c8c8'); if (after(S, t, 'L10', 5)) plate(c, 150, 108, '橋を、上げる', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    pier(c, t, { car: 0.8 }); for (let i = 0; i < 5; i++) person(c, i % 2 ? GI : PAXM[i % 3], 200 + i * 22 - (t * 6 % 22), 160, { f: Math.floor(t * 4 + i) % 4, flip: true, s: 0.8 }); yearFlash(c, t, at(S, 'L9', 0), '15:10', 216, 10, '午後');
    if (after(S, t, 'L9', 1)) plate(c, 40, 34, '第十一青函丸から', '#f8e8b0'); if (after(S, t, 'L9', 4)) plate(c, 40, 68, 'アメリカ軍 57人', '#f8f0c8'); if (after(S, t, 'L9', 5)) plate(c, 40, 92, '日本人 119人', '#f8f0c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- NE: the clear sky — about 5 pm: downpour, then calm and blue; wind 19.4 → 17.3 → 13.7 m; "the eye has passed"; Kondo: the typhoon is fast, the weather will clear; absolute confidence; 5:40 departure set for 6:30 ---- */
const NE = {
  name: '夕方の晴れ間', ch: '晴れ間', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16', 'L17']);
    if (b === 'L17') { pier(c, t, {}); c.save(); c.globalAlpha = 0.5; VG(c, 0, 0, W, 90, ['#3c4c6c', '#c89878']); c.restore(); yearFlash(c, t, at(S, 'L17', 0), '17:40', 216, 10, '発表'); if (after(S, t, 'L17', 1)) plate(c, 40, 34, '出航は 6時30分', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L16') { R(c, 0, 0, W, H, BG_NAVY[0]); c.save(); c.translate(-34, 18); closeUp(c, t, FACE.kondo({ blink: blinkOf(t, 7) }), { bg: ['#2c3450', '#8c7c78'], talk: false }); c.restore(); plate(c, 40, 34, '近藤船長', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 180, 76, 'すぐに回復する', '#f8f0c8'); if (after(S, t, 'L16', 4)) plate(c, 190, 108, '絶対の自信', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L15') { stormSea(c, t, { hz: 150, wave: 0.15, clear: true }); const vals = [[1, '15時', '19.4m', 19.4], [2, '17時', '17.3m', 17.3], [3, '18時', '13.7m', 13.7]]; vals.forEach(([k, h, v, n], i) => { if (!after(S, t, 'L15', k)) return; const y = 74 + i * 22, ww = n * 7 * eOut(sg(t, at(S, 'L15', k), at(S, 'L15', k) + 0.6)); R(c, 36, y - 2, 268, 20, '#000000'); TX(c, h, 40, y, '#f8e8b0', 16, null); R(c, 82, y + 3, ww, 10, '#5c8cc8'); TX(c, v, 88 + ww, y, '#f8f8f8', 16, null); }); plate(c, 40, 34, '函館の風', '#f8e8b0'); if (after(S, t, 'L15', 4)) plate(c, 100, 140, '台風の目が通り過ぎた？', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L14', 2), at(S, 'L14', 4) + 0.6); if (k < 0.5) { stormSea(c, t, { hz: 120, wave: 0.5, rain: 1 - k * 2, gust: 0.5 }); plate(c, 40, 34, '土砂降り', '#c8d8f8'); } else { stormSea(c, t, { hz: 120, wave: 0.2, clear: true }); if (after(S, t, 'L14', 4)) plate(c, 40, 34, '晴れ間が、のぞいた', '#f8e8b0'); }
    yearFlash(c, t, at(S, 'L14', 0), '17:00', 216, 10, 'ごろ');
    return { z: 1.02 + 0.02 * k, fx: 200, fy: 80 };
  }
};

/* ---- NF: departure — 18:39, delayed 4th service, 1,314 aboard; soon the SSW wind rises; 18:55 through the breakwater; outside: violent wind and waves; anchor down at 19:01 to wait it out ---- */
const NF = {
  name: '午後6時39分', ch: '出航', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L18', 'L19', 'L20']);
    if (b === 'L20') { if (t < at(S, 'L20', 2) - 0.3) { ferrySea(c, t, { hz: 112, wave: 1, night: true, rain: 1, gust: 1 }); plate(c, 40, 34, '猛烈な風と波', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 110 }; } bayMap(c, t, { wind: true, anchor: [212, 140], drift: 0 }); if (t < S.t1 - 0.3) yearFlash(c, t, at(S, 'L20', 5), '19:01', 24, 10, '錨を下ろす'); plate(c, 40, 118, '錨を下ろして、待つ', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 120 }; }
    if (b === 'L19') { const k = sg(t, at(S, 'L19', 3), lastSe(S)); bayMap(c, t, { wind: after(S, t, 'L19', 1), ship: [lerp(268, 236, k), lerp(90, 124, k)] }); plate(c, 40, 34, '南南西の風が、急に', '#f8c8c8'); if (after(S, t, 'L19', 3)) plate(c, 40, 120, '18:55 防波堤を抜ける', '#f8e8b0'); return { z: 1.03, fx: 220, fy: 110 }; }
    const k = sg(t, at(S, 'L18', 0), lastSe(S)); ferrySea(c, t, { hz: 112, wave: 0.3, night: true, x: lerp(140, 200, k) }); yearFlash(c, t, at(S, 'L18', 0), '18:39', 216, 10, '出航'); if (after(S, t, 'L18', 2)) plate(c, 40, 34, '遅れ4便', '#f8e8b0'); if (after(S, t, 'L18', 4)) counterBig(c, t, at(S, 'L18', 4), 40, 60, 1314, '人', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- NG: the real typhoon (midpoint turn) — the radio room: Sapporo observatory, 50 km west of Suttsu, NNE; the captain senses something wrong; the observatory had not caught it: blocked by a high, slowed down; still due west, on Hakodate's latitude ---- */
const RDC = FCU('radio', BG_RADIO);
const NG = {
  name: '本当の台風', ch: '本当の台風', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23']);
    if (b === 'L23') { const k = sg(t, at(S, 'L23', 2), at(S, 'L23', 4) + 1); japanMap(c, t, { k: 0.55, actual: 0.2 + 0.6 * k }); if (after(S, t, 'L23', 3)) { E(c, 290, 104, 22, 14, '#4c6c9c'); TX(c, '高', 282, 96, '#f8f8f8', 16, null); } plate(c, 40, 34, '気象台は、つかめていなかった', '#f8c8c8'); if (after(S, t, 'L23', 4)) plate(c, 40, 68, '急に遅くなっていた', '#f8f0c8'); if (after(S, t, 'L23', 5)) { L(c, 0, 66, W, 66, DA('#f8e8b0', 0.5), 1); plate(c, 40, 120, '函館湾の、すぐ西', '#f8c8c8'); } return { z: 1.03, fx: 220, fy: 70 }; }
    if (b === 'L22') { R(c, 0, 0, W, H, BG_NAVY[0]); c.save(); c.translate(-34, 18); closeUp(c, t, FACE.kondo({ blink: blinkOf(t, 7) }), { bg: BG_NIGHT, talk: false }); c.restore(); plate(c, 40, 34, '近藤船長', '#f8e8b0'); if (after(S, t, 'L22', 2)) plate(c, 200, 108, '違和感', '#f8c8c8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L22', 0), lastSe(S)), fx: 160, fy: 100 }; }
    if (t < at(S, 'L21', 3) - 0.3) { radioRoom(c, t, { key: true, slips: 2, clock: 7.1 / 12 * TAU }); plate(c, 40, 34, '札幌の気象台から', '#f8e8b0'); return { z: 1.03, fx: 120, fy: 90 }; }
    japanMap(c, t, { k: 0.55, actual: 0.75 }); plate(c, 40, 34, '寿都の西 50キロ', '#f8e8b0'); if (after(S, t, 'L21', 5)) plate(c, 40, 120, '北北東へ', '#f8f0c8');
    return { z: 1.03, fx: 220, fy: 70 };
  }
};
NG.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L23', 0) - 1.4, at(S, 'L23', 0) + 0.2]; };

/* ---- NH: dragging anchor and flooding — 40 m (50+) SW wind; the ship drags her anchors; water through the stern car door onto the car deck; the deck cannot keep it out; down to the boiler and engine rooms; coal can't be fed; generators fail; bilge pumps stop; 21:50 port engine, 22:05 starboard ---- */
const NH = {
  name: '走錨', ch: '浸水', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L24', 'L25', 'L26', 'L27', 'L28']);
    if (b === 'L28') { const off = [after(S, t, 'L28', 1), after(S, t, 'L28', 3)]; engineRoom(c, t, { off, wl: 0.4, dark: true }); if (after(S, t, 'L28', 1)) plate(c, 40, 34, '21:50ごろ 左のエンジン', '#f8c8c8'); if (after(S, t, 'L28', 2)) plate(c, 40, 120, '22:05ごろ 右のエンジン', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L27') { engineRoom(c, t, { wl: 0.3, dark: true }); plate(c, 40, 34, '発電機が、止まる', '#f8c8c8'); if (after(S, t, 'L27', 2)) plate(c, 40, 120, '水を出せない', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L26') { if (t < at(S, 'L26', 2) - 0.3) { carDeck(c, t, { water: 0.35, leak: true, tilt: rock(t, 2) }); plate(c, 40, 34, '水を、止められない造り', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; } const k = sg(t, at(S, 'L26', 2), lastSe(S)); boilerRoom(c, t, { wl: 0.2 + 0.3 * k, pour: true, coal: after(S, t, 'L26', 5) }); plate(c, 40, 34, 'ボイラー室へ', '#f8e8b0'); if (after(S, t, 'L26', 5)) plate(c, 40, 68, '石炭を入れられない', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L25') { const k = sg(t, at(S, 'L25', 2), lastSe(S)); carDeck(c, t, { water: 0.1 + 0.3 * k, tilt: rock(t, 2) }); plate(c, 40, 34, '車両を積む入り口', '#f8e8b0'); if (after(S, t, 'L25', 3)) plate(c, 40, 68, '車両甲板に、水', '#f8c8c8'); return { z: 1.03, fx: 120, fy: 110 }; }
    if (t < at(S, 'L24', 3) - 0.3) { ferrySea(c, t, { hz: 112, wave: 1, night: true, rain: 1, gust: 1.4, lights: 'dim' }); counterBig(c, t, at(S, 'L24', 0), 40, 40, 40, 'メートル', '#f8c8c8', 0.8); if (after(S, t, 'L24', 1)) plate(c, 40, 92, 'ときに50メートル超', '#f8f0c8'); if (after(S, t, 'L24', 2)) plate(c, 40, 120, '南西からの暴風', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L24', 5), lastSe(S)); underAnchor(c, t, { drag: k }); plate(c, 40, 34, '錨を下ろしたまま、流される', '#f8e8b0'); if (after(S, t, 'L24', 7)) plate(c, 40, 120, '走錨', '#f8c8c8');
    return { z: 1.03, fx: 180, fy: 150 };
  }
};

/* ---- NI: Nanaehama — dead in the water; to avoid sinking, run aground on the shallow beach; announcement; 22:15 life jackets; the missionary Leeper: magic tricks, a child's life jacket ---- */
const ANC = FCU('crew', BG_NAVY);
const NI = withCuts({
  name: '七重浜へ', ch: '七重浜', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L29', 'L30', 'L31']);
    if (b === 'L31') { cabin(c, t, { rock: 1.4 }); person(c, LEAPER, 130, 172, { arm: after(S, t, 'L31', 4) ? 'fwd' : null }); person(c, CHILD, 182, 176, { f: -1, flip: true }); if (after(S, t, 'L31', 5)) vest(c, 182, 176); if (after(S, t, 'L31', 4) && !after(S, t, 'L31', 5)) { const p = (t * 2) % 1; E(c, 150, 120 - p * 14, 3, 3, '#f8e8a0'); } plate(c, 40, 34, '宣教師 リーパー', '#f8e8b0'); if (after(S, t, 'L31', 4)) plate(c, 150, 68, '手品で、子どもを', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L30') { cabin(c, t, { rock: 1.4 }); const n = Math.floor(4 * sg(t, at(S, 'L30', 1), lastSe(S) + 0.5)); [PAXM[0], PAXW[0], PAXM[1], PAXW[1]].forEach((st, i) => { const x = 70 + i * 60; person(c, st, x, 172, { f: -1, flip: i % 2 === 1, s: 0.9 }); if (i < n) vest(c, x, 172 - 3); }); yearFlash(c, t, at(S, 'L30', 0), '22:15', 216, 10, '救命胴衣'); return { z: 1.03, fx: 160, fy: 130 }; }
    const k = sg(t, at(S, 'L29', 2), at(S, 'L29', 3) + 1); bayMap(c, t, { wind: true, anchor: [212, 140], drift: 0.25 + 0.35 * k }); plate(c, 40, 34, '動けなくなった船', '#f8e8b0'); if (after(S, t, 'L29', 3)) plate(c, 60, 66, '遠浅の砂浜 七重浜', '#f8f0c8');
    return { z: 1.03, fx: 160, fy: 80 };
  }
}, [['AN1', (c, t) => { ANC(c, t); plate(c, 40, 34, '船内の放送', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- NJ: SOS — 22:26 a few hundred metres off; the stern touches bottom three times; 45° to starboard; crew: no danger of capsizing now; in truth she keeps rolling further; 22:39 SOS; ashore: a grounding report; "500 kc, SOS, please" — the last message ---- */
const NJ = withCuts({
  name: 'SOS', ch: 'SOS', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34', 'L35', 'L36', 'L37']);
    if (b === 'L37') { radioRoom(c, t, { slips: 3, dark: true, tilt: true, clock: 10.7 / 12 * TAU }); plate(c, 40, 34, '最後の無線', '#f8c8c8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L37', 0), S.dur), fx: 120, fy: 90 }; }
    if (b === 'L36') { pier(c, t, { dark: true, rain: true }); for (let i = 0; i < 3; i++) person(c, CREW, 230 + i * 24, 160, { f: -1, flip: true, s: 0.8 }); plate(c, 40, 34, '陸では', '#f8e8b0'); if (after(S, t, 'L36', 1)) plate(c, 40, 68, '乗り上げた知らせだ', '#f8f0c8'); if (after(S, t, 'L36', 3)) plate(c, 40, 108, '沈むとまでは、誰も', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L35') { radioRoom(c, t, { key: true, slips: 3, clock: 10.65 / 12 * TAU }); yearFlash(c, t, at(S, 'L35', 0), '22:39', 216, 10, 'SOS'); const on = Math.floor(t * 4) % 2; if (after(S, t, 'L35', 2)) plate(c, 150, 108, on ? '・・・ーーー・・・' : 'SOS', '#f8c8c8'); return { z: 1.03, fx: 120, fy: 90 }; }
    if (b === 'L34') { const k = sg(t, at(S, 'L34', 1), lastSe(S)); beach(c, t, { list: 0.4 + 0.25 * k }); plate(c, 40, 34, '実際には', '#f8e8b0'); if (after(S, t, 'L34', 3)) plate(c, 40, 120, 'さらに右へ', '#f8c8c8'); return { z: 1.03 + 0.01 * k, fx: 180, fy: 100 }; }
    if (b === 'L33') { cabin(c, t, { tilt: 0.22, rock: 0.6 }); for (let i = 0; i < 3; i++) { person(c, [PAXM[0], PAXW[1], PAXM[2]][i], 90 + i * 70, 172, { f: -1, s: 0.9 }); vest(c, 90 + i * 70, 169); } person(c, CREW, 260, 172, { arm: 'fwd', flip: true }); plate(c, 40, 34, 'もう、ひっくり返らない', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    const k = sg(t, at(S, 'L32', 3), at(S, 'L32', 6) + 0.8); beach(c, t, { list: 0.4 * k }); yearFlash(c, t, at(S, 'L32', 0), '22:26', 216, 10, 'ごろ'); if (after(S, t, 'L32', 1)) plate(c, 40, 34, '海岸まで数百メートル', '#f8e8b0'); if (after(S, t, 'L32', 4)) { const n = Math.min(3, Math.floor((t - at(S, 'L32', 4)) / 0.5) + 1); plate(c, 40, 120, '底にふれる ×' + n, '#f8f0c8'); } if (after(S, t, 'L32', 6)) plate(c, 150, 68, '右に45度', '#f8c8c8');
    return { z: 1.03 + 0.01 * k, fx: 180, fy: 100 };
  }
}, [['RD1', (c, t) => { RDC(c, t); plate(c, 40, 34, 'SOS 青灯より267度', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }], ['RD2', (c, t) => { RDC(c, t); plate(c, 40, 34, '最後の電文', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- NL: capsizing — 22:43 the port anchor chain parts; the great wave; she goes over; the roar of the cars; boilers kept fired; lights on until 5 minutes before; (pause) 22:45 keel up ---- */
const NL = {
  name: '10時45分', ch: '沈没', bgm: 'requiem',
  init(S) { S.tB = at(S, 'L41', 0) - 0.4; S.dur = lastSe(S) + 2.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41']);
    if (b === 'L41') { const k = sg(t, at(S, 'L41', 1), at(S, 'L41', 3) + 0.8); stormSea(c, t, { hz: 112, wave: 0.9, night: true, rain: 0.6, gust: 1 }); c.save(); c.beginPath(); c.rect(0, 0, W, 132); c.clip(); if (k < 0.5) ferry(c, 160, 128 + k * 10, 0.55, { lights: false, tilt: 1.0 + k * 3, smoke: false }); else capsized(c, 160, 132, 0.55); c.restore(); yearFlash(c, t, at(S, 'L41', 0), '22:45', 216, 10, 'ごろ'); const pv = t < S.dur - 1.0; if (pv && after(S, t, 'L41', 2)) plate(c, 40, 34, '船の底を上にして', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; }
    if (b === 'L40') { if (t < at(S, 'L40', 3) - 0.3) { boilerRoom(c, t, { wl: 0.55, coal: true }); plate(c, 40, 34, 'ボイラーの火は、最後まで', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; } const fl = Math.floor(t * 7) % 5 === 0; ferrySea(c, t, { hz: 112, wave: 1, night: true, rain: 0.8, gust: 1, tilt: 0.7, lights: fl ? false : 'dim', smoke: false }); plate(c, 40, 34, '灯りは、沈む5分前まで', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L39') { if (t < at(S, 'L39', 3) - 0.3) { const k = sg(t, at(S, 'L39', 0), at(S, 'L39', 2) + 0.5); ferrySea(c, t, { hz: 112, wave: 1, night: true, rain: 0.8, gust: 1.4, tilt: 0.5 + 0.4 * eIn(k), lights: 'dim', smoke: false }); plate(c, 40, 34, '大波', '#f8c8c8'); if (after(S, t, 'L39', 2)) plate(c, 40, 120, '横倒し', '#f8c8c8'); return { z: 1.03 + 0.01 * k, fx: 160, fy: 110 }; } carDeck(c, t, { water: 0.5, tilt: 0.6 }); plate(c, 40, 34, '車両が倒れる、ごう音', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L38', 1), at(S, 'L38', 3) + 0.4); underAnchor(c, t, { drag: 0.7, snap: after(S, t, 'L38', 3) }); yearFlash(c, t, at(S, 'L38', 0), '22:43', 216, 10, 'ごろ'); if (after(S, t, 'L38', 1)) plate(c, 40, 34, '左の錨の鎖', '#f8e8b0'); if (after(S, t, 'L38', 3)) plate(c, 40, 68, 'ちぎれた', '#f8c8c8');
    return { z: 1.03 + 0.01 * k, fx: 200, fy: 110 };
  }
};
NL.bgmTrack = (S, tr) => { tr.mute = [S.tB - 1.6, at(S, 'L41', 0) + 0.2]; };

/* ---- NM: the toll — crew 114, passengers 1,041, together 1,155 dead or missing; 159 rescued; many reached the beach alive and died there; Leeper too; four more ferries sank that night; 1,430 in all (no bodies: the beach at dawn, lanterns, numbers) ---- */
const NM = {
  name: '1,155人', ch: '犠牲', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L42', 'L43', 'L44']);
    if (b === 'L44') { bayMap(c, t, { other: 1 + Math.floor(3 * sg(t, at(S, 'L44', 1), at(S, 'L44', 2) + 1)) }); plate(c, 40, 34, 'ほかにも4隻の連絡船', '#f8e8b0'); if (after(S, t, 'L44', 4)) { const k2 = eOut(sg(t, at(S, 'L44', 4), at(S, 'L44', 4) + 1)); plate(c, 40, 92, '5隻の犠牲者 ' + Math.round(1430 * k2).toLocaleString('en-US') + '人', '#f8c8c8'); } return { z: 1.03, fx: 200, fy: 150 }; }
    if (b === 'L43') { stormSea(c, t, { hz: 96, wave: 0.6, night: true, rain: 0.3 }); PF(c, [0, 168, 120, 156, 240, 162, 320, 154, 320, 240, 0, 240], '#4c4430'); for (let i = 0; i < 4; i++) { const x = 60 + i * 70, a = 0.5 + 0.4 * Math.sin(t * 2 + i); glow(c, x, 170, 14, 10, '#f8e0a0', a * 0.6); R(c, x - 2, 166, 4, 6, '#f8e0a0'); } plate(c, 40, 34, '浜に打ち上げられて', '#f8e8b0'); if (after(S, t, 'L43', 2)) plate(c, 40, 68, 'そこで、力つきた人も', '#f8c8c8'); if (after(S, t, 'L43', 4)) plate(c, 40, 120, 'リーパーも、帰らなかった', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 140 }; }
    stormSea(c, t, { hz: 150, wave: 0.3, night: true }); capsized(c, 230, 154, 0.35); const r = (k0, k1, n) => Math.round(n * (0.15 + 0.85 * eOut(sg(t, at(S, 'L42', k0) - 0.3, at(S, 'L42', k0) + 0.9)))); plate(c, 60, 44, '乗員 ' + r(0, 0, 114) + '人', '#f8e8b0'); if (after(S, t, 'L42', 1)) plate(c, 60, 72, '乗客 ' + r(1, 0, 1041).toLocaleString('en-US') + '人', '#f8e8b0'); if (after(S, t, 'L42', 2)) plate(c, 60, 104, '亡くなった人・行方不明 ' + r(2, 0, 1155).toLocaleString('en-US') + '人', '#f8c8c8'); if (after(S, t, 'L42', 5)) plate(c, 60, 136, '助かった人 ' + r(5, 0, 159) + '人', '#c8e0f8');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- NN: what was the clear sky? — (pause before the truth) not the eye: a brief clearing after the front that ran ahead of the typhoon; no satellites or computer forecasts; extratropical transition poorly understood; it went up the Sea of Japan, slowed, deepened; Hakodate bay opens to the SW: long hours of storm ---- */
const NN = {
  name: '晴れ間の正体', ch: '晴れ間の正体', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L45', 'L46', 'L47', 'L48']);
    if (b === 'L48') { if (t < at(S, 'L48', 5) - 0.3) { japanMap(c, t, { k: 0.55, actual: sg(t, at(S, 'L48', 0), at(S, 'L48', 4) + 0.5) }); plate(c, 40, 34, '日本海側を北へ', '#f8e8b0'); if (after(S, t, 'L48', 3)) plate(c, 40, 120, '遅くなり、さらに発達', '#f8c8c8'); return { z: 1.03, fx: 220, fy: 70 }; } bayMap(c, t, { wind: true }); plate(c, 40, 34, '南西に開いた函館湾', '#f8e8b0'); if (after(S, t, 'L48', 7)) plate(c, 40, 120, '長い時間', '#f8c8c8'); return { z: 1.03, fx: 120, fy: 180 }; }
    if (b === 'L47') { bgF(c, '#141c28', t); const items = ['気象衛星', 'コンピューターの予報']; items.forEach((s, i) => { if (after(S, t, 'L47', 1 + i)) plate(c, 60, 72 + i * 28, '× ' + s, '#f8c8c8'); }); plate(c, 40, 34, '1954年', '#f8e8b0'); if (after(S, t, 'L47', 4)) plate(c, 40, 132, '温帯低気圧への変化も', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L46') { const k = sg(t, at(S, 'L46', 3), at(S, 'L46', 4) + 1); frontChart(c, t, { k: 0.3 + 0.5 * k, sun: after(S, t, 'L46', 4) }); if (after(S, t, 'L46', 1)) plate(c, 40, 34, '台風の目ではなかった', '#c81818', '#f4f0e8'); if (after(S, t, 'L46', 3)) plate(c, 40, 196 - 60, '前線が通り過ぎたあと', '#1c1c1c', '#f4f0e8'); return { z: 1.03, fx: 200, fy: 100 }; }
    stormSea(c, t, { hz: 140, wave: 0.15, clear: true }); plate(c, 40, 34, 'あの夕方の晴れ間は', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L45', 0), lastSe(S) + 2), fx: 200, fy: 80 };
  }
};
NN.bgmTrack = (S, tr) => { tr.mute = [at(S, 'L46', 0) - 2.0, at(S, 'L46', 0) + 0.2]; };

/* ---- NK: after — the marine court: the captain's fault, plus the ship's design and operations; doubts about condemning the dead; no more "the captain's fault" for captains who died; watertight stern doors; departure decided by conference; the Seikan tunnel plan; ending: the clear sky, the stopped engines, the beach — the night sky, longer and wilder than anyone's forecast ---- */
const NK = {
  name: 'その後', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 3.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L49', 'L50', 'L51', 'L52', 'L53']);
    if (b === 'L53') { const k = sg(t, at(S, 'L53', 0), S.dur); if (t < at(S, 'L53', 4) - 0.3) { if (t < at(S, 'L53', 1) - 0.2) { stormSea(c, t, { hz: 120, wave: 0.2, clear: true }); plate(c, 40, 34, '夕方の晴れ間', '#f8e8b0'); } else if (t < at(S, 'L53', 2) - 0.2) { engineRoom(c, t, { off: [1, 1], dark: true }); plate(c, 40, 34, '止まったエンジン', '#f8c8c8'); } else { beach(c, t, { list: 0.3 }); plate(c, 40, 34, '浜まで、あと数百メートル', '#f8e8b0'); } return { z: 1.03, fx: 160, fy: 100 }; } memorial(c, t); return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; }
    if (b === 'L52') { const k = sg(t, at(S, 'L52', 2), at(S, 'L52', 4) + 1); tunnelSec(c, t, { k }); plate(c, 40, 34, 'この事故をきっかけに', '#f8e8b0'); if (after(S, t, 'L52', 3)) plate(c, 80, 130, '青函トンネルの計画', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L51') { if (t < at(S, 'L51', 3) - 0.3) { carDeck(c, t, {}); const k = eOut(sg(t, at(S, 'L51', 1), at(S, 'L51', 2) + 0.5)); R(c, 0, 50, 22 * k + 2, 100, '#8c8c94'); for (let i = 0; i < 5; i++) R(c, 2, 56 + i * 20, 22 * k - 2, 2, '#5c5c64'); plate(c, 40, 34, '水を通さない扉', '#f8e8b0'); return { z: 1.03, fx: 100, fy: 110 }; } bgF(c, '#5c4c38', t); R(c, 110, 50, 100, 60, '#e8e4d8'); R(c, 110, 50, 100, 3, '#a89878'); for (let i = 0; i < 4; i++) L(c, 120, 70 + i * 10, 200, 64 + i * 12, '#5c8cc8', 1); R(c, 70, 120, 180, 12, '#7c5c40'); for (let i = 0; i < 4; i++) person(c, i % 2 ? CREW : KONDO, 90 + i * 46, 176, { f: -1, flip: i > 1 }); plate(c, 40, 34, '出航は、話し合いで', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L50') { bgF(c, '#141c28', t); R(c, 100, 50, 120, 110, '#f0ece0'); R(c, 100, 50, 120, 4, '#c8c0a8'); for (let i = 0; i < 6; i++) R(c, 114, 70 + i * 12, 92 - (i % 2) * 20, 2, '#8c8c8c'); if (after(S, t, 'L50', 1)) plate(c, 40, 34, '弁明の機会もないまま', '#f8c8c8'); if (after(S, t, 'L50', 4)) { const kx = sg(t, at(S, 'L50', 5), at(S, 'L50', 6)); plate(c, 40, 120, '「職務上の過失」', '#f8e8b0'); if (kx > 0) L(c, 36, 128, 36 + 150 * kx, 128, '#c81818', 2); } return { z: 1.03, fx: 160, fy: 104 }; }
    bgF(c, '#3c3428', t); R(c, 0, 118, W, 122, '#2c241c'); for (let i = 0; i < 3; i++) person(c, PAXM[i], 230 + i * 30, 160, { f: -1, s: 0.9 }); R(c, 214, 138, 100, 10, '#7c5c40'); plate(c, 40, 34, '海難審判', '#f8e8b0'); if (after(S, t, 'L49', 1)) plate(c, 40, 64, '船長の職務上の過失', '#f8c8c8'); if (after(S, t, 'L49', 2)) plate(c, 40, 92, '船の造り・運航の管理も', '#f8f0c8');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};
NK.bgmTrack = (S, tr) => { tr.fin = 3; };
NK.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '港のすぐ外', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const k = sg(t, at(S, 'S1', 2), S.dur); ferrySea(c, t, { hz: 112, wave: 0.9, night: true, rain: 0.8, gust: 1, tilt: 1.1 * eIn(k), lights: k > 0.7 ? false : 'dim', smoke: false }); yearFlash(c, t, 0.2, '1954', 216, 10, '函館'); if (after(S, t, 'S1', 1)) plate(c, 40, 34, '晴れ間を見て、出航', '#f8e8b0'); return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; } };
const SST = { name: '暴風', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { if (after(S, t, 'T3', 0)) { const k = sg(t, at(S, 'T3', 2), S.dur); beach(c, t, { list: 0.2 + 0.4 * k }); plate(c, 40, 34, '浜まで、あと数百メートル', '#f8e8b0'); if (after(S, t, 'T3', 3)) plate(c, 150, 68, '右に45度', '#f8c8c8'); return { z: 1.03, fx: 180, fy: 100 }; } ferrySea(c, t, { hz: 112, wave: 1, night: true, rain: 1, gust: 1.4, lights: 'dim' }); plate(c, 40, 34, '港の外', '#f8e8b0'); if (after(S, t, 'T2', 1)) plate(c, 40, 120, '平均40メートルの暴風', '#f8c8c8'); return { z: 1.04, fx: 160, fy: 110 }; } };
const SS2 = { name: '晴れていた', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { pier(c, t, {}); c.save(); c.globalAlpha = 0.5; VG(c, 0, 0, W, 90, ['#5c6c8c', '#e8b088']); c.restore(); if (after(S, t, 'S2', 2)) plate(c, 40, 34, '空は、晴れていた', '#f8f0c8'); if (after(S, t, 'S2', 4)) plate(c, 40, 108, '嵐は、もう過ぎた？', '#c8d8f8'); return { z: 1.02 + 0.02 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };

[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NL, NM, NN, NK, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
