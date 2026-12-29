// the face nudged down inside its 48x48 cell so the tall thumbnail's series label never touches the eboshi
function padFace(f, dy = 4) { const [cv, x] = mk(48, 48); x.drawImage(f, 0, dy); return cv; }
function THUMB(c, t) { thumbBigFace(c, { face: padFace(goiFace({ k: 'w', brow: 'worry' })), s: 3.6, fy: 114, rim: '#f8c060', rimA: 0.45, title: ['芋粥'], hook: '山ほどの芋粥', hookT: '願いがかなった朝', bg: ['#140c04', '#4c3010'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: padFace(toshiFace({ laugh: true })), s: 3.6, fy: 114, rim: '#5c8cf8', rimA: 0.45, title: ['芋粥'], hook: 'お飽かせ申そう', bg: ['#04060c', '#1c2c4c'] }, t); }
