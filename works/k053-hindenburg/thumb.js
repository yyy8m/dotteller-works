// the thumbnail icon: the airship burning from the tail (at a distance, no people)
function shipIcon(o = {}) { return SPR('tbShip2' + (o.fire ? 'f' : ''), 130, 80, c => { airship(c, 0.3, 66, 44, 0.58, { fire: o.fire || 0, lit: !o.fire, tilt: 0.08 }); }); }
function THUMB(c, t) { thumbBigFace(c, { face: shipIcon({ fire: 0.3 }), s: 1.7, ts: 1.3, fx: 214, fy: 118, rim: '#f8a040', rimA: 0.35, title: ['ヒンデンブルク号', '爆発事故'], hook: '32秒で燃え落ちた飛行船', hookT: '32秒', bg: ['#0c0c14', '#3c2418'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: bainFace({}), s: 3.4, rim: '#c8d8f0', rimA: 0.35, title: ['原因は', '外皮の塗料？'], hook: '60年後の新しい説', hookT: '60年後', bg: ['#08080a', '#24303c'] }, t); }
