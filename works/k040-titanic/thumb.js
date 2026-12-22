function THUMB(c, t) { // 連絡100: the tiny liner under a huge iceberg in the black sea
  thumbScene(c, { scene: (c, t) => { nightSea(c, 0, { hz: 150 }); liner(c, 92, 176, 0.42, { smoke: true }); iceberg(c, 248, 190, 2.5); }, title: ['不沈船に', '氷山'], tside: 'left', ty: 8, mid: '#0c1c3c' }, t); }
