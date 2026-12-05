/* ================= 都市伝説 #012 ひとりかくれんぼ: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function shadow(c, st, x, y, o = {}) { blit(c, tintSpr(modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, k: 'sh' + (o.k || '') }), o.col || '#06060a', 'shd' + st.id + (o.k || '') + (o.arm || '') + (o.f == null ? -1 : o.f) + (o.col || '')), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, Math.round(-s.width / 2), -9); c.restore(); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 13) + ')'; for (let y = 0; y < H; y += 2) for (let xx = (y >> 1 & 1) * 2; xx < W; xx += 4) R(x, xx, y, 2, 2, c2); return cv; }), 0, 0); glow(c, 160 + Math.sin(t * 0.4) * 40, 100, 150, 90, '#f8e8b0', 0.06); }

/* ---- cast (a present-day student flat) ---- */
const AYA = { id: 'ay', top: 'sweater', coat: '#b8a8cc', pants: '#4c4c6c', shoes: '#e8e0d8', skin: '#f0d4bc', hair: '#2c1c18', hairStyle: 'long' };

/* ---- the bear "Momo": o.back (seen from behind), o.wet (dark, dripping), o.sew (red thread down the belly), o.blue (under water tint), o.lie (lying on its back) ---- */
function bear(c, x, y, s = 1, o = {}) {
  const fur = o.blue ? '#7c8ca0' : o.wet ? '#7c5c44' : '#b08c64', fur2 = o.blue ? '#5c6c84' : o.wet ? '#5c4030' : '#8c6c4c', muz = o.blue ? '#a8b4c0' : o.wet ? '#a8907c' : '#e0c8a8';
  c.save(); c.translate(x, y); c.scale(s, s); if (o.lie) c.rotate(-Math.PI / 2);
  E(c, -9, -4, 5, 4, fur2); E(c, 9, -4, 5, 4, fur2); E(c, -7, 2, 4, 3, fur2); E(c, 7, 2, 4, 3, fur2); // feet / arms
  E(c, 0, -10, 10, 11, fur); E(c, -10, -14, 4, 6, fur2); E(c, 10, -14, 4, 6, fur2); // body, arms
  E(c, 0, -27, 11, 10, fur); E(c, -9, -35, 4, 4, fur2); E(c, 9, -35, 4, 4, fur2); E(c, -9, -35, 2, 2, muz); E(c, 9, -35, 2, 2, muz);
  if (!o.back) { E(c, 0, -23, 5, 4, muz); R(c, -1, -25, 3, 2, '#1c1410'); R(c, -5, -30, 2, 3, '#0c0808'); R(c, 4, -30, 2, 3, '#0c0808'); if (o.sew) for (let k = 0; k < 5; k++) { R(c, -1, -16 + k * 3, 3, 1, '#c81818'); } }
  else { R(c, -1, -18, 2, 14, o.sew === false ? fur2 : '#c81818'); for (let k = 0; k < 4; k++) R(c, -2, -16 + k * 3, 4, 1, '#c81818'); }
  if (o.wet) { c.globalAlpha = 0.8; for (let k = 0; k < 3; k++) { const yy = fr((o.t || 0) * 0.8 + k / 3) * 10; E(c, -6 + k * 6, 2 + yy, 1, 1.5, '#8cb0d0'); } }
  c.restore();
}

/* ---- the old TV: o.on (static), o.silent (a plain blue-white glow, no static), o.back (Momo sitting in front, seen from behind) ---- */
function tv(c, x, y, t, o = {}) { R(c, x - 6, y + 34, 72, 22, '#4c3c2c'); R(c, x - 6, y + 34, 72, 3, '#6c5440'); R(c, x, y, 60, 36, '#2c2824'); R(c, x + 4, y + 4, 44, 28, '#0c0c10'); R(c, x + 51, y + 8, 5, 5, '#5c5448'); R(c, x + 51, y + 18, 5, 5, '#5c5448');
  if (o.on) { for (let i = 0; i < 110; i++) { const h = hash(i * 7 + Math.floor(t * 24) * 131); P(c, x + 4 + Math.floor(hash(i * 3 + Math.floor(t * 24)) * 44), y + 4 + Math.floor(h * 28), h > 0.5 ? '#e8e8f0' : '#8c8c98'); } c.save(); c.globalAlpha = 0.25; R(c, x + 4, y + 4, 44, 28, '#c8d0e0'); c.restore(); }
  if (o.silent) R(c, x + 4, y + 4, 44, 28, '#b8c8e0');
  if (o.on || o.silent) glow(c, x + 26, y + 18, 70, 46, '#a8c0e8', o.dark ? 0.35 : 0.15); }

/* ---- Aya's room: window + curtain (left), bed, the closet's sliding doors (centre), a wall clock, the TV (right); o.dark (lights off), o.day, o.dawn, o.tv ('on'|'silent'), o.gap (closet door open 0..1) ---- */
function room(c, t, o = {}) { const dk = !!o.dark; const wall = dk ? '#1c1c28' : o.day ? '#e8dcc8' : '#c8bca8'; R(c, 0, 0, W, H, wall); R(c, 0, 0, W, 10, dk ? '#14141c' : '#b8ac98');
  VG(c, 14, 30, 50, 56, dk ? (o.dawn ? ['#3c3c5c', '#7c6c7c', '#c8a08c'] : ['#06060c', '#0c0c18', '#141424']) : o.day ? ['#8cb0d8', '#b8cce0', '#e0e4d8'] : ['#2c3c5c', '#5c5c7c', '#8c7c8c']); R(c, 14, 30, 50, 2, '#6c5c4c'); R(c, 38, 30, 2, 56, '#6c5c4c'); for (let i = 0; i < 4; i++) R(c, 8 + i * 4, 26, 3, 66, dk ? '#3c3448' : '#c89cb0'); for (let i = 0; i < 4; i++) R(c, 58 + i * 4, 26, 3, 66, dk ? '#3c3448' : '#c89cb0');
  R(c, 130, 30, 76, 112, dk ? '#2c2834' : '#e8e0cc'); const g = Math.round((o.gap || 0) * 34); R(c, 130, 30, 38, 112, dk ? '#38343c' : '#f0e8d8'); R(c, 168 + g, 30, 38 - Math.min(38, g), 112, dk ? '#38343c' : '#f0e8d8'); if (g > 0) R(c, 168, 30, g, 112, '#0c0a0e'); for (const x0 of [130, 168 + g]) { R(c, x0, 30, 38, 2, '#8c7c64'); R(c, x0, 140, 38, 2, '#8c7c64'); R(c, x0 + 1, 82, 3, 8, '#6c5c4c'); } R(c, 128, 28, 80, 3, '#6c5440');
  if (o.clock !== false) clock(c, 236, 40, o.h == null ? 3 : o.h, o.m || 0, 9, dk);
  R(c, 0, 140, W, 50, dk ? '#18141c' : '#b89c78'); for (let i = 0; i < 6; i++) R(c, i * 56, 140, 1, 50, dk ? '#100c14' : '#a88c68');
  R(c, 6, 112, 108, 30, dk ? '#3c3848' : '#d8d0e0'); R(c, 6, 108, 108, 6, dk ? '#484458' : '#e8e4f0'); R(c, 10, 102, 30, 10, dk ? '#4c4858' : '#f0f0f8');
  tv(c, 236, 86, t, { on: o.tv === 'on', silent: o.tv === 'silent', dark: dk });
  if (dk) { c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#04040c'); c.restore(); } }
function clock(c, x, y, h, m, r = 9, dk) { E(c, x, y, r + 1, r + 1, dk ? '#3c3c44' : '#6c5c4c'); E(c, x, y, r, r, dk ? '#8c8c98' : '#f4f0e4'); const am = m / 60 * TAU, ah = (h % 12 + m / 60) / 12 * TAU; L(c, x, y, x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5, '#1c1c1c', 2); L(c, x, y, x + Math.sin(am) * r * 0.8, y - Math.cos(am) * r * 0.8, '#1c1c1c', 1); }
// a big clock face (close shot) with a digital read-out underneath
function bigClock(c, t, h, m, txt) { R(c, 0, 0, W, H, '#14141c'); glow(c, 160, 86, 80, 60, '#3c3c5c', 0.4); E(c, 160, 86, 40, 40, '#6c5c4c'); E(c, 160, 86, 37, 37, '#ece8dc'); for (let i = 0; i < 12; i++) R(c, 160 + Math.sin(i / 12 * TAU) * 31 - 1, 86 - Math.cos(i / 12 * TAU) * 31 - 1, 3, 3, '#2c2c34'); const s = (t * 6) % 60, am = (m + s / 60) / 60 * TAU, ah = (h % 12 + m / 60) / 12 * TAU, as = s / 60 * TAU; L(c, 160, 86, 160 + Math.sin(ah) * 18, 86 - Math.cos(ah) * 18, '#1c1c1c', 3); L(c, 160, 86, 160 + Math.sin(am) * 28, 86 - Math.cos(am) * 28, '#1c1c1c', 2); L(c, 160, 86, 160 + Math.sin(as) * 30, 86 - Math.cos(as) * 30, '#c81818', 1); if (txt) plate(c, 128, 132, txt, '#f8e8b0'); }

/* ---- the bathroom: tiles, the tub; o.doll (Momo under water), o.empty, o.ripple (t0 of a splash), o.dark ---- */
function bath(c, t, o = {}) { const dk = o.dark !== false; R(c, 0, 0, W, H, dk ? '#1c2028' : '#c8d4d8'); for (let y = 0; y < 140; y += 12) for (let x = (y / 12 % 2) * 6; x < W; x += 12) R(c, x, y, 11, 11, dk ? '#242a34' : '#d8e0e4'); R(c, 0, 140, W, 50, dk ? '#14181c' : '#a8b4b8');
  R(c, 70, 92, 180, 56, dk ? '#c8ccd0' : '#f0f0f0'); R(c, 76, 98, 168, 44, dk ? '#4c6c84' : '#8cb8d0'); R(c, 76, 98, 168, 3, dk ? '#8cacc4' : '#c8e0ec'); R(c, 70, 146, 180, 4, '#8c9498');
  if (o.doll) { c.save(); c.beginPath(); c.rect(76, 98, 168, 44); c.clip(); bear(c, 160, 146, 1.3, { blue: true, sew: true, lie: false }); c.globalAlpha = 0.35; R(c, 76, 98, 168, 44, '#4c7c9c'); c.restore(); }
  for (let i = 0; i < 4; i++) { const x = 90 + i * 40 + Math.sin(t * 0.8 + i) * 6; R(c, x, 100, 10, 1, '#a8c8dc'); }
  if (o.ripple != null && t > o.ripple) { const k = t - o.ripple; for (let r = 0; r < 3; r++) { const rr = (k * 30 + r * 10) % 60; c.save(); c.globalAlpha = Math.max(0, 0.6 - rr / 80); c.strokeStyle = '#c8e0f0'; c.beginPath(); c.ellipse(160, 108, rr, rr / 5, 0, 0, TAU); c.stroke(); c.restore(); } }
  if (dk) glow(c, 160, 60, 140, 60, '#3c4c6c', 0.2); }

/* ---- inside the closet: futons, the slit of TV light (o.slit 0..1, o.block 0..1 a shadow across it), Aya crouching with the cup (o.phone phone glow, o.cupShake) ---- */
function closetIn(c, t, o = {}) { R(c, 0, 0, W, H, '#08070c'); R(c, 20, 36, 120, 30, '#1c1a24'); R(c, 20, 66, 120, 6, '#14121a'); R(c, 24, 72, 112, 26, '#201c28'); R(c, 0, 128, W, 62, '#0c0a10');
  const sl = o.slit == null ? 1 : o.slit; if (sl > 0) { const col = o.slitCol || '#a8c0e8'; c.save(); c.globalAlpha = 0.85 * sl; R(c, 236, 20, 3, 150, col); c.globalAlpha = 0.18 * sl; PF(c, [236, 150, 239, 150, 300, 190, 190, 190], col); c.restore(); if (o.block) { c.save(); c.globalAlpha = Math.min(1, o.block); R(c, 234, 40 + (1 - o.block) * 40, 7, 110, '#06050a'); c.restore(); } }
  // Aya hugging her knees (side view, facing the slit), lit faintly from the gap or the phone
  const by = 140 + Math.round(Math.sin(t * 2.2) * 0.6), sk = o.phone ? '#f0d8c4' : '#a8a0b0', sw = o.phone ? '#b8a8cc' : '#5c5870', pn = o.phone ? '#4c4c6c' : '#2c2c3c', hr = '#1c1418';
  c.save(); c.translate(150, by); c.scale(1.4, 1.4);
  E(c, -2, -14, 12, 14, sw); R(c, -14, -36, 9, 26, hr); E(c, 8, -10, 11, 9, pn); R(c, 14, -6, 8, 6, pn); R(c, 18, -2, 7, 3, '#1c1c24');
  E(c, 0, -34, 9, 10, hr); E(c, 5, -33, 5.5, 7, sk); R(c, -6, -42, 12, 6, hr); R(c, 7, -35, 2, 2, '#1c1410'); R(c, 9, -30, 2, 1, o.phone ? '#c07070' : '#6c5c64');
  E(c, 10, -18, 9, 4, sw); E(c, 18, -18, 3, 3, sk);
  const sh = o.cupShake ? Math.sin(t * 30) * 0.6 : 0; R(c, 16 + sh, -27, 7, 9, '#a8b8c8'); R(c, 17 + sh, -24, 5, 5, '#d0e0ec');
  c.restore();
  if (o.phone) { R(c, 178, by - 46, 8, 13, '#1c1c24'); R(c, 179, by - 45, 6, 10, '#d8e8ff'); glow(c, 176, by - 40, 50, 40, '#a8c0f0', 0.35); } }

/* ---- the phone screen (close shot): o.msgs [[who, text]], o.n shown, time read-out ---- */
function phoneScr(c, t, o = {}) { R(c, 0, 0, W, H, '#06060a'); glow(c, 160, 90, 110, 80, '#5c6c9c', 0.3); R(c, 66, 16, 188, 170, '#1c1c24'); R(c, 72, 28, 176, 150, '#e8ecf4'); R(c, 72, 28, 176, 14, '#5c7cbc'); TX(c, o.title || 'リナ', 78, 27, '#ffffff', 12, null); if (o.time) TX(c, o.time, 214, 27, '#ffffff', 12, null);
  (o.msgs || []).slice(0, o.n == null ? 99 : o.n).forEach(([who, s], i) => { const w = Math.min(166, textSpr(s, 12, '#000').width + 10), x = who === 'me' ? 244 - w : 76, y = 50 + i * 22; R(c, x, y, w, 17, who === 'me' ? '#a8e090' : '#ffffff'); R(c, x, y + 16, w, 1, '#b8bcc8'); TX(c, s, x + 5, y + 2, '#1c1c24', 12, null); }); }

/* ---- a board of old posts (the 2007 bulletin board), the scrolling bars of text ---- */
function bbs(c, t, k = 0) { R(c, 0, 0, W, H, '#1c1c24'); R(c, 40, 20, 240, 140, '#3c3c44'); R(c, 46, 26, 228, 120, '#f0ecd8'); R(c, 46, 26, 228, 12, '#8c2c2c'); TX(c, '掲示板', 52, 25, '#ffffff', 12, null); const off = (t * 6) % 14; c.save(); c.beginPath(); c.rect(46, 40, 228, 106); c.clip(); for (let i = 0; i < 9; i++) { const y = 44 + i * 14 - off; R(c, 52, y, 30, 3, '#3c7c3c'); R(c, 88, y, 60 + hash(i * 5) * 110, 3, '#6c6c6c'); R(c, 60, y + 6, 40 + hash(i * 9) * 140, 2, '#9c9c9c'); } c.restore(); R(c, 140, 160, 40, 10, '#2c2c34'); }

/* ---- cardboard box (o.lid 0..1 closed), o.shake ---- */
function box(c, x, y, t, o = {}) { const sh = o.shake ? Math.round(Math.sin(t * 40) * 1) : 0; R(c, x + sh, y - 34, 60, 34, '#a8844c'); R(c, x + sh, y - 34, 60, 3, '#8c6c3c'); R(c, x + 26 + sh, y - 34, 8, 34, '#c8a870'); }
// scissors (closed), angle a
function scissors(c, x, y, a = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); R(c, 0, -1, 26, 3, '#c8ccd4'); R(c, 0, 1, 26, 1, '#8c9098'); E(c, -6, -3, 5, 3, '#c81818'); E(c, -6, 4, 5, 3, '#c81818'); E(c, -6, -3, 2.5, 1.5, '#0c0c10'); E(c, -6, 4, 2.5, 1.5, '#0c0c10'); c.restore(); }
function saltCup(c, x, y, s = 1) { R(c, x - 5 * s, y - 14 * s, 10 * s, 14 * s, '#c8d4e0'); R(c, x - 4 * s, y - 10 * s, 8 * s, 9 * s, '#e8f0f8'); R(c, x - 5 * s, y - 14 * s, 10 * s, 1, '#f4f8fc'); }
// a wet footprint
function wetPrint(c, x, y, a = 1, flip) { c.save(); c.globalAlpha = a; E(c, x, y, 4, 2.4, '#6c8cac'); E(c, x + (flip ? -5 : 5), y - 3, 1.6, 1.4, '#6c8cac'); E(c, x, y, 2, 1.2, '#8cacc8'); c.restore(); }

/* ---- portraits ---- */
function ayaFace(o = {}) { return SPR('ayF' + (o.blink || 0) + (o.fear ? 'f' : ''), 48, 48, c => { const sk = '#f0d4bc', sk2 = '#ccae94'; PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#b8a8cc'); PF(c, [16, 38, 24, 43, 32, 38], '#a898bc'); E(c, 24, 20, 14, 14, '#2c1c18'); R(c, 10, 22, 6, 24, '#2c1c18'); R(c, 32, 22, 6, 24, '#2c1c18'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); PF(c, [13, 19, 15, 10, 24, 7, 33, 10, 35, 19, 26, 12, 20, 14], '#2c1c18'); L(c, 16, o.fear ? 15 : 16, 21, 16, '#3c2820'); L(c, 27, 16, 32, o.fear ? 15 : 16, '#3c2820'); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, o.fear ? 4 : 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, '#3c2418'); } L(c, 24, 21, 23, 25, sk2); if (o.fear) R(c, 22, 28, 4, 3, '#5c2c2c'); else R(c, 21, 29, 6, 1, '#c86060'); }); }
function rinaFace(o = {}) { return SPR('rnF' + (o.blink || 0), 48, 48, c => { const sk = '#f0d4bc', sk2 = '#ccae94'; PF(c, [3, 48, 9, 38, 39, 38, 45, 48], '#e8a85c'); for (let k = 0; k < 7; k++) E(c, 10 + k * 5, 14 + (k % 2) * 3, 5, 6, '#8c5c34'); E(c, 12, 26, 5, 7, '#8c5c34'); E(c, 36, 26, 5, 7, '#8c5c34'); R(c, 20, 31, 8, 8, sk2); E(c, 24, 22, 10.5, 12.5, sk2); E(c, 23.5, 21.5, 10, 12, sk); PF(c, [14, 16, 18, 10, 30, 10, 34, 16, 28, 13, 20, 13], '#8c5c34'); L(c, 16, 16, 21, 16, '#6c4424'); L(c, 27, 16, 32, 16, '#6c4424'); for (const x0 of [16, 27]) { if (o.blink === 2) { L(c, x0, 20, x0 + 5, 20, '#2c1c14'); continue; } R(c, x0, 19, 5, 3, '#f4f0ec'); R(c, x0 + 2, 19, 2, 3, '#4c2c1c'); } L(c, 24, 21, 23, 25, sk2); R(c, 21, 29, 6, 1, '#d86c6c'); }); }
// the voice from the closet: only darkness, a box edge and two button eyes
function koeFace(o = {}) { return SPR('koF', 48, 48, c => { R(c, 0, 0, 48, 48, '#06050a'); R(c, 6, 30, 36, 18, '#2c2418'); R(c, 6, 30, 36, 2, '#4c3c28'); E(c, 24, 26, 14, 12, '#1c1410'); E(c, 13, 16, 4, 4, '#1c1410'); E(c, 35, 16, 4, 4, '#1c1410'); R(c, 18, 24, 3, 3, '#e8e8f0'); R(c, 27, 24, 3, 3, '#e8e8f0'); }); }
const PORTRAITS = { aya: p => withMouth('pmay', ayaFace({ blink: p.blink, fear: !['A1'].includes(p.id) }), p, 24, 29), rina: p => withMouth('pmrn', rinaFace({ blink: p.blink }), p, 24, 29), koe: p => koeFace({}) };
