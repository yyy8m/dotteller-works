/* ================= 記録 #046 全日空機雫石衝突事故: helpers, places, props, cast ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const after = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function yearFlash(c, t, t0, year, x = 216, y = 10, sub) { if (t > t0) { const k = eOut(sg(t, t0, t0 + 0.35)); if (k > 0) yearCard(c, x, lerp(-70, y, k), year, sub || ''); } }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function person(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f == null ? -1 : o.f, arm: o.arm || null, expr: o.expr || 'normal', blink: o.blink || 0, k: o.k || '' }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
// a black plate with one line of 16px text. Kept left of the date card (x 216.., y ..76: 連絡124) and above the dialog window.
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { x = Math.max(x, 40); y = Math.max(y, 44); const s = textSpr(txt, 16, col); x = Math.min(x, 284 - s.width); if (y < 100 && x + s.width > 204 && 204 - s.width >= 40) x = 204 - s.width; R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function bgF(c, col, t = 0) { c.drawImage(cached('bgF' + col, () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, col); const [r0, g0, b0] = hex(col), c2 = 'rgb(' + Math.min(255, r0 + 10) + ',' + Math.min(255, g0 + 10) + ',' + Math.min(255, b0 + 10) + ')'; for (let i = 0; i < 900; i++) P(x, hash(i) * W, hash(i + 7) * H, c2); return cv; }), 0, 0); }
function counterBig(c, t, t0, x, y, n, suf, col = '#f8e8b0', dur = 1.2) { if (t < t0) return; const v = Math.round(n * eOut(sg(t, t0, t0 + dur))); const s = textSpr(v.toLocaleString('en-US') + suf, 32, col); R(c, x - 6, y - 4, s.width + 12, 40, '#000000'); c.drawImage(s, x, y); }


/* ---- the high sky, side view: deep blue above, a sea of low clouds below; o.ground: green hills and the cone of Mt Iwate under thin cloud ---- */
function skyHigh(c, t, o = {}) {
  c.drawImage(cached('skH' + (o.ground ? 'g' : ''), () => { const [cv, x] = mk(W, H);
    VG(x, 0, 0, W, 170, ['#1c4c9c', '#3c7cc8', '#8cb8e0']);
    if (o.ground) { R(x, 0, 140, W, 100, '#3c5c34'); PF(x, [0, 150, 60, 140, 120, 146, 200, 136, 320, 144, 320, 240, 0, 240], '#2c4c2c'); PF(x, [190, 142, 232, 104, 244, 100, 256, 104, 300, 142], '#4c5c4c'); PF(x, [236, 106, 244, 100, 252, 106, 248, 110, 240, 110], '#d8e0e8');
      for (let i = 0; i < 30; i++) R(x, hash(i) * W, 150 + hash(i + 3) * 30, 10 + hash(i + 5) * 16, 2, '#4c6c3c'); }
    else { R(x, 150, 0, 0, 0, '#fff'); for (let i = 0; i < 26; i++) { const cx = hash(i) * 360 - 20, cy = 146 + hash(i + 4) * 30; E(x, cx, cy, 22 + hash(i + 2) * 26, 8 + hash(i + 6) * 6, i % 3 ? '#e8f0f8' : '#d0dcec'); } R(x, 0, 168, W, 72, '#d0dcec'); }
    for (let i = 0; i < 5; i++) { x.globalAlpha = 0.5; E(x, hash(i * 7) * W, 40 + hash(i * 3) * 60, 30, 3, '#d8e8f8'); } x.globalAlpha = 1; return cv; }), 0, 0);
  if (!o.ground) for (let i = 0; i < 4; i++) { const u = ((t * 0.04 + i / 4) % 1); c.save(); c.globalAlpha = 0.6; E(c, W + 40 - u * (W + 80), 150 + (i % 2) * 8, 40, 6, '#f0f4f8'); c.restore(); }
}

/* ---- Boeing 727, side view, nose to the right (flying south on screen means flying right). x = nose tip, y = fuselage centre line.
   o: { tilt, noStab (left tailplane tip gone), trail (white vapour) } ---- */
function b727(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const wh = '#f0f0ec', gy = '#b8bcc0', bl = '#2c4c9c';
  PF(c, [0, 0, -6, -5, -16, -7, -86, -7, -96, -4, -96, 4, -86, 6, -14, 6, -4, 4], wh); // fuselage
  R(c, -86, -1, 80, 2, bl); PF(c, [0, 0, -6, -5, -12, -6, -10, -2], '#3c4c5c'); // cheat line, cockpit glass
  for (let i = 0; i < 14; i++) R(c, -20 - i * 5, -4, 2, 2, '#3c4c5c');
  PF(c, [-40, 3, -58, 3, -70, 10, -62, 10], gy); // wing (far side, swept)
  PF(c, [-76, -7, -92, -7, -100, -26, -94, -26], wh); R(c, -100, -27, 14, 2, gy); // fin + T-tail
  if (!o.noStab) PF(c, [-98, -27, -108, -27, -104, -24, -94, -24], gy); else PF(c, [-98, -27, -102, -27, -100, -24, -94, -24], gy);
  R(c, -90, -6, 16, 5, gy); E(c, -74, -3.5, 2, 2.5, '#3c3c3c'); // side engine pod + intake
  R(c, -88, -11, 10, 4, gy); // centre engine intake on top
  c.restore();
  if (o.trail) for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = 0.5 - i * 0.1; R(c, x - (100 + i * 30) * s, y - 4 * s, 30 * s, 2, '#ffffff'); c.restore(); }
}
/* ---- F-86F Sabre, side view, nose to the right. x = nose, y = centre. o: { tilt, noWing } ---- */
function f86(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const sv = '#c8ccd0', dk = '#8c9094';
  PF(c, [0, -3, -4, -4, -30, -3, -36, -1, -36, 2, -30, 3, -4, 3, 0, 2], sv); E(c, -1, 0, 1.5, 2.5, '#2c2c2c');
  E(c, -10, -4, 5, 2.5, '#5c7c9c'); // canopy
  if (!o.noWing) PF(c, [-14, 2, -22, 2, -30, 7, -26, 7], dk);
  PF(c, [-28, -3, -34, -3, -38, -11, -35, -11], sv); PF(c, [-32, 1, -38, 1, -40, 4, -35, 4], dk);
  R(c, -20, -1, 10, 1, '#c84030'); // band
  c.restore();
}
/* ---- top-view silhouettes for the diagrams: heading a (radians, 0 = right) ---- */
function b727Top(c, x, y, a, s = 1, col = '#f0f0ec') { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); R(c, -16, -1.5, 18, 3, col); PF(c, [-2, 0, -9, -12, -11, -12, -7, 0, -11, 12, -9, 12], col); PF(c, [-13, 0, -16, -5, -17, -5, -16, 0, -17, 5, -16, 5], col); c.restore(); }
function f86Top(c, x, y, a, s = 1, col = '#f8c060') { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); R(c, -8, -1, 10, 2, col); PF(c, [-1, 0, -6, -6, -7, -6, -5, 0, -7, 6, -6, 6], col); c.restore(); }

/* ---- the map of northern Honshu (top view). Fixed points, a jet route band and the training area.
   o: { route (J11L band), area (the real temporary area 'Morioka'), belief (where the instructor thought J11L ran: dashed, east), dots: [[x,y], ...], plane: {x,y,a}, fighters: [[x,y,a]], noRadar } ---- */
const MAPP = { 函館: [150, 34], 盛岡: [196, 100], 雫石: [174, 102], 岩手山: [178, 84], 松島: [204, 140], 千歳: [168, -10] };
function tohokuMap(c, t, o = {}) {
  c.drawImage(cached('thMap', () => { const [cv, x] = mk(W, H); R(x, 0, 0, W, H, '#0c1c30');
    PF(x, [120, 40, 150, 34, 176, 44, 214, 40, 236, 60, 246, 100, 244, 140, 232, 176, 220, 200, 180, 220, 160, 196, 150, 160, 140, 120, 130, 80], '#2c4c34');
    PF(x, [110, 0, 170, 0, 176, 30, 150, 38, 118, 30], '#2c4c34');
    for (let i = 0; i < 40; i++) P(x, 130 + hash(i) * 110, 50 + hash(i + 4) * 150, '#3c5c40'); return cv; }), 0, 0);
  if (o.route) { c.save(); c.globalAlpha = 0.35; PF(c, [166, -10, 182, -10, 190, 240, 174, 240], '#c8d0e0'); c.restore(); L(c, 174, -10, 182, 240, '#e8ecf4'); TX(c, 'J11L', 64, 96, '#e8ecf4', 16, '#000000'); }
  if (o.belief) { c.save(); c.setLineDash([4, 4]); c.strokeStyle = '#f8c060'; c.lineWidth = 2; c.beginPath(); c.moveTo(200, 50); c.lineTo(206, 150); c.stroke(); c.restore(); }
  if (o.area) { c.save(); c.strokeStyle = '#f86040'; c.lineWidth = 2; c.globalAlpha = 0.8 + 0.2 * Math.sin(t * 4); c.strokeRect(150, 70, 44, 40); c.restore(); }
  for (const [nm, [px, py]] of Object.entries(MAPP)) { if (py < 0 || (o.only && !o.only.includes(nm))) continue; E(c, px, py, 2.5, 2.5, nm === '岩手山' ? '#c8c0b0' : '#f8f0d8'); }
  for (const [nm, dx, dy] of (o.labels || [])) { const [px, py] = MAPP[nm]; TX(c, nm, px + dx, py + dy, '#f8f0d8', 16, '#000000'); }
  if (o.plane) b727Top(c, o.plane.x, o.plane.y, o.plane.a, 1);
  for (const f of (o.fighters || [])) f86Top(c, f[0], f[1], f[2], 1);
}

/* ---- non-radar control: a map board on a table, position strips, a controller with a pointer ---- */
function controlBoard(c, t) {
  bgF(c, '#1c1c20', t); R(c, 0, 130, W, 110, '#24201c'); R(c, 30, 40, 260, 86, '#3c4c3c'); R(c, 30, 40, 260, 3, '#5c6c5c');
  L(c, 60, 50, 120, 120, '#c8d0c8'); L(c, 160, 46, 180, 124, '#c8d0c8'); L(c, 220, 48, 260, 120, '#c8d0c8');
  for (let i = 0; i < 4; i++) { const u = (t * 0.05 + i * 0.25) % 1; R(c, lerp(60, 120, u) - 2, lerp(50, 120, u) - 2, 5, 5, '#f8e060'); }
  for (let i = 0; i < 6; i++) R(c, 40 + i * 42, 132, 36, 8, i % 2 ? '#e8e0c8' : '#d8d0b8');
  person(c, OFFICER, 268, 168, { f: -1, s: 0.9, flip: true });
}
/* ---- an airport apron (Chitose): terminal, the 727 taxiing (x), a clock showing the delay ---- */
function apron(c, t, x) {
  VG(c, 0, 0, W, 120, ['#5c8cc8', '#a8c8e0']); R(c, 0, 120, W, 120, '#5c5c58'); R(c, 0, 120, W, 2, '#8c8c84');
  R(c, 20, 82, 120, 38, '#c8c0b0'); R(c, 20, 82, 120, 4, '#8c8478'); for (let i = 0; i < 9; i++) R(c, 26 + i * 12, 92, 8, 10, '#5c6c7c'); R(c, 100, 60, 14, 22, '#c8c0b0'); R(c, 96, 56, 22, 6, '#5c6c7c');
  for (let i = 0; i < 8; i++) R(c, i * 44 + ((-t * 10) % 44), 150, 22, 2, '#e8d040');
  b727(c, x, 136, 1.1, {});
}
/* ---- an air base runway (Matsushima): hangar, two fighters (x positions) ---- */
function airBase(c, t, xs, lift = 0) {
  VG(c, 0, 0, W, 120, ['#4c7cc0', '#a0c0e0']); R(c, 0, 120, W, 120, '#4c5c3c'); R(c, 0, 130, W, 20, '#5c5c58'); for (let i = 0; i < 8; i++) R(c, i * 44, 139, 22, 2, '#e8e8e8');
  R(c, 220, 86, 80, 36, '#7c8478'); PF(c, [216, 88, 260, 72, 304, 88], '#6c7468'); R(c, 240, 100, 40, 22, '#2c2c2c');
  xs.forEach((fx, i) => f86(c, fx, 136 - lift * (1 + i * 0.4), 1.2, { tilt: -lift * 0.01 }));
}
/* ---- briefing: the instructor and the trainee before a board that says only '盛岡' ---- */
function briefing(c, t, o = {}) {
  bgF(c, '#2c2c28', t); R(c, 0, 132, W, 108, '#3c3428'); R(c, 120, 40, 140, 70, '#1c3c2c'); R(c, 120, 40, 140, 3, '#5c4c34'); R(c, 118, 108, 144, 4, '#5c4c34');
  TX(c, '訓練空域：盛岡', 134, 52, '#f0f0e0', 16, null); if (o.blank) { TX(c, '経路　？', 134, 76, '#c8c8b0', 16, null); }
  person(c, PIL_I, 96, 160, { f: -1, s: 1, arm: o.arm ? 'up' : null }); person(c, PIL_T, 50, 164, { f: -1, s: 0.95 });
}
/* ---- the 727 cockpit seen from behind the pilots: windows (sky), the yoke, the radio button glow ---- */
function cockpit(c, t, o = {}) {
  VG(c, 0, 0, W, 130, ['#2c5cac', '#7cacd8']); for (let i = 0; i < 6; i++) E(c, hash(i) * W, 110 + hash(i + 2) * 20, 30, 6, '#e8f0f8');
  if (o.f86) f86(c, o.f86[0], o.f86[1], o.f86[2], {});
  PF(c, [0, 0, 320, 0, 320, 30, 250, 40, 160, 34, 70, 40, 0, 30], '#2c2c30'); PF(c, [0, 120, 70, 96, 250, 96, 320, 120, 320, 240, 0, 240], '#3c3c40');
  R(c, 60, 34, 6, 70, '#2c2c30'); R(c, 254, 34, 6, 70, '#2c2c30'); R(c, 157, 34, 6, 64, '#2c2c30');
  for (let i = 0; i < 10; i++) { E(c, 90 + i * 16, 110, 5, 5, '#141414'); E(c, 90 + i * 16, 110, 3, 3, '#e8e8d8'); }
  for (const yx of [120, 200]) { c.save(); c.strokeStyle = '#1c1c1c'; c.lineWidth = 5; c.beginPath(); c.arc(yx, 136, 14, Math.PI * 0.9, Math.PI * 2.1); c.stroke(); c.restore(); R(c, yx - 3, 136, 6, 30, '#1c1c1c'); }
  if (o.key) { const on = o.key; R(c, 104, 128, 6, 4, on ? '#f84040' : '#5c1c1c'); if (on) glow(c, 107, 130, 16, 10, '#f86060', 0.5); }
}
/* ---- radio waves spreading from (x, y) ---- */
function waves(c, t, x, y, col = '#f8e060', n = 4) { for (let i = 0; i < n; i++) { const u = (t * 0.8 + i / n) % 1; c.save(); c.globalAlpha = 0.7 * (1 - u); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 6 + u * 50, -0.8, 0.8); c.stroke(); c.restore(); } }
/* ---- a parachute coming down over rice fields near Shizukuishi station; k 0..1 = descent ---- */
function paddy(c, t, k) {
  VG(c, 0, 0, W, 130, ['#4c84c8', '#a8c8e0']); PF(c, [0, 120, 80, 104, 160, 112, 240, 100, 320, 110, 320, 130, 0, 130], '#3c5c44');
  for (let i = 0; i < 6; i++) { R(c, 0, 130 + i * 12, W, 11, i % 2 ? '#5c8c3c' : '#4c7c34'); } R(c, 230, 116, 50, 14, '#8c7c6c'); R(c, 226, 112, 58, 5, '#5c4c3c');
  const px = 150 + Math.sin(t * 0.8) * 8, py = lerp(50, 104, k); PF(c, [px - 24, py, px - 18, py - 12, px, py - 16, px + 18, py - 12, px + 24, py], '#f0f0f0'); for (const dx of [-22, -8, 8, 22]) L(c, px + dx, py, px, py + 20, '#c8c8c8'); person(c, PIL_T, px, py + 36, { f: -1, s: 0.5 });
}
/* ---- an office: a big map sheet on the desk with NO route lines, three officers approving it in turn (o.n of them) ---- */
function officeMap(c, t, o = {}) {
  bgF(c, '#2c2820', t); R(c, 0, 128, W, 112, '#3c3020'); R(c, 40, 96, 240, 34, '#5c4430'); R(c, 40, 96, 240, 3, '#7c5c40');
  R(c, 90, 76, 140, 26, '#e8e0c8'); PF(c, [110, 80, 150, 78, 170, 90, 200, 84, 214, 96, 120, 98], '#c8d0a8'); E(c, 168, 88, 2, 2, '#c83c2c');
  if (o.stamp) for (let i = 0; i < o.stamp; i++) { E(c, 100 + i * 18, 92, 5, 5, '#c83c2c'); }
  const n = o.n == null ? 3 : o.n; for (let i = 0; i < n; i++) person(c, OFFICER, 70 + i * 90, 166, { f: -1, s: 0.95, flip: i === 2 });
}
function courtRoom(c, t) {
  bgF(c, '#2c241c', t); R(c, 0, 120, W, 120, '#1c160e'); R(c, 60, 66, 200, 54, '#5c3c24'); R(c, 60, 66, 200, 4, '#7c5434'); R(c, 150, 40, 20, 20, '#c8a048'); E(c, 160, 50, 6, 6, '#8c6c2c');
  for (let i = 0; i < 3; i++) person(c, JUDGE, 110 + i * 50, 110, { f: -1, s: 0.8 });
  R(c, 60, 104, 200, 16, '#4c301c');
}
/* ---- Japan's radar network (1991): a simple outline and 17 dots appearing with k ---- */
function radarNet(c, t, k) {
  bgF(c, '#081420', t); c.save(); c.strokeStyle = '#3c6c8c'; c.lineWidth = 2;
  const isl = [[[200, 20, 230, 26, 236, 44, 214, 50, 198, 40]], [[196, 56, 210, 60, 214, 90, 206, 120, 186, 140, 160, 150, 130, 156, 100, 160, 86, 154, 110, 140, 150, 130, 176, 116, 190, 90]], [[70, 160, 94, 162, 92, 180, 70, 178]], [[50, 170, 64, 176, 60, 200, 44, 196]]];
  for (const [pts] of isl) { c.beginPath(); for (let i = 0; i < pts.length; i += 2) i ? c.lineTo(pts[i], pts[i + 1]) : c.moveTo(pts[i], pts[i + 1]); c.closePath(); c.stroke(); } c.restore();
  const R17 = [[214, 34], [204, 66], [208, 96], [196, 118], [180, 132], [164, 140], [146, 140], [128, 148], [110, 152], [94, 156], [80, 168], [56, 186], [186, 104], [200, 84], [222, 40], [170, 124], [140, 150]];
  R17.forEach(([x, y], i) => { if (i / 17 > k) return; c.save(); c.globalAlpha = 0.25; E(c, x, y, 16, 16, '#40c880'); c.restore(); E(c, x, y, 2, 2, '#80f8b0'); });
}
/* ---- the memorial park in the forest: trees, the new tower, an arrow toward Mt Fuji ---- */
function forestPark(c, t, o = {}) {
  VG(c, 0, 0, W, 140, ['#7ca8d0', '#c8d8e0']); R(c, 0, 140, W, 100, '#3c5c34');
  for (let i = 0; i < 14; i++) { const tx = i * 24 - 4, th = 40 + (i * 7) % 20; R(c, tx + 8, 140 - 6, 4, 10, '#3c2c1c'); PF(c, [tx, 140, tx + 10, 140 - th, tx + 20, 140], i % 2 ? '#2c4c2c' : '#244424'); }
  R(c, 150, 70, 20, 76, '#d8d8d0'); PF(c, [146, 70, 160, 54, 174, 70], '#e8e8e0'); R(c, 140, 144, 40, 8, '#a8a8a0');
  for (let i = 0; i < 4; i++) { const fx = 120 + i * 26; R(c, fx, 146, 4, 10, '#5c7c3c'); E(c, fx + 2, 144, 4, 3, i % 2 ? '#f8f0f0' : '#f8e060'); }
}

/* ---- cast (1971) ---- */
const PIL_I = { id: 'pi', top: 'uniform', coat: '#5c6c48', pants: '#5c6c48', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#1c1814' };
const PIL_T = Object.assign({}, PIL_I, { id: 'pt', skin: '#e8c8a8' });
const OFFICER = { id: 'of', top: 'uniform', coat: '#3c4c64', pants: '#3c4c64', shoes: '#0c0c0c', skin: '#dcb898', hair: '#2c241c', hat: 'cap', hatCol: '#3c4c64' };
const JUDGE = { id: 'jd', top: 'jacket', coat: '#141414', shirt: '#e8e4d8', tie: '#141414', pants: '#141414', shoes: '#0c0c0c', skin: '#dcb898', hair: '#3c3c3c', hairStyle: 'short' };
// the radio voice (the instructor's emergency call): a pilot in a white helmet, visor up
function pilotFace(o = {}) {
  return SPR('pF' + (o.blink || 0), 48, 48, c => {
    const sk = '#e0c0a0', sk2 = shadeCol(sk, 0.8);
    PF(c, [0, 48, 6, 37, 42, 37, 48, 48], '#5c6c48'); R(c, 20, 37, 8, 4, '#4c5c3c');
    R(c, 19, 31, 10, 7, sk2); E(c, 24, 23, 11, 13, sk2); E(c, 23.5, 22.5, 10.5, 12.5, sk);
    E(c, 24, 14, 14, 11, '#e8e8e4'); R(c, 10, 14, 28, 6, '#e8e8e4'); R(c, 12, 10, 24, 5, '#3c4c5c'); R(c, 9, 18, 4, 12, '#d8d8d4'); R(c, 35, 18, 4, 12, '#d8d8d4');
    L(c, 17, 19, 22, 20, '#1c1814'); L(c, 26, 20, 31, 19, '#1c1814');
    for (const x0 of [19, 25]) { if (o.blink) R(c, x0, 23, 4, 1, '#3c2c24'); else { R(c, x0, 22, 4, 2, '#f0e8dc'); R(c, x0 + 1, 22, 2, 2, '#2c241c'); } }
    L(c, 24, 23, 23, 28, sk2); R(c, 22, 28, 3, 1, sk2); R(c, 20, 31, 8, 1, '#7c4c3c');
  });
}
const FACE = { radio: o => pilotFace(o) };
const PORTRAITS = {}; for (const k in FACE) PORTRAITS[k] = p => withMouth('pm' + k, FACE[k]({ blink: p.blink }), p, 24, 31);
const PASS1 = { id: 'pa1', top: 'jacket', coat: '#5c5c64', shirt: '#e8e4d8', tie: '#3c3c5c', pants: '#3c3c44', shoes: '#1c1c1c', skin: '#e0c0a0', hair: '#3c3c3c', hairStyle: 'short' };
const PASS2 = { id: 'pa2', top: 'jacket', coat: '#7c6c5c', shirt: '#e8e4d8', tie: '#5c3c3c', pants: '#4c4438', shoes: '#1c1c1c', skin: '#dcb898', hair: '#8c8c8c', hairStyle: 'short' };
