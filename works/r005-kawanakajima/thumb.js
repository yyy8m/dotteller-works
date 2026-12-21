/* 連絡65・70: 本編サムネは 謙信（当時は政虎）の膝上の立ち姿（白い頭巾・黒い具足・太刀）＋大きな「上杉謙信」「川中島の戦い」。顔は動画の中の謙信（kenFace wrap）と同じ */
function kenKnee() { return SPR('kenKneeT', 64, 96, c => {
  const ol = '#0c0c14', ar = '#2c2c3c', ar2 = '#1c1c2c', lc = '#3c5c9c', wh = '#ece8e0', sk = '#f0d0b0';
  // sword held upright in the right hand
  R(c, 54, 6, 3, 56, ol); R(c, 55, 6, 1, 54, '#dce4ec'); PF(c, [54, 6, 55.5, 1, 57, 6], '#dce4ec'); R(c, 52, 60, 7, 2, '#c8a048'); R(c, 54, 62, 3, 10, '#3c2c1c');
  // skirt plates (kusazuri) to the knees
  PF(c, [8, 62, 56, 62, 58, 96, 6, 96], ol); PF(c, [9, 63, 55, 63, 57, 96, 7, 96], ar);
  for (let y = 68; y < 96; y += 6) L(c, 8, y, 56, y, lc, 1); for (const x of [20, 32, 44]) L(c, x, 63, x, 96, ar2, 1);
  // body armour with laced rows, broad shoulder guards
  PF(c, [12, 35, 52, 35, 56, 62, 8, 62], ol); PF(c, [13, 36, 51, 36, 55, 61, 9, 61], ar);
  for (let y = 40; y < 60; y += 5) L(c, 12, y, 52, y, lc, 1); PF(c, [24, 36, 32, 46, 40, 36], wh); R(c, 8, 58, 48, 4, '#1c1c24');
  PF(c, [4, 36, 16, 34, 18, 50, 2, 52], ol); PF(c, [5, 37, 15, 35, 17, 49, 3, 51], ar2); for (let y = 40; y < 50; y += 4) L(c, 4, y, 17, y, lc, 1);
  PF(c, [48, 34, 60, 36, 62, 52, 46, 50], ol); PF(c, [49, 35, 59, 37, 61, 51, 47, 49], ar2); for (let y = 40; y < 50; y += 4) L(c, 47, y, 61, y, lc, 1);
  // left hand on the hip, right fist round the hilt
  E(c, 9, 64, 4.4, 4, ol); E(c, 9, 64, 3.4, 3, sk); R(c, 51, 62, 9, 9, ol); R(c, 52, 63, 7, 7, sk); L(c, 52, 66, 58, 66, '#d0a480', 1);
  // the head: the same face as in the video (white head-cloth), 0.8x
  const fc = kenFace({ wrap: true, grim: true }), k = 0.8, dw = fc.width * k, dh = fc.height * k;
  c.save(); c.beginPath(); c.rect(0, 0, 64, 37); c.clip(); c.imageSmoothingEnabled = false; c.drawImage(fc, 32 - dw / 2 + 0.5, 0, dw, dh); c.restore();
}); }
function kawaFog(c, w, h, t) { c.save(); for (let i = 0; i < 9; i++) { c.globalAlpha = 0.16; E(c, (i * 83 + t * 6) % (w + 80) - 40, h * 0.55 + (i * 37) % (h * 0.45), 70, 14, '#c8d0d8'); } c.restore(); }
function THUMB(c, t) {
  const f = kenKnee(), s = 1.86, fh = f.height * s, fx = 254, fy = TH - fh / 2;
  window.__thumbOpt = { face: kenFace({ wrap: true, grim: true }), rim: '#9cc0f8', rimA: 0.5, title: ['上杉謙信', '川中島の戦い'], hook: '霧の向こうの敵', bg: ['#04060c', '#24344c'] };
  let g = c.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, '#04060c'); g.addColorStop(1, '#24344c'); c.fillStyle = g; c.fillRect(0, 0, TW, TH);
  kawaFog(c, TW, TH, t);
  g = c.createRadialGradient(fx, 70, 20, fx, 70, 120); g.addColorStop(0, '#9cc0f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.45; c.fillStyle = g; c.fillRect(0, 0, TW, TH); c.restore();
  blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  g = c.createLinearGradient(0, 0, 196, 0); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.8, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 196, TH);
  thumbText(c, '上杉謙信', 14, 6, 44, '#ffffff', '#000000', 3, '#0c1c3c');
  thumbText(c, '川中島の戦い', 16, 58, 30, '#f8d870', '#000000', 3, '#0c1c3c');
  const hk = '霧の向こうの敵', w = thumbW(hk, 28); R(c, 12, 102, w + 14, 36, '#b01010'); thumbText(c, hk, 19, 106, 28, '#ffffff', '#000000', 2);
  const lbl = SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16); R(c, 14, TH - 18, lw + 10, 18, 'rgba(0,0,0,0.6)'); TX(c, lbl, 19, TH - 17, BR.cream, 16, null);
}
function drawThumbTall(t = 0) { // the Short's vertical cover: words on top, the knee-up figure standing on the bottom edge
  window.__thumbOpt = null; drawThumb(t);
  const [tc, c] = mk(TTW, TTH), f = kenKnee(), s = 1.48, fh = f.height * s;
  let g = c.createLinearGradient(0, 0, 0, TTH); g.addColorStop(0, '#04060c'); g.addColorStop(1, '#24344c'); c.fillStyle = g; c.fillRect(0, 0, TTW, TTH);
  kawaFog(c, TTW, TTH, t);
  g = c.createRadialGradient(90, 230, 20, 90, 230, 110); g.addColorStop(0, '#9cc0f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.45; c.fillStyle = g; c.fillRect(0, 0, TTW, TTH); c.restore();
  blit(c, f, 96, TTH - fh / 2, f.width / 2, f.height / 2, { s });
  const ct = (str, y, sz, col) => thumbText(c, str, TTW / 2 - thumbW(str, sz) / 2, y, sz, col, '#000000', 3, '#0c1c3c');
  ct('上杉謙信', 36, 40, '#ffffff'); ct('川中島の戦い', 84, 26, '#f8d870');
  const hk = '霧の向こうの敵', w = thumbW(hk, 24), x = TTW / 2 - w / 2 - 6; R(c, x, 124, w + 12, 32, '#b01010'); thumbText(c, hk, x + 6, 128, 24, '#ffffff', '#000000', 2);
  return tc;
}
// B案（構図違い）: 信玄の顔、赤い縁
function THUMB_B(c, t) { thumbBigFace(c, { face: shinFace({ grim: true }), s: 3.0, fy: 84, rim: '#f8704c', rimA: 0.45, title: ['川中島の戦い'], hook: '策はなぜ破れた', bg: ['#0c0404', '#4c1c14'] }, t); }

/* 連絡94（2026-12-22 CEO指摘「サムネイル、治ってないぞ」）: 膝上立ち姿は廃止。
   歴史サムネイル基準どおり胸から上の大写し・下端接地（顔スプライトは本編と同一）。 */
function THUMB(c, t) {
  const f = kenFace({ wrap: true, grim: true }), s = 3.6, fx = 254, fy = TH - f.height * s / 2 + 2;
  window.__thumbOpt = { face: f, rim: '#9cc0f8', rimA: 0.5, title: ['上杉謙信', '川中島の戦い'], hook: '霧の向こうの敵', bg: ['#04060c', '#24344c'] };
  let g = c.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, '#04060c'); g.addColorStop(1, '#24344c'); c.fillStyle = g; c.fillRect(0, 0, TW, TH);
  kawaFog(c, TW, TH, t);
  g = c.createRadialGradient(fx, 70, 20, fx, 70, 120); g.addColorStop(0, '#9cc0f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.45; c.fillStyle = g; c.fillRect(0, 0, TW, TH); c.restore();
  blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  g = c.createLinearGradient(0, 0, 196, 0); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.8, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 196, TH);
  thumbText(c, '上杉謙信', 12, 6, 42, '#ffffff', '#000000', 3, '#5c0c10');
  thumbText(c, '川中島の戦い', 14, 56, 30, '#f8d870', '#000000', 3, '#5c0c10');
  { const hk = '霧の向こうの敵', w = thumbW(hk, 25); R(c, 10, 100, w + 14, 33, '#b01010'); thumbText(c, hk, 17, 104, 25, '#ffffff', '#000000', 2); }
  const lbl = SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16); R(c, 12, TH - 20, lw + 10, 20, 'rgba(0,0,0,0.6)'); TX(c, lbl, 17, TH - 19, BR.cream, 16, null);
}
function drawThumbTall(t = 0) {
  window.__thumbOpt = null; drawThumb(t);
  const [tc, c] = mk(TTW, TTH), f = kenFace({ wrap: true, grim: true }), s = 3.1, fh = f.height * s;
  let g = c.createLinearGradient(0, 0, 0, TTH); g.addColorStop(0, '#04060c'); g.addColorStop(1, '#24344c'); c.fillStyle = g; c.fillRect(0, 0, TTW, TTH);
  kawaFog(c, TTW, TTH, t);
  g = c.createRadialGradient(90, 230, 20, 90, 230, 110); g.addColorStop(0, '#9cc0f8'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = 0.45; c.fillStyle = g; c.fillRect(0, 0, TTW, TTH); c.restore();
  blit(c, f, TTW / 2, TTH - fh / 2 + 2, f.width / 2, f.height / 2, { s });
  const ct = (str, y, sz, col) => thumbText(c, str, TTW / 2 - thumbW(str, sz) / 2, y, sz, col, '#000000', 3, '#5c0c10');
  ct('上杉謙信', 38, 38, '#ffffff'); ct('川中島の戦い', 84, 27, '#f8d870');
  { const hk = '霧の向こうの敵', w = thumbW(hk, 22), x = TTW / 2 - w / 2 - 6; R(c, x, 122, w + 12, 30, '#b01010'); thumbText(c, hk, x + 6, 126, 22, '#ffffff', '#000000', 2); }
  return tc;
}
