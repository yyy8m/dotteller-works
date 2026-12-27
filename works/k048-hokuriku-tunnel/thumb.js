// the thumbnail icon: the tunnel mouth at night, the train's lit windows inside and the fire glow, smoke pouring out
function tunnelIcon(o = {}) { return SPR('tbTn', 48, 48, c => {
  VG(c, 0, 0, 48, 48, ['#02030a', '#0c1222']); PF(c, [0, 30, 10, 12, 24, 6, 38, 12, 48, 26, 48, 48, 0, 48], '#141c14');
  R(c, 8, 20, 32, 28, '#5c5c58'); R(c, 7, 18, 34, 3, '#6c6c68'); c.beginPath(); c.moveTo(12, 48); c.lineTo(12, 32); c.quadraticCurveTo(24, 20, 36, 32); c.lineTo(36, 48); c.closePath(); c.fillStyle = '#040406'; c.fill();
  for (let i = 0; i < 3; i++) R(c, 14 + i * 7, 38, 5, 3, '#e8d090'); R(c, 13, 42, 22, 2, '#1c2c5c'); E(c, 24, 36, 6, 4, '#f86020'); E(c, 24, 36, 3, 2, '#f8c060');
  for (let i = 0; i < 4; i++) { c.globalAlpha = 0.6 - i * 0.12; E(c, 24 + i * 3, 22 - i * 5, 5 + i * 2, 3 + i, '#3c3c44'); } c.globalAlpha = 1;
}); }
function THUMB(c, t) { thumbBigFace(c, { face: tunnelIcon({}), s: 3.4, rim: '#f86020', rimA: 0.45, title: ['北陸トンネル', '火災事故'], hook: '決まりどおり、止まった', hookT: '決まりどおり止まった', bg: ['#02030a', '#1c0c08'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: condFace('tb', { grim: true }), s: 3.4, rim: '#f86020', rimA: 0.4, title: ['トンネルの', '真ん中で'], hook: '列車は、なぜ止まった', hookT: 'なぜ止まった', bg: ['#02030a', '#14182c'] }, t); }
