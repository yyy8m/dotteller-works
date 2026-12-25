// the thumbnail icon: a 727 (T-tail, three engines) in a clear high sky with a small fighter closing from below
function skyIcon(o = {}) { return SPR('tbSk' + (o.b ? 'b' : 'a'), 48, 48, c => {
  VG(c, 0, 0, 48, 48, ['#1c4c9c', '#5c94d0', '#a8c8e8']); for (let i = 0; i < 5; i++) E(c, 4 + i * 11, 44, 8, 3, '#e8f0f8');
  b727(c, 47, 26, 0.32, {}); f86(c, 33, 34, 0.45, { tilt: -0.3 }); for (const [a, b] of [[35, 29], [38, 28], [40, 30]]) R(c, a, b, 1, 1, '#f8e060');
}); }
function THUMB(c, t) { thumbBigFace(c, { face: skyIcon({}), s: 3.4, rim: '#f8f0d0', rimA: 0.35, title: ['雫石', '衝突事故'], hook: '地図に、通り道はなかった', hookT: '道のない地図', bg: ['#0c1c3c', '#2c4c7c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: skyIcon({ b: true }), s: 3.4, rim: '#f86040', rimA: 0.35, title: ['雫石衝突事故'], hook: '上空8,500mの衝突', hookT: '上空8,500m', bg: ['#0c1c3c', '#3c1c1c'] }, t); }
