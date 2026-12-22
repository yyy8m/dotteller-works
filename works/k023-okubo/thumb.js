function THUMB(c, t) { // 連絡100: the white coupe on the country road at dusk, his face cut-in
  thumbScene(c, { scene: (c, t) => { countryRoad(c, 2, { dusk: true, v: 0 }); coupe(c, 110, 170, { lights: true }); }, title: ['白い車', 'の男'], tside: 'left', face: okuboFace({}), s: 2.8, fx: 254, rim: '#f8b060', rimA: 0.45, mid: '#3c1c0c' }, t); }
