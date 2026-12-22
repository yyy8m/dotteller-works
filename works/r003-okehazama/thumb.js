/* 連絡65（2026-12-18）: 本編サムネを 信長の膝上の立ち姿（画面の高さ8割以上・下端に接地）＋大きな「織田信長」「桶狭間の戦い」に。手・腕・体の比率は r001 連絡62 の修正版と同じ */
// 連絡62（2026-12-17）: 手・腕・体の比率を自然に。頭を少し小さく（0.8倍）、肩幅と袖を広く、手を大きく
function nobuKnee() { return SPR('nobuKneeO', 64, 96, c => {
  const ol = '#140c0c', wh = '#ece8dc', wh2 = '#cfcabd', hk = '#bcb6a8', hk2 = '#9c968a', sk = '#f0c8a0';
  // spear (held upright in the right hand)
  R(c, 55, 12, 3, 84, ol); R(c, 56, 12, 1, 84, '#6c4828'); PF(c, [56.5, 0, 59, 7, 58, 13, 55, 13, 54, 7], ol); PF(c, [56.5, 1, 58, 7, 57.4, 12, 55.6, 12, 55, 7], '#e0e4ec'); R(c, 54, 13, 5, 2, '#3c2c1c');
  // hakama to the knees
  PF(c, [7, 62, 57, 62, 59, 96, 5, 96], ol); PF(c, [8, 63, 56, 63, 58, 96, 6, 96], hk); PF(c, [38, 63, 56, 63, 58, 96, 41, 96], hk2);
  for (const x of [15, 23, 41, 49]) L(c, x, 64, x + (x < 32 ? -1 : 1), 96, hk2, 1); L(c, 32, 68, 32, 96, ol, 1);
  // kosode: broad shoulders, sloping a little to the sash
  PF(c, [12, 35, 52, 35, 56, 62, 8, 62], ol); PF(c, [13, 36, 51, 36, 55, 61, 9, 61], wh); PF(c, [38, 36, 51, 36, 55, 61, 42, 61], wh2);
  PL(c, [25, 35, 32, 49, 39, 35], '#b83c2c', 2); PL(c, [24, 35, 32, 51, 40, 35], '#8c8478', 1);
  R(c, 8, 58, 48, 5, ol); R(c, 9, 59, 46, 3, '#3c3c48');
  // left arm: a wide hanging sleeve, the hand resting at the hakama
  PF(c, [13, 36, 4, 50, 2, 66, 14, 68, 18, 48], ol); PF(c, [13, 38, 5, 51, 3, 65, 13, 66, 17, 48], wh2); L(c, 9, 52, 7, 64, hk2, 1);
  E(c, 9, 70, 4.6, 4.2, ol); E(c, 9, 70, 3.6, 3.2, sk); L(c, 7, 72, 11, 72, '#d0a480', 1);
  // right arm: sleeve out to the spear, the fist closed around the shaft
  PF(c, [51, 36, 61, 46, 62, 56, 52, 58, 46, 46], ol); PF(c, [51, 38, 60, 47, 60.5, 55, 52.5, 56.5, 47.5, 46], wh2);
  R(c, 52, 52, 9, 10, ol); R(c, 53, 53, 7, 8, sk); L(c, 53, 56, 59, 56, '#d0a480', 1); L(c, 53, 59, 59, 59, '#d0a480', 1); R(c, 55, 52, 3, 1, '#6c4828');
  // the head (portrait sprite at 0.8x, its own shoulders hidden under the kosode)
  const fc = samFace({ id: 'nbT', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#ece8dc', under: '#c8c4b8', pate: true, thin: true, brows: 'sharp', mous: true, eyes: 'open', grim: true }), k = 0.8, dw = fc.width * k, dh = fc.height * k;
  c.save(); c.beginPath(); c.rect(0, 0, 64, 37); c.clip(); c.imageSmoothingEnabled = false; c.drawImage(fc, 32 - dw / 2 + 0.5, 0, dw, dh); c.restore();
}); }
function okeRain(c, w, h, t) { c.save(); c.globalAlpha = 0.35; for (let i = 0; i < 60; i++) { const x = hash(i * 3) * w, y = (hash(i * 5) * h + t * 90) % h; L(c, x, y, x - 3, y + 10, '#a8c0e0', 1); } c.restore(); }
function padFace(f, dy = 6) { const [cv, x] = mk(48, 48); x.drawImage(f, 0, dy); return cv; } // room above the head for the tall label
function THUMB(c, t) { // 連絡100: the two armies as bars — 2 thousand against 25 thousand; Nobunaga's face cut-in (chest-up, 連絡98)
  thumbScene(c, { scene: (c, t) => { c.save(); c.translate(-34, 36); forceBars(c, 2, 2500, 25000, { lbl: ['2千ほど', '2万5千'] }); c.restore(); rainF(c, 2, 60); }, title: ['たった2千'], tside: 'left', ty: 6, tmax: 200, gw: 0, face: nobuFace({ grim: true }), s: 2.6, fx: 262, rim: '#7ca8f8', rimA: 0.5, mid: '#0c1c3c' }, t);
  window.__thumbOpt = { face: padFace(nobuFace({ grim: true })), rim: '#7ca8f8', rimA: 0.5, tmax: 176, title: ['たった', '2千'], bg: ['#04060c', '#1c2c4c'] }; // the Short keeps the chest-up tall cover
}
function THUMB_B(c, t) { thumbBigFace(c, { face: yoshiFace({ grim: true }), s: 3.0, fy: 84, rim: '#f88c4c', rimA: 0.45, title: ['桶狭間の戦い'], hook: '2万5千が負けた日', bg: ['#0c040c', '#3c1c3c'] }, t); }
