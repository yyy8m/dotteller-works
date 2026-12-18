/* ================= 歴史 #004 桜田門外の変: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the snow morning at the Sakurada gate: the procession passes in silhouette (no words)
   ② CB dawn of 3 March: snow piling on the eaves, the town turning white (no words)
   ③ CC the procession close and low: legs in rain capes, the palanquin poles, the snow (no words)
   ④ CD after: a dropped jingasa and a bagged sword half-buried in the snow (no words, no wounds)
   CS: the first second of the Short / TikTok (the same picture as ①, no words) */

const CA = {
  name: 'ムービー：雪の桜田門', ch: '', bgm: null, cine: { black: 0, sub: '安政7年3月3日　桜田門外' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur; gateView(c, t, { dawn: true }); dim(c, 0.35, '#1c2030');
    for (let i = 0; i < 9; i++) { const x = lerp(-120, 260, u) - i * 30; if (i === 4) { c.save(); c.globalAlpha = 0.95; kago(c, x, 168, 1.3, { snow: true }); c.restore(); continue; } robeSil(c, GUARD, x, 178, { s: 1.3, f: Math.floor(t * 4 + i) % 4, rim: '#c8d0e0', dark: '#1c1c28', arm: i === 1 ? 'staff' : null }); }
    snowF(c, t, 120); fog(c, t, 0.35, 60, 150);
    return cineCam('pan', u, { z: 1.15, fx: 160, fy: 120, x0: -20, x1: 20 });
  }
};
const CS = { name: 'ムービー：桜田門外', ch: '', bgm: null, cine: { black: 0, sub: '1860年　桜田門外' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 3.0, { dur: S.dur + 4.5 }) };

const CB = {
  name: 'ムービー：白い朝', ch: '', bgm: null, cine: { sub: '3月3日　明け方' },
  init(S) { S.dur = 5.6; },
  draw(c, t, S) {
    const u = t / S.dur; VG(c, 0, 0, W, H, ['#2c3448', '#5c6478', '#9ca4b4']);
    for (let i = 0; i < 6; i++) { const x = i * 64 - 20, y = 120 + (i % 2) * 10; PF(c, [x, y, x + 32, y - 26, x + 64, y], '#2c2c34'); PF(c, [x + 2, y - 1, x + 32, y - 25, x + 62, y - 1, x + 60, y - 4 + 0 * u, x + 32, y - 22, x + 4, y - 4], '#e8ecf4'); R(c, x + 6, y, 52, 40, '#3c3830'); R(c, x + 24, y + 12, 14, 28, '#1c1814'); }
    snowGround(c, 170); ditherLight(c, 260, 40, 90, 40, '#e8ecf8', 0.3 * u); snowF(c, t, 140);
    return cineCam('rise', u, { z: 1.2, fx: 160, fy: 120, y0: 20, y1: -10 });
  }
};

const CC = {
  name: 'ムービー：行列', ch: '', bgm: null, cine: { sub: '午前9時すぎ' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur; VG(c, 0, 0, W, H, ['#8c94a0', '#b8bec8', '#d8dce4']); snowGround(c, 186);
    for (let i = 0; i < 5; i++) { const x = ((i * 90 - t * 26) % 450 + 450) % 450 - 60; if (i === 2) { kago(c, x, 186, 3.0, { snow: true }); continue; } robeSil(c, GUARD, x, 250, { s: 3.2, f: Math.floor(t * 4 + i) % 4, rim: '#f4f6fa', dark: '#2c2c34', flip: true }); }
    snowF(c, t, 160);
    return cineCam('push', u, { z0: 1.04, dz: 0.06, fx: 160, fy: 150 });
  }
};

const CD = {
  name: 'ムービー：雪の上', ch: '', bgm: null, cine: { sub: '桜田門外' },
  init(S) { S.dur = 5.6; },
  draw(c, t, S) {
    const u = t / S.dur; VG(c, 0, 0, W, H, ['#5c6474', '#8c94a4', '#b8bec8']); snowGround(c, 120, { col: '#dce0e8' });
    for (let i = 0; i < 30; i++) E(c, hash(i * 3) * 320, 130 + hash(i * 7) * 100, 4, 2, '#b8c0cc');
    PF(c, [96, 176, 126, 156, 156, 176, 126, 170], '#2c2c30'); L(c, 96, 176, 156, 176, '#5c5c64'); R(c, 100, 176, 52, 3, '#e8ecf2'); // a jingasa in the snow
    swordBag(c, 220, 190, { s: 1.0, sheath: true }); R(c, 150, 196, 140, 6, '#dce0e8');
    snowF(c, t, 120);
    return cineCam('push', u, { z0: 1.1, dz: 0.1, fx: 170, fy: 170 });
  }
};
