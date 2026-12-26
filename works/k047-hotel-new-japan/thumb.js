// the thumbnail icon: the hotel's top floors at night with the 9th and 10th floors burning and smoke rising
function hotelIcon(o = {}) { return SPR('tbHt' + (o.b ? 'b' : 'a'), 48, 48, c => {
  VG(c, 0, 0, 48, 48, ['#0c0c1c', '#2c1420', '#5c2414']); R(c, 0, 44, 48, 4, '#1c1c20');
  for (let i = 0; i < 4; i++) E(c, 14 + i * 7, 6 - i, 7, 4, '#3c3c44');
  R(c, 6, 12, 36, 34, '#8c8478'); R(c, 6, 11, 36, 2, '#a89c8c');
  for (let f = 0; f < 5; f++) for (let i = 0; i < 5; i++) R(c, 9 + i * 7, 15 + f * 6, 4, 3, f < 2 ? ((i + f) % 2 ? '#f8a030' : '#f86020') : (hash(f * 5 + i) < 0.3 ? '#e8c870' : '#2c3444'));
  for (let i = 0; i < 5; i++) PF(c, [9 + i * 7, 15, 11 + i * 7, 9 + (i % 2) * 2, 13 + i * 7, 15], '#f8c040');
});
}
function THUMB(c, t) { thumbBigFace(c, { face: hotelIcon({}), s: 3.4, rim: '#f86020', rimA: 0.4, title: ['ホテルニュー', 'ジャパン火災'], hook: '鳴らなかった非常ベル', hookT: '鳴らなかったベル', bg: ['#0c0c1c', '#3c1410'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: hotelIcon({ b: true }), s: 3.4, rim: '#f8a040', rimA: 0.35, title: ['1982年', 'ホテル火災'], hook: '水の届かないスプリンクラー', hookT: '届かない水', bg: ['#0c0c1c', '#2c0c0c'] }, t); }
