function THUMB(c, t) { // 連絡100: a thin line of soldiers swallowed by the white storm on the mountain
  thumbScene(c, { scene: (c, t) => { mountains(c, 0, { storm: true }); column(c, 0.3, 136, 168, 7, { s: 0.85, dx: 25, dy: 3 }); blizzard(c, 1.7, 1.6); }, title: ['吹雪の', '山へ'], tside: 'left', ty: 8, mid: '#0c1c3c' }, t); }
