// the thumbnail icon: an open-reel tape recorder — the recorded voice
function reelIcon(o = {}) { return SPR('tbReel', 48, 48, c => { VG(c, 0, 0, 48, 48, ['#0c0c10', '#24242c']); reelDeck(c, 0, 24, 28, 0.62, { spin: false }); }); }
function THUMB(c, t) { thumbBigFace(c, { face: reelIcon({}), s: 3.4, rim: '#f8c040', rimA: 0.35, title: ['吉展ちゃん', '誘拐殺人事件'], hook: '全国に流された犯人の声', hookT: '犯人の声', bg: ['#08080a', '#2c2418'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: hiraFace('tb', { hard: true }), s: 3.4, rim: '#c8ccd8', rimA: 0.35, title: ['声の主を', '追いつめた'], hook: '2年3か月の捜査', hookT: '2年3か月', bg: ['#08080a', '#24242c'] }, t); }
