/* ================= 歴史 #002 関ヶ原の戦い: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the decisive moment shown first: Kobayakawa's yellow banners pouring down Matsuoyama through the mist (no words)
   ② CB the morning of the battle: banners standing in the fog and rain, nobody can see the other side (no words)
   ③ CC the turning point: Hideaki on Matsuoyama, backlit, looking down at the field (no words)
   ④ CD the climax: the charge down the slope, low and close (no words)
   CS: the first second of the Short / TikTok (the same picture as ①, no words) */

// the slope of Matsuoyama: sky, the far field in haze, the near slope falling to the left
function slope(c, t, d = 0, o = {}) {
  VG(c, 0, 0, W, 140, o.sky || ['#3c4450', '#8c8c8c', '#c8c0a8']); ditherLight(c, 250, 60, 120, 40, o.sun || '#fff0c8', 0.45);
  PF(c, [-40 + plx(d, 0.1), 120, 60 + plx(d, 0.1), 100, 160 + plx(d, 0.1), 108, 260 + plx(d, 0.1), 94, 380 + plx(d, 0.1), 104, 380, 140, -40, 140], '#5c6458'); // the far hills
  R(c, 0, 120, W, 40, '#7c8064');
  PF(c, [-20, 240, -20, 150, 120 + plx(d, 0.5), 96, 360, 60, 360, 240], o.ground || '#2c3424'); // the near slope
  for (let i = 0; i < 14; i++) { const x = ((i * 31 + plx(d, 0.6)) % 380 + 380) % 380 - 30, y = 200 - x * 0.35 + (i % 3) * 8; PF(c, [x - 6, y, x, y - 22 - (i % 3) * 6, x + 6, y], '#1c2418'); }
}
const CA = {
  name: 'ムービー：松尾山', ch: '', bgm: null, cine: { black: 0, sub: '慶長5年9月15日　関ヶ原' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(20, -20, u); slope(c, t, d);
    for (let i = 0; i < 12; i++) { const k = fr(t * 0.22 + i / 12), x = lerp(330, -10, k) + (i % 3) * 8 + plx(d, 0.7), y = lerp(70, 196, k) + (i % 2) * 4, s = lerp(0.7, 1.5, k);
      robeSil(c, i % 4 === 0 ? HIDE_A : ASHI_K, x, y, { s, arm: 'staff', f: Math.floor(t * 6 + i) % 4, rim: '#f8e0a0', dark: '#0c0c08', flip: true });
      if (i % 2 === 0) { const bx = x + 4 * s, by = y - 70 * s; L(c, bx, by, bx, by + 44 * s, '#0c0c08'); PF(c, [bx + 1, by + 2, bx + 12 * s, by + 2, bx + 12 * s, by + 30 * s, bx + 1, by + 30 * s], KOBA); R(c, bx + 4 * s, by + 8 * s, 4 * s, 4 * s, '#f4f0e8'); } }
    fog(c, t, 0.45, 60, 180);
    return cineCam('push', u, { z0: 1.04, dz: 0.12, fx: 150, fy: 120 });
  }
};
const CS = { name: 'ムービー：関ヶ原', ch: '', bgm: null, cine: { black: 0, sub: '1600年　関ヶ原' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 2.5, { dur: S.dur + 5 }) };

// the morning: banners of both sides stand in the fog and rain, nothing beyond them; a slow pan
const CB = {
  name: 'ムービー：霧の朝', ch: '', bgm: null, cine: { sub: '9月15日　朝　関ヶ原は霧の中' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(30, -30, u * u * (3 - 2 * u));
    VG(c, 0, 0, W, 150, ['#6c7480', '#9ca4ac', '#b8bcbc']); R(c, 0, 150, W, 90, '#4c5448');
    for (let i = 0; i < 16; i++) { const x = ((i * 27 + plx(d, 0.3)) % 360 + 360) % 360 - 20, far = i % 2, y = far ? 140 : 168; c.save(); c.globalAlpha = far ? 0.45 : 0.8; hata(c, x, y - 50, t, i, i < 8 ? WEST : EAST, far ? 0.8 : 1.1); robeSil(c, i < 8 ? ASHI_W : ASHI_E, x + 6, y + 30, { s: far ? 0.7 : 1, arm: 'staff', rim: '#c8ccd0', dark: '#1c2024' }); c.restore(); }
    fog(c, t, 1, 60, 200); rainF(c, t, 70);
    for (let i = 0; i < 12; i++) { const x = ((i * 31 + plx(d, 1) * 1.6) % 380 + 380) % 380 - 30; L(c, x, 240, x + 2, 196 - (i % 4) * 8, '#1c2018', 2); } // grass in front
    return { z: 1.06, fx: 160, fy: 120 };
  }
};
// Hideaki on the hill, backlit against the bright sky, his banners behind him; the field far below in haze
const CC = {
  name: 'ムービー：松尾山の秀秋', ch: '', bgm: null, cine: { sub: '松尾山の、小早川秀秋' },
  init(S) { S.dur = 5.8; },
  draw(c, t, S) {
    const u = t / S.dur;
    VG(c, 0, 0, W, 180, ['#5c6c80', '#c8c0a8', '#f8e8c0']); ditherLight(c, 190, 90, 150, 70, '#fff8d8', 0.7);
    PF(c, [0, 160, 80, 140, 200, 150, 320, 136, 320, 180, 0, 180], '#8c8c7c'); fog(c, t, 0.4, 130, 180);
    PF(c, [-10, 240, 40, 176, 180, 168, 330, 188, 330, 240], '#141810');
    for (let i = 0; i < 5; i++) { const x = 40 + i * 58; L(c, x, 100, x, 180, '#0c0c08', 2); PF(c, [x + 1, 102, x + 15 + Math.sin(t * 3 + i) * 2, 102, x + 14, 138, x + 1, 138], '#3c3418'); }
    robeSil(c, HIDE_A, 170, 214, { s: 2.6, rim: '#fff0b0', dark: '#0a0a06' });
    return cineCam('rise', u, { z: 1.1, fx: 170, fy: 120, y0: 14, y1: -6 });
  }
};
// the charge: low to the ground, soldiers running past right to left through dust, banners streaming
const CD = {
  name: 'ムービー：山を駆け下りる', ch: '', bgm: null, cine: { sub: '山を、駆け下りる' },
  init(S) { S.dur = 6.4; },
  draw(c, t, S) {
    const u = t / S.dur; slope(c, t, lerp(10, -30, u), { sky: ['#6c6c6c', '#a8a090', '#d8c8a0'] });
    for (let i = 0; i < 10; i++) { const k = fr(t * 0.32 + i / 10), x = lerp(360, -60, k), y = 214 - (i % 3) * 14, s = 1.4 + (i % 3) * 0.3;
      robeSil(c, ASHI_K, x, y, { s, arm: 'staff', f: Math.floor(t * 9 + i) % 4, rim: '#f8d890', dark: '#0c0a06', flip: true });
      L(c, x - 10 * s, y - 70 * s, x + 2, y - 30 * s, '#0c0a06', 2); PF(c, [x - 12 * s, y - 72 * s, x - 10 * s, y - 80 * s, x - 7 * s, y - 72 * s], '#e8e0c8');
      for (let j = 0; j < 3; j++) { c.save(); c.globalAlpha = 0.3; E(c, x + 10 + j * 8, y + 2 - j * 2, 6 + j * 2, 3, '#c8b890'); c.restore(); } }
    for (let i = 0; i < 4; i++) { const k = fr(t * 0.26 + i / 4 + 0.1), x = lerp(380, -40, k); L(c, x, 40, x, 220, '#0c0a06', 2); PF(c, [x + 1, 42, x + 22 + Math.sin(t * 8 + i) * 3, 44, x + 20, 100, x + 1, 100], KOBA); R(c, x + 8, 56, 7, 7, '#f4f0e8'); }
    return cineCam('push', u, { z0: 1.06, dz: 0.06, fx: 160, fy: 140 });
  }
};
