// the ferry as a 48x48 icon: o.storm → night, high waves, the hull heeling; otherwise the evening clear sky over a calm harbour
function ferryIcon(o = {}) { return SPR('tbFe' + (o.storm ? 's' : 'c'), 48, 48, c => {
  if (o.storm) { VG(c, 0, 0, 48, 48, ['#04060a', '#101820', '#1c2830']); for (let i = 0; i < 14; i++) L(c, hash(i) * 52, hash(i + 3) * 30, hash(i) * 52 - 3, hash(i + 3) * 30 + 6, '#5c6c7c'); }
  else { VG(c, 0, 0, 48, 30, ['#3c4c6c', '#a89098', '#f0b888']); E(c, 10, 8, 8, 3, '#5c6078'); E(c, 36, 12, 9, 3, '#6c6c80'); }
  c.save(); c.translate(24, 31); if (o.storm) c.rotate(0.35);
  PF(c, [-20, -3, 19, -3, 22, -6, 21, 2, 19, 4, -19, 4, -21, 0], '#1c2028'); R(c, -19, 2, 38, 2, '#7c2820');
  R(c, -17, -8, 33, 5, '#e8e4d8'); R(c, -12, -11, 21, 3, '#e8e4d8'); R(c, -4, -17, 4, 6, '#e8b830'); R(c, -4, -17, 4, 1, '#141414');
  const lc = o.storm ? '#c8b070' : '#f8e8a0'; for (let i = 0; i < 8; i++) R(c, -15 + i * 4, -6, 2, 1, lc);
  c.restore();
  if (o.storm) { for (let r = 0; r < 3; r++) { c.fillStyle = ['#1c3038', '#16262c', '#0c1a20'][r]; c.beginPath(); c.moveTo(0, 48); for (let x = 0; x <= 48; x += 2) c.lineTo(x, 30 + r * 5 - Math.max(0, Math.sin(x / 6 + r * 2)) * (4 + r * 2)); c.lineTo(48, 48); c.fill(); } for (let i = 0; i < 6; i++) R(c, 4 + i * 8, 30 + (i % 3) * 4, 3, 1, '#c8d8e0'); }
  else { R(c, 0, 34, 48, 14, '#2c4450'); for (let i = 0; i < 5; i++) R(c, 4 + i * 9, 38 + (i % 2) * 4, 5, 1, '#8ca0a8'); }
}); }
function THUMB(c, t) { thumbBigFace(c, { face: ferryIcon({ storm: true }), s: 3.4, rim: '#8cb8d8', rimA: 0.4, title: ['洞爺丸', '事故'], hook: '晴れ間を信じた出航', bg: ['#02040a', '#14202c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: ferryIcon({}), s: 3.4, rim: '#f8b878', rimA: 0.45, title: ['洞爺丸事故'], hook: '嵐は過ぎていない', bg: ['#1c2438', '#6c5050'] }, t); }
