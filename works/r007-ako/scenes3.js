/* ================= 歴史 #007 赤穂事件: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the night of the raid: the long wall of the Kira residence, figures with a ladder slip along it (no words)
   ② CB the night of 3月14日: the fast palanquin runs west on the dark road with a lantern (no words)
   ③ CC 元禄15年7月 (midpoint): an empty room in Yamashina, a letter on the mat, summer light (no words)
   CS: the first second of the Short (the same picture as ①) */
const CA = {
  name: 'ムービー：本所の夜', ch: '', bgm: null, cine: { black: 0, sub: '元禄15年12月14日　本所' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) {
    const u = t / S.dur; kiraGate(c, t, { lamp: true, ladder: u > 0.55 });
    const k = eOut(sg(u, 0.05, 0.8)); for (let i = 0; i < 5; i++) robe(c, RONIN, lerp(-120, 60, k) + i * 22, 168 + (i % 2) * 4, { s: 1.1, f: k < 1 ? Math.floor(t * 5 + i) % 4 : -1, arm: i === 1 ? 'staff' : null });
    return cineCam('push', u, { z0: 1.04, dz: 0.10, fx: 120, fy: 130 });
  }
};
const CS = { name: 'ムービー：本所の夜', ch: '', bgm: null, cine: { black: 0, sub: '1702年　江戸・本所' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 3.6, { dur: S.dur + 5.6 }) };
const CB = {
  name: 'ムービー：早駕籠', ch: '', bgm: null, cine: { sub: '3月14日の夜　江戸から赤穂へ' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur; nightRoad(c, t, t * 70); hayakago(c, t, lerp(250, 130, eOut(u)), 176, 1.2, { lamp: true });
    return cineCam('push', u, { z0: 1.05, dz: 0.08, fx: 170, fy: 140 });
  }
};
const CC = {
  name: 'ムービー：山科の夏', ch: '', bgm: null, cine: { sub: '元禄15年7月　京都・山科' },
  init(S) { S.dur = 6.4; },
  draw(c, t, S) {
    const u = t / S.dur; hall(c, t, { day: true, lamp: false }); scroll(c, 160, 52, ['浅野大学'], { h: 80 });
    ditherLight(c, 250, 30, 140, 90, '#fff0c8', 0.45 * u); for (let i = 0; i < 6; i++) { const y = ((t * 6 + i * 20) % 100) + 30; c.save(); c.globalAlpha = 0.3; P(c, 40 + i * 44 + Math.sin(t + i) * 6, y, '#fff8e0'); c.restore(); }
    return cineCam('rise', u, { z: 1.08, fx: 160, fy: 120, y0: 8, y1: -6 });
  }
};
