// the face nudged down inside its 48x48 cell so the tall thumbnail's series label never touches the hair
function padFace(f, dy = 4) { const [cv, x] = mk(48, 48); x.drawImage(f, 0, dy); return cv; }
function THUMB(c, t) { thumbBigFace(c, { face: padFace(anjuFace({ cut: true, glow: true })), s: 3.6, fy: 114, rim: '#f8c890', rimA: 0.45, title: ['山椒大夫'], hook: '姉は、髪を切らせた', hookT: '弟を逃がすため', bg: ['#0c0806', '#3c2c1c'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: padFace(sanshoFace({})), s: 3.6, fy: 114, rim: '#f8803c', rimA: 0.45, title: ['山椒大夫'], hook: '人を買う長者', bg: ['#0c0404', '#4c140c'] }, t); }
