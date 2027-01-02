/* ================= 歴史 #008 池田屋事件: movie cuts (engine/src/cine.js) =================
   ① CA 0:00 the night street: lanterns along the river, the inn's upper floor lit, figures pass by the bridge (no words)
   ② CC (midpoint) the empty room in the Tsushima residence at night, a single lamp (no words)
   CS: the first second of the Short (the same picture as ①) */
const CA = {
  name: 'ムービー：三条の夜', ch: '', bgm: null, cine: { black: 0, sub: '元治元年6月5日　京都・三条' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) { const u = t / S.dur; ikedaya(c, t, { lit: true, shadows: u > 0.5 }); const k = eOut(sg(u, 0.1, 0.9)); shinsenLine(c, t, lerp(-110, 30, k), 166, 4, { walk: k < 1, lead: true }); return cineCam('push', u, { z0: 1.04, dz: 0.10, fx: 166, fy: 90 }); }
};
const CS = { name: 'ムービー：三条の夜', ch: '', bgm: null, cine: { black: 0, sub: '1864年　京都・池田屋' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 3.6, { dur: S.dur + 5.6 }) };
const CC = {
  name: 'ムービー：対馬藩邸', ch: '', bgm: null, cine: { sub: '同じ夜　対馬藩邸' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) { const u = t / S.dur; hall(c, t, {}); ditherLight(c, 288, 88, 80, 60, '#f8d888', 0.3 + 0.1 * Math.sin(t * 5)); return cineCam('rise', u, { z: 1.08, fx: 160, fy: 120, y0: 8, y1: -6 }); }
};
