function THUMB(c, t) { // 連絡100: the shuttered bank at night ringed by police; the gunman's face cut-in
  thumbScene(c, { scene: (c, t) => { bankOut(c, 2, { time: 'night', shut: 1, gap: 6, holes: 7, lit: true, police: true }); }, title: ['行員を', '盾に'], tside: 'left', face: robFace({}), s: 2.6, fx: 258, rim: '#c83030', rimA: 0.5, mid: '#0c1c3c' }, t); }
