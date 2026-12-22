function THUMB(c, t) { // 連絡100: the dark room, the TV light, the stuffed bear sitting up; the clock at 3
  thumbScene(c, { scene: (c, t) => { room(c, 2, { dark: true, tv: 'on', h: 3, m: 0 }); bear(c, 236, 168, 2.0, { blue: true, sew: true, lie: false }); }, title: ['午前', '3時'], tside: 'left', tsz: 60, mid: '#0c1c3c' }, t); }
