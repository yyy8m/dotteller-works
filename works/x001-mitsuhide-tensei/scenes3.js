/* ================= 歴史 特別回 光秀転生: movie cuts (engine/src/cine.js) — the climaxes only (Muse 連絡78) =================
   ① CX1 cut 3: over the temple wall at dawn, the bellflower banners rise (no words; 本能寺の襲撃, short)
   ② CX2 cut 15: Yamazaki — the two lines in the morning mist across the river, Hashiba banners outnumber the bellflowers
   CXS: the first second of the Short / TikTok — Mitsuhide's silhouette before the fire */
function flameWall(c, t, drift = 0) {
  R(c, 0, 0, W, H, '#120604'); VG(c, 0, 0, W, 170, ['#1c0804', '#6c2408', '#c8501c']);
  for (let i = 0; i < 9; i++) { const x = i * 40 - 20 + plx(drift, 0.3); PF(c, [x, 170, x + 20, 90 - (i % 3) * 14, x + 40, 170], '#2c0c04'); }
  for (let i = 0; i < 30; i++) flame(c, (i * 23 + plx(drift, 0.6)) % 340 - 10, 160 - hash(i) * 40, 1.8 + hash(i * 3) * 2, t, i);
  ditherLight(c, 160, 110, 160, 70, '#fff0a0', 0.55); embers(c, t, 70, 5, [0, 10, W, 170], ['#fff0a0', '#f8a030', '#c83c1c']); smoke(c, 70, 50, t, 2); smoke(c, 250, 50, t, 5);
  R(c, 0, 168, W, 80, '#0c0402');
}
const CX1 = {
  name: 'ムービー：桔梗の旗', ch: '', bgm: null, hud: 'shi', cine: { sub: '1582年6月2日　本能寺' },
  init(S) { S.dur = 5.6; },
  draw(c, t, S) {
    const u = t / S.dur;
    VG(c, 0, 0, W, 150, ['#10162a', '#4c3c58', '#d88c6c']); ditherLight(c, 160, 146, 190, 46, '#ffc890', 0.6);
    for (let i = 0; i < 11; i++) { const t0 = 0.3 + (i * 7 % 11) * 0.26, k = eOut(sg(t, t0, t0 + 0.7)), x = 12 + i * 29 + (i % 2) * 6, y = 138 - k * (54 + (i % 3) * 9);
      L(c, x - 7, y + 6, x - 7, 140, '#08080e'); PF(c, [x - 8, y + 6, x - 7, y - 2, x - 6, y + 6], '#c8c8d4');
      L(c, x, y, x, 140, '#08080e', 2); PF(c, [x + 1, y + 2, x + 14, y + 2, x + 14, y + 36, x + 1, y + 36], '#0e1426'); bellflower(c, x + 7.5, y + 14, 3.6, '#ece8e0'); }
    PF(c, [-4, 132, 4, 124, 316, 124, 324, 132], '#14121c'); for (let i = 0; i < 40; i++) R(c, i * 8 + 1, 126, 5, 2, '#2c2838');
    R(c, 0, 132, W, 44, '#3c3438'); R(c, 0, 132, W, 2, '#5c5058'); for (let i = 0; i < 8; i++) R(c, i * 42 + 10, 136, 2, 36, '#2c262c'); R(c, 0, 176, W, 70, '#0a080c');
    return cineCam('rise', u, { z: 1.12, fx: 160, fy: 112, y0: 18, y1: -8 });
  }
};
// Yamazaki at dawn: mist on the river between; Akechi (left, few bellflower banners) and Hashiba (right, many gold banners); the camera pushes toward the gap
const CX2 = {
  name: 'ムービー：山崎の布陣', ch: '', bgm: null, opt: 5, cine: { sub: '山崎　両軍の布陣' },
  init(S) { S.dur = 6.4; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(-20, 20, u);
    VG(c, 0, 0, W, 130, ['#3c4454', '#7c8490', '#c8c0b0']); ditherLight(c, 230, 110, 140, 30, '#f8d8a8', 0.4);
    PF(c, [-30 + plx(d, 0.1), 112, 40 + plx(d, 0.1), 66, 90 + plx(d, 0.1), 98, 160 + plx(d, 0.1), 104, 350, 108, 350, 130, -30, 130], '#3c4c48'); // Tennōzan on the left
    R(c, 0, 126, W, 64, '#4c5040'); R(c, 0, 146, W, 8, '#6c84a0'); for (let i = 0; i < 10; i++) R(c, ((i * 41 + t * 6) % 360) - 20, 148 + (i % 2) * 3, 20, 1, '#a8c0d8'); // the river
    for (let i = 0; i < 6; i++) { const x = 18 + i * 22 + plx(d, 0.6), y = 140 + (i % 2) * 4; robeSil(c, i % 2 ? SAMU : ASHI, x, y, { s: 0.8, arm: 'staff', rim: '#9cb4e0', dark: '#0c1018' }); if (i % 2 === 0) { L(c, x + 4, y - 66, x + 4, y - 26, '#0c0c10', 2); PF(c, [x + 5, y - 64, x + 17, y - 64, x + 17, y - 38, x + 5, y - 38], '#24345c'); bellflower(c, x + 11, y - 54, 3.4, '#ece8e0'); } }
    for (let i = 0; i < 12; i++) { const x = 176 + i * 13 + plx(d, 0.6), y = 138 + (i % 3) * 3; robeSil(c, HASHI, x, y, { s: 0.74, arm: 'staff', rim: '#f8d890', dark: '#14100a', side: 1 }); if (i % 2 === 0) { L(c, x - 2, y - 66, x - 2, y - 26, '#0c0c08', 2); PF(c, [x - 3, y - 64, x - 15, y - 64, x - 15, y - 38, x - 3, y - 38], '#a8842c'); kiri(c, x - 9, y - 50, 4, '#f4ecd8'); } }
    c.save(); c.globalAlpha = 0.28 + 0.06 * Math.sin(t); for (let i = 0; i < 5; i++) R(c, 0, 118 + i * 8, W, 4, '#e8e8ec'); c.restore();
    return cineCam('push', u, { z0: 1.04, dz: 0.12, fx: 160, fy: 112 });
  }
};
const CXS = { name: 'ムービー：炎の前', ch: '', bgm: null, cine: { black: 0 }, init(S) { S.dur = 1.4; }, draw(c, t, S) { flameWall(c, t, 0); robeSil(c, MITSU_A, 160, 214, { s: 2.4, rim: '#ffd070', dark: '#070304' }); return cineCam('push', t / S.dur, { z0: 1.06, dz: 0.06, fx: 160, fy: 104 }); } };
