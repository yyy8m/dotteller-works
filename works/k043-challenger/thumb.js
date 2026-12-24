// the stack on a frozen morning as a 48x48 icon: orange tank, white orbiter and booster, icicles on the tower, a pale cold sky
function shuttleIcon(o = {}) { return SPR('tbSh' + (o.k || ''), 48, 48, c => {
  VG(c, 0, 0, 48, 48, o.cloud ? ['#2c6cc8', '#4c8cd8', '#9cc8f0'] : ['#5c94d0', '#9cc4e8', '#d8ecf8']);
  if (o.cloud) { for (let i = 0; i < 10; i++) E(c, 24 + (i % 2 ? 1 : -1) * i * 1.8, 18 - i * 0.8 + (i % 2) * i * 0.6, 2 + i * 0.2, 1.6, '#f4f0ec'); E(c, 24, 20, 8, 6, '#f4f0ec'); E(c, 22, 22, 5, 4, '#e8c8a0'); for (let i = 0; i < 8; i++) E(c, 25 + i, 26 + i * 3, 2 + i * 0.4, 1.5, '#f0f0ec'); return; }
  R(c, 30, 6, 8, 42, '#c8402c'); for (let y = 6; y < 46; y += 5) { L(c, 30, y, 38, y + 5, '#a83424'); L(c, 38, y, 30, y + 5, '#a83424'); } for (let i = 0; i < 6; i++) PF(c, [30 + i * 1.6, 12 + (i % 3) * 10, 31 + i * 1.6, 12 + (i % 3) * 10, 30.5 + i * 1.6, 17 + (i % 3) * 10], '#f0f8ff');
  R(c, 18, 8, 6, 36, '#c8702c'); PF(c, [18, 8, 21, 3, 24, 8], '#c8702c'); R(c, 24, 12, 3, 30, '#ecece6'); PF(c, [24, 12, 25.5, 8, 27, 12], '#ecece6'); R(c, 11, 18, 7, 24, '#f4f4f0'); PF(c, [11, 18, 14.5, 12, 18, 18], '#f4f4f0'); PF(c, [12.5, 14, 14.5, 12, 16.5, 14], '#1c1c1c'); PF(c, [11, 32, 6, 42, 11, 42], '#3c3c40');
  R(c, 0, 44, 48, 4, '#8c8c84');
}); }
function THUMB(c, t) { thumbBigFace(c, { face: shuttleIcon(), s: 3.4, rim: '#8cc8f8', rimA: 0.5, title: ['チャレンジャー号', '爆発事故'], hook: '止めようとした技術者の声', bg: ['#04060c', '#142440'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: shuttleIcon({ cloud: true, k: 'c' }), s: 3.2, rim: '#f8c870', rimA: 0.4, title: ['チャレンジャー号', '爆発事故'], hook: '最後の73秒', bg: ['#06080c', '#1c2c48'] }, t); }
