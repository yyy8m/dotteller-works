/* ================= 記録 #040 タイタニック号沈没事故: scenes ================= */
const FCU = (k, bg, o = {}) => (c, t) => closeUp(c, t, FACE[k]({ blink: blinkOf(t, 3 + k.length) }), Object.assign({ bg, spk: k }, o));
const BG_NAVY = ['#0c1224', '#24304c'], BG_RADIO = ['#14100c', '#3c3024'], BG_NIGHT = ['#04060c', '#141c2c'];
// the ship crossing the night sea, right to left of frame, at speed v
function shipNight(c, t, o = {}) { nightSea(c, t, { hz: 112 }); const x = o.x == null ? 160 : o.x; liner(c, x, 120, o.s || 0.62, { smoke: true }); c.save(); c.globalAlpha = 0.25; for (let i = 0; i < 5; i++) R(c, x - 110 - i * 30 - (t * 30 % 30), 124 + (i % 2), 26, 1, '#8ca0c0'); c.restore(); }

/* ---- NZ: cold open — April 14, 1912, 11:39 pm, the North Atlantic, a mirror sea; the largest liner; the lookout sees something; 2 h 40 min later, more than a thousand still aboard (moves: the stars, the ship, the dark shape, the lights going under) ---- */
const NZ = {
  name: '鏡の海', ch: '事故', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t2) { nightSea(c, t, { hz: 112 }); const k = sg(t, S.t2 + 0.6, S.dur - 0.4); c.save(); c.beginPath(); c.rect(0, 0, W, 124); c.clip(); liner(c, 160, 124 + k * 40, 0.62, { tilt: 0.12 * k, lights: k > 0.85 ? false : 'dim' }); c.restore(); plate(c, 40, 34, '2時間40分後', '#f8e8b0'); if (after(S, t, 'C2', 1)) plate(c, 150, 68, '千人以上を乗せたまま', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; }
    if (t > S.t1) { crowsNest(c, t, {}); const k = sg(t, S.t1 + 0.4, S.t2); c.save(); c.globalAlpha = 0.25 + 0.6 * k; iceberg(c, 250, 150, 0.4 + 0.3 * k, { dark: true, noUnder: true }); c.restore(); if (after(S, t, 'C1', 1)) plate(c, 40, 34, '月のない夜', '#f8e8b0'); return { z: 1.02 + 0.02 * k, fx: 200, fy: 110 }; }
    shipNight(c, t, { x: 140 + t * 4 }); yearFlash(c, t, 0.4, '1912', 216, 10, '4月14日'); if (after(S, t, 'C0', 1)) plate(c, 40, 34, '夜11時39分', '#f8e8b0'); if (after(S, t, 'C0', 2)) plate(c, 40, 108, '北大西洋', '#c8d8f8');
    return { z: 1.02 + 0.02 * sg(t, 0, S.t1), fx: 160, fy: 104 };
  }
};

/* ---- NA: the ship — largest liner of its day; Southampton → New York, maiden voyage, 4th day; 2,224 aboard; 16 compartments, bow can float with 4 flooded; Smith in 1907: "I cannot imagine any condition which would cause a ship to founder" (moves: the route, the counter, the bulkheads, the captain) ---- */
const NA = {
  name: '世界最大の客船', ch: 'タイタニック', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3', 'L4']);
    if (b === 'L4') { R(c, 0, 0, W, H, BG_NAVY[0]); c.save(); c.translate(-34, 18); closeUp(c, t, FACE.smith({ blink: blinkOf(t, 7) }), { bg: BG_NAVY, talk: false }); c.restore(); if (after(S, t, 'L4', 4)) plate(c, 40, 44, '沈没する状況は、想像できない', '#f8f0c8'); else { yearFlash(c, t, at(S, 'L4', 0), '1907', 216, 10, 'インタビュー'); plate(c, 40, 34, 'エドワード・スミス', '#f8e8b0'); } return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L3') { const k = sg(t, at(S, 'L3', 2), at(S, 'L3', 3) + 0.6); compartments(c, t, Math.round(4 * k), { wl: 0.5 }); plate(c, 40, 34, '16の区画', '#f8e8b0'); if (after(S, t, 'L3', 3)) plate(c, 40, 108, '4区画までなら、沈まない', '#c8e0f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L2') { shipNight(c, t, { x: 170, s: 0.7 }); counterBig(c, t, at(S, 'L2', 0) + 0.4, 96, 36, 2224, '人', '#f8e8b0'); plate(c, 40, 108, '乗客と乗組員', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    const k = sg(t, at(S, 'L1', 2), at(S, 'L1', 4) + 0.5); atlantic(c, t, { k }); plate(c, 200, 34, 'サウサンプトン', '#f8e8b0'); if (after(S, t, 'L1', 3)) plate(c, 40, 108, 'ニューヨーク', '#f8e8b0'); if (after(S, t, 'L1', 4)) { const u = 0.62, x = lerp(288, 36, u), y = lerp(74, 112, u) - Math.sin(u * Math.PI) * 26; liner(c, x, y, 0.08, { lights: false }); plate(c, 120, 100, '4日目の夜', '#f8c8c8'); }
    return { z: 1.03, fx: 160, fy: 96 };
  }
};

/* ---- NB: the warnings — seven ice warnings on April 14; Caronia 9 am, Baltic; course a little south; operators are Marconi men, passenger telegrams first; 10:30 pm Californian, "shut up, I am working Cape Race"; 22 knots of 24 (moves: slips stack, the route bends, the key sparks, the speed needle) ---- */
const PC = FCU('phillips', BG_RADIO);
const NB = withCuts({
  name: '氷の警告', ch: '警告', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7', 'L8', 'L9']);
    if (b === 'L9') { shipNight(c, t, { x: 150 + Math.sin(t) * 3 }); const k = sg(t, at(S, 'L9', 2), at(S, 'L9', 4)); R(c, 220, 140, 80, 46, '#1c1c24'); E(c, 260, 176, 34, 34, '#2c2c34'); for (let i = 0; i <= 6; i++) { const a = Math.PI + i / 6 * Math.PI; L(c, 260 + Math.cos(a) * 28, 176 + Math.sin(a) * 28, 260 + Math.cos(a) * 32, 176 + Math.sin(a) * 32, '#c8c8d0', 1); } const a = Math.PI + (22 / 24) * Math.PI * k; L(c, 260, 176, 260 + Math.cos(a) * 26, 176 + Math.sin(a) * 26, '#f84c4c', 2); plate(c, 40, 34, '最高速度 24ノット', '#f8e8b0'); if (after(S, t, 'L9', 4)) plate(c, 40, 68, '実際は 22ノット', '#f8c8c8'); if (after(S, t, 'L9', 5)) plate(c, 40, 92, '当時のふつうの航海', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L8') { nightSea(c, t, { hz: 112 }); for (let i = 0; i < 16; i++) { const x = 60 + hash(i) * 200, y = 114 + hash(i + 3) * 40; PF(c, [x - 10, y, x - 4, y - 4, x + 8, y - 3, x + 12, y], '#c8d4e0'); } liner(c, 160, 124, 0.34, { lights: 'dim' }); yearFlash(c, t, at(S, 'L8', 0), '22:30', 216, 10, '最後の報告'); plate(c, 40, 34, 'カリフォルニアン', '#f8e8b0'); if (after(S, t, 'L8', 1)) plate(c, 40, 108, '氷に囲まれて、止まっていた', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L7') { radioRoom(c, t, { key: true, slips: 12 }); person(c, STEW, 70, 150, { f: -1 }); plate(c, 40, 34, '無線会社の社員', '#f8e8b0'); if (after(S, t, 'L7', 2)) plate(c, 150, 68, '乗客の電報が先', '#f8f0c8'); if (after(S, t, 'L7', 3)) plate(c, 150, 92, '気象の報告は二の次', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L6') { const k = sg(t, at(S, 'L6', 2), at(S, 'L6', 3) + 0.6); atlantic(c, t, { k: 1, south: k > 0.5, ice: true }); plate(c, 40, 34, '9:00 カロニア号', '#f8e8b0'); if (after(S, t, 'L6', 1)) plate(c, 40, 68, '13:42 バルティック号', '#f8e8b0'); if (after(S, t, 'L6', 2)) plate(c, 120, 108, '航路を南寄りに', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
    radioRoom(c, t, { key: true, slips: 0 }); const n = Math.min(7, Math.floor(1 + (t - at(S, 'L5', 0)) / 0.6)); for (let i = 0; i < n; i++) slip(c, 170 + (i % 2) * 14, 44 + i * 10, '氷の警告');
    plate(c, 40, 34, '4月14日', '#f8e8b0'); if (after(S, t, 'L5', 3)) plate(c, 40, 108, '警告 7件', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
}, [['P1', (c, t) => { PC(c, t); plate(c, 40, 34, '無線オペレーター フィリップス', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- NC: the lookout — passengers asleep; Fleet and Lee in the crow's nest, 29 m up; mirror sea, no moon; no binoculars; 11:39 the iceberg, three bells, the phone; "Iceberg right ahead!" "Thank you."; Murdoch: hard over, full astern; 30 s; the berg scrapes the starboard side ~7 s (moves: the stars, the shape grows, the bell, the wheel, the scrape) ---- */
const FLC = FCU('fleet', BG_NIGHT), MOC = FCU('moody', BG_NAVY);
const NC = withCuts({
  name: '前方に氷山', ch: '衝突', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13', 'L14', 'L15']);
    if (b === 'L15') { // top view: the bow swings left, the berg slides along the starboard side
      bgF(c, '#040810', t); const k = sg(t, at(S, 'L15', 2), at(S, 'L15', 4) + 1.2); const by = lerp(-40, 260, sg(t, at(S, 'L15', 3), lastSe(S)));
      const hx = lerp(200, 60, sg(t, at(S, 'L15', 1), lastSe(S))), wl = 84; // side view: the hull slides past a berg whose bulk lies under the water
      R(c, 0, wl, W, H - wl, '#0a1a2c'); L(c, 0, wl, W, wl, '#4c6c8c', 1);
      PF(c, [176, 140, 168, 106, 184, wl, 196, 62, 210, 70, 222, wl, 248, 104, 252, 142, 214, 148], '#7c9cb4'); PF(c, [184, wl, 196, 62, 210, 70, 222, wl], '#d8e8f0'); L(c, 168, wl + 1, 252, wl + 1, '#c8dce8', 1);
      { const Lh = 120; R(c, hx, 54, Lh, 30, '#34343e'); R(c, hx, wl, Lh, 20, '#5c2c24'); PF(c, [hx, 54, hx - 16, 52, hx - 4, wl + 20, hx, wl + 20], '#34343e'); PF(c, [hx + Lh, 54, hx + Lh + 8, 58, hx + Lh + 6, wl + 12, hx + Lh, wl + 20], '#34343e'); R(c, hx - 14, 52, Lh + 20, 3, '#e8e4d8'); R(c, hx + 18, 44, 80, 8, '#e8e4d8'); for (let f = 0; f < 4; f++) { R(c, hx + 24 + f * 19, 26, 9, 18, '#c8a048'); R(c, hx + 24 + f * 19, 26, 9, 4, '#14141a'); } for (let i = 0; i < 10; i++) E(c, hx + 10 + i * 11, 66, 1.4, 1.4, '#f8e8a0'); }
      if (after(S, t, 'L15', 4) && hx < 236 && hx > 60) { for (let i = 0; i < 8; i++) P(c, 214 + hash(i + Math.floor(t * 12)) * 30, wl + 14 + hash(i * 3 + Math.floor(t * 12)) * 12, '#f8f8f8'); }
      plate(c, 40, 34, '舵が回るまで 30秒', '#f8e8b0'); if (after(S, t, 'L15', 4)) plate(c, 40, 120, '右側を、約7秒', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 };
    }
    if (b === 'L14') { bridge(c, t, { berg: true, bx: -20 * sg(t, at(S, 'L14', 0), lastSe(S)), bs: 1.3, spin: sg(t, at(S, 'L14', 1), at(S, 'L14', 1) + 1.5) * 3, tele: after(S, t, 'L14', 3) }); person(c, OFFI, 140, 150, { arm: 'point' }); plate(c, 40, 34, '一等航海士マードック', '#f8e8b0'); if (after(S, t, 'L14', 3)) plate(c, 160, 108, '全速後進', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L13') { const k = sg(t, at(S, 'L13', 2), at(S, 'L13', 3)); crowsNest(c, t, { ring: after(S, t, 'L13', 4) ? (t - at(S, 'L13', 4)) * 1.2 : 0, phone: after(S, t, 'L13', 5) }); iceberg(c, 250, 150, 0.5 + 0.4 * k, { dark: true, noUnder: true }); yearFlash(c, t, at(S, 'L13', 0), '23:39', 216, 10, '4月14日'); if (after(S, t, 'L13', 4)) plate(c, 40, 34, '鐘を3回', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 180, fy: 104 }; }
    if (b === 'L12') { crowsNest(c, t, {}); plate(c, 40, 34, '双眼鏡は、なかった', '#f8e8b0'); return { z: 1.03, fx: 152, fy: 90 }; }
    if (b === 'L11') { nightSea(c, t, { hz: 96 }); liner(c, 160, 120, 0.4, {}); plate(c, 40, 34, '鏡のような海', '#f8e8b0'); if (after(S, t, 'L11', 4)) plate(c, 40, 108, '月は、見えない', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (t < at(S, 'L10', 3) - 0.3) { nightSea(c, t, { hz: 112 }); liner(c, 160, 124, 0.62, { lights: 'dim', smoke: true }); plate(c, 40, 34, '乗客の多くは、眠っていた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }
    crowsNest(c, t, {}); plate(c, 40, 34, 'フリートとリー', '#f8e8b0'); if (after(S, t, 'L10', 6)) plate(c, 40, 108, 'デッキから29メートル', '#c8d8f8');
    return { z: 1.02 + 0.02 * sg(t, at(S, 'L10', 3), lastSe(S)), fx: 152, fy: 96 };
  }
}, [['F1', (c, t) => { FLC(c, t); plate(c, 40, 34, '見張り フリート', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }], ['M1', (c, t) => { MOC(c, t); plate(c, 40, 34, '六等航海士 ムーディ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- ND: the damage (midpoint turn) — a slight jar, nobody knows; water into the boiler rooms; 5 of 16 compartments; Andrews and Smith go below; "five compartments… doomed to sink"; bulkheads open at the top — an ice tray; under two hours (moves: a teacup trembles, the jet of water, the diagram fills, the overflow) ---- */
const ANC = FCU('andrews', ['#14141c', '#34343c']);
const ND = withCuts({
  name: '5つの区画', ch: '浸水', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L16', 'L17', 'L18', 'L19']);
    if (b === 'L19') { const k = sg(t, at(S, 'L19', 2), lastSe(S)); compartments(c, t, 5 + Math.floor(k * 4), { wl: 1, low: true, red: 5 }); plate(c, 40, 34, '壁の上が、開いていた', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 40, 68, '製氷皿の水のように', '#c8d8f8'); if (after(S, t, 'L19', 4)) plate(c, 40, 92, 'もって、2時間', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L18') { corridor(c, t, { water: 0.12 }); person(c, ANDR, 132, 160, { f: Math.floor(t * 4) % 4 }); person(c, SMITH, 176, 158, { f: Math.floor(t * 4 + 1) % 4 }); plate(c, 40, 34, '技師 トーマス・アンドリューズ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L17') { if (t < at(S, 'L17', 3) - 0.3) { boilerRoom(c, t, { wl: 0.2 + 0.3 * sg(t, at(S, 'L17', 0), at(S, 'L17', 3)), jet: true, steam: true }); plate(c, 40, 34, 'ボイラー室', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; } compartments(c, t, Math.round(5 * sg(t, at(S, 'L17', 3), at(S, 'L17', 4) + 0.5)), { wl: 0.8, red: 5 }); plate(c, 40, 34, '全16区画のうち', '#f8e8b0'); if (after(S, t, 'L17', 4)) plate(c, 40, 108, '5つの区画に穴', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#2c2418', t); R(c, 0, 150, W, 90, '#3c2c1c'); R(c, 110, 120, 100, 8, '#8c6c4c'); R(c, 116, 128, 4, 22, '#5c4430'); R(c, 200, 128, 4, 22, '#5c4430'); const sh = t > at(S, 'L16', 0) && t < at(S, 'L16', 0) + 1.2 ? Math.sin(t * 60) * 1.5 : 0; R(c, 150 + sh, 110, 14, 10, '#f0ece0'); E(c, 157 + sh, 110, 7, 2, '#c8a878'); R(c, 140, 120, 34, 3, '#f0ece0');
    person(c, PAXM[0], 70, 150, { f: -1 }); person(c, PAXW[1], 250, 150, { f: -1, flip: true }); plate(c, 40, 34, '小さな揺れ', '#f8e8b0'); if (after(S, t, 'L16', 2)) plate(c, 40, 68, '何が起きたのか、分からない', '#c8d8f8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['AN1', (c, t, S) => { ANC(c, t); plate(c, 40, 34, '「沈む運命にある」', '#f8c8c8'); return { z: 1.02 + 0.02 * sg(t, at(S, 'AN1', 0), lastSe(S)), fx: 160, fy: 104 }; }]]);

/* ---- NE: abandon ship (0:05) — covers off, distress call; no PA: stewards knock; 20 boats, 1,178 seats ≈ half; designed for 68; boats were ferries to a rescuer; many stay in, ice football (moves: covers come off, the steward knocks, the seat bar, the ice kicked) ---- */
const NE = {
  name: 'ボートの準備', ch: '救命ボート', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23', 'L24']);
    if (b === 'L24') { boatDeck(c, t, { ice: true, boats: false }); const k = (t * 1.3) % 2; const bx = lerp(120, 210, k < 1 ? k : 2 - k); R(c, bx, 160 - Math.abs(Math.sin(k * Math.PI)) * 12, 5, 4, '#dce8f0'); person(c, PAXM[2], 110, 172, { f: Math.floor(t * 4) % 4, s: 0.9 }); person(c, PAXM[3], 226, 172, { f: Math.floor(t * 4 + 2) % 4, flip: true, s: 0.9 }); plate(c, 40, 34, '部屋で、暖かくしていたい', '#f8e8b0'); if (after(S, t, 'L24', 2)) plate(c, 40, 68, '氷のかたまりで、サッカー', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L23') { bgF(c, '#141c28', t); for (let i = 0; i < 68; i++) { const x = 40 + (i % 17) * 14, y = 74 + Math.floor(i / 17) * 10, on = i < 20; R(c, x, y, 10, 5, on ? '#e8e4d8' : DA('#e8e4d8', 0.18)); } plate(c, 40, 34, '設計上は 68そう', '#f8e8b0'); if (after(S, t, 'L23', 1)) plate(c, 40, 116, 'ボートは、近くの船へ運ぶもの', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L22') { bgF(c, '#141c28', t); const k = eOut(sg(t, at(S, 'L22', 1), at(S, 'L22', 1) + 1)); R(c, 40, 90, 240, 14, '#2c2c34'); R(c, 40, 90, 240 * (1178 / 2224) * k, 14, '#5c8cc8'); R(c, 40, 126, 240, 14, '#c8a878'); TX(c, '乗れる人数 1,178人', 40, 70, '#c8d8f8', 16, null); TX(c, '乗っていた人 2,224人', 40, 106, '#f8e8b0', 16, null); plate(c, 40, 34, '救命ボート 20そう', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L21') { corridor(c, t, {}); const kn = Math.floor(t * 3) % 3 === 0; person(c, STEW, 110, 160, { arm: kn ? 'fwd' : null }); R(c, 140, 90, 24, 70, '#5c3c24'); E(c, 160, 128, 2, 2, '#c8a048'); if (kn) plate(c, 176, 100, 'コン', '#f8f0c8'); plate(c, 40, 34, '全員に呼びかける仕組みがない', '#f8e8b0'); return { z: 1.03, fx: 150, fy: 110 }; }
    boatDeck(c, t, { covers: Math.floor(sg(t, at(S, 'L20', 1), at(S, 'L20', 2) + 1) * 3), steam: true }); person(c, OFFI2, 70, 170, { arm: 'point' }); person(c, STEW, 200, 172, { f: Math.floor(t * 4) % 4 });
    yearFlash(c, t, at(S, 'L20', 0), '0:05', 216, 10, '4月15日'); if (after(S, t, 'L20', 2)) plate(c, 40, 34, '救難信号', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- NF: the boats go — Lightoller: women and children?; Smith: put them in and lower away; 0:45 boat 7, 28 of 65; "safer here"; empty seats — ~500 more; SOS; Carpathia 93 km, 4 h; Californian's operator asleep; five white rockets, the captain does nothing (moves: the boat lowers, the empty seats, the map, the rockets) ---- */
const LTC = FCU('lightoller', BG_NAVY), SMC = FCU('smith', BG_NAVY);
const NF = withCuts({
  name: '空いた席', ch: '救命ボート', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27', 'L28', 'L29', 'L30']);
    if (b === 'L30') { nightSea(c, t, { hz: 120 }); smallLiner(c, 220, 126, 0.22, { lights: 'dim' }); for (let i = 0; i < 5; i++) { const t0 = at(S, 'L30', 0) + i * 1.0; rocket(c, 210 + i * 6, 70 - (i % 2) * 8, sg(t, t0, t0 + 1.4)); } R(c, 0, 150, 120, 90, '#0c0c10'); R(c, 0, 140, 120, 10, '#2c2c30'); person(c, OFFI2, 60, 150, { f: -1 }); plate(c, 40, 34, '白いロケット信号 5回', '#f8e8b0'); if (after(S, t, 'L30', 2)) plate(c, 130, 94, '船長は、何もしなかった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L29') { const k = sg(t, at(S, 'L29', 0), lastSe(S)); atlantic(c, t, { wreck: true, carp: k * 0.3, calif: true, k: 0 }); if (!after(S, t, 'L29', 2)) { plate(c, 40, 34, 'カルパチア 93キロ', '#c8f8c8'); if (after(S, t, 'L29', 1)) plate(c, 40, 68, '着くまで 4時間', '#c8f8c8'); } else { plate(c, 40, 34, 'カリフォルニアン', '#e8e8f0'); if (after(S, t, 'L29', 3)) plate(c, 40, 68, '無線係は、眠っていた', '#f8c8c8'); } return { z: 1.0, fx: 160, fy: 104 }; }
    if (b === 'L28') { radioRoom(c, t, { key: true, slips: 3 }); const on = Math.floor(t * 4) % 2; plate(c, 40, 34, '遭難信号', '#f8e8b0'); if (after(S, t, 'L28', 2)) plate(c, 160, 108, on ? '・・・ーーー・・・' : 'SOS', '#f8c8c8'); return { z: 1.03, fx: 120, fy: 90 }; }
    if (b === 'L27') { nightSea(c, t, { hz: 90 }); liner(c, 230, 104, 0.5, { tilt: 0.04 }); for (let i = 0; i < 3; i++) lifeboat(c, 70 + i * 50 - t * 2 % 4, 150 + i * 12, 1, { cap: 12, n: 3 + i, lamp: i === 1, oars: t * 3 + i }); plate(c, 40, 34, '空いた席のまま', '#f8e8b0'); if (after(S, t, 'L27', 4)) plate(c, 40, 108, 'あと500人ほど助かった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L26') { const k = sg(t, at(S, 'L26', 1), at(S, 'L26', 3)); nightSea(c, t, { hz: 150, mirror: false }); R(c, 0, 0, 64, 190, '#14141a'); for (let r = 0; r < 4; r++) E(c, 30, 60 + r * 28, 3, 3, r % 2 ? '#f8e8a0' : '#2c2c34'); R(c, 0, 0, W, 8, '#e8e4d8'); const by = lerp(56, 98, k); L(c, 80, 8, 80, by - 26, '#c8c0a8', 1); L(c, 176, 8, 176, by - 26, '#c8c0a8', 1); lifeboat(c, 128, by, 2, { cap: 12, n: 5, lamp: true }); yearFlash(c, t, at(S, 'L26', 0), '0:45', 216, 10, '最初のボート'); plate(c, 40, 34, '7番ボート', '#f8e8b0'); if (after(S, t, 'L26', 2)) plate(c, 40, 108, '定員65人に、28人', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 110 }; }
    boatDeck(c, t, { steam: true }); person(c, OFFI2, 120, 170, { arm: 'fwd' }); person(c, SMITH, 196, 170, { f: -1, flip: true }); plate(c, 40, 34, '二等航海士ライトラー', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
}, [['LT1', (c, t) => { LTC(c, t); plate(c, 40, 34, 'ライトラー', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }], ['SM1', (c, t) => { SMC(c, t); plate(c, 40, 34, 'スミス船長', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- NG: the last boats — third class: far aft, below, long corridors and barriers; the Strauses in two deck chairs; the band plays bright tunes; 2:05 collapsible D, 25 aboard, water on the boat deck; Smith: "it's every man for himself" (moves: the gate, the chairs, the bows, the rising water) ---- */
const NG = withCuts({
  name: '最後のボート', ch: '最後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L31', 'L32', 'L33', 'L34']);
    if (b === 'L34') { const w = sg(t, at(S, 'L34', 0), lastSe(S)); boatDeck(c, t, { boats: false, water: 0.25 + 0.35 * w }); const by = lerp(120, 200, sg(t, at(S, 'L34', 1), at(S, 'L34', 2) + 0.5)); lifeboat(c, 220, by, 1.2, { cap: 12, n: 8, lamp: true }); yearFlash(c, t, at(S, 'L34', 0), '2:05', 216, 10, 'ボートD'); plate(c, 40, 34, '最後のボート 25人', '#f8e8b0'); if (after(S, t, 'L34', 2)) plate(c, 40, 68, '水は、デッキまで', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L33') { boatDeck(c, t, { boats: false }); for (let i = 0; i < 4; i++) { person(c, MUSIC, 90 + i * 46, 170, { f: -1 }); violin(c, 92 + i * 46, 136, t * 8 + i); } for (let i = 0; i < 3; i++) TX(c, '♪', 110 + i * 50, 70 - ((t * 12 + i * 9) % 26), '#f8e8b0', 16, null); plate(c, 40, 34, '楽団は、演奏をつづけた', '#f8e8b0'); if (after(S, t, 'L33', 1)) plate(c, 40, 68, '明るい曲', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L32') { boatDeck(c, t, { boats: false }); deckChairs(c, 130, 160); person(c, PAXM[3], 140, 152, { f: -1, s: 0.9 }); person(c, PAXW[3], 174, 146, { f: -1, s: 0.9 }); glow(c, 160, 140, 60, 40, '#f8e0a0', 0.12); plate(c, 40, 34, 'ストラウス夫妻', '#f8e8b0'); if (after(S, t, 'L32', 2)) plate(c, 40, 68, '一対のデッキチェア', '#f8f0c8'); return { z: 1.03, fx: 160, fy: 130 }; }
    corridor(c, t, { gate: after(S, t, 'L31', 2), water: 0.1 * sg(t, at(S, 'L31', 0), lastSe(S)) }); for (let i = 0; i < 3; i++) person(c, THIRD[i], 60 + i * 30, 176, { f: -1, s: 0.9 }); plate(c, 40, 34, '三等船室', '#f8e8b0'); if (after(S, t, 'L31', 2)) plate(c, 150, 94, '仕切りの壁', '#f8c8c8'); if (after(S, t, 'L31', 3)) plate(c, 40, 68, 'ボートまで、いちばん遠い', '#c8d8f8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
}, [['SM2', (c, t) => { SMC(c, t); plate(c, 40, 34, 'スミス船長', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 }; }]]);

/* ---- NH: 2:15–2:20 — the bow sinks, the stern rises 30–45°; a great noise, the lights flicker once, dark; (pause) she breaks in two; (pause) 2:20, gone, more than a thousand still aboard (moves: the tilt, the flicker, the break, the empty sea) ---- */
const NH = {
  name: '2時20分', ch: '沈没', bgm: 'requiem',
  init(S) { S.tB = at(S, 'L37', 0) - 0.4; S.dur = lastSe(S) + 2.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37', 'L38']);
    const water = (c, t) => { c.save(); c.globalAlpha = 0.92; VG(c, 0, 130, W, 110, ['#060a16', '#02040a']); c.restore(); };
    if (b === 'L38') { nightSea(c, t, { hz: 130 }); const k = sg(t, at(S, 'L38', 0) - 0.3, at(S, 'L38', 1)); if (k < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, 130); c.clip(); c.save(); c.translate(150, 130 + k * 60); c.rotate(-1.3); liner(c, 0, 0, 0.5, { lights: false }); c.restore(); c.restore(); } yearFlash(c, t, at(S, 'L38', 0), '2:20', 216, 10, '4月15日'); const pv = t < S.dur - 1.0; if (pv && after(S, t, 'L38', 1)) plate(c, 40, 34, '衝突から 2時間40分', '#f8e8b0'); if (pv && after(S, t, 'L38', 2)) plate(c, 40, 108, '千人以上を乗せたまま', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L37') { nightSea(c, t, { hz: 130 }); const k = sg(t, at(S, 'L37', 0), at(S, 'L37', 0) + 1.6); c.save(); c.beginPath(); c.rect(0, 0, W, 132); c.clip(); c.save(); c.translate(150 - k * 10, 140); c.rotate(-0.7 - k * 0.3); liner(c, -40, 0, 0.5, { lights: false }); c.restore(); c.save(); c.translate(160 + k * 8, 140 + k * 30); c.rotate(0.6 * k); R(c, -20, -20, 40, 30, '#0c0c10'); c.restore(); c.restore(); if (k > 0 && k < 0.4) { c.save(); c.globalAlpha = 0.4; glow(c, 160, 120, 40, 30, '#c8c8d0', 0.6); c.restore(); } return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L35', 0), at(S, 'L35', 3) + 1); const dark = b === 'L36' && (t > at(S, 'L36', 1) + 0.6 || (t > at(S, 'L36', 1) && Math.floor(t * 12) % 2));
    nightSea(c, t, { hz: 130 }); c.save(); c.beginPath(); c.rect(0, 0, W, 132); c.clip(); c.save(); c.translate(160, 130 + k * 10); c.rotate(-0.55 * k); liner(c, 0, 0, 0.6, { lights: dark ? false : 'dim' }); c.restore(); c.restore();
    if (b === 'L35') { plate(c, 40, 34, '2:15 船首が沈む', '#f8e8b0'); if (after(S, t, 'L35', 3)) plate(c, 40, 108, '30度から45度', '#f8c8c8'); }
    else if (after(S, t, 'L36', 0) && t < at(S, 'L36', 1)) { c.save(); c.globalAlpha = 0.3 * (1 - sg(t, at(S, 'L36', 0), at(S, 'L36', 0) + 0.5)); R(c, 0, 0, W, H, '#f8f0e0'); c.restore(); }
    return { z: 1.02 + 0.02 * k, fx: 160, fy: 110 };
  }
};
NH.bgmTrack = (S, tr) => { tr.mute = [S.tB - 1.2, at(S, 'L38', 0) + 0.2]; };

/* ---- NI: the cold water — −2 °C; "a thousand knives"; eighteen other boats, most with empty seats, most don't go back; Lowe moves people, returns in boat 14 — 45 minutes (no bodies drawn: only the dark sea and the far lanterns) (moves: the breath, the lanterns, the oars, the long row) ---- */
const NI = {
  name: '冷たい海', ch: '海の上', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L39', 'L40', 'L41']);
    nightSea(c, t, { hz: 110 });
    if (b === 'L41') { const k = sg(t, at(S, 'L41', 1), lastSe(S)); lifeboat(c, lerp(70, 220, k), 156, 1.3, { cap: 12, n: 8, lamp: true, oars: t * 4 }); for (let i = 0; i < 5; i++) lifeboat(c, 20 + i * 18, 130, 0.5, { n: 6, dark: true }); plate(c, 40, 34, '五等航海士ロウ 14番ボート', '#f8e8b0'); if (after(S, t, 'L41', 2)) plate(c, 40, 108, '戻るまで 45分', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 130 }; }
    if (b === 'L40') { for (let i = 0; i < 9; i++) lifeboat(c, 30 + i * 34 + Math.sin(t + i) * 2, 128 + (i % 3) * 14, 0.6, { cap: 12, n: 3 + (i % 4), lamp: i % 2 === 0, dark: true }); plate(c, 40, 34, 'ほかの18そう', '#f8e8b0'); if (after(S, t, 'L40', 1)) plate(c, 40, 68, 'ほとんどに空席', '#f8f0c8'); if (after(S, t, 'L40', 2)) plate(c, 40, 108, '多くは、戻らなかった', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 120 }; }
    for (let i = 0; i < 5; i++) { const x = 60 + i * 48 + Math.sin(t * 0.6 + i) * 3, y = 116 + (i % 2) * 14 + Math.sin(t + i * 2) * 1.5; PF(c, [x - 9, y, x - 4, y - 4, x + 7, y - 3, x + 10, y + 1, x + 2, y + 3], '#e8f0f8'); L(c, x - 9, y + 1, x + 10, y + 2, '#8ca8c8', 1); } if (t > at(S, 'L39', 0) + 0.4) plate(c, 40, 34, '海水 マイナス2℃', '#c8e0f8'); if (after(S, t, 'L39', 2)) plate(c, 40, 108, '千本のナイフ', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* ---- NJ: rescue — 4 am Carpathia, at full speed through the bergs; dawn: a white ice field, hill-like bergs; 9:15 the last one, 9½ h after the collision; 1,514 dead, 710 survived (moves: the rescue ship's lights, the dawn, the bergs, the counters) ---- */
const NJ = {
  name: 'カルパチア', ch: '救助', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L42', 'L43', 'L44', 'L45']);
    if (b === 'L45') { bgF(c, '#0c1420', t); const k1 = eOut(sg(t, at(S, 'L45', 0) + 0.3, at(S, 'L45', 0) + 1.5)), k2 = eOut(sg(t, at(S, 'L45', 1), at(S, 'L45', 1) + 1.2)); plate(c, 60, 60, '亡くなった人　' + Math.round(1514 * k1).toLocaleString('en-US') + '人', '#f8c8c8'); if (after(S, t, 'L45', 1)) plate(c, 60, 96, '生きて帰った人　' + Math.round(710 * k2) + '人', '#c8e0f8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L44') { nightSea(c, t, { hz: 110, dawn: true }); for (let i = 0; i < 5; i++) iceberg(c, 30 + i * 70, 110, 0.3 + (i % 2) * 0.15, {}); liner(c, 200, 124, 0.42, { lights: false }); lifeboat(c, 120, 146, 1, { n: 4 }); yearFlash(c, t, at(S, 'L44', 0), '9:15', 216, 10, '最後の1人'); if (after(S, t, 'L44', 1)) plate(c, 40, 112, '衝突から、およそ9時間半', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L43') { const d = sg(t, at(S, 'L43', 0), lastSe(S)); nightSea(c, t, { hz: 110, dawn: d > 0.2 }); for (let i = 0; i < 30; i++) { const x = hash(i) * W, y = 116 + hash(i + 9) * 100; PF(c, [x - 8, y, x - 2, y - 3, x + 6, y - 2, x + 9, y], '#e8f0f4'); } for (let i = 0; i < 6; i++) iceberg(c, 20 + i * 60, 112, 0.22 + hash(i) * 0.25, {}); plate(c, 40, 34, '白い氷原', '#f8e8b0'); if (after(S, t, 'L43', 2)) plate(c, 40, 108, '丘のような氷山', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 110 }; }
    nightSea(c, t, { hz: 110 }); const k = sg(t, at(S, 'L42', 0), lastSe(S)); liner(c, lerp(380, 230, k), 120, 0.4, { lights: true }); for (let i = 0; i < 4; i++) iceberg(c, 40 + i * 60, 112, 0.2 + (i % 2) * 0.1, { dark: true }); for (let i = 0; i < 4; i++) lifeboat(c, 40 + i * 44, 150 + (i % 2) * 8, 0.7, { n: 5, lamp: true, dark: true });
    yearFlash(c, t, at(S, 'L42', 0), '4:00', 216, 10, 'カルパチア'); if (after(S, t, 'L42', 1)) plate(c, 40, 34, '最高速度で、救助へ', '#c8f8c8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- NK: after — by class: first/second class women missing <10%, third class women 54% died, third class survivors under half; new rules (more boats, drills, 24-h radio); 1914 SOLAS; Sept 1, 1985 Ballard finds her, two pieces 600 m apart; 2009 Millvina Dean, the last survivor, 97 (9 weeks old then); ending: the mirror sea, the seven warnings, the hull rusting (moves: the bars, the list, the light on the wreck, the stars) ---- */
const NK = {
  name: '海の底で', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 3.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L46', 'L47', 'L48', 'L49', 'L50', 'L51']);
    if (b === 'L51') { const k = sg(t, at(S, 'L51', 0), at(S, 'L51', 2)); if (t < at(S, 'L51', 2) - 0.3) { nightSea(c, t, { hz: 112 }); plate(c, 40, 34, '鏡のような海、月のない夜', '#f8e8b0'); if (after(S, t, 'L51', 1)) plate(c, 40, 68, '氷山の警告 7件', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 160, fy: 100 }; } seabed(c, t, { light: 150 }); bowWreck(c, 150, 170, 1.2); for (let i = 0; i < 10; i++) { c.save(); c.globalAlpha = 0.4; P(c, 100 + hash(i) * 120, 140 + ((t * 3 + hash(i + 2) * 30) % 30), '#a8582c'); c.restore(); } return { z: 1.02 + 0.02 * sg(t, at(S, 'L51', 2), S.dur), fx: 150, fy: 140 }; }
    if (b === 'L50') { bgF(c, '#141c28', t); yearFlash(c, t, at(S, 'L50', 0), '2009', 216, 10, '最後の生存者'); plate(c, 40, 34, 'ミルヴィナ・ディーン 97歳', '#f8e8b0'); if (after(S, t, 'L50', 2)) { R(c, 128, 90, 64, 50, '#e8e4d8'); E(c, 160, 116, 14, 12, '#f0d4bc'); E(c, 160, 108, 14, 6, '#e8e4d8'); plate(c, 40, 108, '事故のとき、生まれて9週間', '#f8f0c8'); } return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L49') { seabed(c, t, { light: 90 + 140 * sg(t, at(S, 'L49', 1), at(S, 'L49', 5)) }); bowWreck(c, 90, 172, 0.9); sternWreck(c, 250, 172, 0.9); yearFlash(c, t, at(S, 'L49', 0), '1985', 216, 10, '9月1日'); if (after(S, t, 'L49', 1)) plate(c, 40, 34, 'バラードの調査隊', '#f8e8b0'); if (after(S, t, 'L49', 5)) plate(c, 120, 100, '600メートル', '#c8d8f8'); return { z: 1.03, fx: 160, fy: 140 }; }
    if (b === 'L48') { bgF(c, '#141c28', t); R(c, 100, 50, 120, 110, '#f0ece0'); R(c, 100, 50, 120, 4, '#c8c0a8'); TX(c, 'SOLAS', 132, 64, '#1c2c4c', 16, null); for (let i = 0; i < 5; i++) R(c, 114, 92 + i * 10, 92 - (i % 2) * 20, 2, '#8c8c8c'); yearFlash(c, t, at(S, 'L48', 0), '1914', 216, 10, '国際条約'); if (after(S, t, 'L48', 3)) plate(c, 40, 108, '今も、海の安全を守る', '#c8e0f8'); return { z: 1.03, fx: 160, fy: 104 }; }
    if (b === 'L47') { bgF(c, '#141c28', t); const items = ['救命ボートを全員分', '訓練をきちんと', '無線は24時間']; items.forEach((s, i) => { if (after(S, t, 'L47', 1 + i)) plate(c, 60, 50 + i * 32, '✓ ' + s, '#f8e8b0'); }); if (after(S, t, 'L47', 3)) lifeboat(c, 230, 170, 1.2, { cap: 12, n: 12 }); return { z: 1.03, fx: 160, fy: 104 }; }
    survivalBars(c, t, at(S, 'L46', 0)); TX(c, '亡くならなかった割合（女性）', 40, 44, '#c8d8f8', 16, null); 
    return { z: 1.03, fx: 160, fy: 104 };
  }
};
NK.bgmTrack = (S, tr) => { tr.fin = 3; };
NK.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '前方に氷山', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { const k = sg(t, 0, S.dur); crowsNest(c, t, { ring: after(S, t, 'S1', 3) ? (t - at(S, 'S1', 3)) * 1.2 : 0, phone: after(S, t, 'S1', 3) }); iceberg(c, 250, 150, 0.5 + 0.5 * k, { dark: true, noUnder: true }); if (after(S, t, 'S1', 4)) plate(c, 40, 34, '前方に、氷山', '#f8c8c8'); return { z: 1.02 + 0.02 * k, fx: 165, fy: 110 }; } };
const SS2 = { name: '眠る無線係', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) {
  // the Californian's radio room: the operator asleep at his set; through the porthole, Titanic's rockets
  bgF(c, '#1c1814', t); R(c, 0, 150, W, 90, '#14100c');
  const px = 236, py = 76; E(c, px, py, 34, 34, '#5c4c34'); E(c, px, py, 29, 29, '#06101c'); c.save(); c.beginPath(); c.arc(px, py, 28, 0, TAU); c.clip();
  R(c, px - 30, py + 8, 60, 30, '#0a1a2c'); smallLiner(c, px + 4, py + 12, 0.14, { lights: 'dim' }); rocket(c, px, py - 6, sg(t, 0.4, 1.8)); rocket(c, px + 8, py - 12, sg(t, 1.6, 3.0)); c.restore();
  R(c, 40, 118, 170, 8, '#5c4430'); R(c, 46, 126, 6, 30, '#3c2c1c'); R(c, 198, 126, 6, 30, '#3c2c1c');
  R(c, 52, 84, 56, 34, '#3c3024'); R(c, 56, 88, 48, 14, '#2c2c30'); for (let i = 0; i < 3; i++) E(c, 64 + i * 16, 95, 4, 4, '#8c8c94'); R(c, 60, 106, 14, 8, '#5c4c3c'); R(c, 80, 106, 14, 8, '#5c4c3c');
  const br = Math.sin(t * 2) * 0.8;
  R(c, 120, 104 + br, 46, 40, '#1c2434'); R(c, 116, 112 + br, 56, 8, '#2c3444'); // back and shoulders, slumped forward
  R(c, 118, 112, 60, 8, '#2c3444'); R(c, 170, 112, 12, 7, '#e0c0a0'); // folded arms on the desk, a hand
  E(c, 146, 104 + br, 11, 9, '#e0c0a0'); E(c, 146, 100 + br, 11, 6, '#3c2c1c'); // head resting on the arms, hair
  L(c, 140, 109 + br, 144, 109 + br, '#5c3c2c', 1); L(c, 149, 109 + br, 153, 109 + br, '#5c3c2c', 1); // closed eyes
  c.save(); c.strokeStyle = '#2c2c30'; c.lineWidth = 2; c.beginPath(); c.arc(146, 102 + br, 12, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.restore(); R(c, 133, 102 + br, 4, 6, '#2c2c30'); R(c, 155, 102 + br, 4, 6, '#2c2c30'); // headphones, off the set
  for (let k = 0; k < 3; k++) { const u = fr(t * 0.5 + k / 3); c.save(); c.globalAlpha = 1 - u; TX(c, k % 2 ? 'z' : 'Z', 164 + u * 16, 88 - u * 30, '#c8d8f8', 16, null); c.restore(); }
  return { z: 1.22 + 0.04 * sg(t, 0, S.dur), fx: 170, fy: 100 }; } };

[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, SS1, SS2].forEach(sc => sc.wideDY = 30);
