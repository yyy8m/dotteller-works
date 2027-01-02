/* ================= 歴史 #008 池田屋事件: cast, places, scenes =================
   The fighting is told in words only: no blade, no wound, no blood is drawn. The house is seen from the street; inside, only lamplight and moving shadows on paper screens. */
const SHINSEN = { id: 'sg', robe: '#5ca8c8', robe2: '#4c8cac', trim: '#f4f4f0', sash: '#1c1c24', skin: '#e0b890', hair: '#1c1c24', hat: 'mage' }; // 浅葱の羽織
const SHINSEN2 = { id: 'sg2', robe: '#24242c', robe2: '#1c1c24', trim: '#c8c8c0', sash: '#0c0c10', skin: '#e0b890', hair: '#1c1c24', hat: 'mage' };
const SHISHI = { id: 'ss', robe: '#4c4434', robe2: '#3c3424', trim: '#d8d0c0', sash: '#1c1814', skin: '#e0b890', hair: '#1c1c24', hat: 'mage' };
const KATSURA = { id: 'kt', robe: '#3c4c5c', robe2: '#2c3c4c', trim: '#ece8e0', sash: '#1c1c24', skin: '#ecc8a4', hair: '#1c1c24', hat: 'mage' };
const MERCHANT = { id: 'mc', robe: '#6c5c44', robe2: '#5c4c34', trim: '#e8e0d0', sash: '#2c2418', skin: '#e4c098', hair: '#1c1c24', hat: 'mage' };
const AIZU = { id: 'az', robe: '#5c5448', robe2: '#4c4438', trim: '#c8c0a8', sash: '#2c2418', skin: '#e4c098', hair: '#1c1c24', hat: 'jingasa', hatCol: '#2c2c30' };
const TOWNS = [
  { id: 't1', robe: '#6c5c4c', robe2: '#5c4c3c', trim: '#e8e0d0', sash: '#2c2418', skin: '#e8c8a0', hair: '#1c1c24', hat: 'mage' },
  { id: 't2', robe: '#8c4c5c', robe2: '#7c3c4c', trim: '#f0e0d0', sash: '#3c1c24', skin: '#f0d0b0', hair: '#1c1c24', hat: 'bun', hatCol: '#c8a040' },
  { id: 't3', robe: '#4c5c6c', robe2: '#3c4c5c', trim: '#e0e0d8', sash: '#1c2430', skin: '#e0b890', hair: '#1c1c24', hat: 'mage' },
];
const kondoFace = (o = {}) => samFace({ id: 'kdf', skin: '#e0b890', hair: '#1c1c24', kimono: '#5ca8c8', under: '#f4f4f0', pate: true, brows: 'sharp', eyes: o.eyes || 'open', crest: '#f4f4f0', blink: o.blink, grim: o.grim });
const hijiFace = (o = {}) => samFace({ id: 'hjf', skin: '#ecc8a4', hair: '#1c1c24', kimono: '#24242c', under: '#e8e8e0', pate: true, brows: 'sharp', eyes: o.eyes || 'narrow', thin: true, blink: o.blink });
const katsuraFace = (o = {}) => samFace({ id: 'ktf', skin: '#ecc8a4', hair: '#1c1c24', kimono: '#3c4c5c', under: '#ece8e0', pate: true, brows: 'soft', eyes: o.eyes || 'open', thin: true, blink: o.blink });
const KdC = (c, t, o = {}) => closeUp(c, t, kondoFace({ blink: blinkOf(t, 5), grim: o.grim }), { bg: o.bg || ['#0c1018', '#2c4c5c'] });
const HjC = (c, t, o = {}) => closeUp(c, t, hijiFace({ blink: blinkOf(t, 6) }), { bg: o.bg || ['#0c0c10', '#2c2c3c'] });
const KtC = (c, t, o = {}) => closeUp(c, t, katsuraFace({ blink: blinkOf(t, 7) }), { bg: o.bg || ['#0c1018', '#3c3c4c'] });
function TIME(c, t, t0, big, sub) { yearFlash(c, t, t0, big, 226, 92, sub); }

/* ---- places ---- */
// the night street by the Sanjō Kobashi: the little bridge on the left, the two-storey inn with lanterns; o.lit (upper floor lamps), o.shadows (moving shadows on the screens), o.closed (boarded), o.dawn
function ikedaya(c, t, o = {}) {
  const sky = o.dawn ? ['#2c3450', '#8c7c8c', '#e8b89c'] : o.day ? ['#8cb4d8', '#b8d0e0', '#e0e4dc'] : ['#04060c', '#0c1424', '#18203a'];
  VG(c, 0, 0, W, 150, sky); if (!o.dawn && !o.day) { for (let i = 0; i < 24; i++) P(c, (i * 83) % 320, (i * 41) % 60, i % 3 ? '#6c7488' : '#d8dce8'); E(c, 40, 30, 8, 8, '#e8e4c8'); }
  // neighbouring houses
  for (const x0 of [-40, 252]) { R(c, x0, 66, 110, 84, o.day ? '#8c7c64' : '#2c2820'); PF(c, [x0 - 6, 68, x0 + 55, 54, x0 + 116, 68], '#1c1c24'); for (let k = 0; k < 4; k++) R(c, x0 + 8 + k * 26, 110, 18, 30, o.day ? '#a89c84' : '#1c1814'); }
  // the inn
  const x = 82, w = 170; R(c, x, 36, w, 114, o.day ? '#9c8c70' : '#3c3428'); PF(c, [x - 10, 40, x + w / 2, 20, x + w + 10, 40], '#18181e'); R(c, x - 6, 84, w + 12, 6, '#18181e'); L(c, x - 6, 84, x + w + 6, 84, '#3c3c44');
  for (let k = 0; k < 5; k++) { const wx = x + 10 + k * 32, lit = o.lit && !o.closed; R(c, wx, 50, 26, 28, lit ? '#f4d890' : (o.day ? '#d8ccb0' : '#5c5040')); for (let j = 1; j < 3; j++) R(c, wx, 50 + j * 9, 26, 1, '#6c5c44'); R(c, wx + 12, 50, 1, 28, '#6c5c44');
    if (lit && o.shadows) { const sx = wx + 4 + Math.sin(t * (2 + k) + k * 2) * 8, on = Math.sin(t * 3 + k * 1.7) > 0; if (on) { R(c, sx, 56, 6, 22, '#4c3820'); E(c, sx + 3, 55, 3, 3, '#4c3820'); } } }
  if (o.lit && !o.closed) glow(c, x + w / 2, 64, 120, 40, '#f8d888', 0.18);
  R(c, x + 60, 114, 50, 36, o.closed ? '#4c3c2c' : (o.open ? '#08080c' : '#5c4c38')); if (o.closed) for (let k = 0; k < 3; k++) L(c, x + 58, 118 + k * 10, x + 112, 122 + k * 10, '#8c6c44', 2);
  R(c, x + 57, 92, 56, 20, '#e8e0d0'); TX(c, '池田屋', x + 61, 93, '#2c2018', 16, null);
  for (const lx of [x + 50, x + 122]) { L(c, lx, 92, lx, 104, '#2c2420'); E(c, lx, 110, 5, 7, o.closed ? '#8c8478' : '#f8d080'); if (!o.closed && !o.day) glow(c, lx, 110, 16, 12, '#f8c060', 0.3); }
  // the street and the river with the small bridge
  R(c, 0, 150, W, 90, o.day ? '#a89c84' : '#24221e'); if (o.river !== false) { R(c, 0, 150, 60, 14, '#1c2c44'); for (let i = 0; i < 4; i++) R(c, (i * 17 + t * 6) % 60, 154 + (i % 2) * 5, 8, 1, '#4c6c8c'); PF(c, [0, 150, 60, 146, 64, 150, 0, 154], '#5c4c38'); }
  if (o.dim) dim(c, o.dim);
}
// the Kyoto map: the palace (御所) at the top, the Kamo river, the streets Sanjō and Shijō, Mibu to the west. o.marks [[x,y,label,col]]
const KYO = { 御所: [150, 56], 池田屋: [196, 112], 四条小橋: [196, 138], 壬生: [60, 140], 三条: [160, 112], 井筒屋: [232, 146] };
function kyotoMap(c, t, o = {}) { bgF(c, '#1c1810'); R(c, 24, 36, 272, 128, '#d8ccb0'); R(c, 24, 36, 272, 2, '#8c7c5c'); for (let i = 0; i < 9; i++) R(c, 40 + i * 30, 40, 1, 122, '#c8bca0'); for (let j = 0; j < 5; j++) R(c, 28, 50 + j * 24, 264, 1, '#c8bca0');
  R(c, 248, 36, 8, 128, '#7ca0c0'); R(c, 120, 44, 60, 26, '#8c7c5c'); R(c, 124, 48, 52, 18, '#c8b088');
  R(c, 28, 110, 222, 3, '#6c5c44'); R(c, 28, 136, 222, 3, '#6c5c44');
  (o.marks || []).forEach(([k, col]) => { const [mx, my] = KYO[k]; E(c, mx, my, 4, 4, col || '#c81818'); if (o.labels !== false) tag(c, Math.min(mx + 10, 236), Math.max(my - 24, 44), k, '#f4ecd8', '#2c2018'); });
  if (o.dots) for (let i = 0; i < o.dots; i++) { const dx = 150 + (i % 6) * 16, dy = 100 + Math.floor(i / 6) * 14; E(c, dx, dy, 3, 3, '#3c6c9c'); L(c, dx - 2, dy, dx, dy + 2, '#f4f4f0'); L(c, dx, dy + 2, dx + 3, dy - 2, '#f4f4f0'); }
  if (o.routes) o.routes.forEach(([pts, k, col]) => arrowPath(c, pts, k, col, 2));
}
function sumiShop(c, t, o = {}) { VG(c, 0, 0, W, 150, ['#8cb4d8', '#b8d0e0', '#e0e4dc']); R(c, 30, 50, 260, 100, '#6c5c48'); PF(c, [20, 54, 160, 34, 300, 54], '#2c2c34'); R(c, 40, 60, 240, 14, '#2c241c'); TX(c, '炭・薪', 132, 59, '#f4ecd8', 16, null);
  for (let k = 0; k < 4; k++) { R(c, 50 + k * 60, 90, 44, 60, '#3c3024'); for (let j = 0; j < 4; j++) R(c, 54 + k * 60, 122 + j * 7, 36, 4, k % 2 ? '#1c1814' : '#8c6c44'); } R(c, 0, 150, W, 90, '#a89c84'); }
function gosho(c, t, o = {}) { VG(c, 0, 0, W, 150, o.night ? ['#04060c', '#0c1424', '#18203a'] : ['#8cb4d8', '#b8d0e0', '#e0e4dc']); R(c, 0, 100, W, 50, o.night ? '#3c3c40' : '#d8d0c0'); PF(c, [-10, 102, 330, 102, 320, 92, 0, 92], '#2c2c34');
  R(c, 110, 60, 100, 50, '#e8e0d0'); PF(c, [96, 64, 160, 38, 224, 64], '#3c3028'); R(c, 146, 80, 28, 30, '#8c2c1c'); R(c, 0, 150, W, 90, o.night ? '#24221e' : '#c8bca0');
  if (o.wind) for (let i = 0; i < 8; i++) { const x = (320 - (t * 140 + i * 50) % 380); L(c, x, 30 + i * 12, x + 24, 30 + i * 12, '#e8eef4'); } }
function tonsho(c, t, o = {}) { VG(c, 0, 0, W, 150, o.noon ? ['#8cb4d8', '#b8d0e0', '#e0e4dc'] : ['#2c3450', '#8c7c8c', '#e8b89c']); R(c, 40, 60, 240, 90, '#6c6050'); PF(c, [30, 64, 160, 40, 290, 64], '#2c2c34'); R(c, 130, 90, 60, 60, '#2c241c'); R(c, 136, 96, 48, 54, '#4c3c2c'); R(c, 120, 78, 80, 12, '#e8e0d0'); TX(c, '壬生屯所', 128, 75, '#2c2018', 16, null); R(c, 0, 150, W, 90, '#a89c84'); }
function graves(c, t) { VG(c, 0, 0, W, 150, ['#8c9cb4', '#c8ccd4', '#e8dcc8']); R(c, 0, 130, W, 110, '#8c8478'); for (let i = 0; i < 7; i++) { const x = 40 + i * 40; R(c, x - 8, 96 - (i % 2) * 6, 16, 40 + (i % 2) * 6, '#8c8c88'); R(c, x - 10, 134, 20, 6, '#6c6c68'); } }
function monument(c, t, o = {}) { VG(c, 0, 0, W, 150, ['#8cb4d8', '#b8d0e0', '#e0e4dc']); for (const x0 of [10, 210]) { R(c, x0, 40, 100, 110, '#8c8c94'); for (let j = 0; j < 5; j++) for (let k = 0; k < 4; k++) R(c, x0 + 8 + k * 24, 48 + j * 20, 16, 12, '#c8d8e8'); } R(c, 0, 150, W, 90, '#b8b0a0'); grave(c, 250, 52, ['池田屋', '騒動之址'], { ink: '#2c2c2c' }); }
function fireFar(c, t) { VG(c, 0, 0, W, 150, ['#1c0c0c', '#5c2414', '#c8642c']); for (let i = 0; i < 5; i++) { const p = (t * 0.2 + i / 5) % 1; c.save(); c.globalAlpha = 0.5 * (1 - p); E(c, 140 + i * 18 + p * 30, 110 - p * 80, 20 + p * 30, 12 + p * 14, '#2c2420'); c.restore(); } for (let i = 0; i < 8; i++) R(c, i * 44, 110 - (i % 3) * 8, 40, 40 + (i % 3) * 8, '#140c08'); R(c, 0, 150, W, 90, '#1c140c'); }
function records(c, t, o = {}) { bgF(c, '#1c140c'); scroll(c, 100, 44, ['幕府の記録', '御所に火を'], { h: 100 }); scroll(c, 220, 44, ['志士の記録', o.kido ? '仲間を救う会合' : '計画なし'], { h: 100, paper: '#e4dcc8' }); if (o.x) { L(c, 200, 80, 240, 130, '#c81818', 3); L(c, 240, 80, 200, 130, '#c81818', 3); } }
function search(c, t, k) { kyotoMap(c, t, { marks: [['池田屋'], ['井筒屋', '#3c6c9c']], dots: Math.floor(12 * k) }); }
function shinsenLine(c, t, x0, y, n, o = {}) { const f = o.walk ? Math.floor(t * 5) % 4 : -1; for (let i = 0; i < n; i++) robe(c, i === 0 && o.lead ? SHINSEN : (i % 2 ? SHINSEN2 : SHINSEN), x0 + i * 22 * (o.s || 1), y + (i % 2) * 3, { s: o.s || 1, f: o.walk ? (f + i) % 4 : -1, flip: o.flip }); }
function crowdT(c, t, x0, y, n, o = {}) { for (let i = 0; i < n; i++) robe(c, TOWNS[i % 3], x0 + i * 26, y + (i % 2) * 3, { flip: o.flip, s: o.s || 1 }); }

/* ---- scenes ---- */
/* IZ: the opening — the inn at night; four men at the door; the name rings out */
const IZ = {
  name: '池田屋', ch: '池田屋', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['O1', 'O2', 'O3']);
    if (b === 'O3') { if (!after(S, t, 'O3', 3)) { tonsho(c, t, { noon: true }); crowdT(c, t, 30, 160, 3); crowdT(c, t, 236, 160, 3, { flip: true }); shinsenLine(c, t, 120, 162, 4, { lead: true }); plate(c, 40, 44, '新選組の名は、天下に', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
      ikedaya(c, t, { lit: true, dim: 0.35 }); plate(c, 40, 44, '本当は、何が', '#f8e8b0'); plate(c, 40, 68, '話し合われていたのか', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'O3', 3), lastSe(S)), fx: 160, fy: 90 }; }
    if (b === 'O2') { ikedaya(c, t, { lit: true, shadows: true }); const k = sg(t, at(S, 'O2', 2), at(S, 'O2', 4)); shinsenLine(c, t, lerp(-60, 110, k), 160, 4, { walk: k < 1, lead: true }); plate(c, 40, 44, '2階に、20数名', '#f8e8b0'); if (after(S, t, 'O2', 3)) plate(c, 40, 68, '踏み込んだのは、4人', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 110 }; }
    ikedaya(c, t, { lit: true }); plate(c, 40, 44, '京都　三条小橋', '#f8e8b0'); if (after(S, t, 'O1', 2)) plate(c, 40, 68, '旅籠　池田屋', '#f8c8a8'); TIME(c, t, at(S, 'O1', 0), '元治元年', '6月5日');
    return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 100 };
  }
};

/* IA: Kyoto at the end of the Edo period; the coup of 8/18; the guard of the city */
const IA = {
  name: '幕末の京都', ch: '幕末の京都', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L1', 'L2', 'L3']);
    if (b === 'L3') { if (!after(S, t, 'L3', 2)) { kyotoMap(c, t, { marks: [['御所']] }); plate(c, 40, 44, '勢いを、取り戻したい', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; } ikedaya(c, t, { day: true, river: false }); shinsenLine(c, t, lerp(-40, 120, sg(t, at(S, 'L3', 2), lastSe(S))), 160, 4, { walk: true, lead: true }); plate(c, 40, 44, '京都守護職', '#f8e8b0'); plate(c, 40, 68, '新選組に、警備と捜索', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L2') { gosho(c, t, {}); robe(c, AIZU, 110, 160); robe(c, SHISHI, 220, 160, { flip: true }); plate(c, 40, 44, '八月十八日の政変', '#f8e8b0'); if (after(S, t, 'L2', 3)) plate(c, 40, 68, '長州藩、力を失う', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    ikedaya(c, t, { day: true }); crowdT(c, t, 40, 162, 3); robe(c, SHISHI, 230, 162, { flip: true }); robe(c, SHISHI, 262, 160, { flip: true }); plate(c, 40, 44, '幕末の京都', '#f8e8b0'); if (after(S, t, 'L1', 2)) plate(c, 40, 68, '諸藩の浪士が、ひそむ', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* IB: the charcoal dealer Masuya Kiemon = Furutaka Shuntarō; letters found */
const IB = {
  name: '枡屋喜右衛門', ch: '枡屋喜右衛門', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L4', 'L5', 'L6']);
    if (b === 'L6') { bgF(c, '#1c140c'); scroll(c, 246, 44, ['長州藩へ', '書状'], { h: 100 }); R(c, 150, 110, 60, 30, '#3c3024'); R(c, 154, 114, 52, 22, '#5c4c38'); L(c, 154, 114, 206, 136, '#2c241c'); plate(c, 40, 44, '武器や、長州藩との手紙', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L5') { sumiShop(c, t); robe(c, MERCHANT, 262, 160, {}); plate(c, 40, 92, '枡屋喜右衛門', '#f8e8b0'); if (after(S, t, 'L5', 2)) plate(c, 40, 116, '本当の名は、古高俊太郎', '#f8c8a8'); return { z: 1.04, fx: 160, fy: 120 }; }
    sumiShop(c, t); robe(c, SHINSEN2, 50, 160, {}); robe(c, SHINSEN2, 76, 160, {}); robe(c, MERCHANT, 185, 160, { flip: true }); TIME(c, t, at(S, 'L4', 0), '1864年', '5月下旬'); plate(c, 40, 92, '山崎丞、島田魁ら', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 120 };
  }
};

/* IC: the arrest at dawn; the confession as it is told (the palace, the wind, the names) */
const IC = {
  name: '自白', ch: '自白', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L7', 'L8', 'L9']);
    if (b === 'L9') { bgF(c, '#1c140c'); scroll(c, 236, 44, ['一橋慶喜', '松平容保'], { h: 100 }); plate(c, 40, 44, '中川宮を、閉じ込め', '#f8e8b0'); if (after(S, t, 'L9', 2)) plate(c, 40, 68, '要人を、暗殺', '#f8c8a8'); if (after(S, t, 'L9', 4)) plate(c, 40, 92, '天皇を、長州へ', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L8') { gosho(c, t, { wind: true }); plate(c, 40, 44, '祇園祭の前、風の強い日', '#f8e8b0'); if (after(S, t, 'L8', 3)) plate(c, 40, 68, '御所に、火を放つ', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, at(S, 'L8', 0), lastSe(S)), fx: 160, fy: 80 }; }
    if (!after(S, t, 'L7', 2)) { tonsho(c, t, {}); robe(c, SHINSEN2, 110, 160); robe(c, MERCHANT, 160, 160, { arm: 'clasp' }); robe(c, SHINSEN2, 210, 160, { flip: true }); plate(c, 40, 44, '古高を、捕らえる', '#f8e8b0'); TIME(c, t, at(S, 'L7', 0), '6月5日', '早朝'); return { z: 1.03, fx: 160, fy: 120 }; }
    HjC(c, t); plate(c, 40, 44, after(S, t, 'L7', 3) ? '自白させる' : '土方歳三', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* ID: the search begins without waiting; three squads; Kondō's letter: many sick */
const ID = {
  name: '捜索', ch: '捜索', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L10', 'L11', 'L12', 'L13']);
    if (b === 'L13') { bgF(c, '#1c140c'); scroll(c, 250, 44, ['病人多く', '人手少なし'], { h: 100 }); plate(c, 40, 44, '近藤の手紙', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L12') { kyotoMap(c, t, { marks: [['三条', '#3c6c9c'], ['四条小橋', '#3c6c9c']], labels: false }); const k = sg(t, at(S, 'L12', 2), lastSe(S)); arrowPath(c, [[70, 124], [140, 118], [196, 112]], k, '#c81818', 2); arrowPath(c, [[70, 124], [150, 136], [210, 138]], k, '#3c5ca8', 2); arrowPath(c, [[70, 124], [120, 148], [230, 150]], k, '#2c7c3c', 2); plate(c, 40, 44, '近藤隊10、土方隊12', '#f8e8b0'); plate(c, 40, 68, '井上隊12', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    if (b === 'L11') { ikedaya(c, t, { dawn: true, river: false }); shinsenLine(c, t, lerp(-60, 100, sg(t, at(S, 'L11', 1), lastSe(S))), 160, 5, { walk: true, lead: true }); plate(c, 40, 44, '援軍を、待たずに', '#f8e8b0'); if (after(S, t, 'L11', 2)) plate(c, 40, 68, '三条から、四条へ', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    KdC(c, t); plate(c, 40, 44, after(S, t, 'L10', 2) ? '町じゅうを、探す' : '近藤勇', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* IE: found at the inn; four go in; the night fight begins (only the building is seen) */
const IE = {
  name: '亥の刻', ch: '亥の刻', bgm: 'dread',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L14', 'L15', 'L16']);
    if (b === 'L16') { ikedaya(c, t, { lit: true, shadows: true, open: true }); return { z: 1.04 + 0.05 * sg(t, at(S, 'L16', 0), lastSe(S)), fx: 166, fy: 70 }; }
    if (b === 'L15') { ikedaya(c, t, { lit: true, open: true }); const k = sg(t, at(S, 'L15', 0), at(S, 'L15', 3)); shinsenLine(c, t, lerp(80, 150, k), 160, 4, { walk: k < 1, lead: true }); if (after(S, t, 'L15', 4)) { robe(c, SHINSEN2, 40, 160, {}); robe(c, SHINSEN2, 280, 160, { flip: true }); } plate(c, 40, 44, '近藤、沖田、永倉、藤堂', '#f8e8b0'); if (after(S, t, 'L15', 5)) plate(c, 40, 68, '相手は、20数名', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    ikedaya(c, t, { lit: true, shadows: true }); shinsenLine(c, t, 60, 160, 4, { lead: true }); TIME(c, t, at(S, 'L14', 0), '亥の刻', '夜10時'); plate(c, 40, 44, '池田屋に、志士たち', '#f8e8b0');
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* IF: the fight in words only — the screens, the back door, a found record, the reinforcements, the count */
const IF = {
  name: '真夜中', ch: '真夜中の戦い', bgm: 'hell',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L17', 'L18', 'L18b', 'L19', 'L20']);
    if (b === 'L20') { ikedaya(c, t, { lit: true }); shinsenLine(c, t, 40, 160, 3, { lead: true }); robe(c, AIZU, 250, 160, { flip: true }); robe(c, AIZU, 276, 160, { flip: true }); plate(c, 40, 44, '斬り捨てから、捕縛へ', '#f8e8b0'); if (after(S, t, 'L20', 2)) plate(c, 40, 68, '9名討ち取り、4名捕縛', '#f8c8a8'); if (after(S, t, 'L20', 4)) plate(c, 40, 92, '会津・桑名は、あとから', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L19') { ikedaya(c, t, { lit: true, shadows: true, open: true }); const k = sg(t, at(S, 'L19', 2), lastSe(S)); shinsenLine(c, t, lerp(-120, 20, k), 160, 5, { walk: k < 1 }); plate(c, 40, 44, '近藤と永倉、2人に', '#f8e8b0'); if (after(S, t, 'L19', 2)) plate(c, 40, 68, '土方隊が、駆けつける', '#f8c8a8'); return { z: 1.03, fx: 140, fy: 110 }; }
    if (b === 'L18b') { bgF(c, '#1c140c'); scroll(c, 250, 44, ['野老山の', '調書'], { h: 100 }); plate(c, 40, 44, '2009年、高知県の資料', '#f8e8b0'); if (after(S, t, 'L18b', 2)) plate(c, 40, 68, '太刀も、はかまも失う', '#f8c8a8'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L18') { ikedaya(c, t, { lit: true, shadows: true, dim: 0.25 }); plate(c, 40, 44, '裏口　奥沢、安藤、新田', '#f8e8b0'); if (after(S, t, 'L18', 3)) plate(c, 40, 68, '新選組にも、死者', '#f8c8c8'); return { z: 1.03, fx: 160, fy: 90 }; }
    ikedaya(c, t, { lit: true, shadows: true }); plate(c, 40, 44, '沖田、病に倒れる', '#f8e8b0'); if (after(S, t, 'L17', 3)) plate(c, 40, 68, '藤堂、額に傷', '#f8c8a8');
    return { z: 1.05, fx: 166, fy: 70 };
  }
};

/* IG: the morning sweep; waiting for the dawn; the march home at noon; the name rings out; the fallen buried */
const IG = {
  name: '夜明け', ch: '夜明け', bgm: 'memory',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L21', 'L22', 'L23', 'L24']);
    if (b === 'L24') { graves(c, t); plate(c, 40, 44, '吉田稔麿、宮部鼎蔵ら', '#f8e8b0'); if (after(S, t, 'L24', 3)) plate(c, 40, 68, '三縁寺に、葬られる', '#f8c8a8'); return { z: 1.02 + 0.03 * sg(t, at(S, 'L24', 0), lastSe(S)), fx: 160, fy: 110 }; }
    if (b === 'L23') { if (!after(S, t, 'L23', 2)) { KdC(c, t); plate(c, 40, 44, '新選組の名、天下に', '#f8e8b0'); return { z: 1.02, fx: 160, fy: 100 }; } bgF(c, '#1c140c'); scroll(c, 250, 44, ['洛陽動乱'], { h: 100 }); plate(c, 40, 44, '近藤の手紙', '#f8e8b0'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L22') { if (!after(S, t, 'L22', 4)) { ikedaya(c, t, { dawn: true }); shinsenLine(c, t, 90, 160, 4, { lead: true }); plate(c, 40, 44, '闇討ちを、おそれ', '#f8e8b0'); if (after(S, t, 'L22', 3)) plate(c, 40, 68, '夜明けを、待つ', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
      tonsho(c, t, { noon: true }); crowdT(c, t, 24, 160, 3); crowdT(c, t, 232, 160, 3, { flip: true }); shinsenLine(c, t, lerp(80, 130, sg(t, at(S, 'L22', 4), lastSe(S))), 162, 4, { walk: true, lead: true }); plate(c, 40, 44, '翌日の正午', '#f8e8b0'); if (after(S, t, 'L22', 6)) plate(c, 40, 68, '沿道は、見物の人', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    kyotoMap(c, t, { marks: [['池田屋'], ['三条', '#3c6c9c']], labels: false }); plate(c, 40, 44, '翌朝の、市中掃討', '#f8e8b0'); if (after(S, t, 'L21', 2)) plate(c, 40, 68, '20名あまりを、捕縛', '#f8c8a8');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* IH: the midpoint — the man who should have been there: Katsura Kogorō; his memoir, and a diary that says otherwise */
const IH = {
  name: '桂小五郎', ch: '桂小五郎', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L25', 'L26', 'L27']);
    if (b === 'L27') { bgF(c, '#1c140c'); scroll(c, 236, 44, ['鳥取藩士の', '日記'], { h: 100 }); plate(c, 40, 44, '事件の日、大島は', '#f8e8b0'); if (after(S, t, 'L27', 2)) plate(c, 40, 68, '江戸にいた', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L26') { hall(c, t, {}); robe(c, KATSURA, 130, 160, { pose: 'sit' }); robe(c, SHISHI, 200, 160, { pose: 'sit', flip: true }); plate(c, 40, 44, '早く着きすぎ、対馬藩邸へ', '#f8e8b0'); if (after(S, t, 'L26', 3)) plate(c, 40, 68, '難を逃れた（回想録）', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    KtC(c, t); plate(c, 40, 44, after(S, t, 'L25', 2) ? 'のちの、木戸孝允' : '長州藩　桂小五郎', '#f8e8b0');
    return { z: 1.02, fx: 160, fy: 100 };
  }
};

/* II: the innkeeper; the Kinmon incident; the Shinsengumi grows */
const II = {
  name: '事件のあと', ch: '事件のあと', bgm: 'requiem',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L28', 'L29', 'L30']);
    if (b === 'L30') { castle(c, t, { name: '江戸' }); shinsenLine(c, t, 60, 160, 6, {}); plate(c, 40, 44, '江戸で、隊士を集める', '#f8e8b0'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L29') { fireFar(c, t); plate(c, 40, 44, '長州藩、兵を挙げる', '#f8e8b0'); if (after(S, t, 'L29', 2)) plate(c, 40, 68, '禁門の変', '#f8c8a8'); TIME(c, t, at(S, 'L29', 2), '7月19日', ''); return { z: 1.03, fx: 160, fy: 100 }; }
    ikedaya(c, t, { day: true, closed: true }); plate(c, 40, 44, '主人・惣兵衛、獄死', '#f8e8b0'); if (after(S, t, 'L28', 2)) plate(c, 40, 68, '7か月の営業停止', '#f8c8a8');
    return { z: 1.03, fx: 160, fy: 110 };
  }
};

/* IJ: the question (before the pause) */
const IJ = {
  name: '本当の会合', ch: '本当の会合', bgm: null,
  init(S) { S.dur = lastSe(S) + 0.8; },
  draw(c, t, S) { ikedaya(c, t, { lit: true, dim: 0.45 - 0.2 * sg(t, 0, S.dur) }); plate(c, 40, 44, '本当に、御所への放火？', '#f8e8b0'); return { z: 1.03 + 0.04 * sg(t, 0, S.dur), fx: 166, fy: 70 }; }
};

/* IK: the truth — the plan is only in the shogunate's records; Kido's diary; Furutaka may have given only his name */
const IK = {
  name: '志士の記録', ch: '志士の記録', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L32', 'L33', 'L34', 'L35']);
    if (b === 'L35') { bgF(c, '#1c140c'); scroll(c, 250, 44, ['古高の日誌', '記述なし'], { h: 100 }); plate(c, 40, 44, '明かしたのは', '#f8e8b0'); if (after(S, t, 'L35', 2)) plate(c, 40, 68, '本当の名前だけ？', '#f8c8a8'); return { z: 1.03, fx: 180, fy: 100 }; }
    if (b === 'L34') { records(c, t, { kido: true }); return { z: 1.03, fx: 160, fy: 100 }; }
    records(c, t, { x: b === 'L33' && after(S, t, 'L33', 1) }); 
    return { z: 1.03, fx: 160, fy: 100 };
  }
};

/* IL: the meeting was sudden; they searched everywhere; they came for Miyabe; but the march was being called for */
const IL = {
  name: '偶然', ch: '偶然の発見', bgm: 'eerie',
  init(S) { S.dur = lastSe(S) + 1.0; },
  draw(c, t, S) {
    const b = beat(S, t, ['L36', 'L37', 'L38', 'L39', 'L40']);
    if (b === 'L40') { bgF(c, '#1c140c'); scroll(c, 236, 44, ['進発の令', '6月4日'], { h: 100 }); plate(c, 40, 44, 'ただし、長州では', '#f8e8b0'); if (after(S, t, 'L40', 2)) plate(c, 40, 68, '進発論', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    if (b === 'L39') { ikedaya(c, t, { lit: true, open: true }); shinsenLine(c, t, 110, 160, 4, { lead: true }); plate(c, 40, 44, '宮部と志士たちを', '#f8e8b0'); if (after(S, t, 'L39', 2)) plate(c, 40, 68, '偶然、見つけた', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L38') { sumiShop(c, t); robe(c, SHISHI, lerp(250, 340, sg(t, at(S, 'L38', 3), lastSe(S))), 160, { f: Math.floor(t * 5) % 4 }); plate(c, 40, 92, 'ねらいは、宮部鼎蔵', '#f8e8b0'); if (after(S, t, 'L38', 3)) plate(c, 40, 116, '一歩手前で、逃がされる', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 120 }; }
    if (b === 'L37') { search(c, t, sg(t, at(S, 'L37', 0), at(S, 'L37', 3))); plate(c, 40, 44, '片っ端から、探した', '#f8e8b0'); if (after(S, t, 'L37', 4)) plate(c, 40, 68, '場所は、知らなかった', '#f8c8a8'); return { z: 1.02, fx: 160, fy: 100 }; }
    bgF(c, '#1c140c'); scroll(c, 250, 44, ['桂の手記', '会合は急に'], { h: 100 }); plate(c, 40, 44, '古高が捕まったあと', '#f8e8b0'); if (after(S, t, 'L36', 2)) plate(c, 40, 68, '急に、決まった', '#f8c8a8');
    return { z: 1.03, fx: 180, fy: 100 };
  }
};

/* IM: the novel's version of Yamazaki; the stone today; back to the night (ending) */
const IM = {
  name: '池田屋騒動之址', ch: '結び', bgm: 'ending',
  init(S) { S.dur = lastSe(S) + 3.2; S.tEnd = S.dur - 0.2; },
  draw(c, t, S) {
    const b = beat(S, t, ['L41', 'L42', 'L43']);
    if (b === 'L41') { ikedaya(c, t, { lit: true }); robe(c, MERCHANT, 166, 160, {}); R(c, 176, 140, 14, 18, '#8c6c44'); plate(c, 40, 44, '小説では、薬屋に変装', '#f8e8b0'); if (after(S, t, 'L41', 4)) plate(c, 40, 68, '名簿に、名がない', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; }
    if (b === 'L42') { monument(c, t); plate(c, 40, 44, '今、その場所に', '#f8e8b0'); if (after(S, t, 'L42', 4)) plate(c, 40, 68, '2009年、居酒屋に', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 100 }; }
    ikedaya(c, t, { lit: true }); plate(c, 40, 44, '焼き討ちを防いだ夜か', '#f8e8b0'); if (after(S, t, 'L43', 1)) plate(c, 40, 68, '仲間を救う夜か', '#f8c8a8'); dim(c, 0.1 + 0.5 * sg(t, at(S, 'L43', 3), S.dur));
    return { z: 1.02 + 0.04 * sg(t, at(S, 'L43', 0), S.dur), fx: 166, fy: 80 };
  }
};
IM.ending = true;

/* ---- Short scenes ---- */
const SS1 = { name: '池田屋', ch: '', bgm: 'hell', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) { ikedaya(c, t, { lit: true, shadows: after(S, t, 'S1', 3) }); const k = sg(t, at(S, 'S1', 2), at(S, 'S1', 4)); shinsenLine(c, t, lerp(-60, 110, k), 160, 4, { walk: k < 1, lead: true }); plate(c, 40, 44, '元治元年6月5日', '#f8e8b0'); if (after(S, t, 'S1', 3)) plate(c, 40, 68, '20数名の志士', '#f8e8b0'); if (after(S, t, 'S1', 4)) plate(c, 40, 92, '踏み込んだのは、4人', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 110 }; } };
const SST = { name: '池田屋事件', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.3; }, draw(c, t, S) {
  if (after(S, t, 'T3', 0)) { records(c, t, { x: after(S, t, 'T3', 1) }); return { z: 1.03, fx: 160, fy: 100 }; }
  gosho(c, t, { wind: true }); plate(c, 40, 44, '御所に、火を放つ計画', '#f8c8a8'); return { z: 1.03, fx: 160, fy: 90 }; } };
const SS2 = { name: '枡屋', ch: '', bgm: 'dread', init(S) { S.dur = lastSe(S) + 0.6; }, draw(c, t, S) { sumiShop(c, t); robe(c, MERCHANT, 262, 160, {}); plate(c, 40, 92, 'あの夜、本当は', '#f8e8b0'); if (after(S, t, 'S2', 2)) plate(c, 40, 116, 'ひとりの、炭屋の男', '#f8c8a8'); return { z: 1.03 + 0.03 * sg(t, 0, S.dur), fx: 160, fy: 120 }; } };
[IZ, IA, IB, IC, ID, IE, IF, IG, IH, II, IJ, IK, IL, IM, SS1, SST, SS2].forEach(sc => sc.wideDY = 30);
