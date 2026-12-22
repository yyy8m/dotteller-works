// the face nudged 4 px down inside its 48x48 cell so the tall thumbnail's series label never touches the top of the head / topknot
function padFace(f, dy = 4) { const [cv, x] = mk(48, 48); x.drawImage(f, 0, dy); return cv; }
function THUMB(c, t) { thumbBigFace(c, { face: padFace(kairyuFace({ sharp: true })), s: 3.6, fy: 114, rim: '#a8c0f0', rimA: 0.5, title: ['ろくろ首'], hook: '首のない五人', hookT: '首がない', bg: ['#04060c', '#1c2c4c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: padFace(arujiFace({ wild: true })), s: 3.6, fy: 114, rim: '#f86848', rimA: 0.5, title: ['ろくろ首'], hook: '首だけが飛ぶ', bg: ['#100404', '#4c0c0c'] }, t); }
