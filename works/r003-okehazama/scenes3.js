/* ================= 歴史 #003 桶狭間の戦い: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the decisive moment shown first: Oda soldiers running through the rain under blue banners (no words)
   ② CB before dawn at Kiyosu: Nobunaga dancing 敦盛, a silhouette against the lamp-lit paper doors (no words)
   ③ CC 1 pm: the storm over Okehazama-yama, Imagawa banners in the rain and hail (no words)
   ④ CD the rain stops: the charge up the slope, low and close (no words)
   CS: the first second of the Short / TikTok (the same picture as ①, no words) */

// low wooded hills of the Owari–Mikawa border; d: drift for parallax; o.sky, o.ground
function hills(c, t, d = 0, o = {}) {
  VG(c, 0, 0, W, 150, o.sky || ['#2c343c', '#4c545c', '#6c7070']);
  PF(c, [-40 + plx(d, 0.1), 130, 40 + plx(d, 0.1), 96, 130 + plx(d, 0.1), 112, 220 + plx(d, 0.1), 84, 300 + plx(d, 0.1), 100, 380 + plx(d, 0.1), 92, 380, 150, -40, 150], o.far || '#3c4c3c');
  for (let i = 0; i < 18; i++) { const x = ((i * 23 + plx(d, 0.3)) % 380 + 380) % 380 - 30, y = 118 + (i % 4) * 4; E(c, x, y, 12, 10, o.wood || '#2c3c2c'); }
  R(c, 0, 140, W, 100, o.ground || '#24301c');
  for (let i = 0; i < 14; i++) { const x = ((i * 31 + plx(d, 0.8)) % 380 + 380) % 380 - 30; L(c, x, 240, x + 2, 206 - (i % 4) * 8, '#141c10', 2); }
}
const CA = {
  name: 'ムービー：雨の中の突撃', ch: '', bgm: null, cine: { black: 0, sub: '永禄3年5月19日　桶狭間' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(20, -20, u); hills(c, t, d);
    for (let i = 0; i < 11; i++) { const k = fr(t * 0.2 + i / 11), x = lerp(-20, 340, k) + (i % 3) * 8, y = lerp(150, 214, (i % 4) / 3) , s = lerp(0.9, 1.6, (i % 4) / 3);
      robeSil(c, i % 5 === 0 ? NOBU_A : ASHI_O, x, y, { s, arm: 'staff', f: Math.floor(t * 8 + i) % 4, rim: '#c8d8f0', dark: '#06080c' });
      if (i % 2 === 0) { const bx = x - 6 * s, by = y - 72 * s; L(c, bx, by, bx, by + 46 * s, '#06080c'); PF(c, [bx - 1, by + 2, bx - 12 * s, by + 2, bx - 12 * s, by + 30 * s, bx - 1, by + 30 * s], ODA); R(c, bx - 8 * s, by + 8 * s, 4 * s, 4 * s, '#f4f0e8'); } }
    rainF(c, t, 90); fog(c, t, 0.3, 100, 180);
    return cineCam('push', u, { z0: 1.04, dz: 0.12, fx: 160, fy: 130 });
  }
};
const CS = { name: 'ムービー：桶狭間', ch: '', bgm: null, cine: { black: 0, sub: '1560年　桶狭間' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 2.5, { dur: S.dur + 5 }) };

// before dawn: the paper doors glow from a lamp behind; Nobunaga's shadow dances with a fan; slow drift
const CB = {
  name: 'ムービー：敦盛', ch: '', bgm: null, cine: { sub: '5月19日　夜明け前　清洲城' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) {
    const u = t / S.dur; R(c, 0, 0, W, H, '#0c0806');
    R(c, 20, 30, 280, 150, '#c89c5c'); ditherLight(c, 160, 100, 150, 80, '#f8d890', 0.7);
    for (let i = 0; i < 7; i++) R(c, 20 + i * 40, 30, 3, 150, '#2c1c10'); for (let k = 0; k < 5; k++) R(c, 20, 30 + k * 30, 280, 2, '#2c1c10');
    const sw = Math.sin(t * 1.6), x = 160 + sw * 30; robeSil(c, NOBU_Y, x, 196, { s: 2.2, arm: Math.floor(t * 0.8) % 2 ? 'up' : 'reach', flip: sw < 0, rim: '#f8d890', dark: '#0a0604' });
    const fx = x + (sw < 0 ? -40 : 34), fy = 70 + Math.cos(t * 1.6) * 8; PF(c, [fx, fy, fx + 14, fy - 10, fx + 18, fy + 4], '#0a0604');
    R(c, 0, 180, W, 60, '#1c140c'); for (let i = 0; i < 7; i++) R(c, i * 54, 180, 1, 60, '#2c2014');
    return cineCam('rise', u, { z: 1.08, fx: 160, fy: 110, y0: 8, y1: -6 });
  }
};
// 1 pm: black clouds, lightning, the Imagawa camp's banners in driving rain and hail
const CC = {
  name: 'ムービー：桶狭間山の豪雨', ch: '', bgm: null, cine: { sub: '午後1時　桶狭間山' },
  init(S) { S.dur = 5.8; },
  draw(c, t, S) {
    const u = t / S.dur; hills(c, t, lerp(10, -10, u), { sky: ['#14181c', '#24282c', '#3c4040'], far: '#1c241c', wood: '#141c14', ground: '#1c2418' });
    for (let i = 0; i < 7; i++) E(c, ((i * 61 + t * 12) % 400) - 40, 20 + (i % 3) * 14, 50, 18, '#1c2024');
    if (fr(t * 0.37) < 0.06) { c.save(); c.globalAlpha = 0.5; R(c, 0, 0, W, H, '#e8eef8'); c.restore(); PL(c, [220, 0, 210, 40, 226, 60, 214, 100], '#f8f8ff', 2); }
    for (let i = 0; i < 6; i++) hata(c, 40 + i * 48, 92 + (i % 2) * 8, t * 3, i, IMA, 1.1);
    rainF(c, t * 1.4, 120); for (let i = 0; i < 26; i++) { const x = (i * 41 + t * 50) % 330, y = (i * 67 + t * 180) % 230; R(c, x, y, 2, 2, '#e8eef4'); }
    return cineCam('push', u, { z0: 1.06, dz: 0.06, fx: 160, fy: 110 });
  }
};
// the rain stops: low to the ground, Oda soldiers run past left to right up the slope, blue banners streaming
const CD = {
  name: 'ムービー：雨上がりの突撃', ch: '', bgm: null, cine: { sub: '雨が上がる' },
  init(S) { S.dur = 6.4; },
  draw(c, t, S) {
    const u = t / S.dur; hills(c, t, lerp(-10, 30, u), { sky: ['#4c5460', '#8c949c', '#d8d0b8'] }); ditherLight(c, 250, 40, 100, 40, '#fff0c8', 0.35 * u);
    for (let i = 0; i < 10; i++) { const k = fr(t * 0.32 + i / 10), x = lerp(-60, 360, k), y = 214 - (i % 3) * 14, s = 1.4 + (i % 3) * 0.3;
      robeSil(c, ASHI_O, x, y, { s, arm: 'staff', f: Math.floor(t * 9 + i) % 4, rim: '#f8d890', dark: '#06080c' });
      L(c, x + 10 * s, y - 70 * s, x - 2, y - 30 * s, '#06080c', 2); PF(c, [x + 12 * s, y - 72 * s, x + 10 * s, y - 80 * s, x + 7 * s, y - 72 * s], '#e8e0c8');
      for (let j = 0; j < 3; j++) { c.save(); c.globalAlpha = 0.3; E(c, x - 10 - j * 8, y + 2 - j * 2, 6 + j * 2, 3, '#8c8c7c'); c.restore(); } }
    for (let i = 0; i < 4; i++) { const k = fr(t * 0.26 + i / 4 + 0.1), x = lerp(-40, 380, k); L(c, x, 40, x, 220, '#06080c', 2); PF(c, [x - 1, 42, x - 22 + Math.sin(t * 8 + i) * 3, 44, x - 20, 100, x - 1, 100], ODA); R(c, x - 14, 56, 7, 7, '#f4f0e8'); }
    return cineCam('push', u, { z0: 1.06, dz: 0.06, fx: 160, fy: 140 });
  }
};
