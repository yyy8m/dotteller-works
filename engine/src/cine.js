/* ===== ドット絵の映画調ムービーカット（Muse 連絡44） =====
   A scene with  cine: { black: 0.25, sub: '…' | (tl, S) => '…' }  is a movie cut:
   - the dialog window, name tag, captions and year cards are hidden;
   - it opens on a short black (the music has faded out just before it, so there is a moment of silence),
     then cinema-scope bars slide in over 0.4 s;
   - one line of film subtitle sits in the lower bar (the spoken line, if any, else cine.sub);
   - the next scene comes back through a short black (use tr: 'fromBlack', td: 0.25).
   The picture stays pixel art at the same 320x240 grid and palette; the helpers below give it the film look
   (backlit silhouettes, dithered light, parallax layers, camera presets). */
const CINE_IN = 0.4;
const cineBlack = S => (S.sc.cine.black == null ? 0.25 : S.sc.cine.black);
function cineK(S, tl) { return clamp((tl - cineBlack(S)) / CINE_IN, 0, 1); }
function cineSub(S, tl, st) {
  if (st) return st.full.join('');
  const c = S.sc.cine, s = typeof c.sub === 'function' ? c.sub(tl, S) : c.sub;
  return s && tl > cineBlack(S) + CINE_IN + 0.25 && tl < S.dur - 0.15 ? s : null;
}
// one line of film subtitle, centred at (cx, cy), white with a thin dark edge
function cineText(f, s, cx, cy, size) { const w = textSpr(s, size, '#fff').width - 2; outlineText(f, s, cx - w / 2, cy - size / 2, '#f4f0e8', size, 1); }
// camera presets for a movie cut; u = 0..1 through the shot
function cineCam(kind, u, o = {}) {
  const e = u * u * (3 - 2 * u), fx = o.fx == null ? 160 : o.fx, fy = o.fy == null ? 110 : o.fy;
  if (kind === 'push') return { z: (o.z0 || 1.05) + (o.dz == null ? 0.16 : o.dz) * e, fx, fy };
  if (kind === 'pan') return { z: o.z || 1.2, fx, fy, sx: lerp(o.x0 == null ? -36 : o.x0, o.x1 == null ? 36 : o.x1, e) };
  if (kind === 'rise') return { z: o.z || 1.2, fx, fy, sy: lerp(o.y0 == null ? 24 : o.y0, o.y1 == null ? -12 : o.y1, e) };
  return { z: o.z || 1.05, fx, fy };
}
// backlit silhouette of a sprite: a flat dark shape with a 1-px rim of light on the side facing the light
const _silC = new WeakMap();
function silSpr(spr, rim = '#f8a040', dark = '#0a0608', side = -1) {
  let m = _silC.get(spr); if (!m) { m = {}; _silC.set(spr, m); }
  const key = rim + dark + side; if (m[key]) return m[key];
  const w = spr.width, h = spr.height, [cv, x] = mk(w, h);
  const tint = col => { const [tc, tx] = mk(w, h); tx.drawImage(spr, 0, 0); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = col; tx.fillRect(0, 0, w, h); return tc; };
  const r = tint(rim), d = tint(dark);
  x.drawImage(r, side, 0); x.drawImage(r, 0, -1); x.drawImage(d, 0, 0);
  return (m[key] = cv);
}
function robeSil(c, st, x, y, o = {}) { blit(c, silSpr(robeFig(st, { f: o.f, pose: o.pose, arm: o.arm }), o.rim, o.dark, o.side || -1), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
// a pool of light drawn with ordered dither (pseudo lighting that keeps the dot look)
function ditherLight(c, x, y, rx, ry, col, a = 0.6) {
  const spr = cached('dl' + rx + ',' + ry + col + a, () => {
    const w = rx * 2, h = ry * 2, [cv, g] = mk(w, h), im = g.createImageData(w, h), d = im.data, [r0, g0, b0] = hex(col);
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) {
      const q = Math.hypot((xx - rx) / rx, (yy - ry) / ry), v = Math.max(0, 1 - q) * a;
      if (BAYER8[(yy & 7) * 8 + (xx & 7)] < v) { const i = (yy * w + xx) * 4; d[i] = r0; d[i + 1] = g0; d[i + 2] = b0; d[i + 3] = 255; }
    }
    g.putImageData(im, 0, 0); return cv;
  });
  c.drawImage(spr, Math.round(x - rx), Math.round(y - ry));
}
// slanted shafts of light / smoke, dithered
function lightShafts(c, t, x, y, n, col, a = 0.18) { c.save(); for (let i = 0; i < n; i++) { const xx = x + i * 26 + Math.sin(t * 0.7 + i) * 4; c.globalAlpha = a * (0.6 + 0.4 * Math.sin(t * 1.3 + i * 2)); PF(c, [xx, y, xx + 10, y, xx + 60, y + 150, xx + 40, y + 150], col); } c.restore(); }
// parallax: layer offset for depth d (0 = far, 1 = near) under a camera drift of `drift` px
const plx = (drift, d) => Math.round(drift * (0.15 + d * 0.85));
