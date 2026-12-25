/* ================= 記録 #045 三河島事故: scenes ================= */
const FCU = (k, bg, o = {}) => (c, t) => closeUp(c, t, FACE[k]({ blink: blinkOf(t, 3 + k.length) }), Object.assign({ bg, spk: k }, o));
const BG_BOX = ['#14120c', '#3c3424'];
const PHC = FCU('phone', BG_BOX);

// the freight train on the bank (side view): the loco at x, running right. o: { derail 0..1 (nose up on the sand stop, tilted), spin }
function freightOnBank(c, t, x, o = {}) { const dr = o.derail || 0; wagons(c, x - 136, BANK_Y - 10, 5, 1); d51(c, x, BANK_Y - 10 - dr * 6, 1, { tilt: -dr * 0.12, smoke: o.smoke ? t : 0, spin: o.spin == null ? t * 6 : o.spin, lamp: true }); }

/* ---- NZ: cold open — 3 May 1962, about 9:37 pm, a freight train derails near Mikawashima; two trains in six minutes; 160 dead, 358 injured;
   could the up line not be stopped in those six minutes?; the red signal, the dark windows, people walking on the rails ---- */
const NZ = {
  name: '三河島駅の近く', ch: '事故', bgm: 'memory',
  init(S) { S.t1 = at(S, 'C1', 0) - 0.3; S.t2 = at(S, 'C2', 0) - 0.3; S.t3 = at(S, 'C3', 0) - 0.3; S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (t > S.t3) {
      if (t < at(S, 'C3', 1) - 0.2) { cabView(c, t, { sig: 'R', k: sg(t, S.t3, at(S, 'C3', 1)) }); plate(c, 40, 44, '赤い信号', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 90 }; }
      if (t < at(S, 'C3', 2) - 0.2) { nightBank(c, t, {}); emu(c, 250, BANK_Y + 2, { cars: 3, lit: false, panto: false }); plate(c, 40, 44, '消えた灯り', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 96 }; }
      nightBank(c, t, {}); emu(c, 330, BANK_Y - 10, { cars: 4, lit: false }); walkers(c, t, 9, BANK_Y + 2, 10, 300, { shirt: true }); if (after(S, t, 'C3', 3)) plate(c, 40, 44, '線路の上を歩く、乗客たち', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 104 };
    }
    if (t > S.t2) { const k = sg(t, at(S, 'C2', 0), at(S, 'C2', 1)); sixMinutes(c, t, k); if (after(S, t, 'C2', 2)) plate(c, 40, 128, '上りの線路を、止められなかったのか', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (t > S.t1) {
      nightBank(c, t, {}); freightOnBank(c, t, 236, { derail: 1, spin: 0 }); if (t < at(S, 'C1', 1)) { const k = sg(t, S.t1, at(S, 'C1', 1)); emu(c, lerp(-20, 140, eOut(k)), BANK_Y - 10, { cars: 2, lit: true, head: true, flip: false }); }
      if (after(S, t, 'C1', 1)) { plate(c, 40, 44, '6分で、3つの事故', '#f8c8c8'); }
      if (after(S, t, 'C1', 2)) { dim(c, 0.55); counterBig(c, t, at(S, 'C1', 2), 70, 100, 160, '人', '#f8c8c8'); }
      if (after(S, t, 'C1', 3)) counterBig(c, t, at(S, 'C1', 3), 180, 100, 358, '人', '#f8e8b0');
      return { z: 1.03, fx: 180, fy: 100 };
    }
    // C0: the freight train runs onto the sand stop; sparks
    const k = sg(t, at(S, 'C0', 2), at(S, 'C0', 4)); nightBank(c, t, {}); signalPost(c, 120, BANK_Y - 12, 'R', 0.7, t); freightOnBank(c, t, lerp(150, 236, eOut(k)), { derail: eIn(sg(t, at(S, 'C0', 3), at(S, 'C0', 4))), spin: k < 1 ? t * 8 : 0 });
    sparks(c, t, 236, BANK_Y - 10, sg(t, at(S, 'C0', 3), at(S, 'C0', 4)) * (1 - sg(t, at(S, 'C0', 4) + 1, at(S, 'C0', 4) + 3)));
    yearFlash(c, t, 0.4, '1962', 216, 10, '5月3日'); if (after(S, t, 'C0', 1)) plate(c, 40, 44, '午後9時37分ごろ', '#f8e8b0');
    return { z: 1.03 + 0.02 * k, fx: 200, fy: 100 };
  }
};

/* ---- NA: the Joban line, Ueno to Toride and Mito; Mikawashima in Arakawa ward; at the east end the freight line climbs to the main line on the bank ---- */
const NA = {
  name: '常磐線', ch: '三河島駅', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L2', 0)) {
      bgF(c, '#06080e', t); VG(c, 0, 0, W, 120, ['#060a14', '#0c1424']); PF(c, [0, 160, 120, 160, 210, 104, 320, 104, 320, 240, 0, 240], '#1c2418'); R(c, 0, 158, 130, 3, '#5c5848'); c.save(); c.strokeStyle = '#8c8878'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 158); c.lineTo(110, 158); c.quadraticCurveTo(170, 150, 214, 104); c.lineTo(320, 104); c.stroke(); c.restore(); R(c, 200, 102, 120, 3, '#8c8c88');
      if (after(S, t, 'L2', 1)) plate(c, 40, 120, '地面の高さの貨物線', '#c8b890'); if (after(S, t, 'L2', 2)) plate(c, 110, 68, '急な上り坂', '#f8e8b0'); if (after(S, t, 'L2', 3)) plate(c, 200, 120, '土手の上の本線', '#c8d0e0');
      return { z: 1.03, fx: 170, fy: 110 };
    }
    const k = sg(t, at(S, 'L1', 0), at(S, 'L1', 3)); joubanMap(c, t, { k, focus: after(S, t, 'L1', 4) }); if (after(S, t, 'L1', 4)) plate(c, 40, 44, '東京都荒川区', '#f8e8b0');
    return { z: 1.03, fx: 140, fy: 100 };
  }
};

/* ---- NB: that day the timetable was in disorder: the Miyagi-hokubu earthquake three days before, aftershocks, a derailment at Koga; still a little late at night ---- */
const NB = {
  name: 'ダイヤの乱れ', ch: 'その日', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (after(S, t, 'L4', 0)) { delayBoard(c, t, {}); plate(c, 40, 128, '夜になっても', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (after(S, t, 'L3', 3)) { quakeMap(c, t); yearFlash(c, t, at(S, 'L3', 3), '4月30日', 216, 10, '3日前'); plate(c, 40, 44, '宮城県北部地震', '#f8c8a0'); if (after(S, t, 'L3', 6)) plate(c, 40, 120, '古河駅でも脱線事故', '#f8e8b0'); return { z: 1.03, fx: 170, fy: 100 }; }
    delayBoard(c, t, {}); if (after(S, t, 'L3', 1)) plate(c, 40, 44, 'ダイヤの乱れ', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- NC: freight No. 287 from Tabata yard to Mito, a D51 pulling 45 wagons; normally it passes straight onto the main line;
   tonight the down local 2117H is late, so the freight waits at the freight departure signal; the signal is red ---- */
const NC = {
  name: '第287貨物列車', ch: '貨物列車', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L5', 'L6', 'L7', 'L8']);
    if (b === 'L8') { const k = sg(t, at(S, 'L8', 0), at(S, 'L8', 1)); bgF(c, '#04060c', t); signalPost(c, 160, 160, 'R', 1.4 + 0.2 * k, t); plate(c, 40, 44, '貨物線の出発信号機', '#f8e8b0'); if (after(S, t, 'L8', 1)) plate(c, 40, 120, '赤：止まれ', '#f8c8c8'); return { z: 1.02 + 0.03 * k, fx: 160, fy: 80 }; }
    if (b === 'L7') { nightBank(c, t, {}); const k = sg(t, at(S, 'L7', 0), at(S, 'L7', 2)); emu(c, lerp(40, 300, k), BANK_Y - 10, { cars: 3, lit: true, head: true }); plate(c, 40, 44, '下り電車 2117H', '#f8e8b0'); if (after(S, t, 'L7', 3)) plate(c, 40, 120, '貨物列車は、待つ', '#c8b890'); else if (after(S, t, 'L7', 1)) plate(c, 40, 120, '遅れていた', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L6') { junction(c, t, {}); const k = (t * 0.25) % 1; R(c, lerp(10, 190, k), lerp(166, 98, k * k), 12, 6, '#e8e0c8'); plate(c, 40, 44, 'いつもなら、止まらずに合流', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    nightBank(c, t, {}); const k = sg(t, at(S, 'L5', 0), lastSe(S)); freightOnBank(c, t, lerp(120, 300, k), { smoke: true });
    plate(c, 40, 44, '下り 第287貨物列車', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 68, 'D51が45両の貨車を引く', '#c8b890');
    return { z: 1.03, fx: 200, fy: 100 };
  }
};

/* ---- ND: the driver came up the steep slope at about 28 km/h on the yellow; on the level about 15 km/h, then accelerating;
   about 9:37 pm he notices the red, emergency brake, cannot stop; into the safety siding, onto the sand stop; loco and tender derail, blocking the down main ---- */
const ND = {
  name: '赤い信号', ch: '第1の事故', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L9', 'L10', 'L11']);
    if (b === 'L11') { const k = sg(t, at(S, 'L11', 0), at(S, 'L11', 2)); if (t < at(S, 'L11', 2) - 0.3) { junction(c, t, { stage: 1, k }); plate(c, 40, 44, '安全側線へ', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 100 }; }
      nightBank(c, t, {}); freightOnBank(c, t, 236, { derail: 1, spin: 0 }); sparks(c, t, 236, BANK_Y - 10, 1 - sg(t, at(S, 'L11', 2), at(S, 'L11', 2) + 2)); plate(c, 40, 44, '機関車と炭水車が脱線', '#f8c8c8'); if (after(S, t, 'L11', 4)) plate(c, 40, 120, '下りの本線をふさぐ', '#f8e8b0'); return { z: 1.04, fx: 220, fy: 100 }; }
    if (b === 'L10') { const k = sg(t, at(S, 'L10', 0), lastSe(S)); cabView(c, t, { sig: 'R', k: 0.4 + 0.6 * k }); if (after(S, t, 'L10', 2)) { flashScreen(c, 0.25 * (1 - sg(t, at(S, 'L10', 2), at(S, 'L10', 2) + 0.6)), '#f83030'); plate(c, 40, 44, '非常ブレーキ', '#f8c8c8'); } if (after(S, t, 'L10', 3)) plate(c, 40, 120, '止まりきれない', '#f8e8b0'); yearFlash(c, t, at(S, 'L10', 0), '21:37', 216, 10, 'ごろ'); return { z: 1.02 + 0.04 * k, fx: 190, fy: 90 }; }
    const k = sg(t, at(S, 'L9', 0), lastSe(S)); cabView(c, t, { sig: k < 0.4 ? null : 'R', sig2: 'Y', k: k * 0.4 });
    if (after(S, t, 'L9', 0)) plate(c, 40, 44, '黄色の信号に従って', '#f8e060'); if (after(S, t, 'L9', 1)) plate(c, 40, 120, '時速およそ28キロ', '#f8e8b0'); if (after(S, t, 'L9', 3)) plate(c, 40, 120, '15キロほど → 加速', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 96 };
  }
};

/* ---- NE: seconds later the down local 2117H, 4 minutes late, arrives; the motorman sees the loco derailing with sparks, emergency brake;
   about 40 km/h into the loco; cars 1 and 2 derail onto the up line; only 25 slightly hurt; pantographs off the wire, the lights go out ---- */
const NE = {
  name: '下り電車', ch: '第2の事故', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L13', 'L14', 'L15', 'L16']);
    if (b === 'L16') { nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); const lt = t < at(S, 'L16', 2) - 0.2; emu(c, 214, BANK_Y + 2, { cars: 2, lit: lt, panto: lt, tilt: 0.04 }); emu(c, 60, BANK_Y - 10, { cars: 1, lit: true }); plate(c, 40, 44, 'パンタグラフが外れ', '#f8e8b0'); if (!lt) plate(c, 40, 120, '灯りが消えた', '#f8c8c8'); return { z: 1.04, fx: 180, fy: 100 }; }
    if (b === 'L15') { nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); emu(c, 214, BANK_Y + 2, { cars: 2, lit: true, tilt: 0.04 }); emu(c, 60, BANK_Y - 10, { cars: 1, lit: true }); plate(c, 40, 44, 'この時点では', '#f8e8b0'); counterBig(c, t, at(S, 'L15', 1), 40, 116, 25, '人が軽いけが', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L14') { const k = sg(t, at(S, 'L14', 0), at(S, 'L14', 1)); nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 });
      if (k < 1) emu(c, lerp(120, 214, k), BANK_Y - 10, { cars: 3, lit: true, head: true }); else { emu(c, 214, BANK_Y + 2, { cars: 2, lit: true, tilt: 0.04 }); emu(c, 60, BANK_Y - 10, { cars: 1, lit: true }); }
      if (k >= 1) flashScreen(c, 0.5 * (1 - sg(t, at(S, 'L14', 1), at(S, 'L14', 1) + 0.5))); plate(c, 40, 44, '時速およそ40キロで衝突', '#f8c8c8'); if (after(S, t, 'L14', 2)) plate(c, 40, 120, '上りの線路にはみ出す', '#f8e8b0'); return { z: 1.04, fx: 200, fy: 100 }; }
    if (b === 'L13') { nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); sparks(c, t, 300, BANK_Y - 10, 1); const k = sg(t, at(S, 'L13', 0), lastSe(S)); emu(c, lerp(80, 150, k), BANK_Y - 10, { cars: 3, lit: true, head: true }); plate(c, 40, 44, '火花を散らす機関車', '#f8c8a0'); if (after(S, t, 'L13', 2)) plate(c, 40, 120, '非常ブレーキ', '#f8c8c8'); return { z: 1.04, fx: 220, fy: 100 }; }
    const k = sg(t, at(S, 'L12', 0), lastSe(S)); nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); emu(c, lerp(-40, 80, k), BANK_Y - 10, { cars: 3, lit: true, head: true }); plate(c, 40, 44, 'その数秒後', '#f8e8b0'); if (after(S, t, 'L12', 1)) plate(c, 40, 120, '4分遅れの 2117H', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- NF: the conductor in car 6 opens the doors; passengers step down onto the up line and walk toward Mikawashima (and Minami-senju from the front);
   the conductor calls the motorman by phone — no answer — and goes to car 1; the motorman had hit his head and lost consciousness for a time ---- */
const NF = {
  name: '線路に降りる', ch: '線路の上', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L19']);
    if (b === 'L19') { bgF(c, '#0c0c12', t); R(c, 70, 50, 180, 110, '#3c2c28'); R(c, 76, 56, 168, 46, '#0c1424'); R(c, 76, 56, 168, 2, '#5c4c44'); R(c, 96, 124, 128, 22, '#5c5c64'); R(c, 110, 128, 10, 6, '#c8a830'); R(c, 200, 128, 10, 6, '#40a860'); person(c, RAIL, 160, 150, { f: -1, s: 0.8 }); dim(c, 0.15 + 0.1 * Math.sin(t * 1.5)); plate(c, 40, 44, '運転士は、一時、気を失っていた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L18') { nightBank(c, t, {}); emu(c, 300, BANK_Y - 10, { cars: 4, lit: true, darkFirst: true }); const k = sg(t, at(S, 'L18', 2), lastSe(S)); person(c, RAIL, lerp(40, 200, k), BANK_Y + 4, { f: k > 0 && k < 1 ? Math.floor(t * 6) % 2 : -1, s: 0.55 }); if (t < at(S, 'L18', 2)) plate(c, 40, 44, '車内電話 ― 応答なし', '#f8c8c8'); else plate(c, 40, 44, '車掌は、1両目へ', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    nightBank(c, t, {}); emu(c, 330, BANK_Y - 10, { cars: 5, lit: true, darkFirst: true }); const n = Math.round(lerp(0, 10, sg(t, at(S, 'L17', 1), at(S, 'L17', 3)))); walkers(c, t, n, BANK_Y + 2, 10, 280, { shirt: true });
    plate(c, 40, 44, '車掌がドアを開ける', '#f8e8b0'); if (after(S, t, 'L17', 2)) plate(c, 40, 120, '上りの線路の上へ', '#f8c8c8');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- NG: the Mikawashima signal box sets the down main to red and reports; the assistant stationmaster calls the dispatcher and stops the down trains;
   (midpoint turn) the up line was not yet confirmed — only "an accident has happened"; the site ~475 m from the station end, ~250 m from the box; night before the new moon ---- */
const NG = {
  name: '信号扱所', ch: '上りの線路', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L20', 'L21', 'L22', 'L23', 'L24']);
    if (b === 'L24') { nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); const k = sg(t, at(S, 'L24', 0), at(S, 'L24', 1) + 1); person(c, RAIL2, lerp(220, 60, k), BANK_Y + 4, { f: Math.floor(t * 6) % 2, flip: true, s: 0.55 }); plate(c, 40, 44, '機関士は、駅へ', '#f8e8b0'); if (after(S, t, 'L24', 2)) plate(c, 40, 120, '機関助士は、足をけがして', '#f8e8b0'); return { z: 1.04, fx: 160, fy: 104 }; }
    if (b === 'L23') { nightBank(c, t, { lit: false }); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); dim(c, 0.5); glow(c, 300, 100, 30, 16, '#f8c060', 0.25); plate(c, 40, 44, '現場まで行くしかない', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L22') { junction(c, t, { stage: 2 }); if (after(S, t, 'L22', 5)) { dim(c, 0.35); plate(c, 40, 44, '新月の前の夜', '#c8d0e8'); } else if (after(S, t, 'L22', 3)) plate(c, 40, 44, '信号扱所からも 約250m', '#f8e8b0'); else plate(c, 40, 44, '駅のはずれから 約475m', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L21') { junction(c, t, { stage: 2 }); const bl = Math.sin(t * 5) > 0; if (bl) { c.save(); c.strokeStyle = '#f8e060'; c.lineWidth = 2; c.strokeRect(200, 112, 100, 16); c.restore(); } if (after(S, t, 'L21', 1)) plate(c, 40, 44, '「事故が起きた」とだけ', '#f8e8b0'); else plate(c, 40, 44, '上りの線路は、未確認', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 110 }; }
    signalBox(c, t, { man: RAIL, manX: 120, f: 0, arm: after(S, t, 'L20', 1) ? 'up' : null }); plate(c, 40, 44, '三河島駅の信号扱所', '#f8e8b0'); if (after(S, t, 'L20', 1)) plate(c, 40, 68, '下りの信号を赤に', '#f8c8c8'); if (after(S, t, 'L20', 4)) plate(c, 40, 104, '下りの後続列車を止める', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 104 };
  }
};

/* ---- NH: passengers walk along the rails; residents set ladders against the bank to help; about six minutes since the first accident ---- */
const NH = {
  name: '6分', ch: '6分間', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    if (after(S, t, 'L26', 0)) { const k = sg(t, at(S, 'L26', 0), lastSe(S)); sixMinutes(c, t, 0.8 + 0.2 * k); return { z: 1.02 + 0.02 * k, fx: 160, fy: 100 }; }
    nightBank(c, t, { ladder: after(S, t, 'L25', 2) ? [250, 292] : null }); emu(c, 340, BANK_Y - 10, { cars: 4, lit: true, darkFirst: true }); walkers(c, t, 11, BANK_Y + 2, 10, 300, { shirt: true });
    if (after(S, t, 'L25', 2)) { person(c, RAIL2, 272, 164, { f: 0, s: 0.6 }); } plate(c, 40, 44, '線路の上を、乗客たちが', '#f8e8b0'); if (after(S, t, 'L25', 2)) plate(c, 40, 120, '住民たちが、はしごを', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- NI: the up local 2000H, 9 cars, leaves Minami-senju about 2 min late; a phone call from Mikawashima to the Minami-senju box: "up line obstructed";
   the signalman tries to set the starting signal to red — 2000H is already passing the box ---- */
const NI = withCuts({
  name: '南千住', ch: '上り電車', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L27', 'L28', 'PH1', 'L29']);
    if (b === 'L29') { const k = sg(t, at(S, 'L29', 0), lastSe(S)); bgF(c, '#04060c', t); R(c, 0, 150, W, 90, '#0c0c0c'); R(c, 0, 148, W, 3, '#5c5c58'); R(c, 20, 80, 90, 70, '#2c2820'); R(c, 30, 90, 70, 30, '#c8a860'); person(c, RAIL2, 64, 146, { f: -1, s: 0.7, arm: 'up' }); emu(c, lerp(400, 30, k), 148, { cars: 3, lit: true, head: true, flip: true }); signalPost(c, 150, 150, k > 0.6 ? 'R' : 'G', 0.8, t); plate(c, 40, 44, '出発信号機を赤に', '#f8c8c8'); if (after(S, t, 'L29', 2)) plate(c, 150, 68, 'もう通り過ぎていた', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L28') { signalBox(c, t, { man: RAIL2, manX: 210, phone: true }); plate(c, 40, 44, '南千住の信号扱所に、電話', '#f8e8b0'); return { z: 1.04, fx: 250, fy: 104 }; }
    const k = sg(t, at(S, 'L27', 0), lastSe(S)); nightBank(c, t, {}); emu(c, lerp(300, 120, k), BANK_Y + 2, { cars: 4, lit: true, head: true, flip: true });
    plate(c, 40, 44, '上り電車 2000H', '#f8e8b0'); if (after(S, t, 'L27', 2)) plate(c, 40, 68, '9両編成', '#c8d0e0'); if (after(S, t, 'L27', 3)) plate(c, 40, 120, '2分ほど遅れて南千住を出る', '#f8e8b0');
    return { z: 1.03, fx: 220, fy: 100 };
  }
}, [['PH1', PHC]]);

/* ---- NJ: the motorman, knowing nothing, runs as usual at about 80 km/h; about 9:43 pm he sees 2117H across the up line, emergency brake, too late;
   2000H strikes the passengers on the line and 2117H's cars 1 and 2; its first car overturns across the line, cars 2-4 fall down the bank, car 2 into a warehouse;
   2117H's car 1 is crushed beyond recognition, only its left side panel left. (No victims are drawn: the impact is a white flash and the diagram.) ---- */
const NJ = {
  name: '午後9時43分', ch: '第3の事故', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L30', 'L31', 'L32', 'L33', 'L34']);
    if (b === 'L34') { bgF(c, '#06060a', t); c.save(); c.strokeStyle = '#8c8c9c'; c.setLineDash([3, 3]); c.strokeRect(80, 70, 160, 50); c.restore(); R(c, 80, 70, 4, 50, '#8c5c48'); R(c, 80, 70, 160, 2, '#8c5c48'); plate(c, 40, 44, '残ったのは、左側の外板だけ', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L33') { junction(c, t, { stage: 3 }); R(c, 258, 88, 10, 44, '#c8c8a8'); for (let i = 0; i < 3; i++) { R(c, 200 - i * 34, 126 + i * 4, 28, 10, '#a8a890'); } R(c, 232, 136, 24, 18, '#5c4c3c'); TX(c, '倉庫', 262, 136, '#c8b890', 16, '#000000'); if (after(S, t, 'L33', 2)) plate(c, 40, 44, '2両目から4両目は土手の下へ', '#f8e8b0'); else plate(c, 40, 44, '先頭車は横倒しに', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L32') { const u = sg(t, at(S, 'L32', 0), at(S, 'L32', 0) + 0.9); nightBank(c, t, {}); if (u < 1) { emu(c, lerp(380, 300, u), BANK_Y + 2, { cars: 3, lit: true, head: true, flip: true }); emu(c, 300, BANK_Y + 2, { cars: 2, lit: false, tilt: 0.04 }); }
      flashScreen(c, u >= 1 ? 0.9 * (1 - sg(t, at(S, 'L32', 0) + 0.9, at(S, 'L32', 0) + 2.4)) : 0); if (u >= 1) dim(c, 0.6); if (after(S, t, 'L32', 1)) plate(c, 40, 120, '大勢の乗客を巻きこんだ', '#f8c8c8'); return { z: 1.03, fx: 220, fy: 100 }; }
    if (b === 'L31') { const k = sg(t, at(S, 'L31', 0), lastSe(S)); bgF(c, '#02030a', t); R(c, 0, 120, W, 120, '#08090a'); const s = 0.6 + k * 1.2; emu(c, 160 + 40 * s, 140, { cars: 1, lit: false }); glow(c, 160, 110, 160, 60, '#f8f0c8', 0.15 + 0.2 * k); flashScreen(c, 0.12 * (0.5 + 0.5 * Math.sin(t * 4)) * sg(t, at(S, 'L31', 1), at(S, 'L31', 2)), '#f83030'); yearFlash(c, t, at(S, 'L31', 0), '21:43', 216, 10, 'ごろ'); if (after(S, t, 'L31', 2)) plate(c, 40, 120, '非常ブレーキ ― 間に合わない', '#f8c8c8'); return { z: 1.03 + 0.05 * k, fx: 160, fy: 110 }; }
    const k = sg(t, at(S, 'L30', 0), lastSe(S)); nightBank(c, t, {}); emu(c, lerp(400, 260, k), BANK_Y + 2, { cars: 4, lit: true, head: true, flip: true }); walkers(c, t, 6, BANK_Y + 2, 10, 200, { shirt: true });
    plate(c, 40, 44, '事故を知らないまま', '#f8e8b0'); if (after(S, t, 'L30', 2)) plate(c, 40, 120, '時速およそ80キロ', '#f8c8c8');
    return { z: 1.03, fx: 200, fy: 100 };
  }
};

/* ---- NL: 160 dead, 358 injured; one of the 'five great postwar accidents' of the JNR; one victim still unidentified (round face, a string of beads);
   among the dead, Kuritomo Ikkyu; his partner Sankyu came back as Kasuga Sankyu with his wife Teruyo ---- */
const NL = {
  name: '犠牲', ch: '犠牲', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L36', 'L37']);
    if (b === 'L37') { manzaiStage(c, t); plate(c, 40, 44, 'クリトモ一休・三休', '#f8e8b0'); if (after(S, t, 'L37', 2)) plate(c, 40, 120, '春日三球・照代', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L36') { unknownMan(c, t); plate(c, 40, 44, '身元の分からない犠牲者', '#f8e8b0'); if (after(S, t, 'L36', 3)) plate(c, 40, 120, '手に、数珠', '#c8b890'); return { z: 1.03, fx: 160, fy: 100 }; }
    bgF(c, '#06060c', t); for (let i = 0; i < 16; i++) { const x = 30 + (i % 8) * 36, y = 128 + Math.floor(i / 8) * 18; R(c, x, y, 3, 8, '#e8e0d0'); E(c, x + 1.5, y - 2 + Math.sin(t * 5 + i) * 0.6, 2, 3, '#f8c060'); }
    counterBig(c, t, at(S, 'L35', 0), 50, 52, 160, '人', '#f8c8c8'); if (after(S, t, 'L35', 1)) counterBig(c, t, at(S, 'L35', 1), 170, 52, 358, '人', '#f8e8b0'); if (after(S, t, 'L35', 2)) plate(c, 40, 104, '国鉄の戦後五大事故', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- NM: why the red signal was passed; misreading — apparent motion; the poor view from a steam cab, the trouble of restarting on the slope;
   the main-line signal showing green for 2117H taken as his own; some say the signal was green; equipment faults were never examined ---- */
const NM = {
  name: 'なぜ', ch: 'なぜ', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L41']);
    if (b === 'L41') { cabView(c, t, { sig: 'R', sig2: 'G', k: 0.3 }); const bl = Math.sin(t * 4) > 0; if (bl) { c.save(); c.strokeStyle = '#40e8a0'; c.lineWidth = 2; c.strokeRect(118, 70, 24, 30); c.restore(); } plate(c, 40, 44, '本線の青を、自分の進路と', '#40e8a0'); if (after(S, t, 'L41', 3)) plate(c, 40, 120, '機材の不具合は、調べられていない', '#f8e8b0'); return { z: 1.03, fx: 140, fy: 90 }; }
    if (b === 'L40') { if (t < at(S, 'L40', 1) - 0.3) { cabView(c, t, { sig: 'R', k: 0.2 }); R(c, 22, 16, 120, 152, '#0c0c0c'); plate(c, 150, 120, '前が見えにくい', '#f8e8b0'); return { z: 1.03, fx: 200, fy: 100 }; }
      bgF(c, '#0c1018', t); PF(c, [0, 170, 140, 170, 260, 100, 320, 100, 320, 240, 0, 240], '#1c2418'); wagons(c, 200, 140, 4, 0.6); d51(c, 226, 124, 0.6, { tilt: -0.5, lamp: true }); plate(c, 40, 44, '坂の途中で止まれば', '#f8e8b0'); if (after(S, t, 'L40', 3)) plate(c, 40, 120, '止まるのを、ためらった？', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 110 }; }
    if (b === 'L39') { cabView(c, t, { sig: 'R', k: 0.3 }); for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = 0.25; signalPost(c, 210 + i * 8, 120, 'R', 0.3, t); c.restore(); } plate(c, 40, 44, '信号の見誤り', '#f8e8b0'); if (after(S, t, 'L39', 1)) plate(c, 40, 120, '錯覚 ― 仮現運動', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 96 }; }
    bgF(c, '#04060c', t); signalPost(c, 160, 160, 'R', 1.6, t); plate(c, 40, 120, 'なぜ、越えたのか', '#f8e8b0');
    return { z: 1.02 + 0.03 * sg(t, at(S, 'L38', 0), lastSe(S)), fx: 160, fy: 80 };
  }
};

/* ---- NN: in the six minutes no one protected the up line, and the dispatcher did not stop it; nine charged;
   the freight driver 3 years' imprisonment; the fireman, the 2117H motorman and conductor also jailed; the motorman blamed for not warning 2000H;
   the dispatcher could have prevented it, but was never charged ---- */
const NN = {
  name: '6分間', ch: '防護と裁判', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L42', 'L43', 'L44']);
    if (b === 'L44') { courtRoom(c, t); plate(c, 40, 44, '知らせる行動をとらなかった', '#f8c8c8'); if (after(S, t, 'L44', 3)) plate(c, 40, 120, '指令の担当者は、起訴されず', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L43') { courtRoom(c, t); counterBig(c, t, at(S, 'L43', 0), 40, 118, 9, '人が起訴', '#f8e8b0'); if (after(S, t, 'L43', 1)) plate(c, 40, 44, '機関士に禁錮3年', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 100 }; }
    sixMinutes(c, t, 1); if (after(S, t, 'L42', 4)) plate(c, 40, 128, '指令も、上りを止めなかった', '#f8e8b0'); else plate(c, 40, 128, '列車防護は、されなかった', '#f8c8c8');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ---- NK: ATS on every JNR line by 1966 — the older device could not stop a train; signal flares and protective kit, train radio on the Joban line;
   a Kannon statue at Josho-ji a year later; JR East's exhibition room (2020); closing ---- */
const NK = {
  name: 'その後', ch: 'その後', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L45', 'L46', 'L47', 'L48']);
    if (b === 'L48') { nightBank(c, t, {}); signalPost(c, 160, BANK_Y - 12, 'R', 0.8, t); walkers(c, t, 6, BANK_Y + 2, 10, 300, { shirt: true }); dim(c, 0.2 + 0.4 * sg(t, at(S, 'L48', 3), lastSe(S))); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L47') { memorial(c, t); plate(c, 40, 44, '浄正寺の慰霊の観音像', '#f8e8b0'); if (after(S, t, 'L47', 2)) plate(c, 40, 120, '2020年 事故の展示室', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L46') { bgF(c, '#141c24', t); R(c, 120, 80, 8, 50, '#c83c2c'); R(c, 140, 80, 8, 50, '#c83c2c'); R(c, 120, 76, 8, 6, '#e8e0c8'); R(c, 140, 76, 8, 6, '#e8e0c8'); R(c, 190, 90, 40, 30, '#2c2c2c'); R(c, 214, 70, 2, 20, '#8c8c8c'); plate(c, 40, 44, '信号炎管・防護の道具', '#f8e8b0'); if (after(S, t, 'L46', 1)) plate(c, 40, 120, '常磐線の列車無線', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    atsBox(c, t); plate(c, 40, 44, '自動列車停止装置', '#f8e8b0'); yearFlash(c, t, at(S, 'L45', 2), '1966', 216, 10, '全線に');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};
NK.bgmTrack = (S, tr) => { tr.fin = 3; };
NK.ending = true;

/* ---- short-only scenes ---- */
const SS1 = { name: '三河島駅の近く', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { nightBank(c, t, {}); freightOnBank(c, t, 300, { derail: 1, spin: 0 }); emu(c, 214, BANK_Y + 2, { cars: 2, lit: false, tilt: 0.04 }); emu(c, 60, BANK_Y - 10, { cars: 1, lit: true }); if (after(S, t, 'S1', 2)) walkers(c, t, 8, BANK_Y + 2, 10, 200, { shirt: true }); yearFlash(c, t, 0.2, '1962', 216, 10, '5月3日'); plate(c, 40, 120, '線路の上を歩いて', '#f8e8b0'); return { z: 1.04, fx: 180, fy: 100 }; } };
const SST = { name: '6分', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { const k = sg(t, at(S, 'T3', 0), S.dur); nightBank(c, t, {}); emu(c, lerp(400, 300, k), BANK_Y + 2, { cars: 3, lit: true, head: true, flip: true }); walkers(c, t, 7, BANK_Y + 2, 10, 220, { shirt: true }); plate(c, 40, 44, '最初の事故から、およそ6分', '#f8e8b0'); if (after(S, t, 'T3', 1)) plate(c, 40, 120, '時速80キロで', '#f8c8c8'); return { z: 1.03, fx: 200, fy: 100 }; }
  signalBox(c, t, { man: RAIL2, manX: 210, phone: true }); plate(c, 40, 44, '上り線、支障', '#f8c8c8'); if (after(S, t, 'T2', 1)) plate(c, 40, 120, 'わずかに間に合わなかった', '#f8e8b0'); return { z: 1.04, fx: 240, fy: 104 }; } };
const SS2 = { name: '月明かり', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { nightBank(c, t, {}); emu(c, 340, BANK_Y - 10, { cars: 4, lit: false }); walkers(c, t, 10, BANK_Y + 2, 10, 300, { shirt: true }); dim(c, 0.25); if (after(S, t, 'S2', 0)) plate(c, 40, 44, '月明かりは、ほとんどなかった', '#c8d0e8'); return { z: 1.03, fx: 160, fy: 104 }; } };

[NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NL, NM, NN, NK, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
