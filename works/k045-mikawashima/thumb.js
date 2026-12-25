// the thumbnail icon: a red signal at night over the dark bank, with a train's lit windows
function signalIcon(o = {}) { return SPR('tbSg' + (o.g ? 'g' : 'r'), 48, 48, c => {
  VG(c, 0, 0, 48, 48, ['#02030a', '#0c1222']); PF(c, [0, 38, 48, 38, 48, 48, 0, 48], '#141a14'); R(c, 0, 36, 48, 2, '#5c5c58');
  for (let i = 0; i < 3; i++) { R(c, 2 + i * 15, 28, 13, 8, '#5c3024'); R(c, 4 + i * 15, 30, 9, 3, i === 2 ? '#141418' : '#f0d890'); R(c, 2 + i * 15, 35, 13, 1, '#2c1810'); }
  R(c, 33, 10, 3, 26, '#3c3c40'); for (let i = 0; i < 4; i++) { R(c, 6 + i * 6, 39, 2, 5, '#0a0a0c'); R(c, 6 + i * 6, 37, 2, 2, '#c8a888'); } R(c, 28, 2, 13, 18, '#141416'); for (const [y, col] of [[6, '#40e8a0'], [11, '#f8c030'], [16, '#f83030']]) { E(c, 34.5, y, 3, 2.4, '#0a0a0a'); if ((o.g && y === 6) || (!o.g && y === 16)) E(c, 34.5, y, 2.6, 2.1, col); }
}); }
function THUMB(c, t) { thumbBigFace(c, { face: signalIcon({}), s: 3.4, rim: '#f83030', rimA: 0.45, title: ['三河島', '事故'], hook: '6分間、止まらなかった線路', hookT: '止まらない6分間', bg: ['#02030a', '#1c0c10'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: signalIcon({}), s: 3.4, rim: '#f8c030', rimA: 0.4, title: ['三河島事故'], hook: '赤い信号を、越えた', hookT: '赤信号を越えた', bg: ['#02030a', '#14182c'] }, t); }
