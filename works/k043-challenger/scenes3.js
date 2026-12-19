/* ================= 記録 #043 チャレンジャー号: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA the frozen pad at dawn, icicles on the tower (no words)
   ② CB lift-off from low on the ground, steam rolling out (no words)
   ③ CC people on the causeway looking up at the white trail (no words; nobody hurt is shown)
   ④ CD seven stars over the sea at dusk (no words) */
const CA = {
  name: 'ムービー：凍った朝', ch: '', bgm: null, cine: { black: 0, sub: '1986年1月28日　朝　フロリダ' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) { const u = t / S.dur; padSite(c, t, { ice: 1, dawn: true }); ditherLight(c, 40, 120, 120, 50, '#f8c890', 0.35); for (let i = 0; i < 30; i++) { const y = fr(t * 0.05 + hash(i)) * 150; P(c, hash(i * 9) * W, y, DA('#ffffff', 0.5)); } return cineCam('rise', u, { z: 1.3, fx: 204, fy: 90, y0: 30, y1: -10 }); }
};
const CB = {
  name: 'ムービー：発射', ch: '', bgm: null, cine: { sub: '午前11時38分' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) { const u = t / S.dur, up = Math.max(0, t - 1.2) * 16; padSite(c, t, { fire: sg(t, 0.2, 1.0), steam: sg(t, 0.3, 2.5), lift: up, ice: 0.4 }); return cineCam('rise', u, { z: 1.4, fx: 170, fy: 110 - up * 0.85, y0: 10, y1: -20 }); }
};
const CC = {
  name: 'ムービー：見上げる人々', ch: '', bgm: null, cine: { sub: '見上げる人々' },
  init(S) { S.dur = 6.5; },
  draw(c, t, S) {
    const u = t / S.dur; breakup(c, t, 200, 50, 1, { sea: false }); R(c, 0, 150, W, H, '#1c2c1c'); R(c, 0, 146, W, 4, '#3c4c3c');
    for (let i = 0; i < 12; i++) { const st = [ENGR, MGR, TEACHER, ENGR2, MGR2, PRES][i % 6]; shadow(c, st, 10 + i * 28, 176 + (i % 3) * 4, { col: '#0c140c', k: 'cc' + (i % 6), flip: i % 2 === 1 }); }
    return cineCam('pan', u, { z: 1.15, fx: 170, fy: 110, x0: -24, x1: 24 });
  }
};
const CD = {
  name: 'ムービー：七つの星', ch: '', bgm: null, cine: { sub: '' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) { const u = t / S.dur; sky(c, t, { dusk: true, stars: true, hz: 140 }); for (let i = 0; i < 7; i++) { const k = sg(t, 0.8 + i * 0.4, 1.4 + i * 0.4); if (k <= 0) continue; c.save(); c.globalAlpha = k; glow(c, 70 + i * 30, 50 + Math.sin(i * 1.3) * 10, 8, 8, '#f8f0c8', 0.6); E(c, 70 + i * 30, 50 + Math.sin(i * 1.3) * 10, 1.5, 1.5, '#fffbe8'); c.restore(); } return cineCam('push', u, { z0: 1.05, dz: 0.12, fx: 160, fy: 80 }); }
};
