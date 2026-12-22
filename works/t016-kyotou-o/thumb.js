function THUMB(c, t) { // 連絡100: dusk on the mountain road, big-headed figures rising from the grass
  thumbScene(c, { scene: (c, t) => { mountainRoad(c, 2, { v: 0, day: false }); headsInGrass(c, 2, 3, 1, { xs: [206, 252, 298], y: 178, s: 1.15 }); }, title: ['村へ', '行くな'], tside: 'left', mid: '#0c1c3c' }, t); }
