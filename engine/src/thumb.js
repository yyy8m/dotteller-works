/* ================= thumbnails: 320x180 (x4 = 1280x720) ================= */
/* each work may define THUMB(c, t) in <work>/thumb.js; helpers below keep the look consistent */
const TW = 320, TH = 180;
/* big text with a thick square outline (readable at phone size) */
function thumbText(c, str, x, y, size, col, ol = '#000000', r = 2, mid) {
  const so = textSpr(str, size, ol);
  for (let dy = -r; dy <= r + 1; dy++) for (let dx = -r; dx <= r + 1; dx++) c.drawImage(so, Math.round(x) + dx, Math.round(y) + dy);
  if (mid) c.drawImage(textSpr(str, size, mid), Math.round(x) + 1, Math.round(y) + 1);
  c.drawImage(textSpr(str, size, col), Math.round(x), Math.round(y));
  return textSpr(str, size, col).width - 2;
}
const thumbW = (str, size) => textSpr(str, size, '#ffffff').width - 2;
/* text fitted into a max width by shrinking the size */
function thumbFit(str, maxW, size) { while (size > 16 && thumbW(str, size) > maxW) size -= 2; return size; }
/* small brand badge: "ドット語り." + series #no */
function thumbBadge(c, x, y, t = 0) {
  const lbl = WORK.label || SERIES[WORK.series].name + ' #' + WORK.no, w = Math.max(logoMetrics(16).w, thumbW(lbl, 16)) + 12;
  R(c, x, y, w, 42, BR.dark); R(c, x + 1, y + 1, w - 2, 40, BR.cream); R(c, x + 2, y + 2, w - 4, 38, BR.dark);
  logoAt(c, x + 6, y + 3, 16, t); TX(c, lbl, x + 6, y + 21, BR.orange, 16, null);
}
/* a slanted caption band */
function thumbBand(c, str, x, y, size, bg, col) {
  const w = thumbW(str, size) + 16, h = size + 8;
  PF(c, [x + 6, y, x + w + 6, y, x + w, y + h, x, y + h], '#000000'); PF(c, [x + 8, y + 2, x + w + 3, y + 2, x + w - 2, y + h - 2, x + 3, y + h - 2], bg);
  TX(c, str, x + 8, y + 4, col, size, null);
}
/* radial "impact" lines behind a subject */
function thumbBurst(c, cx, cy, n, r0, r1, col, seed = 1) {
  for (let i = 0; i < n; i++) { const a = i / n * TAU + hash(seed + i) * 0.1, w = 0.03 + hash(seed * 7 + i) * 0.05;
    PF(c, [cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a - w) * r1, cy + Math.sin(a - w) * r1, cx + Math.cos(a + w) * r1, cy + Math.sin(a + w) * r1], col); }
}
function drawThumb(t = 0) {
  const [tc, x] = mk(TW, TH);
  if (typeof THUMB === 'function') THUMB(x, t);
  else { brandBg(x, 0, 0, TW, TH, t); const s = thumbFit(WORK.title, 280, 40); thumbText(x, WORK.title, 160 - thumbW(WORK.title, s) / 2, 60, s, C.uiY); thumbBadge(x, 8, 130, t); }
  return tc;
}

/* ---- big-face thumbnail template ----
   o = { face: 48x48 portrait sprite, s: face scale, eyes: [[x,y]...] in sprite px, title: ['line1','line2'], hook: 'one line', hookT: shorter hook for the tall thumbnail (<= 9 chars),
         bg: [top, bottom], rim: color, light: true (lit from below), tcol: title color, hcol: hook color } */
function thumbBigFace(c, o, t = 0) {
  window.__thumbOpt = o;
  const bg = o.bg || ['#050203', '#3c060a'];
  // smooth background (real gradients, no dither mesh)
  let g = c.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); c.fillStyle = g; c.fillRect(0, 0, TW, TH);
  const s = o.s || 3.5, f = o.face, fw = f.width * s, fh = f.height * s, fx = o.fx || (TW - fw / 2 - 4), fy = o.fy || (TH - fh / 2 + 2);
  // soft rim light behind the head
  g = c.createRadialGradient(fx, fy - fh * 0.1, fw * 0.15, fx, fy - fh * 0.1, fw * 0.62); g.addColorStop(0, o.rim || '#e02020'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = o.rimA || 0.55; c.fillStyle = g; c.fillRect(0, 0, TW, TH); c.restore();
  blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  // optional glowing eyes (portrait coordinates)
  for (const [ex, ey] of (o.eyes || [])) { const gx = fx - fw / 2 + ex * s, gy = fy - fh / 2 + ey * s; g = c.createRadialGradient(gx, gy, 0, gx, gy, s * 3); g.addColorStop(0, 'rgba(255,60,60,0.8)'); g.addColorStop(1, 'rgba(255,0,0,0)'); c.fillStyle = g; c.fillRect(gx - s * 3, gy - s * 3, s * 6, s * 6); }
  // left side darkened smoothly so the words stand out
  g = c.createLinearGradient(0, 0, 200, 0); g.addColorStop(0, 'rgba(0,0,0,0.7)'); g.addColorStop(0.75, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 200, TH);
  const tl = o.title || [WORK.title]; let y = 12;
  const tmax = o.tmax || 160; tl.forEach(line => { const sz = thumbFit(line, tmax, 48); thumbText(c, line, 20, y, sz, o.tcol || C.white, '#000000', 3, '#5c0c10'); y += sz + 8; });
  // 連絡104/113: the red hook band sits at the bottom-left (fixed, not right under the title)
  let hy = TH - 14, hw = 0;
  if (o.hook) { const sz = thumbFit(o.hook, o.hmax || Math.max(tmax, 176), 24); hw = thumbW(o.hook, sz); hy = TH - sz - 8 - 14; R(c, 14, hy, hw + 12, sz + 8, o.hbg || '#b01010'); thumbText(c, o.hook, 20, hy + 4, sz, o.hcol || '#ffffff', '#000000', 2); }
  thumbSeries(c, y, hy, hw);
}
/* 連絡104/113: the series number at the bottom-right, raised and pulled in so YouTube's duration badge (bottom-right corner) never covers it */
/* 連絡129/131: the number must not sit on the face (it used to touch the chin at the bottom-right). It now goes on the darkened
   left side: just above the red hook band when the title leaves room, otherwise on the hook band's row, right after it. */
function thumbSeries(c, titleEnd, hy, hw) {
  const lbl = WORK.label || SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16);
  let x = 19, y = (hy == null ? TH - 14 : hy) - 22;
  if (titleEnd != null && y < titleEnd) { x = 14 + (hw || 0) + 12 + 10; y = (hy == null ? TH - 36 : hy + 6); }
  R(c, x - 5, y - 2, lw + 10, 20, 'rgba(0,0,0,0.7)'); TX(c, lbl, x, y, BR.cream, 16, null);
}

/* ---- vertical thumbnail for Shorts: 180x320 (x6 = 1080x1920) built from the same options as the big-face thumbnail ---- */
const TTW = 180, TTH = 320, TT_SAFE = 34;
function drawThumbTall(t = 0) {
  window.__thumbOpt = null; drawThumb(t); const o = window.__thumbOpt;
  const [tc, c] = mk(TTW, TTH);
  if (!o) { c.drawImage(drawThumb(t), 70, 0, 180, 180, 0, 70, 180, 180); return tc; }
  const bg = o.bg || ['#050203', '#3c060a'];
  let g = c.createLinearGradient(0, 0, 0, TTH); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); c.fillStyle = g; c.fillRect(0, 0, TTW, TTH);
  // the face, big, in the lower half
    // TV / some apps crop a vertical thumbnail to about 2:3: keep everything inside the band TT_SAFE..TTH-TT_SAFE
  const f = o.face, s = o.ts || 3.0, fw = f.width * s, fh = f.height * s, fx = TTW / 2, fy = TTH - TT_SAFE - fh / 2 - 2;
  g = c.createRadialGradient(fx, fy - fh * 0.1, fw * 0.12, fx, fy - fh * 0.1, fw * 0.62); g.addColorStop(0, o.rim || '#e02020'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = o.rimA || 0.55; c.fillStyle = g; c.fillRect(0, 0, TTW, TTH); c.restore();
  blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  for (const [ex, ey] of (o.eyes || [])) { const gx = fx - fw / 2 + ex * s, gy = fy - fh / 2 + ey * s; g = c.createRadialGradient(gx, gy, 0, gx, gy, s * 3); g.addColorStop(0, 'rgba(255,60,60,0.8)'); g.addColorStop(1, 'rgba(255,0,0,0)'); c.fillStyle = g; c.fillRect(gx - s * 3, gy - s * 3, s * 6, s * 6); }
  // darken the top so the words stand out
  g = c.createLinearGradient(0, 0, 0, 190); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.7, 'rgba(0,0,0,0.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, TTW, 190);
  // title, centred, each line as big as fits
  const tl = o.titleT || o.title || [WORK.title]; let y = TT_SAFE + 10; // o.titleT: a shorter title for the vertical thumbnail, so the number never reaches the face
  tl.forEach(line => { const sz = thumbFit(line, 150, 42); thumbText(c, line, TTW / 2 - thumbW(line, sz) / 2, y, sz, o.tcol || C.white, '#000000', 3, '#5c0c10'); y += sz + 6; });
  { const hk = o.hookT || o.hook; if (hk) { const sz = thumbFit(hk, 148, 24), hw = thumbW(hk, sz), hx = TTW / 2 - hw / 2 - 5; R(c, hx, y + 2, hw + 10, sz + 8, o.hbg || '#b01010'); thumbText(c, hk, hx + 5, y + 6, sz, o.hcol || '#ffffff', '#000000', 2); y += sz + 12; } }
  const lbl = WORK.label || SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16); // under the words (the Shorts UI covers the bottom corners)
  R(c, TTW / 2 - lw / 2 - 5, y + 4, lw + 10, 20, 'rgba(0,0,0,0.6)'); TX(c, lbl, TTW / 2 - lw / 2, y + 6, BR.cream, 16, null);
  return tc;
}

/* ---- 連絡100: scene thumbnail — the event itself fills the frame (drawn with the work's own scene helpers), one big phrase,
   an optional chest-up face cut-in standing on the bottom edge. o = { scene(c, t) in 320x240 scene coords, dy: scene rows hidden
   above (default 30), title: ['line1','line2'], tx, ty, tsz (max size, default 56), tmax, tcol, tside: 'left'|'right',
   face, s, fx (face centre x), rim } */
function thumbScene(c, o, t = 0) {
  window.__thumbOpt = null;
  c.save(); c.translate(0, -(o.dy == null ? 30 : o.dy)); o.scene(c, t); c.restore();
  const right = o.tside === 'right', gw = o.gw || 190;
  let g = right ? c.createLinearGradient(TW, 0, TW - gw, 0) : c.createLinearGradient(0, 0, gw, 0);
  g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(0.7, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(right ? TW - gw : 0, 0, gw, TH);
  if (o.face) {
    const f = o.face, s = o.s || 2.4, fw = f.width * s, fh = f.height * s, fx = o.fx || (right ? 60 : TW - 64), fy = TH - fh / 2 + 2;
    g = c.createRadialGradient(fx, fy - fh * 0.1, fw * 0.12, fx, fy - fh * 0.1, fw * 0.6); g.addColorStop(0, o.rim || '#c8e0f8'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.save(); c.globalAlpha = o.rimA || 0.45; c.fillStyle = g; c.fillRect(fx - fw, fy - fh, fw * 2, fh * 2); c.restore();
    blit(c, f, fx, fy, f.width / 2, f.height / 2, { s });
  }
  const tl = o.title || [WORK.title], tmax = o.tmax || 176; let y = o.ty == null ? 10 : o.ty;
  tl.forEach(line => { const sz = thumbFit(line, tmax, o.tsz || 56), w = thumbW(line, sz), x = o.tx != null ? o.tx : right ? TW - 14 - w : 14;
    thumbText(c, line, x, y, sz, o.tcol || '#ffffff', '#000000', 3, o.mid || '#5c0c10'); y += sz + 6; });
  const lbl = WORK.label || SERIES[WORK.series].name + '#' + WORK.no, lw = thumbW(lbl, 16);
  R(c, 14, TH - 28, lw + 10, 20, 'rgba(0,0,0,0.6)'); TX(c, lbl, 19, TH - 26, BR.cream, 16, null);
}
