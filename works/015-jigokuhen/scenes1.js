/* ================= 文庫 #015 地獄変: helpers, cast, places, props & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 4) % 4;

/* ---- cast (Heian court) ---- */
const YOSHI = { id: 'yo', spk: 'yoshi', robe: '#5c4c34', robe2: '#4c3c28', trim: '#a89878', sash: '#2c2418', skin: '#d8b890', skin2: '#b0906c', hair: '#8c8c88', hat: 'eboshi' };
const MUSUME = { id: 'mu', spk: 'musume', robe: '#c83c4c', robe2: '#a82c3c', trim: '#f8d8dc', sash: '#e8a8b8', skin: '#f8e8dc', skin2: '#dcc4b8', hair: '#0c0c14', female: true, long: true };
const MUSUME_C = { id: 'mc', spk: 'musume', robe: '#f0c8d0', robe2: '#d8a8b4', trim: '#f8f0f0', sash: '#c84858', skin: '#f8e8dc', skin2: '#dcc4b8', hair: '#0c0c14', female: true, long: true }; // in the carriage: cherry-blossom karaginu
const OTONO = { id: 'ot', spk: 'otono', robe: '#e8e4f0', robe2: '#c8c0dc', trim: '#7c5c9c', sash: '#4c3c6c', skin: '#f0d8c0', skin2: '#d0b498', hair: '#1c1c24', hat: 'eboshi' };
const WAKA = { id: 'wk', spk: 'waka', robe: '#7cacd8', robe2: '#5c8cbc', trim: '#e8f0f8', sash: '#2c4c7c', skin: '#f4dcc4', skin2: '#d4b8a0', hair: '#1c1c24', hat: 'eboshi' };
const DESHI = { id: 'de', spk: 'deshi', robe: '#7c7c84', robe2: '#6c6c74', trim: '#b8b8c0', sash: '#3c3c44', skin: '#e8c8a8', skin2: '#c8a484', hair: '#1c1c24', hat: 'bun', hatCol: '#3c3c44' };
const KOZO = { id: 'kz', robe: '#8c8c74', robe2: '#7c7c64', trim: '#c8c8b0', sash: '#4c4c3c', skin: '#ecd0b4', skin2: '#c8ac90', hair: '#1c1c24' }; // the young pupil
const SOZU = { id: 'so', spk: 'sozu', robe: '#2c2c34', robe2: '#1c1c24', trim: '#c89c48', sash: '#a87c34', skin: '#e0c0a0', skin2: '#c09c7c', hair: '#c8a888' };
const NARR = { id: 'na', robe: '#6c5c44', robe2: '#5c4c38', trim: '#c8b898', sash: '#3c3024', skin: '#e4c4a4', skin2: '#c4a484', hair: '#1c1c24', hat: 'eboshi' }; // the servant who tells the story
const SHICHO = { id: 'sc', robe: '#e8e4dc', robe2: '#c8c4bc', trim: '#a8a49c', sash: '#5c5c54', skin: '#d8b090', skin2: '#b89070', hair: '#1c1c24', hat: 'eboshi' };
const NYOBO = { id: 'ny', robe: '#7c9c5c', robe2: '#5c7c44', trim: '#f0e8c8', sash: '#c8a858', skin: '#f8e8dc', skin2: '#dcc4b8', hair: '#0c0c14', female: true, long: true };

/* ---- places ---- */
// the Horikawa mansion: raised veranda, pillars, bamboo blinds; o.time 'day' | 'dusk' | 'night'; o.inside: the hall seen from the garden is replaced by the inner floor
function palace(c, t, o = {}) {
  const tm = o.time || 'day';
  const sky = { day: ['#7cacdc', '#a8cce8', '#d8e8f0'], dusk: ['#2c2c54', '#7c4c5c', '#d8885c'], night: ['#06060e', '#0c0c1c', '#141c2c'] }[tm];
  VG(c, 0, 0, W, 120, sky);
  if (tm === 'night' && !o.moonless) { glow(c, 270, 26, 30, 22, '#e8e4d0', 0.2); E(c, 270, 26, 7, 7, '#e8e4d0'); }
  const wood = tm === 'night' ? '#2c2018' : '#6c4c34', wood2 = tm === 'night' ? '#1c140c' : '#4c3424', roof = tm === 'night' ? '#141418' : '#3c3c44';
  PF(c, [-10, 40, 160, 6, 330, 40, 330, 52, -10, 52], roof); R(c, -10, 52, 340, 4, wood2);
  R(c, 0, 56, W, 64, tm === 'night' ? '#140e0a' : '#3c2c20');
  for (let i = 0; i < 6; i++) { const x = 20 + i * 58; R(c, x, 56, 7, 70, wood); R(c, x + 5, 56, 2, 70, wood2); }
  for (let i = 0; i < 5; i++) { const x = 27 + i * 58, hb = 30 + (i % 2) * 6; R(c, x, 58, 51, hb, tm === 'night' ? '#3c4c2c' : '#a8b878'); for (let y = 60; y < 58 + hb; y += 3) R(c, x, y, 51, 1, tm === 'night' ? '#2c3c24' : '#8c9c5c'); R(c, x, 56, 51, 3, '#7c1c1c'); R(c, x + 24, 58 + hb, 2, 8, '#c83c3c'); }
  R(c, 0, 120, W, 8, wood); R(c, 0, 126, W, 3, wood2); for (let x = 0; x < W; x += 16) R(c, x, 120, 1, 6, wood2);
  for (let i = 0; i < 12; i++) R(c, i * 28 + 6, 129, 3, 14, wood2);
  R(c, 0, 140, W, 50, tm === 'night' ? '#2c2c34' : '#d8d4c8'); for (let i = 0; i < 40; i++) R(c, (i * 37) % W, 144 + (i * 13) % 44, 2, 1, tm === 'night' ? '#3c3c44' : '#b8b4a8');
  if (o.ume) { L(c, 300, 140, 286, 100, '#3c2418', 3); L(c, 290, 110, 270, 94, '#3c2418', 2); for (let i = 0; i < 9; i++) E(c, 266 + (i * 11) % 30, 92 + (i * 7) % 24, 2, 2, '#e85c6c'); }
}
// the inner hall: floor boards, a raised dais (tatami) with the lord, blinds behind; o.dark
function hall(c, t, o = {}) {
  const d = o.dark ? 0.5 : 0;
  R(c, 0, 0, W, H, '#2c2018');
  for (let i = 0; i < 4; i++) { const x = 10 + i * 100; R(c, x, 0, 9, 140, '#5c4030'); R(c, x + 7, 0, 2, 140, '#3c2a1c'); }
  for (let i = 0; i < 3; i++) { const x = 19 + i * 100; R(c, x, 8, 91, 58, '#8c9c64'); for (let y = 10; y < 66; y += 3) R(c, x, y, 91, 1, '#6c7c4c'); R(c, x, 6, 91, 3, '#7c1c1c'); R(c, x + 44, 66, 2, 10, '#c83c3c'); }
  R(c, 0, 128, W, 62, '#6c4c34'); for (let y = 132; y < 190; y += 7) R(c, 0, y, W, 1, '#4c3424');
  if (o.dais) { R(c, 190, 112, 130, 20, '#a8a070'); R(c, 190, 112, 130, 3, '#2c2c24'); R(c, 190, 129, 130, 3, '#2c2c24'); for (let x = 196; x < 320; x += 6) R(c, x, 115, 1, 14, '#8c8458'); }
  if (o.lamp) { const [lx, ly] = o.lamp; R(c, lx - 1, ly, 2, 40, '#2c2018'); E(c, lx, ly, 4, 2, '#3c2c1c'); flame(c, lx, ly - 1, 2, t, 3); glow(c, lx, ly - 4, 50, 40, '#f8c878', 0.18); }
  dim(c, d);
}
// the painter's room: shut doors, scrolls, paint dishes, a lamp; o.screen: the hell screen on the right at progress 0..1
function studio(c, t, o = {}) {
  VG(c, 0, 0, W, 130, ['#2c2016', '#3c2c1e', '#4c3828']); for (let x = 0; x < W; x += 40) R(c, x, 0, 3, 150, '#24180e');
  R(c, 30, 20, 80, 70, '#5c4c34'); for (let i = 0; i < 6; i++) R(c, 32, 24 + i * 11, 76, 1, '#4c3c28'); for (let i = 0; i < 4; i++) R(c, 30 + i * 26, 20, 2, 70, '#2c2018'); // shut sliding doors
  R(c, 0, 128, W, 62, '#6c5038'); for (let y = 132; y < 190; y += 7) R(c, 0, y, W, 1, '#4c3828');
  for (let i = 0; i < 5; i++) { E(c, 40 + i * 12, 150, 5, 2, '#c8c0b0'); E(c, 40 + i * 12, 149, 3, 1, ['#c82c2c', '#2c2c8c', '#e8c838', '#2c7c3c', '#141414'][i]); }
  R(c, 20, 156, 40, 4, '#e8e0c8'); L(c, 64, 152, 76, 144, '#5c3c24', 2);
  if (o.screen != null) hellScreen(c, 168, 40, 144, 86, t, { k: o.screen, gap: o.gap });
  const lx = o.lampX || 130; R(c, lx - 1, 98, 2, 42, '#2c2018'); E(c, lx, 98, 4, 2, '#3c2c1c'); flame(c, lx, 97, 2, t, 1); glow(c, lx, 94, 70, 50, '#f8c878', 0.2);
  if (o.red) { c.save(); c.globalAlpha = o.red; c.fillStyle = '#5c0c0c'; c.fillRect(0, 0, W, H); c.restore(); }
}
// the folding hell screen: k = how much is painted (0..1); o.gap: the empty space where the carriage should be; o.car: draw the falling carriage
function hellScreen(c, x, y, w, h, t, o = {}) {
  const k = o.k == null ? 1 : o.k, n = 6, pw = w / n;
  R(c, x - 3, y - 3, w + 6, h + 6, '#2c1c10'); R(c, x, y, w, h, '#e8dcc0');
  c.save(); c.beginPath(); c.rect(x, y, w * k, h); c.clip();
  VG(c, x, y, w, h, ['#5c0c0c', '#a82c14', '#e85c1c']);
  for (let i = 0; i < 9; i++) flame(c, x + 6 + (i * 37) % (w - 10), y + h - 2, 3 + (i % 3), t * 0.6, i + 4);
  for (let i = 0; i < 4; i++) { const sx = x + 10 + i * (w / 4); PF(c, [sx, y + h - 2, sx + 6, y + h * 0.45, sx + 12, y + h - 2], '#3c3c44'); for (let j = 0; j < 3; j++) R(c, sx + 4 + j * 2, y + h * 0.5 + j * 8, 1, 4, '#c8c8d0'); } // the mountains of swords
  for (let i = 0; i < 14; i++) { const fx = x + 8 + (i * 29) % (w - 16), fy = y + 22 + (i * 17) % (h - 34); R(c, fx, fy, 2, 4, i % 3 ? '#f0d8c0' : '#2c2c34'); P(c, fx, fy - 1, '#141414'); } // sinners
  for (let i = 0; i < 5; i++) { const gx = x + 18 + (i * 53) % (w - 30), gy = y + h * 0.55 + (i % 2) * 14; E(c, gx, gy, 3, 5, i % 2 ? '#3c1c14' : '#5c2c1c'); E(c, gx, gy - 7, 3, 3, i % 2 ? '#3c1c14' : '#5c2c1c'); P(c, gx - 3, gy - 10, '#e8e0c8'); P(c, gx + 3, gy - 10, '#e8e0c8'); L(c, gx + 3, gy - 3, gx + 9, gy - 9, '#2c2c34', 1); } // horse-headed and ox-headed wardens
  for (let i = 0; i < 10; i++) { const fx = x + 12 + (i * 41) % (w - 24), fy = y + h * 0.7 + (i * 7) % 16; E(c, fx, fy, 2, 3, '#f0d8c0'); L(c, fx - 2, fy - 1, fx - 4, fy - 5, '#f0d8c0'); L(c, fx + 2, fy - 1, fx + 4, fy - 5, '#f0d8c0'); E(c, fx, fy - 4, 1.6, 1.6, '#f0d8c0'); } // sinners fleeing, arms up
  R(c, x + 3, y + 4, 18, 10, '#2c2c34'); for (let i = 0; i < 4; i++) R(c, x + 5 + i * 4, y + 6, 2, 5, '#c8a848'); // the ten kings in a corner
  if (o.car) { const cx = x + w * 0.5, cy = y + h * 0.36 + Math.sin(t) * 1; c.save(); c.translate(cx, cy); c.rotate(-0.3); R(c, -11, -7, 22, 13, '#141418'); PF(c, [-13, -7, 0, -13, 13, -7], '#c8b888'); E(c, 6, 7, 6, 6, '#3c2c1c'); E(c, 6, 7, 3, 3, '#141418'); for (let i = 0; i < 5; i++) flame(c, -10 + i * 5, -10, 2, t, i + 9); c.restore(); }
  c.restore();
  if (o.gap) { E(c, x + w * 0.5, y + h * 0.36, 18, 12, '#e8dcc0'); L(c, x + w * 0.5 - 14, y + h * 0.36, x + w * 0.5 + 14, y + h * 0.36, '#c8bca0'); }
  for (let i = 1; i < n; i++) R(c, x + i * pw, y, 1, h, DA('#2c1c10', 0.7));
}
// the ox carriage of palm-leaf thatch (檳榔毛の車): o.blind 0..1 raised; o.burn 0..1; o.chain shows the bound lady behind the raised blind
function gissha(c, x, y, t, o = {}) {
  const bl = o.blind || 0, bu = o.burn || 0;
  L(c, x + 40, y - 6, x + 92, y + 4, '#2c1c10', 3); L(c, x + 40, y - 12, x + 92, y - 4, '#2c1c10', 3); R(c, x + 88, y - 6, 4, 12, '#2c1c10'); // shafts on the stand, no ox
  R(c, x - 40, y - 52, 80, 42, '#1c1414'); R(c, x - 40, y - 52, 80, 3, '#3c2c24');
  PF(c, [x - 46, y - 52, x - 30, y - 66, x + 30, y - 66, x + 46, y - 52], '#c8b888'); for (let i = 0; i < 10; i++) L(c, x - 40 + i * 9, y - 52, x - 28 + i * 7, y - 65, '#a89868');
  const by0 = y - 48, bh = 34;
  R(c, x - 10, by0, 48, bh, '#0c0c10');
  if (bl > 0.1 && o.inside) { c.save(); c.beginPath(); c.rect(x - 10, by0, 48, bh); c.clip(); o.inside(c, x + 14, by0 + bh); c.restore(); }
  R(c, x - 10, by0, 48, bh * (1 - bl), '#4c7c5c'); for (let yy = by0; yy < by0 + bh * (1 - bl); yy += 3) R(c, x - 10, yy, 48, 1, '#3c6c4c'); R(c, x - 10, by0 + bh * (1 - bl) - 2, 48, 2, '#2c4c3c');
  E(c, x - 22, y - 6, 18, 18, '#2c1c10'); E(c, x - 22, y - 6, 15, 15, '#1c140c'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + (o.spin || 0); L(c, x - 22, y - 6, x - 22 + Math.cos(a) * 15, y - 6 + Math.sin(a) * 15, '#3c2c1c'); } E(c, x - 22, y - 6, 3, 3, '#5c4c3c');
  if (bu > 0) {
    c.save(); c.globalAlpha = 0.5 * bu; R(c, x - 40, y - 66, 80, 56, '#f86820'); c.restore();
    for (let i = 0; i < 24 * bu; i++) { const fy = hash(i * 11 + 3); flame(c, x - 46 + hash(i * 7 + 1) * 94, y - 2 - fy * 62, (7 - fy * 3) + hash(i) * 6 * bu, t, i); }
    glow(c, x, y - 40, 90 * bu, 70 * bu, '#f86830', 0.35);
  }
}
// torches held by the servants
function torch(c, x, y, t, i = 0) { L(c, x, y, x + 2, y - 16, '#3c2418', 2); flame(c, x + 2, y - 16, 3, t, i); glow(c, x + 2, y - 22, 26, 20, '#f8a040', 0.18); }
// the night garden of the villa (雪解の御所): darkness, patches of old snow, a veranda on the left
function villa(c, t, o = {}) {
  R(c, 0, 0, W, H, '#040408'); VG(c, 0, 0, W, 90, ['#020206', '#06060e', '#0c0c18']);
  for (let i = 0; i < 6; i++) PF(c, [i * 60 - 20, 90, i * 60 + 20, 50 + (i % 2) * 10, i * 60 + 60, 90], '#06080c');
  R(c, 0, 90, W, 100, '#141418'); for (let i = 0; i < 9; i++) E(c, (i * 53 + 20) % W, 150 + (i * 17) % 34, 14 + (i % 3) * 6, 3, '#4c4c58');
  R(c, 0, 60, 70, 56, '#140e0a'); PF(c, [-10, 64, 30, 40, 90, 64], '#0c0c10'); R(c, 0, 112, 84, 6, '#2c2018'); for (let i = 0; i < 3; i++) R(c, 6 + i * 30, 66, 5, 50, '#2c2018');
  R(c, 8, 70, 60, 26, '#3c4c2c'); for (let y = 72; y < 96; y += 3) R(c, 8, y, 60, 1, '#2c3c24');
}
// a hundred demons' night parade (silhouettes drifting); a = opacity
function hyakki(c, t, a = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < 7; i++) { const x = ((i * 53 + t * 18) % 380) - 30, y = 150 + Math.sin(t * 2 + i) * 2; E(c, x, y - 12, 6 + (i % 3) * 2, 10, '#1c1424'); E(c, x + 2, y - 26, 5, 5, '#1c1424'); if (i % 2) { L(c, x - 2, y - 30, x - 4, y - 36, '#1c1424', 2); L(c, x + 5, y - 30, x + 7, y - 36, '#1c1424', 2); } R(c, x - 1, y - 27, 2, 1, '#e8d850'); R(c, x + 3, y - 27, 2, 1, '#e8d850'); } c.restore(); }
// a temple gate at night (the painting that weeps)
function gate(c, t) { R(c, 0, 0, W, H, '#06060c'); glow(c, 260, 30, 26, 20, '#e8e4d0', 0.18); R(c, 60, 40, 200, 12, '#2c1c14'); PF(c, [40, 42, 160, 14, 280, 42], '#141418'); for (const x of [80, 230]) R(c, x, 52, 12, 88, '#3c241c'); R(c, 92, 60, 138, 60, '#1c140e'); R(c, 100, 66, 122, 48, '#3c3428'); for (let i = 0; i < 3; i++) { R(c, 116 + i * 34, 76, 8, 24, '#5c5444'); E(c, 120 + i * 34, 74, 4, 4, '#5c5444'); } R(c, 0, 140, W, 50, '#141418'); }
// the monkey 良秀: o.pose 'sit' | 'bow' | 'leap' | 'run' | 'pull'; red cord and golden bell
function monkey(c, x, y, t, o = {}) {
  const p = o.pose || 'sit', fur = '#8c6438', fur2 = '#6c4c2c', face = '#e88878';
  c.save(); c.translate(Math.round(x), Math.round(y)); if (o.flip) c.scale(-1, 1);
  if (p === 'leap') { c.rotate(-0.5); E(c, 0, -8, 9, 6, fur); E(c, 9, -12, 5, 5, fur); E(c, 11, -12, 3, 3, face); L(c, -8, -6, -16, -2, fur2, 2); L(c, -2, -4, -8, 4, fur2, 2); L(c, 4, -12, 12, -20, fur2, 2); R(c, 6, -8, 4, 1, '#c81818'); E(c, 8, -6, 1.6, 1.6, '#f8d848'); c.restore(); return; }
  const bow = p === 'bow' ? 5 : 0, hop = p === 'run' ? Math.abs(Math.sin(t * 10)) * 3 : 0;
  E(c, 0, -8 - hop, 7, 8 - bow * 0.3, fur); E(c, 0, -7 - hop, 4, 5, '#c8a078');
  const hx = bow ? 6 : 1, hy = -18 + bow * 1.6 - hop; E(c, hx, hy, 5, 5, fur); E(c, hx + 1, hy + 1, 3.2, 3, face); P(c, hx, hy, '#141414'); P(c, hx + 2, hy, '#141414');
  R(c, hx - 3, hy + 4, 6, 1, '#c81818'); const ring = (o.ring && Math.floor(t * 8) % 2) ? 1 : 0; E(c, hx, hy + 6 + ring, 1.8, 1.8, '#f8d848'); P(c, hx, hy + 7 + ring, '#a88818');
  if (bow) { L(c, 2, -4, 10, 0, fur2, 2); L(c, -2, -4, 6, 0, fur2, 2); }
  else if (p === 'pull') { L(c, 2, -10, 12, -6, fur2, 2); }
  else { L(c, 3, -6, 5, 0, fur2, 2); L(c, -3, -6, -4, 0, fur2, 2); }
  L(c, -6, -4, -12, -10 + Math.sin(t * 3) * 2, fur2, 2);
  c.restore();
}
// the horned owl (耳木兎): o.fly
function owl(c, x, y, t, o = {}) { const w = o.fly ? Math.sin(t * 16) * 8 : 0; c.save(); c.translate(x, y); E(c, 0, 0, 7, 9, '#7c6444'); E(c, 0, 2, 4, 6, '#c8b088'); PF(c, [-6, -6, -5, -14, -2, -8], '#5c4c34'); PF(c, [6, -6, 5, -14, 2, -8], '#5c4c34'); E(c, -3, -4, 2.6, 2.6, '#f8d838'); E(c, 3, -4, 2.6, 2.6, '#f8d838'); P(c, -3, -4, '#141414'); P(c, 3, -4, '#141414'); PF(c, [-1, -2, 1, -2, 0, 1], '#3c2c1c'); if (o.fly) { PF(c, [-6, -2, -22, -8 - w, -16, 4], '#6c5434'); PF(c, [6, -2, 22, -8 - w, 16, 4], '#6c5434'); } c.restore(); }
function snake(c, x, y, t, len = 60) { for (let i = 0; i < len; i += 3) { const yy = y + Math.sin(i * 0.15 + t * 3) * 3; R(c, x + i, yy, 4, 4, i % 9 < 3 ? '#1c1c1c' : '#2c2c2c'); } E(c, x + len + 2, y + Math.sin(len * 0.15 + t * 3) * 3 + 1, 4, 3, '#1c1c1c'); P(c, x + len + 3, y + Math.sin(len * 0.15 + t * 3) * 3, '#c81818'); }
// a pupil lying bound in chains
function chained(c, x, y) { E(c, x, y - 6, 26, 7, '#7c7c84'); E(c, x + 26, y - 8, 6, 6, '#e8c8a8'); R(c, x + 22, y - 14, 10, 3, '#1c1c24'); for (let i = 0; i < 7; i++) { const cx = x - 20 + i * 7; R(c, cx - 1, y - 13, 3, 14, '#9c9ca4'); R(c, cx, y - 12, 1, 12, '#5c5c64'); } }
// the small mossy grave stone
function grave(c, t) { VG(c, 0, 0, W, 120, ['#3c4c5c', '#6c7c84', '#8c949c']); R(c, 0, 120, W, 70, '#3c4c2c'); for (let i = 0; i < 40; i++) { const x = (i * 23) % W, y = 124 + (i * 37) % 60; L(c, x, y, x + Math.sin(t + i) * 2, y - 7, '#5c6c3c'); } R(c, 150, 92, 22, 40, '#7c7c74'); PF(c, [150, 92, 161, 86, 172, 92], '#7c7c74'); R(c, 150, 92, 4, 40, '#5c5c54'); for (let i = 0; i < 12; i++) R(c, 150 + (i * 7) % 22, 100 + (i * 11) % 32, 3, 2, i % 2 ? '#4c6c3c' : '#5c7c44'); E(c, 161, 132, 20, 4, '#2c3c24'); }
// the halo over the rapt painter
function halo(c, x, y, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a * (0.7 + 0.2 * Math.sin(t * 3)); c.strokeStyle = '#f8e8a0'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 18, 18, 0, 0, TAU); c.stroke(); c.globalAlpha = a * 0.3; c.lineWidth = 8; c.beginPath(); c.ellipse(x, y, 22, 22, 0, 0, TAU); c.stroke(); c.restore(); }

/* ---- portraits (48x48) ---- */
// one Heian face builder; o: sk, sk2, cloth, collar, hair ('eboshi' | 'long' | 'bun' | 'shaved'), hairCol, brow ('sharp' | 'gentle' | 'heavy' | 'brash'), eye ('sharp' | 'gentle' | 'small'), lip, gaunt, wrinkles, mous, wide, cheek
function heianFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : 12;
    if (o.hair === 'long') PF(c, [8, 48, 7, 22, 13, 7, 35, 7, 41, 22, 40, 48], hc);
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar) { PF(c, [16, 37, 24, 47, 32, 37], o.collar[0]); if (o.collar[1]) PF(c, [19, 37, 24, 43, 29, 37], o.collar[1]); }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.gaunt) { L(c, 15, 24, 18, 32, '#8c6c4c', 2); L(c, 33, 24, 30, 32, '#8c6c4c', 2); L(c, 16, 21, 20, 22, '#9c7c5c'); L(c, 28, 22, 32, 21, '#9c7c5c'); R(c, 12, 12, 3, 8, '#a8a8a0'); R(c, 33, 12, 3, 8, '#a8a8a0'); }
    if (o.hair === 'eboshi') { R(c, 13, 8, 22, 5, hc === '#141418' ? '#2c2c30' : hc); PF(c, [12, 11, 36, 11, 34, 3, 27, 0, 14, 2], '#141418'); L(c, 12, 11, 36, 11, '#3c3c44'); P(c, 20, 4, '#3c3c48'); }
    else if (o.hair === 'long') { PF(c, [12, 22, 15, 9, 33, 9, 36, 22, 31, 12, 17, 12], hc); L(c, 24, 9, 24, 12, sk2); }
    else if (o.hair === 'bun') { R(c, 13, 8, 22, 5, hc); E(c, 24, 4, 5, 4, hc); R(c, 21, 7, 6, 1, '#5c5c64'); }
    else if (o.hair === 'shaved') { E(c, 24, 11, 11, 5, sk); E(c, 24, 10, 9, 3, DA(sk2, 0.5)); }
    E(c, 11.5 - (o.wide ? 1 : 0), 22, 2, 3, sk2); E(c, 36.5 + (o.wide ? 1 : 0), 22, 2, 3, sk2);
    const by = o.hair === 'long' ? 16 : 15;
    if (o.brow === 'sharp') { L(c, 15, by, 21, by + 2, '#2c2420', 2); L(c, 27, by + 2, 33, by, '#2c2420', 2); }
    else if (o.brow === 'heavy') { L(c, 14, by, 21, by + 1, '#141418', 2); L(c, 27, by + 1, 34, by, '#141418', 2); }
    else if (o.brow === 'brash') { L(c, 15, by + 1, 21, by - 1, '#141418', 2); L(c, 27, by - 1, 33, by + 1, '#141418', 2); }
    else if (o.brow === 'grey') { L(c, 15, by, 21, by, '#a8a8a0', 2); L(c, 27, by, 33, by, '#a8a8a0', 2); }
    else { L(c, 16, by, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 32, by, '#3c3030'); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.eye === 'sharp') { R(c, x0, ey, 5, 2, '#f0e8dc'); R(c, x0 + 2, ey, 2, 2, '#141010'); L(c, x0, ey - 1, x0 + 4, ey - 1, '#2c2020'); }
      else if (o.eye === 'small') { R(c, x0 + 1, ey, 3, 2, '#141010'); L(c, x0, ey + 2, x0 + 4, ey + 2, sk2); }
      else { L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0'); }
    }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); L(c, 18, 11, 30, 11, sk2); }
    if (o.mous) { L(c, 19, 28, 23, 27, '#1c1c24'); L(c, 25, 27, 29, 28, '#1c1c24'); }
    if (o.lip === 'red') { R(c, 20, 29, 8, 2, '#c81c2c'); R(c, 21, 31, 6, 1, '#a81424'); }
    else R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
    if (o.cheek) { E(c, 18, 27, 2, 1, o.cheek); E(c, 30, 27, 2, 1, o.cheek); }
  });
}
const yoshiFace = (o = {}) => heianFace('yoF', Object.assign({ sk: '#d8b890', sk2: '#ac8c68', cloth: '#5c4c34', collar: ['#a89878'], hair: 'eboshi', brow: 'sharp', eye: 'sharp', lip: 'red', gaunt: true, wrinkles: true }, o));
const musumeFace = (o = {}) => heianFace('muF', Object.assign({ sk: '#f8e8dc', sk2: '#dcc4b8', cloth: '#c83c4c', collar: ['#f8d8dc', '#e8a8b8'], hair: 'long', hairCol: '#0c0c14', brow: 'gentle', eye: 'gentle', lip: '#c84c5c', cheek: '#f0c8c8' }, o));
const otonoFace = (o = {}) => heianFace('otF', Object.assign({ sk: '#f0d8c0', sk2: '#ccae94', cloth: '#e8e4f0', collar: ['#7c5c9c'], hair: 'eboshi', brow: 'heavy', eye: 'small', mous: true, wide: true }, o));
const wakaFace = (o = {}) => heianFace('wkF', Object.assign({ sk: '#f4dcc4', sk2: '#d4b8a0', cloth: '#7cacd8', collar: ['#e8f0f8'], hair: 'eboshi', brow: 'brash', eye: 'gentle' }, o));
const deshiFace = (o = {}) => heianFace('deF', Object.assign({ sk: '#e8c8a8', sk2: '#c8a484', cloth: '#7c7c84', collar: ['#b8b8c0'], hair: 'bun', brow: 'gentle', eye: 'gentle' }, o));
const sozuFace = (o = {}) => heianFace('soF', Object.assign({ sk: '#e0c0a0', sk2: '#c09c7c', cloth: '#2c2c34', collar: ['#c89c48'], hair: 'shaved', brow: 'grey', eye: 'small', wrinkles: true }, o));
const PORTRAITS = {
  yoshi: p => withMouth('pmyo', yoshiFace({ blink: p.blink }), p, 24, 30), musume: p => withMouth('pmmu', musumeFace({ blink: p.blink }), p, 24, 30),
  otono: p => withMouth('pmot', otonoFace({ blink: p.blink }), p, 24, 30), waka: p => withMouth('pmwk', wakaFace({ blink: p.blink }), p, 24, 30),
  deshi: p => withMouth('pmde', deshiFace({ blink: p.blink }), p, 24, 30), sozu: p => withMouth('pmso', sozuFace({ blink: p.blink }), p, 24, 30),
};
