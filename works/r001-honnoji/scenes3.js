/* ================= 歴史 #001 本能寺の変: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the climax shown first: the burning hall, Nobunaga backlit — 「是非に、及ばず。」 slow
   ② CB the turning point: the Katsura before dawn, the column wading, fuses lit (no words)
   ③ CC the danger made certain: over the temple wall at dawn, the bellflower banners rise (no words)
   ④ CD the climax: Nobunaga walks into the fire; the doors slide shut (no words)
   CS: the first second of the Short / TikTok (the same picture as ①, no words) */

// the inner hall on fire, seen from low: glowing paper doors (far), pillars (near), flames along the floor
function fireHall(c, t, drift = 0) {
  R(c, 0, 0, W, H, '#120604');
  for (let i = 0; i < 8; i++) { const x = -30 + i * 50 + plx(drift, 0.1); R(c, x, 44, 46, 122, '#e8782c'); R(c, x + 22, 44, 2, 122, '#6c2408'); for (let j = 1; j < 4; j++) R(c, x, 44 + j * 30, 46, 1, '#8c340c'); }
  ditherLight(c, 160, 104, 150, 70, '#fff0a0', 0.75);
  R(c, 0, 32, W, 12, '#1c0804'); R(c, 0, 166, W, 80, '#1c0c06');
  for (let i = 0; i < 6; i++) R(c, i * 72 - 20 + plx(drift, 0.9), 32, 9, 134, '#0c0402');
  for (let i = 0; i < 26; i++) flame(c, (i * 29 + plx(drift, 0.6)) % 340 - 10, 172 - hash(i) * 10, 1.8 + hash(i * 3) * 1.6, t, i);
  embers(c, t, 70, 5, [0, 20, W, 170], ['#fff0a0', '#f8a030', '#c83c1c']);
  smoke(c, 60, 70, t, 2); smoke(c, 250, 70, t, 5);
}
const CA = {
  name: 'ムービー：炎の御殿', ch: '', bgm: null, cine: { black: 0 },
  init(S) { S.dur = lastSe(S) + 1.1; },
  draw(c, t, S) { const u = t / S.dur; fireHall(c, t, lerp(10, -10, u)); robeSil(c, NOBU, 160, 214, { s: 2.5, rim: '#ffd070', dark: '#070304' }); return cineCam('push', u, { z0: 1.04, dz: 0.12, fx: 160, fy: 104 }); }
};
const CS = { name: 'ムービー：炎', ch: '', bgm: null, cine: { black: 0, sub: '1582年　本能寺' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 2, { dur: S.dur + 4 }) };

// the Katsura before dawn, low over the water: far hills, mist, the column wading through, fuses glowing; reeds pass in front
const CB = {
  name: 'ムービー：桂川', ch: '', bgm: null, cine: { sub: '6月2日　未明　桂川' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(36, -36, u * u * (3 - 2 * u));
    VG(c, 0, 0, W, 132, ['#04070f', '#0c1428', '#262e4c']); ditherLight(c, 250, 120, 130, 26, '#5c6c9c', 0.5);
    PF(c, [-40 + plx(d, 0), 122, 40 + plx(d, 0), 96, 120 + plx(d, 0), 112, 200 + plx(d, 0), 90, 300 + plx(d, 0), 108, 380 + plx(d, 0), 98, 380, 132, -40, 132], '#0a1020');
    R(c, 0, 120, W, 70, '#0c1626'); c.save(); c.globalAlpha = 0.16; for (let i = 0; i < 3; i++) R(c, 0, 114 + i * 7, W, 3, '#8c9cbc'); c.restore();
    for (let i = 0; i < 9; i++) { const x = ((i * 44 + t * 9 + plx(d, 0.6)) % 400 + 400) % 400 - 40, y = 180 + (i % 2) * 3; robeSil(c, i % 3 === 1 ? SAMU : ASHI, x, y, { s: 1.05, arm: 'staff', f: Math.floor(t * 3 + i) % 4, rim: '#7c94cc', dark: '#05070c', side: 1 }); E(c, x + 10, y - 31, 1.3, 1.3, '#f86830'); glow(c, x + 10, y - 31, 8, 8, '#f86830', 0.45); if (i % 3 !== 2) { L(c, x - 4, y - 74, x - 4, y - 20, '#05070c'); L(c, x - 3, y - 74, x - 3, y - 30, '#7c94cc'); PF(c, [x - 6, y - 74, x - 4, y - 82, x - 2, y - 74], '#a8b8dc'); } if (i % 3 === 1) nobori(c, x + 2, y - 96, t, i); }
    R(c, 0, 166, W, 80, '#0a1424');
    for (let i = 0; i < 9; i++) { const x = ((i * 44 + t * 9 + plx(d, 0.6)) % 400 + 400) % 400 - 40; for (let k = 0; k < 3; k++) R(c, x + 6 + Math.sin(t * 3 + k + i) * 2, 170 + k * 5, 7 - k * 2, 1, '#f88838'); }
    for (let i = 0; i < 16; i++) R(c, ((i * 37 + t * 7 + plx(d, 0.6)) % 360 + 360) % 360 - 20, 168 + (i % 5) * 4, 20, 1, i % 3 ? '#2c4c7c' : '#8c4c2c');
    for (let i = 0; i < 18; i++) { const x = ((i * 23 + plx(d, 1) * 1.8) % 380 + 380) % 380 - 30; L(c, x, 240, x + 3, 176 - (i % 4) * 9, '#02040a', 2); }
    return { z: 1.05, fx: 160, fy: 120 };
  }
};
// over the temple wall at dawn: the bellflower banners and spear points rise against the sky, one after another
const CC = {
  name: 'ムービー：桔梗の旗', ch: '', bgm: null, cine: { sub: '夜明けの空に、桔梗の旗' },
  init(S) { S.dur = 5.8; },
  draw(c, t, S) {
    const u = t / S.dur;
    VG(c, 0, 0, W, 150, ['#10162a', '#4c3c58', '#d88c6c']); ditherLight(c, 160, 146, 190, 46, '#ffc890', 0.6);
    for (let i = 0; i < 11; i++) { const t0 = 0.3 + (i * 7 % 11) * 0.28, k = eOut(sg(t, t0, t0 + 0.7)), x = 12 + i * 29 + (i % 2) * 6, y = 138 - k * (54 + (i % 3) * 9);
      L(c, x - 7, y + 6, x - 7, 140, '#08080e'); PF(c, [x - 8, y + 6, x - 7, y - 2, x - 6, y + 6], '#c8c8d4');
      L(c, x, y, x, 140, '#08080e', 2); PF(c, [x + 1, y + 2, x + 14, y + 2, x + 14, y + 36, x + 1, y + 36], '#0e1426'); bellflower(c, x + 7.5, y + 14, 3.6, '#ece8e0'); }
    PF(c, [-4, 132, 4, 124, 316, 124, 324, 132], '#14121c'); for (let i = 0; i < 40; i++) R(c, i * 8 + 1, 126, 5, 2, '#2c2838'); // the tiled cap of the temple wall
    R(c, 0, 132, W, 44, '#3c3438'); R(c, 0, 132, W, 2, '#5c5058'); for (let i = 0; i < 8; i++) R(c, i * 42 + 10, 136, 2, 36, '#2c262c'); R(c, 0, 176, W, 70, '#0a080c'); // the earthen wall (lit faintly by the dawn)
    return cineCam('rise', u, { z: 1.12, fx: 160, fy: 112, y0: 18, y1: -8 });
  }
};
// the climax: Nobunaga walks away into the burning hall; the sliding doors close in front of us, fire behind the paper
const CD = {
  name: 'ムービー：炎の奥へ', ch: '', bgm: null, cine: { sub: '炎の、奥へ' },
  init(S) { S.dur = 6.6; },
  draw(c, t, S) {
    const u = t / S.dur, w = sg(t, 0.6, 4.0); fireHall(c, t, lerp(-6, 6, u));
    robeSil(c, NOBU, 160, lerp(214, 176, w), { s: lerp(2.3, 1.3, w), f: w < 1 ? Math.floor(t * 2.4) % 4 : undefined, rim: '#ffd070', dark: '#070304' });
    const k = eOut(sg(t, 4.1, 5.3)); if (k > 0) { const dw = Math.round(162 * k); for (const [x0, ww] of [[0, dw], [W - dw, dw]]) { R(c, x0, 30, ww, 140, '#d8b888'); for (let j = 1; j < 5; j++) R(c, x0, 30 + j * 28, ww, 1, '#8c6c48'); for (let j = 0; j < ww; j += 27) R(c, x0 + j, 30, 1, 140, '#8c6c48'); } c.save(); c.globalAlpha = 0.45 + 0.15 * Math.sin(t * 9); R(c, 0, 30, W, 140, '#f88830'); c.restore(); R(c, 0, 26, W, 6, '#1c0804'); R(c, 0, 168, W, 6, '#1c0804'); }
    if (t > 5.3) embers(c, t, 50, 9, [0, 20, W, 170], ['#fff0a0', '#f8a030']);
    return cineCam('push', u, { z0: 1.06, dz: 0.08, fx: 160, fy: 106 });
  }
};

/* ---- the YouTube Short (40-55 s, Muse 連絡44): the first fact said outright (Y1) … the second mystery sent to the main video (Y2) ---- */
const SY = { name: '本能寺の変', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { honnoji(c, t, { troops: true, fire: 0.5 + 0.4 * sg(t, 0, S.dur) }); if (after(S, t, 'Y1', 3)) stamp(c, t, at(S, 'Y1', 3) - 0.1, 160, 58, '本能寺の変', 112, '#c81818'); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 160, fy: 100 }; } };
const SY2 = { name: '謎', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 2.8; }, draw(c, t, S) {
  if (!after(S, t, 'Y2', 2)) { hall(c, t, { fire: 0.9 }); R(c, 112, 14, 96, 96, '#c8b898'); flashScreen(c, 0.15 * (1 + Math.sin(t * 9)), '#f86830'); embers(c, t, 40, 11, [0, 0, W, 160], ['#f8e070', '#f89830']); return { z: 1.04, fx: 160, fy: 90 }; }
  MC(c, t, { grim: true }); for (let i = 0; i < 6; i++) TX(c, '？', i % 2 ? 12 + hash(i * 7) * 20 : 288 + hash(i * 7) * 16, 150 - fr(t * 0.12 + hash(i)) * 100, '#a89870', 16, null); cap(c, '答えは、今も出ていない', 46, '#f8c8a8'); return { z: 1.02 + 0.04 * sg(t, at(S, 'Y2', 2), S.dur), fx: 160, fy: 96 }; } };
