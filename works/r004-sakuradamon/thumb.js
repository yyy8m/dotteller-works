/* 歴史 #004 桜田門外の変: thumbnails — the history standard (連絡65): the knee-up figure at 80 %+ of the height, standing on the bottom edge, big name and title */
function naoKnee() { return SPR('naoKneeS', 64, 96, c => {
  const ol = '#140c0c', wh = '#4c2c2c', wh2 = '#3c2020', hk = '#5c5458', hk2 = '#46404a', sk = '#f0c8a0';
  // hakama to the knees
  PF(c, [7, 62, 57, 62, 59, 96, 5, 96], ol); PF(c, [8, 63, 56, 63, 58, 96, 6, 96], hk); PF(c, [38, 63, 56, 63, 58, 96, 41, 96], hk2);
  for (const x of [15, 23, 41, 49]) L(c, x, 64, x + (x < 32 ? -1 : 1), 96, hk2, 1); L(c, 32, 68, 32, 96, ol, 1);
  // kosode: broad shoulders, sloping a little to the sash
  PF(c, [12, 35, 52, 35, 56, 62, 8, 62], ol); PF(c, [13, 36, 51, 36, 55, 61, 9, 61], wh); PF(c, [38, 36, 51, 36, 55, 61, 42, 61], wh2);
  PL(c, [25, 35, 32, 49, 39, 35], '#e8e0c8', 2); PL(c, [24, 35, 32, 51, 40, 35], '#8c8478', 1);
  R(c, 8, 58, 48, 5, ol); R(c, 9, 59, 46, 3, '#3c3c48');
  // left arm: a wide hanging sleeve, the hand resting at the hakama
  PF(c, [13, 36, 4, 50, 2, 66, 14, 68, 18, 48], ol); PF(c, [13, 38, 5, 51, 3, 65, 13, 66, 17, 48], wh2); L(c, 9, 52, 7, 64, hk2, 1);
  E(c, 9, 70, 4.6, 4.2, ol); E(c, 9, 70, 3.6, 3.2, sk); L(c, 7, 72, 11, 72, '#d0a480', 1);
  // right arm: the hand forward, holding a closed fan
  PF(c, [51, 36, 61, 46, 62, 56, 52, 58, 46, 46], ol); PF(c, [51, 38, 60, 47, 60.5, 55, 52.5, 56.5, 47.5, 46], wh2);
  R(c, 52, 52, 9, 10, ol); R(c, 53, 53, 7, 8, sk); L(c, 53, 56, 59, 56, '#d0a480', 1); L(c, 53, 59, 59, 59, '#d0a480', 1); 
  // kamishimo: stiff winged shoulder pieces over the kosode, in the hakama colour
  PF(c, [4, 34, 24, 35, 30, 56, 14, 58], ol); PF(c, [5, 35, 23, 36, 29, 55, 15, 57], hk); PF(c, [60, 34, 40, 35, 34, 56, 50, 58], ol); PF(c, [59, 35, 41, 36, 35, 55, 49, 57], hk2); R(c, 4, 34, 20, 2, '#7c7478'); R(c, 40, 34, 20, 2, '#6c6468'); E(c, 14, 42, 2.5, 2.5, '#e8e0c8'); E(c, 50, 42, 2.5, 2.5, '#d8d0b8');
  // a closed fan in the right hand
  R(c, 55, 44, 3, 12, ol); R(c, 56, 45, 1, 10, '#e8dcc0');
  // the head (portrait sprite at 0.8x, its own shoulders hidden under the kosode)
  const fc = samFace({ id: 'naT', skin: '#f0c8a0', hair: '#1c1c24', kimono: '#4c2c2c', under: '#e8e0c8', pate: true, brows: 'soft', eyes: 'open', grim: true }), k = 0.8, dw = fc.width * k, dh = fc.height * k;
  c.save(); c.beginPath(); c.rect(0, 0, 64, 37); c.clip(); c.imageSmoothingEnabled = false; c.drawImage(fc, 32 - dw / 2 + 0.5, 0, dw, dh); c.restore();
}); }

function sakuraSnow(c, w, h, t) { c.save(); for (let i = 0; i < 90; i++) { const x = hash(i * 3) * w, y = (hash(i * 5) * h + t * 30) % h, s = i % 4 === 0 ? 3 : 2; c.globalAlpha = 0.55 + 0.4 * hash(i * 7); c.fillStyle = '#f4f6fa'; c.fillRect(x, y, s, s); } c.restore(); }
// the gate and the snowy ground behind the figure
function sakuraBack(c, w, h, gx, gy, s) { let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1c2030'); g.addColorStop(0.6, '#4c5468'); g.addColorStop(1, '#8c94a8'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#2c3040'; c.fillRect(0, gy, w, 30 * s); c.fillStyle = '#e8ecf4'; c.fillRect(0, gy - 2 * s, w, 2 * s);
  c.fillStyle = '#14141c'; c.fillRect(gx - 34 * s, gy - 30 * s, 68 * s, 40 * s); c.beginPath(); c.moveTo(gx - 44 * s, gy - 28 * s); c.lineTo(gx, gy - 44 * s); c.lineTo(gx + 44 * s, gy - 28 * s); c.closePath(); c.fill(); c.fillStyle = '#e8ecf4'; c.beginPath(); c.moveTo(gx - 44 * s, gy - 28 * s); c.lineTo(gx, gy - 44 * s); c.lineTo(gx + 44 * s, gy - 28 * s); c.lineTo(gx + 40 * s, gy - 31 * s); c.lineTo(gx, gy - 41 * s); c.lineTo(gx - 40 * s, gy - 31 * s); c.closePath(); c.fill();
  c.fillStyle = '#d8dce6'; c.fillRect(0, gy + 10 * s, w, h); }
function THUMB(c, t) {
  const f = naoKnee(), s = 1.8, fh = f.height * s, fx = 250, fy = TH - fh / 2;
  window.__thumbOpt = { face: naoFace({ grim: true }), rim: '#c8d8f8', rimA: 0.5, title: ['井伊直弼', '桜田門外の変'], hook: '雪の朝の数分', bg: ['#1c2030', '#4c5468'] };
  sakuraBack(c, TW, TH, 120, 120, 1.6);
  let g = c.createRadialGradient(fx, 70, 20, fx, 70, 120); g.addColorStop(0, '#c8d8f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.35; c.fillStyle = g; c.fillRect(0, 0, TW, TH); c.restore();
  blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  sakuraSnow(c, TW, TH, t);
  g = c.createLinearGradient(0, 0, 196, 0); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.8, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 196, TH);
  thumbText(c, '井伊直弼', 14, 6, 44, '#ffffff', '#000000', 3, '#1c1c3c');
  thumbText(c, '桜田門外の変', 16, 58, 30, '#f8d870', '#000000', 3, '#1c1c3c');
  const hk = '雪の朝の数分', w = thumbW(hk, 26); R(c, 12, 102, w + 14, 34, '#b01010'); thumbText(c, hk, 19, 106, 26, '#ffffff', '#000000', 2);
  const lbl = SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16); R(c, 14, TH - 18, lw + 10, 18, 'rgba(0,0,0,0.6)'); TX(c, lbl, 19, TH - 17, BR.cream, 16, null);
}
function drawThumbTall(t = 0) { // the Short's vertical cover: words on top, the knee-up figure standing on the bottom edge
  window.__thumbOpt = null; drawThumb(t);
  const [tc, c] = mk(TTW, TTH), f = naoKnee(), s = 2.7, fh = f.height * s; // 259 px = 81 % of the height
  sakuraBack(c, TTW, TTH, 140, 200, 1.0);
  blit(c, f, TTW / 2, TTH - fh / 2, f.width / 2, f.height / 2, { s });
  sakuraSnow(c, TTW, TTH, t);
  const ct = (str, y, sz, col) => thumbText(c, str, TTW / 2 - thumbW(str, sz) / 2, y, sz, col, '#000000', 3, '#1c1c3c');
  ct('井伊直弼', 12, 40, '#ffffff'); ct('桜田門外の変', 226, 26, '#f8d870');
  const hk = '雪の朝の数分', w = thumbW(hk, 22), x = TTW / 2 - w / 2 - 6; R(c, x, 262, w + 12, 30, '#b01010'); thumbText(c, hk, x + 6, 266, 22, '#ffffff', '#000000', 2);
  return tc;
}
// B案（構図違い）: Naosuke's face, cold blue rim
function THUMB_B(c, t) { thumbBigFace(c, { face: naoFace({ grim: true }), s: 3.0, fy: 84, rim: '#c8d8f8', rimA: 0.45, title: ['桜田門外の変'], hook: '60人の行列が崩れた日', bg: ['#0c1018', '#2c3448'] }, t); }

/* 連絡94（2026-12-22 CEO指摘「サムネイル、治ってないぞ」）: 膝上立ち姿は廃止。
   歴史サムネイル基準どおり胸から上の大写し・下端接地（顔スプライトは本編と同一）。 */
function THUMB(c, t) {
  const f = naoFace({ grim: true }), s = 3.6, fx = 254, fy = TH - f.height * s / 2 + 2;
  window.__thumbOpt = { face: f, rim: '#c8d8f8', rimA: 0.5, title: ['井伊直弼', '桜田門外の変'], hook: '雪の朝の数分', bg: ['#1c2030', '#4c5468'] };
  let g = c.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, '#1c2030'); g.addColorStop(1, '#4c5468'); c.fillStyle = g; c.fillRect(0, 0, TW, TH);
  sakuraSnow(c, TW, TH, t);
  g = c.createRadialGradient(fx, 70, 20, fx, 70, 120); g.addColorStop(0, '#c8d8f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.45; c.fillStyle = g; c.fillRect(0, 0, TW, TH); c.restore();
  blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  g = c.createLinearGradient(0, 0, 196, 0); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.8, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 196, TH);
  thumbText(c, '井伊直弼', 12, 6, 42, '#ffffff', '#000000', 3, '#5c0c10');
  thumbText(c, '桜田門外の変', 14, 56, 30, '#f8d870', '#000000', 3, '#5c0c10');
  { const hk = '雪の朝の数分', w = thumbW(hk, 25); R(c, 10, 100, w + 14, 33, '#b01010'); thumbText(c, hk, 17, 104, 25, '#ffffff', '#000000', 2); }
  const lbl = SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16); R(c, 12, TH - 20, lw + 10, 20, 'rgba(0,0,0,0.6)'); TX(c, lbl, 17, TH - 19, BR.cream, 16, null);
}
function drawThumbTall(t = 0) {
  window.__thumbOpt = null; drawThumb(t);
  const [tc, c] = mk(TTW, TTH), f = naoFace({ grim: true }), s = 3.1, fh = f.height * s;
  let g = c.createLinearGradient(0, 0, 0, TTH); g.addColorStop(0, '#1c2030'); g.addColorStop(1, '#4c5468'); c.fillStyle = g; c.fillRect(0, 0, TTW, TTH);
  sakuraSnow(c, TTW, TTH, t);
  g = c.createRadialGradient(90, 230, 20, 90, 230, 110); g.addColorStop(0, '#c8d8f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.45; c.fillStyle = g; c.fillRect(0, 0, TTW, TTH); c.restore();
  blit(c, f, TTW / 2, TTH - fh / 2 + 2, f.width / 2, f.height / 2, { s });
  const ct = (str, y, sz, col) => thumbText(c, str, TTW / 2 - thumbW(str, sz) / 2, y, sz, col, '#000000', 3, '#5c0c10');
  ct('井伊直弼', 38, 38, '#ffffff'); ct('桜田門外の変', 84, 27, '#f8d870');
  { const hk = '雪の朝の数分', w = thumbW(hk, 22), x = TTW / 2 - w / 2 - 6; R(c, x, 122, w + 12, 30, '#b01010'); thumbText(c, hk, x + 6, 126, 22, '#ffffff', '#000000', 2); }
  return tc;
}
