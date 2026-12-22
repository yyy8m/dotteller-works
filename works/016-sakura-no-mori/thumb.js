function THUMB(c, t) { // 連絡100: full bloom, petals in the wind, the bandit carrying the woman on his back, big in the middle
  thumbScene(c, { scene: (c, t) => { sakura(c, 2, { wind: 0.6 }); c.save(); c.translate(228, 176); c.scale(1.9, 1.9); carry(c, 0, 0, 2, {}); c.restore(); }, title: ['桜が', '怖い'], tside: 'left', mid: '#5c0c30' }, t); }
