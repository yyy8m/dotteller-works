/* ================= 都市伝説 #013 杉沢村（作り直し）: props of this telling, then the scenes =================
   The axis (連絡130): the 14th, the one photo, the hand prints on the inside of the glass. Two men only: Kenji (red hoodie, glasses)
   and me (the blue jacket). Nothing violent is shown: what happens to Kenji is told by an empty room and a photo. */
const KC = (c, t, o = {}) => closeUp(c, t, kenjiFace({ blink: blinkOf(t, 5), fear: o.fear }), { bg: o.bg || ['#2c0c0c', '#5c1c1c'], spk: 'kenji' });

// my room at night: the desk lamp, the notebook, the wall calendar (o.day the circled day, o.mark 14 shown in red)
function oreRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c0e14'); R(c, 0, 0, W, 128, '#14161e'); R(c, 0, 128, W, 62, '#1c1a1c');
  R(c, 200, 30, 80, 60, '#0a0c14'); R(c, 238, 30, 4, 60, '#1c1e28'); R(c, 200, 58, 80, 3, '#1c1e28'); nightSky(c, t, 0); for (let i = 0; i < 6; i++) R(c, 206 + hash(i) * 70, 34 + hash(i * 3) * 22, 1, 1, '#c8c8d8');
  R(c, 60, 34, 56, 44, '#e8e4dc'); R(c, 60, 34, 56, 10, '#3c5c8c'); for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) R(c, 64 + k * 7, 48 + r * 7, 4, 3, '#8c8478');
  if (o.mark) { c.strokeStyle = '#c81818'; c.lineWidth = 1; c.beginPath(); c.ellipse(64 + 6 * 7 + 2, 48 + 7 + 1, 4, 3, 0, 0, TAU); c.stroke(); }
  R(c, 120, 112, 150, 6, '#4c3c2c'); R(c, 128, 118, 6, 30, '#3c2c1c'); R(c, 256, 118, 6, 30, '#3c2c1c');
  R(c, 150, 106, 44, 6, '#f0ece0'); for (let k = 0; k < 3; k++) R(c, 154, 107 + k * 2, 30 - k * 6, 1, '#5c5c6c');
  R(c, 226, 78, 3, 34, '#2c2c34'); PF(c, [216, 80, 240, 80, 232, 70, 222, 70], '#3c3c48'); glow(c, 220, 104, 70, 30, '#f8e0a0', 0.22);
  if (o.phone) { R(c, 204, 104, 12, 8, '#1c1c24'); if (o.phone > 1) glow(c, 210, 106, 14, 8, '#a8c8f8', 0.5 + 0.3 * Math.sin(t * 12)); }
}
// the grandfather's memo: four lines in pencil (k: how many lines are shown)
function memo(c, t, k = 4) {
  R(c, 0, 0, W, H, '#1c1814'); glow(c, 160, 84, 140, 80, '#f8e8c0', 0.1);
  c.save(); c.translate(160, 84); c.rotate(-0.03); R(c, -110, -60, 220, 120, '#d8ccb0'); R(c, -110, -60, 220, 3, '#b8ac90'); for (let i = 0; i < 5; i++) R(c, -100, -38 + i * 24, 200, 1, '#b8ac94'); c.restore();
  const rows = ['杉沢', '鳥居の根元にドクロの石', '一夜で村人が消えた', '毎月14日 夜中1時'];
  for (let i = 0; i < Math.min(k, 4); i++) TX(c, rows[i], 64, 34 + i * 24, i === 3 ? '#8c1c18' : '#3c342c', 16, null);
}
// the car on the night road, the two of us inside (side view, larger than the old one: who sits where shows)
function carDrive(c, t, o = {}) {
  mountainRoad(c, t, { v: o.v == null ? 40 : o.v, fog: o.fog });
  const x = o.x || 160, y = 140, bump = (o.v == null || o.v) ? (Math.floor(t * 8) % 2) : 0;
  c.save(); c.translate(x, y - bump);
  if (o.lights !== false) { c.save(); c.globalAlpha = 0.22; PF(c, [44, -16, 170, -40, 170, 4], '#f8f0c8'); c.restore(); }
  R(c, -48, -22, 96, 16, '#c8c4bc'); R(c, -48, -8, 96, 3, '#8c8880'); PF(c, [-30, -22, -20, -40, 22, -40, 34, -22], '#9c9890');
  R(c, -20, -37, 18, 13, '#18202c'); R(c, 2, -37, 18, 13, '#18202c');
  // me in the passenger seat (left window: the car faces right, so the near side is the passenger side), Kenji at the wheel
  E(c, -11, -30, 4, 4, '#e8c8a8'); R(c, -15, -33, 8, 3, '#1c1814'); R(c, -16, -26, 10, 3, '#2c4c9c');
  E(c, 11, -30, 4, 4, '#e8c4a0'); R(c, 7, -33, 8, 3, '#2c2018'); R(c, 8, -31, 3, 1, '#1c1c1c'); R(c, 12, -31, 3, 1, '#1c1c1c'); R(c, 6, -26, 10, 3, '#c82828');
  if (o.hands) for (let k = 0; k < o.hands; k++) handPrint(c, -18 + (k % 4) * 5, -35 + Math.floor(k / 4) * 5, 0.4, '#c81c24');
  R(c, 44, -20, 4, 4, '#f8f0c8'); R(c, -48, -20, 3, 4, '#c83c3c');
  for (const wx of [-30, 30]) { E(c, wx, -5, 8, 8, '#141414'); E(c, wx, -5, 3, 3, '#a8a8b0'); }
  c.restore();
}
// the car navigation screen on the dashboard (k: the road fades)
function navi(c, t, k) { R(c, 172, 92, 72, 30, '#0c0c10'); R(c, 175, 95, 66, 24, '#1c2c24'); c.save(); c.globalAlpha = 1 - k; L(c, 180, 116, 206, 104, '#e8e8e8', 3); L(c, 206, 104, 236, 98, '#e8e8e8', 3); c.restore(); E(c, 206, 106, 2, 2, '#3c9cf8'); if (k > 0.6) TX(c, '圏外', 214, 96, '#e84c4c', 12, null); }
// the photo, filling a phone held close: the torii in the dark; o.faces (0..5) white faces between the pillars,
// o.kenji Kenji standing in front, o.ghost (0..1) a faint outline in a blue jacket beside him, o.zoom
function photoBig(c, t, o = {}) {
  R(c, 0, 0, W, H, o.bg || '#06060a'); glow(c, 160, 84, 130, 80, '#5c6c9c', 0.18);
  R(c, 96, 10, 128, 142, '#1c1c24'); R(c, 100, 16, 120, 128, '#000000');
  c.save(); c.beginPath(); c.rect(100, 16, 120, 128); c.clip();
  const z = o.zoom || 1; c.translate(160, 96); c.scale(z, z); c.translate(-160, -96);
  R(c, 100, 16, 120, 128, '#08080c'); c.save(); c.globalAlpha = 0.3; E(c, 160, 122, 56, 24, '#f8f8f0'); c.restore();
  torii(c, 160, 140, { s: 0.85, col: '#8c4c40' }); skullStone(c, 134, 140, 0.6, true);
  const nf = o.faces || 0;
  for (let i = 0; i < nf; i++) { const fx = 142 + i * 9, fy = 96 + (i % 2) * 3; E(c, fx, fy, 3.5, 4.5, '#d8dce4'); R(c, fx - 2, fy - 1, 1, 2, '#000'); R(c, fx + 1, fy - 1, 1, 2, '#000'); R(c, fx - 1, fy + 2, 2, 1, '#2c2c34'); }
  if (o.kenji) blit(c, kenjiFace({ fear: true }), 150, 122, 24, 24, { s: 0.9 });
  if (o.ghost) { c.save(); c.globalAlpha = 0.45 * o.ghost; blit(c, oreFace({ fear: true }), 184, 124, 24, 24, { s: 0.9 }); c.restore(); }
  c.restore(); R(c, 150, 146, 20, 3, '#3c3c44');
}
// Kenji's flat: the window (condensation, o.hands prints, o.inside they are on the inside), the wall calendar (o.mark),
// the desk with his phone (o.phone 1 dark, 2 lit), his shoes by the door
function flat(c, t, o = {}) {
  R(c, 0, 0, W, H, o.day ? '#3c3c44' : '#14141c'); R(c, 0, 128, W, 62, o.day ? '#5c5048' : '#24201c');
  R(c, 186, 26, 100, 84, '#2c2c34'); R(c, 190, 30, 92, 76, o.day ? '#8c9cac' : '#1c2430'); R(c, 234, 30, 4, 76, '#2c2c34');
  c.save(); c.globalAlpha = 0.35; for (let i = 0; i < 90; i++) R(c, 190 + hash(i) * 90, 30 + hash(i * 7) * 74, 1, 1, '#e8ecf0'); c.restore();
  const n = o.hands || 0; for (let k = 0; k < n; k++) handPrint(c, 200 + (k * 29 % 76), 44 + (k * 17 % 52), 0.9 + (k % 3) * 0.12, '#c81c24');
  R(c, 60, 36, 56, 44, '#e8e4dc'); R(c, 60, 36, 56, 10, '#3c5c8c'); for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) R(c, 64 + k * 7, 50 + r * 7, 4, 3, '#8c8478');
  if (o.mark) { c.strokeStyle = '#c81818'; c.lineWidth = 1; c.beginPath(); c.ellipse(64 + 6 * 7 + 2, 50 + 7 + 1, 4, 3, 0, 0, TAU); c.stroke(); }
  R(c, 120, 112, 70, 6, '#4c3c2c'); R(c, 124, 118, 5, 30, '#3c2c1c'); R(c, 182, 118, 5, 30, '#3c2c1c');
  R(c, 132, 106, 16, 6, '#4c3c2c'); R(c, 158, 108, 10, 4, '#c8a83c');
  if (o.phone) { R(c, 172, 106, 12, 6, '#1c1c24'); if (o.phone > 1) glow(c, 178, 108, 16, 10, '#c8d8f8', 0.55); }
  for (const sx of [56, 74]) { R(c, sx, 134, 16, 8, '#e8e8e8'); R(c, sx, 134, 6, 4, '#c82828'); R(c, sx, 141, 16, 2, '#8c8c94'); }
}
// the office by day: desks, a window, Kenji's phone face down
function office(c, t) {
  R(c, 0, 0, W, H, '#c8ccd0'); R(c, 0, 0, W, 24, '#e8ecf0'); R(c, 20, 30, 120, 60, '#a8c8e0'); R(c, 78, 30, 4, 60, '#c8ccd0'); R(c, 180, 30, 120, 60, '#a8c8e0'); R(c, 238, 30, 4, 60, '#c8ccd0');
  R(c, 0, 128, W, 62, '#8c8c94');
  for (const dx of [40, 200]) { R(c, dx, 112, 90, 6, '#6c5c4c'); R(c, dx + 6, 118, 4, 30, '#4c3c2c'); R(c, dx + 80, 118, 4, 30, '#4c3c2c'); R(c, dx + 20, 92, 30, 20, '#2c2c34'); R(c, dx + 22, 94, 26, 14, '#5c7c9c'); }
  R(c, 262, 109, 12, 3, '#1c1c24');
}
// the dawn: the car parked, nothing on the glass
function dawnCar(c, t) { town(c, t, { dawn: true }); car(c, 170, 146, t, { col: '#c8c4bc' }); }
// the noon road: no torii, only cedars
function noonRoad(c, t, k = 0) {
  VG(c, 0, 0, W, 150, ['#8cacc8', '#b8cce0', '#d8e0e0']); R(c, 0, 118, W, 32, '#3c5c34'); R(c, 0, 132, W, 18, '#8c8474');
  for (let i = 0; i < 9; i++) { const x = 40 + i * 30, h = 70 + (i * 13 % 26); PF(c, [x - 12, 134, x, 134 - h, x + 12, 134], '#1c3c24'); R(c, x - 2, 128, 4, 8, '#3c2c1c'); }
  if (k > 0) { c.save(); c.globalAlpha = 0.25 * (1 - k); torii(c, 160, 134, { s: 0.8, col: '#7c2c24' }); c.restore(); }
}
// the calendar close-up (16px numbers, everything inside the visible band y 40..146): the 1st falls on a Sunday, so the 14th is
// the Saturday of the second row. o.new: the month on my phone (white, blue header); otherwise the old one (yellowed, the month eaten away)
function calBig(c, t, o = {}) {
  R(c, 0, 0, W, H, o.new ? '#08080c' : '#1c1814');
  R(c, 54, 40, 212, 106, o.new ? '#f4f0e8' : '#c8b890'); R(c, 54, 40, 212, 20, o.new ? '#3c5c8c' : '#8c4c3c');
  TX(c, o.new ? '来月' : '　月', 66, 42, '#f4f0e8', 16, null);
  if (!o.new) { c.save(); c.globalAlpha = 0.7; for (let i = 0; i < 5; i++) E(c, 70 + i * 7, 50, 3, 2, '#5c4c3c'); c.restore(); for (let i = 0; i < 18; i++) R(c, 56 + hash(i) * 206, 62 + hash(i * 5) * 80, 1, 1, '#a89870'); }
  for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const d = r * 7 + k + 1; if (d > 31) continue; TX(c, String(d), 62 + k * 29, 62 + r * 16, k === 0 ? '#a82c24' : '#3c3428', 16, null); }
}
function circle14(c, t, t0) { const k = sg(t, t0, t0 + 0.6); if (k <= 0) return; const cx = 62 + 6 * 29 + 8, cy = 78 + 8; c.strokeStyle = '#c81818'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, 12, 8, 0, -Math.PI / 2, -Math.PI / 2 + TAU * k); c.stroke(); }
const PLATE6 = (c, x, y) => plate(c, x, y, '6人目', '#f8c8c8', '#3c0808');

/* ---- UZ: cold open — my desk at night, the calendar circled on 14, the note I am leaving; the photo; the faces increase ---- */
const UZ = {
  name: '記録', ch: '始まり', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['C0', 'C1', 'C2']);
    if (b === 'C0') { oreRoom(c, t, { mark: after(S, t, 'C0', 2) }); actor(c, ORE, 96, 150, t, 'think'); if (after(S, t, 'C0', 2)) cap(c, '明日が、14日', 46, '#f8c8c8'); return { z: 1.02 + 0.06 * sg(t, 0, at(S, 'C1', 0)), fx: 120, fy: 90 }; }
    if (b === 'C1') { photoBig(c, t, { faces: 0 }); cap(c, '夜中1時の、1枚の写真', 46); return { z: 1.03 + 0.04 * sg(t, at(S, 'C1', 0), at(S, 'C2', 0)), fx: 160, fy: 80 }; }
    photoBig(c, t, { faces: Math.min(5, 1 + Math.floor(sg(t, at(S, 'C2', 0), at(S, 'C2', 0) + 2.6) * 5)) });
    cap(c, '顔が、増えていく', 46, '#f8c8c8');
    return { z: 1.04 + 0.08 * sg(t, at(S, 'C2', 0), S.dur), fx: 160, fy: 96 };
  }
};

/* ---- UA: the rumour — the torii and the sign, the village whose lights go out; two men on the road ---- */
const UA = {
  name: '噂', ch: '杉沢村の噂', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    if (!after(S, t, 'L1', 3)) { village(c, t, { lit: 8 - Math.floor(sg(t, at(S, 'L1', 1), at(S, 'L1', 2) + 1) * 8) }); c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#5c4c2c'); c.restore(); cap(c, '一夜で、村人が消えた', 46, '#f8c8c8'); return { z: 1.03, fx: 160, fy: 96 }; }
    if (!after(S, t, 'L2', 0)) {
      if (!after(S, t, 'L1', 5)) { mountainRoad(c, t, { fog: true }); torii(c, 150, 140, { skull: true, sign: true }); dim(c, 0.25); cap(c, '鳥居の根元に、ドクロの石', 46); return { z: 1.04, fx: 150, fy: 100 }; }
      signClose(c, t, 0.34 + 0.66 * sg(t, at(S, 'L1', 5), at(S, 'L1', 6) + 1.2)); return { z: 1.03, fx: 160, fy: 86 };
    }
    mountainRoad(c, t, { fog: true }); torii(c, 230, 140, { s: 0.8, skull: true }); dim(c, 0.35);
    actor(c, KENJI, 120, 152, t, 'look'); actor(c, ORE, 92, 152, t, 'idle');
    cap(c, '二人の男の記録', 46);
    return { z: 1.03, fx: 140, fy: 100 };
  }
};

/* ---- UB: the 13th, a call at midnight — Kenji: "Grandpa's memo" — the memo ---- */
const UB = {
  name: '13日の電話', ch: '13日の電話', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L3', 'L4', 'L5']);
    if (b === 'L3') { oreRoom(c, t, { phone: after(S, t, 'L3', 2) ? 2 : 1 }); actor(c, ORE, 96, 150, t, after(S, t, 'L3', 2) ? 'surprise' : 'idle', { t0: at(S, 'L3', 2) }); cap(c, '2か月前の13日、深夜', 46); return { z: 1.03 + 0.04 * sg(t, at(S, 'L3', 0), at(S, 'L4', 0)), fx: 170, fy: 96 }; }
    if (b === 'L4') { KC(c, t, {}); return { z: 1 }; }
    memo(c, t, 1 + Math.floor(sg(t, at(S, 'L5', 1), at(S, 'L5', 4)) * 3.99));
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L5', 0), S.dur), fx: 160, fy: 80 };
  }
};

/* ---- UC: the drive — I get in to keep an eye on him; the blue jacket, the red hoodie; the grandfather's story; the navi goes blank; the torii ---- */
const UC = {
  name: '山道', ch: '山道へ', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L6', 'L6b', 'L7']);
    if (b === 'L6') {
      if (!after(S, t, 'L6', 3)) { carDrive(c, t, {}); cap(c, '見張り役のつもりで', 46); return { z: 1.04, fx: 160, fy: 110 }; }
      town(c, t, {}); actor(c, ORE, 128, 150, t, 'idle'); actor(c, KENJI, 178, 150, t, 'nod', { flip: true });
      plate(c, 40, 46, '俺：青いジャケット', '#c8d8f8'); plate(c, 40, 68, 'ケンジ：赤いパーカー、眼鏡', '#f8c8c8');
      return { z: 1.06, fx: 152, fy: 110 };
    }
    if (b === 'L6b') { carInside(c, t, { lights: true }); cap(c, '来月また、おいで', 46, '#f8e8b0'); return { z: 1.02, fx: 160, fy: 90 }; }
    if (!after(S, t, 'L7', 4)) { carInside(c, t, { lights: true }); navi(c, t, sg(t, at(S, 'L7', 1), at(S, 'L7', 2) + 0.8)); cap(c, '14日 午前1時', 46, '#f8c8c8'); return { z: 1.02 + 0.06 * sg(t, at(S, 'L7', 1), at(S, 'L7', 3)), fx: 206, fy: 104 }; }
    mountainRoad(c, t, { fog: true }); torii(c, 160, 140, { skull: true, sign: true }); car(c, 52, 148, t, { lights: true });
    return { z: 1.02 + 0.06 * sg(t, at(S, 'L7', 4), S.dur), fx: 160, fy: 96 };
  }
};

/* ---- UD: the torii — the skull stone, the sign; Kenji photographs it (the one photo); he goes in alone; I follow ---- */
const UD = {
  name: '鳥居', ch: '鳥居と写真', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L8', 'L9', 'L10', 'L11']);
    if (b === 'L8') { if (!after(S, t, 'L8', 2)) { mountainRoad(c, t, { fog: true }); torii(c, 170, 140, { skull: true, lit: true }); dim(c, 0.2); cap(c, 'ドクロの形をした石', 46); return { z: 1.06, fx: 150, fy: 120 }; } signClose(c, t, 0.34 + 0.66 * sg(t, at(S, 'L8', 2), at(S, 'L8', 4))); return { z: 1.03, fx: 160, fy: 86 }; }
    if (b === 'L9') {
      mountainRoad(c, t, { fog: true }); torii(c, 210, 140, { skull: true }); dim(c, 0.3);
      actor(c, KENJI, 120, 152, t, 'point', { t0: at(S, 'L9', 0) }); actor(c, ORE, 84, 152, t, 'idle');
      const fl = at(S, 'L9', 2); if (t > fl && t < fl + 0.25) { c.save(); c.globalAlpha = 1 - (t - fl) / 0.25; R(c, 0, 0, W, H, '#ffffff'); c.restore(); }
      cap(c, '鳥居に向かって、1枚', 46);
      return { z: 1.04, fx: 150, fy: 110 };
    }
    if (b === 'L10') { KC(c, t, {}); return { z: 1 }; }
    mountainRoad(c, t, { fog: true }); torii(c, 200, 140, { skull: true }); dim(c, 0.35);
    const k = sg(t, at(S, 'L11', 1), at(S, 'L11', 2) + 1.5);
    if (k < 1) { c.save(); c.globalAlpha = 1 - k * 0.9; actor(c, KENJI, lerp(130, 200, k), 152, t, 'walk'); c.restore(); }
    if (after(S, t, 'L11', 4)) withLight(c, ORE, lerp(90, 170, sg(t, at(S, 'L11', 4), S.dur)), 152, t, 'walk'); else actor(c, ORE, 90, 152, t, after(S, t, 'L11', 2) ? 'fear' : 'call', { t0: at(S, 'L11', 0) });
    if (after(S, t, 'L11', 2) && !after(S, t, 'L11', 4)) cap(c, '5分、10分…', 46);
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- UE: through the torii — the cold, the insects stop; the stone path; the houses; the open door; Kenji frozen, pointing ---- */
const UE = {
  name: '村', ch: '鳥居の向こう', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L12', 'L12b', 'L13', 'L14']);
    if (b === 'L12' || b === 'L12b') {
      mountainRoad(c, t, { fog: true }); dim(c, 0.5); for (let i = 0; i < 8; i++) R(c, 60 + i * 26, 146 - (i % 2), 20, 4, '#3c3c38');
      withLight(c, ORE, 150, 152, t, 'look'); coldAir(c, t, 156, 118, 1);
      if (b === 'L12') cap(c, after(S, t, 'L12', 2) ? '虫の声が、止んだ' : '空気が、冷たくなった', 46); else cap(c, '古い石だたみ', 46);
      return { z: 1.05, fx: 150, fy: 110 };
    }
    if (b === 'L13') { village(c, t, { lit: 0 }); if (after(S, t, 'L13', 2)) { R(c, 252, 108, 14, 22, '#3c2c1c'); R(c, 256, 116, 6, 12, '#c82828'); } withLight(c, ORE, 80, 152, t, 'walk'); return { z: 1.03 + 0.06 * sg(t, at(S, 'L13', 2), S.dur), fx: 230, fy: 110 }; }
    ruinIn(c, t, { beam: 120 }); actor(c, KENJI, 150, 152, t, 'point', { t0: at(S, 'L14', 0) }); withLight(c, ORE, 70, 152, t, 'surprise', { t0: at(S, 'L14', 0) });
    calendar(c, 200, 60, false);
    return { z: 1.04, fx: 160, fy: 100 };
  }
};

/* ---- UF: the calendar (the midpoint) — decades old, but the dates and weekdays match next month; I check on my phone; the 14th circled: 「6人目」 ---- */
const UF = {
  name: 'カレンダー', ch: 'カレンダー', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L15', 'L16', 'L16b', 'L17', 'L18']);
    if (b === 'L15') { calBig(c, t); cap(c, '何十年も前のもの', 44); return { z: 1.03 + 0.04 * sg(t, at(S, 'L15', 0), at(S, 'L16', 0)), fx: 160, fy: 84 }; }
    if (b === 'L16') { calBig(c, t); plate(c, 40, 44, '曜日まで、来月と同じ', '#f8c8c8'); return { z: 1.06, fx: 160, fy: 84 }; }
    if (b === 'L16b') {
      const sw = Math.floor(sg(t, at(S, 'L16b', 1), at(S, 'L16b', 4)) * 6) % 2;
      if (sw) calBig(c, t, { new: true }); else calBig(c, t);
      cap(c, sw ? 'スマホの来月' : '古いカレンダー', 44);
      return { z: 1.04, fx: 160, fy: 84 };
    }
    if (b === 'L17') { calBig(c, t); circle14(c, t, at(S, 'L17', 0)); if (after(S, t, 'L17', 3)) PLATE6(c, 218, 100); return { z: 1.05 + 0.1 * sg(t, at(S, 'L17', 0), at(S, 'L18', 0)), fx: 190, fy: 100 }; }
    KC(c, t, { fear: true }); return { z: 1 };
  }
};

/* ---- UG: the footsteps, a light; we run; the windows light one by one with a figure in each; the hand prints on the INSIDE of the glass ---- */
const UG = {
  name: '窓の影', ch: '窓の影', bgm: 'chase',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L19', 'L20', 'L21', 'L22']);
    if (b === 'L19') {
      ruinIn(c, t, { beam: 100 }); const lx = lerp(320, 250, sg(t, at(S, 'L19', 1), at(S, 'L19', 4))); glow(c, lx, 96, 26, 22, '#f8c868', 0.35);
      if (after(S, t, 'L19', 4)) { actor(c, ORE, lerp(110, 20, sg(t, at(S, 'L19', 4), S.dur)), 152, t, 'run', { flip: true }); actor(c, KENJI, lerp(140, 50, sg(t, at(S, 'L19', 4), S.dur)), 152, t, 'run', { flip: true }); }
      else { actor(c, ORE, 110, 152, t, 'fear'); actor(c, KENJI, 140, 152, t, 'fear'); }
      if (after(S, t, 'L19', 1) && !after(S, t, 'L19', 4)) cap(c, '家の奥から、足音', 46, '#f8c8c8');
      return { z: 1.03, fx: 160, fy: 100 };
    }
    if (b === 'L20') { village(c, t, { lit: Math.floor(sg(t, at(S, 'L20', 2), at(S, 'L20', 4)) * 8), faces: after(S, t, 'L20', 4) }); if (after(S, t, 'L20', 4)) cap(c, '窓のひとつひとつに、人の影', 46, '#f8c8c8'); return { z: 1.02 + 0.05 * sg(t, at(S, 'L20', 0), S.dur), fx: 160, fy: 96 }; }
    if (b === 'L21') { carInside(c, t, { lights: true }); return { z: 1.03, fx: 160, fy: 90 }; }
    carInside(c, t, { hands: Math.floor(sg(t, at(S, 'L22', 0), at(S, 'L22', 1) + 0.8) * 9), inside: true });
    if (after(S, t, 'L22', 2)) cap(c, '車の、内側から', 46, '#f8c8c8');
    return { z: 1, fx: 160, fy: 96 };
  }
};

/* ---- UH: morning — the prints are gone; Kenji keeps talking of the calendar; at noon we go back — no torii, only cedars ---- */
const UH = {
  name: '朝と昼', ch: '消えた鳥居', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L23', 'L23b', 'L24', 'L25']);
    if (b === 'L23') { if (!after(S, t, 'L23', 2)) { carDrive(c, t, { lights: true }); return { z: 1.04, fx: 160, fy: 110 }; } dawnCar(c, t); cap(c, '手のあとは、消えていた', 46); return { z: 1.04, fx: 170, fy: 120 }; }
    if (b === 'L23b') { flat(c, t, {}); actor(c, KENJI, 70, 152, t, 'think'); actor(c, ORE, 104, 152, t, 'idle', { flip: true }); cap(c, '6人目って、誰のこと', 46, '#f8c8c8'); return { z: 1.05, fx: 168, fy: 110 }; }
    if (b === 'L24') { noonRoad(c, t, 0); car(c, lerp(-30, 120, sg(t, at(S, 'L24', 0), S.dur)), 146, t, { v: 1 }); cap(c, 'その日の昼、もう一度', 46); return { z: 1.03, fx: 160, fy: 110 }; }
    noonRoad(c, t, sg(t, at(S, 'L25', 0), at(S, 'L25', 1))); actor(c, KENJI, 110, 152, t, 'look'); actor(c, ORE, 80, 152, t, 'idle');
    cap(c, '鳥居は、どこにもなかった', 46);
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* ---- UI: the photo — five white faces; Kenji sends it to me; mine deletes, his comes back; Kenji stops talking; "mine is gone, so I'm fine" ---- */
const UI = {
  name: '写真', ch: '写真の顔', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L26', 'L27', 'L28', 'L29', 'L30', 'L30b', 'L31']);
    if (b === 'L26') { carInside(c, t, {}); photoBig(c, t, { bg: 'rgba(0,0,0,0)' }); return { z: 1.03, fx: 160, fy: 80 }; }
    if (b === 'L27') { const z = 1 + 0.8 * sg(t, at(S, 'L27', 1), at(S, 'L27', 2) + 0.6); photoBig(c, t, { faces: after(S, t, 'L27', 1) ? 5 : 0, zoom: z }); if (after(S, t, 'L27', 3)) cap(c, '白い顔が、5つ', 46, '#f8c8c8'); return { z: 1.03, fx: 160, fy: 90 }; }
    if (b === 'L28') { KC(c, t, { fear: true }); return { z: 1 }; }
    if (b === 'L29') { photoBig(c, t, { faces: after(S, t, 'L29', 3) ? 0 : 5 }); if (after(S, t, 'L29', 3)) { R(c, 100, 16, 120, 128, '#1c1c24'); TX(c, '削除しました', 112, 70, '#e8e8e8', 16, null); } cap(c, '俺の写真', 46); return { z: 1.03, fx: 160, fy: 80 }; }
    if (b === 'L30') { photoBig(c, t, { faces: 5 }); cap(c, 'ケンジの写真は、戻ってくる', 46, '#f8c8c8'); return { z: 1.03, fx: 160, fy: 80 }; }
    if (b === 'L30b') { office(c, t); actor(c, KENJI, 250, 152, t, 'sad'); actor(c, ORE, 90, 152, t, 'look'); return { z: 1.03, fx: 200, fy: 110 }; }
    oreRoom(c, t, {}); actor(c, ORE, 96, 150, t, 'nod');
    cap(c, '俺は、大丈夫だ', 46);
    return { z: 1.03, fx: 150, fy: 100 };
  }
};

/* ---- UJ: last month's 13th — the call: "someone outside the window" — a crash, the line goes dead ---- */
const UJ = {
  name: '先月の13日', ch: '先月の13日', bgm: 'pulse',
  init(S) { S.dur = lastSe(S) + 1.6; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34']);
    if (b === 'L32') { oreRoom(c, t, { phone: 2 }); actor(c, ORE, 100, 150, t, 'surprise', { t0: at(S, 'L32', 1) }); cap(c, '先月の13日、夜', 46); return { z: 1.03, fx: 190, fy: 100 }; }
    if (b === 'L33') { KC(c, t, { fear: true, bg: ['#0c0c1c', '#2c2c4c'] }); return { z: 1 }; }
    oreRoom(c, t, { phone: 1 }); actor(c, ORE, 100, 150, t, 'flinch', { t0: at(S, 'L34', 1) });
    if (after(S, t, 'L34', 2)) cap(c, '電話は、そこで切れた', 46, '#f8c8c8');
    const k = at(S, 'L34', 1); if (t > k && t < k + 0.4) { c.save(); c.globalAlpha = 0.5 * (1 - (t - k) / 0.4); R(c, 0, 0, W, H, '#ffffff'); c.restore(); }
    return { z: 1.03 + 0.03 * Math.sin(t * 40) * (t > k && t < k + 0.5 ? 1 : 0), fx: 160, fy: 100 };
  }
};

/* ---- UK: Kenji's flat — nobody; shoes, wallet, keys; the prints on the inside of the window (only I see them); the calendar circled on 14 ---- */
const UK = {
  name: '空の部屋', ch: 'ケンジの部屋', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L35', 'L35b', 'L36', 'L37']);
    if (b === 'L35') { flat(c, t, { day: true, phone: 1 }); actor(c, POLICE, 76, 152, t, 'look'); actor(c, OOYA, 44, 152, t, 'idle'); actor(c, ORE, 104, 152, t, 'look', { flip: true }); if (after(S, t, 'L35', 2)) cap(c, '部屋には、誰もいなかった', 46); return { z: 1.03, fx: 140, fy: 100 }; }
    if (b === 'L35b') { flat(c, t, { day: true, phone: 1 }); const q = after(S, t, 'L35b', 4) ? 2 : after(S, t, 'L35b', 2) ? 1 : 0; cap(c, ['きちんと片づいた部屋', '玄関に、ケンジのスニーカー', '財布も、鍵も、机の上'][q], 46); return [{ z: 1.03, fx: 160, fy: 100 }, { z: 1.08, fx: 100, fy: 100 }, { z: 1.08, fx: 160, fy: 100 }][q]; }
    if (b === 'L36') { flat(c, t, { day: true, phone: 1, hands: Math.floor(sg(t, at(S, 'L36', 1), at(S, 'L36', 2) + 0.6) * 8) }); actor(c, POLICE, 66, 152, t, 'idle'); actor(c, ORE, 100, 152, t, 'surprise', { t0: at(S, 'L36', 1) }); if (after(S, t, 'L36', 3)) cap(c, '部屋の、内側に', 46, '#f8c8c8'); if (after(S, t, 'L36', 5)) plate(c, 40, 68, '見えていたのは、俺だけ', '#f8e8b0'); return { z: 1.03 + 0.06 * sg(t, at(S, 'L36', 1), S.dur), fx: 220, fy: 80 }; }
    flat(c, t, { day: true, phone: 1, hands: 8, mark: true });
    return { z: 1.5 + 0.3 * sg(t, at(S, 'L37', 0), S.dur), fx: 106, fy: 64 };
  }
};

/* ---- UL: the phone lights by itself — the lock screen: five faces and, in front, Kenji (the pause before this truth is in the plan) ---- */
const UL = {
  name: '6人目', ch: '6人目', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.4; },
  draw(c, t, S) {
    const b = beat(S, t, ['L38', 'L39', 'L40', 'L40b']);
    if (b === 'L38') { flat(c, t, { day: true, phone: after(S, t, 'L38', 2) ? 2 : 1, hands: 8 }); actor(c, POLICE, 80, 152, t, 'idle'); return { z: 1.06 + 0.14 * sg(t, at(S, 'L38', 1), at(S, 'L39', 0)), fx: 178, fy: 108 }; }
    if (b === 'L39') { photoBig(c, t, { faces: 5, kenji: after(S, t, 'L39', 1) }); if (after(S, t, 'L39', 3)) cap(c, '赤いパーカーと、眼鏡', 46, '#f8c8c8'); return { z: 1.03 + 0.06 * sg(t, at(S, 'L39', 1), S.dur), fx: 160, fy: 100 }; }
    if (b === 'L40') { photoBig(c, t, { faces: 5, kenji: true }); PLATE6(c, 40, 46); return { z: 1.1, fx: 160, fy: 100 }; }
    flat(c, t, { day: true, phone: 1, hands: 8 }); actor(c, POLICE, 90, 152, t, 'idle');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* ---- UM: this morning — a photo from Kenji's phone, which the police hold; beside Kenji an outline begins; the blue jacket; "tomorrow is the 14th" ---- */
const UM = {
  name: '明日', ch: '明日は14日', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 6.0; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L41b', 'L42', 'L43', 'L44']);
    if (b === 'L41') { oreRoom(c, t, { phone: 2 }); actor(c, ORE, 100, 150, t, 'surprise', { t0: at(S, 'L41', 1) }); if (after(S, t, 'L41', 2)) cap(c, '送り主：ケンジのスマホ', 46, '#f8c8c8'); return { z: 1.03, fx: 190, fy: 100 }; }
    if (b === 'L41b') { oreRoom(c, t, { phone: 1 }); actor(c, ORE, 100, 150, t, 'call'); cap(c, '署の保管庫に、入ったまま', 46); return { z: 1.03, fx: 190, fy: 100 }; }
    if (b === 'L42') { photoBig(c, t, { faces: 5, kenji: true, ghost: sg(t, at(S, 'L42', 3), at(S, 'L42', 4) + 1) * 0.6 }); if (after(S, t, 'L42', 3)) cap(c, 'もうひとつ、輪郭が', 46, '#f8c8c8'); return { z: 1.03 + 0.08 * sg(t, at(S, 'L42', 0), S.dur), fx: 172, fy: 104 }; }
    if (b === 'L43') { photoBig(c, t, { faces: 5, kenji: true, ghost: 0.6 + 0.4 * sg(t, at(S, 'L43', 0), at(S, 'L43', 2)) }); return { z: 1.12, fx: 184, fy: 110 }; }
    oreRoom(c, t, { mark: true }); actor(c, ORE, 96, 150, t, 'fear');
    if (after(S, t, 'L44', 0)) cap(c, '明日は、14日', 46, '#f8c8c8');
    // 連絡130: after the blackout, the note (also in the description)
    const se = lastSe(S), k = sg(t, se + 0.8, se + 1.6); if (k > 0) { dim(c, k, '#000000'); if (t > se + 1.8) { plate(c, 40, 68, '語り継がれてきた噂をもとにした', '#c8c8d0'); plate(c, 40, 92, '創作の語りです', '#c8c8d0'); } return { z: 1, fx: 160, fy: 120 }; }
    return { z: 1.04 + 0.1 * sg(t, at(S, 'L44', 0), S.dur), fx: 88, fy: 60 };
  }
};

/* ---- Short scenes: SS1 the hook (Kenji not found, the photo), SS2 back to the start (loops into SS1) ---- */
const SS1 = {
  name: 'ショート冒頭', ch: '杉沢村', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) {
    if (!after(S, t, 'S1', 2)) { oreRoom(c, t, { mark: true }); actor(c, ORE, 96, 150, t, 'think'); cap(c, 'ケンジは、まだ見つかっていない', 46, '#f8c8c8'); return { z: 1.06, fx: 140, fy: 100 }; }
    photoBig(c, t, { faces: 0 }); cap(c, '山道で撮った、1枚の写真', 46);
    return { z: 1.04, fx: 160, fy: 84 };
  }
};
const SS2 = {
  name: 'ショート結び', ch: '杉沢村', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 0.3; },
  draw(c, t, S) {
    if (!after(S, t, 'S2', 2)) { photoBig(c, t, { faces: 5, kenji: true, ghost: 0.7 }); cap(c, '顔は、増えていく', 46, '#f8c8c8'); return { z: 1.06, fx: 172, fy: 104 }; }
    oreRoom(c, t, { mark: true }); actor(c, ORE, 96, 150, t, 'think'); cap(c, '明日は、14日', 46, '#f8c8c8');
    return { z: 1.06, fx: 140, fy: 100 };
  }
};
