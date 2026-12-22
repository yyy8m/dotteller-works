function THUMB(c, t) { // 連絡100: the walled castle at night, one lit window; her face cut-in
  thumbScene(c, { scene: (c, t) => { castle(c, 2, { night: true, lit: true, walled: true, x: 150 }); snowDots(c, 2, 50); }, title: ['若さの', '代償'], tside: 'left', face: erzFace({ cold: true }), s: 2.6, fx: 262, rim: '#c83030', rimA: 0.5, mid: '#5c0c10' }, t); }
