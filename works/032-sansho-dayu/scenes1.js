/* ================= 文庫 #032 山椒大夫: helpers (from #030), cast, faces, places, props ================= */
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

const pk = (S, t, id) => { const l = ln(S, id); return l ? sg(t, l.t0, l.se) : 0; }; // 0..1 through a line
const aft = (S, t, id, k = 0) => t > at(S, id, k) - 0.3;
function rain(c, t, a = 1, n = 70) { c.save(); c.globalAlpha = 0.5 * a; for (let i = 0; i < n; i++) { const x = (hash(i) * 360 + t * 50) % 340 - 10, y = (hash(i + 99) * 200 + t * 260) % 200 - 10; L(c, x, y, x - 3, y + 8, '#a8b8d0'); } c.restore(); }
const shake = (t, a = 1) => ({ x: Math.sin(t * 47) * a, y: Math.cos(t * 39) * a });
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
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - w / 2, y - 14, x + w / 2, y + 14]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }

/* ---- cast ---- */
const HAHA = { id: 'hh', spk: 'haha', robe: '#5c4c6c', robe2: '#4c3c5c', trim: '#d8d0c0', sash: '#3c2c3c', skin: '#f0d8c0', skin2: '#d0b8a0', hair: '#141418', female: true, long: true };
const ANJU = { id: 'aj', spk: 'anju', robe: '#c8645c', robe2: '#a8504c', trim: '#f0e0d0', sash: '#5c2c2c', skin: '#f4dcc4', skin2: '#d4bca4', hair: '#141418', female: true, long: true };
const ANJU_W = Object.assign({}, ANJU, { id: 'ajw', robe: '#8c7c64', robe2: '#7c6c54', trim: '#c8bca4', sash: '#4c3c2c' });   // the hemp work robe at the estate
const ANJU_C = Object.assign({}, ANJU_W, { id: 'ajc', female: false, long: false });                                            // after the hair is cut
const ZUSHIO = { id: 'zs', spk: 'zushio', robe: '#4c6c8c', robe2: '#3c5c7c', trim: '#e0e4e8', sash: '#2c2c3c', skin: '#f0d0b0', skin2: '#d0b090', hair: '#141418', hat: 'bun', hatCol: '#141418' };
const ZUSHIO_W = Object.assign({}, ZUSHIO, { id: 'zsw', robe: '#7c6c54', robe2: '#6c5c44', trim: '#b8ac94', sash: '#3c3024' });
const ZUSHIO_M = Object.assign({}, ZUSHIO, { id: 'zsm', robe: '#2c2c30', robe2: '#1c1c20', trim: '#8c6c3c', sash: '#5c4c2c', hair: '#e8c8a8', hat: null });   // the shaven young monk
const MASA = { id: 'ms', robe: '#1c2c5c', robe2: '#142050', trim: '#d8d8e8', sash: '#c8a048', skin: '#ecccac', skin2: '#ccac8c', hair: '#141418', hat: 'eboshi' };
const UBA = { id: 'ub', robe: '#6c5c4c', robe2: '#5c4c3c', trim: '#c8bca8', sash: '#3c3024', skin: '#e4c8ac', skin2: '#c4a88c', hair: '#a8a8a0', female: true, old: true };
const YAMA = { id: 'ym', spk: 'yamaoka', robe: '#3c5454', robe2: '#2c4444', trim: '#a8b8b0', sash: '#1c2424', skin: '#c89868', skin2: '#a87848', hair: '#141418', hat: 'bun', hatCol: '#141418' };
const BOATMEN = [0, 1].map(i => ({ id: 'bm' + i, robe: ['#5c4c34', '#4c4c5c'][i], robe2: ['#4c3c24', '#3c3c4c'][i], trim: '#a89c84', sash: '#1c1c1c', skin: '#b88858', skin2: '#986838', hair: '#141418', hat: 'bun' }));
const SANSHO = { id: 'sd', spk: 'sansho', robe: '#7c241c', robe2: '#641c14', trim: '#d8b048', sash: '#2c1c14', skin: '#c8644c', skin2: '#a84c3c', hair: '#e0e0e0', old: true };
const JIRO = { id: 'jr', robe: '#3c4c6c', robe2: '#2c3c5c', trim: '#d0d4dc', sash: '#1c1c24', skin: '#e4c4a4', skin2: '#c4a484', hair: '#141418', hat: 'eboshi' };
const SABURO = { id: 'sb', spk: 'saburo', robe: '#24242c', robe2: '#1c1c20', trim: '#8c2c24', sash: '#5c1c14', skin: '#dcb898', skin2: '#bc9878', hair: '#141418', hat: 'eboshi' };
const KASHIRA = { id: 'ks', robe: '#5c4c3c', robe2: '#4c3c2c', trim: '#a89880', sash: '#2c241c', skin: '#d0a880', skin2: '#b08860', hair: '#141418', hat: 'cap', hatCol: '#2c241c' };
const KOHAGI = { id: 'kh', robe: '#8c8468', robe2: '#7c7458', trim: '#d8d0b8', sash: '#5c4c34', skin: '#f0d4b8', skin2: '#d0b498', hair: '#141418', female: true, long: true };
const KIKORI = { id: 'kk', robe: '#6c5c3c', robe2: '#5c4c2c', trim: '#a89878', sash: '#2c241c', skin: '#c49c74', skin2: '#a47c54', hair: '#141418', hat: 'zukin', hatCol: '#8c7c5c' };
const DONMYO = { id: 'dm', spk: 'donmyo', robe: '#2c2824', robe2: '#1c1814', trim: '#a87c3c', sash: '#8c5c2c', skin: '#dcb490', skin2: '#bc9470', hair: '#d0a880' };
const BELL = { id: 'bl', robe: '#5c5048', robe2: '#4c4038', trim: '#a89888', sash: '#2c2420', skin: '#d8b090', skin2: '#b89070', hair: '#e0e0d8', old: true };
const MORO = { id: 'mr', spk: 'morozane', robe: '#6c5c8c', robe2: '#5c4c7c', trim: '#e8e4f0', sash: '#6c5c8c', skin: '#ecd4bc', skin2: '#ccb49c', hair: '#c8c8c0', hat: 'eboshi' };
const ROUBO = { id: 'rb', spk: 'roubo', robe: '#7c7464', robe2: '#6c6454', trim: '#a8a090', sash: '#4c443c', skin: '#d8bca0', skin2: '#b89c80', hair: '#a8a49c', female: true, long: true };
const SLAVES = [0, 1, 2, 3, 4].map(i => ({ id: 'sl' + i, robe: ['#7c6c54', '#6c6450', '#847058', '#6c5c48', '#7c745c'][i], robe2: ['#6c5c44', '#5c5440', '#746048', '#5c4c38', '#6c644c'][i], trim: '#a89c84', sash: '#3c3024', skin: i % 2 ? '#c8a07c' : '#d8b08c', skin2: i % 2 ? '#a8805c' : '#b8906c', hair: '#141418', female: i === 1 || i === 4, long: i === 1 || i === 4 }));
const MEN = [0, 1, 2, 3].map(i => ({ id: 'mn' + i, robe: ['#3c3c44', '#4c3c34', '#34404c', '#443c3c'][i], robe2: ['#2c2c34', '#3c2c24', '#24303c', '#342c2c'][i], trim: '#8c8478', sash: '#1c1c1c', skin: '#d0a880', skin2: '#b08860', hair: '#141418', hat: 'eboshi' }));
const MONKS = [0, 1].map(i => ({ id: 'mk' + i, robe: '#3c3834', robe2: '#2c2824', trim: '#a87c3c', sash: '#8c5c2c', skin: '#e0bc98', skin2: '#c09c78', hair: '#d8b490' }));
const FREED = SLAVES;

/* ---- faces ---- */
const hahaFace = (o = {}) => SPR('hhX' + (o.sad ? 's' : '') + (o.blink || 0), 48, 48, x => { x.drawImage(heianFace('hhF' + (o.sad ? 's' : ''), Object.assign({ sk: '#f0d8c0', sk2: '#d0b8a0', cloth: '#5c4c6c', collar: ['#d8d0c0'], hair: 'long', brow: o.sad ? 'worry' : undefined, lip: '#b86858' }, o)), 0, 0); R(x, 19, 7, 10, 6, '#141418'); });
// 安寿: long hair; o.work the hemp robe; o.cut the hair cropped at the jaw (after the sickle); o.set the brows drawn together
function anjuFace(o = {}) {
  const key = 'ajF' + (o.work ? 'w' : '') + (o.cut ? 'c' : '') + (o.set ? 's' : '') + (o.glow ? 'g' : '') + (o.blink || 0);
  return SPR(key, 48, 48, x => {
    x.drawImage(heianFace('ajH' + key, Object.assign({ sk: '#f4dcc4', sk2: '#d4bca4', cloth: o.work || o.cut ? '#8c7c64' : '#c8645c', collar: [o.work || o.cut ? '#c8bca4' : '#f0e0d0'], hair: o.cut ? undefined : 'long', brow: o.set ? 'worry' : undefined, cheek: o.glow ? '#f09890' : '#ecb0a0', lip: '#c07060' }, o)), 0, 0);
    if (!o.cut) R(x, 19, 7, 10, 6, '#141418');
    if (o.cut) { PF(x, [9, 31, 9, 14, 14, 6, 34, 6, 39, 14, 39, 31, 35, 31, 35, 17, 31, 12, 24, 13, 17, 12, 13, 17, 13, 31], '#141418'); L(x, 16, 9, 30, 9, '#2c2c34'); }
    if (o.set) { L(x, 22, 14, 23, 16, DA('#5c4038', 0.6)); L(x, 26, 14, 25, 16, DA('#5c4038', 0.6)); }
  });
}
const zushioFace = (o = {}) => heianFace('zsF' + (o.monk ? 'm' : '') + (o.work ? 'w' : '') + (o.cry ? 'c' : ''), Object.assign({ sk: '#f0d0b0', sk2: '#d0b090', cloth: o.monk ? '#2c2c30' : o.work ? '#7c6c54' : '#4c6c8c', collar: [o.monk ? '#8c6c3c' : '#e0e4e8'], hair: o.monk ? 'shaved' : 'bun', brow: o.cry ? 'worry' : undefined, cheek: '#e8a890' }, o));
const masaFace = (o = {}) => SPR('msF' + (o.blink || 0) + (o.cry ? 'c' : ''), 48, 48, x => { x.drawImage(heianFace('msH' + (o.cry ? 'c' : ''), Object.assign({ sk: '#ecccac', sk2: '#ccac8c', cloth: '#1c2c5c', collar: ['#d8d8e8'], hair: 'eboshi', brow: o.cry ? 'worry' : undefined }, o)), 0, 0); if (o.cry) { R(x, 17, 23, 1, 4, '#a8d0f8'); R(x, 30, 23, 1, 5, '#a8d0f8'); } });
const yamaFace = (o = {}) => SPR('ymF' + (o.blink || 0) + (o.cold ? 'c' : ''), 48, 48, x => { x.drawImage(heianFace('ymH' + (o.cold ? 'c' : ''), Object.assign({ sk: '#c89868', sk2: '#a87848', cloth: '#3c5454', collar: ['#a8b8b0'], hair: 'bun', brow: 'sharp', eye: o.cold ? 'sharp' : 'small', wide: true }, o)), 0, 0); if (!o.cold) { L(x, 19, 29, 21, 31, '#7c5434'); L(x, 29, 29, 27, 31, '#7c5434'); } L(x, 14, 20, 15, 26, '#a87848'); L(x, 34, 20, 33, 26, '#a87848'); });
// 山椒大夫: the face as if painted with vermilion, the broad brow, silver hair and beard
const sanshoFace = (o = {}) => SPR('sdF' + (o.blink || 0) + (o.fire ? 'f' : ''), 48, 48, x => { x.drawImage(heianFace('sdH', Object.assign({ sk: '#c8644c', sk2: '#a84c3c', cloth: '#7c241c', collar: ['#d8b048'], hair: 'eboshi', brow: 'grey', eye: 'small', wrinkles: true, wide: true, lip: '#6c2c24' }, o)), 0, 0); PF(x, [15, 27, 20, 31, 28, 31, 33, 27, 33, 33, 28, 41, 24, 43, 20, 41, 15, 33], '#e8e8e4'); R(x, 21, 30, 6, 1, '#6c2c24'); L(x, 18, 29, 22, 28, '#f8f8f4'); L(x, 26, 28, 30, 29, '#f8f8f4'); for (let k = 0; k < 4; k++) L(x, 19 + k * 3, 34, 19 + k * 3, 40, '#c8c8c4'); if (o.fire) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.25; R(x, 0, 0, 48, 48, '#f86c2c'); } });
const saburoFace = (o = {}) => heianFace('sbF' + (o.k || ''), Object.assign({ sk: '#dcb898', sk2: '#bc9878', cloth: '#24242c', collar: ['#8c2c24'], hair: 'eboshi', brow: 'sharp', eye: 'sharp' }, o));
const jiroFace = (o = {}) => heianFace('jrF', Object.assign({ sk: '#e4c4a4', sk2: '#c4a484', cloth: '#3c4c6c', collar: ['#d0d4dc'], hair: 'eboshi' }, o));
const donmyoFace = (o = {}) => heianFace('dmF', Object.assign({ sk: '#dcb490', sk2: '#bc9470', cloth: '#2c2824', collar: ['#a87c3c', '#8c5c2c'], hair: 'shaved', brow: 'sharp', eye: 'sharp', wide: true }, o));
const moroFace = (o = {}) => heianFace('mrF', Object.assign({ sk: '#ecd4bc', sk2: '#ccb49c', cloth: '#6c5c8c', collar: ['#e8e4f0'], hair: 'eboshi', brow: 'grey', eye: 'small', wrinkles: true, mous: true }, o));
// the mother on Sado: grey hair in disorder, blind (eyes closed); o.open the eyes come open, wet
const rouboFace = (o = {}) => SPR('rbF' + (o.open ? 'o' : '') + (o.blink || 0), 48, 48, x => { x.drawImage(heianFace('rbH' + (o.open ? 'o' : ''), Object.assign({ sk: '#d8bca0', sk2: '#b89c80', cloth: '#7c7464', collar: ['#a8a090'], hair: 'long', hairCol: '#a8a49c', brow: 'worry', wrinkles: true, closed: !o.open, blink: o.open ? o.blink : 0 }, o)), 0, 0); for (let k = 0; k < 5; k++) L(x, 12 + k * 6, 8, 9 + k * 7 + (k % 2) * 3, 16 + (k % 3) * 2, '#bcb8b0'); if (o.open) { R(x, 17, 24, 1, 5, '#a8d0f8'); R(x, 30, 24, 1, 6, '#a8d0f8'); } });
const PORTRAITS = {
  haha: p => withMouth('pmhh', hahaFace({ blink: p.blink }), p, 24, 30), anju: p => withMouth('pmaj', anjuFace({ blink: p.blink, work: true }), p, 24, 30), zushio: p => withMouth('pmzs', zushioFace({ blink: p.blink, work: true }), p, 24, 30),
  yamaoka: p => withMouth('pmym', yamaFace({ blink: p.blink }), p, 24, 30), sansho: p => withMouth('pmsd', sanshoFace({ blink: p.blink }), p, 24, 30), saburo: p => withMouth('pmsb', saburoFace({ blink: p.blink }), p, 24, 30),
  donmyo: p => withMouth('pmdm', donmyoFace({ blink: p.blink }), p, 24, 30), morozane: p => withMouth('pmmr', moroFace({ blink: p.blink }), p, 24, 30), roubo: p => withMouth('pmrb', rouboFace({ blink: p.blink }), p, 24, 30),
};

/* ---- props ---- */
// the little gilt Jizo the mother entrusted: o.scar the two cross-shaped cuts on the brow; o.shine
function jizo(c, t, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (o.shine) glow(c, 0, -10, 26, 26, '#f8e090', 0.35 + 0.15 * Math.sin(t * 3));
  E(c, 0, -4, 8, 3, '#8c6c2c'); PF(c, [-7, -4, -6, -16, 6, -16, 7, -4], '#c8a040'); PF(c, [0, -16, 6, -16, 7, -4, 0, -4], '#a8842c'); L(c, -3, -14, -2, -6, '#e8c868');
  E(c, 0, -21, 5, 5.5, '#d8b048'); E(c, -1, -22, 4, 4.5, '#e8c460'); L(c, -3, -21, -1, -21, '#8c6c2c'); L(c, 1, -21, 3, -21, '#8c6c2c'); P(c, 0, -24, '#f8f0c8');
  if (o.scar) { c.strokeStyle = '#6c2414'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(-1.5, -25.5); c.lineTo(-1.5, -22.5); c.moveTo(-3, -24); c.lineTo(0, -24); c.moveTo(1.5, -25.5); c.lineTo(1.5, -22.5); c.moveTo(0, -24); c.lineTo(3, -24); c.stroke(); }
  c.restore();
}
function rosary(c, x, y, t) { for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI + Math.sin(t * 2) * 0.1; E(c, x + Math.cos(a) * 4, y + Math.sin(a) * 6, 1.2, 1.2, '#5c3c2c'); } }
function boat(c, t, x, y, s = 1, o = {}) { c.save(); c.translate(x, y + Math.sin(t * 1.6 + (o.ph || 0)) * 1.5); c.scale(s, s); if (o.flip) c.scale(-1, 1); PF(c, [-38, -8, 38, -8, 30, 2, -32, 2], '#5c4430'); L(c, -38, -8, 38, -8, '#8c6c4c', 2); R(c, -30, -1, 60, 2, '#3c2c1c'); if (o.oar !== false) { const a = Math.sin(t * 2 + (o.ph || 0)) * 0.3; L(c, 30, -10, 30 + Math.cos(1.2 + a) * 22, -10 + Math.sin(1.2 + a) * 22, '#7c5c3c', 2); } c.restore(); }
function waves(c, t, y0, col = '#a8c8e0', n = 14) { c.save(); c.globalAlpha = 0.6; for (let i = 0; i < n; i++) { const x = (hash(i) * 360 + t * (8 + hash(i + 7) * 10)) % 360 - 20, y = y0 + hash(i + 3) * (H - y0); L(c, x, y, x + 10 + hash(i) * 8, y, col); } c.restore(); }
function torch(c, t, x, y, s = 1) { L(c, x, y, x, y - 18 * s, '#5c3c24', 2); const f = Math.sin(t * 13 + x) * 1.5; glow(c, x, y - 20 * s, 18 * s, 16 * s, '#f8a040', 0.45); PF(c, [x - 3 * s, y - 18 * s, x + f, y - 28 * s, x + 3 * s, y - 18 * s], '#f8c040'); PF(c, [x - 1.5 * s, y - 18 * s, x + f * 0.5, y - 23 * s, x + 1.5 * s, y - 18 * s], '#fff0b0'); }
function bucket(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-6, -10, 6, -10, 5, 0, -5, 0], '#8c6c44'); L(c, -6, -7, 6, -7, '#3c2c1c'); L(c, -5, -3, 5, -3, '#3c2c1c'); c.restore(); }
function sickle(c, x, y, s = 1, a = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(a); L(c, 0, 0, 0, 12, '#7c5434', 2); c.strokeStyle = '#c8ccd4'; c.lineWidth = 2; c.beginPath(); c.arc(-4, 0, 5, -0.2, Math.PI * 0.9, true); c.stroke(); c.restore(); }
function basket(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); PF(c, [-7, -14, 7, -14, 5, 0, -5, 0], '#a88c54'); for (let k = 0; k < 4; k++) L(c, -6, -12 + k * 3, 6, -12 + k * 3, '#7c6434'); c.restore(); }
function waraji(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (const dx of [-5, 5]) { E(c, dx, 0, 3.4, 6, '#c8b07c'); for (let k = -4; k <= 4; k += 2) L(c, dx - 3, k, dx + 3, k, '#a8905c'); L(c, dx - 2, -4, dx + 2, 2, '#8c7444'); } c.restore(); }
function sparrow(c, t, x, y, o = {}) { const hop = Math.abs(Math.sin(t * 6 + x)) * (o.fly ? 0 : 2); c.save(); c.translate(x, y - hop); if (o.flip) c.scale(-1, 1); if (o.fly) { const w = Math.sin(t * 30 + x) * 3; L(c, -4, -2, -1, -2 - w, '#7c5c3c', 2); L(c, 4, -2, 1, -2 - w, '#7c5c3c', 2); } E(c, 0, 0, 3, 2, '#8c6c44'); E(c, 2.5, -1.5, 1.6, 1.5, '#5c3c24'); P(c, 3, -2, '#f0e8d8'); R(c, -4, -1, 2, 1, '#6c4c2c'); c.restore(); }
function violet(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); L(c, 0, 0, 0, -5, '#5c8c3c'); L(c, 0, 0, -3, -2, '#5c8c3c'); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU - 1.57; E(c, Math.cos(a) * 1.8, -6 + Math.sin(a) * 1.8, 1.4, 1.4, '#8c5cc8'); } P(c, 0, -6, '#f8e070'); c.restore(); }
function steamOf(c, t, x, y) { for (let i = 0; i < 3; i++) { const u = (t * 0.4 + i / 3) % 1; c.save(); c.globalAlpha = 0.4 * Math.sin(u * Math.PI); E(c, x + Math.sin(t + i) * 3, y - u * 22, 3, 3, '#e8e4dc'); c.restore(); } }
function hearth(c, t, x, y, w = 60, o = {}) { R(c, x - w / 2 - 4, y - 4, w + 8, 12, '#3c2c1c'); R(c, x - w / 2, y - 2, w, 8, '#1c1410'); for (let i = 0; i < 10; i++) { const fl = 0.6 + 0.4 * Math.sin(t * 5 + i * 1.7); E(c, x - w / 2 + 4 + i * (w - 8) / 9, y + 1, 3, 2, DA('#f86c2c', fl)); } glow(c, x, y - 6, w * 0.9, 40, '#f87c2c', o.big ? 0.55 : 0.35); }
function thatchHouse(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); R(c, -22, -16, 44, 16, '#a88c64'); R(c, -6, -12, 10, 12, '#3c2c1c'); if (o.lit) { R(c, -5, -11, 8, 10, '#f8c060'); glow(c, -1, -6, 16, 12, '#f8c060', 0.35); } PF(c, [-28, -16, 0, -36, 28, -16], '#8c7448'); PF(c, [0, -36, 28, -16, 0, -16], '#7c6438'); L(c, -28, -16, 28, -16, '#5c4c2c', 2); c.restore(); }
function pine(c, x, y, s = 1, col = '#2c4c34') { c.save(); c.translate(x, y); c.scale(s, s); L(c, 0, 0, 2, -40, '#5c3c2c', 3); for (let k = 0; k < 3; k++) E(c, -4 + k * 5, -44 + k * 9, 14 - k * 2, 5, col); c.restore(); }
function pagoda(c, x, y, s = 1, col = '#3c2c28') { c.save(); c.translate(x, y); c.scale(s, s); for (let k = 0; k < 5; k++) { const w = 16 - k * 2; R(c, -w / 2 + 2, -k * 9 - 7, w - 4, 7, '#8c5c3c'); PF(c, [-w, -k * 9 - 7, w, -k * 9 - 7, w - 3, -k * 9 - 10, -w + 3, -k * 9 - 10], col); } L(c, 0, -52, 0, -64, '#c8a048', 1); c.restore(); }

/* ---- places ---- */
// the autumn road in Echigo: dusk, a grove of red leaves, thatched farmhouses
function autumnRoad(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.dusk ? ['#3c2c4c', '#c86c4c', '#f8c080'] : ['#7ca4cc', '#b8d0e0', '#f0e4c8']);
  PF(c, [0, 104, 60, 74, 130, 92, 200, 66, 280, 84, 320, 76, 320, 120, 0, 120], o.dusk ? '#5c4c5c' : '#7c8c7c');
  thatchHouse(c, 70, 112, 0.7, { lit: o.dusk }); thatchHouse(c, 120, 114, 0.6);
  for (let i = 0; i < 6; i++) { const x = 190 + i * 22, y = 108 + (i % 2) * 3; L(c, x, y, x, y - 18, '#5c3c2c', 2); E(c, x, y - 24, 12, 10, ['#d8442c', '#e86c2c', '#c83c24'][i % 3]); E(c, x - 3, y - 27, 6, 5, '#f89c4c'); }
  R(c, 0, 116, W, H - 116, o.dusk ? '#a8845c' : '#c8b088'); for (let i = 0; i < 30; i++) P(c, hash(i * 3) * W, 120 + hash(i * 7) * 50, '#a89470');
  if (o.dusk) { c.save(); c.globalAlpha = 0.25; R(c, 0, 0, W, H, '#f88c4c'); c.restore(); }
}
// Ōge bridge over the Ara river at dusk: the posted notice board (kōsatsu), timber stacked against the stone bank
function bridgeDusk(c, t, o = {}) {
  VG(c, 0, 0, W, 110, ['#2c2444', '#8c5c6c', '#e8a07c']); R(c, 0, 92, W, 26, '#5c5c6c');
  for (let i = 0; i < 12; i++) { const x = (i * 31 + t * 6) % 340 - 10; L(c, x, 100 + (i % 3) * 5, x + 12, 100 + (i % 3) * 5, '#8c8ca0'); }
  R(c, 0, 70, W, 6, '#4c3828'); for (let x = 10; x < W; x += 40) R(c, x, 76, 4, 22, '#3c2c1c'); R(c, 0, 66, W, 3, '#6c5038');
  R(c, 0, 118, W, H - 118, '#8c7c5c'); for (let i = 0; i < 6; i++) { R(c, 220 + i * 14, 96 - (i % 3) * 6, 8, 40 + (i % 3) * 6, '#7c5c3c'); L(c, 220 + i * 14, 96 - (i % 3) * 6, 220 + i * 14, 136, '#5c4028'); }
  if (o.notice !== false) { R(c, o.nx || 70, 96, 3, 30, '#4c3c2c'); R(c, (o.nx || 70) + 30, 96, 3, 30, '#4c3c2c'); R(c, (o.nx || 70) - 6, 82, 45, 20, '#e8dcc0'); PF(c, [(o.nx || 70) - 9, 82, (o.nx || 70) + 42, 82, (o.nx || 70) + 38, 77, (o.nx || 70) - 5, 77], '#3c2c1c'); for (let k = 0; k < 6; k++) L(c, (o.nx || 70) + k * 6, 85, (o.nx || 70) + k * 6, 98, '#3c3030'); }
}
// the hollow among the stacked timber under the bridge: dark, a slit of dusk light; o.night
function underBridge(c, t, o = {}) {
  R(c, 0, 0, W, H, '#140e0c'); const lit = o.night ? 0.3 : 0.6; c.save(); c.globalAlpha = lit; PF(c, [250, 0, 320, 0, 320, H, 280, H], '#c88c6c'); c.restore();
  for (let i = 0; i < 9; i++) { const x = 6 + i * 30; PF(c, [x, 0, x + 18, 0, x + 26 + (i % 2) * 6, 120, x + 8, 120], i % 2 ? '#3c2c20' : '#4c3424'); L(c, x + 4, 0, x + 12, 120, '#5c4430'); }
  R(c, 0, 120, W, 12, '#5c4430'); L(c, 0, 120, W, 120, '#7c5c3c', 2); R(c, 0, 132, W, H - 132, '#2c2018');
  if (o.cloth) { R(c, 60, 116, 110, 6, '#8c7c9c'); R(c, 60, 116, 110, 1, '#a89cb8'); }
}
// 山岡大夫's grass hut among the pines: a lamp, a hearth with a pot of imogayu
function yamaHut(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 0, W, 110, '#3c2c1c'); for (let x = 0; x < W; x += 36) R(c, x, 0, 3, 110, '#2c1c10'); R(c, 0, 14, W, 4, '#2c1c10');
  R(c, 0, 110, W, 4, '#140c08'); R(c, 0, 114, W, H - 114, '#6c5034'); hearth(c, t, 160, 130, 70);
  L(c, 160, 20, 160, 108, '#2c1c10'); E(c, 160, 112, 12, 6, '#2c2c30'); steamOf(c, t, 160, 104);
  R(c, 268, 70, 4, 40, '#3c2c1c'); E(c, 270, 66, 5, 6, '#f8d890'); glow(c, 270, 66, 40, 40, '#f8c870', 0.3);
}
// the sea at Naoe, morning: haze over deep blue water, Mt. Yoneyama behind; o.rocks the deserted cove; o.dusk
function sea(c, t, o = {}) {
  VG(c, 0, 0, W, 96, o.dusk ? ['#1c1c3c', '#6c4c6c', '#d88c6c'] : ['#8cb4d8', '#c8dcec', '#eef0ec']);
  PF(c, [0, 92, 60, 70, 110, 52, 150, 66, 210, 86, 320, 92], o.dusk ? '#3c3450' : '#8c9cb4');
  VG(c, 0, 92, W, H - 92, o.dusk ? ['#2c2c4c', '#1c1c34', '#14142c'] : ['#2c5c8c', '#1c4c7c', '#143c6c']); waves(c, t, 96, o.dusk ? '#8c8cb0' : '#a8d0f0');
  if (o.haze) { c.save(); c.globalAlpha = 0.35; R(c, 0, 80, W, 30, '#f0f4f8'); c.restore(); }
  if (o.rocks) { PF(c, [0, 70, 40, 60, 70, 74, 90, 100, 60, 120, 0, 120], '#4c4844'); PF(c, [0, 120, 90, 100, 130, 132, 0, 140], '#d8c8a0'); PF(c, [250, 120, 290, 84, 320, 80, 320, 130], '#3c3834'); }
}
// the stylized coast map: Echigo → Etchū, Noto, Echizen, Wakasa → Tango's Yura; k the route drawn so far
function coastMap(c, t, k = 1) {
  R(c, 0, 0, W, H, '#e8dcc0'); for (let i = 0; i < 40; i++) P(c, hash(i) * W, hash(i + 9) * H, '#d8c8a8');
  PF(c, [0, 200, 30, 150, 60, 130, 90, 128, 110, 110, 118, 70, 130, 64, 140, 92, 160, 96, 200, 80, 240, 62, 280, 40, 320, 20, 320, 240, 0, 240], '#c8b890');
  L(c, 0, 200, 30, 150, '#8c7c5c'); const pts = [[296, 40], [240, 64], [200, 82], [160, 98], [138, 92], [128, 66], [116, 74], [106, 114], [86, 130], [58, 134], [36, 150]];
  c.strokeStyle = '#c83c2c'; c.lineWidth = 2; c.setLineDash([4, 3]); c.beginPath(); const n = Math.max(1, Math.floor(k * (pts.length - 1)) + 1); pts.slice(0, n).forEach((p, i) => i ? c.lineTo(p[0], p[1] + 12) : c.moveTo(p[0], p[1] + 12)); c.stroke(); c.setLineDash([]);
  const [lx, ly] = pts[n - 1]; E(c, lx, ly + 12, 4, 4, '#c83c2c'); E(c, 296, 52, 3, 3, '#3c3c5c'); E(c, 36, 162, 3, 3, '#3c3c5c');
}
// 山椒大夫's estate at Ishiura: the great roofs, the three gates, workers going out to the fields
function estate(c, t, o = {}) {
  VG(c, 0, 0, W, 100, ['#7c9cc0', '#b0c8dc', '#dce4e8']); PF(c, [0, 86, 80, 56, 160, 70, 240, 48, 320, 66, 320, 100, 0, 100], '#5c7c6c');
  for (const [x, w, h] of [[40, 90, 30], [150, 120, 40], [260, 70, 26]]) { R(c, x, 104 - h, w, h, '#5c4430'); for (let k = 1; k < w / 14; k++) R(c, x + k * 14, 104 - h, 2, h, '#4c3424'); PF(c, [x - 10, 104 - h, x + w / 2, 104 - h - 22, x + w + 10, 104 - h], '#2c2c30'); L(c, x - 10, 104 - h, x + w + 10, 104 - h, '#4c4c54', 2); }
  R(c, 0, 104, W, 8, '#7c6c58'); R(c, 0, 112, W, H - 112, '#b8a07c'); for (let i = 0; i < 30; i++) P(c, hash(i * 5) * W, 114 + hash(i * 11) * 60, '#a08c68');
  for (const gx of [70, 160, 250]) { R(c, gx - 16, 92, 3, 26, '#3c2c1c'); R(c, gx + 13, 92, 3, 26, '#3c2c1c'); R(c, gx - 20, 88, 40, 5, '#2c2018'); }
}
// the great hall: a hearth a ken square, charcoal glowing; three cushions; torches on either side
function greatHall(c, t, o = {}) {
  R(c, 0, 0, W, H, '#140c08'); R(c, 0, 0, W, 112, '#2c1c10'); for (let x = 14; x < W; x += 58) { R(c, x, 0, 12, 112, '#3c2818'); R(c, x + 2, 0, 2, 112, '#4c3420'); }
  R(c, 0, 112, W, H - 112, '#5c4024'); for (let i = 0; i < 8; i++) R(c, i * 44, 112, 1, H - 112, '#4c3420');
  hearth(c, t, 160, 138, 90, { big: o.big }); if (o.torches !== false) { torch(c, t, 40, 120, 1.1); torch(c, t, 280, 120, 1.1); }
  R(c, 132, 112, 56, 8, '#8c2c24'); R(c, 134, 108, 52, 5, '#a83c2c');
}
// the salt beach: a grey sea, wet sand, the salt kilns' smoke far off
function beach(c, t, o = {}) {
  VG(c, 0, 0, W, 90, o.winter ? ['#8c949c', '#b4bcc4', '#d0d4d8'] : ['#a8c0d0', '#c8d8e0', '#e8ecec']); R(c, 0, 84, W, 34, '#5c7c94'); waves(c, t, 86, '#c8dcec', 10);
  for (let k = 0; k < 3; k++) { const u = (t * 0.2 + k / 3) % 1; c.save(); c.globalAlpha = 0.3 * (1 - u); E(c, 290 + Math.sin(t + k) * 4, 70 - u * 40, 6 + u * 8, 4 + u * 4, '#e8e8e8'); c.restore(); } R(c, 280, 74, 20, 12, '#5c4c3c');
  VG(c, 0, 118, W, H - 118, ['#c8b48c', '#b8a47c', '#a8946c']); for (let i = 0; i < 6; i++) { const x = (i * 57 + t * 20) % 360 - 20; c.save(); c.globalAlpha = 0.5; L(c, x, 120, x + 30, 120, '#f0f0e8'); c.restore(); }
}
// the brushwood slope below Yura-ga-take: bare trees, the leaf litter; o.spring the first green
function slope(c, t, o = {}) {
  VG(c, 0, 0, W, 120, o.spring ? ['#9cc0e0', '#c8dcec', '#e8f0e4'] : ['#8c9cb0', '#b4c0cc', '#d4d8dc']);
  PF(c, [0, 60, 80, 30, 160, 50, 240, 20, 320, 44, 320, 140, 0, 140], o.spring ? '#7c946c' : '#6c7064');
  for (let i = 0; i < 9; i++) { const x = 14 + i * 36, y = 128 - (i % 3) * 6; L(c, x, y, x + 2, y - 50, '#4c3c2c', 3); L(c, x + 1, y - 30, x - 10, y - 44, '#4c3c2c'); L(c, x + 2, y - 38, x + 12, y - 52, '#4c3c2c'); if (o.spring) for (let k = 0; k < 4; k++) E(c, x - 8 + k * 6, y - 46 - (k % 2) * 6, 3, 2, '#9cc86c'); }
  VG(c, 0, 124, W, H - 124, ['#8c6c3c', '#7c5c34', '#6c4c2c']); for (let i = 0; i < 40; i++) E(c, hash(i * 3) * W, 128 + hash(i * 7) * 50, 2, 1, ['#c87c3c', '#a85c2c', '#d89c4c'][i % 3]);
}
// the summit of the near hill: looking south over the Ōkumo river to Nakayama, a pagoda among trees
function summit(c, t, o = {}) {
  VG(c, 0, 0, W, 110, ['#8cb4e0', '#bcd4ec', '#ecf0e8']); PF(c, [0, 90, 70, 70, 140, 84, 220, 64, 320, 80, 320, 110, 0, 110], '#8ca4b8');
  R(c, 0, 96, W, 24, '#9cb48c'); c.strokeStyle = '#8cb8d8'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 112); c.bezierCurveTo(80, 100, 160, 116, 320, 102); c.stroke();
  for (let i = 0; i < 7; i++) E(c, 210 + i * 9, 92 - (i % 2) * 2, 7, 5, '#4c6c4c'); pagoda(c, 236, 92, 0.6, '#2c2c34');
  PF(c, [0, 124, 90, 110, 200, 118, 320, 126, 320, H, 0, H], '#6c7c4c'); for (let i = 0; i < 4; i++) { const x = 30 + i * 80; L(c, x, 130, x + 1, 100, '#4c3c2c', 2); E(c, x, 98, 10, 6, '#7c9c5c'); }
}
// the slaves' hut by the third gate: straw, a dim lamp; o.dark (no lamp), o.snow at the window, o.spin a spindle
function slaveHut(c, t, o = {}) {
  R(c, 0, 0, W, H, '#0c0a08'); R(c, 0, 0, W, 112, '#2c2418'); for (let x = 0; x < W; x += 24) R(c, x, 0, 2, 112, '#241c12');
  R(c, 220, 30, 44, 34, o.snow ? '#3c4454' : '#141c2c'); for (let k = 1; k < 4; k++) R(c, 220 + k * 11, 30, 1, 34, '#2c2418'); if (o.snow) for (let i = 0; i < 12; i++) { const y = (t * 14 + hash(i) * 34) % 34; P(c, 221 + hash(i + 2) * 42, 30 + y, '#e8ecf4'); }
  R(c, 0, 112, W, H - 112, '#4c3c28'); for (let i = 0; i < 40; i++) L(c, hash(i) * W, 116 + hash(i + 5) * 60, hash(i) * W + 8, 116 + hash(i + 5) * 60 - 2, '#7c6c44');
  if (!o.dark) { R(c, 76, 98, 3, 14, '#3c2c1c'); E(c, 77, 96, 3, 3, '#f8d890'); glow(c, 77, 96, 70, 50, '#f8c870', 0.3); }
  else { c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#04060c'); c.restore(); }
}
// the swamp at the foot of the hill: dead reeds, still water; o.dawn
function swamp(c, t, o = {}) {
  VG(c, 0, 0, W, 104, o.dawn ? ['#5c6c8c', '#a8b0c0', '#e8dcd0'] : ['#9cb4cc', '#c4d4dc', '#e4e8e0']); PF(c, [0, 90, 100, 70, 200, 86, 320, 66, 320, 104, 0, 104], '#7c8c84');
  VG(c, 0, 104, W, 30, ['#6c8094', '#5c7084', '#4c6074']); for (let i = 0; i < 8; i++) { const x = (i * 43 + t * 3) % 340 - 10; c.save(); c.globalAlpha = 0.4; L(c, x, 110 + (i % 3) * 6, x + 14, 110 + (i % 3) * 6, '#c8d4e0'); c.restore(); }
  R(c, 0, 134, W, H - 134, '#7c6c4c'); for (let i = 0; i < 26; i++) { const x = 4 + i * 12.5 + hash(i) * 6, h = 20 + hash(i + 3) * 26, sw = Math.sin(t * 0.8 + i) * 2; L(c, x, 138, x + sw, 138 - h, '#b0a070'); L(c, x + sw, 138 - h, x + sw - 3, 138 - h + 6, '#c8b888'); }
}
// Nakayama's Kokubun-ji at night: the main hall's steps, the stone paving, the pagoda; torches of the pursuers
function templeNight(c, t, o = {}) {
  VG(c, 0, 0, W, 120, ['#06060e', '#141428', '#24243c']); for (let i = 0; i < 30; i++) P(c, hash(i) * W, hash(i + 4) * 70, '#c8c8e0');
  pagoda(c, 286, 108, 1.1, '#14141c'); R(c, 70, 50, 180, 62, '#3c2c24'); PF(c, [50, 52, 160, 22, 270, 52], '#1c1c24'); L(c, 50, 52, 270, 52, '#3c3c48', 2);
  R(c, 120, 66, 80, 46, o.open ? '#c89c5c' : '#2c1c14'); if (o.open) glow(c, 160, 90, 60, 40, '#f8c870', 0.4); for (let k = 1; k < 4; k++) R(c, 120 + k * 20, 66, 2, 46, '#1c140c');
  for (let k = 0; k < 3; k++) R(c, 104 - k * 6, 112 + k * 4, 112 + k * 12, 4, '#5c5450'); R(c, 0, 124, W, H - 124, '#3c3834'); for (let i = 0; i < 8; i++) R(c, 0, 128 + i * 8, W, 1, '#2c2824');
}
// Kiyomizu-dera: the hall of retreat at dawn, lattice, the votive lamp
function kiyomizu(c, t, o = {}) {
  R(c, 0, 0, W, H, '#1c140c'); R(c, 0, 0, W, 112, '#3c2818'); for (let i = 0; i < 4; i++) { R(c, 20 + i * 76, 20, 60, 80, '#c8b490'); for (let k = 1; k < 6; k++) R(c, 20 + i * 76 + k * 10, 20, 1, 80, '#5c4430'); for (let k = 1; k < 8; k++) R(c, 20 + i * 76, 20 + k * 10, 60, 1, '#5c4430'); }
  c.save(); c.globalAlpha = 0.3; R(c, 0, 0, W, 112, '#f8e0b0'); c.restore(); R(c, 0, 112, W, H - 112, '#6c4c2c'); for (let i = 0; i < 8; i++) R(c, i * 44, 112, 1, H - 112, '#5c3c24');
}
// the Tango governor's gate: the freed men and women walk out under the morning sun
function govGate(c, t, o = {}) {
  VG(c, 0, 0, W, 110, ['#7cacd8', '#b8d4ec', '#f0f0e0']); glow(c, 260, 30, 60, 50, '#fff8d0', 0.6);
  R(c, 110, 50, 100, 70, '#8c2c1c'); R(c, 130, 64, 60, 56, '#2c1c14'); PF(c, [94, 52, 160, 28, 226, 52], '#2c2c34'); R(c, 0, 92, 110, 28, '#e8e0d0'); R(c, 210, 92, 110, 28, '#e8e0d0'); R(c, 0, 88, 110, 5, '#3c3c44'); R(c, 210, 88, 110, 5, '#3c3c44');
  R(c, 0, 120, W, H - 120, '#d8c8a0'); for (let i = 0; i < 30; i++) P(c, hash(i * 3) * W, 124 + hash(i * 7) * 50, '#c0ac84');
}
// Sado: a big farmhouse; a sparse hedge; straw mats spread with millet; the sea far off; o.bright
function sadoField(c, t, o = {}) {
  VG(c, 0, 0, W, 96, ['#6c9cd0', '#a8c8e8', '#e8f0f0']); R(c, 0, 84, W, 12, '#5c8cb8'); thatchHouse(c, 260, 104, 1.3);
  R(c, 0, 96, W, H - 96, '#b8a878'); for (let i = 0; i < 10; i++) { const x = 4 + i * 34; L(c, x, 120, x, 98, '#6c5c3c', 2); L(c, x, 104, x + 34, 104, '#8c7c4c'); L(c, x, 112, x + 34, 112, '#8c7c4c'); E(c, x + 10, 100, 6, 4, '#6c8c4c'); }
  R(c, 70, 128, 180, 40, '#c8b07c'); for (let k = 0; k < 10; k++) L(c, 70 + k * 18, 128, 70 + k * 18, 168, '#a8905c'); for (let i = 0; i < 70; i++) E(c, 74 + hash(i) * 172, 130 + hash(i + 5) * 36, 3, 1.4, '#e8c050');
}
