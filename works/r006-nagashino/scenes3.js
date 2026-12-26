/* ================= 歴史 #006 長篠の戦い: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the decisive moment shown first: Takeda riders charge toward the fence, gun smoke rolls (no words)
   ② CB the night of the 14th: Torii Sune'emon slips into the dark river below the castle (no words)
   ③ CC dawn of the 21st (midpoint): the empty fence line on Shitaragahara, banners behind it (no words)
   CS: the first second of the Short (the same picture as ①) */
function flats(c, t, d = 0, o = {}) {
  VG(c, 0, 0, W, 140, o.sky || ['#9caab4', '#c4cccc', '#dcdcd0']);
  PF(c, [-40 + plx(d, 0.05), 112, 40 + plx(d, 0.05), 74, 120 + plx(d, 0.05), 96, 210 + plx(d, 0.05), 66, 300 + plx(d, 0.05), 90, 380 + plx(d, 0.05), 80, 380, 120, -40, 120], o.far || '#7c8894');
  R(c, 0, 118, W, 6, o.river || '#a8bcc8'); R(c, 0, 124, W, 116, o.ground || '#56643c');
  for (let i = 0; i < 16; i++) { const x = ((i * 29 + plx(d, 0.8)) % 380 + 380) % 380 - 30; L(c, x, 240, x + 2, 206 - (i % 4) * 8, o.grass || '#3c4c28', 2); }
}
const CA = {
  name: 'ムービー：設楽原', ch: '', bgm: null, cine: { black: 0, sub: '天正3年5月21日　設楽原' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(16, -16, u); flats(c, t, d, { sky: ['#a8b4bc', '#d0d4cc', '#e8e0cc'] });
    for (let i = 0; i < 18; i++) { const x = 20 + i * 6 + plx(d, 0.5); L(c, x, 150, x, 112, '#4c3420', 2); } L(c, 14 + plx(d, 0.5), 122, 130 + plx(d, 0.5), 122, '#5c4428', 2);
    const k = eOut(sg(u, 0.05, 0.85)); for (let i = 0; i < 3; i++) rider(c, ASHI_T, lerp(380 + i * 40, 190 + i * 40, k), 206 + (i % 2) * 10, t * 1.6 + i, { s: 1.4, flip: true, horse: i % 2 ? '#5c3c24' : '#7c5c3c' });
    for (let i = 0; i < 3; i++) { const x = lerp(400, 230, k) + i * 46; L(c, x, 236, x, 120, '#1c0c0a', 2); PF(c, [x + 1, 122, x + 20 + Math.sin(t * 2 + i) * 2, 124, x + 18, 176, x + 1, 176], TKD); }
    const sm = sg(u, 0.45, 0.9); if (sm > 0) { c.save(); for (let i = 0; i < 14; i++) { const v = (t * 0.2 + i / 14) % 1; c.globalAlpha = 0.7 * sm * (1 - v); E(c, 30 + i * 7 + plx(d, 0.5) - v * 20, 118 - v * 50, 12 + v * 24, 8 + v * 12, '#ecece4'); } c.restore(); }
    return cineCam('push', u, { z0: 1.04, dz: 0.10, fx: 180, fy: 130 });
  }
};
const CS = { name: 'ムービー：設楽原', ch: '', bgm: null, cine: { black: 0, sub: '1575年　設楽原' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 3.6, { dur: S.dur + 5.6 }) };
const CB = {
  name: 'ムービー：夜の川', ch: '', bgm: null, cine: { sub: '5月14日の夜　長篠城' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur; nagaCastle(c, t, { night: true, siege: true });
    for (let i = 0; i < 6; i++) { const fx = 20 + i * 52, fl = 0.6 + 0.4 * Math.sin(t * 7 + i * 2); glow(c, fx, 132, 10, 6, '#f8a040', 0.3 * fl); R(c, fx - 1, 130, 2, 3, '#f8a040'); }
    const k = sg(u, 0.1, 0.9), x = lerp(220, 90, k); E(c, x, 160, 6, 3, '#0c1018'); for (let i = 0; i < 3; i++) { const r = ((t * 1.2 + i / 3) % 1) * 14; c.save(); c.globalAlpha = 0.5 * (1 - r / 14); c.strokeStyle = '#8cb4cc'; c.beginPath(); c.ellipse(x, 160, r + 4, (r + 4) * 0.35, 0, 0, Math.PI * 2); c.stroke(); c.restore(); }
    return cineCam('push', u, { z0: 1.05, dz: 0.08, fx: 150, fy: 140 });
  }
};
const CC = {
  name: 'ムービー：決戦の朝', ch: '', bgm: null, cine: { sub: '5月21日の朝　設楽原' },
  init(S) { S.dur = 6.4; },
  draw(c, t, S) {
    const u = t / S.dur; fenceView(c, t, { guns: true, sky: ['#c8ccc8', '#e4e0d0', '#f0e8d0'] });
    ditherLight(c, 250, 30, 140, 60, '#fff0c8', 0.5 * u);
    const f = 1 - 0.7 * eOut(u); c.save(); c.globalAlpha = f * 0.7; R(c, 0, 0, W, H, '#e4e4dc'); c.restore(); fog(c, t, f, 40, 220);
    return cineCam('rise', u, { z: 1.08, fx: 140, fy: 120, y0: 8, y1: -6 });
  }
};
