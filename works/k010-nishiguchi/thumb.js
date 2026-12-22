function THUMB(c, t) { // 連絡100: the wanted poster (his face on it) on the wall of a Showa house
  thumbScene(c, { scene: (c, t) => { japHouse(c, 2, {}); dim(c, 0.3, '#1c140c'); c.save(); c.translate(182, 40); c.scale(1.2, 1.2); wantedPoster(c, 0, 0, 1, { id: 'jx' }); c.restore(); }, title: ['手配', '写真'], tside: 'left', mid: '#3c1c0c' }, t); }
