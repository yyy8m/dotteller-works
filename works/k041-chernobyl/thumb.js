function THUMB(c, t) { thumbBigFace(c, { face: FACE.akimov({}), s: 3.4, fx: 214, tmax: 132, rim: '#f8604c', rimA: 0.5, title: ['チェルノブイリ', '原発事故'], hook: '止めるボタンが', bg: ['#0c0404', '#3c140c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: FACE.bryukhanov({}), s: 3.0, fy: 84, rim: '#4cf8a0', rimA: 0.4, title: ['チェルノブイリ', '原発事故'], hook: '「原子炉は無事」', bg: ['#020a06', '#0c2c1c'] }, t); }
// the YouTube Short's mid-video cover face falls on the director's own line (BR1), so the Short uses his face card
if (typeof SHORT !== 'undefined' && SHORT && !(typeof TIKTOK !== 'undefined' && TIKTOK)) THUMB = THUMB_B;
