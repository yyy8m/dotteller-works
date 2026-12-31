// the face nudged down inside its 48x48 cell so the tall thumbnail's series label never touches the plate
function padFace(f, dy = 4) { const [cv, x] = mk(48, 48); x.drawImage(f, 0, dy); return cv; }
function THUMB(c, t) { thumbBigFace(c, { face: padFace(kappaFace(BAG, {})), s: 3.6, fy: 114, rim: '#c8f0a8', rimA: 0.45, title: ['河童'], hook: '人間を笑う国', hookT: '帰りたい、と思った', bg: ['#0c140c', '#2c4c2c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: padFace(kanjaFace({})), s: 3.6, fy: 114, rim: '#c8d8e8', rimA: 0.45, title: ['河童'], hook: '河童の国から来た男', bg: ['#0c0c14', '#2c3444'] }, t); }
