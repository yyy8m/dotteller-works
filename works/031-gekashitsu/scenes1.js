/* ================= 文庫 #031 外科室: helpers (from #030), cast, places, props ================= */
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
function stamp(c, t, t0, x, y, txt, w = 80, col = '#c81818') { if (window.__uiq) { if (window.__txtRects) window.__txtRects.push([x - w / 2, y - 14, x + w / 2, y + 14]); window.__uiq.push(cc => { const q = window.__uiq; window.__uiq = null; stamp(cc, t, t0, x, y, txt, w, col); window.__uiq = q; }); return; } const k = eOut(sg(t, t0, t0 + 0.25)); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; R(c, -w / 2, -14, w, 28, col); R(c, -w / 2 + 3, -11, w - 6, 22, '#f0ece0'); const s = textSpr(txt, 16, col); TX(c, txt, -s.width / 2, -9, col, 16, null); c.restore(); }

/* ---- faces (48x48 portraits) for the Meiji cast ---- */
// hair: 'west' (short, parted) | 'bald' (receding, grey sides) | 'lady' (the countess: hair loosened on the pillow) | 'maid' (shimada bun) | 'nurse' (white cap) | 'hisashi' (puffed Meiji bun)
function meijiFace(key, o = {}) {
  return SPR(key + (o.blink || 0) + (o.k || '') + (o.closed ? 'c' : '') + (o.half ? 'h' : '') + (o.blush ? 'b' : '') + (o.smile ? 's' : '') + (o.pale ? 'p' : ''), 48, 48, c => {
    const sk = o.pale ? '#f4ece4' : o.sk, sk2 = o.pale ? '#d8ccc4' : o.sk2, hc = o.hairCol || '#141418', fw = o.wide ? 13 : (o.slim ? 11 : 12);
    if (o.hair === 'lady') { PF(c, [6, 48, 6, 22, 12, 6, 36, 6, 42, 22, 42, 48], hc); for (let k = 0; k < 6; k++) L(c, 7 + k * 0.6, 26 + k * 4, 4 + k * 0.4, 30 + k * 4, shadeCol(hc, 1.6)); }
    // shoulders: western coat & collar, kimono, or the white gown
    if (o.dress === 'coat') { PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); PF(c, [17, 37, 24, 46, 31, 37], '#f4f0e8'); if (o.tie) PF(c, [22, 39, 26, 39, 25, 47, 23, 47], o.tie); L(c, 17, 37, 22, 46, shadeCol(o.cloth, 1.4)); L(c, 31, 37, 26, 46, shadeCol(o.cloth, 1.4)); }
    else if (o.dress === 'gown') { PF(c, [2, 48, 8, 37, 40, 37, 46, 48], '#ecece6'); PF(c, [18, 37, 24, 44, 30, 37], '#c8c8c0'); L(c, 24, 44, 24, 48, '#c8c8c0'); }
    else { PF(c, [2, 48, 8, 37, 40, 37, 46, 48], o.cloth); PF(c, [16, 37, 24, 47, 32, 37], o.collar || '#f4f0e8'); PF(c, [19, 37, 24, 43, 29, 37], o.cloth); }
    R(c, 19, 31, 10, 7, sk2);
    E(c, 24, 22, fw, 14, sk2); E(c, 23.5, 21.5, fw - 0.5, 13.5, sk);
    if (o.hair === 'west' || o.hair === 'grey') { const h = o.hair === 'grey' ? '#a8a8a0' : hc; PF(c, [12, 20, 12, 12, 17, 7, 31, 7, 36, 12, 36, 20, 34, 14, 21, 12, 16, 15], h); L(c, 21, 8, 19, 13, shadeCol(h, 1.5)); }
    else if (o.hair === 'bald') { PF(c, [11, 22, 12, 14, 15, 12, 15, 22], '#c8c8c0'); PF(c, [37, 22, 36, 14, 33, 12, 33, 22], '#c8c8c0'); E(c, 22, 11, 5, 1.5, '#fcf0e4'); }
    else if (o.hair === 'lady') { PF(c, [11, 22, 14, 10, 24, 7, 34, 10, 37, 22, 33, 13, 24, 11, 15, 13], hc); }
    else if (o.hair === 'maid' || o.hair === 'hisashi') { PF(c, [10, 22, 12, 9, 24, 5, 36, 9, 38, 22, 33, 12, 15, 12], hc); E(c, 24, 4, o.hair === 'maid' ? 8 : 9, 5, hc); R(c, 16, 3, 16, 2, o.hair === 'maid' ? '#c8a048' : '#8c7ca8'); if (o.hair === 'maid') { R(c, 30, 0, 2, 6, '#e8d8a0'); } }
    else if (o.hair === 'nurse') { PF(c, [12, 20, 13, 11, 24, 8, 35, 11, 36, 20, 32, 13, 16, 13], hc); PF(c, [10, 11, 14, 2, 34, 2, 38, 11], '#fcfcf8'); R(c, 10, 10, 28, 2, '#d8d8d0'); R(c, 23, 4, 2, 6, '#d82828'); R(c, 21, 6, 6, 2, '#d82828'); }
    E(c, 11.5, 22, 2, 3, sk2); E(c, 36.5, 22, 2, 3, sk2);
    const by = 15;
    if (o.brow === 'grey') { L(c, 15, by, 21, by, '#d8d8d0', 2); L(c, 27, by, 33, by, '#d8d8d0', 2); }
    else if (o.brow === 'worry') { L(c, 15, by + 1, 21, by - 1, '#2c2420'); L(c, 27, by - 1, 33, by + 1, '#2c2420'); }
    else if (o.brow === 'thin') { L(c, 16, by, 21, by - 1, '#4c3c3c'); L(c, 27, by - 1, 32, by, '#4c3c3c'); }
    else { L(c, 15, by, 21, by - 1, '#1c1814', 2); L(c, 27, by - 1, 33, by, '#1c1814', 2); }
    const ey = by + 4;
    for (const x0 of [16, 27]) {
      if (o.closed) { ER(c, x0 + 2.5, ey, 3, 1.6, '#2c2020', Math.PI * 0.1, Math.PI * 0.9); if (o.lash) L(c, x0, ey + 1, x0 - 1, ey + 2, '#2c2020'); continue; }
      if (o.blink === 2) { L(c, x0, ey + 1, x0 + 4, ey + 1, '#2c2020'); continue; }
      if (o.half) { L(c, x0, ey, x0 + 4, ey, '#141018', 2); R(c, x0 + 1, ey + 1, 3, 1, '#141018'); continue; }
      L(c, x0, ey - 1, x0 + 4, ey - 1, '#141018'); R(c, x0 + 1, ey, 3, 2, '#141018'); P(c, x0 + 1, ey, '#e8e8f0');
    }
    if (o.glasses) { c.strokeStyle = '#2c2c2c'; c.lineWidth = 1; c.beginPath(); c.arc(18.5, ey + 0.5, 4, 0, TAU); c.stroke(); c.beginPath(); c.arc(29.5, ey + 0.5, 4, 0, TAU); c.stroke(); L(c, 22, ey, 26, ey, '#2c2c2c'); }
    L(c, 24, ey + 2, 23.5, ey + 7, sk2);
    if (o.wrinkles) { L(c, 14, ey + 5, 16, ey + 8, sk2); L(c, 34, ey + 5, 32, ey + 8, sk2); }
    if (o.blush) { E(c, 17, 26, 3, 1.5, '#f0a0a0'); E(c, 31, 26, 3, 1.5, '#f0a0a0'); }
    if (o.mous) { const mc = o.mousCol || '#1c1814'; L(c, 17, 29, 23, 27, mc, 2); L(c, 25, 27, 31, 29, mc, 2); }
    if (o.beard) { PF(c, [15, 30, 20, 33, 28, 33, 33, 30, 31, 37, 24, 39, 17, 37], o.beardCol || '#c8c8c0'); }
    if (o.smile) { L(c, 21, 30, 23, 31, o.lip || '#a85c5c'); L(c, 24, 31, 27, 30, o.lip || '#a85c5c'); }
    else R(c, 21, 30, 6, 1, o.lip || '#8c5c4c');
  });
}
const fujinFace = (o = {}) => meijiFace('fjF', Object.assign({ sk: '#f4e4dc', sk2: '#d4c0b8', pale: true, cloth: '#f8f6f0', collar: '#e8e4dc', hair: 'lady', brow: 'thin', slim: true, lip: '#b88c8c' }, o));
const takaFace = (o = {}) => meijiFace('tkF', Object.assign({ sk: '#ecc8a8', sk2: '#ccac8c', dress: 'gown', hair: 'west' }, o));
const hakuFace = (o = {}) => meijiFace('hkF', Object.assign({ sk: '#e4c0a0', sk2: '#c4a080', dress: 'coat', cloth: '#1c1c24', tie: '#3c3c48', hair: 'west', mous: true, brow: 'worry' }, o));
const koshaFace = (o = {}) => meijiFace('ksF', Object.assign({ sk: '#e8c4a4', sk2: '#c8a484', dress: 'coat', cloth: '#2c2420', tie: '#5c1c1c', hair: 'bald', mous: true, mousCol: '#d8d8d0', brow: 'grey', wrinkles: true, wide: true }, o));
const ayaFace = (o = {}) => meijiFace('ayF', Object.assign({ sk: '#f4d8c4', sk2: '#d4b8a4', cloth: '#5c3c6c', collar: '#f0e8e0', hair: 'maid', brow: 'worry', slim: true, lip: '#c06060' }, o));
const kangoFace = (o = {}) => meijiFace('kgF', Object.assign({ sk: '#f0d0b8', sk2: '#d0b098', dress: 'gown', hair: 'nurse', brow: 'thin', lip: '#b86c6c' }, o));
const hakaseFace = (o = {}) => meijiFace('hsF', Object.assign({ sk: '#e0bc9c', sk2: '#c09c7c', dress: 'coat', cloth: '#2c3038', tie: '#1c1c1c', hair: 'grey', mous: true, mousCol: '#6c6c68', glasses: true, beard: true, beardCol: '#7c7c78' }, o));
const shonin1Face = (o = {}) => meijiFace('s1F', Object.assign({ sk: '#e0b890', sk2: '#c09870', cloth: '#5c4c34', collar: '#3c3024', hair: 'west', hairCol: '#1c1c1c' }, o));
const shonin2Face = (o = {}) => meijiFace('s2F', Object.assign({ sk: '#e8c4a0', sk2: '#c8a480', cloth: '#3c4c5c', collar: '#2c3440', hair: 'west', brow: 'thin', slim: true }, o));
const PORTRAITS = {
  fujin: p => withMouth('pmfj', fujinFace({ blink: p.blink }), p, 24, 30), takamine: p => withMouth('pmtk', takaFace({ blink: p.blink }), p, 24, 30),
  hakushaku: p => withMouth('pmhk', hakuFace({ blink: p.blink }), p, 24, 30), koshaku: p => withMouth('pmks', koshaFace({ blink: p.blink }), p, 24, 30),
  aya: p => withMouth('pmay', ayaFace({ blink: p.blink }), p, 24, 30), kango: p => withMouth('pmkg', kangoFace({ blink: p.blink }), p, 24, 30),
  hakase: p => withMouth('pmhs', hakaseFace({ blink: p.blink }), p, 24, 31), shonin1: p => withMouth('pms1', shonin1Face({ blink: p.blink }), p, 24, 30), shonin2: p => withMouth('pms2', shonin2Face({ blink: p.blink }), p, 24, 30),
};

/* ---- cast (full figures) ---- */
const TAKA = { id: 'tk', spk: 'takamine', top: 'shirt', coat: '#eeeee8', coat2: '#c8c8c0', pants: '#2c2c34', hair: '#1c1c20', hairStyle: 'side', skin: '#ecc8a8' };     // the white surgical gown
const GAKA = { id: 'gk', top: 'jacket', coat: '#6c5440', shirt: '#ece4d4', tie: '#8c2c2c', pants: '#4c4038', hair: '#2c2018', hairStyle: 'short', skin: '#ecc4a0' };
const HAKU = { id: 'hk', spk: 'hakushaku', top: 'jacket', coat: '#1c1c24', shirt: '#f4f0e8', tie: '#3c3c48', pants: '#2c2c30', hair: '#1c1c1c', hairStyle: 'side', moustache: true, skin: '#e4c0a0' };
const KOSHA = { id: 'ks', spk: 'koshaku', top: 'jacket', coat: '#2c2420', shirt: '#f0ece4', tie: '#5c1c1c', pants: '#2c2c30', hair: '#c8c8c0', hairStyle: 'bald', moustache: true, heavy: true, skin: '#e8c4a4' };
const HAKASE = { id: 'hs', spk: 'hakase', top: 'jacket', coat: '#2c3038', shirt: '#f0ece4', tie: '#1c1c1c', pants: '#2c2c30', hair: '#6c6c68', hairStyle: 'side', moustache: true, glasses: true, skin: '#e0bc9c' };
const NURSES = [0, 1, 2, 3, 4].map(i => ({ id: 'ns' + i, spk: i === 0 ? 'kango' : undefined, top: 'dress', coat: '#f4f4f0', coat2: '#d8d8d4', shirt: '#f4f4f0', hair: '#1c1c20', hairStyle: 'short', skin: ['#f0d0b8', '#ecc8b0', '#f4d4bc', '#e8c4a8', '#f0ccb4'][i], shoes: '#f0f0ec' }));
const ASSIST = [0, 1, 2].map(i => ({ id: 'as' + i, top: 'shirt', coat: '#e8e8e2', coat2: '#c4c4bc', pants: '#3c3c44', hair: '#1c1c20', hairStyle: i === 1 ? 'side' : 'short', skin: '#e8c4a4' }));
const GENTS = [0, 1, 2].map(i => ({ id: 'gn' + i, top: 'jacket', coat: ['#1c1c24', '#2c2c38', '#3c3024'][i], shirt: '#f0ece4', tie: ['#5c1c1c', '#1c1c1c', '#2c3c5c'][i], pants: '#2c2c30', hair: i === 2 ? '#a8a8a0' : '#1c1c1c', hairStyle: 'side', moustache: i !== 1, skin: '#e4c0a0' }));
const OFFICER = { id: 'of', top: 'uniform', coat: '#2c3448', pants: '#2c3448', hair: '#1c1c1c', hat: 'police', hatCol: '#2c3448', moustache: true, skin: '#dcb898' };
const AYA = { id: 'ay', spk: 'aya', robe: '#5c3c6c', robe2: '#4c2c5c', trim: '#f0e8e0', sash: '#c8a048', skin: '#f4d8c4', skin2: '#d4b8a4', hair: '#141418', hat: 'bun', hatCol: '#c8a048', female: true };
const MAIDS = [0, 1].map(i => ({ id: 'md' + i, robe: ['#3c4c6c', '#6c4c3c'][i], robe2: ['#2c3c5c', '#5c3c2c'][i], trim: '#f0e8e0', sash: '#c8a048', skin: '#f0d4bc', skin2: '#d0b49c', hair: '#141418', hat: 'bun', female: true }));
const HIME = { id: 'hm', robe: '#c83c4c', robe2: '#a82c3c', trim: '#f8e8d8', sash: '#f0c848', skin: '#f8dcc8', skin2: '#d8bca8', hair: '#141418', hat: 'bun', hatCol: '#f0c848', female: true };
const LADIES = [0, 1, 2].map(i => ({ id: 'ld' + i, robe: ['#8c7ca4', '#a890c8', '#7c8ca4'][i], robe2: ['#7c6c94', '#9880b8', '#6c7c94'][i], trim: '#f4eef8', sash: '#e8d8f0', skin: '#f8e4d8', skin2: '#d8c4b8', hair: '#141418', hat: 'bun', hatCol: '#c8b8e0', female: true }));
const GYOSHA = [0, 1].map(i => ({ id: 'gy' + i, top: 'jacket', coat: '#1c1c20', shirt: '#f0ece4', tie: '#1c1c1c', pants: '#2c2c30', hair: '#1c1c1c', hairStyle: 'short', moustache: true, skin: '#dcb898' }));
const SHONIN = [0, 1].map(i => ({ id: 'sh' + i, spk: i ? 'shonin2' : 'shonin1', robe: ['#5c4c34', '#3c4c5c'][i], robe2: ['#4c3c24', '#2c3c4c'][i], trim: ['#3c3024', '#2c3440'][i], sash: '#2c2420', skin: ['#e0b890', '#e8c4a0'][i], skin2: ['#c09870', '#c8a480'][i], hair: '#1c1c1c' }));

// a modern (Meiji western) figure: x, y = feet
function mfig(c, st, x, y, o = {}) { blit(c, modFig(st, { f: o.f, arm: o.arm, expr: o.expr, blink: o.blink, shock: o.shock, k: o.k }), x, y, FIG_AX2, FIG_AY2, { flip: !!o.flip, s: o.s || 1 }); }
// the nurse's white cap with the red cross, over a modFig head (head centre at feet - 46)
function nurse(c, t, i, x, y, o = {}) { const s = o.s || 1; mfig(c, NURSES[i], x, y, Object.assign({ blink: blinkOf(t + i * 0.7, 3 + i) }, o)); const hx = x, hy = y - 46 * s - 6 * s; c.save(); c.translate(hx, hy); c.scale(s, s); PF(c, [-7, 3, -5, -3, 5, -3, 7, 3], '#fcfcf8'); R(c, -7, 2, 14, 2, '#d8d8d0'); R(c, -1, -2, 2, 4, '#8c94b4'); R(c, -2, -1, 4, 2, '#8c94b4'); c.restore(); }
// a silk hat over a modFig head
function silkHat(c, x, y, s = 1, flip = false) { c.save(); c.translate(x, y - 46 * s); c.scale(s, s); R(c, -9, -5, 18, 2, '#141414'); R(c, -6, -15, 12, 11, '#1c1c1c'); R(c, -6, -8, 12, 2, '#3c3c44'); P(c, -4, -14, '#4c4c54'); c.restore(); }
// a parasol held over a robe figure's head
function parasol(c, x, y, col = '#f4eef8', s = 1, t = 0) { c.save(); c.translate(x + 6 * s, y - 60 * s + Math.sin(t * 2 + x) * 0.6); c.scale(s, s); L(c, 0, 0, -3, 22, '#5c4c3c'); PF(c, [-17, 4, 0, -7, 17, 4, 11, 2, 6, 5, 0, 2, -6, 5, -11, 2], col); for (const k of [-11, 0, 11]) L(c, 0, -7, k, 3, shadeCol(col, 0.82)); L(c, -17, 4, 17, 4, shadeCol(col, 0.75)); c.restore(); }
const taka = (c, t, x, y, o = {}) => mfig(c, TAKA, x, y, Object.assign({ blink: blinkOf(t, 6) }, o));
const gaka = (c, t, x, y, o = {}) => mfig(c, GAKA, x, y, Object.assign({ blink: blinkOf(t + 2, 5) }, o));
const haku = (c, t, x, y, o = {}) => mfig(c, HAKU, x, y, Object.assign({ blink: blinkOf(t + 1, 4) }, o));
const kosha = (c, t, x, y, o = {}) => mfig(c, KOSHA, x, y, Object.assign({ blink: blinkOf(t + 3, 5) }, o));
const hakase = (c, t, x, y, o = {}) => mfig(c, HAKASE, x, y, Object.assign({ blink: blinkOf(t + 4, 6) }, o));
const aya = (c, t, x, y, o = {}) => robe(c, AYA, x, y, Object.assign({ blink: blinkOf(t + 0.5, 4) }, o));

/* ---- the countess on the table ---- */
// x, y: the middle of the table top; o.rise 0..1 (half the body springs up, leaning to the right), o.open (eyes open), o.blush, o.collar (the robe loosened a little), o.fade (pallor)
function countess(c, t, x, y, o = {}) {
  const rise = o.rise || 0, br = Math.sin(t * 1.6) * 0.5;
  // legs and the lower robe along the table, the feet to the right
  PF(c, [x - 6, y - 9, x + 40, y - 8, x + 46, y - 4, x + 46, y, x - 6, y], '#f8f6f0'); L(c, x - 6, y - 9, x + 40, y - 8, '#ffffff'); for (let k = 0; k < 4; k++) L(c, x + 4 + k * 10, y - 8, x + 2 + k * 10, y - 1, '#dcd8d0');
  E(c, x + 45, y - 5, 3, 4, '#f8f6f0');
  c.save(); c.translate(x - 4, y - 4); c.rotate(-rise * 0.85);
  // pillow & loosened hair (only when lying)
  if (rise < 0.3) { E(c, -44, -1, 11, 5, '#ecece6'); for (let k = 0; k < 7; k++) L(c, -40, -6, -52 + k * 2, 3 + (k % 3), '#141418', 2); }
  // torso in the white robe
  PF(c, [-30, -6 - br, 2, -6, 2, 4, -30, 4], '#fcfaf4'); L(c, -30, -6 - br, 2, -6, '#ffffff'); L(c, -14, -6 - br, -10, 4, '#dcd8d0');
  if (o.collar) { PF(c, [-24, -6 - br, -18, -6 - br, -20, 0], '#f4e4dc'); }
  if (o.stain) { c.save(); c.globalAlpha = Math.min(1, o.stain); for (let k = 0; k < 5; k++) E(c, -20 + k * 2.2, -4 + (k % 2), 1.6 + o.stain * 1.4, 1.2 + o.stain, '#c8384c'); c.restore(); } // the plum blossom on the snow (a few petals' worth, never a pool)
  // arms: folded on the shoulders, or reaching
  if (o.reach) { L(c, -16, -5, 10 + rise * 6, -10 - rise * 4, '#fcfaf4', 3); E(c, 11 + rise * 6, -11 - rise * 4, 1.8, 1.8, '#f4e4dc'); }
  else { L(c, -22, -6, -28, -3, '#fcfaf4', 3); E(c, -27, -4, 1.6, 1.6, '#f4e4dc'); }
  // head (profile, face up) and the hair bound low
  const hx = -36, hy = -4;
  const skc = o.fade ? '#e8e4e8' : '#f6ece4';
  E(c, hx - 3, hy - 1, 6, 5, '#141418'); R(c, hx - 6, hy - 1, 4, 5, '#141418');                       // the hair bound low, behind the head
  E(c, hx + 2, hy - 3, 5.5, 4.5, skc); R(c, hx - 2, hy - 2, 6, 4, skc);                                  // the face turned up
  L(c, hx - 2, hy - 7, hx + 4, hy - 8, '#141418', 2);                                                     // the hairline over the brow
  PF(c, [hx + 6, hy - 6, hx + 8, hy - 4, hx + 6, hy - 3], skc); P(c, hx + 7, hy - 4, '#dcc8c0');           // the nose
  if (o.open) { R(c, hx + 2, hy - 6, 2, 1, '#141018'); P(c, hx + 2, hy - 7, '#141018'); } else L(c, hx + 1, hy - 6, hx + 3, hy - 6, '#3c2c2c');
  if (o.blush) { P(c, hx + 3, hy - 4, '#f0a0a0'); P(c, hx + 4, hy - 4, '#f0a0a0'); }
  R(c, hx + 5, hy - 1, 2, 1, o.fade ? '#a8a0a8' : '#c88c8c');                                             // the lips
  R(c, hx + 4, hy + 1, 3, 3, skc);                                                                         // the throat
  c.restore();
}
function opTable(c, x, y) { R(c, x - 54, y, 108, 4, '#e8e8e4'); R(c, x - 54, y + 4, 108, 3, '#a8acb0'); R(c, x - 46, y + 7, 4, 32, '#7c8088'); R(c, x + 42, y + 7, 4, 32, '#7c8088'); R(c, x - 46, y + 26, 92, 2, '#6c7078'); R(c, x - 50, y + 38, 12, 3, '#5c6068'); R(c, x + 38, y + 38, 12, 3, '#5c6068'); }

/* ---- places ---- */
// the operating room: tiled walls, two tall windows letting in the morning light, a gas lamp; o.dark (dim), o.light (light shafts)
function opRoom(c, t, o = {}) {
  R(c, 0, 0, W, H, '#c8d0cc'); for (let y = 6; y < 118; y += 8) R(c, 0, y, W, 1, '#b4bcb8'); for (let x = 0; x < W; x += 16) for (let y = 6; y < 118; y += 16) R(c, x + ((y / 8) % 2) * 8, y, 1, 8, '#b4bcb8');
  R(c, 0, 0, W, 14, '#a8b0ac'); R(c, 0, 92, W, 26, '#9ca8a4'); R(c, 0, 92, W, 2, '#8c9894');
  for (const wx of [28, 252]) { R(c, wx - 2, 18, 44, 70, '#8c8478'); R(c, wx, 20, 40, 66, '#dcecf4'); R(c, wx + 19, 20, 2, 66, '#8c8478'); R(c, wx, 50, 40, 2, '#8c8478'); E(c, wx + 20, 20, 20, 6, '#8c8478'); E(c, wx + 20, 21, 18, 5, '#e8f4fa'); }
  if (o.light !== false) { c.save(); c.globalAlpha = 0.14; for (const wx of [28, 252]) PF(c, [wx, 30, wx + 40, 30, wx + 90 * (wx < 160 ? 1 : -1) + 40, 150, wx + 90 * (wx < 160 ? 1 : -1), 150], '#fffef0'); c.restore(); }
  L(c, 160, 0, 160, 16, '#5c5c5c'); R(c, 150, 16, 20, 3, '#8c7c4c'); E(c, 160, 22, 8, 4, '#f4ecc8'); glow(c, 160, 22, 30, 16, '#fff4c8', 0.25);
  // a glass cabinet of instruments on the left, a basin stand on the right
  R(c, 82, 54, 28, 52, '#7c6c58'); R(c, 85, 57, 22, 36, '#b8d0d8'); for (let k = 0; k < 3; k++) R(c, 86, 66 + k * 10, 20, 1, '#8c9ca4'); for (let k = 0; k < 5; k++) R(c, 88 + k * 4, 62 + (k % 2) * 10, 1, 4, '#e8ecf0');
  R(c, 214, 82, 22, 3, '#c8ccd0'); E(c, 225, 81, 10, 3, '#e8ecf0'); R(c, 223, 85, 3, 30, '#7c8088');
  R(c, 0, 118, W, H - 118, '#d8d4c8'); for (let y = 118; y < H; y += 10) for (let x = 0; x < W; x += 20) R(c, x + ((y - 118) / 10 % 2) * 10, y, 10, 10, '#c4c0b4');
  R(c, 0, 117, W, 2, '#8c8878');
  if (o.dark) dim(c, o.dark, '#0c0c14');
}
// the long hospital corridor in perspective, high ceiling, tall windows on the left, doors on the right
function corridor(c, t, o = {}) {
  const vx = 168, vy = 74;
  R(c, 0, 0, W, H, '#d8d0bc'); PF(c, [0, 0, W, 0, vx + 26, vy - 26, vx - 26, vy - 26], '#ece4d0'); // ceiling
  PF(c, [0, 0, vx - 26, vy - 26, vx - 26, vy + 22, 0, 132], '#c8bca4'); PF(c, [W, 0, vx + 26, vy - 26, vx + 26, vy + 22, W, 132], '#bcb098');
  PF(c, [0, 132, vx - 26, vy + 22, vx + 26, vy + 22, W, 132, W, H, 0, H], '#9c7c58'); for (let k = 0; k < 9; k++) { const x0 = k * 40; L(c, x0, H, vx - 26 + k * 6.5, vy + 22, '#8c6c48'); }
  R(c, vx - 26, vy - 26, 52, 48, '#f4f0e0'); glow(c, vx, vy, 40, 30, '#fffce8', 0.4);
  for (let k = 0; k < 4; k++) { const u = k / 4, x0 = lerp(10, vx - 30, u), x1 = lerp(46, vx - 28, u), y0 = lerp(14, vy - 18, u), y1 = lerp(110, vy + 16, u); PF(c, [x0, y0 + 6 * (1 - u), x1, y0 + 8 * (1 - u), x1, y1 - 6 * (1 - u), x0, y1], '#e4f0f4'); }
  for (let k = 0; k < 4; k++) { const u = k / 4, x0 = lerp(W - 14, vx + 30, u), x1 = lerp(W - 44, vx + 28, u), y0 = lerp(20, vy - 14, u), y1 = lerp(132, vy + 20, u); PF(c, [x0, y0, x1, y0 + 4 * (1 - u), x1, y1 - 4 * (1 - u), x0, y1], '#6c5440'); }
}
// the hospital front: a brick building, the gate, carriages waiting
function hospitalFront(c, t, o = {}) {
  VG(c, 0, 0, W, 80, ['#a8c0d8', '#c8d8e4', '#e4ecf0']);
  R(c, 30, 26, 260, 96, '#a8543c'); for (let y = 30; y < 122; y += 5) R(c, 30, y, 260, 1, '#94483a'); R(c, 24, 20, 272, 8, '#e8e0d0'); PF(c, [120, 20, 160, 4, 200, 20], '#e8e0d0'); E(c, 160, 14, 5, 5, '#f4f0e8'); L(c, 160, 11, 160, 17, '#3c3c3c');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const wx = 46 + i * 42, wy = 36 + r * 40; R(c, wx, wy, 16, 26, '#e8e0d0'); R(c, wx + 2, wy + 2, 12, 22, '#4c5c6c'); R(c, wx + 7, wy + 2, 1, 22, '#e8e0d0'); }
  R(c, 140, 90, 40, 32, '#4c3c2c'); R(c, 144, 94, 32, 28, '#2c241c');
  R(c, 0, 120, W, H - 120, '#c8bc9c'); for (let i = 0; i < 30; i++) P(c, hash(i * 3) * W, 124 + hash(i * 7) * 40, '#b0a484');
  R(c, 10, 96, 10, 30, '#c8c0b0'); R(c, 300, 96, 10, 30, '#c8c0b0');
  if (o.carriages !== false) { carriage(c, t, 60, 156, { flip: false }); carriage(c, t, 250, 158, { flip: true }); }
}
// a black carriage with a frosted window, two big wheels, a horse; x, y = ground under the body
function carriage(c, t, x, y, o = {}) { c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); const s = o.s || 1; c.scale(s, s);
  horse(c, t, 44, 0, 0.9, { col: o.col || '#4c3428', mane: '#1c1410', walk: o.walk });
  R(c, -22, -34, 40, 22, '#1c1c20'); R(c, -22, -36, 40, 3, '#3c3c44'); R(c, -14, -31, 16, 11, '#c8d0d4'); for (let k = 0; k < 4; k++) P(c, -12 + k * 4, -28 + (k % 2) * 3, '#e8ecf0'); R(c, 6, -31, 8, 16, '#2c2c34'); P(c, 12, -23, '#c8a048');
  for (const wx of [-14, 12]) { c.strokeStyle = '#3c3024'; c.lineWidth = 2; c.beginPath(); c.arc(wx, -8, 8, 0, TAU); c.stroke(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + (o.walk ? t * 3 : 0); L(c, wx - Math.cos(a) * 7, -8 - Math.sin(a) * 7, wx + Math.cos(a) * 7, -8 + Math.sin(a) * 7, '#5c4c3c'); } }
  L(c, 18, -16, 34, -14, '#3c3024', 2); c.restore(); }
// a horse, side view, facing right (from #030)
function horse(c, t, x, y, s = 1, o = {}) { const col = o.col || '#d8c898', dk = shadeCol(col, 0.8), st = o.walk ? Math.floor(t * 5) % 2 : 0;
  c.save(); c.translate(x, y); c.scale((o.flip ? -1 : 1) * s, s);
  for (const [lx, ph] of [[-16, 0], [-10, 1], [10, 1], [16, 0]]) { const d = (ph ^ st) ? 2 : -2; L(c, lx, -14, lx + d, 0, dk, 3); R(c, lx + d - 1, -1, 3, 2, '#2c2420'); }
  E(c, 0, -20, 22, 9, col); E(c, -2, -22, 18, 6, shadeCol(col, 1.06)); PF(c, [16, -24, 24, -38, 30, -38, 34, -32, 30, -30, 22, -18], col); E(c, 31, -33, 5, 3.5, col); R(c, 34, -33, 2, 1, '#2c2420');
  L(c, 22, -38, 14, -24, o.mane || '#3c3028', 3); P(c, 28, -36, '#141010'); PF(c, [-22, -22, -28, -10, -24, -10, -20, -18], o.mane || '#3c3028');
  c.restore(); }
// the painter's studio: easel, canvas, a north window
function atelier(c, t, o = {}) {
  R(c, 0, 0, W, H, '#5c4c3c'); for (let x = 0; x < W; x += 24) R(c, x, 0, 1, 118, '#4c3c2c'); R(c, 200, 20, 90, 70, '#7c6c58'); R(c, 204, 24, 82, 62, '#c8d8e0'); R(c, 244, 24, 2, 62, '#7c6c58'); R(c, 204, 54, 82, 2, '#7c6c58');
  R(c, 0, 118, W, H - 118, '#7c6448'); for (let i = 0; i < 8; i++) R(c, i * 42, 118, 1, H - 118, '#6c5438');
  L(c, 60, 150, 78, 50, '#8c6c44', 3); L(c, 108, 150, 90, 50, '#8c6c44', 3); L(c, 84, 50, 84, 156, '#7c5c3c', 2); R(c, 62, 58, 44, 34, '#f4ecdc'); R(c, 62, 92, 44, 3, '#8c6c44');
  if (o.sketch) { c.save(); c.globalAlpha = 0.7; E(c, 84, 74, 8, 10, '#a89c8c'); L(c, 76, 86, 92, 86, '#a89c8c'); c.restore(); }
  for (let k = 0; k < 4; k++) R(c, 20 + k * 8, 104 - k * 6, 6, 14 + k * 6, ['#8c4c3c', '#4c6c8c', '#c8a048', '#5c7c4c'][k]);
}
// the botanical garden at Koishikawa, May: o.view 'pond' (wisteria by the pond), 'hill' (the azalea hill and a bench), 'camphor' (the big camphor tree), 'gate' (the carriage outside)
function garden(c, t, o = {}) {
  VG(c, 0, 0, W, 90, ['#9cc4e4', '#c4dcec', '#e4f0f4']);
  const v = o.view || 'pond';
  if (v === 'camphor') {
    R(c, 0, 70, W, 60, '#6c8c4c'); R(c, 214, 30, 16, 100, '#4c3824'); for (let i = 0; i < 9; i++) E(c, 150 + hash(i) * 150, 20 + hash(i + 7) * 50, 30, 22, i % 2 ? '#2c4c2c' : '#345c34'); c.save(); c.globalAlpha = 0.4; R(c, 140, 70, 180, 60, '#0c1c0c'); c.restore();
    R(c, 0, 118, W, H - 118, '#c8b890'); return;
  }
  R(c, 0, 60, W, 70, '#7c9c5c'); for (let i = 0; i < 14; i++) E(c, hash(i * 5) * W, 64 + hash(i * 3) * 10, 18, 8, i % 2 ? '#6c8c4c' : '#8cac6c');
  if (v === 'pond') {
    E(c, 200, 100, 120, 20, '#5c8cac'); E(c, 200, 98, 110, 16, '#7cacc8'); for (let i = 0; i < 5; i++) L(c, 120 + i * 30, 96 + (i % 2) * 6, 140 + i * 30, 96 + (i % 2) * 6, '#a8d0e4');
    R(c, 40, 22, 4, 96, '#5c4430'); R(c, 120, 22, 4, 96, '#5c4430'); R(c, 34, 20, 96, 4, '#6c5438'); for (let i = 0; i < 10; i++) { const x0 = 40 + i * 9, len = 14 + hash(i) * 14 + Math.sin(t + i) * 1.5; for (let k = 0; k < len; k += 3) E(c, x0 + Math.sin(k * 0.4) * 1, 26 + k, 2.4 - k / len, 1.6, k % 6 ? '#a888d0' : '#c8a8e8'); }
  } else {
    PF(c, [0, 104, 60, 70, 200, 60, 320, 84, 320, 120, 0, 120], '#6c8c4c'); for (let i = 0; i < 16; i++) { const x0 = 20 + i * 19, y0 = 76 + Math.abs(i - 7) * 2.5 + (i % 2) * 6; E(c, x0, y0, 14, 8, '#c83c4c'); E(c, x0 - 2, y0 - 2, 10, 5, '#e85c6c'); for (let k = 0; k < 4; k++) P(c, x0 - 8 + hash(i * 4 + k) * 16, y0 - 4 + hash(k + i) * 6, '#f8a0a8'); }
  }
  R(c, 0, 118, W, H - 118, '#d8c8a0'); for (let i = 0; i < 30; i++) P(c, hash(i * 3) * W, 122 + hash(i * 7) * 40, '#c0b088');
}
function bench(c, x, y, w = 60) { R(c, x, y - 16, w, 4, '#7c5c3c'); R(c, x, y - 26, w, 3, '#7c5c3c'); R(c, x + 3, y - 12, 3, 12, '#5c4430'); R(c, x + w - 6, y - 12, 3, 12, '#5c4430'); R(c, x + 3, y - 26, 2, 12, '#5c4430'); R(c, x + w - 5, y - 26, 2, 12, '#5c4430'); }
// a branch of winter plum on snow: n blossoms appear one by one (k 0..1)
function kanbai(c, t, k = 1) {
  VG(c, 0, 0, W, H, ['#e8ecf4', '#f8f8fc', '#e0e4ec']); for (let i = 0; i < 40; i++) { const y = (hash(i) * 260 + t * 12) % 260 - 10; P(c, hash(i + 5) * W, y, '#ffffff'); }
  c.save(); c.translate(0, 34);
  L(c, 0, 150, 90, 110, '#3c2c24', 4); L(c, 90, 110, 170, 96, '#3c2c24', 3); L(c, 170, 96, 250, 60, '#3c2c24', 2); L(c, 120, 104, 150, 70, '#3c2c24', 2); L(c, 210, 78, 230, 104, '#3c2c24', 2);
  const pts = [[96, 108], [132, 90], [148, 72], [176, 94], [204, 80], [226, 102], [240, 64], [118, 104], [160, 88], [222, 70]];
  pts.forEach(([x, y], i) => { const a = sg(k * pts.length, i, i + 1); if (a <= 0) return; const r = 2 + 2.5 * a; for (let p = 0; p < 5; p++) { const an = p / 5 * TAU + i; E(c, x + Math.cos(an) * r * 0.8, y + Math.sin(an) * r * 0.8, r * 0.6, r * 0.6, '#d83c54'); } E(c, x, y, 1.2, 1.2, '#f8e070'); });
  c.restore();
}
// two graves under a dusk sky, split down the middle (Aoyama and Yanaka)
function graves(c, t, o = {}) {
  VG(c, 0, 0, W, H, ['#2c2c4c', '#8c6c7c', '#d8a888']); R(c, 0, 118, W, H - 118, '#3c3c38');
  for (const [gx, lab] of [[90, '青山'], [230, '谷中']]) { R(c, gx - 12, 56, 24, 60, '#8c8c88'); R(c, gx - 12, 56, 24, 3, '#a8a8a4'); R(c, gx - 18, 114, 36, 6, '#6c6c68'); R(c, gx - 22, 120, 44, 4, '#5c5c58'); L(c, gx - 6, 64, gx - 6, 108, '#6c6c68'); }
  c.save(); c.globalAlpha = 0.35; VG(c, 150, 0, 20, H, ['#e8dce8', '#f8ece8', '#d8c8c8']); c.restore();
  for (let i = 0; i < 2; i++) { const x0 = i ? 230 : 90; c.save(); c.globalAlpha = 0.5 + 0.2 * Math.sin(t * 2 + i); L(c, x0 + 16, 110, x0 + 16, 98, '#c8a868'); E(c, x0 + 16, 97, 1, 1, '#f8c868'); c.restore(); for (let k = 0; k < 3; k++) { const u = (t * 0.3 + k / 3 + i * 0.5) % 1; c.save(); c.globalAlpha = 0.3 * Math.sin(u * Math.PI); E(c, x0 + 16 + Math.sin(t + k) * 3, 96 - u * 30, 2, 3, '#e8e4e0'); c.restore(); } }
}
