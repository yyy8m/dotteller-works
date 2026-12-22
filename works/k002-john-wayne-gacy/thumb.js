/* 記録 #002 ジョン・ゲイシー: thumbnail */
function THUMB(c, t) { // 連絡100: the quiet suburban house at night, one window lit; the clown's face cut-in
  thumbScene(c, { scene: (c, t) => { R(c, 0, 0, W, H, '#0c0c18'); VG(c, 0, 0, W, 140, ['#04040c', '#0c1024', '#1c2034']); R(c, 0, 142, W, 60, '#1c2418'); ranchHouse(c, 110, 172, 2, { lit: true, wall: '#8c8070', wall2: '#7c7064', roof: '#3c3430' }); }, title: ['道化の', '素顔'], tside: 'left', face: pogoFace({ expr: 'creepy' }), s: 2.7, fx: 258, rim: '#c83030', rimA: 0.5, mid: '#5c0c10' }, t); }
