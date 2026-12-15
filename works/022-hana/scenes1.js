/* ================= 文庫 #022 鼻: helpers, cast, places, props & portraits ================= */
const ln = (S, id) => S.lines.find(l => l.id === id);
const at = (S, id, k = 0, def = 1e9) => { const l = ln(S, id); return l ? l.t0 + l.segs[Math.min(k, l.segs.length - 1)].a : def; };
const lastSe = S => S.lines[S.lines.length - 1].se;
const inLine = (S, t, id) => { const l = ln(S, id); return l && t > l.t0 - 0.2 && t < l.se + 0.3; };
function withCuts(sc, cuts) { const base = sc.draw; sc.draw = function (c, t, S) { for (const [id, fn] of cuts) if (inLine(S, t, id)) { const r = fn(c, t, S); if (r) return r; } return base.call(this, c, t, S); }; return sc; }
function dim(c, a, col = '#06040a') { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function plate(c, x, y, txt, col = '#f8e8b0', bg = '#000000') { if (window.__ncuOn) y = Math.min(y, 36); if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - 4, y - 3, x + textSpr(txt, 16, col).width + 4, y + 19]); /* lets the tall crop see it */ window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; plate(cc, x, y, txt, col, bg); window.__uiq = q; }); return; } const s = textSpr(txt, 16, col); R(c, x - 4, y - 3, s.width + 8, 22, bg); TX(c, txt, x, y, col, 16, null); }
function robe(c, st, x, y, o = {}) { blit(c, robeFig(st, { f: o.f, pose: o.pose, arm: o.arm, expr: o.expr, blink: o.blink, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1, rot: o.rot }); }
const sit = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'sit' }, o));
const kneel = (c, st, x, y, o = {}) => robe(c, st, x, y, Object.assign({ pose: 'kneel' }, o));
const beat = (S, t, ids) => { let cur = ids[0]; for (const id of ids) if (t > at(S, id, 0) - 0.3) cur = id; return cur; };
const walk = t => Math.floor(t * 4) % 4;

const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; }; // 0..1 through a line
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function rain(c, t, a = 1, n = 70) { c.save(); c.globalAlpha = 0.5 * a; for (let i = 0; i < n; i++) { const x = (hash(i) * 360 + t * 50) % 340 - 10, y = (hash(i + 99) * 200 + t * 260) % 200 - 10; L(c, x, y, x - 3, y + 8, '#a8b8d0'); } c.restore(); }
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });

/* ---- cast (Ike-no-o temple, Heian period) ---- */
const NAIGU = { id: 'nj', spk: 'naigu', robe: '#5c3c6c', robe2: '#4c2c5c', trim: '#d8c8a0', sash: '#c8a048', skin: '#e0bc98', skin2: '#c09c78', hair: '#d8c4a8', hat: null, old: true };
const DESHI = { id: 'de', spk: 'deshi', robe: '#3c3c44', robe2: '#2c2c34', trim: '#a8a8b0', sash: '#6c6c74', skin: '#e4c4a4', skin2: '#c4a484', hair: '#d0b494' };
const CHUDO = { id: 'cd', spk: 'chudoji', robe: '#c8b890', robe2: '#a89870', trim: '#f4ecdc', sash: '#8c4c3c', skin: '#f0d0b0', skin2: '#d0b090', hair: '#1c1c24', hat: 'bun' };
const GEHO = { id: 'gh', robe: '#5c5448', robe2: '#4c4438', trim: '#b8b0a0', sash: '#2c2c2c', skin: '#dcb898', skin2: '#bc9878', hair: '#cbb090' };
const SAMU = { id: 'sm', robe: '#2c4c6c', robe2: '#1c3c5c', trim: '#c8d0d8', sash: '#141c24', skin: '#e0c0a0', skin2: '#c0a080', hair: '#141418', hat: 'eboshi' };
const ZOKU1 = { id: 'z1', robe: '#2c3c6c', robe2: '#1c2c5c', trim: '#e8e0c8', sash: '#5c4c3c', skin: '#e8c8a8', skin2: '#c8a888', hair: '#141418', hat: 'eboshi' }; // 紺の水干
const ZOKU2 = { id: 'z2', robe: '#e8e4d8', robe2: '#c8c4b8', trim: '#8c8474', sash: '#5c5448', skin: '#e8c8a8', skin2: '#c8a888', hair: '#141418', hat: 'bun' }; // 白の帷子
const ZOKU3 = { id: 'z3', robe: '#e89c3c', robe2: '#c87c2c', trim: '#f4e8c8', sash: '#5c3c1c', skin: '#e8c8a8', skin2: '#c8a888', hair: '#141418', hat: 'cap', hatCol: '#e8943c' }; // 柑子色の帽子
const ZOKU4 = { id: 'z4', robe: '#6c6458', robe2: '#5c5448', trim: '#a8a090', sash: '#3c3830', skin: '#e0c0a0', skin2: '#c0a080', hair: '#d0b494' }; // 椎鈍の法衣

// the nose on a standing/sitting figure. x,y = the figure's feet anchor (same as robe()); o.pose, o.s, o.len (0 short .. 1 the long nose), o.lift (held up by a board, 0..1), o.sway
function noseOn(c, x, y, o = {}) {
  const s = o.s || 1, top = o.pose === 'sit' ? 18 : o.pose === 'kneel' ? 16 : 0, bow = o.pose === 'bow' ? 10 : 0;
  const hx = x + (o.flip ? 0 : 0), hy = y - (57 - (11 + top + bow)) * s;
  const len = o.len == null ? 1 : o.len, sk = o.sk || NAIGU.skin, sk2 = o.sk2 || NAIGU.skin2;
  const ol = '#7c5438';
  if (len < 0.25) { R(c, hx - 1.5 * s, hy + 0.5 * s, 3 * s, 3.5 * s, ol); R(c, hx - 1 * s, hy + 0.5 * s, 2 * s, 2.5 * s, sk); return; }
  const L1 = 4 + 15 * len, ang = (o.lift || 0) * -1.25 + (o.sway || 0);
  c.save(); c.translate(hx, hy + 1 * s); c.rotate(ang); c.scale(s, s);
  R(c, -2.5, 0, 5, L1, ol); E(c, 0, L1, 3.4, 2.8, ol); R(c, -1.5, 0, 3, L1, sk); E(c, 0, L1 - 0.3, 2.4, 1.9, sk); R(c, -1, 1, 1, L1 - 2, '#f0d4b4'); P(c, -1, L1 + 1, '#3c2418'); P(c, 1, L1 + 1, '#3c2418');
  if (o.red) { c.globalAlpha = 0.6; R(c, -1, 3, 2, 2, '#d86c5c'); R(c, 0, L1 - 6, 2, 2, '#d86c5c'); }
  c.restore();
}
// Naigu (robe figure + the nose)
function naigu(c, x, y, o = {}) { robe(c, NAIGU, x, y, o); noseOn(c, x, y, o); }

/* ---- places ---- */
function temple(c, t, o = {}) {
  if (o.night) nightSky(c, t, 120); else VG(c, 0, 0, W, 120, o.dusk ? ['#2c3450', '#8c6c7c', '#e8a87c'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  if (o.night && !o.rain) moon(c, 268, 26, 8, t);
  PF(c, [40, 66, 150, 28, 260, 66], o.night ? '#141418' : '#2c2c34'); R(c, 34, 64, 232, 4, '#0c0c10'); R(c, 56, 68, 188, 44, o.night ? '#2c2014' : '#5c4430'); for (let i = 0; i < 6; i++) R(c, 60 + i * 36, 68, 4, 44, o.night ? '#1c140c' : '#3c2c1c'); // the hall
  R(c, 44, 108, 212, 6, o.night ? '#3c2c1c' : '#8c6c44'); R(c, 44, 114, 212, 3, '#1c140c'); for (let i = 0; i < 6; i++) R(c, 50 + i * 40, 117, 3, 10, '#2c2014'); // the veranda
  R(c, 0, 126, W, 64, o.night ? '#1c1c18' : '#7c7460'); for (let i = 0; i < 20; i++) R(c, (i * 37) % W, 132 + (i * 23) % 50, 6, 2, o.night ? '#2c2c28' : '#8c8470');
  for (const [x, h] of [[14, 70], [300, 84]]) { L(c, x, 126, x + 2, 126 - h, '#2c1c14', 3); for (let k = 0; k < 3; k++) E(c, x + (k % 2 ? 10 : -6), 126 - h + k * 16, 16, 6, o.night ? '#0c1810' : '#2c4c2c'); }
  R(c, 276, 112, 10, 14, '#5c5c58'); PF(c, [270, 112, 281, 104, 292, 112], '#4c4c48'); E(c, 281, 117, 2, 2, o.night ? '#f8d888' : '#2c2c2c');
  if (o.rain) { rain(c, t, 1); dim(c, 0.15); }
}
// the back veranda at night, seen close: floorboards, a sliding door with a lamp behind it, the dark garden
function engawa(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c0c14'); nightSky(c, t, 90); if (!o.dark) moon(c, 60, 24, 7, t);
  R(c, 0, 60, W, 70, '#141c14'); for (let i = 0; i < 8; i++) { const x = i * 44 + 10; E(c, x, 74 + (i % 3) * 4, 20, 10, '#0c140c'); }
  R(c, 0, 0, 40, 160, '#24180e'); R(c, 280, 0, 40, 160, '#24180e'); R(c, 0, 0, W, 12, '#1c140c'); // pillars and eave
  R(c, 0, 128, W, 62, '#5c4430'); for (let i = 0; i < 8; i++) R(c, 0, 132 + i * 8, W, 1, '#4c3824'); R(c, 0, 126, W, 3, '#3c2c1c'); // floorboards
  if (o.lamp !== false && !o.dark) { glow(c, 160, 160, 140, 60, '#f8d888', 0.12); }
  for (let i = 0; i < 8; i++) { const x = (hash(i * 3) * W + t * 6 * (1 + hash(i))) % (W + 20) - 10, y = 70 + hash(i * 11) * 50 + Math.sin(t * 1.5 + i) * 6; c.save(); c.globalAlpha = 0.5 + 0.4 * Math.sin(t * 2 + i * 1.7); R(c, x, y, 1, 1, o.dark ? '#a8c8f8' : '#d8f088'); c.restore(); } // insects / drifting motes over the garden
  if (o.dark) dim(c, o.dark);
}
// the graveyard by the shore: rows of stone monuments, a large one for the child emperor, rain and wisps. o.lantern (temple men with lanterns), o.wisps 0..1
// a priest's room by lamplight (the morning question, the sutra night)
function room(c, t, o = {}) {
  R(c, 0, 0, W, H, '#2c2014'); R(c, 0, 0, W, 112, o.day ? '#6c5438' : '#3c2c1c'); R(c, 0, 0, W, 10, '#1c140c');
  for (let i = 0; i < 6; i++) { const x = 8 + i * 52; R(c, x, 14, 46, 96, o.day ? '#e8dcc0' : '#b8a888'); for (let k = 1; k < 4; k++) R(c, x, 14 + k * 24, 46, 1, '#8c7c64'); R(c, x + 22, 14, 2, 96, '#8c7c64'); }
  if (o.dusk) { c.save(); c.globalAlpha = 0.35; R(c, 0, 14, W, 96, '#f8883c'); c.restore(); }
  R(c, 0, 110, W, 4, '#1c140c'); R(c, 0, 114, W, 76, '#8c845c'); for (let i = 0; i < 7; i++) R(c, i * 54, 114, 1, 76, '#6c6444'); R(c, 0, 150, W, 1, '#6c6444');
  if (o.lamp !== false && !o.day) { R(c, 286, 92, 4, 24, '#3c2c1c'); R(c, 280, 80, 16, 14, '#f4e0a8'); glow(c, 288, 88, 50, 40 + 3 * Math.sin(t * 5), '#f8d888', 0.25 + 0.05 * Math.sin(t * 7)); }
  for (let i = 0; i < 14; i++) { const u = fr(t * 0.05 + hash(i * 5)), x = (hash(i) * W + Math.sin(t * 0.6 + i) * 12) % W, y = 20 + u * 150; c.save(); c.globalAlpha = 0.35 * Math.sin(u * Math.PI); R(c, x, y, 1, 1, '#f8e8c0'); c.restore(); } // dust in the light
}
// the sutra-covered body (front, seated): rows of tiny black characters on the skin; o.ears: 'bare' shows the two unwritten ears lit; o.half 0..1 how much is written (the brush goes down)
// the meal: a low tray, a bowl of rice/porridge; o.porridge (a white bowl)
function zen(c, x, y, o = {}) { R(c, x - 14, y, 28, 3, '#7c2c24'); R(c, x - 12, y + 3, 3, 6, '#5c1c18'); R(c, x + 9, y + 3, 3, 6, '#5c1c18'); E(c, x - 4, y - 2, 6, 3, '#2c1c14'); E(c, x - 4, y - 3, 5, 2, o.porridge ? '#f4f0e4' : '#f8f4ec'); E(c, x + 7, y - 1, 3, 2, '#5c3c2c'); }
// the five-storey pagoda with the wind-bells (風鐸) and the nine rings (九輪) on top; o.frost, o.ring (glint 0..1), o.bells (swing)
function pagoda(c, x, y, s = 1, t = 0, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let k = 0; k < 5; k++) { const w = 46 - k * 6, yy = -k * 22; R(c, -w / 2 + 6, yy - 16, w - 12, 16, '#5c2c20'); PF(c, [-w / 2 - 4, yy - 16, w / 2 + 4, yy - 16, w / 2 - 2, yy - 22, -w / 2 + 2, yy - 22], o.frost ? '#e8ecf4' : '#2c2c34'); L(c, -w / 2 - 4, yy - 16, w / 2 + 4, yy - 16, '#14141c'); for (let i = 0; i < 2; i++) R(c, -w / 2 + 9 + i * (w - 22), yy - 14, 4, 10, '#c8a048');
    if (o.bells != null) for (const sx of [-1, 1]) { const bx = sx * (w / 2 + 3), sw = Math.sin(t * 9 + k + sx) * o.bells; L(c, bx, yy - 16, bx + sw, yy - 12, '#3c3c3c'); R(c, bx + sw - 1, yy - 12, 3, 3, '#8c7c3c'); } }
  L(c, 0, -110, 0, -150, '#c8a048', 2); for (let i = 0; i < 9; i++) R(c, -3, -114 - i * 4, 6, 1, '#d8b858'); E(c, 0, -152, 2, 2, '#e8c868');
  if (o.ring) glow(c, 0, -132, 18, 22, '#fff4c8', 0.6 * o.ring);
  c.restore();
}
// the courtyard with ginkgo and horse-chestnut trees; o.gold (leaves fallen, the ground golden 0..1), o.wind (leaves blowing)
function courtyard(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.dawn ? ['#8ca8c8', '#d8c8b0', '#f4dcb0'] : ['#7ca8d0', '#a8c8e0', '#e0e4dc']);
  pagoda(c, 250, 120, 0.62, t, { frost: o.frost, ring: o.ring, bells: o.bells });
  R(c, 0, 118, W, 72, o.gold ? '#c8a038' : '#8c7c5c'); if (o.gold) for (let i = 0; i < 60; i++) R(c, (hash(i) * W) | 0, 120 + ((hash(i * 3) * 68) | 0), 3, 2, i % 3 ? '#f0c848' : '#e8a830');
  for (const [x, h, col] of [[40, 80, '#e8c040'], [120, 70, '#d89c30']]) { L(c, x, 120, x, 120 - h, '#4c3424', 4); for (let k = 0; k < 4; k++) L(c, x, 120 - h * 0.5 - k * 8, x + (k % 2 ? 14 : -14), 120 - h * 0.7 - k * 8, '#4c3424', 2); if (!o.gold) for (let k = 0; k < 5; k++) E(c, x + (k - 2) * 8, 120 - h - 4 + (k % 2) * 8, 14, 10, col); }
  if (o.wind) for (let i = 0; i < 14; i++) { const u = fr(t * 0.3 + hash(i)), xx = (hash(i * 5) * W + u * 120) % W, yy = 20 + u * 110 + Math.sin(t * 3 + i) * 6; R(c, xx, yy, 2, 2, i % 2 ? '#f0c848' : '#e8a830'); }
}
// the bath-house kettle: a metal pot with a tray lid that has a hole, steam rising
function kettle(c, x, y, t, o = {}) { E(c, x, y + 8, 16, 4, '#141418'); PF(c, [x - 16, y - 8, x + 16, y - 8, x + 14, y + 8, x - 14, y + 8], '#3c3c44'); R(c, x - 16, y - 10, 32, 3, '#5c5c64'); R(c, x - 20, y - 13, 40, 3, '#8c6c44'); E(c, x, y - 12, 3, 1.5, '#1c140c');
  for (let i = 0; i < 8; i++) { const u = fr(t * 0.6 + i / 8); c.save(); c.globalAlpha = 0.45 * (1 - u); E(c, x + Math.sin(u * 7 + i) * 8 + (i % 3 - 1) * 8, y - 14 - u * 40, 4 + u * 6, 3 + u * 4, '#f4f4f4'); c.restore(); } }
// a mirror on a stand (a round bronze mirror)
function mirror(c, x, y, o = {}) { R(c, x - 1, y, 3, 22, '#3c2c1c'); R(c, x - 8, y + 20, 18, 3, '#3c2c1c'); E(c, x, y - 8, 11, 11, '#8c6c34'); E(c, x, y - 8, 9, 9, o.lit ? '#d8d0b8' : '#a8a088'); E(c, x - 3, y - 11, 3, 2, '#f4f0e0'); }
// a dog (long-haired, thin)
function dog(c, x, y, t, o = {}) { const f = Math.floor(t * 10) % 2, d = o.flip ? -1 : 1; c.save(); c.translate(x, y); c.scale(d, 1); E(c, 0, -8, 11, 5, '#a8987c'); for (let i = 0; i < 5; i++) L(c, -9 + i * 4, -5, -10 + i * 4, -1, '#8c7c64'); E(c, 11, -12, 5, 4, '#a8987c'); PF(c, [9, -15, 11, -20, 13, -15], '#8c7c64'); R(c, 15, -12, 3, 2, '#8c7c64'); P(c, 16, -12, '#141414'); P(c, 12, -13, '#141414');
  for (const [lx, ph] of [[-7, 0], [-3, 1], [4, 0], [8, 1]]) L(c, lx, -4, lx + ((f + ph) % 2 ? 2 : -2), 2, '#8c7c64', 2); L(c, -11, -10, -16, -14 + f * 2, '#a8987c', 2); c.restore(); }
// a board (the nose-lifting board)
function board(c, x, y, ang = 0, len = 40) { c.save(); c.translate(x, y); c.rotate(ang); R(c, -2, -len / 2, 4, len, '#b8945c'); R(c, -2, -len / 2, 1, len, '#d8b47c'); c.restore(); }
// an open scroll with text lines (sources)
function scroll(c, x, y, w, t, title) { R(c, x - 4, y - 2, 4, 64, '#7c4c24'); R(c, x + w, y - 2, 4, 64, '#7c4c24'); R(c, x, y, w, 60, '#efe4c8'); for (let i = 0; i < Math.floor(w / 9); i++) for (let k = 0; k < 6; k++) R(c, x + w - 12 - i * 9, y + 6 + k * 8, 2, 5, '#3c3428'); if (title) { const s = textSpr(title, 16, '#f4e8c8'); c.drawImage(s, x + w / 2 - s.width / 2, y + 66); } }

/* ---- faces ---- */
function heianFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || '') + (o.sutra ? 's' : '') + (o.ghost ? 'g' : ''), 48, 48, c => {
    const sk = o.sk, sk2 = o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : 12;
    if (o.hair === 'long') PF(c, [8, 48, 7, 22, 13, 7, 35, 7, 41, 22, 40, 48], hc);
    PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); if (o.collar) { PF(c, [16, 37, 24, 47, 32, 37], o.collar[0]); if (o.collar[1]) PF(c, [19, 37, 24, 43, 29, 37], o.collar[1]); }
    if (o.armor) { for (let k = 0; k < 4; k++) R(c, 2 + k * 2, 38 + k * 2.5, 44 - k * 4, 2, k % 2 ? o.armor : shadeCol(o.armor, 0.7)); R(c, 0, 37, 10, 11, o.armor); R(c, 38, 37, 10, 11, o.armor); for (let k = 0; k < 3; k++) { R(c, 0, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); R(c, 38, 39 + k * 3, 10, 1, shadeCol(o.armor, 0.6)); } }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.hair === 'eboshi') { R(c, 13, 8, 22, 5, '#2c2c30'); PF(c, [12, 11, 36, 11, 34, 3, 27, 0, 14, 2], '#141418'); L(c, 12, 11, 36, 11, '#3c3c44'); P(c, 20, 4, '#3c3c48'); }
    else if (o.hair === 'long') { PF(c, [12, 22, 15, 9, 33, 9, 36, 22, 31, 12, 17, 12], hc); L(c, 24, 9, 24, 12, sk2); }
    else if (o.hair === 'bun') { R(c, 13, 8, 22, 5, hc); E(c, 24, 4, 5, 4, hc); R(c, 21, 7, 6, 1, '#5c5c64'); }
    else if (o.hair === 'shaved') { E(c, 24, 11, 11, 5, sk); E(c, 24, 10, 9, 3, DA(sk2, 0.5)); E(c, 19, 10, 3, 1.5, '#f8e4cc'); }
    E(c, 11.5 - (o.wide ? 1 : 0), 22, 2, 3, sk2); E(c, 36.5 + (o.wide ? 1 : 0), 22, 2, 3, sk2);
    const by = o.hair === 'long' ? 16 : 15;
    if (o.brow === 'sharp') { L(c, 15, by, 21, by + 2, '#2c2420', 2); L(c, 27, by + 2, 33, by, '#2c2420', 2); }
    else if (o.brow === 'grey') { L(c, 15, by, 21, by, '#a8a8a0', 2); L(c, 27, by, 33, by, '#a8a8a0', 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 1, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 33, by + 1, '#3c3030'); }
    else { L(c, 16, by, 21, by - 1, '#3c3030'); L(c, 27, by - 1, 32, by, '#3c3030'); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.closed) { ER(c, x0 + 2.5, ey, 3, 1.6, '#2c2020', Math.PI * 0.1, Math.PI * 0.9); continue; }
      if (o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.eye === 'sharp') { R(c, x0, ey, 5, 2, '#f0e8dc'); R(c, x0 + 2, ey, 2, 2, '#141010'); L(c, x0, ey - 1, x0 + 4, ey - 1, '#2c2020'); }
      else if (o.eye === 'small') { R(c, x0 + 1, ey, 3, 2, '#141010'); L(c, x0, ey + 2, x0 + 4, ey + 2, sk2); }
      else { L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0'); }
    }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); L(c, 18, 11, 30, 11, sk2); }
    if (o.mous) { L(c, 19, 28, 23, 27, '#1c1c24'); L(c, 25, 27, 29, 28, '#1c1c24'); }
    R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
    if (o.cheek) { E(c, 18, 27, 2, 1, o.cheek); E(c, 30, 27, 2, 1, o.cheek); }
    if (o.hair === 'kabuto') { // a heavy helmet: bowl, brim, neck guard, the horns; the face below is in shadow
      c.save(); c.globalAlpha = 0.55; R(c, 10, 12, 28, 12, '#06080c'); c.restore();
      E(c, 24, 10, 15, 9, '#1c1c24'); R(c, 7, 11, 34, 4, '#2c2c38'); for (let k = 0; k < 5; k++) L(c, 14 + k * 5, 2 + Math.abs(2 - k), 14 + k * 5, 11, '#34344a');
      PF(c, [4, 14, 10, 14, 8, 30, 2, 28], '#24283c'); PF(c, [44, 14, 38, 14, 40, 30, 46, 28], '#24283c'); for (let k = 0; k < 3; k++) { L(c, 3, 18 + k * 4, 9, 18 + k * 4, '#5c6488'); L(c, 39, 18 + k * 4, 45, 18 + k * 4, '#5c6488'); }
      PF(c, [18, 3, 12, -4, 15, 3], '#c8a048'); PF(c, [30, 3, 36, -4, 33, 3], '#c8a048'); R(c, 22, 2, 4, 3, '#c8a048');
      for (const x0 of [16, 27]) { R(c, x0 + 1, ey, 3, 1, '#a8c8f8'); }
    }
    if (o.sutra) { c.save(); c.beginPath(); c.ellipse(23.5, 21.5, fw - 0.5, 13.5, 0, 0, TAU); c.rect(19, 31, 10, 7); c.clip(); for (let r = 0; r < 9; r++) for (let k = 0; k < 7; k++) { const xx = 13 + k * 3.4 + (r % 2) * 1.5, yy = 9 + r * 3.2; if (Math.abs(yy - (by + 4)) < 3.0 && (Math.abs(xx - 18.5) < 4.5 || Math.abs(xx - 29.5) < 4.5)) continue; if (Math.abs(yy - 30) < 2.4 && Math.abs(xx - 24) < 5.5) continue; R(c, Math.round(xx), Math.round(yy), 2, 1, '#1c1418'); } c.restore(); c.save(); c.beginPath(); c.rect(2, 37, 44, 11); c.clip(); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) R(c, 4 + k * 3.5 + (r % 2), 39 + r * 3, 2, 1, '#1c1418'); c.restore(); for (const x0 of [16, 27]) { if (o.closed) { R(c, x0 - 1, ey - 1, 7, 3, '#e8c8a4'); R(c, x0, ey, 5, 1, '#1c1418'); R(c, x0 + 1, ey + 1, 3, 1, '#1c1418'); } else R(c, x0, ey + 1, 5, 2, '#1c1418'); } R(c, 21, 30, 6, 2, o.lip || '#8c5c4c'); E(c, 11.5, 22, 2, 3, '#f4dcbc'); E(c, 36.5, 22, 2, 3, '#f4dcbc'); }
    if (o.ghost) { c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.3; R(c, 0, 0, 48, 48, '#5c8cd8'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  });
}
// the long nose drawn over a 48x48 face: len 0..1
function drawNose(c, len, o = {}) { const sk = o.sk || '#e0bc98', sk2 = o.sk2 || '#c09c78';
  if (len < 0.25) { R(c, 22, 23, 4, 6, sk2); R(c, 22.5, 23, 3, 5, sk); P(c, 22, 28, '#6c4c3c'); P(c, 25, 28, '#6c4c3c'); if (o.red) { c.save(); c.globalAlpha = 0.5; R(c, 21, 26, 2, 2, '#d86c5c'); R(c, 25, 24, 2, 2, '#d86c5c'); c.restore(); } return; }
  const L1 = 8 + 13 * len; R(c, 21, 22, 6, L1, sk2); R(c, 21.5, 22, 5, L1, sk); R(c, 22.5, 24, 1, L1 - 4, '#ecd0b0'); E(c, 24, 22 + L1, 5, 3.6, sk2); E(c, 24, 21.5 + L1, 4.4, 3, sk); R(c, 22, 23 + L1, 1, 1, '#6c4c3c'); R(c, 25, 23 + L1, 1, 1, '#6c4c3c'); R(c, 26, 24, 1, L1 - 2, sk2); }
function faceNose(key, base, len, o = {}) { return SPR(key, 48, 48, c => { c.drawImage(base, 0, 0); drawNose(c, len, o); }); }
const naiguBase = (o = {}) => heianFace('njF' + (o.brow || '') + (o.eye || ''), Object.assign({ sk: '#e0bc98', sk2: '#c09c78', cloth: '#5c3c6c', collar: ['#d8c8a0', '#c8a048'], hair: 'shaved', brow: 'grey', eye: 'small', wrinkles: true }, o));
const naiguFace = (o = {}) => faceNose('njN' + (o.len == null ? 1 : o.len) + (o.blink || 0) + (o.brow || '') + (o.eye || '') + (o.red ? 'r' : ''), naiguBase(o), o.len == null ? 1 : o.len, o);
const deshiFace = (o = {}) => heianFace('deF', Object.assign({ sk: '#e4c4a4', sk2: '#c4a484', cloth: '#3c3c44', collar: ['#a8a8b0'], hair: 'shaved', brow: 'gentle', eye: 'gentle' }, o));
const chudoFace = (o = {}) => heianFace('cdF', Object.assign({ sk: '#f0d0b0', sk2: '#d0b090', cloth: '#c8b890', collar: ['#f4ecdc'], hair: 'bun', brow: 'sharp', eye: 'gentle', cheek: '#f4b8a8' }, o));
const PORTRAITS = {
  naigu: p => { const len = window.__noseLen == null ? 1 : window.__noseLen, m = withMouth('pmnj', naiguBase({ blink: p.blink }), p, 24, 30); const [c2, x2] = slot('pmnj2', 48, 48); x2.clearRect(0, 0, 48, 48); x2.drawImage(m, 0, 0); drawNose(x2, len); return c2; },
  deshi: p => withMouth('pmde', deshiFace({ blink: p.blink }), p, 24, 30),
  chudoji: p => withMouth('pmcd', chudoFace({ blink: p.blink }), p, 24, 30),
};
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.14); c.scale(2 - k, 2 - k); c.globalAlpha = k; R(c, -w / 2, -16, w, 32, col); R(c, -w / 2 + 3, -13, w - 6, 26, '#f4f0e8'); const s = textSpr(txt, 16, col); c.drawImage(s, -s.width / 2, -9); c.restore(); }
