/* ================= 歴史 #005 川中島の戦い: movie cuts (engine/src/cine.js, Muse 連絡44) =================
   ① CA 0:00 the decisive moment shown first: the fog over Hachimanbara thins, and dark banners stand where nobody should be (no words)
   ② CB the night of the 9th: Kenshin on Saijō-san, a silhouette, looking at the smoke rising from Kaizu castle (no words)
   ③ CC 8 am: dawn light breaks through the fog over the river plain (no words) — the midpoint
   ④ CD the rider: a pale horse and a white head-cloth galloping through the thinning fog toward the camp curtain (no words)
   CS: the first second of the Short / TikTok (the same picture as ①, no words) */

// the plain seen low: far mountains, river glints, grass; d: drift for parallax; o.sky
function flats(c, t, d = 0, o = {}) {
  VG(c, 0, 0, W, 140, o.sky || ['#9caab4', '#c4cccc', '#dcdcd0']);
  PF(c, [-40 + plx(d, 0.05), 112, 40 + plx(d, 0.05), 74, 120 + plx(d, 0.05), 96, 210 + plx(d, 0.05), 66, 300 + plx(d, 0.05), 90, 380 + plx(d, 0.05), 80, 380, 120, -40, 120], o.far || '#7c8894');
  R(c, 0, 118, W, 6, o.river || '#a8bcc8'); R(c, 0, 124, W, 116, o.ground || '#56643c');
  for (let i = 0; i < 16; i++) { const x = ((i * 29 + plx(d, 0.8)) % 380 + 380) % 380 - 30; L(c, x, 240, x + 2, 206 - (i % 4) * 8, o.grass || '#3c4c28', 2); }
}
const CA = {
  name: 'ムービー：霧の八幡原', ch: '', bgm: null, cine: { black: 0, sub: '永禄4年9月10日　川中島' },
  init(S) { S.dur = 6.2; },
  draw(c, t, S) {
    const u = t / S.dur, d = lerp(16, -16, u); flats(c, t, d);
    for (let i = 0; i < 12; i++) { const x = 10 + i * 28 + plx(d, 0.3), y = 132 + (i % 2) * 3; hata(c, x + 6, y - 44, t, i, UES, 0.8); robeSil(c, ASHI_U, x, y + 8, { s: 0.55, arm: 'staff', rim: '#c8d0dc', dark: '#141820' }); }
    for (let i = 0; i < 3; i++) { const x = 40 + i * 120 + plx(d, 0.9); L(c, x, 236, x, 120, '#1c0c0a', 2); PF(c, [x + 1, 122, x + 20 + Math.sin(t * 2 + i) * 2, 124, x + 18, 176, x + 1, 176], TKD); }
    const f = 1 - eOut(sg(u, 0.15, 0.85)) * 0.75; c.save(); c.globalAlpha = f * 0.9; R(c, 0, 0, W, H, '#dcdedc'); c.restore(); fog(c, t, 0.4 + f * 0.6, 60, 220);
    return cineCam('push', u, { z0: 1.04, dz: 0.10, fx: 160, fy: 120 });
  }
};
const CS = { name: 'ムービー：川中島', ch: '', bgm: null, cine: { black: 0, sub: '1561年　川中島' }, init(S) { S.dur = 1.5; }, draw: (c, t, S) => CA.draw(c, t + 3.6, { dur: S.dur + 5.6 }) };

// the night of the 9th: on the ridge of Saijō-san, Kenshin's silhouette with the camp behind, Kaizu's fires and smoke across the valley
const CB = {
  name: 'ムービー：妻女山の夜', ch: '', bgm: null, cine: { sub: '9月9日の夜　妻女山' },
  init(S) { S.dur = 6.0; },
  draw(c, t, S) {
    const u = t / S.dur; nightView(c, t, { cx: 236, smoke: 1 });
    PF(c, [0, 200, 90, 168, 200, 178, 320, 196, 320, 240, 0, 240], '#030406');
    robeSil(c, KEN_A, 92, 186, { s: 1.7, rim: '#f8a040', dark: '#030406', flip: false });
    for (let i = 0; i < 3; i++) { const x = 160 + i * 50; L(c, x, 196, x, 150, '#030406', 2); PF(c, [x + 1, 152, x + 14 + Math.sin(t * 1.4 + i) * 2, 154, x + 13, 176, x + 1, 176], '#06080c'); }
    return cineCam('push', u, { z0: 1.05, dz: 0.08, fx: 200, fy: 120 });
  }
};
// 8 am: the light breaks; the fog thins from white to gold, shapes come out
const CC = {
  name: 'ムービー：霧が晴れる', ch: '', bgm: null, cine: { sub: '9月10日の朝　八幡原' },
  init(S) { S.dur = 6.4; },
  draw(c, t, S) {
    const u = t / S.dur; flats(c, t, lerp(-10, 10, u), { sky: ['#c8ccc8', '#e4e0d0', '#f0e8d0'] });
    for (let i = 0; i < 6; i++) { const x = 30 + i * 52; hata(c, x, 104, t, i, TKD, 0.7); }
    ditherLight(c, 250, 30, 140, 60, '#fff0c8', 0.5 * u);
    const f = 1 - 0.55 * eOut(u); c.save(); c.globalAlpha = f * 0.85; R(c, 0, 0, W, H, '#e4e4dc'); c.restore(); fog(c, t, f, 40, 220);
    return cineCam('rise', u, { z: 1.08, fx: 160, fy: 120, y0: 8, y1: -6 });
  }
};
// the rider: low and close, the pale horse runs right to left through the thinning fog
const CD = {
  name: 'ムービー：一騎の武者', ch: '', bgm: null, cine: { sub: '武田の本陣へ' },
  init(S) { S.dur = 5.6; },
  draw(c, t, S) {
    const u = t / S.dur; flats(c, t, lerp(30, -30, u), { sky: ['#b4bcc0', '#d0d4cc', '#e0dcc8'] });
    R(c, 20 + plx(lerp(30, -30, u), 0.4), 120, 200, 28, '#e8e0cc'); for (let i = 0; i < 6; i++) R(c, 20 + plx(lerp(30, -30, u), 0.4) + i * 34, 120, 2, 28, '#8c7c5c');
    const k = eOut(sg(u, 0.05, 0.9)); rider(c, KEN_A, lerp(360, 120, k), 214, t * 1.4, { s: 2.0, horse: '#a88c5c', flip: true, arm: 'up' });
    fog(c, t, 0.45, 80, 220);
    return cineCam('push', u, { z0: 1.06, dz: 0.08, fx: 160, fy: 150 });
  }
};
