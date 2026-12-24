// the block at night as a 48x48 icon: lower floors burning, black smoke climbing, the top floor's windows still lit
function bldgIcon(o = {}) { return SPR('tbBl' + (o.k || ''), 48, 48, c => {
  if (!o.nobg) { VG(c, 0, 0, 48, 48, ['#04040a', '#140a10', '#2c1410']); for (let i = 0; i < 10; i++) P(c, hash(i * 5) * 48, hash(i * 9) * 12, '#e8ecf8'); }
  R(c, 12, 16, 26, 32, '#3c3c44'); R(c, 18, 13, 8, 3, '#3c3c44');
  for (let f = 0; f < 7; f++) for (let i = 0; i < 4; i++) { const x = 14 + i * 6, y = 18 + f * 4; let col = '#141418'; if (f === 0) col = '#f8d088'; if (f >= 3 && f <= 5) col = (i + f) % 2 ? '#f8a030' : '#f87c2c'; R(c, x, y, 4, 3, col); }
  c.save(); c.globalAlpha = 0.85; for (let i = 0; i < 7; i++) E(c, 30 + i * 2.6, 32 - i * 3.6, 3 + i * 0.9, 2.4 + i * 0.6, '#0c0c0e'); c.restore();
}); }
function THUMB(c, t) { thumbBigFace(c, { face: bldgIcon({ k: 'n', nobg: true }), s: 3.6, fx: 184, fy: TH - 86, hmax: 128, rim: '#f8602c', rimA: 0.5, title: ['千日デパート', '火災'], hook: '7階は燃えていない', bg: ['#0a0406', '#3c100c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: bldgIcon({ k: 'n', nobg: true }), s: 3.6, fx: 184, fy: TH - 86, hmax: 128, rim: '#f8d040', rimA: 0.4, title: ['千日デパート', '火災'], hook: '鳴らなかった報知機', bg: ['#06060a', '#2c240c'] }, t); }
