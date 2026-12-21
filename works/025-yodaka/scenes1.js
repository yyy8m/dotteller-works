/* ================= 文庫 #025 よだかの星: helpers, birds, skies, stars & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
// a 16 px caption plate, kept inside the visible band (y 44.. ; x 8..312)
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { y = Math.max(44, y); const s = textSpr(txt, 16, col); x = clamp(x, 8, 312 - s.width); if (window.__uiq && window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + s.width + 4, y + 19]); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
// a 16 px name tag on a star / a bird (dark box)
function tag(c, x, y, txt, col = '#f4ecd8', bg = '#1c1c2c') { const s = textSpr(txt, 16, col); x = clamp(Math.round(x - s.width / 2), 8, 312 - s.width); y = clamp(y, 44, 128); R(c, x - 3, y - 2, s.width + 6, 20, bg); TX(c, txt, x, y, col, 16, null); }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; };
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
const talking = who => { const tk = window.__talk; return !!(tk && tk.mouth && tk.spk === who); };

/* ---- birds: side view sprites (anchor = body centre), built once per pose and blitted with scale ----
   kind: yodaka (mottled grey-brown, flat beak split to the ears, weak feet, long pointed wings)
         taka (brown back, barred white chest, hooked yellow beak, yellow feet with black talons, fierce brow)
         kawasemi (cobalt back, orange belly, long black beak, white throat)
         hachi (tiny green hummingbird, long thin beak)   hibari (streaked brown, a crest)   mejiro (green, white eye-ring)   suzume */
const BIRD = {
  yodaka: { b: '#6c5c4c', b2: '#4c4034', belly: '#8c7c64', spot: ['#2c241c', '#a89878', '#3c3428'], beak: '#3c3028', eye: '#1c1410', len: 1.0, wing: '#5c4c3c', wing2: '#3c3024', tail: 1.0 },
  taka: { b: '#7c5434', b2: '#5c3c24', belly: '#ece4d4', bars: '#7c5c3c', beak: '#e8c040', beak2: '#2c2c2c', eye: '#f8c818', len: 1.25, wing: '#6c4428', wing2: '#3c2414', tail: 1.1 },
  kawasemi: { b: '#2c78c8', b2: '#1c58a0', belly: '#e88c3c', throat: '#f4f0e8', beak: '#1c1c24', eye: '#141418', len: 0.8, wing: '#3c8cd8', wing2: '#1c5c9c', tail: 0.6, longBeak: true },
  hachi: { b: '#3ca86c', b2: '#2c7c4c', belly: '#c8e8b8', throat: '#e83c6c', beak: '#2c2c2c', eye: '#141418', len: 0.42, wing: '#7cc8a0', wing2: '#3c8c6c', tail: 0.6, needle: true },
  hibari: { b: '#a8845c', b2: '#7c5c3c', belly: '#e8d8b8', streak: '#5c4024', beak: '#8c7058', eye: '#141418', len: 0.62, wing: '#8c6c4c', wing2: '#5c4430', tail: 0.8, crest: true },
  mejiro: { b: '#8cac3c', b2: '#6c8c2c', belly: '#e8e4c8', beak: '#3c3c34', eye: '#141418', ring: true, len: 0.5, wing: '#7c9c34', wing2: '#5c7424', tail: 0.7 },
  suzume: { b: '#8c6440', b2: '#5c4028', belly: '#d8ccb8', cap: '#6c3c24', cheek: '#141414', beak: '#2c2c2c', eye: '#141418', len: 0.52, wing: '#7c5838', wing2: '#4c3420', tail: 0.7 },
};
// o: flap (0 up .. 1 down; null = folded), open (beak open 0..1), shut (eyes), cry (wide beak), glow
function birdSpr(kind, o = {}) {
  const B = BIRD[kind], fl = o.flap == null ? -1 : Math.round(o.flap * 4) / 4, op = Math.round((o.open || 0) * 2) / 2;
  return SPR('bd' + kind + fl + op + (o.shut ? 's' : '') + (o.blood ? 'b' : ''), 72, 56, c => {
    const cx = 36, cy = 30;
    // tail
    const tl = 13 * B.tail; PF(c, [cx - 10, cy - 2, cx - 10 - tl, cy - 4, cx - 12 - tl, cy + 3, cx - 9, cy + 4], B.wing2);
    if (kind === 'yodaka') for (let i = 0; i < 3; i++) R(c, cx - 14 - i * 4, cy - 2, 2, 3, '#a89878');
    // far wing when flying
    if (fl >= 0) { const wy = -16 + fl * 30, tx = cx - 2 - 8 * B.len; PF(c, [cx - 2, cy - 4, cx + 6, cy - 4, tx + 6, cy + wy - 2, tx + 2, cy + wy - 1], B.wing2); }
    // body
    E(c, cx, cy, 12, 8, B.b2); E(c, cx, cy - 1, 11.5, 7.5, B.b); E(c, cx + 2, cy + 3, 9, 4.5, B.belly);
    if (B.bars) for (let i = 0; i < 4; i++) L(c, cx - 3 + i * 3, cy + 1, cx - 1 + i * 3, cy + 6, B.bars);
    if (B.streak) for (let i = 0; i < 4; i++) R(c, cx - 2 + i * 3, cy + 2 + (i % 2), 1, 3, B.streak);
    if (B.spot) for (let i = 0; i < 14; i++) R(c, cx - 9 + (hash(i * 3 + 1) * 18 | 0), cy - 6 + (hash(i * 7 + 2) * 11 | 0), 2, 1, B.spot[i % 3]);
    // head
    const hx = cx + 11, hy = cy - 6, hr = kind === 'hachi' ? 5 : kind === 'taka' ? 7 : 6.5;
    E(c, hx, hy, hr + 0.5, hr, B.b2); E(c, hx, hy - 0.5, hr, hr - 0.5, B.b);
    if (B.throat) E(c, hx + 2, hy + 4, 3.5, 2.5, B.throat);
    if (B.cap) E(c, hx - 1, hy - 3, 5, 3, B.cap);
    if (B.cheek) R(c, hx, hy + 1, 3, 2, B.cheek);
    if (B.crest) PF(c, [hx - 4, hy - 4, hx - 9, hy - 10, hx - 1, hy - 6], B.b2);
    if (kind === 'yodaka') { for (let i = 0; i < 6; i++) R(c, hx - 5 + (hash(i * 11) * 9 | 0), hy - 5 + (hash(i * 13) * 8 | 0), 2, 1, i % 2 ? '#2c241c' : '#a89878'); }
    // beak
    const bx = hx + hr - 1, by = hy + 1;
    if (kind === 'taka') { PF(c, [bx, by - 3, bx + 6, by - 2, bx + 7, by + 2, bx + 4, by + 1, bx, by + 2], B.beak); R(c, bx + 5, by + 1, 2, 2, B.beak2); R(c, bx - 1, by - 3, 3, 2, '#f8e8a0'); }
    else if (kind === 'yodaka') { // flat, wide, split back to the ear
      const g = op * 5; PF(c, [bx - 5, by, bx + 5, by - 1, bx + 6, by + 0.5, bx - 5, by + 1.5], B.beak); if (g > 0) { PF(c, [bx - 6, by + 1, bx + 5, by + 1 + g, bx + 5, by + 2 + g, bx - 6, by + 2], '#7c2c24'); PF(c, [bx - 6, by + 2, bx + 5, by + 2 + g, bx + 6, by + 3 + g, bx - 6, by + 3], B.beak); } else L(c, bx - 6, by + 1, bx + 6, by + 1, '#1c1410');
      if (o.blood) R(c, bx + 1, by + 3, 2, 2, '#a8241c'); }
    else if (B.needle) { L(c, bx, by, bx + 10, by + 1, B.beak); if (op > 0) L(c, bx, by + 1, bx + 9, by + 2 + op, B.beak); }
    else if (B.longBeak) { PF(c, [bx - 1, by - 2, bx + 11, by, bx - 1, by + 1.5], B.beak); if (op > 0) PF(c, [bx - 1, by + 1.5, bx + 10, by + 1.5 + op * 3, bx - 1, by + 3], B.beak); }
    else { PF(c, [bx - 1, by - 1.5, bx + 4, by, bx - 1, by + 1.5], B.beak); if (op > 0) PF(c, [bx - 1, by + 1, bx + 3, by + 2 + op * 2, bx - 1, by + 3], B.beak); }
    // eye
    const ex = hx + 1.5, ey = hy - 2;
    if (B.ring) E(c, ex, ey, 2.4, 2.4, '#f8f8f0');
    if (o.shut) L(c, ex - 2, ey + 0.5, ex + 2, ey + 0.5, B.eye);
    else if (kind === 'taka') { E(c, ex, ey, 2.2, 2, B.eye); R(c, ex, ey - 0.5, 1, 1.5, '#141414'); L(c, ex - 3, ey - 3, ex + 3, ey - 1, B.b2, 2); }
    else if (kind === 'yodaka') { E(c, ex, ey, 2.4, 2.4, '#1c1410'); P(c, ex + 0.5, ey - 1, '#d8d0c0'); }
    else { E(c, ex, ey, 1.4, 1.4, B.eye); P(c, ex + 0.5, ey - 0.5, '#f8f8f8'); }
    // near wing
    if (fl < 0) { PF(c, [cx - 9, cy - 4, cx + 6, cy - 5, cx + 4, cy + 3, cx - 14, cy + 2], B.wing); for (let i = 0; i < 3; i++) L(c, cx - 10 + i * 4, cy - 2, cx - 13 + i * 4, cy + 2, B.wing2); }
    else { const wy = -18 + fl * 34, tx = cx - 6 - 12 * B.len, ty = cy + wy; PF(c, [cx - 4, cy - 4, cx + 6, cy - 4, tx + 4, ty, tx, ty + 1, cx - 9, cy + 1], B.wing); for (let i = 1; i < 4; i++) { const u = i / 4; L(c, cx - 6 + (tx - cx + 6) * u, cy - 1 + (ty - cy + 1) * u, cx - 9 + (tx - cx + 9) * u - 2, cy + 1 + (ty - cy - 1) * u + 2, B.wing2); } L(c, cx + 2, cy - 4, tx + 3, ty, shadeCol(B.wing, 1.25)); if (kind === 'yodaka') R(c, cx - 3 + (tx - cx) * 0.55, cy + (ty - cy) * 0.55, 3, 2, '#e8e0d0'); }
    // feet (folded when flying)
    if (fl < 0) { const fc = kind === 'taka' ? '#e8c040' : kind === 'yodaka' ? '#8c7868' : '#7c6c5c'; L(c, cx, cy + 7, cx - 1, cy + 12, fc); L(c, cx + 4, cy + 7, cx + 4, cy + 12, fc); if (kind === 'taka') { R(c, cx - 3, cy + 12, 4, 1, '#141414'); R(c, cx + 2, cy + 12, 4, 1, '#141414'); } else { R(c, cx - 3, cy + 12, 3, 1, fc); R(c, cx + 2, cy + 12, 3, 1, fc); } }
  });
}
// draw a bird; x,y = body centre. o.s scale, o.flip faces left, o.flap 0..1 (or o.fly true: flaps with time), o.rot
function bird(c, kind, x, y, t, o = {}) {
  let flap = o.flap; if (o.fly && flap == null) flap = 0.5 + 0.5 * Math.sin(t * (o.rate || 9) + (o.ph || 0));
  if (o.glide) flap = 0.45;
  const open = o.open != null ? o.open : (o.spk && talking(o.spk) ? 0.5 + 0.5 * Math.abs(Math.sin(t * 14)) : 0);
  blit(c, birdSpr(kind, { flap, open, shut: o.shut, blood: o.blood }), x, y, 36, 30, { flip: !!o.flip, s: o.s || 1, rot: o.rot });
}
// a little brush of motion lines behind a flying bird
function speed(c, x, y, len, a = 0.5, col = '#e8e0d0', dir = -1) { c.save(); c.globalAlpha = a; for (let i = 0; i < 4; i++) L(c, x + dir * 6, y - 6 + i * 4, x + dir * (6 + len * (0.6 + hash(i) * 0.4)), y - 6 + i * 4, col); c.restore(); }
// gnats & beetles
function gnats(c, t, x, y, n = 12, r = 30, col = '#d8d0b0') { for (let i = 0; i < n; i++) { const a = t * (1 + hash(i)) + i, px = x + Math.cos(a) * r * hash(i * 3), py = y + Math.sin(a * 1.3) * r * 0.5 * hash(i * 5); R(c, px, py, 1, 1, col); } }
function beetle(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 0, 4, 3, '#2c241c'); E(c, -0.5, -0.5, 3.4, 2.4, '#5c4024'); L(c, 0, -3, 0, 3, '#1c140c'); R(c, 3, -1, 2, 2, '#1c140c'); L(c, 4, -1, 7, -3, '#1c140c'); const k = Math.sin(t * 30) > 0 ? 1 : -1; for (let i = -1; i <= 1; i++) L(c, i * 2, 2, i * 2 + k, 5, '#1c140c'); c.restore(); }

/* ---- places ---- */
// dusk / night forest edge with a dead branch where yodaka perches. o.night, o.dusk, o.fire (the mountain burning), o.fog
function forest(c, t, o = {}) {
  if (o.night) nightSky(c, t, 130); else VG(c, 0, 0, W, 130, o.dawn ? ['#3c4c6c', '#8ca0b8', '#e8d0b0'] : ['#2c2c48', '#7c5c6c', '#d88c5c']);
  if (o.fire) mountainFire(c, t, o.fire);
  else { PF(c, [0, 96, 60, 70, 120, 88, 190, 62, 260, 84, 320, 74, 320, 120, 0, 120], o.night ? '#141826' : '#3c3448'); }
  PF(c, [0, 110, 40, 98, 90, 108, 150, 96, 220, 106, 280, 94, 320, 104, 320, 130, 0, 130], o.night ? '#0c1410' : '#2c3428');
  for (let i = 0; i < 9; i++) { const x = i * 40 + 10, h = 34 + hash(i) * 26; PF(c, [x - 12, 130, x, 130 - h, x + 12, 130], o.night ? '#0c140c' : '#1c2c1c'); PF(c, [x - 8, 130 - h * 0.45, x, 130 - h - 4, x + 8, 130 - h * 0.45], o.night ? '#142014' : '#2c3c24'); }
  R(c, 0, 128, W, 62, o.night ? '#0c100c' : '#2c2c1c'); for (let i = 0; i < 26; i++) { const x = (i * 29) % W, y = 132 + (i * 17) % 44; L(c, x, y, x + 2 + Math.sin(t * 2 + i), y - 6, o.night ? '#1c2c1c' : '#4c5c2c'); }
  if (o.fog) { c.save(); for (let i = 0; i < 4; i++) { c.globalAlpha = 0.16; E(c, (i * 90 + t * 6) % 400 - 40, 112 + i * 6, 70, 8, '#e8ecf0'); } c.restore(); }
}
// the far mountains with the burning line of a mountain fire; a: 0..1 intensity
function mountainFire(c, t, a = 1) {
  PF(c, [0, 100, 50, 74, 100, 90, 170, 60, 240, 86, 290, 70, 320, 82, 320, 122, 0, 122], '#1c1420');
  c.save(); for (let i = 0; i < 34; i++) { const x = 60 + i * 6, y = 92 - Math.abs(Math.sin(i * 0.4)) * 20 + (i > 18 ? 6 : 0); const f = 0.6 + 0.4 * Math.sin(t * 9 + i * 1.7); c.globalAlpha = a * f; R(c, x, y - 2, 4, 3, i % 3 ? '#f86830' : '#f8c040'); c.globalAlpha = a * 0.25 * f; E(c, x + 2, y - 6, 6, 6, '#f84818'); } c.restore();
  glow(c, 170, 86, 150, 30, '#f86830', 0.18 * a);
}
// the nest among ferns
function nest(c, x, y, t, o = {}) { for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.36, len = 34 + hash(i) * 10; c.save(); c.translate(x - 10 + i * 4, y + 8); c.rotate(a + 0.04 * Math.sin(t * 1.5 + i)); L(c, 0, 0, len, 0, '#2c5c34', 2); for (let k = 4; k < len; k += 4) { L(c, k, 0, k + 2, -4, '#3c7c44'); L(c, k, 0, k + 2, 4, '#3c7c44'); } c.restore(); }
  E(c, x, y + 4, 18, 6, '#4c3820'); E(c, x, y + 2, 14, 4, '#2c2014'); for (let i = 0; i < 8; i++) L(c, x - 16 + i * 4, y + 2, x - 12 + i * 4, y + 8, '#6c5434'); if (o.tidy) { R(c, x - 6, y + 1, 12, 1, '#8c7c5c'); } }
// the river at night where kawasemi lives
function river(c, t, o = {}) {
  nightSky(c, t, 110); mountainFire(c, t, 0.8);
  R(c, 0, 118, W, 72, '#0c1424'); for (let i = 0; i < 16; i++) { const y = 124 + (i * 7) % 56, x = (i * 53 + t * (10 + i)) % 360 - 20; L(c, x, y, x + 14, y, i % 3 ? '#1c3454' : '#f86830'); }
  PF(c, [0, 118, 0, 104, 40, 108, 90, 116, 90, 122], '#1c2014'); PF(c, [320, 118, 320, 100, 270, 106, 230, 118], '#1c2014');
  for (let i = 0; i < 6; i++) { const x = 20 + i * 12; L(c, x, 118, x + Math.sin(t + i) * 2, 92 - hash(i) * 12, '#2c3c24'); }
  L(c, 200, 106, 300, 98, '#3c2c1c', 3); L(c, 250, 102, 268, 90, '#3c2c1c', 2); // a branch over the water
}
// the meadow of susuki grass (night or day)
function meadow(c, t, o = {}) {
  if (o.day) VG(c, 0, 0, W, 130, ['#78a8d8', '#a8c8e8', '#e8ecd8']); else nightSky(c, t, 130);
  if (o.fire) mountainFire(c, t, 0.7);
  R(c, 0, 118, W, 72, o.day ? '#6c8c3c' : '#141c14');
  for (let i = 0; i < 40; i++) { const x = (i * 23) % 330, h = 20 + hash(i) * 30, sw = Math.sin(t * 1.5 + i * 0.7) * 3; L(c, x, 190, x + sw, 190 - h, o.day ? '#8cac4c' : '#2c3c24'); E(c, x + sw, 190 - h, 2, 5, o.day ? '#e8dcb8' : '#5c5c48'); }
}
// the sun: big, then shrinking & receding; k 0..1 = how far it has moved away
function sun(c, t, x, y, k = 0) { const r = 34 - 22 * k; glow(c, x, y, r * 3, r * 2.4, '#f8e088', 0.4); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * 0.2; L(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 10 + 4 * Math.sin(t * 3 + i)), y + Math.sin(a) * (r + 10 + 4 * Math.sin(t * 3 + i)), '#f8d868', 2); } E(c, x, y, r + 2, r + 2, '#f8c040'); E(c, x, y, r, r, '#f8e890'); E(c, x - r * 0.3, y - r * 0.3, r * 0.35, r * 0.3, '#fff8d8'); }
// the sun's face (eyes, mouth) when it speaks
function sunFace(c, x, y, r, t, talk) { L(c, x - r * 0.45, y - r * 0.1, x - r * 0.2, y - r * 0.15, '#c87818', 2); L(c, x + r * 0.2, y - r * 0.15, x + r * 0.45, y - r * 0.1, '#c87818', 2); const m = talk ? 1 + Math.abs(Math.sin(t * 14)) * 2 : 1; E(c, x, y + r * 0.35, r * 0.2, m, '#c87818'); }

/* ---- the starry sky and the constellations as dotted figures ---- */
function starSky(c, t, o = {}) {
  VG(c, 0, 0, W, H, o.deep ? ['#02040c', '#060c1c', '#0c1430'] : ['#040818', '#0c1430', '#1c2448']);
  for (let i = 0; i < 140; i++) { const x = hash(i * 7) * W, y = hash(i * 13) * 190, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + hash(i)) + i)); c.save(); c.globalAlpha = tw; P(c, x, y, i % 9 === 0 ? '#c8d8ff' : i % 7 === 0 ? '#f8e8c8' : '#a8b8d8'); c.restore(); }
  if (o.milky) { c.save(); for (let i = 0; i < 90; i++) { const u = i / 90, x = 40 + u * 260 + Math.sin(u * 7) * 10, y = 10 + u * 160 + (hash(i) - 0.5) * 30; c.globalAlpha = 0.25; E(c, x, y, 6 + hash(i * 3) * 8, 3 + hash(i * 5) * 4, '#a8b8e8'); } c.restore(); }
}
// a star point with a glint; big: radius
function starPt(c, x, y, t, r = 2, col = '#e8f0ff', ph = 0) { const k = 0.7 + 0.3 * Math.sin(t * 4 + ph); glow(c, x, y, r * 5, r * 5, col, 0.25 * k); L(c, x - r * 3 * k, y, x + r * 3 * k, y, col); L(c, x, y - r * 3 * k, x, y + r * 3 * k, col); E(c, x, y, r, r, '#ffffff'); }
// constellation figures: star points joined by faint lines and a faint outline of the figure
const CONST = {
  orion: { pts: [[150, 60], [178, 58], [158, 92], [166, 94], [174, 96], [146, 132], [184, 130], [164, 40], [130, 70]], lines: [[7, 0], [7, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 8]], col: '#c8d8ff', big: [0, 6] },
  ooinu: { pts: [[150, 64], [170, 58], [182, 70], [160, 92], [136, 104], [176, 110], [120, 84]], lines: [[0, 1], [1, 2], [0, 3], [3, 4], [3, 5], [4, 6]], col: '#a8d0ff', big: [0] },
  ookuma: { pts: [[100, 70], [126, 66], [150, 72], [170, 80], [176, 104], [206, 106], [210, 82], [86, 92], [70, 118]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3], [0, 7], [7, 8]], col: '#d8e0f0', big: [] },
  washi: { pts: [[160, 74], [148, 66], [172, 82], [120, 92], [200, 60], [162, 112]], lines: [[1, 0], [0, 2], [0, 3], [0, 4], [0, 5]], col: '#f4f0f8', big: [0] },
  cassio: { pts: [[110, 60], [134, 78], [156, 64], [180, 80], [206, 62]], lines: [[0, 1], [1, 2], [2, 3], [3, 4]], col: '#d8e0ff', big: [] },
};
function constellation(c, t, key, dx = 0, dy = 0, s = 1, o = {}) {
  const K2 = CONST[key], pt = i => [dx + (K2.pts[i][0] - 160) * s + 160, dy + (K2.pts[i][1] - 90) * s + 90];
  c.save(); c.globalAlpha = (o.a == null ? 1 : o.a) * 0.4; for (const [a, b] of K2.lines) { const [x1, y1] = pt(a), [x2, y2] = pt(b); L(c, x1, y1, x2, y2, K2.col); } c.restore();
  if (o.figure) { c.save(); c.globalAlpha = (o.a == null ? 1 : o.a) * 0.22; o.figure(c, pt); c.restore(); }
  K2.pts.forEach((p, i) => { const [x, y] = pt(i); starPt(c, x, y, t, K2.big.includes(i) ? 2.2 * s : 1.2 * s, K2.col, i); });
}
// the faint figures drawn in the constellations
const FIG = {
  orion: (c, pt) => { const [hx, hy] = pt(7), [lx, ly] = pt(5), [rx, ry] = pt(6); E(c, hx, hy + 2, 7, 7, '#c8d8ff'); PF(c, [hx - 14, hy + 12, hx + 14, hy + 12, rx + 4, ry, lx - 4, ly], '#c8d8ff'); const [ax, ay] = pt(8); L(c, ax, ay, ax - 16, ay - 30, '#c8d8ff', 3); E(c, ax - 18, ay - 34, 6, 4, '#c8d8ff'); },
  ooinu: (c, pt) => { const [x, y] = pt(0), [bx, by] = pt(3); E(c, x + 6, y - 4, 10, 7, '#a8d0ff'); PF(c, [x + 12, y - 12, x + 18, y - 22, x + 20, y - 8], '#a8d0ff'); E(c, bx - 4, by, 26, 10, '#a8d0ff'); for (const k of [4, 5]) { const [px, py] = pt(k); L(c, px, py - 8, px, py + 6, '#a8d0ff', 3); } const [tx, ty] = pt(6); L(c, bx - 24, by - 4, tx, ty, '#a8d0ff', 2); },
  ookuma: (c, pt) => { const [x, y] = pt(3); E(c, x + 10, y + 10, 34, 18, '#d8e0f0'); const [hx, hy] = pt(0); E(c, hx - 10, hy + 8, 12, 10, '#d8e0f0'); E(c, hx - 16, hy - 2, 4, 4, '#d8e0f0'); for (const k of [4, 5, 7, 8]) { const [px, py] = pt(k); L(c, px, py, px, py + 16, '#d8e0f0', 4); } },
  washi: (c, pt) => { const [x, y] = pt(0); PF(c, [x - 52, y + 18, x - 8, y - 6, x + 8, y - 6, x + 52, y - 22, x + 10, y + 8, x - 10, y + 8], '#f4f0f8'); E(c, x, y, 8, 12, '#f4f0f8'); E(c, x - 8, y - 10, 5, 4, '#f4f0f8'); PF(c, [x - 6, y + 14, x, y + 34, x + 6, y + 14], '#f4f0f8'); },
  cassio: () => {},
};
// the blue burning star (yodaka at the end): s scale, k 0..1 brightness
function blueStar(c, x, y, t, s = 1, k = 1) { const fl = 0.8 + 0.2 * Math.sin(t * 6) + 0.1 * Math.sin(t * 17); glow(c, x, y, 60 * s, 60 * s, '#3c8cf8', 0.35 * k * fl); glow(c, x, y, 26 * s, 26 * s, '#88d8ff', 0.5 * k * fl);
  c.save(); c.globalAlpha = k; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * 0.6, r = (10 + 4 * Math.sin(t * 5 + i)) * s; L(c, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, '#a8e8ff'); }
  for (let i = 0; i < 10; i++) { const u = fr(t * 0.9 + i / 10); E(c, x + Math.sin(i * 2.3 + t) * 3 * s, y - u * 14 * s, (3 - u * 2) * s, (3 - u * 2) * s, DA('#88d8ff', 0.7 * (1 - u))); }
  E(c, x, y, 5 * s, 5 * s, '#c8f0ff'); E(c, x, y, 3 * s, 3 * s, '#ffffff'); c.restore(); }

/* ---- portraits (48x48), birds seen close ---- */
function birdFace(kind, o = {}) {
  const B = BIRD[kind], op = Math.round((o.open || 0) * 2) / 2;
  return SPR('bf' + kind + op + (o.shut ? 's' : '') + (o.tear ? 't' : '') + (o.smile ? 'm' : '') + (o.fierce ? 'f' : ''), 48, 48, c => {
    const bg = B.b, bg2 = B.b2;
    PF(c, [0, 48, 6, 34, 18, 30, 42, 32, 48, 40, 48, 48], bg2); // shoulders
    E(c, 22, 24, 17, 16, bg2); E(c, 22, 23, 16, 15, bg); if (B.belly) E(c, 24, 38, 12, 8, B.belly);
    if (B.bars) for (let i = 0; i < 5; i++) L(c, 16 + i * 4, 36, 18 + i * 4, 44, B.bars);
    if (B.throat) E(c, 28, 33, 8, 5, B.throat);
    if (kind === 'yodaka') { E(c, 20, 13, 13, 6, bg2); for (let i = 0; i < 14; i++) R(c, 8 + (hash(i * 5 + 1) * 26 | 0), 9 + (hash(i * 9 + 3) * 10 | 0), 2, 1, B.spot[i % 3]); for (let i = 0; i < 8; i++) R(c, 10 + (hash(i * 7 + 2) * 24 | 0), 34 + (hash(i * 3 + 5) * 8 | 0), 2, 1, B.spot[i % 3]); PF(c, [10, 30, 30, 30, 34, 32, 12, 33], '#d8c8a8'); L(c, 20, 15, 31, 15, '#a89880'); }
    if (B.crest) PF(c, [12, 12, 4, 0, 18, 9], bg2);
    // eye
    const ex = 26, ey = 19;
    if (kind === 'taka') { E(c, ex, ey, 5, 4.5, '#f8c818'); E(c, ex + 0.5, ey, 2.4, 2.6, '#141414'); P(c, ex + 1, ey - 1.5, '#fff8e0'); PF(c, [ex - 9, ey - 6, ex + 8, ey - 4, ex + 8, ey - 2, ex - 8, ey - 3], bg2); if (o.fierce) L(c, ex - 8, ey - 5, ex + 7, ey - 2, '#2c1c0c', 2); }
    else if (o.shut) { L(c, ex - 4, ey + 1, ex + 4, ey + 1, '#1c1410', 2); }
    else { E(c, ex, ey, 4.5, 4.5, '#1c1410'); E(c, ex, ey, 3.8, 3.8, kind === 'yodaka' ? '#2c2018' : '#141418'); P(c, ex + 1.5, ey - 1.5, '#f0e8dc'); R(c, ex + 1, ey - 2, 2, 2, '#f0e8dc'); if (B.ring) { E(c, ex, ey, 6, 6, '#f8f8f0'); E(c, ex, ey, 4, 4, '#141418'); P(c, ex + 1, ey - 1, '#f8f8f8'); } }
    if (o.tear) { R(c, ex - 1, ey + 5, 2, 3, '#a8d8f8'); R(c, ex - 1, ey + 9, 2, 2, '#c8e8ff'); }
    // beak
    if (kind === 'yodaka') { const g = op * 4, sm = o.smile ? 2 : 0; for (let i = 0; i < 5; i++) L(c, 30 + i * 3, 23, 33 + i * 3, 19 - (i % 2), '#2c241c'); PF(c, [26, 24, 40, 24, 46, 26, 40, 27, 26, 27], '#5c4c3c'); PF(c, [27, 24.5, 40, 24.5, 45, 26, 40, 26, 27, 26], '#8c7860'); L(c, 12, 27 - sm, 26, 27, '#1c1410'); L(c, 26, 27, 46, 27, '#1c1410'); if (sm) L(c, 12, 25, 14, 27, '#1c1410');
      if (g > 0) { const h = g * 0.5; PF(c, [20, 27, 44, 27, 40, 27 + h, 22, 27.5 + h * 0.6], '#2c1410'); PF(c, [22, 27.5 + h * 0.6, 40, 27 + h, 42, 28 + h, 22, 29 + h * 0.6], '#6c5c48'); } else PF(c, [20, 28, 40, 28, 42, 29, 20, 29.5], '#6c5c48'); }
    else if (kind === 'taka') { PF(c, [32, 22, 44, 24, 47, 32, 43, 30, 36, 31, 32, 30], B.beak); PF(c, [43, 30, 47, 32, 45, 36], '#3c3c3c'); R(c, 30, 22, 5, 3, '#f8e8a0'); if (op > 0) PF(c, [32, 31, 42, 31, 40, 31 + op * 4, 32, 33], '#5c1c14'); }
    else if (B.longBeak) { PF(c, [34, 24, 48, 27, 34, 29], B.beak); if (op > 0) PF(c, [34, 29, 47, 29 + op * 3, 34, 31], B.beak); }
    else if (B.needle) { L(c, 32, 26, 48, 27, B.beak, 2); }
    else { PF(c, [34, 24, 42, 27, 34, 30], B.beak); if (op > 0) PF(c, [34, 29, 41, 30 + op * 2, 34, 32], B.beak); }
  });
}
// talking sky voices: the sun, and a star (sirius / the bear / the eagle) as a 48x48 portrait
function skyFace(key, open) { return SPR('sky' + key + (open ? 1 : 0), 48, 48, c => {
  if (key === 'ohisama') { R(c, 0, 0, 48, 48, '#f8d878'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L(c, 24 + Math.cos(a) * 17, 24 + Math.sin(a) * 17, 24 + Math.cos(a) * 23, 24 + Math.sin(a) * 23, '#f8a830', 2); } E(c, 24, 24, 16, 16, '#f8b838'); E(c, 24, 24, 15, 15, '#f8e070'); L(c, 15, 21, 20, 20, '#c87818', 2); L(c, 28, 20, 33, 21, '#c87818', 2); E(c, 24, 31, 3, open ? 2.5 : 1, '#c87818'); return; }
  const col = { ooinu: '#a8d0ff', ookuma: '#d8e0f0', washi: '#f4f0f8' }[key]; R(c, 0, 0, 48, 48, '#060c20'); for (let i = 0; i < 14; i++) P(c, hash(i * 3) * 48, hash(i * 7) * 48, '#5c6c9c');
  E(c, 24, 24, 14, 14, DA(col, 0.25)); L(c, 24, 4, 24, 44, col); L(c, 4, 24, 44, 24, col); L(c, 12, 12, 36, 36, DA(col, 0.6)); L(c, 36, 12, 12, 36, DA(col, 0.6)); E(c, 24, 24, 6, 6, col); E(c, 24, 24, 4, 4, '#ffffff'); if (open) E(c, 24, 24, 9, 9, DA('#ffffff', 0.35)); }); }
const PORTRAITS = {
  ohisama: p => skyFace('ohisama', p.mouth), ooinu: p => skyFace('ooinu', p.mouth), ookuma: p => skyFace('ookuma', p.mouth), washi: p => skyFace('washi', p.mouth),
  yodaka: p => birdFace('yodaka', { open: p.mouth ? 1 : 0, shut: p.blink }),
  taka: p => birdFace('taka', { open: p.mouth ? 1 : 0, fierce: true }),
  kawasemi: p => birdFace('kawasemi', { open: p.mouth ? 1 : 0, shut: p.blink }),
  tori: p => birdFace('suzume', { open: p.mouth ? 1 : 0, shut: p.blink }),
};
// a big close face of a bird: the beak opens when that bird speaks
function bcu(c, t, kind, o = {}) {
  const bg = o.bg || ['#1c140c', '#4c3c2c']; VG(c, 0, 0, W, H, [bg[0], bg[1], bg[0]]); if (o.glow) glow(c, 160, 100, 120, 90, o.glow, 0.3);
  if (o.lines) for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * 0.2; L(c, 160 + Math.cos(a) * 90, 100 + Math.sin(a) * 90, 160 + Math.cos(a) * 200, 100 + Math.sin(a) * 200, DA(o.lines, 0.35)); }
  const sp = o.spk || kind, open = talking(sp) ? 0.5 + 0.5 * Math.abs(Math.sin(t * 14)) : (o.open || 0);
  const face = birdFace(kind, { open, shut: o.shut || (!o.noBlink && blinkOf(t, o.seed || 4)), tear: o.tear, smile: o.smile, fierce: o.fierce });
  blit(c, face, o.x || 160, (o.y || 100) + Math.round(Math.sin(t * 2.2)), 24, 24, { s: o.s || 3.2, flip: !!o.flip });
  if (o.after) o.after(c, t);
}
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.12); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
// floating words of the gossiping birds
function murmur(c, t, words, xs, y, k = 1) { for (let i = 0; i < words.length; i++) { const u = fr(t * 0.45 + i / words.length); c.save(); c.globalAlpha = k * Math.min(1, 1.3 * Math.sin(u * Math.PI)); TX(c, words[i], xs[i], Math.max(44, y - u * 12), '#f8e8b0', 16, null); c.restore(); } }
